import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/use-hydrated";

/* ---------------------------------------------------------------- background */
function Background({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  return (
    <motion.div
      aria-hidden
      initial={hydrated && !reduce ? { opacity: 0 } : false}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "absolute inset-0 -z-10 h-full w-full scale-[1.04] bg-neutral-100 dark:bg-neutral-800",
        className,
      )}
    >
      <div className="absolute -top-px -left-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700" />
      <div className="absolute -top-px -right-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700" />
      <div className="absolute -bottom-px -left-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700" />
      <div className="absolute -right-px -bottom-px h-1 w-1 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-700" />
    </motion.div>
  );
}

/* --------------------------------------------------------------------- word */
function Word({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  return (
    <motion.span
      className={cn("inline-block", className)}
      initial={hydrated && !reduce ? { opacity: 0, filter: "blur(10px)" } : false}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------ section heading */
export function SectionHeading({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const words = children.trim().split(/\s+/);

  return (
    <h2
      aria-label={children}
      className={cn(
        "relative isolate mt-4 w-fit max-w-lg text-sm font-medium text-neutral-800 md:text-base dark:text-neutral-300",
        className,
      )}
    >
      <Background />
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          delay={i * 0.06}
          className={i < words.length - 1 ? "me-[0.3em]" : undefined}
        >
          {word}
        </Word>
      ))}
    </h2>
  );
}

/* ----------------------------------------------------------------- subheading */
export function Subheading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  return (
    <motion.p
      initial={hydrated && !reduce ? { opacity: 0, filter: "blur(6px)" } : false}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className={cn("text-secondary max-w-lg text-sm md:text-base", className)}
    >
      {children}
    </motion.p>
  );
}
