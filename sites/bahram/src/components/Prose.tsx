import clsx from "clsx";

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        className,
        "prose prose-base dark:prose-invert max-w-none prose-p:text-secondary prose-headings:font-black prose-headings:text-primary prose-strong:text-primary prose-a:text-sky-600 dark:prose-a:text-sky-400 prose-code:rounded-md prose-code:bg-neutral-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-medium prose-code:text-primary dark:prose-code:bg-neutral-800"
      )}
    >
      {children}
    </div>
  );
}
