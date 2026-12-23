"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { cn, playSound } from "@/lib/utils";

function ValidationIcon({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-7">
      {kind === "folder" && (
        <>
          <path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v2H3Z" fill="currentColor" opacity=".65" />
          <rect x="3" y="8" width="18" height="13" rx="1.8" fill="currentColor" />
        </>
      )}
      {kind === "shield" && (
        <>
          <path d="M12 2 21 6v6c0 5-5.4 9-9 11-3.6-2-9-6-9-11V6Z" fill="currentColor" opacity=".48" />
          <path d="M12 2v21c3.6-2 9-6 9-11V6Z" fill="currentColor" />
          <path d="M12 3 4 6.6V12c0 4.5 4.9 8.2 8 10" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
      {kind === "rupee" && (
        <path
          d="M7 4h12M7 8h12M9 4c9 0 9 9 0 9H7l10 8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {kind === "pin" && (
        <path
          fillRule="evenodd"
          d="M12 2a8 8 0 0 0-8 8c0 5.5 8 13 8 13s8-7.5 8-13a8 8 0 0 0-8-8Zm0 4.5a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Z"
          fill="currentColor"
        />
      )}
      {kind === "user" && (
        <>
          <circle cx="12" cy="7.5" r="4" fill="currentColor" />
          <path d="M4 20v-2a8 6 0 0 1 16 0v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" fill="currentColor" />
        </>
      )}
      {kind === "case" && (
        <>
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="2" />
          <rect x="3" y="7" width="18" height="14" rx="2" fill="currentColor" />
          <path d="M3 12h18" stroke="var(--spectrum-peach)" strokeWidth="1.5" />
        </>
      )}
      {kind === "building" && (
        <>
          <path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16H4Z" fill="currentColor" opacity=".6" />
          <path
            d="M8 6h2v3H8Zm6 0h2v3h-2Zm-6 5h2v3H8Zm6 0h2v3h-2ZM9 17h6v5H9Z"
            fill="currentColor"
          />
        </>
      )}
    </svg>
  );
}

export const glassStackItems = [
  {
    value: "fraud",
    label: "Fraud & Compliance",
    icon: <ValidationIcon kind="case" />,
    iconClassName: "bg-spectrum-peach",
  },
  {
    value: "account",
    label: "Account Type check",
    icon: <ValidationIcon kind="folder" />,
    iconClassName: "bg-[color-mix(in_oklab,var(--info)_78%,var(--card))]",
  },
  {
    value: "policy",
    label: "Policy ID validation",
    icon: <ValidationIcon kind="shield" />,
    iconClassName: "bg-muted-foreground/50",
  },
  {
    value: "amount",
    label: "Max Amount (₹) Check",
    icon: <ValidationIcon kind="rupee" />,
    iconClassName: "bg-[color-mix(in_oklab,var(--spectrum-violet)_60%,var(--primary))]",
  },
  {
    value: "expense",
    label: "Expense Category fit",
    icon: <ValidationIcon kind="pin" />,
    iconClassName: "bg-[color-mix(in_oklab,var(--success)_60%,var(--card))]",
  },
  {
    value: "ubo",
    label: "UBO Status",
    icon: <ValidationIcon kind="user" />,
    iconClassName: "bg-[color-mix(in_oklab,var(--info)_78%,var(--card))]",
  },
  {
    value: "compliance",
    label: "Fraud & Compliance",
    icon: <ValidationIcon kind="building" />,
    iconClassName: "bg-[color-mix(in_oklab,var(--success)_60%,var(--card))]",
  },
];

type GlassStackItem = (typeof glassStackItems)[number];

function wrap(index: number, length: number) {
  return ((index % length) + length) % length;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

const SPRING = {
  type: "spring" as const,
  stiffness: 210,
  damping: 18,
  mass: 1.15,
};

const OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
const Y_TRANSFORMS = [-270, -214, -149, -79, 0, 79, 149, 214, 270];
const OPACITY_TRANSFORMS = [0, 0.28, 0.7, 0.94, 1, 0.94, 0.7, 0.28, 0];

function GlassMaterial({
  glass,
  rim,
  rimScale = 1,
}: {
  glass: string;
  rim: string;
  rimScale?: number;
}) {
  return (
    <>
      <linearGradient id={glass} x1="0" y1="0" x2="0.25" y2="1">
        <stop offset="0" className="[stop-color:var(--card)] [stop-opacity:0.9]" />
        <stop offset="0.24" className="[stop-color:var(--card)] [stop-opacity:0.36]" />
        <stop offset="0.48" className="[stop-color:var(--card)] [stop-opacity:0.16]" />
        <stop offset="1" className="[stop-color:var(--card)] [stop-opacity:0.68]" />
      </linearGradient>
      <filter id={rim} x="-10%" y="-30%" width="120%" height="170%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="erode" radius={rimScale * 1.35} result="inside" />
        <feComposite in="SourceAlpha" in2="inside" operator="out" result="edge" />
        <feFlood className="[flood-color:var(--foreground)] [flood-opacity:0.19]" />
        <feComposite in2="edge" operator="in" result="outline" />
        <feMorphology in="inside" operator="erode" radius={rimScale * 1.2} result="core" />
        <feComposite in="inside" in2="core" operator="out" result="innerEdge" />
        <feFlood className="[flood-color:var(--card)] [flood-opacity:0.8]" />
        <feComposite in2="innerEdge" operator="in" result="innerShine" />
        <feOffset in="SourceAlpha" dy={rimScale * 1.6} result="lower" />
        <feComposite in="SourceAlpha" in2="lower" operator="out" result="top" />
        <feFlood className="[flood-color:var(--card)]" />
        <feComposite in2="top" operator="in" result="shine" />
        <feMerge>
          <feMergeNode in="outline" />
          <feMergeNode in="innerShine" />
          <feMergeNode in="shine" />
        </feMerge>
      </filter>
    </>
  );
}

function StackCard({
  item,
  index,
  position,
  selected,
  depth,
  optionId,
  interactive,
  materialId,
  onSelect,
}: {
  item: GlassStackItem;
  index: number;
  position: any;
  selected: boolean;
  depth: number;
  optionId?: string;
  interactive: boolean;
  materialId: string;
  onSelect?: (index: number) => void;
}) {
  const offset = useTransform(position, (latest: number) => index - latest);
  const y = useTransform(offset, OFFSETS, Y_TRANSFORMS);
  const scale = useTransform(offset, (latest: number) => {
    const distance = Math.min(Math.abs(latest), 4);
    return 1 - (distance < 1 ? distance * distance * (2 - distance) : distance) * 0.09;
  });
  const rotateX = useTransform(offset, [-3, 0, 3], [16, 0, -16]);
  const transformPerspective = useTransform(rotateX, (latest: number) => (latest !== 0 ? 900 : 0));
  const opacity = useTransform(offset, OFFSETS, OPACITY_TRANSFORMS);
  const zIndex = useTransform(offset, (latest: number) => 1000 - Math.round(Math.abs(latest) * 100));
  const shadowOpacity = useTransform(offset, (latest: number) => Math.exp(latest * -3 * latest));

  return (
    <motion.div
      id={optionId}
      role={optionId ? "option" : undefined}
      aria-label={optionId ? (item.value === "compliance" ? "Fraud & Compliance building" : item.label) : undefined}
      aria-selected={optionId ? selected : undefined}
      aria-hidden={!optionId || undefined}
      onClick={interactive ? () => onSelect?.(index) : undefined}
      style={{
        y,
        scale,
        rotateX,
        transformPerspective,
        opacity,
        zIndex,
      }}
      className={cn(
        "absolute top-[316px] left-[150px] h-[104px] w-[438px] rounded-[30px] bg-card/20",
        depth === 0
          ? "[backdrop-filter:var(--glass-refraction)_saturate(1.35)]"
          : "backdrop-blur-[12px] backdrop-saturate-[1.35]",
        depth === 3 && "blur-[3px]",
        depth === 2 && "blur-[0.25px]",
        interactive && "cursor-pointer"
      )}
    >
      <motion.div
        style={{ opacity: shadowOpacity }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_22px_30px_-8px_color-mix(in_oklab,var(--foreground)_22%,transparent),0_6px_10px_-4px_color-mix(in_oklab,var(--foreground)_8%,transparent)] dark:shadow-[0_22px_30px_-8px_rgb(0_0_0_/_0.48),0_6px_10px_-4px_rgb(0_0_0_/_0.28)]"
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] bg-[linear-gradient(175deg,color-mix(in_oklab,var(--card)_65%,transparent)_0%,transparent_32%,color-mix(in_oklab,var(--foreground)_7%,transparent)_52%,color-mix(in_oklab,var(--card)_18%,transparent)_100%)] shadow-[inset_0_2px_3px_color-mix(in_oklab,var(--card)_90%,transparent),inset_0_-3px_5px_color-mix(in_oklab,var(--foreground)_10%,transparent)]" />
      <svg
        aria-hidden="true"
        viewBox="-12 -12 462 128"
        className="pointer-events-none absolute -inset-3 h-[128px] w-[462px] overflow-visible"
      >
        <use
          href={`#${materialId}-shape`}
          className="translate-y-[7px] fill-foreground opacity-[0.055] blur-[7px] dark:fill-black dark:opacity-[0.32]"
        />
        <use href={`#${materialId}-shape`} fill={`url(#${materialId}-glass)`} />
        {depth <= 1 && <use href={`#${materialId}-shape`} className="fill-foreground" filter={`url(#${materialId}-rim)`} />}
      </svg>
      <div className="pointer-events-none relative flex size-full items-center gap-5 px-7 text-[32px] leading-none font-normal tracking-[-0.035em] text-foreground">
        <span
          className={cn(
            "relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-primary text-primary-foreground shadow-[inset_0_1px_1px_color-mix(in_oklab,var(--card)_40%,transparent),inset_0_-1px_2px_color-mix(in_oklab,var(--foreground)_14%,transparent)]",
            item.iconClassName
          )}
        >
          <span className="absolute inset-0 bg-linear-to-br from-card/15 via-transparent to-foreground/10" />
          <span className="relative">{item.icon}</span>
        </span>
        <span className="whitespace-nowrap">{item.label}</span>
      </div>
    </motion.div>
  );
}

function GlassStackWheel({
  items,
  defaultValue,
  value,
  onValueChange,
  className,
  preview = false,
  "aria-label": ariaLabel = "Validation checks",
}: {
  items: GlassStackItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  preview?: boolean;
  "aria-label"?: string;
}) {
  const id = useId();
  const initialIndex = Math.max(0, items.findIndex((item) => item.value === (value ?? defaultValue ?? "amount")));
  const [internalValue, setInternalValue] = useState(items[initialIndex].value);
  const currentValue = value ?? internalValue;
  const position = useMotionValue(initialIndex);
  const [visibleIndex, setVisibleIndex] = useState(initialIndex);
  const indexRef = useRef(initialIndex);
  const lastSoundRef = useRef(-Infinity);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pixelsPerItem = useRef(79);
  const animationRef = useRef<any>(null);
  const wheelTimerRef = useRef<number | null>(null);
  const virtualIndexRef = useRef(initialIndex);
  const dragStartRef = useRef(initialIndex);
  const draggedRef = useRef(false);
  const reduced = useReducedMotion();
  const count = items.length;

  useMotionValueEvent(position, "change", (latest: number) => {
    const nextIndex = Math.round(latest);
    if (nextIndex !== indexRef.current) {
      const previousIndex = indexRef.current;
      indexRef.current = nextIndex;
      setVisibleIndex(nextIndex);
      const now = performance.now();
      if (!preview && now - lastSoundRef.current >= 50) {
        lastSoundRef.current = now;
        playSound("select", {
          emphasis: "subtle",
          direction: nextIndex > previousIndex ? "forward" : "back",
        });
      }
    }
  });

  const moveTo = useCallback(
    (target: number, velocity?: number) => {
      const initialVelocity = velocity ?? position.getVelocity();
      animationRef.current?.stop();
      if (reduced) {
        position.set(target);
      } else {
        animationRef.current = animate(position, target, {
          ...SPRING,
          velocity: initialVelocity,
        });
      }
    },
    [position, reduced]
  );

  const select = useCallback(
    (index: number, velocity?: number) => {
      if (wheelTimerRef.current) {
        clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = null;
      const rounded = Math.round(index);
      virtualIndexRef.current = rounded;
      const nextValue = items[wrap(rounded, count)].value;
      setInternalValue(nextValue);
      if (nextValue !== currentValue) {
        onValueChange?.(nextValue);
      }
      moveTo(rounded, velocity);
    },
    [count, items, moveTo, onValueChange, currentValue]
  );

  useEffect(() => {
    if (value === undefined) {
      return;
    }
    const nextIndex = items.findIndex((item) => item.value === value);
    if (nextIndex < 0) {
      return;
    }
    const target = nextIndex + Math.round((position.get() - nextIndex) / count) * count;
    virtualIndexRef.current = target;
    moveTo(target);
  }, [value, items, count, position, moveTo]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element || preview || count < 2) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        return;
      }
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 1 ? 24 : event.deltaMode === 2 ? 300 : 1);
      if (!wheelTimerRef.current) {
        virtualIndexRef.current = Math.round(position.get());
      }
      virtualIndexRef.current += clamp(delta, -100, 100) / 100;
      moveTo(virtualIndexRef.current);
      if (wheelTimerRef.current) {
        clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = window.setTimeout(() => select(virtualIndexRef.current), 140);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      element.removeEventListener("wheel", onWheel);
      if (wheelTimerRef.current) {
        clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = null;
    };
  }, [count, moveTo, position, preview, select]);

  useEffect(() => () => animationRef.current?.stop(), []);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) {
      return;
    }
    const measure = () => {
      pixelsPerItem.current = (element.clientWidth / 736) * 79;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const visibleIndexes = Array.from({ length: 7 }, (_, i) => visibleIndex + i - 3);
  const optionMap = new Map<number, number>();
  for (const virtualIndex of [...visibleIndexes].sort(
    (a, b) => Math.abs(a - visibleIndex) - Math.abs(b - visibleIndex)
  )) {
    const itemIndex = wrap(virtualIndex, count);
    if (!optionMap.has(itemIndex)) {
      optionMap.set(itemIndex, virtualIndex);
    }
  }
  const selectedIndex = items.findIndex((item) => item.value === currentValue);

  return (
    <>
      <motion.div
        ref={rootRef}
        style={{ "--glass-refraction": `url(#${id}-refraction)` } as React.CSSProperties}
        role={preview ? undefined : "listbox"}
        aria-label={preview ? undefined : ariaLabel}
        aria-orientation={preview ? undefined : "vertical"}
        aria-activedescendant={
          !preview && optionMap.has(selectedIndex) ? `${id}-option-${selectedIndex}` : undefined
        }
        aria-describedby={preview ? undefined : `${id}-help`}
        aria-hidden={preview || undefined}
        tabIndex={preview ? undefined : 0}
        onPointerDown={
          preview
            ? undefined
            : (event) => {
                if (event.button === 0) {
                  rootRef.current?.focus({ preventScroll: true });
                  if (wheelTimerRef.current) {
                    clearTimeout(wheelTimerRef.current);
                  }
                  wheelTimerRef.current = null;
                  dragStartRef.current = position.get();
                  draggedRef.current = false;
                }
              }
        }
        onPanStart={
          preview
            ? undefined
            : () => {
                animationRef.current?.stop();
                dragStartRef.current = position.get();
                draggedRef.current = true;
              }
        }
        onPan={preview ? undefined : (_event, info) => position.set(dragStartRef.current - info.offset.y / pixelsPerItem.current)}
        onPanEnd={
          preview
            ? undefined
            : (_event, info) => {
                const velocity = clamp(-info.velocity.y / pixelsPerItem.current, -14, 14);
                select(position.get() + clamp(velocity * 0.15, -2, 2), velocity);
              }
        }
        onClickCapture={
          preview
            ? undefined
            : (event) => {
                if (draggedRef.current) {
                  event.preventDefault();
                  event.stopPropagation();
                  draggedRef.current = false;
                }
              }
        }
        onKeyDown={
          preview
            ? undefined
            : (event) => {
                let next: number;
                const current = Math.round(virtualIndexRef.current);
                if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                  next = current + 1;
                } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                  next = current - 1;
                } else if (event.key === "PageDown") {
                  next = current + 3;
                } else if (event.key === "PageUp") {
                  next = current - 3;
                } else if (event.key === "Home") {
                  next = current - wrap(current, count);
                } else {
                  if (event.key !== "End") {
                    return;
                  }
                  next = current - wrap(current, count) + count - 1;
                }
                event.preventDefault();
                select(next);
              }
        }
        className={cn(
          "group/wheel @container relative isolate aspect-square w-full max-w-[736px] touch-none rounded-[32px] outline-none select-none",
          className
        )}
      >
        <svg aria-hidden="true" className="pointer-events-none absolute size-0">
          <defs>
            <filter
              id={`${id}-refraction`}
              x="0"
              y="0"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.008 0.035"
                numOctaves="1"
                seed="7"
                result="refraction"
              />
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="backdrop" />
              <feDisplacementMap
                in="backdrop"
                in2="refraction"
                scale="8"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            <GlassMaterial glass={`${id}-glass`} rim={`${id}-rim`} rimScale={1.35} />
            <rect id={`${id}-shape`} width="438" height="104" rx="30" />
          </defs>
        </svg>
        <div role="presentation" className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <div
            role="presentation"
            className="absolute top-0 left-0 size-[736px] origin-top-left [transform:scale(calc(100cqw/736px))]"
          >
            {visibleIndexes.map((virtualIndex) => {
              const itemIndex = wrap(virtualIndex, count);
              const activeOption = !preview && optionMap.get(itemIndex) === virtualIndex;
              return (
                <StackCard
                  item={items[itemIndex]}
                  index={virtualIndex}
                  position={position}
                  selected={items[itemIndex].value === currentValue}
                  depth={Math.abs(virtualIndex - visibleIndex)}
                  optionId={activeOption ? `${id}-option-${itemIndex}` : undefined}
                  interactive={!preview}
                  materialId={id}
                  onSelect={select}
                  key={virtualIndex}
                />
              );
            })}
          </div>
        </div>
      </motion.div>
      {!preview && (
        <>
          <span id={`${id}-help`} className="sr-only">
            Scroll, drag vertically, or use the up and down arrow keys to choose a check. Home selects the
            first check; End selects the last.
          </span>
          <span className="sr-only" aria-live="polite">
            Selected: {items[selectedIndex]?.label}
            {items[selectedIndex]?.value === "compliance" ? " building" : ""}
          </span>
        </>
      )}
    </>
  );
}

export function GlassStackPicker({
  items = glassStackItems,
  ...props
}: {
  items?: GlassStackItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  preview?: boolean;
  "aria-label"?: string;
}) {
  if (items.length) {
    return <GlassStackWheel {...props} items={items} />;
  }
  return null;
}

export function GlassStackPickerPreview() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden bg-muted px-1 pb-6"
    >
      <GlassStackWheel items={glassStackItems} preview className="w-[120%] max-w-none shrink-0" />
    </div>
  );
}
