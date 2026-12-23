"use client";

import React, { useState, useRef, type ReactNode } from "react";
import clsx from "clsx";
import { useI18n } from "@/i18n/context";

type CodeWindowProps = {
  title?: string;
  children: ReactNode;
};

export const CodeWindow = ({ title, children }: CodeWindowProps) => {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const childRef = useRef<HTMLDivElement>(null);

  const handleClick = () => {
    if (!childRef.current) return;
    const textToCopy = childRef.current.innerText;
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => {
        // clipboard permission denied; keep the button label unchanged
      });
  };

  return (
    <div
      dir="ltr"
      className={clsx(
        "bg-slate-900 rounded-xl w-auto overflow-hidden flex flex-col my-10 prose prose-sm",
        "prose prose-slate max-w-none dark:prose-invert dark:text-slate-400",
        // headings
        "prose-headings:scroll-mt-28 prose-headings:font-display prose-headings:font-normal lg:prose-headings:scroll-mt-[8.5rem]",
        // lead
        "prose-lead:text-slate-500 dark:prose-lead:text-slate-400",
        // links
        "prose-a:font-semibold dark:prose-a:text-sky-400",
        // link underline
        "prose-a:no-underline prose-a:shadow-[inset_0_-2px_0_0_var(--tw-prose-background,#fff),inset_0_calc(-1*(var(--tw-prose-underline-size,4px)+2px))_0_0_var(--tw-prose-underline,theme(colors.sky.300))] hover:prose-a:[--tw-prose-underline-size:6px] dark:[--tw-prose-background:theme(colors.slate.900)] dark:prose-a:shadow-[inset_0_calc(-1*var(--tw-prose-underline-size,2px))_0_0_var(--tw-prose-underline,theme(colors.sky.800))] dark:hover:prose-a:[--tw-prose-underline-size:6px]",
        // pre
        "prose-pre:text-[13px] prose-pre:leading-6 prose-pre:rounded-xl prose-pre:bg-slate-900 prose-pre:shadow-lg dark:prose-pre:bg-slate-800/60 dark:prose-pre:shadow-none dark:prose-pre:ring-1 dark:prose-pre:ring-slate-300/10",
        // hr
        "dark:prose-hr:border-slate-800"
      )}
    >
      <div className="flex items-center justify-between gap-3 bg-slate-800 px-4 py-2.5">
        <p className="rounded-md bg-emerald-400/10 px-2 py-0.5 text-[13px] font-medium leading-6 text-emerald-300">
          {title}
        </p>

        <button
          type="button"
          onClick={handleClick}
          className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium leading-5 text-slate-200 transition-colors hover:bg-white/10"
        >
          {copied ? t.contact.copied : t.contact.copy}
        </button>
      </div>

      <div ref={childRef} className="overflow-x-auto code-scroll" dir="ltr">
        {children}
      </div>
    </div>
  );
};
