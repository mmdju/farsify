/** @type {import('next').NextConfig} */
import nextMDX from "@next/mdx";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: true,
  },
  pageExtensions: ["ts", "tsx", "mdx"],
};

const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    // String plugin IDs are required for Turbopack (Next.js 16+)
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: ["@mapbox/rehype-prism"],
  },
});

export default withMDX(nextConfig);
