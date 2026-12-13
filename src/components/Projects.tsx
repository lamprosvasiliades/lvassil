import { useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { projectsData } from '../data/projects';
import type { ProjectScope, ProjectStatus } from '../data/types';
import { SectionHeader } from './SectionHeader';

const PAGE_SIZE = 12;

export function Projects() {
  const { lang, t } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ProjectStatus>('all');
  const [scopeFilter, setScopeFilter] = useState<'all' | ProjectScope>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const activeCount = useMemo(
    () => projectsData.filter((p) => p.status === 'active').length,
    []
  );
  const completedCount = projectsData.length - activeCount;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projectsData.filter((proj) => {
      if (statusFilter !== 'all' && proj.status !== statusFilter) return false;
      if (scopeFilter !== 'all' && proj.scope !== scopeFilter) return false;
      if (q) {
        const hay = `${proj.acronym ?? ''} ${proj.title.en} ${proj.title.gr} ${proj.funding.en} ${proj.funding.gr} ${proj.code ?? ''} ${proj.period} ${proj.role?.en ?? ''} ${proj.role?.gr ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, statusFilter, scopeFilter]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        {/* Filters Bar */}
        <div className="surface-card rounded-2xl p-4 sm:p-5 mb-6 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                id="projects-search-input"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder={t.projects.searchPlaceholder}
                aria-label={t.projects.searchPlaceholder}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 pl-10 pr-9 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-navy-900 dark:focus:border-sky-400 focus:bg-white dark:focus:bg-slate-900 transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Status Segmented Filter */}
            <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-1 text-xs font-medium self-start">
              {(
                [
                  { id: 'all', label: `${t.projects.statusAll} (${projectsData.length})` },
                  { id: 'active', label: `${t.projects.statusActive} (${activeCount})` },
                  { id: 'completed', label: `${t.projects.statusCompleted} (${completedCount})` },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  id={`proj-status-${opt.id}`}
                  type="button"
                  onClick={() => {
                    setStatusFilter(opt.id);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    statusFilter === opt.id
                      ? 'bg-navy-900 text-white dark:bg-sky-500 dark:text-slate-950 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scope Chips + Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: t.projects.scopeAll },
                  { id: 'european', label: t.projects.scopeEuropean },
                  { id: 'national', label: t.projects.scopeNational },
                ] as const
              ).map((sc) => (
                <button
                  key={sc.id}
                  id={`proj-scope-${sc.id}`}
                  type="button"
                  onClick={() => {
                    setScopeFilter(sc.id);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                    scopeFilter === sc.id
                      ? 'bg-navy-900/10 text-navy-900 border-navy-900/30 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/40 font-semibold'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {t.projects.showingCount}{' '}
              <strong className="text-slate-800 dark:text-slate-200">{visibleItems.length}</strong>{' '}
              / {filtered.length}
            </span>
          </div>
        </div>

        {/* Projects Grid */}
        {visibleItems.length === 0 ? (
          <div className="surface-card rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.projects.noResults}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {visibleItems.map((proj) => (
              <motion.article
                key={proj.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="surface-card rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-navy-900/30 dark:hover:border-sky-400/40 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {proj.acronym && (
                        <span className="inline-flex items-center rounded bg-navy-900 text-white dark:bg-sky-400/20 dark:text-sky-300 px-2 py-0.5 text-[11px] font-bold tracking-wide">
                          {proj.acronym}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold ${
                          proj.status === 'active'
                            ? 'bg-emerald-600/12 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {proj.status === 'active'
                          ? t.projects.activeBadge
                          : t.projects.completedBadge}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {proj.scope === 'european'
                          ? t.projects.europeanBadge
                          : t.projects.nationalBadge}
                      </span>
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-hydro-600 dark:text-sky-400">
                      {proj.period}
                    </span>
                  </div>

                  <h3 className="font-serif text-[16px] sm:text-[17px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {proj.title[lang]}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {proj.funding[lang]}
                    {proj.code ? ` · ${proj.code}` : ''}
                  </p>
                </div>

                {(proj.role || proj.url) && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                    {proj.role ? (
                      <span className="font-semibold text-navy-900 dark:text-sky-300">
                        {proj.role[lang]}
                      </span>
                    ) : (
                      <span />
                    )}
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-sky-300 transition-colors"
                      >
                        <span>{t.projects.visitProject}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-7 text-center">
            <button
              type="button"
              id="projects-load-more"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-navy-900 dark:hover:border-sky-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
            >
              {t.projects.loadMore} (+{Math.min(PAGE_SIZE, filtered.length - visibleCount)})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
