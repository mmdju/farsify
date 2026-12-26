/**
 * Manifest of every content image.
 * Files live under /public/assets/images; fonts live under /public/fonts.
 * Width/height are the real pixel sizes so images never shift the layout.
 */

export interface ContentImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const CASE = { width: 1680, height: 1050 } as const;
const THUMB = { width: 704, height: 784 } as const;

export const IMAGES = {
  /* ── Identity ─────────────────────────────────────────────────────────── */
  avatar: {
    src: '/assets/images/avatar.webp',
    width: 512,
    height: 512,
    alt: 'تصویرسازی چهرهٔ پویا رادفر',
  },

  /* ── Work-card previews ───────────────────────────────────────────────── */
  sepidarThumb: {
    src: '/assets/images/projects/sepidar.webp',
    ...THUMB,
    alt: 'پیش‌نمایش کنسول سپیدار با ویرایشگر طرح‌واره و پالت رنگی برند',
  },
  jamThumb: {
    src: '/assets/images/projects/jam.webp',
    ...THUMB,
    alt: 'پیش‌نمایش سه صفحهٔ اپلیکیشن جمع: گفت‌وگو، رویداد و کاوش',
  },
  aramThumb: {
    src: '/assets/images/projects/aram.webp',
    ...THUMB,
    alt: 'پیش‌نمایش پنجرهٔ اپلیکیشن آرام روی منظره‌ای آرام',
  },

  /* ── Case study · Sepidar ─────────────────────────────────────────────── */
  sepidarHero: {
    src: '/assets/images/cases/sepidar-hero.webp',
    ...CASE,
    alt: 'نمای کلی پروژهٔ سپیدار: کنسول طرح‌واره در کنار نشان و پالت رنگ برند',
  },
  sepidarCli: {
    src: '/assets/images/cases/sepidar-cli.webp',
    ...CASE,
    alt: 'ترمینال خط فرمان سپیدار در کنار یادداشت‌های پژوهشی دربارهٔ انتشار طرح‌واره',
  },
  sepidarMap: {
    src: '/assets/images/cases/sepidar-map.webp',
    ...CASE,
    alt: 'نقشهٔ معماری اطلاعات: شروع از طرح‌واره و رسیدن به ساخت مخزن در سه مسیر',
  },
  sepidarPhase1Brand: {
    src: '/assets/images/cases/sepidar-phase-1-brand.webp',
    ...CASE,
    alt: 'فاز یک: نشان سپیدار، تایپوگرافی و پالت رنگ پایه',
  },
  sepidarPhase1Console: {
    src: '/assets/images/cases/sepidar-phase-1-console.webp',
    ...CASE,
    alt: 'فاز یک: اولین نسخهٔ کامل کنسول سپیدار',
  },
  sepidarPhase2Brand: {
    src: '/assets/images/cases/sepidar-phase-2-brand.webp',
    ...CASE,
    alt: 'فاز دو: پوستر برند با تایپ بزرگ، بافت هافتون و شخصیت جوانه',
  },
  sepidarPhase2Web: {
    src: '/assets/images/cases/sepidar-phase-2-web.webp',
    ...CASE,
    alt: 'فاز دو: صفحهٔ اصلی وب‌سایت با زبان بصری بازیگوش',
  },
  sepidarPhase3: {
    src: '/assets/images/cases/sepidar-phase-3.webp',
    ...CASE,
    alt: 'فاز سه: کنسول متراکم و آرام برای استفادهٔ سازمانی',
  },
  sepidarQuickstart: {
    src: '/assets/images/cases/sepidar-quickstart.webp',
    ...CASE,
    alt: 'شروع سریع چهارقدمی در کنسول سپیدار',
  },
  sepidarBuilder: {
    src: '/assets/images/cases/sepidar-builder.webp',
    ...CASE,
    alt: 'طرح‌واره‌ساز: گفت‌وگوی راهنما در کنار پیش‌نمایش زندهٔ کد',
  },
  sepidarDashboard: {
    src: '/assets/images/cases/sepidar-dashboard.webp',
    ...CASE,
    alt: 'داشبورد فضای کار: وضعیت طرح‌واره‌ها، اتصال مخزن و آخرین نسخه‌ها',
  },

  /* ── Case study · Jam ─────────────────────────────────────────────────── */
  jamHero: {
    src: '/assets/images/cases/jam-hero.webp',
    ...CASE,
    alt: 'نمای کلی اپلیکیشن جمع: سه صفحهٔ گفت‌وگو، رویداد و کاوش در کنار هم',
  },
  jamTokens: {
    src: '/assets/images/cases/jam-tokens.webp',
    ...CASE,
    alt: 'مدل رنگ هویت کاربر روی سطح‌های گفت‌وگو، نظرسنجی و اشتراک',
  },
  jamComponents: {
    src: '/assets/images/cases/jam-components.webp',
    ...CASE,
    alt: 'کتابخانهٔ کامپوننت‌های جمع: دکمه‌ها، ورودی‌ها، تراشه‌ها و کارت‌ها',
  },
  jamChat: {
    src: '/assets/images/cases/jam-chat.webp',
    ...CASE,
    alt: 'گفت‌وگوی گروهی با پرسش، نظرسنجی و رشتهٔ گفت‌وگو',
  },
  jamProfiles: {
    src: '/assets/images/cases/jam-profiles.webp',
    ...CASE,
    alt: 'نمایهٔ کسب‌وکار و نمایهٔ شخصی در اپلیکیشن جمع',
  },
  jamExplore: {
    src: '/assets/images/cases/jam-explore.webp',
    ...CASE,
    alt: 'بخش کاوش با جست‌وجو، فیلتر و بلوک‌های ماژولار محتوا',
  },
  jamTemplates: {
    src: '/assets/images/cases/jam-templates.webp',
    ...CASE,
    alt: 'قالب‌های اشتراک رویداد با تم‌های رنگی متنوع در کنار پیش‌نمایش یک قالب',
  },

  /* ── Case study · Aram ────────────────────────────────────────────────── */
  aramHero: {
    src: '/assets/images/cases/aram-hero.webp',
    ...CASE,
    alt: 'نمای کلی آرام: پنجرهٔ اپلیکیشن روی منظره‌ای آرام با افق سبز و آبی',
  },
  aramLanguage: {
    src: '/assets/images/cases/aram-language.webp',
    ...CASE,
    alt: 'زبان بصری آرام: پالت رنگ، تایپوگرافی و نمونهٔ منظره‌ها',
  },
  aramFocus: {
    src: '/assets/images/cases/aram-focus.webp',
    ...CASE,
    alt: 'صفحهٔ شروع جلسهٔ تمرکز با انتخاب مدت، منظره و صدای محیط',
  },
  aramBreak: {
    src: '/assets/images/cases/aram-break.webp',
    ...CASE,
    alt: 'صفحهٔ وقفهٔ کوتاه با تمرین تنفس و شمارش آرام',
  },
} as const satisfies Record<string, ContentImageAsset>;

export type ImageKey = keyof typeof IMAGES;
