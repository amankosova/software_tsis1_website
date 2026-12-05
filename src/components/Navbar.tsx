import { useEffect, useState } from 'react';
import { LANGS } from '@/content';
import { useLang } from '@/i18n';

const NAV_IDS = [
  'home',
  'stack',
  'projects',
  'volunteering',
  'education',
  'subjects',
  'hobbies',
  'plans',
  'contact',
] as const;

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [active, setActive] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const probe = window.scrollY + window.innerHeight * 0.3;
      let current = 'home';
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links: { id: string; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'stack', label: t.nav.stack },
    { id: 'projects', label: t.nav.projects },
    { id: 'volunteering', label: t.nav.volunteering },
    { id: 'education', label: t.nav.education },
    { id: 'subjects', label: t.nav.subjects },
    { id: 'hobbies', label: t.nav.hobbies },
    { id: 'plans', label: t.nav.plans },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-royal-100 bg-white/80 shadow-soft backdrop-blur-md'
          : 'bg-white/60 backdrop-blur-sm'
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-royal-600 to-sky-500 font-display text-sm font-semibold text-white shadow-glow">
            DA
          </span>
          <span className="hidden font-display text-base font-semibold tracking-tight text-slate-900 lg:block">
            {t.hero.name}
          </span>
        </a>

        <div className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                active === l.id
                  ? 'bg-gradient-to-r from-royal-700 to-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-royal-50 hover:text-royal-700'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-0.5 rounded-full border border-royal-100 bg-white/90 p-1"
            role="group"
            aria-label={t.langLabel}
          >
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                aria-pressed={lang === l.code}
                className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold tracking-wide transition-colors ${
                  lang === l.code
                    ? 'bg-gradient-to-r from-royal-700 to-sky-600 text-white'
                    : 'text-slate-500 hover:text-royal-700'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-royal-100 bg-white/90 text-royal-700 xl:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-royal-100 bg-white/95 px-5 pb-4 pt-2 xl:hidden">
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  active === l.id
                    ? 'bg-gradient-to-r from-royal-700 to-sky-600 text-white'
                    : 'text-slate-600 hover:bg-royal-50'
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
