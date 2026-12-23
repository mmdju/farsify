/**
 * Page content: brand, navigation, hero, feature gallery, celestial targets,
 * plans, form messages and footer.
 *
 * All visible copy, links and media paths live here so components stay free of
 * text and you can edit the site without touching layout or behaviour.
 */

export type ButtonVariant = 'ghost' | 'solid';
export type PlanIntent = 'free' | 'pro';

export interface NavLink {
  href: string;
  label: string;
}

export const BRAND_NAME = 'لندینگ مدار';

/** Document metadata used by index.html and the build-time prerender step. */
export const SITE_META = {
  title: 'لندینگ مدار — برنامه‌ریز رصد آسمان شب',
  description:
    'لندینگ مدار به تو کمک می‌کند جرم‌های آسمان را پیدا کنی، زمان خوب برای رصد را بدانی و گزارش هر شب را ثبت کنی.',
  url: 'https://madar-landing-site.pages.dev/',
} as const;

export const APP_COPY = {
  skipLink: 'رفتن به محتوای اصلی',
} as const;

export const CTA_LABELS = {
  startFree: 'شروع رایگان',
  seeFeatures: 'دیدن امکانات',
  requestAccess: 'درخواست دسترسی',
  requestPro: 'درخواست پلن حرفه‌ای',
} as const;

export const NAV_LINKS: NavLink[] = [
  { href: '#features', label: 'امکانات' },
  { href: '#targets', label: 'اجرام' },
  { href: '#pricing', label: 'پلن‌ها' },
  { href: '#contact', label: 'دسترسی' },
];

export const HEADER_COPY = {
  brandHomeLabel: `${BRAND_NAME} — صفحه اصلی`,
  navLabel: 'ناوبری اصلی',
  openMenuLabel: 'باز کردن منو',
  closeMenuLabel: 'بستن منو',
  sheetLabel: 'منوی اصلی در موبایل',
} as const;

export const HEADER_ACTIONS = {
  startFree: { href: '#free', label: CTA_LABELS.startFree },
  access: { href: '#contact', label: CTA_LABELS.requestAccess },
} as const;

/* ── Hero ─────────────────────────────────────────────────────────────── */

export const HERO = {
  pill: {
    chip: 'تازه',
    label: 'نسخه ۱٫۲ منتشر شد',
    href: '#features',
  },
  headline: ['آسمان شب را', 'راحت‌تر رصد کن'],
  subtitle:
    'لندینگ مدار به تو کمک می‌کند جرم‌های آسمان را پیدا کنی، زمان خوب برای رصد را بدانی و برای هر شب برنامه روشن داشته باشی.',
  ctas: [
    { label: CTA_LABELS.startFree, href: '#free', variant: 'ghost' as ButtonVariant },
    { label: CTA_LABELS.seeFeatures, href: '#features', variant: 'solid' as ButtonVariant },
  ],
  video: {
    src: '/media/orbit-sky.mp4',
    poster: '/media/orbit-sky-poster.webp',
  },
} as const;

/* ── Features / ArcGallery ────────────────────────────────────────────── */

export const FEATURES_COPY = {
  kicker: 'امکانات',
  title: 'هرچه برای یک شب رصد لازم داری',
  subtitle: 'از پیدا کردن جرم‌ها تا ثبت گزارش؛ لندینگ مدار کارهای هر شب رصد را برایت ساده می‌کند.',
  hint: 'بکش یا اسکرول کن',
  prevLabel: 'کارت قبلی',
  nextLabel: 'کارت بعدی',
  viewLabel: 'مشاهده',
  listLabel: 'فهرست امکانات',
} as const;

export interface ArcItem {
  image: string;
  alt: string;
  title: string;
  caption: string;
  href: string;
  target?: TargetKey;
}

export const ARC_ITEMS: ArcItem[] = [
  {
    image: '/media/arc-deep-sky.webp',
    alt: 'تصویر آسمان شب پر از ستاره و سحابی',
    title: '۰۱. نقشه آسمان زنده',
    caption: 'جرم‌های آسمانی را در هر لحظه روی نقشه ببین و جای دقیق‌شان را پیدا کن.',
    href: '#targets',
    target: 'kepler',
  },
  {
    image: '/media/arc-orbital-telemetry.webp',
    alt: 'تصویر سیاره‌ای حلقه‌دار و ماهواره در مدار',
    title: '۰۲. پیش‌بینی وضعیت رصد',
    caption: 'وضعیت هوا، نور ماه و کیفیت آسمان را برای شب‌های پیش‌رو ببین.',
    href: '#targets',
    target: 'europa',
  },
  {
    image: '/media/arc-spectral-readouts.webp',
    alt: 'تصویر نوارهای رنگی نور و طیف در فضا',
    title: '۰۳. راهنمای جرم‌ها',
    caption: 'فاصله، اندازه و بهترین روش رصد هر جرم را قبل از شروع بخوان.',
    href: '#targets',
    target: 'titan',
  },
  {
    image: '/media/arc-exoplanet-transit.webp',
    alt: 'تصویر عبور یک سیاره از برابر ستاره',
    title: '۰۴. یادآور رویدادها',
    caption: 'مقارنه‌ها و بارش‌های شهابی را از دست نده؛ لندینگ مدار از قبل به تو خبر می‌دهد.',
    href: '#targets',
    target: 'kepler',
  },
  {
    image: '/media/arc-sector-horizon.webp',
    alt: 'تصویر افق کیهانی با ابرهای بنفش و ستارگان',
    title: '۰۵. دفترچه رصد',
    caption: 'هر شب رصدت را ثبت کن تا بعداً بدانی چه چیزی را کجا دیده‌ای.',
    href: '#pricing',
  },
];

/* ── Field Overview (celestial targets) ───────────────────────────────── */

export const TARGET_KEYS = ['kepler', 'europa', 'titan'] as const;
export type TargetKey = (typeof TARGET_KEYS)[number];

export interface CelestialTarget {
  key: TargetKey;
  /** Label shown on the segmented tab */
  tab: string;
  dist: string;
  period: string;
  atmo: string;
  /** Node position in the 280×150 sky diagram */
  cx: number;
  cy: number;
  /** CSS custom property references for the node and its halo */
  color: string;
  halo: string;
  /** SVG transform for the inner sky ring */
  ringRotate: string;
  image: string;
  alt: string;
}

export const TARGETS: Record<TargetKey, CelestialTarget> = {
  kepler: {
    key: 'kepler',
    tab: 'Kepler-186f',
    dist: '۵۷۹ سال نوری',
    period: '۱۲۹٫۹ روز',
    atmo: 'N₂ · CO₂ · H₂O',
    cx: 212,
    cy: 57,
    color: 'var(--target-kepler)',
    halo: 'var(--target-kepler-halo)',
    ringRotate: 'rotate(-14 140 75)',
    image: '/media/orbit-kepler.webp',
    alt: 'تصویر یک سیاره فراخورشیدی با نور بنفش و رشته‌های نعنایی در فضا',
  },
  europa: {
    key: 'europa',
    tab: 'Europa',
    dist: '۶۲۸ میلیون کیلومتر',
    period: '۳٫۵۵ روز',
    atmo: 'O₂ · بخار آب',
    cx: 92,
    cy: 99,
    color: 'var(--target-europa)',
    halo: 'var(--target-europa-halo)',
    ringRotate: 'rotate(10 140 75)',
    image: '/media/orbit-europa.webp',
    alt: 'تصویر یک قمر یخی در کنار سیاره‌ای حلقه‌دار',
  },
  titan: {
    key: 'titan',
    tab: 'Titan',
    dist: '۱٫۲ میلیارد کیلومتر',
    period: '۱۵٫۹۵ روز',
    atmo: 'N₂ · CH₄ · H₂',
    cx: 184,
    cy: 96,
    color: 'var(--target-titan)',
    halo: 'var(--target-titan-halo)',
    ringRotate: 'rotate(-22 140 75)',
    image: '/media/orbit-titan.webp',
    alt: 'تصویر قمری پوشیده در مه بنفش با حلقه‌های غبار در فضا',
  },
};

export const TARGET_TABS: CelestialTarget[] = TARGET_KEYS.map((key) => TARGETS[key]);

export type TelemetryKey = 'dist' | 'period' | 'atmo';

/** Telemetry rows under the observer, in display order (`t-<key>` ids in the DOM). */
export const TELEMETRY_FIELDS: { key: TelemetryKey; label: string }[] = [
  { key: 'dist', label: 'فاصله' },
  { key: 'period', label: 'دوره مداری' },
  { key: 'atmo', label: 'جوّ' },
];

export const FIELD_OVERVIEW = {
  kicker: 'اجرام نمونه',
  title: 'سه جرم برای شروع رصد',
  subtitle: 'روی هر جرم بزن تا فاصله، دوره مداری و ترکیب جو را ببینی.',
  tabsLabel: 'انتخاب جرم آسمانی',
  stats: [
    { value: '۱۸٬۴۰۰', label: 'جرم در نقشه آسمان' },
    { value: '۷ روز', label: 'پیش‌بینی وضعیت رصد' },
    { value: '۴٫۸', label: 'امتیاز کاربران' },
  ],
} as const;

/* ── Pricing + access form ────────────────────────────────────────────── */

export interface Plan {
  /** Anchor id used by header / hero links (#free, #pro) */
  id: string;
  name: string;
  amount: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  intent: PlanIntent;
  variant: ButtonVariant;
  /** Highlighted (solid) card treatment */
  featured?: boolean;
}

export const PRICING_COPY = {
  kicker: 'پلن‌ها',
  title: 'پلن‌های ساده برای هر رصدگر',
  subtitle:
    'با پلن رایگان شروع کن؛ اگر به پیش‌بینی کامل‌تر و امکانات بیشتری نیاز داری، پلن حرفه‌ای را بردار.',
  backgroundImage: '/media/orbit-cosmos.webp',
  contact: {
    title: 'شروع کار با لندینگ مدار',
    description:
      'ایمیلت را وارد کن تا مسیر شروع پلن رایگان یا درخواست پلن حرفه‌ای را ببینی. این فرم نمایشی است و چیزی ارسال نمی‌کند.',
  },
} as const;

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'رایگان',
    amount: 'رایگان',
    period: 'برای همیشه',
    description: 'برای شروع رصد و آشنایی با نقشه آسمان.',
    features: [
      'نقشه آسمان زنده و ۲۰۰ جرم روشن',
      'پیش‌بینی ساده وضعیت رصد',
      'یک یادآور رویداد در ماه',
    ],
    cta: CTA_LABELS.startFree,
    intent: 'free',
    variant: 'ghost',
  },
  {
    id: 'pro',
    name: 'حرفه‌ای',
    amount: '۱۸۰٬۰۰۰',
    period: 'تومان در ماه',
    description: 'برای کسانی که مرتب رصد می‌کنند و گزارش می‌نویسند.',
    features: [
      'دسترسی کامل به ۱۸٬۴۰۰ جرم آسمانی',
      'پیش‌بینی هفت‌روزه وضعیت و کیفیت آسمان',
      'دفترچه رصد نامحدود با خروجی PDF',
      'یادآور نامحدود رویدادها',
    ],
    cta: CTA_LABELS.requestPro,
    intent: 'pro',
    variant: 'solid',
    featured: true,
  },
];

export const FORM_COPY = {
  intentLabel: 'نوع درخواست',
  emailLabel: 'نشانی ایمیل',
  emailPlaceholder: 'name@example.com',
  submitLabel: 'ادامه',
} as const;

export const FORM_INTENTS: { value: PlanIntent; label: string }[] = [
  { value: 'free', label: CTA_LABELS.startFree },
  { value: 'pro', label: CTA_LABELS.requestPro },
];

export const FORM_MESSAGES = {
  invalidEmail: 'یک ایمیل معتبر وارد کن.',
  free: (email: string) =>
    `ایمیل ${email} پذیرفته شد؛ این فرم نمایشی است و راهنمایی ارسال نمی‌شود.`,
  pro: (email: string) =>
    `درخواست پلن حرفه‌ای برای ${email} آماده شد؛ این فرم نمایشی است و درخواستی ثبت نمی‌شود.`,
} as const;

/* ── Footer ───────────────────────────────────────────────────────────── */

export const FOOTER_COPY = {
  brandHomeLabel: `${BRAND_NAME} — بازگشت به بالای صفحه`,
  linksLabel: 'پیوندهای صفحه',
  copyright: `© ۲۰۲۶ ${BRAND_NAME} — همه حقوق محفوظ است.`,
  credit: 'قالب از فارسی‌فای',
  creditUrl: 'https://farsifyui.ir',
} as const;
