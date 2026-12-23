import type { Locale } from "@/i18n/dictionary";
import { blogMetas, blogSlugs, type BlogMeta } from "@/constants/blogs";
import CleanCodeFa from "@/app/blog/clean-code/content.fa.mdx";
import CleanCodeEn from "@/app/blog/clean-code/content.mdx";
import DarkModeFa from "@/app/blog/dark-mode-with-nextjs/content.fa.mdx";
import DarkModeEn from "@/app/blog/dark-mode-with-nextjs/content.mdx";
import ClientsFa from "@/app/blog/how-to-win-clients/content.fa.mdx";
import ClientsEn from "@/app/blog/how-to-win-clients/content.mdx";
import TailwindFa from "@/app/blog/tailwindcss-tips-and-tricks/content.fa.mdx";
import TailwindEn from "@/app/blog/tailwindcss-tips-and-tricks/content.mdx";

export type { BlogMeta };

export type BlogEntry = BlogMeta & {
  slug: string;
  component: unknown;
};

const components: Record<Locale, Record<string, unknown>> = {
  fa: {
    "clean-code": CleanCodeFa,
    "dark-mode-with-nextjs": DarkModeFa,
    "how-to-win-clients": ClientsFa,
    "tailwindcss-tips-and-tricks": TailwindFa,
  },
  en: {
    "clean-code": CleanCodeEn,
    "dark-mode-with-nextjs": DarkModeEn,
    "how-to-win-clients": ClientsEn,
    "tailwindcss-tips-and-tricks": TailwindEn,
  },
};

export function getAllBlogs(locale: Locale = "fa"): BlogEntry[] {
  const blogs = blogSlugs.map((slug) => ({
    slug,
    ...blogMetas[slug][locale],
    component: components[locale][slug],
  }));

  return blogs.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });
}
