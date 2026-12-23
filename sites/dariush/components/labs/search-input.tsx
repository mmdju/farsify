"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import styles from "./depth-search-input.module.css";

/* Depth Search Input
 * The icon morphs into a caret, typed graphemes pop in with a small particle
 * burst, and the real <input> stays underneath for native editing/a11y. */

const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
const graphemes = (value: string) => Array.from(segmenter.segment(value), (s) => s.segment);

const HIDDEN = { opacity: 0, y: 9, scaleX: 0.55, scaleY: 1.35 };
const SHOWN = { opacity: 1, y: 0, scaleX: 1, scaleY: 1 };

const PARTICLES = [
  { x: 2, y: -3, dx: 4, dy: -16, size: 1.9, delay: 0, gold: true },
  { x: -1, y: 1, dx: 10, dy: -9, size: 1.5, delay: 0.015, gold: false },
  { x: 3, y: 0, dx: 16, dy: -18, size: 1.3, delay: 0.025, gold: true },
  { x: -2, y: -2, dx: -3, dy: -12, size: 1.1, delay: 0.01, gold: false },
  { x: 1, y: 2, dx: 8, dy: -23, size: 1, delay: 0.035, gold: true },
  { x: 0, y: -1, dx: 14, dy: -5, size: 0.9, delay: 0.02, gold: false },
];

type Burst = { id: number; text: string; x: number; width: number };

function ParticleBurst({ burst, onComplete }: { burst: Burst; onComplete: () => void }) {
  const strength = 0.85 + (burst.id % 5) * 0.075;
  return (
    <motion.span
      className="pointer-events-none absolute top-0 left-0 h-7 w-8"
      initial={{ x: burst.x, opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 0.6, times: [0, 0.99, 1] }}
      onAnimationComplete={onComplete}
    >
      <motion.span
        className="absolute top-0 left-0 inline-block origin-center text-foreground"
        initial={{ opacity: 0.8, scale: 1 }}
        animate={{ opacity: 0, scale: 0.55, x: 2, y: -2 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {burst.text}
      </motion.span>
      <svg className="absolute top-0 left-0 h-7 w-8 overflow-visible">
        {PARTICLES.map((p, i) => (
          <motion.circle
            key={i}
            cx={burst.width / 2 + p.x}
            cy={14 + p.y}
            r={p.size}
            className={p.gold ? "fill-warning" : "fill-muted-foreground"}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: p.dx * strength,
              y: p.dy * strength,
              opacity: [1, 1, 0.65, 0],
              scale: [1, 0.95, 0.35],
            }}
            transition={{
              duration: 0.5,
              delay: p.delay,
              ease: "easeOut",
              opacity: { duration: 0.5, delay: p.delay, times: [0, 0.18, 0.55, 1], ease: "linear" },
            }}
          />
        ))}
      </svg>
    </motion.span>
  );
}

function AnimatedText({ text, composing = false }: { text: string; composing?: boolean }) {
  const reduceMotion = useReducedMotion();
  const [chars, setChars] = useState(() => graphemes(text).map((value, id) => ({ id, text: value, animate: false })));
  const nodes = useRef(new Map<number, HTMLElement>());
  const nextId = useRef(chars.length);
  const previousText = useRef(text);
  const previousChars = useRef(chars);
  const [bursts, setBursts] = useState<Burst[]>([]);

  useLayoutEffect(() => {
    if (previousText.current === text) return;
    const before = previousChars.current;
    const after = graphemes(text);

    let prefix = 0;
    while (prefix < before.length && prefix < after.length && before[prefix].text === after[prefix]) prefix++;

    let suffix = 0;
    while (
      suffix < before.length - prefix &&
      suffix < after.length - prefix &&
      before[before.length - 1 - suffix].text === after[after.length - 1 - suffix]
    )
      suffix++;

    const animate = !reduceMotion && !composing;
    const removed = animate
      ? before
          .slice(prefix, before.length - suffix)
          .flatMap((char) => {
            const node = nodes.current.get(char.id);
            return node && char.text.trim() ? [{ id: char.id, text: char.text, x: node.offsetLeft, width: node.offsetWidth }] : [];
          })
          .slice(-24)
      : [];

    const next = [
      ...before.slice(0, prefix),
      ...after.slice(prefix, after.length - suffix).map((value) => ({ id: nextId.current++, text: value, animate })),
      ...(suffix ? before.slice(-suffix) : []),
    ];

    previousText.current = text;
    previousChars.current = next;
    setChars(next);
    if (removed.length) setBursts((list) => [...list, ...removed].slice(-48));
  }, [text, reduceMotion, composing]);

  return (
    <span className="relative inline-block h-7 whitespace-pre" aria-hidden="true">
      {chars.map((char) => (
        <motion.span
          key={char.id}
          ref={(node) => {
            if (node) nodes.current.set(char.id, node);
            else nodes.current.delete(char.id);
          }}
          className="relative inline-block origin-center"
          initial={char.animate && !reduceMotion ? HIDDEN : false}
          animate={SHOWN}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 16,
            mass: 0.8,
            opacity: { duration: 0.15, ease: "easeOut" },
          }}
        >
          {char.text}
        </motion.span>
      ))}
      {!reduceMotion &&
        bursts.map((burst) => (
          <ParticleBurst
            key={burst.id}
            burst={burst}
            onComplete={() => setBursts((list) => list.filter((item) => item.id !== burst.id))}
          />
        ))}
    </span>
  );
}

function TextCaret({ text, position, visible }: { text: string; position: number; visible: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const wasVisible = useRef(false);
  const width = useSpring(0, { stiffness: 560, damping: 32, mass: 0.7 });

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measured = node.getBoundingClientRect().width;
    if (visible && wasVisible.current) width.set(measured);
    else width.jump(measured);
    wasVisible.current = visible;
  }, [text, position, visible, width]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(() => width.set(node.getBoundingClientRect().width));
    observer.observe(node);
    return () => observer.disconnect();
  }, [width]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="invisible absolute top-0 left-0 whitespace-pre">
        {text.slice(0, position)}
      </span>
      {visible && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute top-px left-0 h-[26px] w-[1.5px]"
          style={{ x: width }}
        >
          <motion.span
            key={`${position}:${text}`}
            className="block size-full origin-center rounded-full bg-foreground"
            initial={{ opacity: 1, scaleX: 1, scaleY: 1 }}
            animate={{ opacity: [1, 1, 0, 0, 1], scaleX: [1, 1.6, 1], scaleY: [1, 0.92, 1] }}
            transition={{
              scaleX: { duration: 0.24, ease: "easeInOut" },
              scaleY: { duration: 0.24, ease: "easeInOut" },
              opacity: {
                duration: 1.1,
                delay: 0.5,
                repeat: Infinity,
                times: [0, 0.42, 0.5, 0.92, 1],
                ease: "easeInOut",
              },
            }}
          />
        </motion.span>
      )}
    </>
  );
}

const MAGNIFIER = "M 26.5 26.5 C 24.5 28.5 21.8 30 18.5 30 C 12.1 30 7 24.9 7 18.5 C 7 12.1 12.1 7 18.5 7 C 24.9 7 30 12.1 30 18.5 C 30 21.8 28.5 24.5 26.5 26.5 L 37 37";
const CARET_PATH = "M 23 7 C 23 10 23 13 23 16 C 23 19 23 22 23 25 C 23 28 23 31 23 34 C 23 37 23 39 23 41 C 23 41 23 41 23 41 L 23 41";

function MorphIcon({
  text,
  position,
  focused,
  collapsed,
  composing,
  active,
  scrollX,
}: {
  text: string;
  position: number;
  focused: boolean;
  collapsed: boolean;
  composing: boolean;
  active: boolean;
  scrollX: any;
}) {
  const measure = useRef<HTMLSpanElement>(null);
  const x = useSpring(-20, { stiffness: 560, damping: 32, mass: 0.7 });
  const reduceMotion = useReducedMotion();
  const visible = !composing && (!active || (focused && collapsed));

  useLayoutEffect(() => {
    const width = measure.current?.getBoundingClientRect().width ?? 0;
    const target = active ? width : -20 - scrollX.get();
    if (reduceMotion) x.jump(target);
    else x.set(target);
  }, [active, position, reduceMotion, scrollX, text, x]);

  useEffect(() => {
    if (active) return;
    return scrollX.on("change", (value: number) => {
      const target = -20 - value;
      if (reduceMotion) x.jump(target);
      else x.set(target);
    });
  }, [active, reduceMotion, scrollX, x]);

  useEffect(() => {
    const node = measure.current;
    if (!node || !active) return;
    const observer = new ResizeObserver(() => {
      const width = node.getBoundingClientRect().width;
      if (reduceMotion) x.jump(width);
      else x.set(width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [active, reduceMotion, x]);

  return (
    <>
      <span ref={measure} aria-hidden="true" className={styles.measure}>
        {text.slice(0, position)}
      </span>
      <motion.svg
        aria-hidden="true"
        className={cn(styles.morph, visible && active && styles.blink, !visible && styles.hidden)}
        viewBox="0 0 48 48"
        fill="none"
        style={{ x }}
      >
        <motion.path
          d={MAGNIFIER}
          initial={{ d: MAGNIFIER }}
          animate={{ d: active ? CARET_PATH : MAGNIFIER }}
          transition={
            reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 16, mass: 0.7 }
          }
          stroke="currentColor"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </>
  );
}

type SearchFieldProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  renderCaret?: (state: {
    text: string;
    position: number;
    focused: boolean;
    collapsed: boolean;
    composing: boolean;
    scrollX: any;
  }) => React.ReactNode;
  className?: string;
  ref?: any;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange"> & {
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  };

function SearchField({
  value,
  defaultValue = "",
  onValueChange,
  renderCaret,
  className,
  ref,
  onChange,
  onScroll,
  onCompositionStart,
  onCompositionEnd,
  onBlur,
  onFocus,
  onSelect,
  ...rest
}: SearchFieldProps) {
  const [inner, setInner] = useState(defaultValue);
  const [composing, setComposing] = useState(false);
  const [selection, setSelection] = useState({ start: 0, collapsed: true, focused: false });
  const reduceMotion = useReducedMotion();
  const input = useRef<HTMLInputElement>(null);
  const scrollX = useMotionValue(0);
  const text = value ?? inner;

  const syncSelection = useCallback(() => {
    const node = input.current;
    if (!node) return;
    const next = {
      start: node.selectionStart ?? 0,
      collapsed: node.selectionStart === node.selectionEnd,
      focused: document.activeElement === node,
    };
    setSelection((prev) =>
      prev.start === next.start && prev.collapsed === next.collapsed && prev.focused === next.focused ? prev : next
    );
  }, []);

  useLayoutEffect(() => {
    syncSelection();
    const raf = requestAnimationFrame(() => scrollX.set(-(input.current?.scrollLeft ?? 0)));
    return () => cancelAnimationFrame(raf);
  }, [text, scrollX, syncSelection]);

  useEffect(() => {
    const node = input.current;
    const form = node?.form;
    if (!form || value !== undefined) return;
    let raf = 0;
    const reset = () => {
      raf = requestAnimationFrame(() => setInner(node!.value));
    };
    form.addEventListener("reset", reset);
    return () => {
      cancelAnimationFrame(raf);
      form.removeEventListener("reset", reset);
    };
  }, [value]);

  const setRef = (node: HTMLInputElement | null) => {
    input.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <div
      className={cn(
        "relative h-14 w-[360px] max-w-full border border-foreground/20 bg-card font-sans text-[24px] leading-7 font-normal text-foreground shadow-[inset_0_1px_2px_color-mix(in_oklab,var(--foreground)_7%,transparent),0_0_0_0.5px_color-mix(in_oklab,var(--foreground)_8%,transparent)] [font-kerning:none] [font-variant-ligatures:none]",
        "transition-shadow duration-200 focus-within:border-ring/60 has-[:disabled]:opacity-50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/15",
        className
      )}
    >
      <div aria-hidden="true" className={cn("pointer-events-none absolute inset-y-0 right-[14px] left-4 overflow-hidden", composing && "invisible")}>
        <motion.div className="absolute top-[var(--particle-inset-y,13px)] left-0" style={{ x: scrollX }}>
          <AnimatedText text={text} composing={composing} />
          {renderCaret ? (
            renderCaret({
              text,
              position: selection.start,
              focused: selection.focused,
              collapsed: selection.collapsed,
              composing,
              scrollX,
            })
          ) : (
            <TextCaret
              text={text}
              position={selection.start}
              visible={selection.focused && selection.collapsed && !composing && !reduceMotion}
            />
          )}
        </motion.div>
      </div>
      <input
        {...rest}
        ref={setRef}
        type="text"
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        className={cn(
          "relative z-10 size-full min-w-0 rounded-[inherit] border-0 bg-transparent px-4 py-[13px] font-[inherit] text-transparent caret-transparent outline-none selection:bg-primary/15 selection:text-transparent placeholder:text-muted-foreground/60 disabled:cursor-not-allowed",
          reduceMotion && "caret-foreground",
          composing && "text-foreground caret-foreground selection:text-foreground"
        )}
        onChange={(event) => {
          syncSelection();
          if (value === undefined) setInner(event.target.value);
          onValueChange?.(event.target.value);
          onChange?.(event);
        }}
        onScroll={(event) => {
          scrollX.set(-event.currentTarget.scrollLeft);
          onScroll?.(event);
        }}
        onCompositionStart={(event) => {
          setComposing(true);
          onCompositionStart?.(event);
        }}
        onCompositionEnd={(event) => {
          setComposing(false);
          onCompositionEnd?.(event);
        }}
        onBlur={(event) => {
          syncSelection();
          scrollX.set(-event.currentTarget.scrollLeft);
          onBlur?.(event);
        }}
        onFocus={(event) => {
          syncSelection();
          onFocus?.(event);
        }}
        onSelect={(event) => {
          syncSelection();
          onSelect?.(event);
        }}
      />
    </div>
  );
}

type DepthSearchInputProps = {
  className?: string;
  placeholder?: string;
  "aria-label"?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  ref?: any;
} & Record<string, any>;

export function DepthSearchInput({
  className,
  placeholder = "Search in files",
  "aria-label": ariaLabel = "Search files",
  value,
  defaultValue,
  onValueChange,
  onFocus,
  onBlur,
  onClick,
  ref,
  ...rest
}: DepthSearchInputProps) {
  const [state, setState] = useState({ active: false, seenValue: value ?? defaultValue ?? "" });
  const inputRef = useRef<HTMLInputElement>(null);

  const caretActive = state.active && (value !== "" || state.seenValue === "");

  const setRef = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref]
  );

  useEffect(() => {
    const form = inputRef.current?.form;
    if (!form || value !== undefined) return;
    const reset = () => setState({ active: false, seenValue: defaultValue ?? "" });
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [defaultValue, value]);

  return (
    <div className={cn(styles.field, className)} data-caret={caretActive}>
      <SearchField
        {...rest}
        ref={setRef}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => {
          setState({ active: next.length > 0, seenValue: next });
          onValueChange?.(next);
        }}
        onFocus={(event) => {
          setState({ active: true, seenValue: event.currentTarget.value });
          onFocus?.(event);
        }}
        onClick={(event) => {
          setState({ active: true, seenValue: event.currentTarget.value });
          onClick?.(event as unknown as React.MouseEvent<HTMLDivElement>);
        }}
        onBlur={(event) => {
          setState({ active: false, seenValue: event.currentTarget.value });
          onBlur?.(event);
        }}
        role="searchbox"
        aria-label={ariaLabel}
        placeholder={placeholder}
        renderCaret={(stateProps) => <MorphIcon {...stateProps} active={caretActive} />}
        className={cn(styles.input, "rounded-xl")}
      />
    </div>
  );
}

export function SearchInput() {
  return (
    <div className={styles.stage}>
      <DepthSearchInput autoComplete="off" spellCheck={false} />
    </div>
  );
}

export function SearchInputPreview() {
  return <SearchInput />;
}
