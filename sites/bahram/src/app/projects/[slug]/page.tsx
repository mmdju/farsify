import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailContent } from "@/components/pages/ProjectDetailContent";
import { products } from "@/constants/products";
import { getDictionary } from "@/i18n/dictionary";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  const t = getDictionary("fa");
  if (!product) {
    return {
      title: `${t.nav.projects} | ${t.meta.name}`,
      description: t.meta.description,
    };
  }
  return {
    title: `${product.fa.title} | ${t.meta.name}`,
    description: product.fa.description,
    openGraph: {
      title: product.fa.title,
      description: product.fa.description,
      images: [product.thumbnail],
    },
  };
}

export default async function SingleProjectPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProjectDetailContent slug={slug} />;
}
