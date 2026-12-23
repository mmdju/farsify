import { blogMetas, type BlogSlug } from "@/constants/blogs";
import { products } from "@/constants/products";
import type { Dictionary, Locale } from "@/i18n/dictionary";

export type PageMeta = {
  title: string;
  description: string;
};

/** Localized document title and description for the active route. */
export function getPageMeta(
  pathname: string,
  locale: Locale,
  t: Dictionary
): PageMeta {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  const suffix = ` | ${t.meta.name}`;
  const fallback = { title: t.meta.title, description: t.meta.description };

  if (clean === "/") return fallback;
  if (clean === "/about") {
    return { title: `${t.about.heading}${suffix}`, description: t.meta.description };
  }
  if (clean === "/projects") {
    return { title: `${t.nav.projects}${suffix}`, description: t.meta.description };
  }
  if (clean.startsWith("/projects/")) {
    const slug = clean.slice("/projects/".length);
    const product = products.find((item) => item.slug === slug);
    if (!product) {
      return { title: `${t.nav.projects}${suffix}`, description: t.meta.description };
    }
    const title = locale === "fa" ? product.fa.title : product.title;
    const description =
      locale === "fa" ? product.fa.description : product.description;
    return { title: `${title}${suffix}`, description };
  }
  if (clean === "/blog") {
    return { title: `${t.nav.blog}${suffix}`, description: t.meta.description };
  }
  if (clean.startsWith("/blog/")) {
    const slug = clean.slice("/blog/".length) as BlogSlug;
    const meta = blogMetas[slug]?.[locale];
    if (!meta) {
      return { title: `${t.nav.blog}${suffix}`, description: t.meta.description };
    }
    return { title: `${meta.title}${suffix}`, description: meta.description };
  }
  if (clean === "/resume") {
    return { title: `${t.resume.heading}${suffix}`, description: t.meta.description };
  }
  if (clean === "/contact") {
    return { title: `${t.nav.contact}${suffix}`, description: t.meta.description };
  }
  return {
    title: `${t.notFound.title}${suffix}`,
    description: t.notFound.description,
  };
}
