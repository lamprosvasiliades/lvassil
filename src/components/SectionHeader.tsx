import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mb-10 sm:mb-12"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="editorial-rule" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-hydro-600 dark:text-sky-400">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-bold text-slate-900 dark:text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
