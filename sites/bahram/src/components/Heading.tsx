import React from "react";

import { twMerge } from "tailwind-merge";

// Font family comes from --font-heading (Cal Sans in English, the configured
// Persian font in Persian), wired up via next/font variables in layout.tsx
// and globals.css.

export const Heading = ({
  className,
  children,
  as: Tag = "h1",
  ...props
}: {
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
} & React.HTMLAttributes<HTMLElement>) => {
  return (
    <Tag
      {...props}
      className={twMerge(
        "[font-family:var(--font-heading)]",
        "text-2xl md:text-3xl lg:text-4xl leading-[1.35] font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary",
        className
      )}
    >
      {children}
    </Tag>
  );
};
