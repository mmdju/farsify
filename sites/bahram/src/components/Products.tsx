"use client";
import React from "react";
import { Heading } from "./Heading";
import { Product } from "@/types/products";
import { products } from "@/constants/products";
import Link from "next/link";
import Image from "next/image";
import { Paragraph } from "./Paragraph";
import { Tag } from "./Tag";
import { useI18n } from "@/i18n/context";

export const Products = () => {
  const { isFa, t } = useI18n();
  return (
    <div className="-mx-4 grid grid-cols-1 gap-2">
      {products.map((product: Product, idx: number) => {
        const title = isFa && product.fa ? product.fa.title : product.title;
        return (
          <div
            key={product.slug}
            className="anim-fade-slide"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <Link
              href={`/projects/${product.slug}`}
              prefetch={false}
              className="group flex flex-col gap-4 rounded-2xl p-4 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/60 md:flex-row"
            >
              <Image
                src={product.thumbnail}
                alt={`${t.projects.thumbnailAlt}: ${title}`}
                height={160}
                width={240}
                priority={idx === 0}
                className="h-auto w-full max-w-xs shrink-0 rounded-lg object-cover md:w-60"
              />
              <div className="flex flex-col justify-between">
                <div>
                  <Heading
                    as="h4"
                    className="text-lg font-black md:text-xl lg:text-xl"
                  >
                    {title}
                  </Heading>
                  <Paragraph className="mt-2 max-w-xl text-sm lg:text-sm">
                    {isFa && product.fa
                      ? product.fa.description
                      : product.description}
                  </Paragraph>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.stack?.map((stack: string) => (
                    <Tag key={stack} ltr>
                      {stack}
                    </Tag>
                  ))}
                </div>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
};
