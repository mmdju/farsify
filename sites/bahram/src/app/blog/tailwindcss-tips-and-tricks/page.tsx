import type { Metadata } from "next";
import { BlogPostContent } from "@/components/pages/BlogPostContent";
import { blogMetas } from "@/constants/blogs";
import { getDictionary } from "@/i18n/dictionary";

const meta = blogMetas["tailwindcss-tips-and-tricks"].fa;
const t = getDictionary("fa");

export const metadata: Metadata = {
  title: `${meta.title} | ${t.meta.name}`,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    images: [meta.image],
  },
};

export default function Page() {
  return <BlogPostContent slug="tailwindcss-tips-and-tricks" />;
}
