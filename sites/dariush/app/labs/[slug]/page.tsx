import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LabPageContent } from "@/components/lab-page-content";
import { labRegistry } from "@/components/labs/registry";
import { getLab, labs } from "@/content/labs";

export function generateStaticParams() {
  return labs.map((lab) => ({ slug: lab.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lab = getLab(slug);
  return lab ? { title: `${lab.title} | Dariush Radmanesh`, description: lab.description } : {};
}

export default async function LabPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lab = getLab(slug);
  const entry = labRegistry[slug];
  if (!lab || !entry) notFound();

  return <LabPageContent slug={slug} />;
}
