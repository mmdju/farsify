export const products = [
  {
    title: "Rahyab",
    description:
      "A personal finance app for recording expenses, grouping transactions and following monthly spending.",
    fa: {
      title: "رهیار",
      description:
        "اپلیکیشن مدیریت مالی شخصی برای ثبت هزینه‌ها، دسته‌بندی تراکنش‌ها و دیدن روند ماهانه‌ی خرج‌کرد.",
      content: (
        <div>
          <p>
            رهیار یک اپلیکیشن مدیریت مالی شخصی است که برای استفاده‌ی روزمره
            ساخته شده. کاربر تراکنش‌ها را دستی یا از طریق فایل بانکی ثبت می‌کند،
            دسته‌بندی می‌گذارد و در داشبورد می‌بیند هر ماه چقدر خرج کرده است.
          </p>
          <p>
            تمرکز اصلی روی سادگی بود: ثبت هر هزینه باید کمتر از ده ثانیه طول
            بکشد و گزارش‌ها بدون تنظیمات پیچیده قابل فهم باشند. سمت سرور از
            PostgreSQL برای ذخیره‌ی تراکنش‌ها و از Redis برای کش گزارش‌های ماهانه
            استفاده شده است.
          </p>
        </div>
      ),
    },
    thumbnail: "/images/projects/rahyar-1.svg",
    images: [
      "/images/projects/rahyar-1.svg",
      "/images/projects/rahyar-2.svg",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    slug: "rahyar",
    content: (
      <div>
        <p>
          Rahyab is a personal finance app built for everyday use. People add
          transactions manually or import a bank export, assign categories and
          see how much they spent each month on a simple dashboard.
        </p>
        <p>
          The main goal was speed: adding an expense should take less than ten
          seconds, and reports should make sense without any setup. The server
          side stores transactions in PostgreSQL and caches monthly reports in
          Redis.
        </p>
      </div>
    ),
  },
  {
    title: "Notban",
    description:
      "A team documentation tool for writing and editing markdown, searching pages and sharing work between teammates.",
    fa: {
      title: "نت‌بان",
      description:
        "ابزار مستندات تیمی برای نوشتن و ویرایش markdown، جست‌وجو در صفحه‌ها و تقسیم کار بین اعضای تیم.",
      content: (
        <div>
          <p>
            نت‌بان یک ابزار مستندات تیمی است که برای تیم‌های کوچک و متوسط ساخته
            شده. هر تیم می‌تواند صفحه‌ها را در پوشه‌های ساده سازمان بدهد، با
            چند نفر هم‌زمان ویرایش کند و تاریخچه‌ی تغییرات هر صفحه را ببیند.
          </p>
          <p>
            ویرایشگر روی markdown تمرکز دارد تا نوشتن سریع بماند و متن‌ها قابل
            انتقال باشند. جست‌وجوی تمام‌متن با PostgreSQL و جست‌وجوی سریع در
            عنوان‌ها پیاده شده و کنترل دسترسی هر پوشه جداگانه تنظیم می‌شود.
          </p>
        </div>
      ),
    },
    thumbnail: "/images/projects/notban-1.svg",
    images: [
      "/images/projects/notban-1.svg",
      "/images/projects/notban-2.svg",
    ],
    stack: ["React", "Node.js", "PostgreSQL"],
    slug: "notban",
    content: (
      <div>
        <p>
          Notban is a team documentation tool made for small and medium teams.
          A team can organize pages in simple folders, edit together with
          several people and review the change history of every page.
        </p>
        <p>
          The editor focuses on markdown so writing stays fast and content can
          be moved easily. Full-text search runs on PostgreSQL, title search is
          kept fast, and access control is configured per folder.
        </p>
      </div>
    ),
  },
  {
    title: "Kouleh",
    description:
      "A project dashboard for freelancers: proposals, contracts, tasks and invoices in one place.",
    fa: {
      title: "کوله",
      description:
        "داشبورد مدیریت پروژه برای فریلنسرها؛ از پیشنهاد قیمت و قرارداد تا تسک‌ها و صورت‌حساب در یک جا.",
      content: (
        <div>
          <p>
            کوله برای فریلنسرهایی ساخته شده که هم‌زمان چند پروژه دارند و
            مدیریت قراردادها، تسک‌ها و صورت‌حساب‌ها برایشان وقت‌گیر می‌شود. در
            این داشبورد هر پروژه یک صفحه‌ی جدا دارد و وضعیت آن از مرحله‌ی
            پیشنهاد تا تسویه مشخص است.
          </p>
          <p>
            امکان ساخت پیش‌فاکتور، ثبت ساعت‌های کار و صدور صورت‌حساب فارسی از
            بخش‌های اصلی آن است. خروجی گزارش‌ها به صورت CSV و PDF گرفته می‌شود
            تا برای مالیات و حسابداری هم قابل استفاده باشد.
          </p>
        </div>
      ),
    },
    thumbnail: "/images/projects/kouleh-1.svg",
    images: [
      "/images/projects/kouleh-1.svg",
      "/images/projects/kouleh-2.svg",
    ],
    stack: ["Next.js", "Prisma", "SQLite"],
    slug: "kouleh",
    content: (
      <div>
        <p>
          Kouleh is built for freelancers who run several projects at once and
          lose time managing contracts, tasks and invoices. Every project gets
          its own page, with a clear status from proposal to final payment.
        </p>
        <p>
          Creating quotes, logging hours and issuing Persian invoices are the
          core parts. Reports can be exported as CSV and PDF so they are useful
          for bookkeeping and tax records as well.
        </p>
      </div>
    ),
  },
  {
    title: "Azmoonsaz",
    description:
      "An online quiz builder for teachers and workshops with a question bank, automatic grading and result reports.",
    fa: {
      title: "آزمون‌ساز",
      description:
        "سامانه‌ی ساخت آزمون آنلاین برای معلم‌ها و کارگاه‌ها با بانک سؤال، نمره‌دهی خودکار و گزارش نتیجه.",
      content: (
        <div>
          <p>
            آزمون‌ساز به معلم‌ها و برگزارکننده‌های کارگاه کمک می‌کند در چند دقیقه
            آزمون آنلاین بسازند. سؤال‌ها در یک بانک ذخیره می‌شوند و می‌شود
            سؤال‌های چهارگزینه‌ای، کوتاه‌پاسخ و تشریحی را با هم ترکیب کرد.
          </p>
          <p>
            تصحیح سؤال‌های بسته به صورت خودکار انجام می‌شود و نتیجه‌ی هر شرکت
            کننده با نمودار و پاسخ‌های درست در اختیار برگزارکننده قرار می‌گیرد.
            لینک آزمون بدون نیاز به حساب کاربری برای شرکت‌کننده باز می‌شود و
            روی موبایل هم کامل کار می‌کند.
          </p>
        </div>
      ),
    },
    thumbnail: "/images/projects/azmoonsaz-1.svg",
    images: [
      "/images/projects/azmoonsaz-1.svg",
      "/images/projects/azmoonsaz-2.svg",
    ],
    stack: ["Next.js", "Tailwind CSS", "Drizzle"],
    slug: "azmoonsaz",
    content: (
      <div>
        <p>
          Azmoonsaz helps teachers and workshop hosts create an online quiz in
          a few minutes. Questions live in a shared bank and can mix
          multiple-choice, short-answer and essay types.
        </p>
        <p>
          Closed questions are graded automatically, and the host gets a result
          report with charts and correct answers for every participant. The
          quiz link opens without an account and works fully on mobile.
        </p>
      </div>
    ),
  },
];
