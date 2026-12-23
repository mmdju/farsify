"use client";

import { Blogs } from "@/components/Blogs";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { useI18n } from "@/i18n/context";
import { getAllBlogs } from "@/lib/getAllBlogs";

export function BlogPageContent() {
  const { t, locale } = useI18n();
  const blogs = getAllBlogs(locale).map(
    ({ slug, title, description, date, image, tags }) => ({
      slug,
      title,
      description,
      date,
      image,
      tags,
    })
  );

  return (
    <Container>
      <span className="mb-3 block text-4xl leading-none" aria-hidden="true">
        📝
      </span>
      <Heading className="font-black">{t.blog.heading}</Heading>
      <Paragraph className="mt-4 max-w-2xl">
        {t.blog.introBefore}
        <Highlight>{t.blog.introHighlight}</Highlight>
        {t.blog.introAfter}
      </Paragraph>
      <Blogs blogs={blogs} />
    </Container>
  );
}
