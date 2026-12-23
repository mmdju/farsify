import { Sidebar } from "@/components/Sidebar";
import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { twMerge } from "tailwind-merge";
import { Footer } from "@/components/Footer";
import { I18nProvider } from "@/i18n/context";

/* Persian face (variable, weight 100-900), bundled locally. */
const persian = localFont({
  src: "./fonts/persian-vf.woff2",
  weight: "100 900",
  variable: "--font-persian",
  preload: true,
  display: "swap",
});

/* Cal Sans — English headings. */
const calSans = localFont({
  src: [{ path: "./fonts/CalSans-SemiBold.woff2", weight: "600" }],
  variable: "--font-cal",
  preload: true,
  display: "swap",
});

export const metadata: Metadata = {
  title: "بهرام کیانی — توسعه‌دهنده‌ی فول‌استک",
  description:
    "بهرام کیانی توسعه‌دهنده‌ی فول‌استک ساکن تهران است. او با Next.js، TypeScript، React و Tailwind CSS محصول‌های وب می‌سازد.",
  metadataBase: new URL("https://bahram-site.pages.dev"),
  openGraph: {
    title: "بهرام کیانی — توسعه‌دهنده‌ی فول‌استک",
    description:
      "وب‌سایت شخصی، پروژه‌ها و یادداشت‌های فنی بهرام کیانی؛ توسعه‌دهنده‌ی فول‌استک در تهران.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "بهرام کیانی" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "بهرام کیانی — توسعه‌دهنده‌ی فول‌استک",
    description:
      "وب‌سایت شخصی، پروژه‌ها و یادداشت‌های فنی بهرام کیانی؛ توسعه‌دهنده‌ی فول‌استک در تهران.",
    images: ["/images/og.png"],
  },
};

/*
  Runs before first paint: restores the saved locale and theme so the page
  never flashes the wrong direction or colors. The initial HTML is Persian
  and light; after hydration the React provider takes over.
*/
const initScript = `
(function () {
  try {
    var root = document.documentElement;
    var read = function (name) {
      try {
        var value = localStorage.getItem(name);
        if (value) return value;
      } catch (e) {}
      var match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
      return match ? decodeURIComponent(match[1]) : null;
    };
    var locale = read("locale");
    if (locale === "en") {
      root.lang = "en";
      root.dir = "ltr";
    } else {
      root.lang = "fa";
      root.dir = "rtl";
    }
    var theme = read("theme");
    var isDark = theme === "dark";
    root.classList.toggle("dark", isDark);
    root.style.colorScheme = isDark ? "dark" : "light";
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={twMerge(persian.variable, calSans.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body
        className={
          "flex antialiased h-dvh overflow-hidden bg-gray-100 dark:bg-neutral-950"
        }
      >
        <I18nProvider initialLocale="fa" initialTheme="light">
          <Sidebar />
          {/*
            Single scroll container for the whole app frame: the inner card
            grows with its content instead of scrolling on its own, so there
            is only ever one scrollbar and no permanent 8px overflow.
          */}
          <div className="lg:ps-2 lg:pt-2 bg-gray-100 dark:bg-neutral-950 flex-1 overflow-y-auto overflow-x-hidden app-scroll">
            <div className="min-h-full flex flex-col bg-white dark:bg-neutral-900 lg:rounded-ss-xl border border-transparent lg:border-neutral-200 dark:lg:border-neutral-800 overflow-hidden">
              {children}
              <div className="mt-auto">
                <Footer />
              </div>
            </div>
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
