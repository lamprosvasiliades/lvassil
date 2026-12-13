import { useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Landmark,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { consultingStudies, timelineEntries } from '../data/experience';
import type { TimelineCategory } from '../data/types';
import { SectionHeader } from './SectionHeader';

type FilterTab = 'all' | TimelineCategory;

const CATEGORY_ICON: Record<TimelineCategory, typeof Landmark> = {
  academic: Landmark,
  education: GraduationCap,
  administrative: Building2,
  consulting: Briefcase,
  awards: Award,
};

export function CareerTimeline() {
  const { lang, t } = useApp();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'acad-asst-prof': true,
  });
  const [studiesOpen, setStudiesOpen] = useState(false);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: t.career.tabs.all, count: timelineEntries.length },
    {
      id: 'academic',
      label: t.career.tabs.academic,
      count: timelineEntries.filter((e) => e.category === 'academic').length,
    },
    {
      id: 'education',
      label: t.career.tabs.education,
      count: timelineEntries.filter((e) => e.category === 'education').length,
    },
    {
      id: 'administrative',
      label: t.career.tabs.administrative,
      count: timelineEntries.filter((e) => e.category === 'administrative').length,
    },
    {
      id: 'consulting',
      label: t.career.tabs.consulting,
      count: timelineEntries.filter((e) => e.category === 'consulting').length,
    },
    {
      id: 'awards',
      label: t.career.tabs.awards,
      count: timelineEntries.filter((e) => e.category === 'awards').length,
    },
  ];

  const filtered = useMemo(
    () =>
      activeTab === 'all'
        ? timelineEntries
        : timelineEntries.filter((item) => item.category === activeTab),
    [activeTab]
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="career"
      className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.career.eyebrow}
          title={t.career.title}
          subtitle={t.career.subtitle}
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Career timeline categories"
          className="flex flex-wrap gap-2 mb-10"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`career-tab-${tab.id}`}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-[13.5px] font-medium transition-all cursor-pointer border ${
                  selected
                    ? 'bg-navy-900 text-white border-navy-900 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500 shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`tabular-nums text-[11px] px-1.5 py-0.5 rounded-md ${
                    selected
                      ? 'bg-white/15 text-white dark:bg-slate-950/20 dark:text-slate-950'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 before:absolute before:left-[9px] sm:before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800 space-y-5">
          {filtered.map((entry) => {
            const Icon = CATEGORY_ICON[entry.category];
            const hasDetails = Boolean(entry.details && entry.details.length > 0);
            const isExpanded = Boolean(expandedIds[entry.id]);

            return (
              <motion.article
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-8 top-6 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 ${
                    entry.badge
                      ? 'bg-navy-900 border-navy-900 text-white dark:bg-sky-400 dark:border-sky-400 dark:text-slate-950'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-navy-900 dark:text-sky-400'
                  }`}
                >
                  <Icon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                </span>

                <div className="surface-card rounded-xl p-5 sm:p-6 transition-colors hover:border-navy-900/25 dark:hover:border-sky-400/35">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold tabular-nums uppercase tracking-wider text-hydro-600 dark:text-sky-400">
                        {entry.period[lang]}
                      </span>
                      <span className="text-slate-300 dark:text-slate-700">·</span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t.career.tabs[entry.category]}
                      </span>
                    </div>
                    {entry.badge && (
                      <span className="inline-flex items-center rounded-md bg-navy-900/8 dark:bg-sky-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-navy-900 dark:text-sky-300">
                        {entry.badge[lang]}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg sm:text-[19px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {entry.title[lang]}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {entry.organization[lang]}
                    {entry.location ? ` · ${entry.location[lang]}` : ''}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {entry.summary[lang]}
                  </p>

                  {/* Actions Row: Expand details & External Link */}
                  {(hasDetails || entry.url) && (
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      {hasDetails && (
                        <button
                          type="button"
                          id={`timeline-toggle-${entry.id}`}
                          onClick={() => toggleExpand(entry.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-hydro-600 dark:text-sky-400 dark:hover:text-sky-300 transition-colors cursor-pointer"
                        >
                          <span>
                            {isExpanded ? t.career.collapseDetails : t.career.expandDetails}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                      {entry.url && (
                        <a
                          href={entry.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-sky-300 transition-colors"
                        >
                          <span>{t.publications.viewSource}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Expandable Details */}
                  <AnimatePresence initial={false}>
                    {hasDetails && isExpanded && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2"
                      >
                        {entry.details!.map((det, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed"
                          >
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-hydro-600 dark:bg-sky-400 shrink-0" />
                            <span>{det[lang]}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Collapsible 18 Consulting & Engineering Studies Directory */}
        {(activeTab === 'all' || activeTab === 'consulting') && (
          <div className="mt-10 surface-card rounded-2xl overflow-hidden">
            <button
              type="button"
              id="consulting-studies-toggle"
              onClick={() => setStudiesOpen((prev) => !prev)}
              aria-expanded={studiesOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {t.career.studiesHeading}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {studiesOpen ? t.career.studiesToggleHide : t.career.studiesToggleShow}
                </p>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                  studiesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {studiesOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border-t border-slate-200 dark:border-slate-800"
                >
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {consultingStudies.map((study) => (
                      <div
                        key={study.id}
                        className="px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">
                            {study.title[lang]}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {study.client[lang]} ·{' '}
                            <span className="font-medium text-slate-600 dark:text-slate-300">
                              {study.role[lang]}
                            </span>
                          </p>
                        </div>
                        <span className="text-xs font-semibold tabular-nums text-hydro-600 dark:text-sky-400 shrink-0">
                          {study.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
