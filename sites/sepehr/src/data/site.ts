/* ------------------------------------------------------------------ profile */
const currentJalaliYear = new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());

/** The address this copy is published on. Change it when you add a domain. */
export const siteUrl = "https://sepehr-site.pages.dev";

export const profile = {
  name: "سپهر نیکزاد",
  roles: ["مهندس طراحی", "توسعه‌دهندهٔ فرانت‌اند"],
  intro:
    "رابط‌هایی می‌سازم که ساده به نظر می‌رسند و درست کار می‌کنند. اینجا نمونه‌ای از کارها، نوشته‌ها و مسیری است که تا امروز آمده‌ام.",
  email: "hi@sepehr.dev",
  footerNote: "ساخته‌شده با دقت و علاقه",
  avatar: "/avatar.svg",
  socials: [
    { label: "ایکس", href: "https://x.com/sepehrnikzad", icon: "x" },
    { label: "لینکدین", href: "https://linkedin.com/in/sepehrnikzad", icon: "linkedin" },
    { label: "گیت‌هاب", href: "https://github.com/sepehrnikzad", icon: "github" },
  ],
} as const;

export const navLinks = [
  { href: "/about", label: "دربارهٔ من" },
  { href: "/projects", label: "پروژه‌ها" },
  { href: "/blog", label: "نوشته‌ها" },
  { href: "/contact", label: "تماس" },
] as const;

/* --------------------------------------------------------------- interface */
export const ui = {
  a11y: {
    skipToContent: "پرش به محتوای اصلی",
    home: "صفحهٔ اصلی",
    openMenu: "باز کردن منو",
    closeMenu: "بستن منو",
    lightMode: "تغییر به حالت روشن",
    darkMode: "تغییر به حالت تاریک",
    email: "نشانی ایمیل شما",
    projectImage: (title: string) => `تصویر پروژهٔ ${title}`,
    projectLink: (title: string) => `مشاهدهٔ پروژهٔ ${title}`,
  },
  actions: {
    allProjects: "همهٔ پروژه‌ها",
    allPosts: "همهٔ نوشته‌ها",
    backToProjects: "بازگشت به پروژه‌ها",
    backToPosts: "بازگشت به نوشته‌ها",
  },
  errors: {
    project: "این پروژه پیدا نشد.",
    post: "این نوشته پیدا نشد.",
  },
  notFound: {
    code: "۴۰۴",
    title: "این صفحه پیدا نشد",
    body: "نشانی‌ای که باز کردی وجود ندارد یا جابه‌جا شده است. از منوی بالا یا از اینجا برگرد به خانه.",
    home: "بازگشت به خانه",
  },
  home: {
    projectsHeading: "چیزهایی می‌سازم که دوستشان دارم",
    blogHeading: "آنچه یاد می‌گیرم را می‌نویسم",
    experienceHeading: "جاهایی که کار کرده‌ام",
    testimonialsHeading: "همکاران چه می‌گویند",
    ctaHeading: "بیایید صحبت کنیم",
    ctaBody:
      "برای پروژه‌های تازه و همکاری‌های بلندمدت جا دارم. اگر سؤالی داری یا فقط می‌خواهی سلام کنی، بنویس.",
  },
  about: {
    collageHeading: "جاهایی که دیده‌ام",
    timelineHeading: "مسیر و دستاوردها",
  },
  projectsPage: {
    title: "پروژه‌ها",
    subtitle:
      "چند نمونه از محصولاتی که طراحی و ساخته‌ام؛ از یک ویجت کوچک تا یک پلتفرم کامل.",
    heading: "چیزهایی می‌سازم که دوستشان دارم",
  },
  postsPage: {
    title: "نوشته‌ها",
  },
  contact: {
    nameLabel: "نام و نام خانوادگی",
    namePlaceholder: "مثلاً رها کاظمی",
    emailLabel: "ایمیل",
    emailPlaceholder: "you@example.com",
    messageLabel: "پیام",
    messagePlaceholder: "کمی از پروژه یا سؤالت بنویس…",
    submit: "ارسال پیام",
  },
  enquiry: {
    placeholder: "you@example.com",
    submit: "ارسال ایمیل",
  },
  experience: {
    dateRange: (from: string, to: string) => `${from} تا ${to}`,
  },
  footer: {
    copyright: `© ${currentJalaliYear}`,
    social: (label: string) => `صفحهٔ ${label}`,
    credit: "قالب از فارسی‌فای",
    creditUrl: "https://farsifyui.ir",
  },
  pageTitles: {
    home: `${profile.name} — مهندس طراحی و توسعه‌دهندهٔ فرانت‌اند`,
    about: `دربارهٔ من — ${profile.name}`,
    projects: `پروژه‌ها — ${profile.name}`,
    blog: `نوشته‌ها — ${profile.name}`,
    contact: `تماس — ${profile.name}`,
  },
} as const;

/* ----------------------------------------------------------- mail templates */
export const mailTemplates = {
  contactSubject: "پیام تازه از وب‌سایت",
  contactBody: ({
    name,
    email,
    message,
  }: {
    name: string;
    email: string;
    message: string;
  }) => `${message}\n\n— ${name}${email ? ` (${email})` : ""}`,
  enquirySubject: "سلام از وب‌سایت",
  enquiryBody: (email: string) =>
    `سلام ${profile.name}،\n\nایمیل من: ${email || "—"}\n`,
} as const;

/* ----------------------------------------------------------------- projects */
export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  stack: string[];
  body?: string;
};

export const projects: Project[] = [
  {
    slug: "product-showcase",
    title: "نمایش تعاملی محصول",
    description:
      "صفحهٔ محصولی با اسکرول سینمایی که مشخصات دستگاه را قدم‌به‌قدم نشان می‌دهد.",
    image: "/images/projects/product-showcase.webp",
    stack: ["React", "TypeScript", "Motion"],
    body: "یک نمایش اسکرول‌محور برای معرفی یک محصول سخت‌افزاری. قاب دستگاه با اسکرول باز می‌شود و محتوای نمایشگر هماهنگ با حرکت جلو می‌رود؛ همهٔ حرکت‌ها با Motion و بدون ویدئو ساخته شده‌اند.",
  },
  {
    slug: "instant-feedback",
    title: "بازخورد لحظه‌ای",
    description:
      "ابزاری برای ثبت نظر روی نمونهٔ اولیه، دقیقاً همان‌جا که کاربر کلیک می‌کند.",
    image: "/images/projects/instant-feedback.webp",
    stack: ["Vue", "Nuxt.js", "Tailwind CSS"],
    body: "یک ویجت بازخورد که با هر کلیک، نشانگری روی نقطهٔ موردنظر می‌گذارد و یادداشت کوتاه را ثبت می‌کند. تیم طراحی بدون جلسهٔ اضافه، بازخورد را روی همان صفحه می‌بیند.",
  },
  {
    slug: "home-goods-store",
    title: "فروشگاه خانه و زندگی",
    description:
      "ویترین آنلاین یک برند خیالی خانه، با تمرکز بر عکاسی محصول و خرید سریع.",
    image: "/images/projects/home-goods-store.webp",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    body: "یک فروشگاه سبک و سریع برای محصولات خانه. صفحهٔ محصول، سبد خرید کشویی و پرداخت دومرحله‌ای طوری چیده شده‌اند که خرید در کمتر از یک دقیقه تمام شود.",
  },
  {
    slug: "flight-simulator",
    title: "شبیه‌ساز پرواز",
    description:
      "یک تجربهٔ مرورگری برای پرواز بر فراز هر نقطه از زمین.",
    image: "/images/projects/flight-simulator.webp",
    stack: ["React", "Three.js", "TypeScript"],
    body: "زمین به‌صورت کاشی‌های سه‌بعدی در صحنه بارگذاری می‌شود و یک حلقهٔ فیزیک ساده، زاویه و سرعت را کنترل می‌کند. رابط HUD ارتفاع، سرعت و جهت را نشان می‌دهد.",
  },
  {
    slug: "portfolio-website",
    title: "همین وب‌سایت",
    description:
      "یک پورتفولیوی مینیمال با تایپوگرافی فارسی، حالت شب و حرکت‌های ظریف.",
    image: "/images/projects/portfolio-website.webp",
    stack: ["React", "TypeScript", "Motion", "Vite", "Tailwind CSS"],
    body: "همان صفحه‌ای که در حال دیدنش هستی. یک ستون محتوای ساده، دو ریل بافت‌دار، کارت‌های پروژه، کلاژ عکس کشیدنی و یک صفحهٔ تماس که بدون بک‌اند هم کار می‌کند.",
  },
  {
    slug: "blog-platform",
    title: "پلتفرم وبلاگ",
    description:
      "یک وبلاگ فارسی با ساختار محتوایی روشن و خوانایی بالا.",
    image: "/images/projects/blog-platform.webp",
    stack: ["React", "TypeScript", "MDX"],
    body: "نوشته‌ها کنار مسیرشان زندگی می‌کنند و با Markdown نوشته می‌شوند. فهرست، زمان مطالعه، بلوک کد و فهرست مطالب به‌صورت خودکار از همان فایل ساخته می‌شوند.",
  },
];

/* -------------------------------------------------------------------- blog */
export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readingTime: string;
  sections: { heading?: string; body: string; code?: string }[];
};

const post = (
  slug: string,
  title: string,
  date: string,
  excerpt: string,
  readingTime: string,
  sections: Post["sections"],
): Post => ({ slug, title, date, excerpt, readingTime, sections });

export const posts: Post[] = [
  post(
    "advanced-css-techniques",
    "تکنیک‌های پیشرفتهٔ CSS برای وب امروز",
    "۲۶ بهمن ۱۴۰۲",
    "از Grid و Flexbox تا متغیرهای سفارشی؛ ابزارهایی که چیدمان‌های پیچیده را ساده و قابل نگهداری می‌کنند.",
    "۵ دقیقه مطالعه",
    [
      {
        body: "CSS دیگر فقط ابزار چیدن جعبه‌ها نیست. با Grid، کوئری‌های کانتینر و متغیرهای سفارشی می‌توان رابط‌هایی ساخت که چند سال پیش به یک کتابخانهٔ جاوااسکریپت نیاز داشتند؛ آن هم با مارک‌آپی که هنوز خوانا می‌ماند.",
      },
      {
        heading: "Grid برای اسکلت صفحه",
        body: "وقتی ساختار دو بعدی است، اول سراغ Grid برو: پوستهٔ صفحه، داشبورد و شبکهٔ کارت‌ها. یک خط مثل grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)) بیشتر چیدمان‌های واکنش‌گرا را بدون مدیا کوئری حل می‌کند.",
        code: ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));\n  gap: 1rem;\n}",
      },
      {
        heading: "متغیرهای سفارشی به‌عنوان لایهٔ طراحی",
        body: "متغیرهای CSS ارث می‌رسند؛ پس می‌توانی با بازتعریف چند مقدار، یک زیردرخت را تم‌پذیر کنی. همین ترفند است که حالت شب، حالت فشرده و پالت هر بخش را ارزان می‌کند.",
        code: ":root { --ink: #111; }\n.dark { --ink: #eee; }\n.card { color: var(--ink); }",
      },
    ],
  ),
  post(
    "introduction-to-nextjs",
    "شروع کار با Next.js",
    "۲۴ شهریور ۱۴۰۲",
    "Next.js همان بخش‌های خسته‌کنندهٔ ری‌اکت را برمی‌دارد: مسیریابی، بارگذاری داده، باندل و خروجی سرور یا استاتیک.",
    "۴ دقیقه مطالعه",
    [
      {
        body: "Next.js ری‌اکت را برمی‌دارد و چیزهایی را اضافه می‌کند که همیشه دست‌آخر خودت می‌نوشتی: مسیریابی، بارگذاری داده، باندل و یک هدف سرور یا خروجی استاتیک.",
      },
      {
        heading: "روتر اپ",
        body: "مسیرها پوشه‌اند. پوشه‌ای که فایل page.tsx دارد یک URL است و فایل‌های ویژه‌ای مثل layout.tsx و loading.tsx آن بخش را می‌پوشانند. کامپوننت‌های سرور به‌صورت پیش‌فرض روی سرور اجرا می‌شوند؛ یعنی صفحه می‌تواند داده را await کند بدون اینکه باندل کلاینت سنگین شود.",
      },
      {
        heading: "کِی سراغش برویم",
        body: "اگر صفحه به سئو، واکشی سنگین داده یا بهینه‌سازی تصویر نیاز دارد، Next.js سریع هزینه‌اش را برمی‌گرداند. برای یک داشبورد کاملاً کلاینتی، یک اپ سادهٔ Vite معمولاً ساده‌تر است.",
      },
    ],
  ),
  post(
    "mastering-react-hooks",
    "تسلط بر هوک‌های ری‌اکت",
    "۲۵ دی ۱۴۰۲",
    "راهنمایی کاربردی برای useState، useEffect و ساختن هوک‌های سفارشی که کد را کوتاه‌تر و خواناتر می‌کنند.",
    "۶ دقیقه مطالعه",
    [
      {
        body: "هوک‌ها نحوهٔ نوشتن کامپوننت‌های ری‌اکت را عوض کردند: حالا می‌توانیم state و بقیهٔ قابلیت‌ها را داخل کامپوننت تابعی داشته باشیم. سراغ همان‌هایی می‌رویم که هر روز لازم می‌شوند.",
      },
      {
        heading: "useState",
        body: "ساده‌ترین هوک. مقدار فعلی و یک تابع تنظیم‌کننده برمی‌گرداند. وقتی state بعدی به state قبلی وابسته است، تابع بده تا ری‌اکت با خیال راحت دسته‌بندی کند.",
        code: "const [count, setCount] = useState(0);\nsetCount((c) => c + 1);",
      },
      {
        heading: "useEffect",
        body: "برای افکت‌های جانبی‌ای که بیرون از رندر زندگی می‌کنند: اشتراک‌ها، تایمرها و APIهای DOM. اگر افکت به چیزی سابسکرایب می‌شود، همیشه تابع پاک‌سازی برگردان.",
        code: "useEffect(() => {\n  document.title = `Count: ${count}`;\n}, [count]);",
      },
      {
        heading: "هوک‌های سفارشی",
        body: "هوک سفارشی فقط یک تابع است که اسمش با use شروع می‌شود. منطق تکراری را به یکی از این‌ها منتقل کن تا کامپوننت کوتاه‌تر شود، بدون اینکه رفتار عوض شود.",
        code: "function useWindowSize() {\n  const [size, setSize] = useState({\n    width: window.innerWidth,\n    height: window.innerHeight,\n  });\n\n  useEffect(() => {\n    const onResize = () =>\n      setSize({ width: window.innerWidth, height: window.innerHeight });\n    window.addEventListener('resize', onResize);\n    return () => window.removeEventListener('resize', onResize);\n  }, []);\n\n  return size;\n}",
      },
    ],
  ),
  post(
    "state-management-in-react",
    "مدیریت وضعیت در ری‌اکت",
    "۲۵ اسفند ۱۴۰۲",
    "از state محلی تا کش سرور و یک فروشگاه کوچک جهانی؛ چطور ابزار درست را برای هر نوع state انتخاب کنیم.",
    "۶ دقیقه مطالعه",
    [
      {
        body: "همهٔ stateها یک جور نیستند. اول state‌ای را که واقعاً داری نام‌گذاری کن، بعد ارزان‌ترین ابزاری را انتخاب کن که می‌تواند نگهش دارد.",
      },
      {
        heading: "اول محلی",
        body: "بیشتر state به یک کامپوننت یا یک زیردرخت تعلق دارد. useState و useReducer برای اکثر صفحه‌ها کافی‌اند و بالا بردن state از اضافه‌کردن یک فروشگاه ارزان‌تر است.",
      },
      {
        heading: "state سرور، state کلاینت نیست",
        body: "هر چیزی که از سرور آمده است، مثل فهرست‌ها، پروفایل‌ها یا قیمت‌ها، جایش در کش کوئری است. TanStack Query کش، تلاش دوباره و واکشی پس‌زمینه را می‌دهد؛ چیزی که یک فروشگاه جهانی کلاینتی نمی‌دهد.",
      },
      {
        heading: "یک فروشگاه جهانی کوچک",
        body: "برای state واقعاً جهانیِ رابط، مثل تم، نوار کناری یا پیش‌نمایش سبد خرید، یک فروشگاه کوچک مثل Zustand سطح API را کم نگه می‌دارد.",
        code: "const useTheme = create<Theme>((set) => ({\n  dark: false,\n  toggle: () => set((s) => ({ dark: !s.dark })),\n}));",
      },
    ],
  ),
  post(
    "ace-your-next-javascript-interview",
    "آماده شدن برای مصاحبهٔ جاوااسکریپت",
    "۱۲ دی ۱۳۹۹",
    "مرور عملی سؤال‌هایی که دوباره و دوباره تکرار می‌شوند: closure، حلقهٔ رویداد، this، prototype و سینتکس مدرن.",
    "۵ دقیقه مطالعه",
    [
      {
        body: "سؤال‌های مصاحبه حول چند مکانیک کوچک زبان می‌چرخند. اگر بتوانی closure، حلقهٔ رویداد و this را توضیح بدهی، بیشترشان را جواب داده‌ای.",
      },
      {
        heading: "Closure",
        body: "closure یعنی یک تابع به‌همراه اسکوپی که در آن ساخته شده است. به همین دلیل یک callback هنوز می‌تواند متغیری را بخواند که تابعِ برگرداننده‌اش آن را ساخته بود؛ و به همین دلیل سؤال کلاسیک تایمر داخل حلقه آن‌طور رفتار می‌کند.",
        code: "for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i)); // 3, 3, 3\n}\nfor (let j = 0; j < 3; j++) {\n  setTimeout(() => console.log(j)); // 0, 1, 2\n}",
      },
      {
        heading: "حلقهٔ رویداد",
        body: "کد همگام تا آخر اجرا می‌شود، بعد microtaskها (promiseها) خالی می‌شوند و سپس یک macrotask (تایمر یا IO) اجرا می‌شود. همین چرخه تکرار می‌شود. کشیدن همین ترتیب، جواب بیشتر سؤال‌های خروجی async است.",
      },
    ],
  ),
  post(
    "typescript-best-practices",
    "بهترین شیوه‌های TypeScript",
    "۱۲ بهمن ۱۴۰۲",
    "الگوهایی که کد را قابل نگهداری‌تر و از نظر نوع امن‌تر می‌کنند، بدون اینکه هر خط را با annotation پر کنند.",
    "۴ دقیقه مطالعه",
    [
      {
        body: "تایپ‌ها مستنداتی هستند که کامپایلر می‌تواند بررسی‌شان کند. هدف این نیست که همه‌چیز را annotate کنی؛ هدف این است که نوشتن stateهای غیرقانونی ممکن نباشد.",
      },
      {
        heading: "اتحادها را به boolean ترجیح بده",
        body: "یک boolean به نام loading در کنار یک رشتهٔ خطا می‌تواند هم‌زمان true باشد. یک discriminated union نمی‌تواند. حالت‌ها را صریح مدل کن و رابط تبدیل می‌شود به یک switch که کامپایلر بررسی‌اش می‌کند.",
        code: "type State =\n  | { status: 'idle' }\n  | { status: 'loading' }\n  | { status: 'error'; message: string }\n  | { status: 'done'; data: User };",
      },
      {
        heading: "تایپ‌ها را در لبه‌ها نگه دار",
        body: "یک بار در مرز سیستم با zod یا پارسر مشابه اعتبارسنجی کن و بگذار تایپ استنتاج‌شده به داخل جریان پیدا کند. این‌طور هم امنیت زمان اجرا داری، هم امنیت استاتیک، از یک منبع حقیقت.",
      },
    ],
  ),
  post(
    "web-performance-optimization",
    "بهینه‌سازی عملکرد وب",
    "۱۱ اسفند ۱۴۰۲",
    "از تقسیم کد تا بهینه‌سازی تصویر و اندازه‌گیری با کاربران واقعی؛ کارهایی که سرعت سایت را واقعاً بهتر می‌کنند.",
    "۶ دقیقه مطالعه",
    [
      {
        body: "کار عملکرد بیشتر اندازه‌گیری است. یک معیار انتخاب کن، روی دستگاه واقعی ثبتش کن، یک چیز را عوض کن و دوباره ثبت کن.",
      },
      {
        heading: "جاوااسکریپت کمتری بفرست",
        body: "تقسیم کد ارزان‌ترین برد بیشتر سایت‌هاست. تقسیم در سطح مسیر به‌همراه چند import پویا معمولاً صدها کیلوبایت از بار اول حذف می‌کند.",
      },
      {
        heading: "تصویر درست را سرو کن",
        body: "از فرمت‌های مدرن، width descriptor و بارگذاری تنبل زیر خط دید استفاده کن. یک تصویر هدر معمولاً بزرگ‌ترین عنصر صفحه است و ساده‌ترین چیزی که می‌شود درستش کرد.",
      },
      {
        heading: "با کاربران واقعی اندازه بگیر",
        body: "نمره‌های آزمایشگاهی واریانس را پنهان می‌کنند. دادهٔ میدانی مثل INP و LCP از نشست‌های واقعی می‌گوید کدام مسیرها واقعاً کند حس می‌شوند.",
      },
    ],
  ),
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/* the newest writing first — the source array stays grouped by topic */
const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

const toLatinDigits = (value: string) =>
  value.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));

const postSortKey = (date: string) => {
  const [day, month, year] = date.split(/\s+/);
  return (
    Number(toLatinDigits(year)) * 10000 +
    (JALALI_MONTHS.indexOf(month) + 1) * 100 +
    Number(toLatinDigits(day))
  );
};

export const postsNewestFirst = [...posts].sort((a, b) => postSortKey(b.date) - postSortKey(a.date));

/* ------------------------------------------------------------- experience */
export const experiences = [
  {
    company: "ابرآسا",
    role: "مهندس ارشد فرانت‌اند",
    from: "فروردین ۱۴۰۳",
    to: "اکنون",
    description:
      "رهبری توسعهٔ کنسول وب پلتفرم ابری و بازطراحی مسیرهای پرترافیک؛ نتیجه، کاهش ۳۵٪ زمان بارگذاری صفحه‌های اصلی بود.",
    stack: ["React", "TypeScript", "Redux", "GraphQL", "Jest", "Cypress"],
    icon: "cloud",
  },
  {
    company: "سپیدار",
    role: "مهندس نرم‌افزار",
    from: "مهر ۱۴۰۲",
    to: "اسفند ۱۴۰۲",
    description:
      "کار روی نسخهٔ وب پیام‌رسان سازمانی؛ پیاده‌سازی همکاری زمان‌واقعی و مؤلفه‌های رابط کاربری مشترک.",
    stack: ["React", "JavaScript", "Azure", "WebRTC", "Webpack", "SASS"],
    icon: "chat",
  },
  {
    company: "بازارک",
    role: "توسعه‌دهندهٔ فریلنس",
    from: "فروردین ۱۴۰۱",
    to: "شهریور ۱۴۰۲",
    description:
      "طراحی و توسعهٔ قالب‌های فروشگاهی سفارشی با مسیر پرداخت بهینه برای چند برند کوچک؛ در همین دوره با یک تیم محصول SaaS هم همکاری کردم.",
    stack: ["JavaScript", "HTML5", "CSS3", "SCSS"],
    icon: "store",
  },
  {
    company: "کاشانه",
    role: "توسعه‌دهندهٔ فرانت‌اند",
    from: "مهر ۱۴۰۰",
    to: "اسفند ۱۴۰۰",
    description:
      "ساخت مؤلفه‌های اصلی پلتفرم رزرو اقامتگاه و بازطراحی فرم جست‌وجو و تقویم رزرو.",
    stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "Styled Components"],
    icon: "home",
  },
  {
    company: "نگاره",
    role: "کارآموز فرانت‌اند",
    from: "دی ۱۳۹۹",
    to: "شهریور ۱۴۰۰",
    description: "همکاری در بازطراحی اپلیکیشن وب استودیوی محصولات خلاقانه.",
    stack: ["HTML5", "JavaScript", "CSS3"],
    icon: "palette",
  },
] as const;

/* ----------------------------------------------------------- testimonials */
export const testimonials = [
  {
    quote:
      "سپهر از آن آدم‌هایی است که مسئله را قبل از کد فهمیده است. پیشنهاد‌هایش همیشه یک قدم جلوتر از بریف بود.",
    name: "نگار موسوی",
    role: "مدیر محصول، کاشانه",
    initial: "ن",
  },
  {
    quote:
      "تحویل‌ها سر وقت بود و کیفیت کد آن‌قدر تمیز که تیم ما بدون آموزش اضافه ادامه‌اش داد.",
    name: "امیر توکلی",
    role: "بنیان‌گذار، بازارک",
    initial: "ا",
  },
  {
    quote:
      "برای پروژه‌ای که فکر می‌کردیم غیرممکن است، یک راه ساده و سریع پیدا کرد. نتیجه از انتظارمان بهتر شد.",
    name: "سارا احمدی",
    role: "طراح ارشد، ابرآسا",
    initial: "س",
  },
  {
    quote:
      "دقتش در جزئیات رابط کاربری واقعاً کم‌نظیر است؛ از فاصله‌ها تا حالت‌های خالی.",
    name: "پویا کریمی",
    role: "مدیر فنی، سپیدار",
    initial: "پ",
  },
  {
    quote:
      "همکاری با سپهر برای ما یعنی خیال راحت. ارتباط شفاف، برآورد واقع‌بینانه و خروجی مرتب.",
    name: "مهسا رضایی",
    role: "بنیان‌گذار، نگاره",
    initial: "م",
  },
] as const;

/* -------------------------------------------------------------- about page */
export const travelPhotos = [
  { src: "/images/travel/iceland.webp", label: "ایسلند" },
  { src: "/images/travel/norway.webp", label: "نروژ" },
  { src: "/images/travel/japan-2.webp", label: "کیوتو" },
  { src: "/images/travel/new-zealand.webp", label: "نیوزیلند" },
  { src: "/images/travel/canada.webp", label: "کانادا" },
] as const;

export const timeline = [
  {
    year: "۱۴۰۴",
    items: [
      {
        title: "به ۲۰ هزار دلار درآمد ماهانه رسیدم",
        description:
          "درآمد تکرارشوندهٔ ماهانهٔ ابزار ویرایشگر کدِ من به ۲۰ هزار دلار رسید.",
      },
    ],
  },
  {
    year: "۱۴۰۳",
    items: [
      {
        title: "استارتاپ جانبی ابزارهای توسعه‌دهنده را راه انداختم",
        description:
          "در کنار کار تمام‌وقت، شرکت کوچکی با تمرکز بر ساختن ابزارهای تازه برای برنامه‌نویسان راه انداختم.",
      },
      {
        title: "در همایش معماری فرانت‌اند صحبت کردم",
        description:
          "ارائه‌ای دربارهٔ الگوهای تازهٔ معماری فرانت‌اند و تجربهٔ تیم‌های فارسی‌زبان.",
      },
    ],
  },
  {
    year: "۱۴۰۲",
    items: [
      {
        title: "در پروژه‌های متن‌باز مشارکت کردم",
        description:
          "به‌عنوان مشارکت‌کنندهٔ اصلی در چند کتابخانهٔ محبوب ری‌اکت و Next.js فعالیت کردم.",
      },
      {
        title: "کتاب فنی منتشر کردم",
        description:
          "کتاب «معماری فرانت‌اند» را نوشتم؛ بیش از ۱۰٬۰۰۰ نسخه فروش کرد.",
      },
    ],
  },
  {
    year: "۱۴۰۱",
    items: [
      {
        title: "یک همکاری بلندمدت فریلنس را شروع کردم",
        description:
          "با یک تیم محصول SaaS با بیش از ۵۰٬۰۰۰ کاربر، روی رابط کاربری و مسیرهای اصلی کار کردم.",
      },
    ],
  },
  {
    year: "۱۴۰۰",
    items: [
      {
        title: "در رشتهٔ علوم کامپیوتر فارغ‌التحصیل شدم",
        description:
          "کارشناسی را با افتخار و گرایش مهندسی نرم‌افزار تمام کردم.",
      },
      {
        title: "اولین اپلیکیشن واقعی‌ام را ساختم",
        description:
          "یک اپلیکیشن وب ساختم و منتشر کردم که به ۵٬۰۰۰ کاربر فعال ماهانه رسید.",
      },
    ],
  },
  {
    year: "۱۳۹۹",
    items: [
      {
        title: "یادگیری توسعهٔ وب را شروع کردم",
        description:
          "سفرم را با JavaScript، HTML و CSS آغاز کردم.",
      },
    ],
  },
] as const;

export const aboutCopy = {
  title: "دربارهٔ من",
  subtitle:
    "طراح و توسعه‌دهنده‌ای هستم که از ساختن رابط‌های ساده و بی‌دردسر لذت می‌برد. بیشتر روزهایم بین طراحی، کد و کمی سر و صدای موسیقی می‌گذرد.",
  blogSubtitle:
    "دربارهٔ چیزهایی می‌نویسم که یاد می‌گیرم: معماری فرانت‌اند، تایپوگرافی فارسی و جزئیاتی که تجربهٔ وب را بهتر می‌کنند.",
  contactTitle: "تماس با من",
  contactSubtitle:
    "برای پروژه‌های تازه و همکاری‌های بلندمدت باز هستم. کافی است یک پیام کوتاه بنویسی.",
};
