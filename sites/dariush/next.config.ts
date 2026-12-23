import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Every page is generated at build time, so the site is a folder of files: it
   * runs on any static host and needs no server. */
  output: "export",
  trailingSlash: true,
  turbopack: { root: __dirname },
  agentRules: false,
  images: { unoptimized: true },
  devIndicators: false,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
