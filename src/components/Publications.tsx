import { useMemo, useState } from 'react';
import { ExternalLink, RotateCcw, Search, Star, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { publicationsData } from '../data/publications';
import type { PublicationCategory } from '../data/types';
import { SectionHeader } from './SectionHeader';

type PubFilter = 'selected' | 'all' | PublicationCategory;

const PAGE_SIZE = 15;

function highlightAuthorName(authors: string) {
  const regex =
    /(Vasiliades,?\s*L\.?|L\.?\s*Vasiliades|Βασιλειάδης,?\s*Λ\.?|Λ\.?\s*Βασιλειάδης)/gi;
  const parts = authors.split(regex);
  return parts.map((part, idx) =>
    regex.test(part) ? (
      <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export function Publications() {
  const { t } = useApp();
  const [category, setCategory] = useState<PubFilter>('selected');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const years = useMemo(() => {
    const unique = Array.from(new Set(publicationsData.map((p) => p.year))).filter((y) => y > 0);
    return unique.sort((a, b) => b - a);
  }, []);

  const counts = useMemo(() => {
    const c: Record<PubFilter, number> = {
      selected: publicationsData.filter((p) => p.selected).length,
      all: publicationsData.length,
      journal: publicationsData.filter((p) => p.category === 'journal').length,
      conference_full: publicationsData.filter((p) => p.category === 'conference_full').length,
      conference_abstract: publicationsData.filter((p) => p.category === 'conference_abstract')
        .length,
      book_chapter: publicationsData.filter((p) => p.category === 'book_chapter').length,
      presentation: publicationsData.filter((p) => p.category === 'presentation').length,
      theses: publicationsData.filter((p) => p.category === 'theses').length,
    };
    return c;
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
    // If user starts typing while on "Selected", widen search across all publications
    if (value.trim().length > 0 && category === 'selected') {
      setCategory('all');
    }
  };

  const handleCategoryChange = (next: PubFilter) => {
    setCategory(next);
    setVisibleCount(PAGE_SIZE);
  };

  const handleYearChange = (yr: string) => {
    setSelectedYear(yr);
    setVisibleCount(PAGE_SIZE);
    if (yr !== 'all' && category === 'selected') {
      setCategory('all');
    }
  };

  const handleReset = () => {
    setCategory('selected');
    setSearchQuery('');
    setSelectedYear('all');
    setVisibleCount(PAGE_SIZE);
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publicationsData.filter((pub) => {
      if (category === 'selected' && !pub.selected) return false;
      if (category !== 'selected' && category !== 'all' && pub.category !== category) return false;
      if (selectedYear !== 'all' && String(pub.year) !== selectedYear) return false;
      if (q) {
        const hay = `${pub.title} ${pub.authors} ${pub.venue} ${pub.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, searchQuery, selectedYear]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const filterTabs: { id: PubFilter; label: string }[] = [
    { id: 'selected', label: t.publications.categories.selected },
    { id: 'journal', label: t.publications.categories.journal },
    { id: 'conference_full', label: t.publications.categories.conference_full },
    { id: 'conference_abstract', label: t.publications.categories.conference_abstract },
    { id: 'book_chapter', label: t.publications.categories.book_chapter },
    { id: 'presentation', label: t.publications.categories.presentation },
    { id: 'theses', label: t.publications.categories.theses },
    { id: 'all', label: t.publications.categories.all },
  ];

  return (
    <section
      id="publications"
      className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/55 dark:bg-slate-950/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.publications.eyebrow}
          title={t.publications.title}
          subtitle={t.publications.subtitle}
        />

        {/* Search & Year Controls */}
        <div className="surface-card rounded-2xl p-4 sm:p-5 mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                id="publications-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={t.publications.searchPlaceholder}
                aria-label={t.publications.searchPlaceholder}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 pl-10 pr-9 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-navy-900 dark:focus:border-sky-400 focus:bg-white dark:focus:bg-slate-900 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              id="publications-year-select"
              value={selectedYear}
              onChange={(e) => handleYearChange(e.target.value)}
              aria-label={t.publications.allYears}
              className="sm:w-44 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="all">{t.publications.allYears}</option>
              {years.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter Chips */}
          <div
            role="tablist"
            aria-label="Publication categories"
            className="flex flex-wrap gap-1.5 pt-1"
          >
            {filterTabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`pub-cat-${tab.id}`}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all cursor-pointer border ${
                    active
                      ? 'bg-navy-900 text-white border-navy-900 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                      : 'bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {tab.id === 'selected' && <Star className="h-3 w-3" />}
                  <span>{tab.label}</span>
                  <span
                    className={`tabular-nums text-[11px] ${
                      active
                        ? 'text-white/80 dark:text-slate-950/75'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    ({counts[tab.id]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-slate-500 dark:text-slate-400">
          <p className="tabular-nums">
            {t.publications.showingCount}{' '}
            <strong className="font-semibold text-slate-800 dark:text-slate-200">
              {visibleItems.length}
            </strong>{' '}
            / {filtered.length}
          </p>
          {(searchQuery || selectedYear !== 'all' || category !== 'selected') && (
            <button
              type="button"
              id="publications-reset-btn"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:text-hydro-600 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.publications.resetFilters}</span>
            </button>
          )}
        </div>

        {/* Publications List */}
        {visibleItems.length === 0 ? (
          <div className="surface-card rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t.publications.noResults}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 dark:bg-sky-500 text-white dark:text-slate-950 px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.publications.resetFilters}
            </button>
          </div>
        ) : (
          <div className="surface-card rounded-2xl divide-y divide-slate-200/80 dark:divide-slate-800/80 overflow-hidden">
            {visibleItems.map((pub) => (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="p-5 sm:px-6 sm:py-5 hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold tabular-nums text-navy-900 dark:text-sky-400">
                        {pub.year}
                      </span>
                      <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {t.publications.categories[pub.category]}
                      </span>
                      {pub.selected && (
                        <span className="inline-flex items-center gap-1 rounded bg-navy-900/8 dark:bg-sky-400/15 px-2 py-0.5 text-[11px] font-semibold text-navy-900 dark:text-sky-300">
                          <Star className="h-2.5 w-2.5 fill-current" />
                          {t.publications.selectedBadge}
                        </span>
                      )}
                      {pub.status === 'under_review' && (
                        <span className="rounded bg-amber-500/12 dark:bg-amber-400/15 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                          {t.publications.underReview}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-[16px] sm:text-[17px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      {pub.title}
                    </h3>

                    <p className="text-[13.5px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      {highlightAuthorName(pub.authors)}
                    </p>

                    <p className="text-[13px] italic text-slate-500 dark:text-slate-400">
                      {pub.venue}
                    </p>
                  </div>

                  {pub.url && (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 self-start shrink-0 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-navy-900/40 dark:hover:border-sky-400/50 px-3 py-1.5 text-xs font-semibold text-navy-900 dark:text-sky-300 transition-colors"
                    >
                      <span>{t.publications.viewSource}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Load More / Show All */}
        {hasMore && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              id="publications-load-more"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-navy-900 dark:hover:border-sky-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
            >
              {t.publications.loadMore} (+{Math.min(PAGE_SIZE, filtered.length - visibleCount)})
            </button>
            <button
              type="button"
              id="publications-show-all"
              onClick={() => setVisibleCount(filtered.length)}
              className="rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-sky-300 transition-colors cursor-pointer"
            >
              {t.publications.showAll} ({filtered.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
