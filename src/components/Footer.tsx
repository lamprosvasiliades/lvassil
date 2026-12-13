import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { profileData } from '../data/profile';

export function Footer() {
  const { lang, t } = useApp();
  const [copied, setCopied] = useState(false);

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
    <footer
      id="contact"
      className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080D17]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-200/80 dark:border-slate-800/80">
          {/* Contact Intro */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="editorial-rule" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-hydro-600 dark:text-sky-400">
                {t.footer.eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {t.footer.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
              {t.footer.subtitle}
            </p>

            {/* Quick CV Download Buttons */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {profileData.cvDocuments.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.href}
                  download={doc.filename}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 hover:border-navy-900/40 dark:hover:border-sky-400/50 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors"
                >
                  <Download className="h-3.5 w-3.5 text-navy-900 dark:text-sky-400" />
                  <span>{doc.label[lang]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Office Details & Profile Links */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-3.5">
              <div className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-navy-900 dark:text-sky-400" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {profileData.department[lang]}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {profileData.institution[lang]}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {profileData.address[lang]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                <Phone className="h-4 w-4 shrink-0 text-navy-900 dark:text-sky-400" />
                <a
                  href={`tel:${profileData.officePhone.replace(/\s+/g, '')}`}
                  className="tabular-nums hover:text-navy-900 dark:hover:text-sky-300 transition-colors"
                >
                  {profileData.officePhone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="footer-copy-email-btn"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 text-sm font-medium text-navy-900 dark:text-sky-300 hover:underline cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">
                        {t.hero.emailCopied}
                      </span>
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" />
                      <span>{profileData.email}</span>
                      <Copy className="h-3.5 w-3.5 opacity-60" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                {t.hero.academicProfiles}
              </p>
              <ul className="space-y-2">
                {profileData.profileLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-sky-300 transition-colors"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="space-y-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              {profileData.honorificTitle[lang]} · {t.footer.departmentLine}
            </p>
            <p>{t.footer.updatedNote}</p>
          </div>

          <a
            href="#overview"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-800 px-3 py-1.5 font-semibold text-slate-700 hover:text-navy-900 dark:text-slate-300 dark:hover:text-sky-300 transition-colors shrink-0"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
