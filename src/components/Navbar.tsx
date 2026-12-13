import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { profileData } from '../data/profile';

const SECTION_IDS = [
  'overview',
  'research',
  'career',
  'publications',
  'projects',
  'teaching',
  'service',
  'contact',
] as const;

type SectionId = (typeof SECTION_IDS)[number];

export function Navbar() {
  const { lang, setLang, theme, toggleTheme, t } = useApp();
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      // Determine active section by viewport offset
      const scrollPos = window.scrollY + 130;
      let current: SectionId = 'overview';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      // If near bottom of page, activate contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'overview', label: t.nav.overview },
    { id: 'research', label: t.nav.research },
    { id: 'career', label: t.nav.career },
    { id: 'publications', label: t.nav.publications },
    { id: 'projects', label: t.nav.projects },
    { id: 'teaching', label: t.nav.teaching },
    { id: 'service', label: t.nav.service },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#0B111E]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-[0_1px_12px_rgba(15,41,66,0.05)]'
          : 'bg-[#F8FAFC]/80 dark:bg-[#0B111E]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Monogram & Name */}
          <a
            href="#overview"
            id="nav-brand-link"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-navy-900 text-sm font-serif font-semibold tracking-tight text-white dark:bg-sky-500/15 dark:text-sky-300 dark:border dark:border-sky-400/25 transition-transform duration-200 group-hover:scale-[1.03]">
              LV
            </span>
            <div className="hidden sm:flex flex-col leading-tight whitespace-nowrap">
              <span className="font-serif text-[14.5px] font-semibold text-slate-900 dark:text-slate-100">
                {profileData.name[lang]}
              </span>
              <span className="text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-400">
                {profileData.institution[lang]}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  id={`nav-link-${item.id}`}
                  className={`relative px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors rounded-md ${
                    isActive
                      ? 'text-navy-900 dark:text-sky-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-2.5 -bottom-[1px] h-[2px] rounded-full bg-navy-900 dark:bg-sky-400"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Controls: Language Switcher + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-900/80 p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                id="lang-btn-en"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-[5px] transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-navy-900 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                id="lang-btn-gr"
                onClick={() => setLang('gr')}
                className={`px-2.5 py-1 rounded-[5px] transition-all cursor-pointer ${
                  lang === 'gr'
                    ? 'bg-white text-navy-900 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                ΕΛ
              </button>
            </div>

            <button
              type="button"
              id="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
              title={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-sky-300 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              id="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B111E]/95 backdrop-blur-md"
          >
            <div className="mx-auto max-w-6xl px-4 py-3 grid grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-navy-900/8 text-navy-900 dark:bg-sky-500/15 dark:text-sky-300'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
