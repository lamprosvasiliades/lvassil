import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { profileData } from '../data/profile';

export function Hero() {
  const { lang, t } = useApp();
  const [copied, setCopied] = useState(false);
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setCvMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section
      id="overview"
      className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Identity & Bio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            {/* Academic Classification Eyebrow */}
            <div className="space-y-2.5">
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-hydro-600 dark:text-sky-400">
                {profileData.role[lang]} · {profileData.specialization[lang]}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                {profileData.honorificTitle[lang]}
              </h1>
              <div className="text-base sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed pt-1 space-y-0.5">
                <p className="font-medium text-slate-800 dark:text-slate-200">
                  {profileData.department[lang]}, {profileData.institution[lang]}
                </p>
                <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300">
                  <a
                    href={profileData.labUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-navy-900 dark:hover:text-sky-300 underline decoration-slate-300 dark:decoration-slate-600 underline-offset-4 transition-colors"
                  >
                    {profileData.labName[lang]}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  </a>
                </p>
              </div>
            </div>

            {/* Bio Copy */}
            <p className="text-[15.5px] sm:text-base leading-[1.78] text-slate-700 dark:text-slate-300 max-w-3xl">
              {profileData.bio[lang]}
            </p>

            {/* Primary Actions: Download CV (EN & GR) + Copy Email */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  id="download-cv-menu-btn"
                  onClick={() => setCvMenuOpen((prev) => !prev)}
                  aria-expanded={cvMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 px-5 py-2.5 text-sm font-semibold shadow-sm transition-all cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>{t.hero.downloadCv}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      cvMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {cvMenuOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 mt-2 w-72 rounded-xl surface-card p-1.5 z-30"
                    >
                      {profileData.cvDocuments.map((doc) => (
                        <a
                          key={doc.id}
                          id={`download-${doc.id}`}
                          href={doc.href}
                          download={doc.filename}
                          onClick={() => setCvMenuOpen(false)}
                          role="menuitem"
                          className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
                        >
                          <FileText className="h-4 w-4 mt-0.5 text-navy-900 dark:text-sky-400 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {doc.label[lang]}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {doc.meta[lang]}
                            </div>
                          </div>
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                id="hero-copy-email-btn"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-navy-900/50 dark:hover:border-sky-400/60 text-slate-800 dark:text-slate-200 px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                      {t.hero.emailCopied}
                    </span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    <span>{profileData.email}</span>
                    <Copy className="h-3.5 w-3.5 text-slate-400 ml-0.5" />
                  </>
                )}
              </button>
            </div>

            {/* Academic Profile Links Row */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-2.5">
                {t.hero.academicProfiles}
              </p>
              <div className="flex flex-wrap gap-2">
                {profileData.profileLinks.map((link) => (
                  <a
                    key={link.id}
                    id={`profile-link-${link.id}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/80 hover:border-navy-900/40 dark:hover:border-sky-400/50 px-3 py-1.5 text-xs sm:text-[13px] transition-all"
                  >
                    <span className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-navy-900 dark:group-hover:text-sky-300">
                      {link.label}
                    </span>
                    {link.sublabel && (
                      <span className="text-slate-500 dark:text-slate-400 font-normal hidden sm:inline">
                        · {link.sublabel}
                      </span>
                    )}
                    <ExternalLink className="h-3 w-3 text-slate-400 dark:text-slate-400 group-hover:text-navy-900 dark:group-hover:text-sky-300 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Card & University Office Details */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 w-full max-w-sm mx-auto lg:max-w-none"
          >
            <div className="surface-card rounded-2xl overflow-hidden">
              {/* Portrait Image */}
              <div className="relative aspect-square w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  src={profileData.photoUrl}
                  alt={profileData.honorificTitle[lang]}
                  className="h-full w-full object-cover object-center brightness-[1.06] contrast-[1.03] saturate-[0.96]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-xs font-medium text-white/90">
                    {profileData.division[lang]}
                  </p>
                </div>
              </div>

              {/* Compact Academic Office Info */}
              <div className="p-5 space-y-3 text-sm">
                <div className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-navy-900 dark:text-sky-400" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.hero.officeLabel}
                    </span>
                    <span className="text-[13.5px] leading-snug">
                      {profileData.address[lang]}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-navy-900 dark:text-sky-400" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.hero.phoneLabel}
                    </span>
                    <a
                      href={`tel:${profileData.officePhone.replace(/\s+/g, '')}`}
                      className="text-[13.5px] tabular-nums hover:text-navy-900 dark:hover:text-sky-300 transition-colors"
                    >
                      {profileData.officePhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
