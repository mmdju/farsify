import { motion, useReducedMotion } from "motion/react";
import {
  IconCloud,
  IconHome,
  IconMessageCircle,
  IconPalette,
  IconShoppingBag,
} from "@tabler/icons-react";
import { experiences, ui } from "@/data/site";
import { useHydrated } from "@/lib/use-hydrated";
import { Scales } from "./scales";

const ICONS = {
  cloud: IconCloud,
  chat: IconMessageCircle,
  store: IconShoppingBag,
  home: IconHome,
  palette: IconPalette,
} as const;

export function Experiences() {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  return (
    <div className="flex flex-col gap-8 py-10">
      {experiences.map((job, i) => {
        const Icon = ICONS[job.icon];
        return (
          <motion.div
            key={job.company}
            initial={
              hydrated && !reduce ? { opacity: 0, y: 18, filter: "blur(6px)" } : false
            }
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div className="max-w-[92%] md:max-w-[80%]">
                <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  {job.company}
                </h3>
                <div className="flex flex-col gap-1 py-2 sm:flex-row sm:items-center sm:gap-3">
                  <p className="text-sm text-neutral-800 dark:text-neutral-200">{job.role}</p>
                  <span aria-hidden className="hidden text-neutral-300 sm:inline dark:text-neutral-700">
                    ·
                  </span>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {ui.experience.dateRange(job.from, job.to)}
                  </p>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">{job.description}</p>
                <Scales stack={job.stack} className="mt-4 max-w-none flex-nowrap" />
              </div>
              <span
                aria-hidden
                className="hidden size-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 md:flex dark:border-neutral-700 dark:text-neutral-400"
              >
                <Icon className="size-5" stroke={1.6} />
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
