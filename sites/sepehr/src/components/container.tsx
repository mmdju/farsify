import { cn } from "@/lib/cn";

/** the white page column: content padding plus the two hatched rails */
export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-4xl bg-white px-4 pt-10 pb-10 md:px-8 md:pt-20 dark:bg-neutral-900",
        className,
      )}
    >
      <div
        aria-hidden
        className="pattern-bar absolute top-0 left-0 h-full w-4 border-x border-x-[var(--pattern-fg)] md:w-8"
      />
      <div
        aria-hidden
        className="pattern-bar absolute top-0 right-0 h-full w-4 border-x border-x-[var(--pattern-fg)] md:w-8"
      />
      {children}
    </div>
  );
}
