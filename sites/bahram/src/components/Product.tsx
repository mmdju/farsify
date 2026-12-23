"use client";
import { Product } from "@/types/products";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Heading } from "./Heading";
import { Paragraph } from "./Paragraph";
import { Prose } from "./Prose";
import { Tag } from "./Tag";
import { useI18n } from "@/i18n/context";

export const SingleProduct = ({ product }: { product: Product }) => {
  const { isFa, t } = useI18n();
  const [activeImage, setActiveImage] = useState<StaticImageData | string>(
    product.thumbnail
  );
  const title = isFa && product.fa ? product.fa.title : product.title;
  const description =
    isFa && product.fa ? product.fa.description : product.description;
  const content = isFa && product.fa ? product.fa.content : product.content;

  return (
    <div>
      <div
        key={product.slug}
        className="anim-fade-slide relative overflow-hidden rounded-xl border border-neutral-100 dark:border-neutral-800"
      >
        <Image
          src={activeImage}
          alt={`${t.projects.productThumbnailAlt}: ${title}`}
          height={1000}
          width={1000}
          priority
          loading="eager"
          style={{ width: "100%", height: "auto" }}
          className="block object-contain"
        />
      </div>

      <div className="my-6 flex flex-wrap justify-center gap-3">
        {product.images.map((image, idx) => {
          const isActive = activeImage === image;
          return (
            <button
              type="button"
              onClick={() => setActiveImage(image)}
              key={`image-thumbnail-${idx}`}
              aria-label={`${t.projects.viewImage} ${idx + 1}`}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-lg p-0.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive
                  ? "ring-2 ring-sky-500 ring-offset-2 ring-offset-white dark:ring-offset-neutral-900"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              <Image
                src={image}
                alt={`${t.projects.productThumbnailAlt} ${idx + 1}`}
                height={1000}
                width={1000}
                className="h-16 w-24 rounded-md border border-neutral-100 object-cover object-top dark:border-neutral-800 md:h-28 md:w-44"
              />
            </button>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <Heading as="h1" className="font-black">
          {title}
        </Heading>
        <div className="flex flex-wrap gap-2">
          {product.stack?.map((stack: string) => (
            <Tag key={stack} ltr>
              {stack}
            </Tag>
          ))}
        </div>
      </div>

      <Paragraph className="mt-4 max-w-2xl">{description}</Paragraph>

      <Prose className="mt-6">{content}</Prose>

      <Link
        href="/projects"
        prefetch={false}
        className="group mt-10 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-bold text-secondary shadow-sm transition-colors hover:text-primary dark:border-neutral-700 dark:bg-neutral-800"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:translate-x-0.5"
          aria-hidden="true"
        >
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
        {t.projects.backToProjects}
      </Link>
    </div>
  );
};
