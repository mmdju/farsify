"use client";

import { Container } from "@/components/Container";
import { SingleProduct } from "@/components/Product";
import { products } from "@/constants/products";

export function ProjectDetailContent({ slug }: { slug: string }) {
  const product = products.find((item) => item.slug === slug);
  if (!product) return null;
  return (
    <Container>
      <SingleProduct key={slug} product={product} />
    </Container>
  );
}
