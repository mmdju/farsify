"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { animate, motion, useMotionValue } from "motion/react";
import "./stacked-bars.css";

export type StackedBarsTone = "color" | "mono";

export type StackedBarsSeries = {
  name: string;
  color?: string;
};

export type StackedBarsDatum = {
  label: string;
  short?: string;
  values: number[];
  escalated?: number;
};

export type StackedBarsPeriod = {
  label: string;
  data: StackedBarsDatum[];
};

export type StackedBarsProps = {
  series?: StackedBarsSeries[];
  periods?: StackedBarsPeriod[];
  bars?: number;
  gap?: number;
  tone?: StackedBarsTone;
  title?: string;
  unit?: string;
  escalatedLabel?: string;
  formatValue?: (value: number) => string;
  defaultPeriod?: string;
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (index: number | null) => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  autoPreview?: boolean;
};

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

const W = 300;
const CW = W - 32;
const CH = 104;
const BH = 22;
const SEG_GAP = 2;
const LIFT = 2;
const TIP_W = 132;
const SPRING = { type: "spring" as const, stiffness: 380, damping: 34 };
const PALETTE = [
  "#3d7bff",
  "#d77bf2",
  "#ff7a1a",
  "#ffbe1a",
  "#34c759",
  "#ffe23d",
];
const MONO_LEVELS = [100, 78, 60, 44, 32, 22];

const DEFAULT_SERIES: StackedBarsSeries[] = [
  { name: "مستقیم" },
  { name: "جستجو" },
  { name: "شبکه‌ها" },
  { name: "ایمیل" },
];

type Mode = "Day" | "Week";

const LAST = Date.UTC(2026, 9, 11);
const DAY_MS = 86400000;

const DATE_FMT = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function dayParts(ms: number) {
  let day = "";
  let month = "";
  for (const part of DATE_FMT.formatToParts(new Date(ms))) {
    if (part.type === "day") day = part.value;
    else if (part.type === "month") month = part.value;
  }
  return { day, month };
}

const fmtDay = (ms: number) => {
  const { day, month } = dayParts(ms);
  return `${day} ${month}`;
};

function makeBars(mode: Mode, n: number): StackedBarsDatum[] {
  const rnd = mulberry(mode === "Day" ? 4396 : 9117);
  const base = [520, 360, 210, 260];
  const out: StackedBarsDatum[] = [];
  for (let i = 0; i < 30; i++) {
    const back = 29 - i;
    if (mode === "Day") {
      const ms = LAST - back * DAY_MS;
      const wd = new Date(ms).getUTCDay();
      const quiet = wd === 4 || wd === 5 ? 0.55 : 1;
      const surge = rnd() < 0.12 ? 1.5 : 1;
      const vals = base.map((b, k) =>
        Math.round(
          b * quiet * (0.6 + rnd() * 0.8) * (k === 3 ? surge * surge : surge),
        ),
      );
      const esc = Math.round(3 + rnd() * 9 * quiet * surge);
      const label = fmtDay(ms);
      out.push({ label, short: label, values: vals, escalated: esc });
    } else {
      const end = LAST - back * 7 * DAY_MS;
      const start = end - 6 * DAY_MS;
      const vals = base.map((b) =>
        Math.round(b * 5.6 * (0.75 + rnd() * 0.5)),
      );
      const esc = Math.round(30 + rnd() * 44);
      const s = dayParts(start);
      const e = dayParts(end);
      const label =
        s.month === e.month
          ? `${s.day}–${e.day} ${s.month}`
          : `${s.day} ${s.month}–${e.day} ${e.month}`;
      out.push({ label, short: fmtDay(start), values: vals, escalated: esc });
    }
  }
  return out.slice(30 - n);
}

const fmtNumber = (value: number) => formatFa(Math.round(value));
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}

export function StackedBars({
  series,
  periods,
  bars = 20,
  gap = 6,
  tone = "color",
  title = "ترافیک",
  unit = "بازدید",
  escalatedLabel = "ارجاع‌شده",
  formatValue,
  defaultPeriod = "هفته",
  value,
  defaultValue = null,
  onChange,
  ariaLabel,
  className,
  style,
  autoPreview = false,
}: StackedBarsProps) {
  const requested = Number.isFinite(bars) ? Math.round(bars) : 20;
  const sampleCount = Math.max(2, Math.min(30, requested));
  const safeGap = Number.isFinite(gap) ? gap : 6;
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const plot = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduced = usePrefersReducedMotion();
  const [seen, setSeen] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [cw, setCw] = useState(CW);

  const periodList = useMemo<StackedBarsPeriod[]>(() => {
    if (periods && periods.length > 0) return periods;
    return [
      { label: "روز", data: makeBars("Day", sampleCount) },
      { label: "هفته", data: makeBars("Week", sampleCount) },
    ];
  }, [periods, sampleCount]);

  const periodLabels = periodList.map((item) => item.label);
  const periodKey = periodLabels.join("\u0000");
  const resolvePeriod = (label: string | undefined) =>
    label && periodLabels.includes(label) ? label : (periodLabels[0] ?? "");
  const resolvedDefaultPeriod = resolvePeriod(defaultPeriod);
  const [innerPeriod, setInnerPeriod] = useState(resolvedDefaultPeriod);
  const activePeriodLabel = resolvePeriod(innerPeriod);
  const activeIndex = Math.max(
    0,
    periodList.findIndex((item) => item.label === activePeriodLabel),
  );
  const activeData = periodList[activeIndex]?.data ?? [];
  const seriesList = series && series.length > 0 ? series : DEFAULT_SERIES;
  const seriesCount = seriesList.length;

  useEffect(() => {
    setInnerPeriod(resolvedDefaultPeriod);
  }, [resolvedDefaultPeriod, periodKey]);

  const [inner, setInner] = useState<number | null>(defaultValue);
  const rawSelection = value !== undefined ? value : inner;

  useEffect(() => {
    if (value === undefined) setInner(defaultValue);
  }, [defaultValue, value]);

  const data = useMemo(
    () =>
      activeData.map((item) => {
        const values = Array.from({ length: seriesCount }, (_, k) => {
          const raw = Number(item.values?.[k]);
          return Number.isFinite(raw) && raw > 0 ? raw : 0;
        });
        const rawEscalated = Number(item.escalated);
        return {
          label: item.label ?? "",
          short: item.short ?? item.label ?? "",
          values,
          escalated:
            Number.isFinite(rawEscalated) && rawEscalated > 0
              ? rawEscalated
              : 0,
        };
      }),
    [activeData, seriesCount],
  );
  const n = data.length;
  const hasEscalated = useMemo(
    () => data.some((item) => item.escalated > 0),
    [data],
  );
  const bh = hasEscalated ? BH : 0;
  const at =
    rawSelection !== null &&
    Number.isInteger(rawSelection) &&
    rawSelection >= 0 &&
    rawSelection < n
      ? rawSelection
      : null;

  useEffect(() => {
    if (
      value === undefined &&
      inner !== null &&
      !(Number.isInteger(inner) && inner >= 0 && inner < n)
    ) {
      setInner(null);
      onChange?.(null);
    }
  }, [inner, n, value, onChange]);

  useEffect(() => {
    if (!autoPreview || value !== undefined) return;
    let alive = true;
    const pending: number[] = [];
    const at = (ms: number, fn: () => void) => {
      pending.push(
        window.setTimeout(() => {
          if (alive) fn();
        }, ms),
      );
    };
    let period = Math.max(
      0,
      periodList.findIndex((item) => item.label === resolvedDefaultPeriod),
    );
    let bar = -1;
    const step = () => {
      const count = periodList[period]?.data.length ?? 0;
      if (count === 0) {
        at(1200, step);
        return;
      }
      if (bar + 1 >= count) {
        period = (period + 1) % periodList.length;
        setInnerPeriod(periodList[period].label);
        bar = 0;
      } else {
        bar += 1;
      }
      setInner(bar);
      at(1150, step);
    };
    at(700, step);
    return () => {
      alive = false;
      pending.forEach((timer) => window.clearTimeout(timer));
      setInner(defaultValue);
      setInnerPeriod(resolvedDefaultPeriod);
    };
  }, [
    autoPreview,
    defaultValue,
    periodList,
    resolvedDefaultPeriod,
    value,
  ]);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const sync = () => setRtl(getComputedStyle(el).direction === "rtl");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
    return () => observer.disconnect();
  }, []);

  useIsoLayoutEffect(() => {
    const el = plot.current;
    if (!el) return;
    const sync = () => setCw(el.clientWidth || CW);
    sync();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", sync);
      return () => window.removeEventListener("resize", sync);
    }
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || seen) return;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [seen, reduced]);

  const g =
    n > 1 && cw > 3 * n
      ? Math.max(1, Math.min(safeGap, (cw - 3 * n) / (n - 1)))
      : 1;
  const bw = n > 0 ? Math.max(1, (cw - g * (n - 1)) / n) : 0;
  const r = Math.min(2.5, bw / 2);
  const tipW = Math.min(TIP_W, cw);

  const totals = useMemo(() => data.map((item) => sum(item.values)), [data]);
  const total = useMemo(() => sum(totals), [totals]);

  const layout = useMemo(() => {
    const maxT = Math.max(0, ...totals);
    const maxE = Math.max(0, ...data.map((item) => item.escalated));
    const topRoom = CH - LIFT - 2;
    const segGap =
      seriesCount > 1
        ? Math.min(SEG_GAP, Math.max(0, topRoom / (seriesCount - 1)))
        : 0;
    const room = Math.max(0, topRoom - segGap * (seriesCount - 1));
    const scale = maxT > 0 ? room / maxT : 0;
    const escRoom = Math.max(1, bh - LIFT - 2);
    return data.map((item) => {
      let y = 0;
      const segs = item.values.map((value) => {
        const h = Math.max(2, value * scale);
        const seg = { bottom: y, h };
        y += h + segGap;
        return seg;
      });
      return {
        segs,
        top: Math.max(0, y - segGap),
        esc: hasEscalated
          ? Math.max(3, (item.escalated / Math.max(1, maxE)) * escRoom)
          : 0,
      };
    });
  }, [data, totals, seriesCount, hasEscalated, bh]);

  const [gen, setGen] = useState(0);
  const lastTotal = useRef(total);
  useEffect(() => {
    if (lastTotal.current === total) return;
    lastTotal.current = total;
    setGen((value) => value + 1);
  }, [total]);

  const ringX = useMotionValue(0);
  const ringY = useMotionValue(0);
  const ringH = useMotionValue(0);
  const tipX = useMotionValue(0);
  const was = useRef<number | null>(null);

  useEffect(() => {
    if (at === null) {
      was.current = null;
      return;
    }
    const L = layout[at];
    if (!L) {
      was.current = null;
      return;
    }
    const start = at * (bw + g);
    const colLeft = rtl ? cw - start - bw : start;
    const x = colLeft - 3;
    const up = seen ? L.top : 0;
    const down = seen ? L.esc : 0;
    const y = CH - LIFT - up - 3;
    const h = up + LIFT + 1 + LIFT + down + 6;
    const after = start + bw + 8;
    const before = start - 8 - tipW;
    const logicalTx =
      after + tipW <= cw || before < 0 ? Math.min(cw - tipW, after) : before;
    const tx = rtl ? cw - tipW - logicalTx : logicalTx;
    const go = (mv: typeof ringX, next: number) => {
      if (was.current === null || reduced) mv.set(next);
      else animate(mv, next, SPRING);
    };
    go(ringX, x);
    go(ringY, y);
    go(ringH, h);
    go(tipX, tx);
    was.current = at;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    at,
    n,
    bw,
    g,
    activePeriodLabel,
    seen,
    rtl,
    cw,
    reduced,
    tipW,
    layout,
    bh,
  ]);

  const select = (next: number | null) => {
    const clean =
      next !== null &&
      Number.isInteger(next) &&
      next >= 0 &&
      next < n
        ? next
        : null;
    if (value === undefined) setInner(clean);
    if (clean !== at) onChange?.(clean);
  };

  const pick = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (n === 0) return;
    const el = plot.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    if (!box || box.width === 0) return;
    const isRtl = getComputedStyle(el).direction === "rtl";
    const offset = isRtl ? box.right - event.clientX : event.clientX - box.left;
    const i = Math.floor((offset / box.width) * n);
    select(Math.max(0, Math.min(n - 1, i)));
  };

  const display = (valueToFormat: number) =>
    formatValue ? formatValue(valueToFormat) : fmtNumber(valueToFormat);

  const seriesColor = (k: number) => {
    if (tone === "mono") {
      const level =
        seriesCount <= MONO_LEVELS.length
          ? MONO_LEVELS[k]
          : Math.round(100 - (k / Math.max(1, seriesCount - 1)) * 78);
      return `color-mix(in srgb, var(--stb-on) ${level}%, var(--stb-slab))`;
    }
    return seriesList[k]?.color ?? PALETTE[k % PALETTE.length];
  };

  const cur = at !== null ? data[at] : null;
  const curTotal = at !== null ? totals[at] : 0;
  const top2 = cur
    ? cur.values
        .map((v, k) => ({ v, k }))
        .sort((a, b) => b.v - a.v)
        .slice(0, 2)
    : [];
  const unitSuffix = unit ? ` ${unit}` : "";
  const valueText = cur
    ? `${cur.label || cur.short}: ${display(curTotal)}${unitSuffix}؛ ${top2
        .map(
          ({ v, k }) => `${seriesList[k]?.name ?? ""} ${display(v)}`,
        )
        .join("، ")}${
        hasEscalated ? `؛ ${escalatedLabel} ${display(cur.escalated)}` : ""
      }`
    : `مجموع ${display(total)}${unitSuffix}`;

  const totalText = display(total);
  const plainTotal = /^[0-9۰-۹٠-٩٬٫,.\s٪%+\-_]+$/.test(totalText);

  const onTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (periodList.length < 2) return;
    const isRtl = getComputedStyle(event.currentTarget).direction === "rtl";
    let next = -1;
    if (event.key === "ArrowLeft") next = isRtl ? index + 1 : index - 1;
    else if (event.key === "ArrowRight") next = isRtl ? index - 1 : index + 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = periodList.length - 1;
    else return;
    event.preventDefault();
    const wrapped = (next + periodList.length) % periodList.length;
    setInnerPeriod(periodList[wrapped].label);
    tabRefs.current[wrapped]?.focus();
  };

  const onPlotKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (n === 0) return;
    if (event.key === "Escape") {
      if (at !== null) {
        event.preventDefault();
        select(null);
      }
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      select(0);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      select(n - 1);
      return;
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const isRtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const delta =
      event.key === "ArrowRight" ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
    const next =
      at === null ? 0 : Math.max(0, Math.min(n - 1, at + delta));
    select(next);
  };

  const showTabs = periodList.length > 1;

  return (
    <div
      ref={root}
      className={`stb${className ? ` ${className}` : ""}`}
      data-tone={tone}
      data-scrub={cur ? "" : undefined}
      role="group"
      aria-label={ariaLabel ?? title}
      style={
        {
          ...(style ?? {}),
          "--stb-r": `${r}px`,
          "--stb-rr": `${r + 3}px`,
        } as CSSProperties
      }
    >
      <div className="stb-head">
        <div className="stb-titles">
          <h3 className="stb-title">{title}</h3>
        </div>
        {showTabs ? (
          <div
            className="stb-seg-ctl"
            role="tablist"
            aria-label="بازهٔ نمایش"
            style={{
              gridTemplateColumns: `repeat(${periodList.length}, minmax(0, 1fr))`,
            }}
          >
            {periodList.map((item, index) => {
              const active = activeIndex === index;
              return (
                <button
                  key={`${item.label}-${index}`}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${index}`}
                  aria-selected={active}
                  aria-controls={`${uid}-panel`}
                  tabIndex={active ? 0 : -1}
                  className="stb-tab"
                  onClick={() => setInnerPeriod(item.label)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  {active && (
                    <motion.span
                      layoutId={`${uid}-thumb`}
                      className="stb-thumb"
                      aria-hidden="true"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 39 }
                      }
                    />
                  )}
                  <span className="stb-tab-text">{item.label}</span>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      <div
        id={`${uid}-panel`}
        role={showTabs ? "tabpanel" : undefined}
        aria-labelledby={showTabs ? `${uid}-tab-${activeIndex}` : undefined}
        className="stb-panel"
      >
        <div className="stb-figure">
          <span
            className="stb-num"
            role="img"
            aria-label={`${totalText}${unitSuffix}`}
            dir={plainTotal ? "ltr" : undefined}
          >
            {plainTotal ? (
              totalText.split("").map((ch, index) => (
                <span
                  key={`${gen}-${index}`}
                  className="stb-digit"
                  data-pop={gen > 0 || undefined}
                  style={{ "--stb-i": index } as CSSProperties}
                  aria-hidden="true"
                >
                  {ch}
                </span>
              ))
            ) : (
              <span
                key={gen}
                className="stb-digit"
                data-pop={gen > 0 || undefined}
                aria-hidden="true"
              >
                {totalText}
              </span>
            )}
          </span>
          {unit ? (
            <span className="stb-unit" aria-hidden="true">
              {unit}
            </span>
          ) : null}
        </div>

        <div
          ref={plot}
          className="stb-plot"
          style={{ height: CH + 1 + bh }}
          role="slider"
          tabIndex={n > 0 ? 0 : -1}
          aria-label={`نمودار ${title}`}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={Math.max(0, n - 1)}
          aria-valuenow={at ?? 0}
          aria-valuetext={valueText}
          aria-disabled={n === 0 || undefined}
          onPointerDown={(event) => {
            try {
              event.currentTarget.setPointerCapture(event.pointerId);
            } catch {}
            pick(event);
          }}
          onPointerMove={pick}
          onPointerUp={(event) => {
            try {
              event.currentTarget.releasePointerCapture(event.pointerId);
            } catch {}
            if (event.pointerType !== "mouse") select(null);
          }}
          onPointerCancel={() => select(null)}
          onPointerLeave={() => select(null)}
          onKeyDown={onPlotKeyDown}
        >
          <span className="stb-base" style={{ top: CH }} />
          {data.map((_, i) => (
            <div
              key={i}
              className="stb-col"
              data-on={at === i || undefined}
              style={
                {
                  insetInlineStart: i * (bw + g),
                  width: bw,
                  "--stb-i": i,
                } as CSSProperties
              }
            >
              {layout[i].segs.map((seg, k) => (
                <span
                  key={k}
                  className="stb-bar"
                  style={
                    {
                      "--stb-seg": seriesColor(k),
                      bottom: bh + 1 + LIFT + (seen ? seg.bottom : 0),
                      height: seen ? seg.h : 0,
                    } as CSSProperties
                  }
                />
              ))}
              {hasEscalated ? (
                <span
                  className="stb-esc"
                  style={{
                    top: CH + 1 + LIFT,
                    height: seen ? layout[i].esc : 0,
                  }}
                />
              ) : null}
            </div>
          ))}

          <motion.span
            className="stb-ring"
            aria-hidden="true"
            style={{ x: ringX, y: ringY, height: ringH, width: bw + 6 }}
          />

          <motion.div
            className="stb-tip"
            style={{ x: tipX, width: tipW }}
            aria-hidden="true"
          >
            {cur && at !== null && (
              <>
                <div className="stb-tip-head">
                  <span>{cur.label || cur.short}</span>
                  <b>{display(totals[at])}</b>
                </div>
                {top2.map(({ v, k }) => (
                  <div
                    className="stb-tip-row"
                    key={`${k}-${seriesList[k]?.name ?? ""}`}
                  >
                    <i
                      style={
                        {
                          "--stb-seg": seriesColor(k),
                        } as CSSProperties
                      }
                    />
                    <span>{seriesList[k]?.name ?? ""}</span>
                    <b>{display(v)}</b>
                  </div>
                ))}
                {hasEscalated ? (
                  <div className="stb-tip-row" data-esc="">
                    <i />
                    <span>{escalatedLabel}</span>
                    <b>{display(cur.escalated)}</b>
                  </div>
                ) : null}
              </>
            )}
          </motion.div>
        </div>

        {n > 0 ? (
          <div className="stb-axis">
            <span>{data[0].short}</span>
            <span>{data[n - 1].short}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default StackedBars;
