import { cn } from "@/lib/cn";
import { getLogoForTechnology } from "@/utils/logo-mapper";

/**
 * one technology chip. The name appears in a small tooltip on hover or keyboard
 * focus, so revealing it never pushes the neighbouring chips around.
 */
export function StackItem({ name, className }: { name: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={name}
      tabIndex={0}
      className={cn(
        "group/tag relative flex size-7 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-xs text-neutral-500 transition-colors hover:z-20 focus:z-20 hover:border-neutral-300 hover:bg-white dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-700",
        className,
      )}
    >
      {getLogoForTechnology(name)}
      <span
        aria-hidden
        dir="ltr"
        className="pointer-events-none absolute top-full left-1/2 z-30 mt-1.5 -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-md border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-700 opacity-0 shadow-md transition duration-150 group-hover/tag:translate-y-0 group-hover/tag:opacity-100 group-focus/tag:translate-y-0 group-focus/tag:opacity-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
      >
        {name}
      </span>
    </div>
  );
}
