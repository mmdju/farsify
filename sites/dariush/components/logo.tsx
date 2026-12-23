"use client";

import { useLanguage } from "@/components/language-provider";

/**
 * The wordmark in the header: the name, set in the page's own type.
 *
 * It follows the language switch, so the header reads in the language the
 * visitor is reading; a hand-drawn mark would have to be redrawn per language.
 */
export function Logo({ className = "" }: { className?: string }) {
  const { isFa } = useLanguage();

  return (
    <span
      className={`block text-[17px] leading-none font-semibold tracking-[-0.02em] text-foreground ${className}`}
    >
      {isFa ? "داریوش" : "Dariush"}
    </span>
  );
}
