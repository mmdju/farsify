export type Locale = "en" | "fa";
export type Theme = "light" | "dark";

const en = {
  meta: {
    name: "Bahram Kiani",
    title: "Bahram Kiani — Full-stack Developer",
    description:
      "Bahram Kiani is a full-stack developer based in Tehran. He builds web products with Next.js, TypeScript, React and Tailwind CSS.",
    role: "Full-stack Developer",
    location: "Tehran",
  },
  a11y: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    avatarAlt: "Illustrated avatar of Bahram Kiani",
  },
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    blog: "Articles",
    contact: "Contact",
    socials: "Socials",
    resume: "Read resume",
    role: "Full-stack Developer",
    menu: "Menu",
  },
  preferences: {
    language: "Language",
    switchToFa: "Switch to Persian",
    switchToEn: "Switch to English",
    theme: "Theme",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
    faShort: "FA",
    enShort: "EN",
  },
  home: {
    heading: "Hi, I'm Bahram",
    intro1Before: "I'm a full-stack developer based in Tehran. I build ",
    intro1Highlight: "web products",
    intro1After: " and spend most of my time with Next.js, TypeScript and the user interface.",
    intro2Before: "I've worked on product teams for ",
    intro2Highlight: "seven years",
    intro2After:
      ", from interface design to APIs and deployment. I like simple code and clear screens.",
    workingOn: "Projects I've built",
    techStack: "Tools I work with",
    techStackRoles: {
      nextjs: "Web framework",
      react: "UI library",
      typescript: "Programming language",
      nodejs: "Server runtime",
      tailwind: "Styling framework",
      postgresql: "Database",
      prisma: "Data access layer",
      figma: "Interface design",
    },
  },
  about: {
    heading: "About me",
    paragraphs: [
      "I'm Bahram Kiani, a full-stack developer living in Tehran. I've been building web apps for about seven years, mostly products that solve a specific problem for their users.",
      "I usually start by understanding the problem: talking to users, watching how they work, and only then writing code. That's why most of my projects began with a real need rather than a general idea.",
      "On the front end I work with React and Next.js, and I style with Tailwind CSS. On the server side my main tools are Node.js, PostgreSQL and Redis. I care about readable code, simple tests and deployments that don't cause trouble.",
      "A big part of my work is interface design. I either design in Figma or turn an existing design into code, paying attention to spacing, hover states and accessibility.",
      "Here I write about my projects, and every now and then I publish notes from my technical work in the blog. If you have a project or want to talk about work, send me a message from the contact page.",
    ],
    imageAlts: [
      "A wooden desk with a monitor and a plant",
      "A code editor on a screen with a dark theme",
      "A stack of books and a cup of coffee on a desk",
      "A night city skyline with a location marker",
    ],
  },
  projects: {
    heading: "Projects I've built",
    thumbnailAlt: "Project thumbnail",
    productThumbnailAlt: "Project preview",
    backToProjects: "All projects",
    viewImage: "Show image",
  },
  blog: {
    heading: "I write about building for the web",
    introBefore: "Notes from ",
    introHighlight: "real projects",
    introAfter: " — what worked, what didn't, and what I'd do differently next time.",
    backToArticles: "Back to articles",
    thumbnailAlt: "Article cover",
    authorLabel: "Written by",
  },
  contact: {
    heading: "Contact",
    intro:
      "For work or any question, fill in the form below or email me directly. I usually reply within one working day.",
    emailLabel: "Email",
    email: "hi@bahram.dev",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email address",
    messagePlaceholder: "Your message",
    submit: "Send",
    copy: "Copy",
    copied: "Copied!",
    formNote: "This form opens your email app with the message pre-filled.",
  },
  resume: {
    heading: "Resume",
    introBefore: "I'm Bahram Kiani, a full-stack developer with ",
    introHighlight: "seven years of experience",
    introAfter: " building web products.",
    experienceHeading: "Work history",
    educationHeading: "Education",
  },
  footer: {
    builtBy: "Built by Bahram Kiani",
    templateBy: "Template by Farsify",
  },
  notFound: {
    title: "Page not found",
    description: "The page you're looking for doesn't exist or has been moved.",
    backHome: "Back to home",
  },
};

export type Dictionary = typeof en;

const fa: Dictionary = {
  meta: {
    name: "بهرام کیانی",
    title: "بهرام کیانی — توسعه‌دهنده‌ی فول‌استک",
    description:
      "بهرام کیانی توسعه‌دهنده‌ی فول‌استک ساکن تهران است. او با Next.js، TypeScript، React و Tailwind CSS محصول‌های وب می‌سازد.",
    role: "توسعه‌دهنده‌ی فول‌استک",
    location: "تهران",
  },
  a11y: {
    openMenu: "باز کردن منو",
    closeMenu: "بستن منو",
    avatarAlt: "تصویر نمادین بهرام کیانی",
  },
  nav: {
    home: "خانه",
    about: "درباره من",
    projects: "پروژه‌ها",
    blog: "مقالات",
    contact: "تماس",
    socials: "شبکه‌های اجتماعی",
    resume: "مشاهده‌ی رزومه",
    role: "توسعه‌دهنده‌ی فول‌استک",
    menu: "منو",
  },
  preferences: {
    language: "زبان",
    switchToFa: "تغییر زبان به فارسی",
    switchToEn: "تغییر زبان به انگلیسی",
    theme: "تم",
    switchToDark: "تغییر به تم تیره",
    switchToLight: "تغییر به تم روشن",
    faShort: "فا",
    enShort: "EN",
  },
  home: {
    heading: "سلام، من بهرامم",
    intro1Before: "من بهرام هستم؛ توسعه‌دهنده‌ی فول‌استک در تهران. ",
    intro1Highlight: "محصول‌های وب",
    intro1After: " می‌سازم و بیشترین وقتم را با Next.js، TypeScript و رابط کاربری می‌گذرانم.",
    intro2Before: "هفت سال است که در تیم‌های محصول کار می‌کنم؛ از ",
    intro2Highlight: "طراحی رابط کاربری",
    intro2After: " تا API و استقرار. کد ساده و صفحه‌ی روشن را دوست دارم.",
    workingOn: "پروژه‌هایی که ساخته‌ام",
    techStack: "ابزارهایی که با آن‌ها کار می‌کنم",
    techStackRoles: {
      nextjs: "فریم‌ورک وب",
      react: "کتابخانه‌ی رابط کاربری",
      typescript: "زبان برنامه‌نویسی",
      nodejs: "محیط اجرای سرور",
      tailwind: "چارچوب استایل",
      postgresql: "پایگاه داده",
      prisma: "لایه‌ی دسترسی به داده",
      figma: "طراحی رابط کاربری",
    },
  },
  about: {
    heading: "درباره من",
    paragraphs: [
      "من بهرام کیانی هستم؛ توسعه‌دهنده‌ی فول‌استک و ساکن تهران. حدود هفت سال است که وب‌اپلیکیشن می‌سازم و بیشتر روی محصول‌هایی کار می‌کنم که مسئله‌ی مشخصی را برای کاربر حل کنند.",
      "کار را معمولاً از فهمیدن مسئله شروع می‌کنم: با کاربر حرف می‌زنم، جریان کارش را می‌بینم و بعد سراغ کد می‌روم. برای همین بیشتر پروژه‌هایم از یک نیاز واقعی شروع شده‌اند، نه از یک ایده‌ی کلی.",
      "در فرانت‌اند با React و Next.js کار می‌کنم و برای استایل از Tailwind CSS استفاده می‌کنم. سمت سرور هم Node.js، PostgreSQL و Redis ابزارهای اصلی من هستند. به کد خوانا، تست‌های ساده و استقرار بی‌دردسر اهمیت می‌دهم.",
      "بخش زیادی از کارم طراحی رابط کاربری است. با Figma طرح را می‌سازم یا طرح آماده را به کد تبدیل می‌کنم و حواسم به جزئیاتی مثل فاصله‌ها، حالت‌های هاور و دسترس‌پذیری باشد.",
      "این‌جا درباره‌ی پروژه‌هایم می‌نویسم و هر چند وقت یک‌بار تجربه‌های فنی‌ام را در وبلاگ منتشر می‌کنم. اگر پروژه‌ای داری یا می‌خواهی درباره‌ی کاری حرف بزنیم، از صفحه‌ی تماس پیام بده.",
    ],
    imageAlts: [
      "میز کار چوبی با مانیتور و گیاه",
      "ویرایشگر کد روی صفحه‌نمایش با تم تیره",
      "چند کتاب و فنجان قهوه روی میز",
      "نمای شبانه‌ی شهر با نشانه‌ی موقعیت",
    ],
  },
  projects: {
    heading: "پروژه‌هایی که ساخته‌ام",
    thumbnailAlt: "تصویر بندانگشتی پروژه",
    productThumbnailAlt: "پیش‌نمایش پروژه",
    backToProjects: "همه‌ی پروژه‌ها",
    viewImage: "نمایش تصویر",
  },
  blog: {
    heading: "درباره‌ی ساخت وب می‌نویسم",
    introBefore: "یادداشت‌هایی از ",
    introHighlight: "پروژه‌های واقعی",
    introAfter: " — این‌که چه چیزی جواب داد، چه چیزی نه و بار بعد چه کار متفاوتی می‌کنم.",
    backToArticles: "بازگشت به مقالات",
    thumbnailAlt: "تصویر جلد مقاله",
    authorLabel: "نوشته‌ی",
  },
  contact: {
    heading: "تماس",
    intro:
      "برای همکاری یا هر سؤالی، فرم زیر را پر کن یا مستقیم ایمیل بزن. معمولاً تا یک روز کاری جواب می‌دهم.",
    emailLabel: "ایمیل",
    email: "hi@bahram.dev",
    namePlaceholder: "نام تو",
    emailPlaceholder: "ایمیل تو",
    messagePlaceholder: "پیام تو",
    submit: "ارسال",
    copy: "کپی",
    copied: "کپی شد!",
    formNote: "این فرم برنامه‌ی ایمیل تو را با متن آماده باز می‌کند.",
  },
  resume: {
    heading: "رزومه",
    introBefore: "من بهرام کیانی هستم؛ توسعه‌دهنده‌ی فول‌استک با ",
    introHighlight: "هفت سال تجربه",
    introAfter: " در ساخت محصول‌های وب.",
    experienceHeading: "سابقه‌ی کاری",
    educationHeading: "تحصیلات",
  },
  footer: {
    builtBy: "ساخته‌شده توسط بهرام کیانی",
    templateBy: "قالب از فارسی‌فای",
  },
  notFound: {
    title: "صفحه پیدا نشد",
    description: "صفحه‌ای که دنبالش می‌گردی وجود ندارد یا جابه‌جا شده است.",
    backHome: "بازگشت به خانه",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fa };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "fa";
}

export function isTheme(value: string | undefined | null): value is Theme {
  return value === "light" || value === "dark";
}
