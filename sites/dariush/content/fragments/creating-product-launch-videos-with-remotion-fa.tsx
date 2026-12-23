/* The article body.
 * Every paragraph below is plain JSX; edit it freely. */
export default function Article() {
  return (
    <>
<header className="my-5 flex items-center justify-between gap-5"><h1 className="text-xl font-normal tracking-normal text-foreground">ساخت ویدیوهای معرفی محصول با Remotion</h1></header>
<div className="overflow-hidden rounded-lg border bg-muted p-2">
      <div className="relative aspect-video overflow-hidden">
        <img alt="صفحهٔ معرفی محصول Sanad با شعار: Your contracts. Your style." decoding="async" className="rounded-md object-cover" style={{ position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent" }} sizes="(max-width: 688px) calc(100vw - 72px), 656px" src="/images/sanad-preview.webp" />
      </div><div className="relative mt-3 pt-2 sm:mt-4 sm:pt-3" aria-label="تایم‌لاین ویدیوی معرفی محصول">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          <div className="relative flex h-14 items-center justify-center rounded-sm px-1 text-center text-[10px] font-normal tracking-[-0.02em] text-foreground sm:h-10 sm:text-sm bg-card">
            <span className="absolute inset-y-0 right-7 z-10 w-[3px] bg-border" /><span className="absolute -top-[9px] left-[calc(100%-30px)] z-20 size-0 -translate-x-1/2 border-x-[8px] border-t-[9px] border-x-transparent border-t-border sm:-top-[12px] sm:border-x-[10px] sm:border-t-[12px]" />مشکل
          </div><div className="relative flex h-14 items-center justify-center rounded-sm px-1 text-center text-[10px] font-normal tracking-[-0.02em] text-foreground sm:h-10 sm:text-sm bg-background">راه‌حل</div><div className="relative flex h-14 items-center justify-center rounded-sm px-1 text-center text-[10px] font-normal tracking-[-0.02em] text-foreground sm:h-10 sm:text-sm bg-background">در عمل</div><div className="relative flex h-14 items-center justify-center rounded-sm px-1 text-center text-[10px] font-normal tracking-[-0.02em] text-foreground sm:h-10 sm:text-sm bg-background">CTA</div>
        </div><div className="mt-2 grid grid-cols-21 gap-px sm:mt-3" aria-hidden="true">
          <span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" /><span className="mx-auto h-1 w-0.5 bg-gray-400/30 sm:h-1.5" />
        </div>
      </div>
    </div>
<div className="mt-8 space-y-6 text-sm leading-normal text-foreground/65">
      <section id="start-with-references" className="scroll-mt-20" aria-labelledby="start-with-references-heading">
        <div className="space-y-6">
          <p>
            قبلاً ویدیوهای محصول را این‌طور شروع می‌کردم که یک کامپوزیشن خالی باز کنم و اولین چیزی را که قشنگ به نظر می‌رسید انیمیت کنم. حسِ مفیدبودن می‌داد، اما معمولاً در نهایت ده ثانیهٔ صیقل‌خورده داشتم و هیچ داستان واقعی‌ای در کار نبود. برای این فیلم معرفی محصول، به‌جای آن با جمع‌کردن رفرنس‌ها شروع کردم: فیلم‌های محصول، سکانس‌های عنوان، ترنزیشن‌های رابط کاربری، نحوهٔ استفاده از تایپوگرافی و حتی چند پوستر ثابت.
          </p><p>
            نسخهٔ نهایی را با <a href="https://www.remotion.dev/" target="_blank" rel="noreferrer" className="inline-flex h-7 items-center gap-1.5 rounded-md bg-muted px-2 align-middle text-sm font-normal text-foreground transition-colors hover:bg-accent">
              <img alt="" loading="lazy" width={16} height={16} decoding="async" className="size-4 rounded-sm" style={{ color: "transparent" }} src="/icons/remotion.svg" />Remotion
            </a>  ساختم، چون فیلم در عمل یک سیستم کوچک رابط کاربری بود: سکانس‌های قابل‌استفادهٔ دوباره، اسکرین‌شات‌های محصول، تایپوگرافی مشترک و زمان‌بندی‌ای که انتظار داشتم مدام عوض شود. React آن تکرار را خیلی نزدیک‌تر به طراحی یک محصول کرد تا کارکردن با یک تایم‌لاین سنتی.
          </p><aside className="rounded-xl bg-muted p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">رفرنس‌ها مواد اولیه‌اند، نه دستورالعمل</p><p className="mt-2">
              هر رفرنس را برای یک دلیل مشخص نگه می‌دارم — ریتم، برش تصویر، تایپوگرافی یا ترنزیشن. وقتی مشخص کنم چه چیزی را دوست دارم، مودبرد یواشکی به قالبی که از آن کپی کنم تبدیل نمی‌شود.
            </p>
          </aside><p>
            وقتی بورد مواد کافی پیدا کرد، دنبال یک حس مشترک گشتم، نه یک سبک مشترک. رفرنس‌هایی که نگه داشتم آرام، دقیق و بااعتمادبه‌نفس بودند. این تبدیل به یک محدودیت مفید شد: فیلم Sanad باید کاری کند قراردادها شفاف و با دقت طراحی‌شده حس شوند، نه پرسروصدا و بیش‌ازحد تولیدشده.
          </p>
        </div>
      </section><div className="[--primary:var(--text-editor-blue)] [--secondary:var(--text-editor-violet)]" aria-label="مسیر سفر ویدیوی معرفی محصول">
        <div className="relative">
          <h2 className="text-xl text-foreground">تایم‌لاین معرفی محصول</h2><div className="mt-4">
            <p className="text-sm leading-normal text-foreground/65">
              فیلم را به‌عنوان یک سفر دیدم، نه یک انیمیشن پیوستهٔ واحد. برنامه‌ریزی، تولید و تحویل هرکدام خروجی روشنی داشتند و آن‌قدر با هم هم‌پوشانی داشتند که داستان در حرکت بماند، در حالی که سیستم بصری شکل می‌گرفت.
            </p>
          </div>
        </div><div className="mt-12 overflow-x-auto pb-2">
          <div className="min-w-[620px]">
            <div className="mx-2 grid grid-cols-3 text-center text-[10px] font-normal tracking-[0.08em] text-foreground uppercase font-mono"><span>برنامه‌ریزی</span><span>تولید</span><span>تحویل</span></div><div className="relative mt-5 h-4" aria-hidden="true">
              <div className="absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary" /><span className="absolute top-1/2 left-2 size-3.5 -translate-y-1/2 rounded-full bg-primary" /><span className="absolute top-1/2 left-1/3 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" /><span className="absolute top-1/2 left-2/3 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary" /><span className="absolute top-1/2 right-2 size-3.5 -translate-y-1/2 rounded-full bg-secondary" />
            </div><div className="relative mx-2 mt-2">
              <div className="pointer-events-none absolute inset-0 grid grid-cols-12 divide-x divide-border" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><ol className="relative grid grid-cols-12 grid-rows-7 gap-y-2 py-4 text-xs text-foreground">
                <li className="col-span-3 col-start-1 row-start-1 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-primary/25 px-3">جمع‌کردن رفرنس‌ها</li><li className="col-span-3 col-start-3 row-start-2 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-primary/25 px-3">پیداکردن وعدهٔ اصلی</li><li className="col-span-3 col-start-3 row-start-3 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-primary/25 px-3">نوشتن ضرب‌آهنگ‌های داستان</li><li className="col-span-4 col-start-4 row-start-4 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-secondary/20 px-3">ساخت استوری‌بورد</li><li className="col-span-4 col-start-6 row-start-5 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-primary/10 to-secondary/20 px-3">طراحی و انیمیشن</li><li className="col-span-3 col-start-8 row-start-6 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-secondary/10 to-secondary/20 px-3">اصلاح موشن و صدا</li><li className="col-span-4 col-start-9 row-start-7 flex h-10 items-center justify-end rounded-md bg-gradient-to-r from-primary/5 via-secondary/10 to-secondary/25 px-3">رندر نسخه‌های نهایی</li>
              </ol>
            </div>
          </div>
        </div>
      </div><section id="write-the-story" className="scroll-mt-20" aria-labelledby="write-the-story-heading">
        <div className="space-y-6">
          <p>
            ویدیوی معرفی محصول، تور محصول نیست که در پانزده ثانیه فشرده شده باشد. به یک فکر نیاز داشتم که در کل تدوین زنده بماند. برای Sanad، آن فکر این شد: <strong className="font-normal text-foreground">قراردادهای شما می‌توانند مثل محصولتان حس شوند</strong>. هر چیزی که به آن جمله کمک نمی‌کرد، به‌راحتی حذف می‌شد.
          </p><p>
            فیلم را پیش از کشیدن حتی یک فریم، به‌صورت چهار ضرب‌آهنگ نوشتم. برچسب‌ها را عمداً ساده گذاشتم: مشکل، راه‌حل، در عمل و CTA. اگر داستان در آن چهار خط روشن نبود، موشن قرار نبود نجاتش بدهد.
          </p><div className="overflow-x-auto rounded-2xl bg-background">
            <table className="w-full min-w-[620px] border-separate border-spacing-1 text-left text-sm">
              <thead className="text-xs text-foreground/50 uppercase">
                <tr>
                  <th className="rounded-tl-xl border bg-muted px-4 py-3 font-normal text-foreground">ضرب‌آهنگ</th><th className="border bg-muted px-4 py-3 font-normal text-foreground">سؤال</th><th className="border bg-muted px-4 py-3 font-normal text-foreground">چه چیزی نشان می‌دهم</th><th className="rounded-tr-xl border bg-muted px-4 py-3 font-normal text-foreground">باید چه حسی بدهد</th>
                </tr>
              </thead><tbody>
                <tr>
                  <td className="border bg-muted/20 px-4 py-3 font-normal text-foreground">مشکل</td><td className="border bg-muted/20 px-4 py-3">چرا باید برایم مهم باشد?</td><td className="border bg-muted/20 px-4 py-3">قراردادهای عمومی و گسسته</td><td className="border bg-muted/20 px-4 py-3">کش‌وقوس آشنا</td>
                </tr><tr>
                  <td className="border bg-muted/20 px-4 py-3 font-normal text-foreground">راه‌حل</td><td className="border bg-muted/20 px-4 py-3">چه چیزی عوض شد?</td><td className="border bg-muted/20 px-4 py-3">«قراردادهای شما. سبک شما.»</td><td className="border bg-muted/20 px-4 py-3">یک افشای کوچک</td>
                </tr><tr>
                  <td className="border bg-muted/20 px-4 py-3 font-normal text-foreground">در عمل</td><td className="border bg-muted/20 px-4 py-3">می‌توانم باورش کنم?</td><td className="border bg-muted/20 px-4 py-3">محصول واقعی در حال کار</td><td className="border bg-muted/20 px-4 py-3">ساده و ملموس</td>
                </tr><tr>
                  <td className="rounded-bl-xl bg-primary/10 px-4 py-3 font-normal text-foreground">CTA</td><td className="bg-primary/10 px-4 py-3">بعدش چه می‌شود?</td><td className="bg-primary/10 px-4 py-3">یک دعوت مستقیم</td><td className="rounded-br-xl bg-primary/10 px-4 py-3">واضح، نه فشارآور</td>
                </tr>
              </tbody>
            </table>
          </div><p>
            این جدول کوچک تبدیل به آزمون تدوین من شد. هر وقت سکانسی بیش از حد طولانی می‌شد، از خودم می‌پرسیدم به کدام سؤال پاسخ می‌دهد. اگر نمی‌توانستم آن را در یک ردیف جا بدهم، احتمالاً جایش بیرون از فیلم بود.
          </p>
        </div>
      </section><section id="build-the-storyboard" className="scroll-mt-20" aria-labelledby="build-the-storyboard-heading">
        <div className="space-y-6">
          <p>
            اولین استوری‌بورد من عمداً خام و بی‌جزئیات بود. هر فریم یک جمله، یک اسکرین‌شات و یک پیکان داشت که موشن اصلی را توصیف می‌کرد. این برای بررسی ریتم کافی بود، بی‌آنکه به جزئیات وابسته شوم. می‌خواستم بدانم چشم باید کجا بنشیند، بین سکانس‌ها چه تغییری می‌کند و آیا محصول به‌اندازهٔ کافی زود ظاهر می‌شود یا نه.
          </p><div className="rounded-xl border bg-muted p-1.5">
            <ol className="grid gap-1.5 sm:grid-cols-2">
              <li className="rounded-xl border bg-background p-4 shadow-sm">
                <span className="font-mono text-xs text-primary">01</span><h3 className="mt-2 font-normal text-foreground">جمع‌کردن مواد خام</h3><p className="mt-1 text-sm leading-normal">اسکرین‌شات‌ها، متن محصول، دارایی‌های لوگو، رنگ‌های برند و واضح‌ترین رفرنس‌ها.</p>
              </li><li className="rounded-xl border bg-background p-4 shadow-sm">
                <span className="font-mono text-xs text-primary">02</span><h3 className="mt-2 font-normal text-foreground">کشیدن ضرب‌آهنگ‌های داستان</h3><p className="mt-1 text-sm leading-normal">برای هر ایده یک فریم. هدف هر نما را پیش از توصیف موشنش می‌نویسم.</p>
              </li><li className="rounded-xl border bg-background p-4 shadow-sm">
                <span className="font-mono text-xs text-primary">03</span><h3 className="mt-2 font-normal text-foreground">ساخت انیماتیک ثابت</h3><p className="mt-1 text-sm leading-normal">فریم‌ها را روی تایم‌لاین بچینید و داستان را ببینید، پیش از آنکه سراغ صیقل‌دادن هر ترنزیشنی بروید.</p>
              </li><li className="rounded-xl border bg-background p-4 shadow-sm">
                <span className="font-mono text-xs text-primary">04</span><h3 className="mt-2 font-normal text-foreground">انتخاب یک قانون بصری</h3><p className="mt-1 text-sm leading-normal">برای این فیلم: رابط کاربری شارپ و تمیز محصول، تایپوگرافی کنترل‌شده و موشنی که همیشه مقصد دارد.</p>
              </li>
            </ol>
          </div><aside className="rounded-xl border bg-muted/50 p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">استوری‌بورد جایی است که اشتباه‌های ارزان می‌کنم</p><p className="mt-2">
              جابه‌جا کردن یک مستطیل در Figma چند ثانیه طول می‌کشد. بازسازی یک ترنزیشن تمام‌شده می‌تواند یک بعدازظهر را بگیرد. سعی می‌کنم ترتیب، تأکید و مدت‌زمان تقریبی را وقتی همه‌چیز هنوز قابل‌دورریختن است مشخص کنم.
            </p>
          </aside>
        </div>
      </section><section id="make-a-system" className="scroll-mt-20" aria-labelledby="make-a-system-heading">
        <div className="space-y-6">
          <p>
            پیش از انیمیت‌کردن، بورد را به یک سیستم طراحی کوچک تبدیل کردم. مقیاس تایپوگرافی، فاصله‌گذاری، گرادیان آبی، شعاع گوشهٔ صفحه و منحنی‌های موشن، همه در یک جا نگه داشته می‌شدند. هدف مهندسی برای مهندسی نبود. یعنی تغییر دیرهنگام رنگ یا متن می‌توانست در کل فیلم سفر کند، به‌جای اینکه تبدیل به جست‌وجوی گنج شود.
          </p><p>
            همچنین به فکرکردن برحسب ثانیه پایان دادم و شروع کردم به فکرکردن برحسب فریم. در ۳۰ فریم‌برثانیه، ورودی ۱۲ فریمی سریع حس می‌شود، ۲۴ فریم آگاهانه و حساب‌شده حس می‌شود و مکث ۶۰ فریمی به بیننده وقت خواندن می‌دهد. این اعداد قانون نیستند، اما زبان مشترکی به من دادند تا هر سکانس را تنظیم کنم.
          </p><aside className="rounded-xl border bg-muted/50 p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">چه چیزهایی قابل‌استفادهٔ دوباره شدند</p><ul className="mt-3 space-y-2">
              <li>یک قاب صفحه که هر اسکرین‌شات محصولی را بپذیرد.</li><li>یک نحوهٔ نمایش عنوان با ورودی و خروجی یکسان.</li><li>فنرهای مشترک، منحنی‌های easing، رنگ‌ها و حاشیه‌های امن.</li><li>مدت‌زمان سکانس‌ها که کنار ساختار داستان جمع شده‌اند.</li>
            </ul>
          </aside>
        </div>
      </section><section id="animate-the-cut" className="scroll-mt-20" aria-labelledby="animate-the-cut-heading">
        <div className="space-y-6">
          <p>
            در Remotion، فیلم را به‌صورت سکانس‌های هم‌پوشان چیدم، نه یک کامپوننت طولانی واحد. هر <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.88em] text-foreground">Sequence</code> یک ضرب‌آهنگ را در اختیار داشت و یک هم‌پوشانی کوچک به ترنزیشن‌ها جا می‌داد تا نفس بکشند. این باعث می‌شد تغییرات زمانی موضعی باشند: می‌توانستم نمایش محصول را کمی طولانی‌تر نگه دارم، بی‌آنکه هر کی‌فریم بعدی را به هم بزنم.
          </p><div data-slot="code-block" dir="ltr" data-variant="default" data-size="default" className="group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-lg text-sm has-[>[data-slot=code-block-content]:focus-visible]:ring-3 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring/50 data-[size=sm]:text-xs border border-input text-foreground has-[>[data-slot=code-block-content]:focus-visible]:border-ring dark:bg-input/30 geist-portfolio-type">
            <div data-slot="code-block-header" className="flex min-w-0 shrink-0 items-center gap-2 px-3 pt-3 text-muted-foreground group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:pt-2.5 group-data-[variant=destructive]/code-block:text-destructive *:has-[>[data-slot=code-block-title]]:min-w-0">
              <div data-slot="code-block-title" className="min-w-0 truncate font-sans text-sm text-foreground group-data-[size=sm]/code-block:text-xs group-data-[variant=destructive]/code-block:text-destructive [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-3.5 *:[svg]:me-1.5 font-normal">ProductLaunch.tsx</div><div data-slot="code-block-actions" className="-my-1 ms-auto -me-1.5 flex shrink-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1.5 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1.5 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:[button]:bg-background [[data-slot=code-block]>&]:*:[button]:ring-1 [[data-slot=code-block]>&]:*:[button]:ring-foreground/10">
                <button type="button" tabIndex={0} data-slot="code-block-copy-button" aria-label="کپی" className="group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" color="currentColor" className="" strokeWidth="2" stroke="currentColor">
                    <path d="M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /><path d="M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </button><span aria-live="polite" className="sr-only" />
              </div>
            </div><pre data-slot="code-block-content" data-numbered="true" dir="ltr" tabIndex={0} style={{ counterReset: "line 0" }} className="min-h-0 min-w-0 scroll-fade-x scrollbar-thin overflow-auto px-3 py-3 text-start font-mono leading-relaxed outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:py-2.5 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap"><code data-slot="code-block-code" className="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0">
                <span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"export const ProductLaunch = () => ("}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']">
                  <span data-slot="code-block-line-content" className="min-w-0">{"  <AbsoluteFill className=\"bg-[#11111a] text-white\">"}</span>
                </span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"    <Sequence from={0} durationInFrames={72}>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"      <OpeningMoment />"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"    </Sequence>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']">
                  <span data-slot="code-block-line-content" className="min-w-0">{"    <Sequence from={60} durationInFrames={150}>"}</span>
                </span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"      <ProductStory />"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"    </Sequence>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']">
                  <span data-slot="code-block-line-content" className="min-w-0">{"    <Sequence from={198} durationInFrames={72}>"}</span>
                </span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"      <CallToAction />"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"    </Sequence>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">{"  </AbsoluteFill>"}</span></span><span data-slot="code-block-line" data-variant="default" className="relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']"><span data-slot="code-block-line-content" className="min-w-0">)</span></span>
              </code></pre>
          </div><p>
            بیشتر انیمیشن از چند مقدار می‌آمد — opacity، مقیاس، موقعیت و برش. نسخهٔ اول موشن بیشتری داشت، اما باعث می‌شد محصول با تدوین رقابت کند. نسخهٔ بهتر آرام‌تر بود. تایپوگرافی فقط به‌اندازه‌ای حرکت می‌کرد که سلسله‌مراتب را مشخص کند و رابط کاربری آن‌قدر ثابت می‌ماند که فهمیده شود.
          </p><div className="rounded-xl border bg-muted/50 p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">یک بررسی موشن که بارها استفاده می‌کردم</p><p className="mt-2">
              روی هر فریمی مکث کنید. چیدمان باید همچنان به‌عنوان یک قطعهٔ گرافیک دیزاین معنا داشته باشد. بعد آن را بی‌صدا پخش کنید. داستان باید همچنان خوانا باشد. موشن می‌تواند انرژی اضافه کند، اما نباید اطلاعاتی را حمل کند که خود فریم توضیحش را فراموش کرده است.
            </p>
          </div>
        </div>
      </section><section id="finish-the-film" className="scroll-mt-20" aria-labelledby="finish-the-film-heading">
        <div className="space-y-6">
          <p>
            بخش آخر بیشتر از آنکه صیقل‌دادن باشد، دربارهٔ حذف‌کردن چیزها بود. نسخه را با سرعت کامل، بی‌صدا و در نصف اندازه دیدم. این سه نما مشکلات متفاوتی را آشکار کردند: ریتم، داستان‌گویی نامشخص و جزئیاتی که بیرون از ادیتور زنده نمی‌مانند.
          </p><p>
            با صدا مثل ساختار رفتار کردم، نه تزئین. یک ضربهٔ کوچک می‌تواند یک رونمایی را بنشاند، اما نمی‌تواند یک رونمایی ضعیف را درست کند. اول تدوین بی‌صدا را قفل کردم، بعد از صدا استفاده کردم تا لحظه‌هایی را که از قبل کار می‌کردند برجسته کند.
          </p><aside className="rounded-xl border bg-muted/50 p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">چک‌لیست نهایی من</p><ul className="mt-3 space-y-2">
              <li>آیا کسی می‌تواند بدون صدا وعده را بفهمد؟</li><li>آیا هر صفحه آن‌قدر روی صفحه می‌ماند که خوانده شود؟</li><li>آیا محصول پیش از آنکه بیننده علاقه‌اش را از دست بدهد نشان داده می‌شود؟</li><li>آیا CTA یک گام بعدی روشن می‌خواهد؟</li><li>آیا خروجی در مقصد واقعی خودش همچنان شارپ حس می‌شود؟</li>
            </ul>
          </aside><p>
            چیزی که در این گردش‌کار دوست دارم این است که فیلم تمام‌شده یک فایل مهروموم‌شده نیست. ساختار همچنان سر جایش است. متن می‌تواند عوض شود، یک صفحهٔ محصول دیگری می‌توان اضافه کرد و همان داستان را می‌توان برای یک لندینگ پیج یا یک پست عمودی دوباره تدوین کرد، بی‌آنکه از صفر شروع کنیم.
          </p>
        </div>
      </section><section id="resources" className="scroll-mt-20" aria-labelledby="resources-heading">
        <div className="space-y-6">
          <p>این‌ها رفرنس‌هایی هستند که پیش از ساخت اولین فیلم محصول در React با آن‌ها شروع می‌کردم.</p><div className="rounded-xl bg-muted p-5 text-sm leading-normal">
            <p className="font-normal text-foreground">یک ترتیب کاری مفید</p><p className="mt-2">
              با داستان و یک انیماتیک خام شروع کنید. فقط وقتی سیستم بصری درست حس شد، یک سکانس کامل در Remotion بسازید. وقتی آن سکانس کار کرد، قطعه‌های قابل‌استفادهٔ دوباره را استخراج کنید و بگذارید بقیهٔ فیلم از آن‌ها رشد کند.
            </p>
          </div><ul className="divide-y rounded-xl border">
            <li>
              <a href="https://www.remotion.dev/" target="_blank" rel="noreferrer" className="group block p-4 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
                <span className="font-normal text-foreground underline-offset-4 group-hover:underline">Remotion</span><span className="mt-1 block text-sm leading-normal">مستندات اصلی و نقطهٔ شروع ساخت ویدیو با React.</span>
              </a>
            </li><li>
              <a href="https://www.remotion.dev/docs/" target="_blank" rel="noreferrer" className="group block p-4 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
                <span className="font-normal text-foreground underline-offset-4 group-hover:underline">مستندات Remotion</span><span className="mt-1 block text-sm leading-normal">کامپوزیشن‌ها، سکانس‌ها، انیمیشن، دارایی‌ها، صدا و رندر.</span>
              </a>
            </li><li>
              <a href="https://www.remotion.dev/docs/resources" target="_blank" rel="noreferrer" className="group block p-4 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
                <span className="font-normal text-foreground underline-offset-4 group-hover:underline">منابع Remotion</span><span className="mt-1 block text-sm leading-normal">قالب‌ها، کتابخانه‌ها، بلوک‌های سازنده و مثال‌هایی که در یک جا جمع شده‌اند.</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
    </>
  );
}
