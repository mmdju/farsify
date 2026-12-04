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
  defaultPinnedIds?: string[];
  pinnedLabel?: string;
  allLabel?: string;
  showHeadings?: boolean;
  corner?: number;
  gap?: number;
  iconSize?: number;
  size?: "sm" | "md" | "lg";
  pinColor?: string;
  surfaceColor?: string;
  textColor?: string;
  onChange?: (pinnedIds: string[]) => void;
  autoPreview?: boolean;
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

const SIZES = {
  sm: { padY: 8, padX: 10, name: 14, sub: 12 },
  md: { padY: 12, padX: 12, name: 16, sub: 14 },
  lg: { padY: 16, padX: 14, name: 17, sub: 15 },
} as const;

function ItemCard({
  item,
  pinned,
  reduceMotion,
  corner,
  iconSize,
  size,
  pinColor,
  surfaceColor,
  textColor,
  onToggle,
}: {
  item: PinnedListItem;
  pinned: boolean;
  reduceMotion: boolean;
  corner: number;
  iconSize: number;
  size: "sm" | "md" | "lg";
  pinColor: string;
  surfaceColor?: string;
  textColor?: string;
  onToggle: () => void;
}) {
  const metrics = SIZES[size] ?? SIZES.md;

  return (
    <motion.li
      layout={!reduceMotion}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 380, damping: 30 }
      }
      style={{
        borderRadius: corner,
        paddingBlock: metrics.padY,
        paddingInline: metrics.padX,
        ...(surfaceColor ? { backgroundColor: surfaceColor } : {}),
        ...(textColor ? { color: textColor } : {}),
      }}
      className={cn(
        "flex items-center gap-3 border",
        "border-border bg-accent",
        pinned && "border-foreground/20",
      )}
    >
      <div
        className="flex shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground"
        style={{ width: iconSize, height: iconSize }}
      >
        {item.icon}
      </div>

      <div className="min-w-0 flex-1 text-start">
        <p
          className="truncate font-medium leading-6"
          style={{ fontSize: metrics.name, ...(textColor ? { color: textColor } : {}) }}
        >
          {item.name}
        </p>
        <p
          className="truncate leading-5 text-muted-foreground"
          style={{ fontSize: metrics.sub }}
        >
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
        style={
          pinned
            ? { backgroundColor: pinColor, color: "var(--background)" }
            : undefined
        }
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full",
          "size-9 transition-colors duration-200 motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2",
          pinned
            ? "hover:opacity-85 focus-visible:outline-foreground"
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

export function PinnedList({
  items,
  className,
  defaultPinnedIds,
  pinnedLabel = "سنجاق‌شده‌ها",
  allLabel = "همهٔ موارد",
  showHeadings = true,
  corner = 16,
  gap = 6,
  iconSize = 44,
  size = "md",
  pinColor = "var(--foreground)",
  surfaceColor,
  textColor,
  onChange,
  autoPreview = false,
}: PinnedListProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [pinnedIds, setPinnedIds] = React.useState<Set<string>>(
    () => new Set(defaultPinnedIds ?? []),
  );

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

  const changeRef = React.useRef(onChange);
  changeRef.current = onChange;
  const firstRender = React.useRef(true);
  React.useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    changeRef.current?.(items.filter((item) => pinnedIds.has(item.id)).map((item) => item.id));
  }, [items, pinnedIds]);

  const touched = React.useRef(false);
  React.useEffect(() => {
    if (!autoPreview || items.length === 0) return undefined;
    let alive = true;
    let timer = 0;
    let step = 0;
    const picks = [1, 3]
      .filter((index) => index < items.length)
      .map((index) => items[index].id);
    const seq = picks.length > 0 ? [...picks, ...picks] : items.map((item) => item.id);
    const at = (ms: number, fn: () => void) => {
      timer = window.setTimeout(() => {
        if (alive) fn();
      }, ms);
    };
    const tick = () => {
      if (touched.current) return;
      const id = seq[step % seq.length];
      step += 1;
      setPinnedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
      at(1400, tick);
    };
    at(600, tick);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [autoPreview, items]);

  if (items.length === 0) return null;

  const headingMotion = reduceMotion ? stillHeadingVariants : headingVariants;
  const rowProps = {
    reduceMotion,
    corner,
    iconSize,
    size,
    pinColor,
    surfaceColor,
    textColor,
  };

  const rows: React.ReactNode[] = [];

  if (showHeadings) {
    rows.push(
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
            {pinnedLabel}
          </motion.li>
        )}
      </AnimatePresence>,
    );
  }

  for (const item of pinned) {
    rows.push(
      <ItemCard
        key={`item:${item.id}`}
        item={item}
        pinned
        {...rowProps}
        onToggle={() => togglePin(item.id)}
      />,
    );
  }

  if (showHeadings) {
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
            {allLabel}
          </motion.li>
        )}
      </AnimatePresence>,
    );
  }

  for (const item of unpinned) {
    rows.push(
      <ItemCard
        key={`item:${item.id}`}
        item={item}
        pinned={false}
        {...rowProps}
        onToggle={() => togglePin(item.id)}
      />,
    );
  }

  return (
    <LayoutGroup>
      <motion.ul
        role="list"
        layout={!reduceMotion}
        className={cn("flex w-full flex-col", className)}
        style={{ gap }}
        onPointerDown={() => {
          touched.current = true;
        }}
        onKeyDown={() => {
          touched.current = true;
        }}
      >
        {rows}
      </motion.ul>
    </LayoutGroup>
  );
}

export default PinnedList;
