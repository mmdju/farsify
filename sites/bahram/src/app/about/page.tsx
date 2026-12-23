import type { Metadata } from "next";
import { AboutPageContent } from "@/components/pages/AboutPageContent";
import { getDictionary } from "@/i18n/dictionary";

const t = getDictionary("fa");

export const metadata: Metadata = {
  title: `${t.about.heading} | ${t.meta.name}`,
  description: t.meta.description,
  openGraph: {
    title: `${t.about.heading} | ${t.meta.name}`,
    description: t.meta.description,
    images: ["/images/og.png"],
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
