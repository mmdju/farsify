export type TimelineItem = {
  company: string;
  title: string;
  date: string;
  description: string;
  responsibilities: string[];
  fa: {
    company: string;
    title: string;
    date: string;
    description: string;
    responsibilities: string[];
  };
};

export const timeline: TimelineItem[] = [
  {
    company: "Aftab Cloud",
    title: "Senior Software Engineer",
    date: "2022 — Present",
    description: "Building and maintaining finance dashboards and internal tools",
    responsibilities: [
      "Built the reporting dashboard used by the finance team every day",
      "Moved the billing service to a queue-based architecture",
      "Set up end-to-end tests for the main checkout flow",
      "Mentored two junior developers during their first year",
    ],
    fa: {
      company: "راهکار ابری آفتاب",
      title: "مهندس نرم‌افزار ارشد",
      date: "۱۴۰۱ — اکنون",
      description: "ساخت و نگه‌داری داشبوردهای مالی و ابزارهای داخلی",
      responsibilities: [
        "ساخت داشبورد گزارش‌گیری که هر روز توسط تیم مالی استفاده می‌شود",
        "انتقال سرویس صورت‌حساب به معماری مبتنی بر صف",
        "نوشتن تست‌های سرتاسری برای مسیر اصلی پرداخت",
        "راهنمایی دو توسعه‌دهنده‌ی تازه‌کار در سال اول کاری",
      ],
    },
  },
  {
    company: "Bahar Product Studio",
    title: "Full-stack Developer",
    date: "2020 — 2022",
    description: "Building web products for small businesses and startups",
    responsibilities: [
      "Developed customer panels with React and Node.js",
      "Designed the database schema for three new products",
      "Reduced the average page load time by about 40 percent",
      "Worked directly with clients to turn feedback into features",
    ],
    fa: {
      company: "استودیو محصول بهار",
      title: "توسعه‌دهنده‌ی فول‌استک",
      date: "۱۳۹۹ — ۱۴۰۱",
      description: "ساخت محصول‌های وب برای کسب‌وکارهای کوچک و استارتاپ‌ها",
      responsibilities: [
        "توسعه‌ی پنل مشتریان با React و Node.js",
        "طراحی ساختار پایگاه داده برای سه محصول جدید",
        "کاهش حدود ۴۰ درصدی میانگین زمان بارگذاری صفحه‌ها",
        "کار مستقیم با مشتری‌ها برای تبدیل بازخورد به قابلیت‌های جدید",
      ],
    },
  },
  {
    company: "Nila Software",
    title: "Front-end Developer",
    date: "2018 — 2020",
    description: "Working on a large internal management system",
    responsibilities: [
      "Rebuilt legacy screens with React and TypeScript",
      "Created a shared component library for four internal apps",
      "Improved keyboard navigation across the main forms",
      "Documented the front-end release process",
    ],
    fa: {
      company: "نرم‌افزار نیلا",
      title: "توسعه‌دهنده‌ی فرانت‌اند",
      date: "۱۳۹۷ — ۱۳۹۹",
      description: "کار روی یک سامانه‌ی مدیریتی بزرگ داخلی",
      responsibilities: [
        "بازنویسی صفحه‌های قدیمی با React و TypeScript",
        "ساخت کتابخانه‌ی کامپوننت مشترک برای چهار اپلیکیشن داخلی",
        "بهبود پیمایش با کیبورد در فرم‌های اصلی",
        "مستندسازی فرایند انتشار نسخه‌های فرانت‌اند",
      ],
    },
  },
  {
    company: "Hamandishan Data",
    title: "Web Development Intern",
    date: "2017 — 2018",
    description: "First experience with real production code",
    responsibilities: [
      "Fixed small bugs in the customer portal",
      "Wrote API tests for the reporting endpoints",
      "Helped migrate old pages to a responsive layout",
    ],
    fa: {
      company: "هم‌اندیشان داده",
      title: "کارآموز توسعه‌ی وب",
      date: "۱۳۹۶ — ۱۳۹۷",
      description: "اولین تجربه‌ی کار با کد واقعی و محیط تولید",
      responsibilities: [
        "رفع باگ‌های کوچک در پورتال مشتریان",
        "نوشتن تست API برای مسیرهای گزارش‌گیری",
        "کمک به انتقال صفحه‌های قدیمی به چیدمان واکنش‌گرا",
      ],
    },
  },
];

export const education: TimelineItem[] = [
  {
    company: "Sepehr Technical University",
    title: "B.Eng. in Computer Engineering",
    date: "2013 — 2017",
    description: "Focus on software engineering and web systems",
    responsibilities: [
      "Final project: a scheduling tool for university labs",
    ],
    fa: {
      company: "دانشگاه فنی سپهر",
      title: "کارشناسی مهندسی کامپیوتر",
      date: "۱۳۹۲ — ۱۳۹۶",
      description: "تمرکز روی مهندسی نرم‌افزار و سیستم‌های تحت وب",
      responsibilities: [
        "پروژه‌ی پایانی: ابزار زمان‌بندی آزمایشگاه‌های دانشگاه",
      ],
    },
  },
  {
    company: "Pooya Coding Academy",
    title: "Front-end Specialization",
    date: "2017",
    description: "Project-based course on JavaScript and React",
    responsibilities: [],
    fa: {
      company: "آکادمی کدنویسی پویا",
      title: "دوره‌ی تخصصی فرانت‌اند",
      date: "۱۳۹۶",
      description: "دوره‌ی پروژه‌محور JavaScript و React",
      responsibilities: [],
    },
  },
];
