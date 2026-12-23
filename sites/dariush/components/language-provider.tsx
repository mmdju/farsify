"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LANG_STORAGE_KEY, type Lang } from "@/lib/i18n";

type LanguageContextValue = {
  lang: Lang;
  isFa: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "fa",
  isFa: true,
  setLang: () => {},
  toggleLang: () => {},
});

function applyLang(lang: Lang) {
  const root = document.documentElement;
  root.lang = lang === "fa" ? "fa" : "en";
  root.dir = lang === "fa" ? "rtl" : "ltr";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  /* Persian is the default build; English is the opt-in second language. */
  const [lang, setLangState] = useState<Lang>("fa");

  useEffect(() => {
    // The inline script in the root layout may have already set lang/dir pre-paint.
    const fromDom = document.documentElement.lang === "en" ? "en" : "fa";
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      stored = null;
    }
    const initial: Lang = stored === "fa" || stored === "en" ? stored : fromDom;
    setLangState(initial);
    applyLang(initial);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    applyLang(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "fa" ? "en" : "fa";
      applyLang(next);
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, isFa: lang === "fa", setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
