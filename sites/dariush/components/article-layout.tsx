"use client";

import Link from "next/link";
import type { TocSection } from "@/components/article-toc";
import { ArticleToc } from "@/components/article-toc";
import { ArticleEnhancer } from "@/components/article-enhancer";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";
import { ui } from "@/lib/i18n";

const ArrowBack = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    color="currentColor"
    className="size-3.5 transition-transform group-hover:-translate-x-0.5"
    strokeWidth="2"
    stroke="currentColor"
  >
    <path d="M11 6H15.5C17.9853 6 20 8.01472 20 10.5C20 12.9853 17.9853 15 15.5 15H4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    <path d="M6.99998 12C6.99998 12 4.00001 14.2095 4 15C3.99999 15.7906 7 18 7 18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
  </svg>
);

export function ArticleLayout({
  sections,
  sectionsFa,
  articleClassName = "min-w-0 text-sm leading-normal text-foreground/65",
  backHref = "/",
  gridClassName = "lg:grid-cols-[200px_minmax(0,688px)] lg:gap-x-[140px]",
  children,
}: {
  sections: TocSection[];
  sectionsFa?: TocSection[];
  articleClassName?: string;
  backHref?: string;
  gridClassName?: string;
  children: React.ReactNode;
}) {
  const { lang, isFa } = useLanguage();
  const t = ui[lang];
  const localizedSections = isFa && sectionsFa ? sectionsFa : sections;

  return (
    <main className="min-h-dvh bg-background px-3 py-16 geist-portfolio-type font-normal text-foreground sm:px-10 sm:py-20 lg:px-16">
      <ArticleEnhancer />
      <div className={`mx-auto max-w-[1076px] lg:grid ${gridClassName}`}>
        <aside className="mb-4 sm:mb-12 lg:sticky lg:top-20 lg:mb-0 lg:h-[calc(100dvh-10rem)]">
          <div className="mt-7 flex items-center justify-between gap-3 sm:m-7">
            <Link
              href={backHref}
              className="group inline-flex items-center gap-2 text-xs font-normal text-foreground transition-colors hover:text-foreground focus-visible:text-foreground"
            >
              <span className={`inline-flex size-3.5 shrink-0 items-center justify-center ${isFa ? "-scale-x-100" : ""}`}>
                <ArrowBack />
              </span>
              {t.back}
            </Link>
            <LanguageToggle />
          </div>
          <ArticleToc sections={localizedSections} />
        </aside>
        <article className={articleClassName}>{children}</article>
      </div>
    </main>
  );
}
