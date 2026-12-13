import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { profileData } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function ResearchInterests() {
  const { lang, t } = useApp();

  return (
    <section
      id="research"
      className="py-16 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/55 dark:bg-slate-950/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.research.eyebrow}
          title={t.research.title}
          subtitle={t.research.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {profileData.researchInterests.map((interest, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.025, 0.25) }}
              className="surface-card rounded-xl p-4 sm:p-5 flex items-start gap-3.5 hover:border-navy-900/30 dark:hover:border-sky-400/40 transition-colors"
            >
              <span className="text-xs font-semibold tabular-nums text-hydro-600/80 dark:text-sky-400/80 pt-0.5 shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-sm sm:text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200 font-medium">
                {interest[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
