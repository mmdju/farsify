export type Lang = "en" | "fa";

export const LANG_STORAGE_KEY = "site-lang";

export const ui: Record<
  Lang,
  {
    back: string;
    labs: string;
    experimentalComponents: string;
    viewLabDetails: string;
    notes: string;
    designNotes: string;
    onThisPage: string;
    previousComponents: string;
    nextComponents: string;
    showcaseAria: string;
    switchToFa: string;
    switchToEn: string;
    switchToDark: string;
    switchToLight: string;
    loadingTheme: string;
    homeAria: string;
    footerTitle: string;
    footerCredit: string;
  }
> = {
  en: {
    back: "Back",
    labs: "labs",
    experimentalComponents: "experimental components",
    viewLabDetails: "View lab details",
    notes: "notes",
    designNotes: "Design notes",
    onThisPage: "On this page",
    previousComponents: "Show previous components",
    nextComponents: "Show more components",
    showcaseAria: "Interactive component showcase. Use the arrow keys or scroll horizontally to explore.",
    switchToFa: "Switch to Persian",
    switchToEn: "Switch to English",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
    loadingTheme: "Loading theme",
    homeAria: "Dariush Radmanesh home",
    footerTitle: "Thank you, that's it",
    footerCredit: "Template by Farsify",
  },
  fa: {
    back: "بازگشت",
    labs: "لب‌ها",
    experimentalComponents: "کامپوننت‌های تجربی",
    viewLabDetails: "مشاهده جزئیات لَب",
    notes: "یادداشت‌ها",
    designNotes: "یادداشت‌های طراحی",
    onThisPage: "در این صفحه",
    previousComponents: "کامپوننت‌های قبلی",
    nextComponents: "کامپوننت‌های بیشتر",
    showcaseAria: "نمایش تعاملی کامپوننت‌ها. با کلیدهای جهت‌دار یا اسکرول افقی کاوش کنید.",
    switchToFa: "تغییر به فارسی",
    switchToEn: "تغییر به انگلیسی",
    switchToDark: "تغییر به تم تاریک",
    switchToLight: "تغییر به تم روشن",
    loadingTheme: "در حال بارگذاری تم",
    homeAria: "خانه‌ی داریوش رادمنش",
    footerTitle: "ممنون، همین!",
    footerCredit: "قالب از فارسی‌فای",
  },
};

export function faDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
