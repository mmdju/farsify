import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { navLinks, profile, ui } from "@/data/site";
import { cn } from "@/lib/cn";
import { ModeToggle } from "../mode-toggle";

/* ------------------------------------------------------------------ desktop */
export function DesktopNavbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <div className="fixed inset-x-0 top-0 z-50 mx-auto hidden max-w-4xl md:block">
      <motion.nav
        animate={{
          width: scrolled ? "90%" : "100%",
          marginTop: scrolled ? 10 : 0,
          borderRadius: scrolled ? 9999 : 0,
          boxShadow: scrolled
            ? "0 1px 2px rgb(0 0 0 / 0.06), 0 10px 30px -16px rgb(0 0 0 / 0.28)"
            : "none",
        }}
        transition={{ type: "spring", stiffness: 220, damping: 28 }}
        className="mx-auto flex max-w-4xl items-center justify-between bg-white/85 px-3 py-2 backdrop-blur-sm dark:bg-neutral-900/85"
      >
        <Link to="/" aria-label={ui.a11y.home} className="relative overflow-hidden rounded-full">
          <img src={profile.avatar} alt="" className="h-10 w-10 rounded-full" />
        </Link>

        <div className="flex items-center gap-0.5">
          <ModeToggle />
          {navLinks.map((link) => {
            const active = hovered === link.href;
            return (
              <NavLink
                key={link.href}
                to={link.href}
                onMouseEnter={() => setHovered(link.href)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(link.href)}
                onBlur={() => setHovered(null)}
                className={({ isActive }) =>
                  cn(
                    "relative px-2 py-1 text-sm",
                    isActive
                      ? "font-semibold text-neutral-900 dark:text-neutral-100"
                      : "text-neutral-600 dark:text-neutral-300",
                  )
                }
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-neutral-100 dark:bg-neutral-800"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </NavLink>
            );
          })}
        </div>
      </motion.nav>
    </div>
  );
}

/* ------------------------------------------------------------------- mobile */
export function MobileNavbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* never leave the menu (or a locked body) behind after a route change */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    };
  }, [open]);

  /* if the window grows past the mobile breakpoint, never leave the page locked */
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 block h-16 w-full border-b border-neutral-100 bg-white md:hidden dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex w-full items-center justify-between px-4 py-3">
          <Link
            to="/"
            aria-label={ui.a11y.home}
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full"
          >
            <img src={profile.avatar} alt="" className="h-8 w-8 rounded-full" />
          </Link>
          <div className="flex items-center gap-1">
            <ModeToggle />
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? ui.a11y.closeMenu : ui.a11y.openMenu}
              aria-expanded={open}
              aria-controls={open ? "mobile-menu" : undefined}
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-md text-neutral-700 dark:text-neutral-200"
            >
              {open ? <IconX className="h-6 w-6" /> : <IconMenu2 className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div
          aria-hidden
          onClick={() => setOpen(false)}
          className="fixed inset-0 top-16 z-30 bg-neutral-950/25 md:hidden"
        />
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-neutral-100 bg-white px-4 py-4 md:hidden dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "rounded-md px-3 py-2 text-sm",
                      isActive
                        ? "bg-neutral-100 font-medium dark:bg-neutral-800"
                        : "text-neutral-600 dark:text-neutral-300",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
