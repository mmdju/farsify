"use client";
import { Blog } from "@/types/blog";
import Image from "next/image";
import React from "react";
import { Heading } from "./Heading";
import { Paragraph } from "./Paragraph";
import { Tag } from "./Tag";
import Link from "next/link";
import { useI18n } from "@/i18n/context";

export const Blogs = ({ blogs }: { blogs: Blog[] }) => {
  const { t } = useI18n();
  return (
    <div className="-mx-4 mt-8 flex flex-col gap-2">
      {blogs.map((blog, index) => (
        <div
          key={blog.slug}
          className="anim-fade-slide"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <Link
            href={`/blog/${blog.slug}`}
            prefetch={false}
            className="block rounded-2xl p-4 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/60"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
              <Image
                src={blog.image}
                alt={`${t.blog.thumbnailAlt}: ${blog.title}`}
                height={200}
                width={200}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-40 w-full max-w-xs rounded-lg object-cover md:max-w-none"
              />
              <div className="flex flex-col md:col-span-3">
                <Heading
                  as="h2"
                  className="text-lg font-black md:text-xl lg:text-xl"
                >
                  {blog.title}
                </Heading>
                <Paragraph className="mt-2 max-w-2xl text-sm lg:text-sm">
                  {blog.description}
                </Paragraph>
                <div className="mt-3 flex flex-wrap gap-2">
                  {blog.tags?.map((tag, tagIndex) => (
                    <Tag key={`tag-${blog.slug}-${tag}-${tagIndex}`}>
                      {tag}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
};
