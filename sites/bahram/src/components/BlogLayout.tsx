"use client";
import type { ReactNode, SVGProps } from "react";
import Image from "next/image";
import { formatDate } from "@/lib/formatDate";
import { Prose } from "@/components/Prose";
import { Container } from "./Container";
import { Heading } from "./Heading";
import Link from "next/link";
import { useI18n } from "@/i18n/context";

function ArrowLeftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.25 11.25 3.75 8m0 0 3.5-3.25M3.75 8h8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type BlogLayoutProps = {
  children: ReactNode;
  meta: {
    title: string;
    date: string;
    image: string;
    author?: string;
  };
};

export function BlogLayout({ children, meta }: BlogLayoutProps) {
  const { t, locale } = useI18n();

  return (
    <Container>
      <article>
        <header className="flex flex-col">
          <Link
            href="/blog"
            prefetch={false}
            aria-label={t.blog.backToArticles}
            title={t.blog.backToArticles}
            className="mb-5 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-secondary shadow-sm transition-colors hover:text-primary dark:border-neutral-700 dark:bg-neutral-800"
          >
            <ArrowLeftIcon className="h-4 w-4 stroke-current rtl:-scale-x-100" />
          </Link>

          <Heading className="font-black">{meta.title}</Heading>
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-secondary">
            <time dateTime={meta.date}>
              {formatDate(meta.date, locale)}
            </time>
            {meta.author ? (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {t.blog.authorLabel} {meta.author}
                </span>
              </>
            ) : null}
          </div>
          <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-neutral-100 bg-gray-100 dark:border-neutral-800 dark:bg-neutral-800">
            <Image
              src={meta.image}
              alt={`${t.blog.thumbnailAlt}: ${meta.title}`}
              height={800}
              width={800}
              priority
              loading="eager"
              sizes="(max-width: 768px) 100vw, 896px"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </header>
        <Prose className="mt-8">{children}</Prose>
      </article>
    </Container>
  );
}
