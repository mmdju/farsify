import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/use-hydrated";

/** big page title + intro paragraph used on /about, /projects, /blog, /contact */
export function Heading({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const hide = hydrated && !reduce;

  return (
    <div className={cn("px-4", className)}>
      <motion.h1
        initial={hide ? { opacity: 0, filter: "blur(10px)", y: 8 } : false}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-primary text-2xl font-bold tracking-normal md:text-4xl"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={hide ? { opacity: 0, filter: "blur(6px)" } : false}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-secondary max-w-xl pt-4 text-sm md:text-base"
      >
        {subtitle}
      </motion.p>
    </div>
  );
}
