import { useState } from 'react';
import { BookOpen, ChevronDown, ExternalLink, Globe2, GraduationCap } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { coursesData, teachingMobilities, thesisSupervisions } from '../data/teaching';
import { SectionHeader } from './SectionHeader';

type ThesisTab = 'phd' | 'msc' | 'diploma';

export function Teaching() {
  const { lang, t } = useApp();
  const [showPast, setShowPast] = useState(false);
  const [thesisTab, setThesisTab] = useState<ThesisTab>('phd');

  const currentUg = coursesData.filter(
    (c) => c.status === 'current' && c.level === 'undergraduate'
  );
  const currentPg = coursesData.filter(
    (c) => c.status === 'current' && c.level === 'postgraduate'
  );
  const pastCourses = coursesData.filter((c) => c.status === 'past');

  const phdList = thesisSupervisions.filter((th) => th.level === 'phd');
  const mscList = thesisSupervisions.filter((th) => th.level === 'msc');
  const diplomaList = thesisSupervisions.filter((th) => th.level === 'diploma');

  const activeTheses =
    thesisTab === 'phd' ? phdList : thesisTab === 'msc' ? mscList : diplomaList;

  return (
    <section
      id="teaching"
      className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/55 dark:bg-slate-950/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.teaching.eyebrow}
          title={t.teaching.title}
          subtitle={t.teaching.subtitle}
        />

        {/* Current Courses: 2 Columns (Undergraduate & Postgraduate) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Undergraduate */}
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <BookOpen className="h-4 w-4 text-navy-900 dark:text-sky-400" />
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
                {t.teaching.undergraduate}
              </h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentUg.map((course) => (
                <div key={course.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-[14.5px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      {course.title[lang]}
                    </h4>
                    {course.eclassUrl && (
                      <a
                        href={course.eclassUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 shrink-0 text-[11.5px] font-semibold text-hydro-600 hover:text-navy-900 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                      >
                        <span>{t.teaching.eclassNotes}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {course.period[lang]}
                    {course.notes ? ` · ${course.notes[lang]}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Postgraduate */}
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <GraduationCap className="h-4 w-4 text-navy-900 dark:text-sky-400" />
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
                {t.teaching.postgraduate}
              </h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentPg.map((course) => (
                <div key={course.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-[14.5px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      {course.title[lang]}
                    </h4>
                    {course.eclassUrl && (
                      <a
                        href={course.eclassUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 shrink-0 text-[11.5px] font-semibold text-hydro-600 hover:text-navy-900 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                      >
                        <span>{t.teaching.eclassNotes}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  {course.program && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {course.program[lang]}
                    </p>
                  )}
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {course.period[lang]}
                    {course.notes ? ` · ${course.notes[lang]}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Collapsible Past Courses & Seminars */}
        <div className="surface-card rounded-2xl overflow-hidden mb-10">
          <button
            type="button"
            id="past-courses-toggle"
            onClick={() => setShowPast((prev) => !prev)}
            aria-expanded={showPast}
            className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
          >
            <div>
              <h3 className="font-serif text-base font-semibold text-slate-900 dark:text-slate-100">
                {t.teaching.pastCourses} ({pastCourses.length})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {showPast ? t.teaching.hidePrevious : t.teaching.showPrevious}
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                showPast ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {showPast && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24 }}
                className="overflow-hidden border-t border-slate-200 dark:border-slate-800"
              >
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pastCourses.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {c.title[lang]}
                        </h4>
                        {c.eclassUrl && (
                          <a
                            href={c.eclassUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-hydro-600 dark:text-sky-400 shrink-0"
                          >
                            eClass <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                      {c.program && (
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {c.program[lang]}
                        </p>
                      )}
                      <p className="text-xs text-slate-500 dark:text-slate-500">
                        {c.period[lang]}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="px-6 pb-5 text-xs text-slate-500 dark:text-slate-400">
                  {t.teaching.seminarsNote}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Erasmus+ Teaching Mobility */}
        <div className="mb-10">
          <div className="flex items-center gap-2.5 mb-4">
            <Globe2 className="h-4 w-4 text-navy-900 dark:text-sky-400" />
            <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-slate-100">
              {t.teaching.mobilityTitle}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {teachingMobilities.map((mob) => (
              <div key={mob.id} className="surface-card rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-hydro-600 dark:text-sky-400">
                    {mob.period}
                  </span>
                  <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {mob.hours}
                  </span>
                </div>
                <h4 className="font-serif text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {mob.institution}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">{mob.location[lang]}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  {mob.program[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Thesis Supervision Directory (PhD / MSc / Diploma) */}
        <div className="surface-card rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-slate-100">
              {t.teaching.supervisionTitle}
            </h3>

            <div
              role="tablist"
              aria-label="Thesis supervision levels"
              className="inline-flex flex-wrap gap-1.5"
            >
              {(
                [
                  { id: 'phd', label: t.teaching.phdLabel, count: phdList.length },
                  { id: 'msc', label: t.teaching.mscLabel, count: mscList.length },
                  { id: 'diploma', label: t.teaching.diplomaLabel, count: diplomaList.length },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  id={`thesis-tab-${tab.id}`}
                  role="tab"
                  aria-selected={thesisTab === tab.id}
                  type="button"
                  onClick={() => setThesisTab(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                    thesisTab === tab.id
                      ? 'bg-navy-900 text-white border-navy-900 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500 font-semibold'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {activeTheses.map((item) => (
              <div
                key={item.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {item.student}
                    </span>
                    {item.program ? ` · ${item.program}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {item.ongoing && (
                    <span className="rounded bg-emerald-600/12 dark:bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                      {t.teaching.ongoingBadge}
                    </span>
                  )}
                  <span className="text-xs font-semibold tabular-nums text-hydro-600 dark:text-sky-400">
                    {item.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
