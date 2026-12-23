import { motion, useReducedMotion } from "motion/react";
import { IconCheck } from "@tabler/icons-react";
import { timeline } from "@/data/site";
import { useHydrated } from "@/lib/use-hydrated";

function Step({
  title,
  description,
  index,
}: {
  title: string;
  description: string;
  index: number;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  return (
    <motion.div
      initial={hydrated && !reduce ? { opacity: 0, y: 12 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="relative mb-5"
    >
      <div className="flex items-start gap-2">
        <span
          aria-hidden
          className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
        >
          <IconCheck className="size-2.5" stroke={3} />
        </span>
        <h4 className="text-sm font-medium text-neutral-800 dark:text-neutral-200">{title}</h4>
      </div>
      <p className="pt-1 ps-6 text-sm text-neutral-500 dark:text-neutral-400">{description}</p>
    </motion.div>
  );
}

export function Timeline() {
  return (
    <div className="flex flex-col gap-6 py-6">
      {timeline.map((group) => (
        <div key={group.year}>
          <h3 className="mb-3 w-fit rounded-md bg-neutral-100 px-2 py-0.5 text-sm font-medium text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
            {group.year}
          </h3>
          {group.items.map((item, i) => (
            <Step key={item.title} title={item.title} description={item.description} index={i} />
          ))}
        </div>
      ))}
    </div>
  );
}
