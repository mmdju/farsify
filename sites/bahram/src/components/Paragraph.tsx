import React from "react";

import { twMerge } from "tailwind-merge";

export const Paragraph = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <p
      className={twMerge(
        "text-[15px] lg:text-base font-normal leading-relaxed text-secondary",
        className
      )}
    >
      {children}
    </p>
  );
};
