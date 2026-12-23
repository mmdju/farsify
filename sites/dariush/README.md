# داریوش رادمنش — سایت شخصی در Next.js

سایت شخصی یک مهندس محصول با هویت فرضی برای نمونه‌کار، **کامل، اجراشدنی و قابل کاستومایز** با Next.js 16 و React 19. همهٔ صفحات، همهٔ کامپوننت‌های تعاملی، متن‌ها، تصاویر و فونت‌ها داخل همین پوشه هستند و هیچ وابستگی‌ای به اینترنت یا سرور دیگری در زمان اجرا ندارند.

زبان پیش‌فرض **فارسی و راست‌به‌چپ** است؛ انگلیسی با یک کلید در نوار بالا روشن می‌شود. این نسخه با لایسنس MIT با Attribution آزاد است و می‌توانی هر بخشش را برای پروژهٔ خودت عوض کنی؛ فقط اعتبار «قالب از فارسی‌فای» با لینک به https://farsifyui.ir باید در فوتر سایت بماند.

---

## فهرست

- [نمای کلی](#نمای-کلی)
- [پیش‌نیازها](#پیشنیازها)
- [شروع سریع](#شروع-سریع)
- [اسکریپت‌ها](#اسکریپتها)
- [مسیرها](#مسیرها)
- [ساختار پروژه](#ساختار-پروژه)
- [تکنولوژی‌ها](#تکنولوژیها)
- [کاستومایز](#کاستومایز)
- [لَب‌ها چطور کار می‌کنند؟](#لَبها-چطور-کار-میکنند)
- [مقاله‌ها و فهرست کنار صفحه](#مقالهها-و-فهرست-کنار-صفحه)
- [دیپلوی](#دیپلوی)
- [محدودیت‌ها و تفاوت‌های عمدی](#محدودیتها-و-تفاوتهای-عمدی)
- [عیب‌یابی](#عیبیابی)
- [اعتبار](#اعتبار)

---

## نمای کلی

| | |
|---|---|
| فریم‌ورک | Next.js 16 (App Router) + React 19 |
| استایل | Tailwind CSS v4 + CSS Variables |
| انیمیشن | `motion` (نسخهٔ جدید Framer Motion) |
| تم | `next-themes` (light / dark / system) |
| زبان | فارسی پیش‌فرض (RTL) + انگلیسی با یک کلید |
| لایسنس | MIT + Attribution |
| TypeScript | `strict: false` برای ویرایش سریع‌تر |
| فونت | لوکال با `next/font/local` — بدون درخواست به Google Fonts |

خروجی به‌صورت کامل **استاتیک** ساخته می‌شود؛ همهٔ ۱۵ روت در زمان build تولید می‌شوند.

### فونت‌ها

همهٔ فونت‌های پروژه داخل `app/fonts/` هستند و از Google Fonts یا هیچ CDN دیگری بارگذاری نمی‌شوند.

| فونت | کاربرد | لایسنس |
|---|---|---|
| **Vazirmatn** | متن فارسی | SIL OFL 1.1 — آزاد برای استفاده و بازتوزیع |
| Geist و Geist Mono | متن لاتین و کد | SIL OFL 1.1 |
| Caveat | دست‌نوشتهٔ آزمایش‌ها | SIL OFL 1.1 |
| Fraunces | تیترهای سرمقاله‌ای | SIL OFL 1.1 |
| Space Grotesk | تیترهای فنی | SIL OFL 1.1 |
| SF Rounded | آیکون و دکمه‌های آزمایش‌ها | لایسنس آزاد نیست؛ اگر سایت را عمومی منتشر می‌کنی، این چهار فایل را با یک فونت آزاد عوض کن |

فونت فارسی در فایل `app/fonts/persian-vf.woff2` است و در `app/layout.tsx` با متغیر `--font-persian` وصل شده. متن لایسنس Vazirmatn در `app/fonts/OFL.txt` است. برای عوض کردنش، همین یک فایل را با یک فونت variable دیگر جایگزین کن؛ اگر وزن‌هایش متفاوت است، `weight` را در `layout.tsx` تنظیم کن.

### تصاویر

تصاویر خود سایت داخل `public/` هستند و به‌صورت محلی سرو می‌شوند. برای دیدن سایت در هر دو تم و در موبایل، نسخهٔ زنده را باز کن.

---

## پیش‌نیازها

- **Node.js 22 LTS** (حداقل 20.9) — [nodejs.org](https://nodejs.org)
- **npm 10+** (همراه Node نصب می‌شود)
- هیچ دیتابیس، API key یا سرویس خارجی لازم نیست.

```bash
node -v   # باید 20.9 یا بالاتر باشد
npm -v
```

---

## شروع سریع

```bash
# ۱) نصب پکیج‌ها
npm install

# ۲) حالت توسعه
npm run dev
# → http://localhost:3000

# ۳) خروجی production (همهٔ صفحات به فایل تبدیل می‌شوند)
npm run build

# ۴) دیدن خروجی، روی هر سروری که فایل استاتیک سرو می‌کند
npm start
# → http://localhost:3000
```

`npm start` خودش `out/` را با `serve` سرو می‌کند. اگر پورت ۳۰۰۰ اشغال بود:

```bash
npm run dev -- -p 3005
npx serve out -l 3005
```

`next start` در این پروژه کار نمی‌کند، چون خروجی استاتیک است (`output: "export"`).

---

## اسکریپت‌ها

| دستور | کار |
|---|---|
| `npm run dev` | سرور توسعه با hot reload |
| `npm run build` | build نهایی (همهٔ روت‌ها static، خروجی در `out/`) |
| `npm start` | سرو کردن `out/` با یک سرور استاتیک روی پورت ۳۰۰۰ |
| `npm run typecheck` | بررسی تایپ‌ها بدون build |

---

## مسیرها

| مسیر | توضیح |
|---|---|
| `/` | صفحهٔ اصلی: معرفی + کاروسل افقی ۸ لَب (۱۰ لَب در کل) |
| `/labs/glass-carousel` | کاروسل شیشه‌ای با درگ و اینرسی |
| `/labs/glass-buttons` | دکمه‌های شیشه‌ای با حالت‌های hover/press |
| `/labs/glass-stack-picker` | انتخاب‌گر پشته‌ای (stack) با کیبورد |
| `/labs/glass-timer-button` | دکمهٔ تایمر با حلقهٔ پیشرفت |
| `/labs/roller-stepper` | استپر عددی چرخ‌دار |
| `/labs/soft-icons` | آیکون‌های نرم با مورفینگ |
| `/labs/hydration-timeline` | تایم‌لاین هایدریشن + date picker |
| `/labs/saas-metrics-3d` | داشبورد متریک‌های سه‌بعدی SaaS |
| `/labs/search-input` | سرچ‌باکس عمقی (Depth) |
| `/labs/character-facial-animation` | کاراکتر با انیمیشن چهره |
| `/fragments/creating-product-launch-videos-with-remotion` | مقالهٔ Remotion |
| `/fragments/self-hosting-nextjs-on-a-vps` | مقالهٔ self-host روی VPS |
| `/fragments/testing-expo-apps-with-maestro` | مقالهٔ تست Expo با Maestro |
| `/work/sanad` | کیس‌استادی Sanad |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | فایل‌های SEO/PWA |

---

## ساختار پروژه

```text
dariush/
├─ app/
│  ├─ layout.tsx              فونت‌ها، metadata، ThemeProvider
│  ├─ page.tsx                صفحهٔ اصلی
│  ├─ globals.css             توکن‌های رنگ + utilities (shimmer, scroll-fade, ...)
│  ├─ fonts/                  تمام فونت‌های woff2 (لوکال)
│  ├─ labs/[slug]/page.tsx    قالب مشترک صفحهٔ لَب
│  ├─ fragments/[slug]/page.tsx
│  ├─ work/sanad/page.tsx
│  ├─ manifest.ts / robots.ts / sitemap.ts
├─ components/
│  ├─ site-header.tsx         هدر + لوگو + سوییچ تم
│  ├─ site-footer.tsx         فوتر (SVG دستی)
│  ├─ logo.tsx
│  ├─ theme-toggle.tsx
│  ├─ theme-provider.tsx
│  ├─ labs-section.tsx        کاروسل افقی لَب‌ها در خانه
│  ├─ article-layout.tsx      پوستهٔ مقاله (سایدبار + محتوا)
│  ├─ article-toc.tsx         فهرست مطالب با scroll-spy
│  ├─ article-enhancer.tsx    دکمهٔ کپی کد بلاک‌ها
│  ├─ defer.tsx               رندر تنبل بخش‌های سنگین
│  └─ labs/
│     ├─ registry.tsx         نقشهٔ slug → { Demo, Preview }
│     ├─ <هر لَب>.tsx
│     └─ depth-search-input.module.css
├─ content/
│  ├─ labs.ts                 عنوان، توضیح، کلاس‌های هر لَب
│  ├─ lab-notes.json          متن notes پایین هر لَب
│  ├─ fragments/*.tsx|json    متن مقاله‌ها + id بخش‌ها برای TOC
│  └─ work/sanad.tsx|json
├─ lib/utils.ts               cn + playSound
├─ public/                    تصاویر، آیکون‌ها، favicon، og-image
├─ docs/ADDING-A-LAB.md       راهنمای ساخت/ویرایش لَب
└─ …
```

---

## تکنولوژی‌ها

- **Next.js 16** — App Router، Server Components، خروجی static
- **React 19**
- **Tailwind CSS v4** — توکن‌ها در `app/globals.css` با `@theme inline`
- **motion** — همهٔ انیمیشن‌ها (`motion/react`)، سازگار با `prefers-reduced-motion`
- **next-themes** — تم روشن/تاریک با کلاس `.dark` روی `<html>`
- **TypeScript** — `strict: false` تا ویرایش سریع‌تر باشد

---

## کاستومایز

### ۱) هویت سایت (اسم، توضیح، OG)

فایل [`app/layout.tsx`](app/layout.tsx):

```ts
export const metadata: Metadata = {
  title: "داریوش رادمنش | مهندس محصول",
  description: "…",
  metadataBase: new URL("https://dariush-site.pages.dev"),
  openGraph: { /* ... */ },
};
```

`metadataBase` و آدرس `openGraph` را با دامنهٔ خودت عوض کن؛ همین آدرس در `app/sitemap.ts` و `app/robots.ts` هم هست.

- لوگو: [`components/logo.tsx`](components/logo.tsx)
- فایل‌های SEO: [`app/manifest.ts`](app/manifest.ts)، [`app/robots.ts`](app/robots.ts)، [`app/sitemap.ts`](app/sitemap.ts)
- تصویر OG: `public/og-image.png` (۱۲۰۰×۶۰۰)

### ۲) رنگ‌ها

همه در [`app/globals.css`](app/globals.css):

```css
:root {
  --background: #fbfbfb;
  --foreground: #09090b;
  --muted: …;
  --border: …;
  /* … */
}
.dark {
  --background: #1a1a1a;
  /* … */
}
```

رنگ‌های spectrum، متریک‌ها، glass و shadow هم از همین متغیرها ساخته می‌شوند.

### ۳) فونت‌ها

فایل‌های woff2 در `app/fonts/` هستند و در `layout.tsx` با `next/font/local` وصل شده‌اند:

| متغیر | فونت | کاربرد |
|---|---|---|
| `--font-geist` | Geist | متن اصلی |
| `--font-mono` | Geist Mono | کد |
| `--font-caveat` / `--font-caveat-semibold` | Caveat 700/600 | دست‌نویس |
| `--font-fraunces` | Fraunces | تیترهای خاص |
| `--font-space-grotesk` | Space Grotesk | برچسب‌ها |
| `--font-sf-rounded` | SF Rounded 400–700 | آیکون/دکمه‌ها |

برای عوض‌کردن فونت: فایل woff2 را در `app/fonts/` بگذار و مسیر `src` را در `layout.tsx` تغییر بده.

### ۴) متن صفحهٔ اصلی

[`app/page.tsx`](app/page.tsx) — پاراگراف‌های معرفی، لینک‌های Avan / Sanad / Peyk، توییتر و ایمیل.

### ۵) متن مقاله‌ها و کیس‌استادی

- [`content/fragments/*.tsx`](content/fragments) — متن‌ها JSX ساده‌اند؛ مستقیم ویرایش کن.
- کنار هر مقاله یک `*.json` هست که `id` و عنوان بخش‌ها را برای فهرست کنار صفحه نگه می‌دارد. اگر بخش جدید اضافه کردی، `id` آن را هم آنجا بگذار (مثال در [`docs/ADDING-A-LAB.md`](docs/ADDING-A-LAB.md#مقالهها)).
- کیس‌استادی: [`content/work/sanad.tsx`](content/work/sanad.tsx) + `sanad.json`

### ۶) لَب‌ها

- عنوان/توضیح/ترتیب/کلاس‌ها: [`content/labs.ts`](content/labs.ts)
- متن notes پایین هر لَب: [`content/lab-notes.json`](content/lab-notes.json)
- خود کامپوننت: [`components/labs/*.tsx`](components/labs)
- اتصال به صفحه: [`components/labs/registry.tsx`](components/labs/registry.tsx)

### ۷) تصاویر

تصاویر در `public/images/`، آیکون‌ها در `public/icons/` و فایل‌های `favicon.ico`، `og-image.png` و `maestro.svg` در ریشهٔ `public/` هستند. تصاویر با فرمت `.webp` و بهینه‌شده‌اند و به‌صورت لوکال سرو می‌شوند.

---

## لَب‌ها چطور کار می‌کنند؟

هر لَب دو خروجی دارد:

```tsx
export function GlassCarousel() { … }        // نسخهٔ کامل در صفحهٔ /labs/glass-carousel
export function GlassCarouselPreview() { … } // نسخهٔ کوچک در کارت صفحهٔ اصلی
```

`registry.tsx` این دو را به slug وصل می‌کند:

```tsx
export const labRegistry = {
  "glass-carousel": { Demo: GlassCarousel, Preview: GlassCarouselPreview },
  // …
};
```

مسیر `/labs/[slug]` با `generateStaticParams` از `content/labs.ts` ساخته می‌شود. برای اضافه‌کردن لَب جدید، [`docs/ADDING-A-LAB.md`](docs/ADDING-A-LAB.md) را بخوان.

---

## مقاله‌ها و فهرست کنار صفحه

- هر مقاله با `article-layout.tsx` رندر می‌شود: ستون محتوا + سایدبار چسبان.
- `article-toc.tsx` با `IntersectionObserver` بخش فعال را هایلایت می‌کند و روی موبایل به یک منوی جمع‌شونده تبدیل می‌شود.
- `article-enhancer.tsx` دکمهٔ «کپی» را به کد بلاک‌ها اضافه می‌کند (کلاینت‌ساید، بدون دست‌زدن به HTML مقاله).
- کد بلاک‌ها با کلاس `data-slot="code-block"` علامت خورده‌اند.

---

## دیپلوی

خروجی `npm run build` یک پوشهٔ `out/` است: HTML، CSS، JS و تصاویر. هر جایی که فایل استاتیک سرو می‌کند کار می‌کند — نیازی به Node، دیتابیس یا سرور نیست.

### Vercel / Netlify / Cloudflare Pages

1. پوشه را در یک ریپوی Git بگذار (`.gitignore` آماده است).
2. پروژهٔ جدید بساز و ریپو را وصل کن.
3. Build command: `npm run build` — Output directory: `out`.

### VPS / سرور خودت

```bash
npm ci
npm run build
```

بعد `out/` را با Nginx یا Caddy سرو کن. برای یک نگاه سریع بدون وب‌سرور: `npm start`.

مسیرهای `[slug]` در زمان build با `generateStaticParams` ساخته می‌شوند، پس فهرست صفحات کامل است و به rewrite نیاز ندارد.

### Docker (اختیاری)

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
```

---

## محدودیت‌ها و تفاوت‌های عمدی

- **صدا:** تابع `playSound` در [`lib/utils.ts`](lib/utils.ts) عمداً خالی است تا وابستگی صوتی نداشته باشیم. جای اتصال WebAudio یا audio sprite آماده است.
- **View Transitions:** ترنزیشن بین کارت لَب و صفحهٔ لَب ساده‌سازی شده و از API اختصاصی مرورگر استفاده نمی‌کند.
- **آنالیتیکس:** Umami و اسکریپت‌های شخص ثالث حذف شده‌اند.
- **مقاله‌ها:** متن هر مقاله JSX ساده در `content/fragments/` است و ساختار بخش‌های فهرست کنار صفحه در فایل JSON کنار آن. مستقیم ویرایش می‌شود.
- **آیکون‌های Notion/Figma** در لَب متریک‌ها به‌صورت data-URI هستند تا درخواست شبکه‌ای نداشته باشند.
- **Search Input** از یک CSS Module (`depth-search-input.module.css`) استفاده می‌کند، چون استایل‌هایش در Tailwind قابل بیان نبود.
- تصاویر با `images.unoptimized: true` سرو می‌شوند تا پروژه بدون بهینه‌ساز Next هم کار کند.

---

## عیب‌یابی

| مشکل | راه‌حل |
|---|---|
| پورت اشغال است | `npm run dev -- -p 3005` |
| فونت‌ها لود نمی‌شوند | مطمئن شو `app/fonts/*.woff2` سر جایشان هستند و `layout.tsx` خطای مسیر ندارد |
| تم عوض نمی‌شود | کلاس `.dark` باید روی `<html>` باشد؛ `ThemeProvider` در layout وصل است |
| بعد از تغییر محتوا چیزی عوض نشد | `rm -rf .next` و دوباره `npm run dev` |
| build روی سرور کم‌حافظه fail می‌شود | `NODE_OPTIONS=--max-old-space-size=4096 npm run build` |
| تصویر ۴۰۴ | مسیرها باید از ریشهٔ `public/` باشند، مثلاً `/images/foo.webp` |

---

## لایسنس

کد این پروژه تحت لایسنس MIT با Attribution منتشر شده است؛ فایل `LICENSE` را ببین. اگر سایت را عمومی منتشر می‌کنی، اعتبار «قالب از فارسی‌فای» با لینک به https://farsifyui.ir باید در فوتر سایت قابل‌دیدن بماند. فونت Vazirmatn لایسنس جداگانه‌ی SIL OFL 1.1 دارد (فایل `app/fonts/OFL.txt`). فونت‌های SF Rounded لایسنس آزاد ندارند؛ اگر سایت را عمومی منتشر می‌کنی، فایل‌های `app/fonts/sf-rounded-*.woff2` را با یک فونت آزاد عوض کن.
