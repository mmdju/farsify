"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import "./context-meter.css";

export type MeterStyle = "Field" | "Bar";
export type ContextMeterColour = "Colour" | "Mono";
export type ContextMeterKindId = "sys" | "tools" | "files" | "chat" | "mem";

export type ContextMeterState = {
  compact: boolean;
  used: number;
  window: number;
  values: Record<ContextMeterKindId, number>;
};

export type ContextMeterProps = {
  style?: MeterStyle;
  colour?: ContextMeterColour;
  values?: Partial<Record<ContextMeterKindId, number>>;
  window?: number;
  compactChat?: number;
  defaultCompact?: boolean;
  height?: number;
  radius?: number;
  title?: string;
  compactLabel?: string;
  restoreLabel?: string;
  unitLabel?: string;
  ofLabel?: string;
  kindLabels?: Partial<Record<ContextMeterKindId, string>>;
  ariaLabel?: string;
  onChange?: (state: ContextMeterState) => void;
  autoPreview?: boolean;
  className?: string;
};

const KINDS: ContextMeterKindId[] = ["sys", "tools", "files", "chat", "mem"];
const DEFAULT_VALUES: Record<ContextMeterKindId, number> = {
  sys: 4.2,
  tools: 12.8,
  files: 46.1,
  chat: 108.6,
  mem: 3.9,
};
const DEFAULT_LABELS: Record<ContextMeterKindId, string> = {
  sys: "سیستم",
  tools: "ابزارها",
  files: "فایل‌ها",
  chat: "گفتگو",
  mem: "حافظه",
};
const DEFAULT_WINDOW = 200;
const DEFAULT_COMPACT_CHAT = 30.4;
const DEFAULT_HEIGHT = 300;
const DEFAULT_RADIUS = 20;
const COLS = 20;
const ROWS = 10;
const DOTS = COLS * ROWS;
const DOT_W = 11;
const DOT_H = 11;
const GAP = 3;
const RIPPLE = 220;
const OUTER = 6;
const INNER = 2;
const AUTO_START_MS = 900;
const AUTO_TOGGLE_MS = 1900;
const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

function toFaDigits(input: string | number) {
  return String(input).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

const fmtNum = (k: number) => toFaDigits(k.toFixed(1)).replace(".", "٫");

function Roll({
  text,
  up,
  reduce,
}: {
  text: string;
  up: boolean;
  reduce: boolean;
}) {
  if (reduce) {
    return (
      <span className="ctx-roll" dir="ltr" aria-hidden="true">
        <span className="ctx-sym">{text}</span>
      </span>
    );
  }
  const chars = text.split("");
  return (
    <span className="ctx-roll" dir="ltr" aria-hidden="true">
      {chars.map((c, i) => {
        const place = chars.length - 1 - i;
        if (!/[0-9۰-۹]/.test(c)) {
          return (
            <span key={`s${place}`} className="ctx-sym">
              {c}
            </span>
          );
        }
        return (
          <span key={`p${place}`} className="ctx-wheel">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={c}
                className="ctx-digit"
                initial={{
                  y: up ? "0.18em" : "-0.18em",
                  opacity: 0,
                  filter: "blur(2px)",
                }}
                animate={{ y: "0em", opacity: 1, filter: "blur(0px)" }}
                exit={{
                  opacity: 0,
                  filter: "blur(2px)",
                  transition: { duration: 0.16 },
                }}
                transition={{
                  duration: 0.5,
                  ease: [0.34, 1.45, 0.64, 1],
                  delay: i * 0.07,
                }}
              >
                {c}
              </motion.span>
            </AnimatePresence>
          </span>
        );
      })}
    </span>
  );
}

const corners = (first: boolean, last: boolean) => ({
  borderTopRightRadius: first ? OUTER : INNER,
  borderBottomRightRadius: first ? OUTER : INNER,
  borderTopLeftRadius: last ? OUTER : INNER,
  borderBottomLeftRadius: last ? OUTER : INNER,
});

const clamp = (value: number, fallback: number, min: number, max = Infinity) => {
  const v = Number.isFinite(value) ? value : fallback;
  return Math.min(max, Math.max(min, v));
};

export function ContextMeter({
  style = "Bar",
  colour = "Colour",
  values,
  window: windowProp = DEFAULT_WINDOW,
  compactChat = DEFAULT_COMPACT_CHAT,
  defaultCompact = false,
  height = DEFAULT_HEIGHT,
  radius = DEFAULT_RADIUS,
  title = "کنترل کانتکست",
  compactLabel = "فشرده کن",
  restoreLabel = "برگردان",
  unitLabel = "هزار",
  ofLabel = "از",
  kindLabels,
  ariaLabel = "کنترل کانتکست",
  onChange,
  autoPreview = false,
  className,
}: ContextMeterProps = {}) {
  const reduceMotion = useReducedMotion();
  const reduce = reduceMotion === true;
  const [compact, setCompact] = useState(defaultCompact);
  const [moved, setMoved] = useState(false);
  const [hot, setHot] = useState<ContextMeterKindId | null>(null);

  useEffect(() => {
    if (!autoPreview) return;
    let alive = true;
    const pending: number[] = [];
    const at = (ms: number, fn: () => void) => {
      pending.push(
        window.setTimeout(() => {
          if (alive) fn();
        }, ms),
      );
    };
    let next = defaultCompact;
    const step = () => {
      next = !next;
      setMoved(true);
      setCompact(next);
      at(AUTO_TOGGLE_MS, step);
    };
    at(AUTO_START_MS, step);
    return () => {
      alive = false;
      pending.forEach((timer) => window.clearTimeout(timer));
      setMoved(false);
      setCompact(defaultCompact);
    };
  }, [autoPreview, defaultCompact]);

  const windowK = clamp(windowProp, DEFAULT_WINDOW, 1);
  const heightPx = clamp(height, DEFAULT_HEIGHT, 240);
  const radiusPx = clamp(radius, DEFAULT_RADIUS, 0);

  const base = {} as Record<ContextMeterKindId, number>;
  KINDS.forEach((id) => {
    const raw = values?.[id];
    base[id] =
      raw === undefined
        ? DEFAULT_VALUES[id]
        : Number.isFinite(raw)
          ? Math.max(0, raw)
          : 0;
  });
  const compactChatK = clamp(compactChat, DEFAULT_COMPACT_CHAT, 0, base.chat);
  const compactSizes: Record<ContextMeterKindId, number> = {
    ...base,
    chat: compactChatK,
  };

  const order = [...KINDS].sort((a, b) => base[b] - base[a]);
  const labelFor = (id: ContextMeterKindId) =>
    kindLabels?.[id] ?? DEFAULT_LABELS[id];

  const ownersFor = (sizes: Record<ContextMeterKindId, number>) => {
    const out: (ContextMeterKindId | null)[] = [];
    order.forEach((id) => {
      const count = Math.max(
        0,
        Math.round((sizes[id] / windowK) * DOTS),
      );
      for (let j = 0; j < count && out.length < DOTS; j++) out.push(id);
    });
    while (out.length < DOTS) out.push(null);
    return out;
  };
  const owners = [ownersFor(base), ownersFor(compactSizes)];
  const changedIndices: number[] = [];
  owners[0].forEach((o, i) => {
    if (o !== owners[1][i]) changedIndices.push(i);
  });
  const first = changedIndices.length ? changedIndices[0] : 0;
  const last = changedIndices.length
    ? changedIndices[changedIndices.length - 1]
    : 0;
  const delay = owners[0].map((o, i) =>
    o !== owners[1][i]
      ? 1 + Math.round(((i - first) / (last - first || 1)) * RIPPLE)
      : 0,
  );

  const sizes = compact ? compactSizes : base;
  const used = KINDS.reduce((sum, id) => sum + sizes[id], 0);
  const owner = owners[compact ? 1 : 0];
  const was = owners[compact ? 0 : 1];
  const target = hot ? sizes[hot] : used;
  const lastTarget = useRef(target);
  const up = useRef(true);
  if (target !== lastTarget.current) {
    up.current = target > lastTarget.current;
    lastTarget.current = target;
  }

  const toggle = () => {
    const nextCompact = !compact;
    const nextSizes = nextCompact ? compactSizes : base;
    const nextUsed = KINDS.reduce((sum, id) => sum + nextSizes[id], 0);
    setMoved(true);
    setCompact(nextCompact);
    onChange?.({
      compact: nextCompact,
      used: nextUsed,
      window: windowK,
      values: { ...nextSizes },
    });
  };

  const room = Math.max(0, windowK - used);
  const visibleOrder = order.filter((id) => sizes[id] > 0);
  const fmt = (k: number) => `${fmtNum(k)} ${unitLabel}`.trim();
  const rootStyle = {
    "--ctx-height": `${heightPx}px`,
    "--ctx-r": `${radiusPx}px`,
  } as CSSProperties;

  return (
    <div
      className={className ? `ctx ${className}` : "ctx"}
      dir="rtl"
      role="group"
      aria-label={ariaLabel}
      data-mono={colour === "Mono" || undefined}
      style={rootStyle}
      onPointerLeave={() => setHot(null)}
    >
      <div className="ctx-head">
        <span className="ctx-title">{title}</span>
        <button
          type="button"
          className="ctx-act"
          data-quiet={compact || undefined}
          onClick={toggle}
        >
          {compact ? restoreLabel : compactLabel}
        </button>
      </div>
      <div className="ctx-figure" aria-live="polite">
        <span className="ctx-num">
          <span className="ctx-sr">{fmt(target)}</span>
          <Roll text={fmtNum(target)} up={up.current} reduce={reduce} />
          <span className="ctx-unit">{unitLabel}</span>
        </span>
        <span className="ctx-of">
          {hot
            ? labelFor(hot)
            : `${ofLabel} ${toFaDigits(windowK)} ${unitLabel}`.trim()}
        </span>
      </div>
      {style === "Bar" ? (
        <div
          className="ctx-bar"
          aria-hidden="true"
          data-wave={moved ? (compact ? "a" : "b") : undefined}
          onPointerLeave={() => setHot(null)}
        >
          {visibleOrder.map((id, n) => (
            <i
              key={id}
              className="ctx-seg"
              data-kind={id}
              data-dim={(hot !== null && id !== hot) || undefined}
              style={
                {
                  flexGrow: sizes[id],
                  ...corners(n === 0, false),
                  "--ctx-wave": `${n * 55}ms`,
                  "--ctx-give": id === "chat" ? 0.78 : 0.93,
                } as CSSProperties
              }
              onPointerEnter={() => setHot(id)}
            />
          ))}
          <i
            className="ctx-seg ctx-seg-room"
            style={{
              flexGrow: room,
              ...(room > 0 ? {} : { display: "none" }),
              ...corners(visibleOrder.length === 0, true),
            }}
            data-dim={hot !== null || undefined}
            onPointerEnter={() => setHot(null)}
          />
        </div>
      ) : (
        <div
          className="ctx-grid"
          data-wave={moved ? (compact ? "a" : "b") : undefined}
          style={{
            gridTemplateRows: `repeat(${ROWS}, ${DOT_H}px)`,
            gridTemplateColumns: `repeat(${COLS}, ${DOT_W}px)`,
            gap: GAP,
          }}
          aria-hidden="true"
          onPointerLeave={() => setHot(null)}
        >
          {owner.map((o, i) => (
            <i
              key={moved && delay[i] ? `${i}${compact ? "+" : "-"}` : i}
              className="ctx-dot"
              data-kind={o === null ? undefined : o}
              data-swap={
                moved && delay[i] ? (o === null ? "drain" : "fill") : undefined
              }
              data-dim={(hot !== null && o !== hot) || undefined}
              style={
                delay[i]
                  ? ({
                      transitionDelay: `${delay[i]}ms`,
                      animationDelay: `${delay[i]}ms`,
                      "--ctx-was":
                        was[i] === null
                          ? "var(--ctx-empty)"
                          : `var(--ctx-k-${was[i]})`,
                      "--ctx-now":
                        o === null ? "var(--ctx-empty)" : `var(--ctx-k-${o})`,
                    } as CSSProperties)
                  : undefined
              }
              onPointerEnter={() => setHot(o === null ? null : o)}
            />
          ))}
        </div>
      )}
      <div className="ctx-chips" onPointerLeave={() => setHot(null)}>
        {order.map((id) => (
          <button
            key={id}
            type="button"
            className="ctx-chip"
            data-on={hot === id || undefined}
            onPointerEnter={() => setHot(id)}
            onFocus={() => setHot(id)}
            onBlur={() => setHot(null)}
            onClick={() => setHot(id)}
          >
            <i className="ctx-swatch" data-kind={id} />
            {labelFor(id)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ContextMeter;
