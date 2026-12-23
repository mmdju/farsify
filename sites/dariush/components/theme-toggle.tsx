"use client";

import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/language-provider";
import { ui } from "@/lib/i18n";

const RAYS = [
  ["M 9 2.4 L 9 4.2", 1],
  ["M 9 13.8 L 9 15.6", 1],
  ["M 2.4 9 L 4.2 9", 1],
  ["M 13.8 9 L 15.6 9", 1],
  ["M 4.35 4.35 L 5.65 5.65", 1],
  ["M 12.35 12.35 L 13.65 13.65", 1],
  ["M 13.65 4.35 L 12.35 5.65", 1],
  ["M 5.65 12.35 L 4.35 13.65", 1],
];

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { lang } = useLanguage();
  const t = ui[lang];
  const [mounted, setMounted] = useState(false);
  const maskId = `moon-${useId().replace(/:/g, "")}`;
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={mounted ? (isDark ? t.switchToLight : t.switchToDark) : t.loadingTheme}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid size-8 place-items-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50"
    >
      <span className="relative block size-[22px]">
        {/* sun */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          focusable="false"
          className={`absolute inset-0 transition-all duration-300 ease-out ${
            isDark ? "scale-50 rotate-45 opacity-0" : "scale-100 rotate-0 opacity-100"
          }`}
        >
          <circle cx="9" cy="9" r="2.1" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {RAYS.map(([d]) => (
              <path key={d as string} d={d as string} />
            ))}
          </g>
        </svg>

        {/* moon */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          focusable="false"
          className={`absolute inset-0 transition-all duration-300 ease-out ${
            isDark ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-45 opacity-0"
          }`}
        >
          <mask id={maskId}>
            <rect width="18" height="18" fill="white" />
            <circle cx="12.4" cy="6.2" r="4.9" fill="black" />
          </mask>
          <circle cx="9" cy="9" r="5.1" fill="currentColor" mask={`url(#${maskId})`} />
        </svg>
      </span>
    </button>
  );
}
