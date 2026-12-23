import type { MetadataRoute } from "next";
import { fragments } from "@/content/fragments";
import { labs } from "@/content/labs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  /* The demo address; replace it with the domain the site is published on. */
  const base = "https://dariush-site.pages.dev";
  return [
    { url: base, lastModified: new Date() },
    ...Object.keys(fragments).map((slug) => ({ url: `${base}/fragments/${slug}` })),
    ...labs.map((lab) => ({ url: `${base}/labs/${lab.slug}` })),
    { url: `${base}/work/sanad` },
  ];
}
