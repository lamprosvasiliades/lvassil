#!/usr/bin/env node
/**
 * Sync live bibliometric indicators from:
 *  1. Google Scholar (via SerpApi Google Scholar Author API)
 *  2. Scopus (via Official Elsevier Author Retrieval API)
 *
 * Environment variables (stored as GitHub Actions Repository Secrets):
 *  - SERPAPI_KEY      : API key from https://serpapi.com (free tier: 100 searches/mo)
 *  - SCOPUS_API_KEY   : API key from https://dev.elsevier.com (free academic key)
 *  - SCOPUS_INSTTOKEN : Optional institutional token from Elsevier (for full h-index access)
 *
 * Optional flags:
 *  --dry-run          : Fetch & print changes without writing profile.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROFILE_PATH = path.resolve(__dirname, '../src/data/content/profile.json');

const SCHOLAR_AUTHOR_ID = '4LdoQZAAAAAJ';
const SCOPUS_AUTHOR_ID = '6603646841';

const DRY_RUN = process.argv.includes('--dry-run');

function formatDate(date) {
  const en = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Europe/Athens',
  }).format(date);
  const gr = new Intl.DateTimeFormat('el-GR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Europe/Athens',
  }).format(date);
  return { en, gr };
}

async function fetchGoogleScholar(apiKey) {
  const url = new URL('https://serpapi.com/search.json');
  url.searchParams.set('engine', 'google_scholar_author');
  url.searchParams.set('author_id', SCHOLAR_AUTHOR_ID);
  url.searchParams.set('hl', 'en');
  url.searchParams.set('api_key', apiKey);

  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) {
    throw new Error(`SerpApi HTTP ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  if (data.error) {
    throw new Error(`SerpApi error: ${data.error}`);
  }

  const table = data?.cited_by?.table;
  if (!Array.isArray(table)) {
    throw new Error('SerpApi response missing cited_by.table');
  }

  let citations = null;
  let hIndex = null;
  let i10Index = null;

  for (const row of table) {
    if (row.citations?.all != null) citations = Number(row.citations.all);
    if (row.h_index?.all != null) hIndex = Number(row.h_index.all);
    if (row.i10_index?.all != null) i10Index = Number(row.i10_index.all);
  }

  if (!Number.isFinite(citations) || citations <= 0) {
    throw new Error(`Invalid Google Scholar citations value: ${citations}`);
  }

  return { citations, hIndex, i10Index };
}

export function computeHIndex(citationCounts) {
  const sorted = [...citationCounts]
    .map((n) => Number(n) || 0)
    .sort((a, b) => b - a);
  let h = 0;
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i] >= i + 1) h = i + 1;
    else break;
  }
  return h;
}

async function fetchScopusViaSearch(headers) {
  const pageSize = 25;
  let start = 0;
  let totalResults = null;
  const citationCounts = [];

  for (let page = 0; page < 20; page++) {
    const url = new URL('https://api.elsevier.com/content/search/scopus');
    url.searchParams.set('query', `AU-ID(${SCOPUS_AUTHOR_ID})`);
    url.searchParams.set('view', 'STANDARD');
    url.searchParams.set('count', String(pageSize));
    url.searchParams.set('start', String(start));

    const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
    const elsStatus = res.headers.get('x-els-status') || '';
    if (!res.ok) {
      throw new Error(`Scopus Search API HTTP ${res.status}${elsStatus ? ` (${elsStatus})` : ''}`);
    }

    const payload = await res.json();
    const sr = payload?.['search-results'];
    if (!sr) {
      throw new Error('Scopus Search API missing search-results');
    }

    if (totalResults === null) {
      totalResults = Number(sr['opensearch:totalResults']) || 0;
    }

    const entries = Array.isArray(sr.entry) ? sr.entry : [];
    if (entries.length === 0) break;

    for (const entry of entries) {
      if (entry.error) break;
      citationCounts.push(Number(entry['citedby-count']) || 0);
    }

    start += entries.length;
    if (start >= totalResults || entries.length < pageSize) break;
  }

  const citations = citationCounts.reduce((acc, n) => acc + n, 0);
  if (citations <= 0) {
    throw new Error(`Scopus Search API returned ${citationCounts.length} docs with 0 total citations`);
  }

  return {
    citations,
    documents: totalResults || citationCounts.length,
    hIndex: computeHIndex(citationCounts),
    view: 'SEARCH_STANDARD',
  };
}

async function fetchScopus(apiKey, instToken) {
  const headers = {
    Accept: 'application/json',
    'X-ELS-APIKey': apiKey,
  };
  if (instToken) {
    headers['X-ELS-Insttoken'] = instToken;
  }

  const errors = [];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Without an institutional token, call LIGHT first (avoids 429 burst from unentitled views)
  const views = instToken
    ? ['ENHANCED', 'METRICS', 'STANDARD', 'LIGHT']
    : ['LIGHT', 'METRICS', 'STANDARD'];

  for (let i = 0; i < views.length; i++) {
    const view = views[i];
    if (i > 0) await sleep(800);
    const url = `https://api.elsevier.com/content/author/author_id/${SCOPUS_AUTHOR_ID}?view=${view}`;
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
    const elsStatus = res.headers.get('x-els-status') || '';
    if (!res.ok) {
      errors.push(`Author(${view}) HTTP ${res.status}${elsStatus ? ` [${elsStatus}]` : ''}`);
      continue;
    }
    const payload = await res.json();
    const record = payload?.['author-retrieval-response']?.[0];
    if (!record) {
      errors.push(`Author(${view}) missing response`);
      continue;
    }

    const core = record.coredata || {};
    const citations = core['citation-count'] != null ? Number(core['citation-count']) : null;
    const documents = core['document-count'] != null ? Number(core['document-count']) : null;
    const hIndex = record['h-index'] != null ? Number(record['h-index']) : null;

    if (Number.isFinite(citations) && citations > 0) {
      return { citations, documents, hIndex, view: `AUTHOR_${view}` };
    }
    errors.push(`Author(${view}) 200 OK but coredata keys=[${Object.keys(core).join(',')}]`);
  }

  // Fallback: Official Scopus Search API
  await sleep(800);
  try {
    return await fetchScopusViaSearch(headers);
  } catch (err) {
    errors.push(err.message);
  }

  throw new Error(errors.join(' | '));
}

export function applyMetricsUpdate(profile, { scholar, scopus, now = new Date() }) {
  const updated = structuredClone(profile);
  const syncedSourcesEn = [];
  const syncedSourcesGr = [];

  if (scholar) {
    const m = updated.metrics.find((x) => x.id === 'scholar-citations');
    if (m) {
      m.value = scholar.citations;
      m.suffix = '';
      if (Number.isFinite(scholar.hIndex) && Number.isFinite(scholar.i10Index)) {
        const detail = `h-index: ${scholar.hIndex} · i10-index: ${scholar.i10Index}`;
        m.detail = { en: detail, gr: detail };
      }
    }
    const link = updated.profileLinks?.find((x) => x.id === 'scholar');
    if (link && Number.isFinite(scholar.hIndex)) {
      link.sublabel = `h-index ${scholar.hIndex}`;
    }
    syncedSourcesEn.push('Google Scholar');
    syncedSourcesGr.push('Google Scholar');
  }

  if (scopus) {
    const m = updated.metrics.find((x) => x.id === 'scopus-citations');
    if (m) {
      m.value = scopus.citations;
      m.suffix = '';

      // Preserve existing h-index if basic Elsevier tier did not return h-index
      const existingHMatch = m.detail?.en?.match(/h-index:\s*(\d+)/i);
      const effectiveH = Number.isFinite(scopus.hIndex)
        ? scopus.hIndex
        : existingHMatch
          ? Number(existingHMatch[1])
          : null;

      if (effectiveH != null && Number.isFinite(scopus.documents)) {
        m.detail = {
          en: `h-index: ${effectiveH} · ${scopus.documents} indexed docs`,
          gr: `h-index: ${effectiveH} · ${scopus.documents} δημοσιεύσεις Scopus`,
        };
      } else if (effectiveH != null) {
        m.detail = {
          en: `h-index: ${effectiveH}`,
          gr: `h-index: ${effectiveH}`,
        };
      } else if (Number.isFinite(scopus.documents)) {
        m.detail = {
          en: `${scopus.documents} indexed documents`,
          gr: `${scopus.documents} δημοσιεύσεις Scopus`,
        };
      }
    }
    syncedSourcesEn.push('Scopus');
    syncedSourcesGr.push('Scopus');
  }

  if (syncedSourcesEn.length > 0) {
    const d = formatDate(now);
    const srcEn = syncedSourcesEn.join(' & ');
    const srcGr = syncedSourcesGr.join(' & ');
    updated.metricsFootnote = {
      en: `Bibliometric indicators automatically synced via ${srcEn} (${d.en}).`,
      gr: `Βιβλιομετρικοί δείκτες ενημερωμένοι αυτόματα από ${srcGr} (${d.gr}).`,
    };
  }

  return updated;
}

async function main() {
  const serpApiKey = process.env.SERPAPI_KEY?.trim();
  const scopusApiKey = process.env.SCOPUS_API_KEY?.trim();
  const scopusInstToken = process.env.SCOPUS_INSTTOKEN?.trim();

  if (!serpApiKey && !scopusApiKey) {
    console.log('No API keys configured (SERPAPI_KEY / SCOPUS_API_KEY). Skipping live sync without error.');
    process.exit(0);
  }

  const rawProfile = fs.readFileSync(PROFILE_PATH, 'utf8');
  const currentProfile = JSON.parse(rawProfile);

  let scholar = null;
  let scopus = null;

  if (serpApiKey) {
    try {
      scholar = await fetchGoogleScholar(serpApiKey);
      console.log('Google Scholar synced:', scholar);
    } catch (err) {
      console.error('Google Scholar sync warning:', err.message);
    }
  } else {
    console.log('SERPAPI_KEY not set — skipping Google Scholar sync.');
  }

  if (scopusApiKey) {
    try {
      scopus = await fetchScopus(scopusApiKey, scopusInstToken);
      console.log('Scopus synced:', scopus);
    } catch (err) {
      console.error('Scopus sync warning:', err.message);
    }
  } else {
    console.log('SCOPUS_API_KEY not set — skipping Scopus sync.');
  }

  if (!scholar && !scopus) {
    console.error('Both configured sources failed to return metrics; preserving existing profile.json.');
    process.exit(1);
  }

  const nextProfile = applyMetricsUpdate(currentProfile, { scholar, scopus });
  const nextJson = JSON.stringify(nextProfile, null, 2) + '\n';

  if (nextJson === rawProfile) {
    console.log('No metric changes detected.');
    return;
  }

  if (DRY_RUN) {
    console.log('[dry-run] Would update profile.json metrics:', JSON.stringify(nextProfile.metrics, null, 2));
    console.log('[dry-run] Would update metricsFootnote:', nextProfile.metricsFootnote);
    return;
  }

  fs.writeFileSync(PROFILE_PATH, nextJson, 'utf8');
  console.log('Updated src/data/content/profile.json successfully.');
}

// Run only when executed directly as CLI script
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
