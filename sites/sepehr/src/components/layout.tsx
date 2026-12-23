import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { applyPageMeta } from "@/lib/meta";
import { useHydrated } from "@/lib/use-hydrated";
import { ui } from "@/data/site";
import { Container } from "./container";
import { DesktopNavbar, MobileNavbar } from "./navbar";
import { Footer } from "./navbar/footer";

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const hydrated = useHydrated();

  /* start every page at the top, the way a fresh navigation should */
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, [pathname]);

  /* the build writes the right head tags; this keeps them right while the
   * visitor moves around without a reload */
  useEffect(() => {
    applyPageMeta(pathname);
  }, [pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:z-[60] focus:-translate-x-1/2 focus:rounded-md focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:shadow-lg dark:focus:bg-neutral-100 dark:focus:text-neutral-900"
      >
        {ui.a11y.skipToContent}
      </a>

      <div className="relative min-h-screen bg-neutral-100 antialiased dark:bg-neutral-950">
        <div className="relative mx-auto flex min-h-screen w-full max-w-4xl flex-col bg-white pt-16 md:pt-0 dark:bg-neutral-900">
          <DesktopNavbar />
          <MobileNavbar />
          <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col focus:outline-none">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                initial={hydrated ? { opacity: 0, y: 8 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col"
              >
                <Container className="flex-1">{children}</Container>
              </motion.div>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
