"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { labRegistry } from "@/components/labs/registry";
import { useLanguage } from "@/components/language-provider";
import { getLab } from "@/content/labs";
import { labsFa } from "@/content/labs-fa";
import { ui } from "@/lib/i18n";
import labNotes from "@/content/lab-notes.json";
import labNotesFa from "@/content/lab-notes-fa.json";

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
    <path
      d="M11 6H15.5C17.9853 6 20 8.01472 20 10.5C20 12.9853 17.9853 15 15.5 15H4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
    <path
      d="M6.99998 12C6.99998 12 4.00001 14.2095 4 15C3.99999 15.7906 7 18 7 18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);

export function LabPageContent({ slug }: { slug: string }) {
  const { lang, isFa } = useLanguage();
  const t = ui[lang];
  const lab = getLab(slug);
  const entry = labRegistry[slug];
  if (!lab || !entry) return null;
  const Demo = entry.Demo;

  const fa = labsFa[slug];
  const title = isFa && fa ? fa.title : lab.title;
  const description = isFa && fa ? fa.description : lab.description;

  type NotesShape = Record<string, { hint: string | null; notes: { term: string; description: string }[] }>;
  const allNotes = (isFa ? labNotesFa : labNotes) as NotesShape;
  const extra = allNotes[slug];

  return (
    <main className="geist-portfolio-type min-h-svh px-3 pt-6 pb-20 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-lg">
        <SiteHeader />

        <div className="mt-6">
          <Link
            href="/#labs"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground"
          >
            <span className={`inline-flex size-3.5 shrink-0 items-center justify-center ${isFa ? "-scale-x-100" : ""}`}>
              <ArrowBack />
            </span>
            {t.back}
          </Link>
          <div className="mt-5">
            <h1 className="mt-3 text-xl text-foreground">{title}</h1>
            <p
              className={`mt-4 max-w-xl text-sm font-normal tracking-normal text-foreground/65 ${
                isFa ? "leading-7 sm:leading-7" : "leading-6 sm:leading-5"
              }`}
            >
              {description}
            </p>
          </div>
        </div>

        <section aria-label={`${isFa ? "دموی تعاملی" : "Interactive"} ${title} ${isFa ? "" : "demo"}`} dir="ltr" className={lab.demoClassName}>
          <Demo />
        </section>

        {extra?.hint && <p className="mt-3 text-center text-xs text-muted-foreground">{extra.hint}</p>}

        {extra?.notes?.length ? (
          <section aria-labelledby="notes-heading" className="mt-14 sm:mt-16">
            <div className="flex items-center gap-2">
              <span
                className={`font-mono text-[11px] text-muted-foreground ${isFa ? "" : "tracking-[0.12em]"}`}
              >
                {t.notes}
              </span>
            </div>
            <h2 id="notes-heading" className="sr-only">
              {t.designNotes}
            </h2>
            <dl className="mt-2 divide-y divide-border/70">
              {extra.notes.map((note) => (
                <div key={note.term} className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr] sm:gap-5">
                  <dt className="text-sm font-medium">{note.term}</dt>
                  <dd className={`text-sm text-foreground/65 ${isFa ? "leading-7" : "leading-6"}`}>{note.description}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </div>
    </main>
  );
}
