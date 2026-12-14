import rawRecent from './content/publications_recent.json';
import rawArchive from './content/publications_archive.json';
import type { Publication, PublicationCategory } from './types';

const CATEGORY_RANK: Record<PublicationCategory, number> = {
  journal: 0,
  book_chapter: 1,
  conference_full: 2,
  conference_abstract: 3,
  presentation: 4,
  theses: 5,
};

const combined = [...(rawRecent as Publication[]), ...(rawArchive as Publication[])].map(
  (pub, idx) => ({
    ...pub,
    id: pub.id || `${pub.category}-${pub.year}-${idx}`,
    year: Number(pub.year) || 0,
    url: pub.url?.trim() || undefined,
    status: pub.status === 'under_review' ? ('under_review' as const) : undefined,
  })
);

export const publicationsData: Publication[] = combined.sort((a, b) => {
  if (b.year !== a.year) return b.year - a.year;
  return (CATEGORY_RANK[a.category] ?? 9) - (CATEGORY_RANK[b.category] ?? 9);
});
