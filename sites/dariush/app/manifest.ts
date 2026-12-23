import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "داریوش رادمنش | مهندس محصول",
    short_name: "داریوش رادمنش",
    description: "کار، آزمایش‌ها و یادداشت‌های داریوش رادمنش، مهندس محصول در تهران.",
    start_url: "/",
    scope: "/",
    lang: "fa",
    display: "browser",
    background_color: "#fafafa",
    theme_color: "#fafafa",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
