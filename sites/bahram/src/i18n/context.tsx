"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  getDictionary,
  isLocale,
  isTheme,
  type Dictionary,
  type Locale,
  type Theme,
} from "./dictionary";
import { getPageMeta } from "@/lib/pageTitle";

export const LOCALE_COOKIE = "locale";
export const THEME_COOKIE = "theme";

type I18nContextValue = {
  locale: Locale;
  theme: Theme;
  t: Dictionary;
  isFa: boolean;
  toggleLocale: () => void;
  toggleTheme: () => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
}

function readStored(name: string): string | null {
  try {
    const local = localStorage.getItem(name);
    if (local) return local;
  } catch {
    // storage may be unavailable in private mode
  }
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function writeStored(name: string, value: string) {
  setCookie(name, value);
  try {
    localStorage.setItem(name, value);
  } catch {
    // ignore
  }
}

function getLocaleSnapshot(): Locale {
  const value = readStored(LOCALE_COOKIE);
  return isLocale(value) ? value : "fa";
}

function getThemeSnapshot(): Theme {
  const value = readStored(THEME_COOKIE);
  return isTheme(value) ? value : "light";
}

function applyDocument(locale: Locale, theme: Theme) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = locale === "fa" ? "rtl" : "ltr";
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(onChange: () => void) {
  const handleStorage = () => {
    applyDocument(getLocaleSnapshot(), getThemeSnapshot());
    onChange();
  };
  listeners.add(onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

const getServerLocale = (): Locale => "fa";
const getServerTheme = (): Theme => "light";

export function I18nProvider({
  initialLocale = "fa",
  initialTheme = "light",
  children,
}: {
  initialLocale?: Locale;
  initialTheme?: Theme;
  children: ReactNode;
}) {
  // On the server (and during hydration) the exported HTML defaults are used.
  // On the client these read the values the inline <head> script already applied.
  const storedLocale = useSyncExternalStore(
    subscribe,
    getLocaleSnapshot,
    () => initialLocale ?? getServerLocale()
  );
  const storedTheme = useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    () => initialTheme ?? getServerTheme()
  );

  const toggleLocale = useCallback(() => {
    const next: Locale = getLocaleSnapshot() === "fa" ? "en" : "fa";
    writeStored(LOCALE_COOKIE, next);
    applyDocument(next, getThemeSnapshot());
    emitChange();
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = getThemeSnapshot() === "dark" ? "light" : "dark";
    writeStored(THEME_COOKIE, next);
    applyDocument(getLocaleSnapshot(), next);
    emitChange();
  }, []);

  const pathname = usePathname();
  const t = getDictionary(storedLocale);

  // Keep the browser title and share metadata in the active language.
  // Applied once directly, then again a frame later: on a fresh load with a
  // stored locale, Next's static metadata can overwrite the title right after
  // hydration settles.
  useEffect(() => {
    const meta = getPageMeta(pathname, storedLocale, t);
    const apply = () => {
      document.title = meta.title;
      const setAttr = (selector: string, attr: string, value: string) => {
        const node = document.querySelector(selector);
        if (node) node.setAttribute(attr, value);
      };
      setAttr('meta[name="description"]', "content", meta.description);
      setAttr('meta[property="og:title"]', "content", meta.title);
      setAttr('meta[property="og:description"]', "content", meta.description);
      setAttr(
        'meta[property="og:locale"]',
        "content",
        storedLocale === "fa" ? "fa_IR" : "en_US"
      );
      setAttr('meta[name="twitter:title"]', "content", meta.title);
      setAttr('meta[name="twitter:description"]', "content", meta.description);
    };
    apply();
    const raf = requestAnimationFrame(apply);
    const timer = window.setTimeout(apply, 250);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [pathname, storedLocale, t]);

  const value: I18nContextValue = {
    locale: storedLocale,
    theme: storedTheme,
    t,
    isFa: storedLocale === "fa",
    toggleLocale,
    toggleTheme,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
