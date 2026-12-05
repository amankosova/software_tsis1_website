import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { content, LANGS, type Content, type Lang } from '@/content';

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Content;
};

const LangContext = createContext<LangContextValue | null>(null);

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem('portfolio-lang');
  if (stored && stored in content) return stored as Lang;
  const nav = window.navigator.language.slice(0, 2);
  if (nav === 'kk') return 'kk';
  if (nav === 'ru') return 'ru';
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  useEffect(() => {
    const htmlLang = LANGS.find((l) => l.code === lang)?.htmlLang ?? 'en';
    document.documentElement.lang = htmlLang;
    window.localStorage.setItem('portfolio-lang', lang);
  }, [lang]);

  const value: LangContextValue = { lang, setLang: setLangState, t: content[lang] };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
