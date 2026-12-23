import type { Locale } from "@/i18n/dictionary";

export type BlogMeta = {
  title: string;
  description: string;
  date: string;
  image: string;
  tags?: string[];
  author: string;
};

export const blogSlugs = [
  "clean-code",
  "dark-mode-with-nextjs",
  "how-to-win-clients",
  "tailwindcss-tips-and-tricks",
] as const;

export type BlogSlug = (typeof blogSlugs)[number];

export const blogMetas: Record<BlogSlug, Record<Locale, BlogMeta>> = {
  "clean-code": {
    en: {
      date: "2026-09-14",
      title: "Writing readable React components",
      description:
        "Practical habits for keeping React components small, clear and easy to change six months later.",
      image: "/images/blog/clean-code.svg",
      tags: ["Clean Code", "React"],
      author: "Bahram Kiani",
    },
    fa: {
      date: "2026-09-14",
      title: "کامپوننت‌های React را خوانا بنویس",
      description:
        "چند عادت عملی برای این‌که کامپوننت‌های React کوچک، روشن و شش ماه بعد هم قابل تغییر بمانند.",
      image: "/images/blog/clean-code.svg",
      tags: ["کد تمیز", "React"],
      author: "بهرام کیانی",
    },
  },
  "dark-mode-with-nextjs": {
    en: {
      date: "2026-06-22",
      title: "A dark mode toggle in Next.js without a flash",
      description:
        "How to persist a light or dark theme and apply it before the first paint so the page never jumps.",
      image: "/images/blog/dark-mode-with-nextjs.svg",
      tags: ["Tailwind CSS", "CSS", "Frontend"],
      author: "Bahram Kiani",
    },
    fa: {
      date: "2026-06-22",
      title: "دکمه‌ی تم تیره در Next.js بدون پرش صفحه",
      description:
        "چطور انتخاب تم روشن یا تیره را ذخیره کنیم و پیش از اولین رنگ‌آمیزی اعمال کنیم تا صفحه نلرزد.",
      image: "/images/blog/dark-mode-with-nextjs.svg",
      tags: ["Tailwind CSS", "CSS", "فرانت‌اند"],
      author: "بهرام کیانی",
    },
  },
  "how-to-win-clients": {
    en: {
      date: "2026-03-08",
      title: "How to find and keep freelance clients",
      description:
        "A practical guide to showing your work, asking better questions and turning a first conversation into a real project.",
      image: "/images/blog/how-to-win-clients.svg",
      tags: ["Freelancing", "Client work"],
      author: "Bahram Kiani",
    },
    fa: {
      date: "2026-03-08",
      title: "چطور مشتری پیدا کنیم و نگهش داریم",
      description:
        "راهنمای عملی برای نشان دادن نمونه‌کار، پرسیدن سؤال‌های بهتر و تبدیل اولین گفت‌وگو به یک پروژه‌ی واقعی.",
      image: "/images/blog/how-to-win-clients.svg",
      tags: ["فریلنسری", "کار با مشتری"],
      author: "بهرام کیانی",
    },
  },
  "tailwindcss-tips-and-tricks": {
    en: {
      date: "2026-11-28",
      title: "Tailwind CSS habits that keep a project tidy",
      description:
        "Small Tailwind CSS practices for spacing, responsive layouts and shared components that save time on real projects.",
      image: "/images/blog/tailwindcss-tips-and-tricks.svg",
      tags: ["Tailwind CSS", "CSS", "Frontend"],
      author: "Bahram Kiani",
    },
    fa: {
      date: "2026-11-28",
      title: "نکته‌های Tailwind CSS برای پروژه‌های مرتب",
      description:
        "چند عادت کوچک در Tailwind CSS برای فاصله‌ها، چیدمان واکنش‌گرا و کامپوننت‌های مشترک که در پروژه‌های واقعی وقت را کم می‌کنند.",
      image: "/images/blog/tailwindcss-tips-and-tricks.svg",
      tags: ["Tailwind CSS", "CSS", "فرانت‌اند"],
      author: "بهرام کیانی",
    },
  },
};
