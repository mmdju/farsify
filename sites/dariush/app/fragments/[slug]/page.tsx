import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/article-layout";
import { LocalizedBody } from "@/components/localized-body";
import { fragments } from "@/content/fragments";
import { tocFa } from "@/content/toc-fa";

export function generateStaticParams() {
  return Object.keys(fragments).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = fragments[slug];
  if (!entry) return {};
  return { title: `${entry.meta.title} | Dariush Radmanesh`, description: entry.description };
}

export default async function FragmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = fragments[slug];
  if (!entry) notFound();

  return (
    <ArticleLayout sections={entry.meta.sections} sectionsFa={tocFa[slug]}>
      <LocalizedBody slug={slug} />
    </ArticleLayout>
  );
}
