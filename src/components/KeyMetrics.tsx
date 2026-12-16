import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { profileData } from '../data/profile';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 850;
    const startTime = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function KeyMetrics() {
  const { lang, t } = useApp();

  return (
    <section aria-label="Key Academic Metrics" className="pb-14 sm:pb-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          className="surface-card rounded-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
            {profileData.metrics.map((metric, idx) => (
              <div
                key={metric.id}
                className={`p-6 sm:p-7 flex flex-col ${
                  idx >= 2 ? 'sm:border-t lg:border-t-0 border-slate-200 dark:border-slate-800' : ''
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.11em] text-slate-500 dark:text-slate-300">
                  {metric.label[lang]}
                </p>
                <p className="mt-3 font-serif text-3xl sm:text-[2.15rem] font-bold tracking-tight text-navy-900 dark:text-sky-300 leading-none">
                  <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {metric.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
        <p className="mt-2.5 text-right text-[11.5px] text-slate-500 dark:text-slate-400">
          {profileData.metricsFootnote?.[lang] ?? t.hero.metricsFootnote}
        </p>
      </div>
    </section>
  );
}
