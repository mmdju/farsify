import type { Metadata } from "next";
import { ProjectsPageContent } from "@/components/pages/ProjectsPageContent";
import { getDictionary } from "@/i18n/dictionary";

const t = getDictionary("fa");

export const metadata: Metadata = {
  title: `${t.nav.projects} | ${t.meta.name}`,
  description: t.meta.description,
  openGraph: {
    title: `${t.nav.projects} | ${t.meta.name}`,
    description: t.meta.description,
    images: ["/images/og.png"],
  },
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
