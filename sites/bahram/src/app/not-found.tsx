"use client";

import Link from "next/link";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Paragraph } from "@/components/Paragraph";
import { useI18n } from "@/i18n/context";

export default function NotFound() {
  const { t, isFa, locale } = useI18n();

  return (
    <Container>
      <span className="mb-3 block text-4xl leading-none" aria-hidden="true">
        🧭
      </span>
      <Heading className="font-black" lang={locale}>
        {isFa ? "۴۰۴" : "404"}
      </Heading>
      <Heading
        as="h2"
        className="mt-2 text-xl font-black md:text-2xl lg:text-2xl"
      >
        {t.notFound.title}
      </Heading>
      <Paragraph className="mt-4 max-w-xl">{t.notFound.description}</Paragraph>
      <Link
        href="/"
        prefetch={false}
        className="mt-8 inline-flex h-10 items-center gap-2 rounded-full bg-neutral-900 px-5 text-sm font-bold text-white transition hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="rtl:-scale-x-100"
          aria-hidden="true"
        >
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
        {t.notFound.backHome}
      </Link>
    </Container>
  );
}
