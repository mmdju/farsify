import type { Metadata } from "next";
import { BlogPageContent } from "@/components/pages/BlogPageContent";
import { getDictionary } from "@/i18n/dictionary";

const t = getDictionary("fa");

export const metadata: Metadata = {
  title: `${t.nav.blog} | ${t.meta.name}`,
  description: t.meta.description,
  openGraph: {
    title: `${t.nav.blog} | ${t.meta.name}`,
    description: t.meta.description,
    images: ["/images/og.png"],
  },
};

export default function BlogPage() {
  return <BlogPageContent />;
}
