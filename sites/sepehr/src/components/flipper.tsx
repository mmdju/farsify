import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useHydrated } from "@/lib/use-hydrated";

/** small chip that cycles through a list of roles */
export function Flipper({ words, interval = 3200 }: { words: readonly string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [interval, reduce, words.length]);

  return (
    <div className="text-secondary relative order-first mx-4 mb-2 flex w-fit min-w-[8.75rem] justify-center overflow-hidden rounded-md px-2 py-0.5 text-sm shadow-[var(--shadow-soft)] sm:order-last sm:mx-0 sm:mb-0">
      <motion.span
        key={words[index]}
        className="inline-block whitespace-nowrap"
        initial={hydrated && !reduce ? { opacity: 0, y: 10, filter: "blur(6px)" } : false}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {words[index]}
      </motion.span>
    </div>
  );
}
