"use client";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

function toFaDigits(input: string | number) {
  return String(input).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

function groupNumber(value: number, decimals = 0) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatFa(value: number, decimals = 0) {
  return toFaDigits(
    groupNumber(value, decimals).replace(/,/g, "٬").replace(/\./g, "٫"),
  );
}

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Bell,
  Camera,
  MessagesSquare,
  Mic,
  Monitor,
  Moon,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Sun,
  UserPen,
  type LucideIcon,
} from "lucide-react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const AUTO_STEPS: BottomMenuView[] = [
  "home",
  "search",
  "notifications",
  "profile",
  "theme",
];
const AUTO_START_MS = 700;
const AUTO_VIEW_MS = 1900;
const AUTO_THEME_MS = 1100;
const AUTO_REST_MS = 1500;

export type BottomMenuView =
  | "home"
  | "search"
  | "notifications"
  | "profile"
  | "theme";

export type BottomMenuState = "default" | BottomMenuView;

export type BottomMenuTheme = "light" | "dark" | "system";

type View = BottomMenuState;

export interface BottomMenuNavItem {
  view: BottomMenuView;
  label: string;
  icon?: LucideIcon;
}

export interface BottomMenuLink {
  text: string;
  icon?: LucideIcon;
}

export interface BottomMenuThemeOption {
  key: BottomMenuTheme;
  text: string;
  icon?: LucideIcon;
}

const NAV_ICON: Record<BottomMenuView, LucideIcon> = {
  home: Plus,
  search: Search,
  notifications: Bell,
  profile: UserPen,
  theme: Sun,
};

const THEME_ICON: Record<BottomMenuTheme, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const MAIN_NAV: BottomMenuNavItem[] = [
  { icon: Plus, view: "home", label: "افزودن" },
  { icon: Search, view: "search", label: "جستجو" },
  { icon: Bell, view: "notifications", label: "اعلان‌ها" },
  { icon: UserPen, view: "profile", label: "حساب من" },
  { icon: Sun, view: "theme", label: "پوسته" },
];

const HOME_ITEMS: BottomMenuLink[] = [
  { icon: Pencil, text: "یادداشت" },
  { icon: Mic, text: "صدا" },
  { icon: Camera, text: "تصویر" },
];

const SEARCH_OPTIONS: BottomMenuLink[] = [
  { icon: SlidersHorizontal, text: "فیلتر" },
  { icon: MessagesSquare, text: "داغ‌ترین‌ها" },
];

const NOTIFICATION_TYPES = ["پیام‌ها", "هشدارهای سیستم"];

const PROFILE_LINKS = ["حساب من", "تنظیمات", "اشتراک و پرداخت"];

const THEME_OPTIONS: BottomMenuThemeOption[] = [
  { key: "light", icon: Sun, text: "روشن" },
  { key: "dark", icon: Moon, text: "تیره" },
  { key: "system", icon: Monitor, text: "سیستم" },
];

const SHARED_ITEM =
  "group w-full rounded-[12px] px-3 py-2 text-start text-[15px] text-muted-foreground transition-colors duration-100 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const PAPER_SURFACE =
  "border border-border bg-card text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-22px_rgb(0_0_0/0.3)] dark:shadow-none";

export interface BottomMenuProps {
  autoPreview?: boolean;
  accentColor?: string;
  mainNav?: BottomMenuNavItem[];
  homeItems?: BottomMenuLink[];
  searchOptions?: BottomMenuLink[];
  notificationTypes?: string[];
  profileLinks?: string[];
  themeOptions?: BottomMenuThemeOption[];
  searchPlaceholder?: string;
  searchLabel?: string;
  logoutLabel?: string;
  view?: View;
  defaultView?: View;
  onViewChange?: (view: View) => void;
  theme?: BottomMenuTheme;
  defaultTheme?: BottomMenuTheme;
  onThemeChange?: (theme: BottomMenuTheme) => void;
  surfaceColor?: string;
  textColor?: string;
  mutedColor?: string;
  radius?: number;
  ariaLabel?: string;
  toolbarLabel?: string;
  className?: string;
}

const BottomMenu = ({
  autoPreview = false,
  accentColor = "",
  mainNav = MAIN_NAV,
  homeItems = HOME_ITEMS,
  searchOptions = SEARCH_OPTIONS,
  notificationTypes = NOTIFICATION_TYPES,
  profileLinks = PROFILE_LINKS,
  themeOptions = THEME_OPTIONS,
  searchPlaceholder = "جستجو…",
  searchLabel = "جستجو",
  logoutLabel = "خروج",
  view,
  defaultView = "default",
  onViewChange,
  theme,
  defaultTheme = "light",
  onThemeChange,
  surfaceColor = "",
  textColor = "",
  mutedColor = "",
  radius = 18,
  ariaLabel = "منوی پایین",
  toolbarLabel = "منوی پایین",
  className = "",
}: BottomMenuProps) => {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [innerView, setInnerView] = useState<View>(defaultView);
  const [innerTheme, setInnerTheme] = useState<BottomMenuTheme>(defaultTheme);
  const activeView = view ?? innerView;
  const activeTheme = theme ?? innerTheme;
  const accentStyle = accentColor
    ? { backgroundColor: `color-mix(in srgb, ${accentColor} 10%, transparent)` }
    : undefined;
  const surfaceStyle = surfaceColor
    ? { backgroundColor: "var(--bm-surface)" }
    : undefined;
  const inkStyle = textColor ? { color: "var(--bm-ink)" } : undefined;
  const mutedStyle = mutedColor ? { color: "var(--bm-muted)" } : undefined;

  const changeView = (next: View) => {
    if (view === undefined) setInnerView(next);
    if (!autoPreview) onViewChange?.(next);
  };
  const changeTheme = (next: BottomMenuTheme) => {
    if (theme === undefined) setInnerTheme(next);
    if (!autoPreview) onThemeChange?.(next);
  };
  const changeViewRef = useRef(changeView);
  changeViewRef.current = changeView;
  const changeThemeRef = useRef(changeTheme);
  changeThemeRef.current = changeTheme;

  useEffect(() => {
    if (!autoPreview) return;
    let alive = true;
    const pending: number[] = [];
    const at = (ms: number, fn: () => void) => {
      pending.push(
        window.setTimeout(() => {
          if (alive) fn();
        }, ms),
      );
    };
    const tour = () => {
      let step = 0;
      const next = () => {
        if (step >= AUTO_STEPS.length) {
          changeViewRef.current("default");
          at(AUTO_REST_MS, tour);
          return;
        }
        const nextView = AUTO_STEPS[step++];
        changeViewRef.current(nextView);
        if (nextView === "theme") {
          at(AUTO_THEME_MS, () => changeThemeRef.current("dark"));
        }
        at(AUTO_VIEW_MS, next);
      };
      at(AUTO_START_MS, next);
    };
    tour();
    return () => {
      alive = false;
      pending.forEach((timer) => window.clearTimeout(timer));
      setInnerView("default");
    };
  }, [autoPreview]);

  useIsomorphicLayoutEffect(() => {
    const node = hiddenRef.current;
    if (!node) return;
    setSize({ width: node.offsetWidth, height: node.offsetHeight });
  }, [activeView, activeTheme]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        changeViewRef.current("default");
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") changeViewRef.current("default");
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const content = useMemo(() => {
    switch (activeView) {
      case "home":
        return (
          <div className="min-w-[210px] space-y-0.5 p-[6px] py-0.5">
            {homeItems.map(({ icon: Icon, text }, index) => (
              <button
                key={`${text}-${index}`}
                type="button"
                className={cn(SHARED_ITEM, "flex items-center gap-3")}
              >
                {Icon ? (
                  <Icon
                    size={20}
                    style={mutedStyle}
                    className="shrink-0 transition-colors"
                  />
                ) : null}
                <span style={mutedStyle} className="transition-all duration-75">
                  {text}
                </span>
              </button>
            ))}
          </div>
        );

      case "search":
        return (
          <div className="w-[240px] space-y-2 p-2 py-1 md:min-w-[270px]">
            <div className="relative">
              <Search
                size={17}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                aria-label={searchLabel}
                placeholder={searchPlaceholder}
                style={inkStyle}
                className="w-full rounded-[12px] border border-border bg-muted py-[6px] pe-3 ps-9 text-[14.5px] text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              />
            </div>
            <div className="flex gap-1.5">
              {searchOptions.map(({ icon: Icon, text }, index) => (
                <button
                  key={`${text}-${index}`}
                  type="button"
                  className={cn(
                    SHARED_ITEM,
                    "flex flex-1 items-center justify-center gap-1.5 bg-muted hover:bg-accent",
                  )}
                >
                  {Icon ? (
                    <Icon
                      size={14}
                      style={mutedStyle}
                      className="shrink-0 transition-colors"
                    />
                  ) : null}
                  <span style={mutedStyle} className="transition-all duration-75">
                    {text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="min-w-[210px] space-y-0.5 p-[6px] py-0.5">
            {notificationTypes.map((type, index) => (
              <button
                key={`${type}-${index}`}
                type="button"
                className={SHARED_ITEM}
              >
                <span style={mutedStyle} className="transition-all duration-75">
                  {type}
                </span>
              </button>
            ))}
          </div>
        );

      case "profile":
        return (
          <div className="w-[200px] space-y-0.5 p-[6px] py-0.5 md:min-w-[230px]">
            {profileLinks.map((link, index) => (
              <button
                key={`${link}-${index}`}
                type="button"
                className={SHARED_ITEM}
              >
                <span style={mutedStyle} className="transition-all duration-75">
                  {link}
                </span>
              </button>
            ))}
            <div className="mx-3 my-[2px] border-t border-border" />
            <button
              type="button"
              className="w-full rounded-[12px] px-3 py-2 text-start text-[15px] text-destructive transition-colors duration-100 hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {logoutLabel}
            </button>
          </div>
        );

      case "theme":
        return (
          <div className="flex w-[240px] flex-col items-center justify-between gap-1.5 py-0.5 md:min-w-[295px] md:flex-row md:p-[6px]">
            {themeOptions.map(({ key, icon, text }) => {
              const Icon = icon ?? THEME_ICON[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => changeTheme(key)}
                  aria-pressed={activeTheme === key}
                  style={
                    activeTheme === key
                      ? { ...accentStyle, ...inkStyle }
                      : undefined
                  }
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-[12px] px-3 py-2 text-[15px] transition-colors duration-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    activeTheme === key
                      ? "bg-foreground/8 text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon
                    size={18}
                    style={activeTheme === key ? inkStyle : undefined}
                    className="shrink-0 transition-colors"
                  />
                  <span>{text}</span>
                </button>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  }, [
    activeView,
    activeTheme,
    accentStyle,
    changeTheme,
    homeItems,
    searchOptions,
    notificationTypes,
    profileLinks,
    themeOptions,
    searchPlaceholder,
    searchLabel,
    logoutLabel,
    inkStyle,
    mutedStyle,
  ]);

  return (
    <div
      ref={containerRef}
      className={
        "relative flex flex-col items-center" + (className ? ` ${className}` : "")
      }
      role="group"
      aria-label={ariaLabel}
      style={
        {
          ...(surfaceColor ? { "--bm-surface": surfaceColor } : {}),
          ...(textColor ? { "--bm-ink": textColor } : {}),
          ...(mutedColor ? { "--bm-muted": mutedColor } : {}),
        } as CSSProperties
      }
    >
      <div
        ref={hiddenRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute -start-[9999px] -top-[9999px]"
      >
        <div
          style={{ ...surfaceStyle, ...inkStyle, borderRadius: radius }}
          className={cn(PAPER_SURFACE, "py-1")}
        >
          {content}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeView !== "default" && (
          <motion.div
            key="submenu"
            initial={{
              opacity: 0,
              scaleY: 0.9,
              scaleX: 0.95,
              height: 0,
              width: 0,
            }}
            animate={{
              opacity: 1,
              scaleY: 1,
              scaleX: 1,
              height: size.height,
              width: size.width,
            }}
            exit={{
              opacity: 0,
              scaleY: 0.9,
              scaleX: 0.95,
              height: 0,
              width: 0,
            }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.45, 0, 0.25, 1] }}
            style={{
              transformOrigin: "bottom center",
              borderRadius: radius,
              ...surfaceStyle,
              ...inkStyle,
            }}
            className={cn("absolute bottom-[70px] overflow-hidden", PAPER_SURFACE)}
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={activeView}
                initial={
                  reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: "blur(10px)" }
                }
                animate={
                  reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: "blur(0px)" }
                }
                exit={
                  reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, filter: "blur(12px)" }
                }
                transition={{ duration: reduce ? 0 : 0.25, ease: [0.42, 0, 0.58, 1] }}
                className="py-1"
              >
                {content}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        role="toolbar"
        aria-label={toolbarLabel}
        aria-orientation="horizontal"
        style={{ borderRadius: radius, ...surfaceStyle, ...inkStyle }}
        className={cn("z-10 mt-3 flex items-center gap-1 p-1", PAPER_SURFACE)}
      >
        {mainNav.map(({ icon, view: itemView, label }) => {
          const isOpen = activeView === itemView;
          const Icon = icon ?? NAV_ICON[itemView] ?? Plus;
          return (
            <button
              key={itemView}
              type="button"
              aria-label={label}
              aria-expanded={isOpen}
              onClick={() => changeView(isOpen ? "default" : itemView)}
              style={isOpen ? { ...accentStyle, ...inkStyle } : undefined}
              className={cn(
                "rounded-[16px] p-3 transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                isOpen ? "bg-foreground/8 text-foreground" : "text-muted-foreground",
              )}
            >
              <Icon
                style={isOpen ? inkStyle : undefined}
                className="transition-colors"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomMenu;
