"use client";

import CleanCodeFa from "@/app/blog/clean-code/content.fa.mdx";
import CleanCodeEn from "@/app/blog/clean-code/content.mdx";
import DarkModeFa from "@/app/blog/dark-mode-with-nextjs/content.fa.mdx";
import DarkModeEn from "@/app/blog/dark-mode-with-nextjs/content.mdx";
import ClientsFa from "@/app/blog/how-to-win-clients/content.fa.mdx";
import ClientsEn from "@/app/blog/how-to-win-clients/content.mdx";
import TailwindFa from "@/app/blog/tailwindcss-tips-and-tricks/content.fa.mdx";
import TailwindEn from "@/app/blog/tailwindcss-tips-and-tricks/content.mdx";
import { useI18n } from "@/i18n/context";
import type { BlogSlug } from "@/constants/blogs";

const contents: Record<
  BlogSlug,
  { fa: React.ComponentType; en: React.ComponentType }
> = {
  "clean-code": { fa: CleanCodeFa, en: CleanCodeEn },
  "dark-mode-with-nextjs": { fa: DarkModeFa, en: DarkModeEn },
  "how-to-win-clients": { fa: ClientsFa, en: ClientsEn },
  "tailwindcss-tips-and-tricks": { fa: TailwindFa, en: TailwindEn },
};

export function BlogPostContent({ slug }: { slug: BlogSlug }) {
  const { isFa } = useI18n();
  const pair = contents[slug];
  const Content = isFa ? pair.fa : pair.en;
  return <Content />;
}
