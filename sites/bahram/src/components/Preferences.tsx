"use client";

import { IconMoon, IconSun } from "./icons";
import { useI18n } from "@/i18n/context";

export const Preferences = () => {
  const { t, locale, theme, toggleLocale, toggleTheme } = useI18n();
  const isFa = locale === "fa";
  const isDark = theme === "dark";

  const shell =
    "flex h-9 items-center rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 shadow-sm";

  const segment = (active: boolean) =>
    [
      "flex h-full flex-1 items-center justify-center rounded-full px-2 text-sm font-bold leading-none transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
      active
        ? "bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 shadow"
        : "text-secondary hover:text-primary",
    ].join(" ");

  return (
    <div className="flex items-center gap-2">
      {/* Language segmented control */}
      <div className={`${shell} flex-1 p-1`} role="group" aria-label={t.preferences.language}>
        <button
          type="button"
          onClick={() => !isFa && toggleLocale()}
          aria-pressed={isFa}
          aria-label={t.preferences.switchToFa}
          title={t.preferences.switchToFa}
          className={segment(isFa)}
        >
          {t.preferences.faShort}
        </button>
        <button
          type="button"
          onClick={() => isFa && toggleLocale()}
          aria-pressed={!isFa}
          aria-label={t.preferences.switchToEn}
          title={t.preferences.switchToEn}
          className={segment(!isFa)}
          dir="ltr"
        >
          {t.preferences.enShort}
        </button>
      </div>

      {/* Theme toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={
          isDark ? t.preferences.switchToLight : t.preferences.switchToDark
        }
        aria-pressed={isDark}
        title={isDark ? t.preferences.switchToLight : t.preferences.switchToDark}
        className={`${shell} w-9 shrink-0 justify-center text-secondary hover:text-primary hover:scale-105 active:scale-95 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400`}
      >
        {isDark ? (
          <IconSun className="h-[18px] w-[18px]" />
        ) : (
          <IconMoon className="h-[18px] w-[18px]" />
        )}
      </button>
    </div>
  );
};
