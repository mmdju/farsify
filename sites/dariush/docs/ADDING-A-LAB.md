# راهنمای لَب‌ها و مقاله‌ها

این فایل برای وقتی است که می‌خواهی یک لَب جدید اضافه کنی، لَب موجود را عوض کنی، یا مقاله‌ای بسازی. همهٔ مسیرها نسبی به ریشهٔ پروژه هستند.

---

## آناتومی یک لَب

هر لَب یک فایل مستقل در `components/labs/<slug>.tsx` است و **دو خروجی** دارد:

```tsx
"use client";

export function MyLab() {
  // نسخهٔ کامل — داخل صفحهٔ /labs/my-lab
}

export function MyLabPreview() {
  // نسخهٔ کوچک/ساده — داخل کارت صفحهٔ اصلی
}
```

- `Demo` می‌تواند همان کامپوننت کامل باشد؛ اگر کارت خانه به نسخهٔ سبک‌تری نیاز دارد، `Preview` را جدا بنویس (مثلاً بدون درگ یا با اندازهٔ کوچک‌تر).
- خروجی‌ها باید **SSR-safe** باشند: در سطح ماژول به `window` / `document` دست نزن؛ فقط داخل `useEffect`.
- انیمیشن‌ها را با `motion/react` بنویس و حتماً `useReducedMotion()` را در نظر بگیر.

> نمونه‌های واقعی: `components/labs/glass-carousel.tsx` (کامل‌ترین) و `components/labs/soft-icons.tsx` (ساده‌ترین).

---

## اتصال لَب به سایت

### ۱) ثبت در registry

`components/labs/registry.tsx`:

```tsx
import { MyLab, MyLabPreview } from "./my-lab";

export const labRegistry = {
  // …
  "my-lab": { Demo: MyLab, Preview: MyLabPreview },
};
```

### ۲) تعریف متادیتا

`content/labs.ts`:

```ts
{
  slug: "my-lab",
  title: "My Lab",
  description: "یک جمله دربارهٔ چیزی که این لَب نشان می‌دهد.",
  cardLabel: "My Lab",
  inShowcase: true, // در کاروسل صفحهٔ اصلی دیده شود؟
  demoClassName: "mt-6 grid min-h-[31rem] place-items-center …",
  cardClassName: "origin-center scale-[0.72]",
  sharedTransition: false,
}
```

| فیلد | کار |
|---|---|
| `slug` | هم برای URL و هم کلید registry |
| `title` / `description` | تیتر و توضیح صفحهٔ لَب |
| `cardLabel` | برچسب زیر کارت در خانه |
| `inShowcase` | نمایش در کاروسل خانه (۸ لَب با `inShowcase: true` به ترتیب همین آرایه) |
| `demoClassName` | کلاس کانتینر دموی صفحهٔ لَب |
| `cardClassName` | کلاس اضافی پیش‌نمایش کارت |
| `sharedTransition` | در نسخهٔ فعلی اثر عملی ندارد؛ فقط دادهٔ آماده برای انیمیشن اشتراکی است |

### ۳) متن notes

`content/lab-notes.json`:

```json
{
  "my-lab": [
    { "title": "What it shows", "body": "…" },
    { "title": "Interaction", "body": "…" }
  ]
}
```

این آرایه در پایین صفحهٔ لَب، زیر برچسب «Notes» رندر می‌شود. اگر کلید لَب نباشد، بخش notes نمایش داده نمی‌شود.

### ۴) کاروسل خانه

`components/labs-section.tsx` کارت‌ها را از `content/labs.ts` می‌سازد (فقط `inShowcase: true`). ترتیب کارت‌ها = ترتیب آرایهٔ `labs`. موقعیت اسکرول در `sessionStorage` ذخیره می‌شود.

---

## ساخت لَب جدید — چک‌لیست

1. فایل `components/labs/my-lab.tsx` را بساز و `MyLab` + `MyLabPreview` را export کن.
2. `registry.tsx` را آپدیت کن.
3. یک آبجکت در `content/labs.ts` اضافه کن.
4. در `content/lab-notes.json` متن notes را بنویس.
5. `npm run dev` و `/labs/my-lab` را باز کن.
6. `npm run build` بزن تا مطمئن شوی مسیر static ساخته می‌شود.

---

## استایل و توکن‌ها

- رنگ‌ها و شعاع‌ها از `app/globals.css` می‌آیند؛ در کامپوننت‌ها از کلاس‌های `bg-background`، `text-foreground`، `border-border`، `bg-muted` استفاده کن، نه رنگ هاردکد.
- اگر کامپوننت به CSS Module نیاز داشت (مثل `depth-search-input.module.css`)، قواعد دارک‌مود را با `:global(.dark)` بنویس، نه `.dark` ساده.
- کلاس‌های سفارشی آماده: `shimmer`، `scroll-fade` و توکن‌های spectrum در `globals.css`.

---

## مقاله‌ها

### ساختار

```text
content/fragments/my-article.tsx   ← متن مقاله (JSX)
content/fragments/my-article.json  ← عنوان و id بخش‌ها برای فهرست
content/fragments/index.ts         ← ثبت slug، عنوان، توضیح، کاور
```

`content/fragments/my-article.json` (متادیتا + بخش‌های فهرست):

```json
{
  "title": "My Article",
  "slug": "my-article",
  "kind": "fragments",
  "cover": "/images/cover.webp",
  "sections": [
    { "id": "the-problem", "title": "The problem" },
    { "id": "the-fix", "title": "The fix" }
  ]
}
```

`content/fragments/index.ts`:

```ts
import ArticleMy from "./my-article";
import myMeta from "./my-article.json";

export const fragments: Record<string, FragmentEntry> = {
  // …
  "my-article": {
    meta: myMeta as ArticleMeta,
    description: "یک جمله توضیح برای کارت/متادیتا.",
    Body: ArticleMy,
  },
};
```

### بخش‌ها و فهرست کنار صفحه

هر بخش مقاله باید یک `id` داشته باشد:

```tsx
<section id="the-problem">…</section>
```

و همان `id` باید در `sections` فایل JSON بیاید (مثل نمونهٔ بالا).

`article-toc.tsx` با `IntersectionObserver` بخش فعال را هایلایت می‌کند. اگر `id` در JSON باشد ولی در متن نباشد، آن آیتم هرگز فعال نمی‌شود (خطا نمی‌دهد، ولی بی‌فایده است).

### کد بلاک‌ها

دکمهٔ کپی به‌صورت خودکار به کد بلاک‌هایی اضافه می‌شود که `data-slot="code-block"` دارند. اگر مارک‌آپ کد را دستی نوشتی، همین داده‌ـاتریبیوت را بگذار تا `article-enhancer.tsx` آن را پیدا کند.

---

## قواعد ظاهری (خلاصه)

1. مارک‌آپ و کلاس‌های Tailwind را ساده و خوانا نگه دار؛ همین کلاس‌ها ظاهر صفحه‌ها را می‌سازند.
2. `"use client"` فقط وقتی لازم است (state، event، motion). مقالات و پوسته‌ها Server Component می‌مانند.
3. انیمیشن‌ها باید با `prefers-reduced-motion` سازگار باشند.
4. تصاویر لوکال، در `public/images/` و با `.webp`.
5. هیچ درخواست شبکه‌ای در زمان اجرا نداشته باش (فونت، آیکون، تصویر همه لوکال).
