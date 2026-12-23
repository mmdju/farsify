"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { ui } from "@/lib/i18n";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isFa = mounted && lang === "fa";

  return (
    <button
      type="button"
      aria-label={isFa ? ui.fa.switchToEn : ui.en.switchToFa}
      aria-pressed={isFa}
      title={isFa ? ui.fa.switchToEn : ui.en.switchToFa}
      onClick={toggleLang}
      className="grid size-8 place-items-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {isFa ? (
        <span aria-hidden="true" className="text-[11px] leading-none font-semibold tracking-[0.06em]">
          EN
        </span>
      ) : (
        <span aria-hidden="true" className="font-fa translate-y-[2.5px] text-[15px] leading-none font-bold">
          فا
        </span>
      )}
    </button>
  );
}
