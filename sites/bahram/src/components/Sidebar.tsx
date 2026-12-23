"use client";
import { navlinks } from "@/constants/navlinks";
import { Navlink } from "@/types/navlink";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useState,
  useSyncExternalStore,
  type Dispatch,
  type SetStateAction,
} from "react";
import { twMerge } from "tailwind-merge";
import { Heading } from "./Heading";
import { socials } from "@/constants/socials";
import { Preferences } from "./Preferences";
import { AnimatePresence, motion } from "motion/react";
import { IconFileText, IconLayoutSidebarRightCollapse } from "./icons";
import { useI18n } from "@/i18n/context";

const PHONE_QUERY = "(max-width: 1023px)";
const noopSubscribe = () => () => {};

/** False during SSR and the hydration render, true afterwards. */
function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

/** Viewport check that is SSR-safe (server assumes "not a phone"). */
function useIsPhone() {
  const subscribe = useCallback((onChange: () => void) => {
    const mql = window.matchMedia(PHONE_QUERY);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false
  );
}

export const Sidebar = () => {
  const { isFa, t } = useI18n();
  const pathname = usePathname();
  const isClient = useIsClient();
  const isPhone = useIsPhone();
  const isResumeActive = (pathname.replace(/\/+$/, "") || "/") === "/resume";

  // Only the mobile drawer has open/closed state; on desktop the sidebar is
  // always in the layout. Deriving it here (instead of reading window.innerWidth
  // inside useState) keeps the server and the first client render identical, so
  // hydration succeeds and every handler keeps working on phones.
  const [drawerOpen, setDrawerOpen] = useState(false);
  const open = !isClient || !isPhone ? true : drawerOpen;

  const offscreenX = isFa ? 200 : -200;
  // Before hydration the drawer is hidden on small screens by CSS only, so the
  // mobile user never sees it open for a frame.
  const preHydration = isClient ? "" : "max-lg:hidden";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
            className={`fixed inset-0 z-[90] bg-black/40 lg:hidden ${preHydration}`}
          />
        )}
      </AnimatePresence>

      {/* initial={false}: the desktop drawer must be in place on first paint
          instead of waiting for a JS-driven animation. */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="app-sidebar"
            initial={{ x: offscreenX }}
            animate={{ x: 0 }}
            transition={{ duration: 0.2, ease: "linear" }}
            exit={{ x: offscreenX }}
            className={twMerge(
              "w-60 px-5 py-9 z-[100] bg-neutral-100 dark:bg-neutral-900 fixed start-0 lg:relative h-dvh flex flex-col justify-between",
              preHydration
            )}
          >
            <div className="flex-1 overflow-auto">
              <SidebarHeader />
              <Navigation setOpen={setDrawerOpen} />
            </div>
            <div>
              <Preferences />
              <Link
                href="/resume"
                prefetch={false}
                onClick={() => isPhone && setDrawerOpen(false)}
                aria-current={isResumeActive ? "page" : undefined}
                className={twMerge(
                  "mt-2 flex h-9 w-full items-center justify-center gap-1.5 rounded-full border px-3 text-sm font-bold leading-none shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                  isResumeActive
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                    : "border-neutral-200 bg-white text-secondary hover:text-primary dark:border-neutral-700 dark:bg-neutral-800"
                )}
              >
                <IconFileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.nav.resume}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
        aria-expanded={open}
        aria-controls="app-sidebar"
        className="fixed lg:hidden bottom-4 end-4 h-10 w-10 border border-neutral-200 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/80 rounded-full shadow-sm backdrop-blur flex items-center justify-center z-[110]"
        onClick={() => setDrawerOpen(!open)}
      >
        <IconLayoutSidebarRightCollapse className="h-4 w-4 text-secondary rtl:-scale-x-100" />
      </button>
    </>
  );
};

export const Navigation = ({
  setOpen,
}: {
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const pathname = usePathname();
  const { t, isFa } = useI18n();

  const normalize = (value: string) => value.replace(/\/+$/, "") || "/";
  const isActive = (href: string) => normalize(pathname) === normalize(href);

  const labelFor = (href: string, fallback: string) => {
    switch (href) {
      case "/":
        return t.nav.home;
      case "/about":
        return t.nav.about;
      case "/projects":
        return t.nav.projects;
      case "/blog":
        return t.nav.blog;
      case "/contact":
        return t.nav.contact;
      default:
        return fallback;
    }
  };

  return (
    <div className="flex flex-col space-y-1 my-10 relative z-[100]">
      {navlinks.map((link: Navlink) => {
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            prefetch={false}
            onClick={() => window.innerWidth <= 1023 && setOpen(false)}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={twMerge(
              "text-secondary hover:text-primary transition duration-200 flex items-center gap-2 py-2 px-2 rounded-md text-sm",
              isActive(link.href) &&
                "bg-white dark:bg-neutral-800 shadow-sm text-primary"
            )}
          >
            <Icon
              className={twMerge(
                "h-4 w-4 flex-shrink-0",
                isActive(link.href) && "text-sky-500"
              )}
            />
            <span>{labelFor(link.href, link.label)}</span>
          </Link>
        );
      })}

      <Heading
        as="p"
        className="mb-1 mt-8 px-2 text-[13px] md:text-[13px] lg:text-[13px]"
      >
        {t.nav.socials}
      </Heading>
      {socials.map((link) => {
        const Icon = link.icon;
        return (
          <Link
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            prefetch={false}
            className="text-secondary hover:text-primary transition duration-200 flex items-center gap-2 py-2 px-2 rounded-md text-sm"
          >
            <Icon className="h-4 w-4 flex-shrink-0" />
            <span>{isFa ? link.labelFa : link.label}</span>
          </Link>
        );
      })}
    </div>
  );
};

const SidebarHeader = () => {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/images/avatar.svg"
        alt={t.a11y.avatarAlt}
        height={40}
        width={40}
        className="h-10 w-10 shrink-0 rounded-full object-cover object-top"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-bold leading-6 text-primary">
          {t.meta.name}
        </span>
        <span className="whitespace-nowrap text-[13px] leading-5 text-secondary">
          {t.nav.role}
        </span>
      </div>
    </div>
  );
};
