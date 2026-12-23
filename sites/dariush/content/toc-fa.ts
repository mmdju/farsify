import type { TocSection } from "@/components/article-toc";

/** Persian titles for article table-of-contents sections (ids must match the EN json files). */
export const tocFa: Record<string, TocSection[]> = {
  "creating-product-launch-videos-with-remotion": [
    { id: "start-with-references", title: "شروع با رفرنس‌ها" },
    { id: "write-the-story", title: "نوشتن داستان" },
    { id: "build-the-storyboard", title: "ساخت استوری‌بورد" },
    { id: "make-a-system", title: "ساخت یک سیستم" },
    { id: "animate-the-cut", title: "انیمیت کردن کات" },
    { id: "finish-the-film", title: "تمام کردن فیلم" },
    { id: "resources", title: "منابع" },
  ],
  "self-hosting-nextjs-on-a-vps": [
    { id: "choose-the-shape", title: "انتخاب شکل استقرار" },
    { id: "prepare-the-server", title: "آماده‌سازی سرور" },
    { id: "build-for-production", title: "بیلد نسخهٔ production" },
    { id: "run-next-reliably", title: "اجرای مطمئن Next.js" },
    { id: "put-nginx-in-front", title: "قرار دادن Nginx در جلو" },
    { id: "release-without-surprises", title: "انتشار بدون غافلگیری" },
    { id: "keep-it-healthy", title: "حفظ سلامت سرور" },
    { id: "know-when-to-scale", title: "چه زمانی scale کنید" },
    { id: "resources", title: "منابع" },
  ],
  "testing-expo-apps-with-maestro": [
    { id: "the-job-to-be-done", title: "کار اصلی چیه؟" },
    { id: "where-maestro-fits", title: "جای Maestro کجاست؟" },
    { id: "start-with-one-path", title: "شروع با یک مسیر" },
    { id: "write-a-flow", title: "نوشتن یک فلو" },
    { id: "keep-flows-reliable", title: "مطمئن نگه داشتن فلوها" },
    { id: "run-it-in-ci", title: "اجرا در CI" },
    { id: "resources", title: "منابع" },
  ],
  sanad: [
    { id: "about", title: "چرا Sanad رو ساختم" },
    { id: "problem", title: "شکاف فرایند قراردادها" },
    { id: "highlight-templates", title: "شروع با قالب" },
    { id: "highlight-signing", title: "از پیش‌نویس تا امضا" },
    { id: "planning", title: "انتخابِ چی بسازیم" },
    { id: "execution", title: "ساخت کل فرایند" },
    { id: "testing", title: "تست سفر واقعی" },
    { id: "landing-page", title: "توضیح محصول" },
    { id: "branding", title: "ساخت هویت قابل اعتماد" },
    { id: "reflection", title: "لانچ چه چیزی یادم داد" },
  ],
};
