import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import "./globals.css";

const persian = localFont({
  src: "./fonts/persian-vf.woff2",
  weight: "100 900",
  variable: "--font-persian",
  display: "swap",
  /* Persian is the default build, so the face is worth the preload. */
  preload: true,
});

const geist = localFont({
  src: "./fonts/geist.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-mono",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/caveat-700.woff2",
  weight: "700",
  variable: "--font-caveat",
  display: "swap",
});

const caveatSemibold = localFont({
  src: "./fonts/caveat-600.woff2",
  weight: "600",
  variable: "--font-caveat-semibold",
  display: "swap",
});

const fraunces = localFont({
  src: "./fonts/fraunces.woff2",
  weight: "100 900",
  variable: "--font-fraunces",
  display: "swap",
});

const sfRounded = localFont({
  src: [
    { path: "./fonts/sf-rounded-400.woff2", weight: "400" },
    { path: "./fonts/sf-rounded-500.woff2", weight: "500" },
    { path: "./fonts/sf-rounded-600.woff2", weight: "600" },
    { path: "./fonts/sf-rounded-700.woff2", weight: "700" },
  ],
  variable: "--font-sf-rounded",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "داریوش رادمنش | مهندس محصول",
  description:
    "کار، آزمایش‌ها و یادداشت‌های داریوش رادمنش، مهندس محصول در تهران.",
  /* The demo runs on this address; replace it with your own domain. */
  metadataBase: new URL("https://dariush-site.pages.dev"),
  icons: { icon: "/favicon.ico" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "داریوش رادمنش | مهندس محصول",
    description:
      "کار، آزمایش‌ها و یادداشت‌های داریوش رادمنش، مهندس محصول در تهران.",
    url: "https://dariush-site.pages.dev",
    siteName: "داریوش رادمنش",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 600,
        alt: "داریوش رادمنش، مهندس محصول",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${geistMono.variable} ${caveat.variable} ${caveatSemibold.variable} ${fraunces.variable} ${spaceGrotesk.variable} ${sfRounded.variable} ${persian.variable} antialiased`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('site-lang')==='en'){document.documentElement.lang='en';document.documentElement.dir='ltr';}}catch(e){}",
          }}
        />
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
