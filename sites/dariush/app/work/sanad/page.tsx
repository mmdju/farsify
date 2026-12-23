import type { Metadata } from "next";
import { ArticleLayout } from "@/components/article-layout";
import { LocalizedSanad } from "@/components/localized-body";
import { tocFa } from "@/content/toc-fa";
import meta from "@/content/work/sanad.json";

export const metadata: Metadata = {
  title: "Sanad | Dariush Radmanesh",
  description: "How Sanad, a SaaS for creating and managing contracts, was built.",
};

export default function SanadPage() {
  return (
    <ArticleLayout
      sections={meta.sections}
      sectionsFa={tocFa["sanad"]}
      backHref="/#work"
      gridClassName="lg:grid-cols-[236px_minmax(0,688px)] lg:gap-x-[100px]"
    >
      <LocalizedSanad />
    </ArticleLayout>
  );
}
