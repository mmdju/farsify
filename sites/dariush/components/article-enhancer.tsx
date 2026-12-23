"use client";

import { useEffect } from "react";

/** Makes the generated article's copy-code buttons work again. */
export function ArticleEnhancer() {
  useEffect(() => {
    const onClick = async (event: MouseEvent) => {
      const button = (event.target as HTMLElement)?.closest?.('[data-slot="code-block-copy-button"]') as HTMLElement | null;
      if (!button) return;
      const block = button.closest('[data-slot="code-block"]');
      const content =
        block?.querySelector("pre")?.textContent ??
        block?.querySelector('[data-slot="code-block-content"]')?.textContent ??
        "";
      try {
        await navigator.clipboard.writeText(content);
        const original = button.getAttribute("aria-label");
        button.setAttribute("aria-label", "Copied");
        button.dataset.copied = "true";
        setTimeout(() => {
          button.setAttribute("aria-label", original || "Copy");
          delete button.dataset.copied;
        }, 1400);
      } catch {
        /* clipboard blocked */
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
