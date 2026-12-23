import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export const Tag = ({
  children,
  className,
  ltr = false,
}: {
  children: ReactNode;
  className?: string;
  ltr?: boolean;
}) => {
  return (
    <span
      dir={ltr ? "ltr" : undefined}
      className={twMerge(
        "inline-flex items-center rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-1 text-[13px] font-medium leading-5 text-secondary",
        className
      )}
    >
      {children}
    </span>
  );
};
