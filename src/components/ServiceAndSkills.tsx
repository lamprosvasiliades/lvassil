import { ExternalLink, Globe, Languages, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  conferenceCommittees,
  costActions,
  editorialBoards,
  languagesList,
  researchEvaluations,
  reviewerJournals,
  scientificSocieties,
  skillGroups,
  specialIssues,
  summerSchoolInfo,
} from '../data/serviceAndSkills';
import { SectionHeader } from './SectionHeader';

export function ServiceAndSkills() {
  const { lang, t } = useApp();

  return (
    <section
      id="service"
      className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.service.eyebrow}
          title={t.service.title}
          subtitle={t.service.subtitle}
        />

        {/* Row 1: Editorial Boards + COST Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Editorial Boards & Special Issues */}
          <div className="surface-card rounded-2xl p-6 space-y-6">
            <div>
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3.5">
                {t.service.editorialBoards}
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {editorialBoards.map((eb) => (
                  <div
                    key={eb.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <a
                      href={eb.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-navy-900 dark:text-slate-200 dark:hover:text-sky-300 transition-colors"
                    >
                      <span>{eb.journal}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                    <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                      {eb.period[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-hydro-600 dark:text-sky-400 mb-3">
                {t.service.specialIssues}
              </h4>
              <ul className="space-y-2.5">
                {specialIssues.map((si) => (
                  <li key={si.id} className="text-[13px] leading-snug">
                    <a
                      href={si.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group text-slate-700 hover:text-navy-900 dark:text-slate-300 dark:hover:text-sky-300 transition-colors"
                    >
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {si.journal}:
                      </span>{' '}
                      <span className="underline decoration-slate-300 dark:decoration-slate-700 underline-offset-2 group-hover:decoration-current">
                        {si.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* COST Actions + Scientific Societies */}
          <div className="surface-card rounded-2xl p-6 space-y-6">
            <div>
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3.5">
                {t.service.costActions}
              </h3>
              <div className="space-y-3.5">
                {costActions.map((ca) => (
                  <div
                    key={ca.id}
                    className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-navy-900 dark:text-sky-300">{ca.code}</span>
                      <span className="tabular-nums text-slate-500 dark:text-slate-400">
                        {ca.period}
                      </span>
                    </div>
                    <p className="text-[13px] font-medium text-slate-800 dark:text-slate-200 leading-snug">
                      {ca.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{ca.role[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="h-4 w-4 text-navy-900 dark:text-sky-400" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.service.societiesTitle}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {scientificSocieties.map((soc) =>
                  soc.url ? (
                    <a
                      key={soc.acronym}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={soc.name[lang]}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-navy-900 hover:border-navy-900/30 dark:text-slate-300 dark:hover:text-sky-300 dark:hover:border-sky-400/40 transition-colors"
                    >
                      <span>{soc.acronym}</span>
                      <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                    </a>
                  ) : (
                    <span
                      key={soc.acronym}
                      title={soc.name[lang]}
                      className="inline-flex items-center rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {soc.acronym}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Organizing Committees & Proposal Evaluator */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="surface-card rounded-2xl p-6">
            <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              {t.service.conferences} ({conferenceCommittees.length})
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {conferenceCommittees.map((conf) => (
                <div
                  key={conf.id}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                >
                  <div className="min-w-0">
                    {conf.url ? (
                      <a
                        href={conf.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13.5px] font-medium text-slate-800 hover:text-navy-900 dark:text-slate-200 dark:hover:text-sky-300 underline decoration-slate-300 dark:decoration-slate-700 underline-offset-2"
                      >
                        {conf.title}
                      </a>
                    ) : (
                      <p className="text-[13.5px] font-medium text-slate-800 dark:text-slate-200 leading-snug">
                        {conf.title}
                      </p>
                    )}
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {conf.dateLocation}
                    </p>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-hydro-600 dark:text-sky-400 shrink-0">
                    {conf.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {/* Reviewer Journals */}
            <div className="surface-card rounded-2xl p-6">
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3.5">
                {t.service.reviewerTitle}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {reviewerJournals.map((journal) => (
                  <span
                    key={journal}
                    className="rounded-md bg-slate-100/90 dark:bg-slate-800/80 px-2.5 py-1 text-[12px] text-slate-700 dark:text-slate-300"
                  >
                    {journal}
                  </span>
                ))}
              </div>
            </div>

            {/* Research Proposal Evaluator */}
            <div className="surface-card rounded-2xl p-6">
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3.5">
                {t.service.evaluatorTitle}
              </h3>
              <ul className="space-y-2.5">
                {researchEvaluations.map((ev, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-hydro-600 dark:bg-sky-400 shrink-0" />
                    <span>{ev[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Row 3: Computational & Modelling Toolkit + Languages */}
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Layers className="h-4 w-4 text-navy-900 dark:text-sky-400" />
                <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {t.service.skillsTitle}
                </h3>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t.service.skillsSubtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillGroups.map((group) => (
              <div key={group.id} className="space-y-2.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-hydro-600 dark:text-sky-400">
                  {group.title[lang]}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-900 px-3 py-1.5 text-xs sm:text-[13px] font-medium text-slate-800 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Specialized Training & Languages */}
          <div className="mt-7 pt-6 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <Languages className="h-4 w-4 text-navy-900 dark:text-sky-400" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.service.languagesTitle}
                </h4>
              </div>
              <ul className="space-y-1.5 text-sm">
                {languagesList.map((item, idx) => (
                  <li key={idx} className="text-slate-700 dark:text-slate-300">
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">
                      {item.name[lang]}:
                    </strong>{' '}
                    <span className="text-slate-600 dark:text-slate-400">{item.level[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                {t.service.summerSchoolLabel}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {summerSchoolInfo[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
