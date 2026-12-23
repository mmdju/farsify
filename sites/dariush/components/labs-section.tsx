"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Defer } from "@/components/defer";
import { labRegistry } from "@/components/labs/registry";
import { useLanguage } from "@/components/language-provider";
import { showcaseLabs } from "@/content/labs";
import { labsFa } from "@/content/labs-fa";
import { faDigits, ui } from "@/lib/i18n";
import { playSound } from "@/lib/utils";

const POSITION_KEY = "labs-carousel-position";

const ArrowLeft = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 15H12C15.7712 15 17.6569 15 18.8284 13.8284C20 12.6569 20 10.7712 20 7V4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    <path d="M8.99996 20C8.99996 20 4.00001 16.3176 4 15C3.99999 13.6824 9 10 9 10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
  </svg>
);

const ArrowRight = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M19 15H12C8.22876 15 6.34315 15 5.17157 13.8284C4 12.6569 4 10.7712 4 7V4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    <path d="M15 20C15 20 20 16.3176 20 15C20 13.6824 15 10 15 10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
  </svg>
);

export function LabsSection() {
  const { lang, isFa } = useLanguage();
  const t = ui[lang];
  const scroller = useRef<HTMLDivElement>(null);
  const lastSound = useRef(-Infinity);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const remaining = el.scrollWidth - el.clientWidth - el.scrollLeft;
    const atStart = el.scrollLeft <= 2;
    const atEnd = remaining <= 2;
    setEdges((prev) => (prev.atStart === atStart && prev.atEnd === atEnd ? prev : { atStart, atEnd }));
  }, []);

  const scrollBy = useCallback((direction: number) => {
    const el = scroller.current;
    if (!el) return;
    const remaining = el.scrollWidth - el.clientWidth - el.scrollLeft;
    if ((direction < 0 && el.scrollLeft <= 2) || (direction > 0 && remaining <= 2)) return;
    const now = performance.now();
    if (now - lastSound.current >= 50) {
      lastSound.current = now;
      playSound("select", { emphasis: "subtle", direction: direction < 0 ? "back" : "forward" });
    }
    el.scrollBy({ left: direction * Math.min(el.clientWidth * 0.82, 540), behavior: "smooth" });
  }, []);

  useLayoutEffect(() => {
    const el = scroller.current;
    const stored = sessionStorage.getItem(POSITION_KEY);
    if (!el || !stored) return;
    const value = Number(stored);
    if (!Number.isFinite(value)) return;
    const previous = el.style.scrollBehavior;
    el.style.scrollBehavior = "auto";
    el.scrollLeft = value;
    el.style.scrollBehavior = previous;
    measure();
  }, [measure]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <section id="labs" aria-labelledby="labs-heading" className="-mt-10">
      <div className="mx-auto mb-5 flex max-w-lg items-center justify-between gap-4 text-xs leading-5">
        <h2 id="labs-heading" className="font-medium text-foreground/50">
          {t.labs} <span className="mx-1.5">/</span>
          <span>{isFa ? faDigits(showcaseLabs.length) : showcaseLabs.length}</span>
        </h2>
        <a href="#labs" className="text-foreground/50 transition-colors hover:text-foreground focus-visible:text-foreground">
          {t.experimentalComponents}
        </a>
      </div>

      <div className="[--info:oklch(0.715_0.151_244)] [--spectrum-peach:oklch(0.88_0.09_49)] [--spectrum-violet:oklch(0.65_0.21_292)] [--success:oklch(0.728_0.204_151.5)]">
        <div className="relative -mx-3 sm:-mx-6">
          <div
            ref={scroller}
            dir="ltr"
            aria-label={t.showcaseAria}
            role="region"
            tabIndex={0}
            data-scroll-at-start={edges.atStart}
            data-scroll-at-end={edges.atEnd}
            onKeyDown={(event) => {
              if (event.key === "Enter") dragged.current = false;
              if (event.target === event.currentTarget && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
                event.preventDefault();
                scrollBy(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}
            onPointerDown={(event) => {
              pointer.current = { x: event.clientX, y: event.clientY };
              dragged.current = false;
            }}
            onPointerMove={(event) => {
              const start = pointer.current;
              if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) dragged.current = true;
            }}
            onPointerUp={() => {
              pointer.current = null;
            }}
            onPointerCancel={() => {
              pointer.current = null;
            }}
            onScroll={measure}
            className="scroll-fade-x overflow-x-auto scroll-smooth overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex w-max snap-x snap-mandatory gap-5 px-[max(1rem,calc(50%_-_12rem))] py-1 sm:gap-6 sm:px-[max(1.5rem,calc(50%_-_16rem))]">
              {showcaseLabs.map((lab) => {
                const entry = labRegistry[lab.slug];
                const Preview = entry?.Preview;
                return (
                  <article className="group w-[min(82vw,30rem)] shrink-0 snap-start" key={lab.slug}>
                    <div className="relative flex h-[min(62vw,27rem)] min-h-[20rem] has-[>[data-growth-chart]]:min-h-[calc(clamp(160px,22vh,194px)_+_200px)] items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-muted p-5 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--card)_75%,transparent)] sm:h-[27rem] sm:p-7">
                      <Link
                        href={`/labs/${lab.slug}`}
                        /* A static export has no payload to prefetch; asking
                         * for one only logs a 404 in the console. */
                        prefetch={false}
                        aria-label={
                          isFa
                            ? `${t.viewLabDetails}: ${labsFa[lab.slug]?.cardLabel ?? lab.cardLabel}`
                            : `View ${lab.slug.replaceAll("-", " ")} lab details`
                        }
                        onClick={(event) => {
                          if (dragged.current) {
                            event.preventDefault();
                          } else if (scroller.current) {
                            sessionStorage.setItem(POSITION_KEY, String(scroller.current.scrollLeft));
                          }
                        }}
                        className="absolute inset-0 z-0 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <span className="sr-only">{t.viewLabDetails}</span>
                      </Link>

                      <div className="relative z-10 flex h-full w-full items-center justify-center pointer-events-none">
                        <Defer>{Preview ? <Preview /> : null}</Defer>
                      </div>
                    </div>
                    <div className="mt-3 px-0.5 text-[13px]">
                      <span className="text-foreground/65">
                        {isFa ? (labsFa[lab.slug]?.cardLabel ?? lab.cardLabel) : lab.cardLabel}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-5 flex max-w-lg items-center gap-2 px-4 sm:px-0">
          <button
            type="button"
            aria-label={t.previousComponents}
            disabled={edges.atStart}
            onClick={() => scrollBy(-1)}
            className="grid size-8 place-items-center rounded-md border border-border bg-card text-foreground/65 hover:text-foreground/70 transition disabled:pointer-events-none disabled:opacity-35 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            aria-label={t.nextComponents}
            disabled={edges.atEnd}
            onClick={() => scrollBy(1)}
            className="grid size-8 place-items-center rounded-md border border-border bg-card text-foreground/65 hover:text-foreground/70 transition disabled:pointer-events-none disabled:opacity-35 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
