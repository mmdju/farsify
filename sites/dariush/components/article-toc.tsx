"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { ui } from "@/lib/i18n";

export type TocSection = { id: string; title: string };

export function ArticleToc({ sections }: { sections: TocSection[] }) {
  const { lang } = useLanguage();
  const [active, setActive] = useState(0);
  /* The dot sits on the active row by its measured position, not by a guessed
   * row height: the label height changes with the font and the language. */
  const [dotY, setDotY] = useState(0);
  const links = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const found = sections
      .map((section, index) => ({ index, element: document.getElementById(section.id) }))
      .filter((entry): entry is { index: number; element: HTMLElement } => Boolean(entry.element));
    if (!found.length) return;

    /* One line, 20% down the viewport: the section above it is the one being
     * read. The observer this replaced could not tell the last section from
     * the one before it when the page ended. */
    const update = () => {
      const line = window.innerHeight * 0.2;
      let active = found[0].index;
      for (const entry of found) {
        if (entry.element.getBoundingClientRect().top <= line) active = entry.index;
      }
      const bottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      setActive(bottom ? found[found.length - 1].index : active);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  const place = useCallback(() => {
    const link = links.current[active];
    if (!link) return;
    setDotY(link.offsetTop + link.offsetHeight / 2 - 3);
  }, [active]);

  /* Before paint, and again whenever a row changes height: the Persian face
   * arrives after the first paint with a different line box. */
  useLayoutEffect(() => {
    place();
  }, [place]);

  useEffect(() => {
    const link = links.current[active];
    const list = link?.closest("ul");
    if (!link || !list) return;
    const observer = new ResizeObserver(place);
    observer.observe(link);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active, place]);

  return (
    <nav aria-label={ui[lang].onThisPage} className="hidden lg:block">
      <ul
        role="list"
        className="relative flex flex-col gap-1 ps-6 text-sm [&_a]:text-sm [&_a]:text-muted-foreground [&_a[aria-current=true]]:text-foreground"
      >
        <span
          aria-hidden="true"
          className="absolute inset-s-3 top-0 rounded-full transition-[transform] duration-300 motion-reduce:transition-none"
          style={{
            width: 6,
            height: 6,
            backgroundColor: "var(--primary)",
            transform: `translateY(${dotY}px)`,
          }}
        />
        {sections.map((section, index) => (
          <li key={section.id}>
            <a
              ref={(node) => {
                links.current[index] = node;
              }}
              href={`#${section.id}`}
              aria-current={index === active ? "true" : "false"}
              onClick={(event) => {
                event.preventDefault();
                setActive(index);
                document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${section.id}`);
              }}
              className="flex w-full cursor-pointer items-center rounded-md p-1 text-start text-base transition-colors duration-150 motion-reduce:transition-none hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-1"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
