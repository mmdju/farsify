"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";
import { ui } from "@/lib/i18n";

export function SiteHeader({ className = "" }: { className?: string }) {
  const { lang } = useLanguage();

  return (
    <header className={`mx-auto flex h-16 w-full max-w-lg items-center justify-between ${className}`}>
      <Link aria-label={ui[lang].homeAria} href="/">
        <Logo />
      </Link>
      <div className="flex items-center gap-1">
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
