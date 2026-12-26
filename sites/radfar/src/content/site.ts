/**
 * Site-wide identity, navigation, contact links and page titles.
 * All visible text lives in src/content so the components stay layout-only.
 */

export const SITE = {
  name: 'پویا رادفر',
  firstName: 'پویا',
  brandShort: 'رادفر',
  role: 'طراح محصول و سیستم‌های دیجیتال',
  roleShort: 'طراح محصول',
  email: 'hello@radfar.design',
  domain: 'radfar.design',
  location: 'تهران، ایران',
  copyrightYear: '۱۴۰۵',
  credit: {
    prefix: 'قالب از ',
    label: 'فارسی‌فای',
    href: 'https://farsifyui.ir',
  },
} as const;

export const CONTACT_INQUIRY = `mailto:${SITE.email}?subject=${encodeURIComponent('درخواست همکاری از وب‌سایت رادفر')}`;
export const CONTACT_PROJECT = `mailto:${SITE.email}?subject=${encodeURIComponent('گفت‌وگو دربارهٔ پروژه')}`;

export const PAGE_TITLES = {
  home: 'پویا رادفر — طراح محصول و سیستم‌های دیجیتال',
  sepidar: 'سپیدار: طراحی طرح‌واره‌محور — پویا رادفر',
  jam: 'جمع: بازسازی معماری محصول — پویا رادفر',
  aram: 'آرام: طراحی فضای کار متمرکز — پویا رادفر',
  notFound: 'صفحه پیدا نشد — پویا رادفر',
} as const;

/** Route descriptions for <meta name="description"> and social tags. The home text matches index.html. */
export const PAGE_DESCRIPTIONS = {
  home: 'پویا رادفر، طراح محصول و سیستم‌های دیجیتال. نمونه‌کارهایی از طراحی محصول، سیستم طراحی و هویت بصری برای تیم‌های نرم‌افزاری.',
  sepidar: 'مطالعهٔ موردی سپیدار: بازچینش یک پایگاه‌دادهٔ طرح‌واره‌محور حول مدل داده و طراحی تجربهٔ شروع کار توسعه‌دهنده در سه فاز.',
  jam: 'مطالعهٔ موردی جمع: بازسازی معماری محصول یک اپ اجتماعی با یک لایهٔ سیستمی مشترک برای وب، iOS و Android.',
  aram: 'مطالعهٔ موردی آرام: طراحی زبان بصری و تجربهٔ اصلی یک اپلیکیشن دسکتاپ برای تمرکز؛ تایمر تمرکز، صدای محیط و وقفه‌های کوتاه.',
  notFound: 'این صفحه پیدا نشد. به خانه برگردید یا نمونه‌کارهای پویا رادفر را ببینید.',
} as const;

export type PageKey = keyof typeof PAGE_TITLES;

export interface NavLinkItem {
  id: string;
  href: string;
  label: string;
}

export const NAV = {
  primaryLabel: 'ناوبری اصلی',
  mobileLabel: 'منوی صفحه',
  homeLabel: `${SITE.name} — صفحهٔ اصلی`,
  links: [
    { id: 'work', href: '/#work', label: 'نمونه‌کارها' },
    { id: 'about', href: '/#about', label: 'دربارهٔ من' },
    { id: 'faq', href: '/#faq', label: 'پرسش‌ها' },
  ] as NavLinkItem[],
  contact: { href: CONTACT_INQUIRY, label: 'تماس' },
  openMenu: 'باز کردن منو',
  closeMenu: 'بستن منو',
  backToWork: 'بازگشت به نمونه‌کارها',
  themeToLight: 'تغییر به تم روشن',
  themeToDark: 'تغییر به تم تیره',
  skipToContent: 'رفتن به محتوای اصلی',
} as const;

export interface SocialLink {
  id: 'dribbble' | 'linkedin' | 'email';
  label: string;
  href: string;
  external: boolean;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'dribbble', label: 'دریبل', href: 'https://dribbble.com', external: true },
  { id: 'linkedin', label: 'لینکدین', href: 'https://www.linkedin.com', external: true },
  { id: 'email', label: 'ایمیل', href: CONTACT_PROJECT, external: false },
];

export const COMMON_COPY = {
  workCrumb: 'نمونه‌کارها',
  viewProject: 'دیدن پروژه',
  opensInNewTab: '(در زبانهٔ جدید باز می‌شود)',
  nextProject: 'پروژهٔ بعدی',
  nextProjectAriaPrefix: 'پروژهٔ بعدی: ',
  previousSection: 'بخش قبلی',
  nextSection: 'بخش بعدی',
  onThisPage: 'در این صفحه',
} as const;

/* ── Footer ─────────────────────────────────────────────────────────────── */

export const FOOTER_COPY = {
  label: 'پانویس سایت',
  copyright: `© ${SITE.copyrightYear} ${SITE.name}. همهٔ حقوق محفوظ است.`,
  socialLabel: 'شبکه‌های اجتماعی',
  backToTop: 'بازگشت به بالا',
  creditAria: 'قالب از فارسی‌فای — farsifyui.ir',
} as const;

/* ── Shared closing call-to-action ─────────────────────────────────────── */

export const CTA = {
  title: 'شروع یک همکاری',
  tagline: 'مسئله‌ات را بنویس؛ دربارهٔ مسیر، زمان‌بندی و شکل همکاری حرف می‌زنیم.',
  button: 'ارسال ایمیل',
  buttonAria: 'ارسال ایمیل برای شروع همکاری',
} as const;

/* ── 404 ────────────────────────────────────────────────────────────────── */

export const NOT_FOUND = {
  code: '۴۰۴',
  title: 'این صفحه پیدا نشد.',
  text: 'نشانی‌ای که باز کردید وجود ندارد یا جابه‌جا شده است. می‌توانید به خانه برگردید یا نمونه‌کارها را ببینید.',
  home: 'بازگشت به خانه',
  work: 'دیدن نمونه‌کارها',
} as const;
