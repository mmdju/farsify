import type { Metadata } from "next";
import { ResumePageContent } from "@/components/pages/ResumePageContent";
import { getDictionary } from "@/i18n/dictionary";

const t = getDictionary("fa");

export const metadata: Metadata = {
  title: `${t.resume.heading} | ${t.meta.name}`,
  description: t.meta.description,
  openGraph: {
    title: `${t.resume.heading} | ${t.meta.name}`,
    description: t.meta.description,
    images: ["/images/og.png"],
  },
};

export default function ResumePage() {
  return <ResumePageContent />;
}
