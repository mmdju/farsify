"use client";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type Transition,
} from "motion/react";
import { ScanText } from "lucide-react";

export type ScanStatus = "idle" | "scanning" | "done";

export interface ScanDocumentProps {
  labels?: Partial<Record<ScanStatus, string>>;
  duration?: number;
  resetDelay?: number;
  scanColor?: string;
  paperColor?: string;
  buttonColor?: string;
  buttonTextColor?: string;
  icon?: ReactNode;
  ariaLabel?: string;
  width?: number;
  height?: number;
  disabled?: boolean;
  onComplete?: () => void;
  autoPreview?: boolean;
  className?: string;
}

type StyleVars = CSSProperties & Record<`--${string}`, string | number>;

const DEFAULT_LABELS: Record<ScanStatus, string> = {
  idle: "اسکن سند",
  scanning: "در حال اسکن",
  done: "انجام شد",
};

const SCAN_DURATION_MS = 5000;
const REDUCED_SCAN_DURATION_MS = 900;
const SCAN_EXIT_DURATION_SECONDS = 0.4;
const REDUCED_SCAN_EXIT_DURATION_SECONDS = 0.2;
const DONE_RESET_DELAY_MS = 1100;
const SCAN_BAR_MARGIN = 18;
const SCAN_BAR_WIDTH_RATIO = 124 / 110;

const SCAN_MOVE_TIMES = [0, 0.1, 0.45, 0.55, 0.9, 1];
const SCAN_CONTAINER_TIMES = [0, 0.55, 1];
const DOCUMENT_ROTATE_Y = [0, 0, 180, 180, 360, 360];

const scanBarY = (travel: number) =>
  [0, 0, 1, 1, 0, 0].map((progress) => progress * travel);

const EASE_OUT = [0.215, 0.61, 0.355, 1] as const;
const EASE_IN_OUT = [0.645, 0.045, 0.355, 1] as const;

function ScanBar({
  transition,
  z,
  width,
  travel,
  scanColor,
}: {
  transition: Transition;
  z: number;
  width: number;
  travel: number;
  scanColor?: string;
}) {
  const y = useMemo(() => scanBarY(travel), [travel]);

  return (
    <motion.div
      animate={{ y }}
      transition={transition}
      style={{
        z,
        width,
        ...(scanColor
          ? {
              background: `linear-gradient(to bottom, color-mix(in srgb, var(--sd-scan) 82%, white), var(--sd-scan), color-mix(in srgb, var(--sd-scan) 90%, black))`,
              boxShadow: `0 0 16px 3px color-mix(in srgb, var(--sd-scan) 30%, transparent), 0 5px 9px -1px color-mix(in srgb, var(--sd-scan) 22%, transparent)`,
            }
          : null),
      }}
      className="absolute top-0 left-1/2 h-[7px] w-[124px] -translate-x-1/2 rounded-full bg-gradient-to-b from-orange-500 via-orange-400 to-orange-600 shadow-[0_0_16px_3px_var(--color-orange-200),0_5px_9px_-1px_var(--color-orange-100)]"
    >
      <div className="absolute inset-x-3 top-[1px] h-[1.5px] rounded-full bg-white/70 blur-[0.5px]" />
      <div
        className="absolute top-1/2 start-[-1px] h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-orange-200 blur-[1px]"
        style={
          scanColor
            ? {
                backgroundColor:
                  "color-mix(in srgb, var(--sd-scan) 40%, white)",
              }
            : undefined
        }
      />
      <div
        className="absolute top-1/2 end-[-1px] h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-orange-100 blur-[1px]"
        style={
          scanColor
            ? {
                backgroundColor:
                  "color-mix(in srgb, var(--sd-scan) 25%, white)",
              }
            : undefined
        }
      />
    </motion.div>
  );
}

function ScanningDocument({
  reduceMotion,
  duration,
  width,
  height,
  scanColor,
}: {
  reduceMotion: boolean;
  duration: number;
  width: number;
  height: number;
  scanColor?: string;
}) {
  const exitSeconds = reduceMotion
    ? REDUCED_SCAN_EXIT_DURATION_SECONDS
    : SCAN_EXIT_DURATION_SECONDS;
  const scanCycle: Transition = {
    duration: Math.max(0.05, duration / 1000 - exitSeconds),
    ease: EASE_IN_OUT,
    times: SCAN_MOVE_TIMES,
  };
  const barTravel = Math.max(0, height - SCAN_BAR_MARGIN);
  const barWidth = Math.round(width * SCAN_BAR_WIDTH_RATIO);

  const scanExit: TargetAndTransition = {
    scaleX: 0.16,
    scaleY: reduceMotion ? 0.12 : 0,
    y: 30,
    opacity: 0,
    transition: {
      duration: reduceMotion
        ? REDUCED_SCAN_EXIT_DURATION_SECONDS
        : SCAN_EXIT_DURATION_SECONDS,
      ease: EASE_OUT,
    },
  };

  return (
    <motion.div
      aria-hidden="true"
      initial={
        reduceMotion
          ? { scaleX: 1, scaleY: 1, y: 0, opacity: 0 }
          : { scaleX: 0.16, scaleY: 0.12, y: 30, opacity: 1 }
      }
      animate={{
        scaleX: reduceMotion ? [1, 1, 1] : [0.16, 0.16, 1],
        scaleY: reduceMotion ? [1, 1, 1] : [0.12, 1, 1],
        y: reduceMotion ? [0, 0, 0] : [30, 0, 0],
        opacity: 1,
      }}
      exit={scanExit}
      transition={{
        duration: reduceMotion ? 0.2 : 0.5,
        ease: EASE_OUT,
        times: SCAN_CONTAINER_TIMES,
      }}
      className="origin-bottom"
    >
      <div
        className="h-[150px] w-[110px] [perspective:900px]"
        style={{ width, height }}
      >
        <motion.div
          animate={{ rotateY: reduceMotion ? [0, 0, 0, 0, 0, 0] : DOCUMENT_ROTATE_Y }}
          transition={scanCycle}
          className="relative h-full w-full will-change-transform [transform-style:preserve-3d]"
        >
          <div className="absolute top-0 left-1/2 h-full w-[7px] -translate-x-1/2 rounded-sm bg-gradient-to-r from-zinc-300 via-zinc-500 to-zinc-300 shadow-[0_8px_24px_rgba(0,0,0,0.18)]" />

          <div
            className="absolute inset-0 overflow-hidden rounded-md bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] [backface-visibility:hidden]"
            style={{ backgroundColor: "var(--sd-paper)" }}
          >
            <div className="ms-4 mt-4 h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <div className="ms-4 mt-4 h-[3px] w-12 rounded bg-zinc-300" />
            <div className="ms-4 mt-2 h-[3px] w-16 rounded bg-zinc-200" />
            <div className="ms-4 mt-1.5 h-[3px] w-14 rounded bg-zinc-200" />
            <div className="ms-4 mt-1.5 h-[3px] w-16 rounded bg-zinc-200" />
            <div className="ms-4 mt-1.5 h-[3px] w-10 rounded bg-zinc-200" />
            <div className="ms-5 mt-8 h-4 w-12 -rotate-6 rounded-full border-b-2 border-zinc-300" />
          </div>

          <div
            className="absolute inset-0 overflow-hidden rounded-md bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] ring-1 ring-zinc-200 [backface-visibility:hidden] [transform:rotateY(180deg)]"
            style={{ backgroundColor: "var(--sd-paper)" }}
          >
            <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-zinc-100 to-transparent" />
          </div>

          <ScanBar
            transition={scanCycle}
            z={3}
            width={barWidth}
            travel={barTravel}
            scanColor={scanColor}
          />
          <ScanBar
            transition={scanCycle}
            z={-3}
            width={barWidth}
            travel={barTravel}
            scanColor={scanColor}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ScanDocument({
  labels,
  duration = SCAN_DURATION_MS,
  resetDelay = DONE_RESET_DELAY_MS,
  scanColor = "",
  paperColor = "#ffffff",
  buttonColor = "",
  buttonTextColor = "",
  icon,
  ariaLabel = "اسکنر سند",
  width = 110,
  height = 150,
  disabled = false,
  onComplete,
  autoPreview = false,
  className,
}: ScanDocumentProps) {
  const [status, setStatus] = useState<ScanStatus>("idle");
  const reduceMotion = useReducedMotion() ?? false;
  const timerRef = useRef<number | null>(null);
  const text = { ...DEFAULT_LABELS, ...labels };
  const runMs = reduceMotion
    ? REDUCED_SCAN_DURATION_MS
    : Math.max(SCAN_EXIT_DURATION_SECONDS * 1000 + 50, duration);

  const clearTimer = useCallback(() => {
    if (timerRef.current === null) return;
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const handleScan = () => {
    if (disabled || status !== "idle") return;

    setStatus("scanning");
    clearTimer();

    timerRef.current = window.setTimeout(
      () => {
        setStatus("done");
        onComplete?.();
        timerRef.current = window.setTimeout(() => {
          setStatus("idle");
          timerRef.current = null;
        }, resetDelay);
      },
      runMs,
    );
  };

  useEffect(() => {
    if (!autoPreview || disabled || status !== "idle") return undefined;
    const timer = window.setTimeout(handleScan, 400);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPreview, disabled, status]);

  return (
    <section
      aria-label={ariaLabel}
      className={className ?? "flex h-[320px] flex-col items-center justify-center gap-8"}
      aria-disabled={disabled || undefined}
      style={
        {
          "--sd-paper": paperColor,
          ...(scanColor ? { "--sd-scan": scanColor } : null),
          ...(buttonColor ? { "--sd-button": buttonColor } : null),
          ...(buttonTextColor
            ? { "--sd-button-text": buttonTextColor }
            : null),
        } as StyleVars
      }
    >
      <div
        className="flex h-[170px] items-end"
        style={{ height: height + 20 }}
      >
        <AnimatePresence>
          {status === "scanning" ? (
            <ScanningDocument
              key="scanning-document"
              reduceMotion={reduceMotion}
              duration={runMs}
              width={width}
              height={height}
              scanColor={scanColor}
            />
          ) : null}
        </AnimatePresence>
      </div>

      <button
        type="button"
        aria-live="polite"
        aria-busy={status === "scanning"}
        disabled={disabled || status !== "idle"}
        onClick={handleScan}
        className="group flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[background-color,transform] duration-150 ease-out hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-card disabled:active:scale-100 motion-reduce:active:scale-100 dark:shadow-none"
        style={
          {
            ...(buttonColor
              ? { backgroundColor: "var(--sd-button)" }
              : null),
            ...(buttonTextColor ? { color: "var(--sd-button-text)" } : null),
          }
        }
      >
        {icon === undefined ? (
          <ScanText size={17} strokeWidth={1.8} className="shrink-0" />
        ) : (
          icon
        )}
        <span className="-translate-y-px leading-[1.4]">{text[status]}</span>
      </button>
    </section>
  );
}
