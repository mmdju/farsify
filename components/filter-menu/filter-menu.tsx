"use client";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

function toFaDigits(input: string | number) {
  return String(input).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

function groupNumber(value: number, decimals = 0) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatFa(value: number, decimals = 0) {
  return toFaDigits(
    groupNumber(value, decimals).replace(/,/g, "٬").replace(/\./g, "٫"),
  );
}

import { useEffect, useRef, useState, type ComponentType } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  Bell,
  CalendarClock,
  Check,
  ListTodo,
  MapPin,
  PartyPopper,
  SlidersHorizontal,
  Video,
} from "lucide-react";

export type FilterMenuItem = {
  id: string;
  label: string;
  icon?: ComponentType<{ size?: number; className?: string }>;
};

export interface FilterMenuProps {
  items?: FilterMenuItem[];
  active?: string;
  defaultActive?: string;
  onChange?: (id: string) => void;
  accent?: string;
  size?: "sm" | "md" | "lg";
  autoPreview?: boolean;
  triggerLabel?: string;
  menuLabel?: string;
  surfaceColor?: string;
  textColor?: string;
  radius?: number;
  gap?: number;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: FilterMenuItem[] = [
  { id: "tasks", label: "کارها", icon: ListTodo },
  { id: "events", label: "رویدادها", icon: MapPin },
  { id: "reminders", label: "یادآورها", icon: Bell },
  { id: "appointments", label: "قرارها", icon: CalendarClock },
  { id: "meetings", label: "جلسه‌ها", icon: Video },
  { id: "celebrations", label: "جشن‌ها", icon: PartyPopper },
];

const SIZES = {
  sm: { circle: 64, panel: 256, icon: 26, row: 44 },
  md: { circle: 80, panel: 288, icon: 32, row: 48 },
  lg: { circle: 96, panel: 320, icon: 40, row: 52 },
} as const;

const SPRING = { type: "spring" as const, duration: 0.7, bounce: 0.3 };

const readableOn = (color: string) => {
  const match = /^#([0-9a-f]{6})$/i.exec(color.trim());
  if (!match) return "var(--background)";
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(match[1].slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55 ? "#232323" : "#ffffff";
};

export default function FilterMenu({
  items = DEFAULT_ITEMS,
  active,
  defaultActive,
  onChange,
  accent = "#fafafa",
  size = "md",
  autoPreview = false,
  triggerLabel = "انتخاب فیلتر",
  menuLabel = "انتخاب فیلتر",
  surfaceColor = "",
  textColor = "",
  radius = 20,
  gap = 2,
  ariaLabel = "فیلترها",
  disabled = false,
  className,
}: FilterMenuProps) {
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(() => defaultActive ?? items[0]?.id ?? "");
  const current = active ?? inner;
  const selected = items.find((item) => item.id === current) ?? items[0];
  const SelectedIcon = selected?.icon;
  const scale = SIZES[size];
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (autoPreview) return;
    if (open) {
      const first = listRef.current?.querySelector<HTMLButtonElement>("button");
      (first ?? listRef.current)?.focus();
    } else if (wasOpen.current) triggerRef.current?.focus();
    wasOpen.current = open;
  }, [open, autoPreview]);

  const panelHeight =
    items.length * scale.row + Math.max(items.length - 1, 0) * gap + 8;

  const pick = (id: string) => {
    if (disabled) return;
    if (active === undefined) setInner(id);
    onChange?.(id);
    setOpen(false);
  };

  useEffect(() => {
    if (!autoPreview || disabled) return undefined;
    let cursor = 0;
    let timer = 0;
    const loop = () => {
      setOpen(true);
      timer = window.setTimeout(() => {
        cursor = (cursor + 1) % Math.max(items.length, 1);
        pick(items[cursor]?.id ?? "");
        timer = window.setTimeout(loop, 900);
      }, 1400);
    };
    loop();
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPreview, items, active, disabled]);

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) setOpen(false);
      }}
      className={cn(
        "flex items-center",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <motion.div
        initial={false}
        animate={{
          width: open ? scale.panel : scale.circle,
          height: open ? panelHeight : scale.circle,
          borderRadius: open ? radius : scale.circle / 2,
        }}
        transition={reduce ? { duration: 0 } : SPRING}
        className="relative z-10 shrink-0 overflow-hidden border border-border bg-card text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_30px_-22px_rgb(0_0_0/0.3)] dark:shadow-none"
        style={{
          backgroundColor: surfaceColor || undefined,
          color: textColor || undefined,
        }}
      >
        {open ? (
          <ul
            ref={listRef}
            tabIndex={-1}
            aria-label={menuLabel}
            className="flex flex-col p-1 outline-none"
            style={{ gap: `${gap}px` }}
          >
            {items.map((item, index) => {
              const Icon = item.icon;
              const isSelected = item.id === current;
              return (
                <motion.li
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, delay: reduce ? 0 : index * 0.03 }}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    disabled={disabled}
                    onClick={() => pick(item.id)}
                    style={{ height: scale.row, color: textColor || undefined }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3 text-start text-[14px] font-medium text-foreground transition-colors duration-100 hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
                  >
                    <span className="flex items-center gap-2.5">
                      {Icon && <Icon size={scale.icon} className="shrink-0" />}
                      <span className="leading-[1.4]">{item.label}</span>
                    </span>
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-border",
                        isSelected && "border-transparent",
                      )}
                      style={
                        isSelected
                          ? { backgroundColor: accent, color: readableOn(accent) }
                          : undefined
                      }
                    >
                      {isSelected && <Check size={14} strokeWidth={3} />}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        ) : (
          <button
            ref={triggerRef}
            type="button"
            aria-label={triggerLabel}
            disabled={disabled}
            onClick={() => {
              if (!disabled) setOpen(true);
            }}
            style={{ color: textColor || undefined }}
            className="flex size-full items-center justify-center text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground"
          >
            <SlidersHorizontal size={scale.icon} />
          </button>
        )}
      </motion.div>

      <div
        aria-hidden="true"
        style={{
          width: scale.circle,
          height: scale.circle,
          backgroundColor: surfaceColor || undefined,
          color: textColor || undefined,
        }}
        className="-ms-3 flex shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04)]"
      >
        {SelectedIcon && <SelectedIcon size={scale.icon} />}
      </div>
    </div>
  );
}
