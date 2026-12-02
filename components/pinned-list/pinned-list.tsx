"use client";

import * as React from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { Pin } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface PinnedListItem {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ReactNode;
}

export interface PinnedListProps {
  items: PinnedListItem[];
  className?: string;
}

const headingVariants: Variants = {
  hidden: { opacity: 0, y: -6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 400, damping: 22 },
  },
  exit: { opacity: 0, y: -4, transition: { duration: 0.15, ease: "easeIn" } },
};

const stillHeadingVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0 } },
  exit: { opacity: 0, transition: { duration: 0 } },
};

function ItemCard({
  item,
  pinned,
  reduceMotion,
  onToggle,
}: {
  item: PinnedListItem;
  pinned: boolean;
  reduceMotion: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.li
      layout={!reduceMotion}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 380, damping: 30 }
      }
      className={cn(
        "flex items-center gap-3 rounded-2xl border px-3 py-3",
        "border-border bg-accent",
        pinned && "border-foreground/20",
      )}
    >
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground">
        {item.icon}
      </div>

      <div className="min-w-0 flex-1 text-start">
        <p className="truncate text-base font-medium leading-6 text-foreground">
          {item.name}
        </p>
        <p className="truncate text-sm leading-5 text-muted-foreground">
          {item.subtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-pressed={pinned}
        aria-label={
          pinned
            ? `سنجاق ${item.name} رو بردار`
            : `${item.name} رو سنجاق کن`
        }
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full",
          "transition-colors duration-200 motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2",
          pinned
            ? "bg-foreground text-background hover:bg-foreground/85 focus-visible:outline-background"
            : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-muted-foreground",
        )}
      >
        <Pin
          size={17}
          className={cn(
            "transition-transform duration-200 motion-reduce:transition-none",
            pinned && "-rotate-45",
          )}
        />
      </button>
    </motion.li>
  );
}

export function PinnedList({ items, className }: PinnedListProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [pinnedIds, setPinnedIds] = React.useState<Set<string>>(new Set());

  const togglePin = (id: string) => {
    setPinnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const pinned = items.filter((item) => pinnedIds.has(item.id));
  const unpinned = items.filter((item) => !pinnedIds.has(item.id));

  if (items.length === 0) return null;

  const headingMotion = reduceMotion ? stillHeadingVariants : headingVariants;

  const rows: React.ReactNode[] = [
    <AnimatePresence key="pinned-heading" initial={false}>
      {pinned.length > 0 && (
        <motion.li
          key="pinned-heading"
          role="presentation"
          layout={!reduceMotion}
          variants={headingMotion}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="px-1 pt-1 text-sm font-medium text-muted-foreground"
        >
          سنجاق‌شده‌ها
        </motion.li>
      )}
    </AnimatePresence>,
  ];

  for (const item of pinned) {
    rows.push(
      <ItemCard
        key={`item:${item.id}`}
        item={item}
        pinned
        reduceMotion={reduceMotion}
        onToggle={() => togglePin(item.id)}
      />,
    );
  }

  rows.push(
    <AnimatePresence key="all-heading" initial={false}>
      {unpinned.length > 0 && (
        <motion.li
          key="all-heading"
          role="presentation"
          layout={!reduceMotion}
          variants={headingMotion}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={cn(
            "px-1 text-sm font-medium text-muted-foreground",
            pinned.length > 0 ? "pt-3" : "pt-1",
          )}
        >
          همهٔ موارد
        </motion.li>
      )}
    </AnimatePresence>,
  );

  for (const item of unpinned) {
    rows.push(
      <ItemCard
        key={`item:${item.id}`}
        item={item}
        pinned={false}
        reduceMotion={reduceMotion}
        onToggle={() => togglePin(item.id)}
      />,
    );
  }

  return (
    <LayoutGroup>
      <motion.ul
        role="list"
        layout={!reduceMotion}
        className={cn("flex w-full flex-col gap-1.5", className)}
      >
        {rows}
      </motion.ul>
    </LayoutGroup>
  );
}
