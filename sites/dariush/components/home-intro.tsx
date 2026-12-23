"use client";

import { useLanguage } from "@/components/language-provider";

const linkClass =
  "text-foreground underline underline-offset-2 decoration-foreground/40 hover:decoration-foreground transition-colors";

export function HomeIntro() {
  const { isFa } = useLanguage();

  if (isFa) {
    return (
      <div className="geist-portfolio-type space-y-5 leading-7 font-normal tracking-normal text-foreground/70 sm:text-[15px] sm:leading-7">
        <h1 id="introduction-heading" className="max-w-2xl">
          سلام، من <span className="text-foreground">داریوش رادمنش</span> هستم؛ یک مهندس محصول اهل تهران.
        </h1>
        <p>
          محصولات زیادی رو از صفر تا یک ساختم؛ از ابزارهای داخلی CMS و اپ‌های موبایل گرفته تا یک بررسی‌کننده‌ی
          دسترسی مجهز به <span>Playwright</span> برای وب‌سایت‌هایی که با هوش مصنوعی ساخته می‌شن.
        </p>
        <p>
          قبل از این، به‌عنوان <span className="text-foreground">مهندس مؤسس</span> در{" "}
          <span className={linkClass}>Avan</span> کار می‌کردم. از آن موقع،{" "}
          <span className={linkClass}>Sanad</span> رو ساختم؛ یک SaaS برای ساختن و مدیریت قراردادها، و{" "}
          <span className={linkClass}>Peyk</span> رو؛ یک کتابخانه‌ی اوپن‌سورس توست.
        </p>
        <p>
          می‌تونی من رو در{" "}
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:underline underline-offset-2"
            href="https://x.com/dariushradmanesh"
          >
            <bdi>@dariushradmanesh</bdi>
          </a>{" "}
          پیدا کنی، یا از طریق{" "}
          <a className="text-foreground hover:underline underline-offset-2" href="mailto:hi@dariush.dev">
            ایمیل
          </a>{" "}
          پیام بدی.
        </p>
      </div>
    );
  }

  return (
    <div className="geist-portfolio-type space-y-5 leading-6 font-normal tracking-normal text-foreground/70 sm:text-sm text-[15px] sm:leading-5">
      <h1 id="introduction-heading" className="max-w-2xl">
        Hey, I&apos;m <span className="text-foreground">Dariush Radmanesh</span>, a product engineer from Tehran.
      </h1>
      <p>
        I&apos;ve built products from 0 → 1, including internal CMS tools, mobile apps, and a{" "}
        <span>Playwright-powered checker</span> for accessibility issues on AI-built websites.
      </p>
      <p className="lg:block hidden">
        Previously, I worked as a <span className="text-foreground">Founding Engineer</span> at{" "}
        <span className={linkClass}>Avan</span>. Since then, I&apos;ve built{" "}
        <span className={linkClass}>Sanad</span>, a SaaS for creating and managing contracts, and{" "}
        <span className={linkClass}>Peyk</span>, an open-source toast library.
      </p>
      <p className="lg:hidden block">
        Previously, I worked as a <span className="text-foreground">Founding Engineer</span> at{" "}
        <span className={linkClass}>Avan</span>. Since then, I&apos;ve built{" "}
        <span className={linkClass}>Sanad</span>, a SaaS for creating and managing contracts, and{" "}
        <span className={linkClass}>Peyk</span>, a toast library.
      </p>
      <p>
        Find me on{" "}
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground hover:underline underline-offset-2"
          href="https://x.com/dariushradmanesh"
        >
          @dariushradmanesh
        </a>{" "}
        or reach out via{" "}
        <a className="text-foreground hover:underline underline-offset-2" href="mailto:hi@dariush.dev">
          email
        </a>
        .
      </p>
    </div>
  );
}
