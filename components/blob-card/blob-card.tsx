"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface BlobCardProps {
  header?: ReactNode;
  children?: ReactNode;
  headerHeight?: number;
  color?: string;
  glow?: boolean;
  glowDuration?: number;
  interactive?: boolean;
  className?: string;
}

type Rgb = { r: number; g: number; b: number };
type Hsl = { h: number; s: number; l: number };

const DEFAULT_COLOR = "#0ea5e9";

function parseHex(value: string): Rgb | null {
  const raw = value.trim().replace(/^#/, "");
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((char) => char + char)
          .join("")
      : raw;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return {
    r: Number.parseInt(full.slice(0, 2), 16),
    g: Number.parseInt(full.slice(2, 4), 16),
    b: Number.parseInt(full.slice(4, 6), 16),
  };
}

function rgbToHsl({ r, g, b }: Rgb): Hsl {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const delta = max - min;
  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: s * 100, l: l * 100 };
}

function hslToHex(h: number, s: number, l: number) {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.min(100, Math.max(0, s)) / 100;
  const light = Math.min(100, Math.max(0, l)) / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hue < 60) [r, g, b] = [c, x, 0];
  else if (hue < 120) [r, g, b] = [x, c, 0];
  else if (hue < 180) [r, g, b] = [0, c, x];
  else if (hue < 240) [r, g, b] = [0, x, c];
  else if (hue < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const channel = (value: number) =>
    Math.round((value + m) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${channel(r)}${channel(g)}${channel(b)}`;
}

function buildBlobColors(hsl: Hsl, dark: boolean) {
  const baseL = dark ? Math.max(26, hsl.l - 12) : Math.max(34, hsl.l - 6);
  const baseS = hsl.s;
  const steps = [
    { dh: 0, ds: 0, dl: 0 },
    { dh: 8, ds: 4, dl: 9 },
    { dh: 16, ds: 6, dl: 17 },
    { dh: 26, ds: 6, dl: 25 },
  ];
  return steps.map(({ dh, ds, dl }) =>
    hslToHex(
      hsl.h + dh,
      Math.min(baseS + ds, 100),
      Math.min(baseL + dl, dark ? 68 : 76),
    ),
  );
}

function buildGlowColors(hsl: Hsl) {
  const baseL = Math.max(hsl.l, 62);
  const baseS = hsl.s;
  return [
    hslToHex(hsl.h, baseS, Math.min(baseL, 76)),
    hslToHex(hsl.h + 10, baseS, Math.min(baseL + 8, 84)),
    hslToHex(hsl.h - 12, Math.max(baseS - 12, 0), Math.min(baseL + 14, 88)),
    hslToHex(hsl.h + 22, baseS, Math.min(baseL + 4, 82)),
    hslToHex(hsl.h, baseS, Math.min(baseL, 76)),
  ];
}

type BlobOrigin = { x: number; y: number };

type BlobConfig = {
  size: number;
  spring: { stiffness: number; damping: number };
  driftX: { freq: number; amp: number; phase: number };
  driftY: { freq: number; amp: number; phase: number };
  pulse: { duration: number; delay: number };
};

const STIFFNESS = [75, 38, 20, 55, 45, 30, 60];
const DAMPING = [22, 16, 11, 19, 14, 12, 20];
const SIZES = [240, 200, 220, 170, 210, 190, 230];
const DRIFT_FREQ = [800, 1000, 1600, 520, 1100, 700, 1300];
const DRIFT_AMP = [28, 32, 22, 36, 25, 30, 20];
const DRIFT_PHASE = [0, 2.1, 4.5, 1.8, 3.3, 5.2, 0.9];
const PULSE_DURATION = [3.2, 4.1, 3.7, 4.8, 3.5, 4.4, 3.9];
const PULSE_DELAY = [0, 0.6, 1.1, 1.8, 0.3, 1.4, 0.9];

const ORIGINS: BlobOrigin[] = [
  { x: 50, y: -55 },
  { x: 50, y: -25 },
  { x: 50, y: -25 },
  { x: 50, y: -25 },
];
const BLOB_MARGIN = 60;
const BLOB_BLUR = 50;

function blobConfig(index: number): BlobConfig {
  const j = index % 7;
  return {
    size: SIZES[j],
    spring: { stiffness: STIFFNESS[j], damping: DAMPING[j] },
    driftX: { freq: DRIFT_FREQ[j], amp: DRIFT_AMP[j], phase: DRIFT_PHASE[j] },
    driftY: {
      freq: DRIFT_FREQ[(j + 3) % 7],
      amp: DRIFT_AMP[(j + 2) % 7],
      phase: DRIFT_PHASE[(j + 4) % 7],
    },
    pulse: { duration: PULSE_DURATION[j], delay: PULSE_DELAY[j] },
  };
}

function useIsDark() {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return isDark;
}

function StaticBlobs({ colors }: { colors: string[] }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {colors.map((color, index) => {
        const { size, driftX, driftY } = blobConfig(index);
        const origin = ORIGINS[index] ?? { x: 50, y: 50 };
        return (
          <div
            key={`${color}-${index}`}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              left: `${origin.x}%`,
              top: `${origin.y}%`,
              transform: `translate(-50%, -50%) translate(${
                Math.sin(driftX.phase) * driftX.amp
              }px, ${Math.cos(driftY.phase) * driftY.amp}px)`,
              background: color,
              filter: `blur(${BLOB_BLUR}px)`,
              opacity: 0.82,
            }}
          />
        );
      })}
    </div>
  );
}

type BlobLayerProps = {
  color: string;
  config: BlobConfig;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  insideRef: RefObject<boolean>;
  time: MotionValue<number>;
  origin: BlobOrigin;
  containerW: number;
  containerH: number;
};

function BlobLayer({
  color,
  config,
  mouseX,
  mouseY,
  insideRef,
  time,
  origin,
  containerW,
  containerH,
}: BlobLayerProps) {
  const { size, spring, driftX, driftY, pulse } = config;
  const ox = (origin.x / 100) * containerW;
  const oy = (origin.y / 100) * containerH;

  const targetX = useMotionValue(ox);
  const targetY = useMotionValue(oy);

  useAnimationFrame(() => {
    if (insideRef.current) {
      targetX.set(mouseX.get());
      targetY.set(mouseY.get());
    } else {
      targetX.set(ox);
      targetY.set(oy);
    }
  });

  const springX = useSpring(targetX, spring);
  const springY = useSpring(targetY, spring);

  const x = useTransform([springX, time] as const, ([cx, t]) => {
    return (
      (cx as number) +
      Math.sin((t as number) / driftX.freq + driftX.phase) * driftX.amp -
      size / 2
    );
  });

  const y = useTransform([springY, time] as const, ([cy, t]) => {
    return (
      (cy as number) +
      Math.cos((t as number) / driftY.freq + driftY.phase) * driftY.amp -
      size / 2
    );
  });

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: 0,
        top: 0,
        x,
        y,
        background: color,
        filter: `blur(${BLOB_BLUR}px)`,
        willChange: "transform",
      }}
      animate={{
        scale: [1, 1.18, 0.88, 1.12, 0.95, 1],
        opacity: [0.72, 0.92, 0.68, 0.88, 0.78, 0.72],
      }}
      transition={{
        duration: pulse.duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: pulse.delay,
      }}
    />
  );
}

function AnimatedBlobs({
  colors,
  interactive,
}: {
  colors: string[];
  interactive: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ w: 384, h: 224 });
  const mouseX = useMotionValue(containerSize.w / 2);
  const mouseY = useMotionValue(containerSize.h / 2);
  const insideRef = useRef(false);
  const time = useMotionValue(0);

  useAnimationFrame((value) => time.set(value));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () =>
      setContainerSize({ w: el.offsetWidth, h: el.offsetHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    insideRef.current = false;
    if (!interactive) return;

    const onMove = (event: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const within =
        event.clientX >= rect.left - BLOB_MARGIN &&
        event.clientX <= rect.right + BLOB_MARGIN &&
        event.clientY >= rect.top - BLOB_MARGIN &&
        event.clientY <= rect.bottom + BLOB_MARGIN;
      insideRef.current = within;
      if (within) {
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }
    };

    const onRelease = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") insideRef.current = false;
    };

    const onLeave = () => {
      insideRef.current = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onRelease, { passive: true });
    window.addEventListener("pointercancel", onLeave, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [interactive, mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {colors.map((color, index) => (
        <BlobLayer
          key={`${color}-${index}`}
          color={color}
          config={blobConfig(index)}
          mouseX={mouseX}
          mouseY={mouseY}
          insideRef={insideRef}
          time={time}
          origin={ORIGINS[index] ?? { x: 50, y: 50 }}
          containerW={containerSize.w}
          containerH={containerSize.h}
        />
      ))}
    </div>
  );
}

function FluidBlobs({
  colors,
  interactive,
}: {
  colors: string[];
  interactive: boolean;
}) {
  const reduced = Boolean(useReducedMotion());
  if (reduced) return <StaticBlobs colors={colors} />;
  return <AnimatedBlobs colors={colors} interactive={interactive} />;
}

function GlowBorder({
  colors,
  duration,
}: {
  colors: string[];
  duration: number;
}) {
  const reduced = Boolean(useReducedMotion());
  const gradient = (angle: number) =>
    `conic-gradient(from ${angle}deg at 50% 50%, ${colors.join(", ")})`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-[1.5px] z-0 overflow-hidden rounded-[21.5px]"
    >
      {reduced ? (
        <div
          className="absolute inset-0 h-full w-full transform-gpu"
          style={{ background: gradient(0), filter: "blur(24px)" }}
        />
      ) : (
        <motion.div
          className="absolute inset-0 h-full w-full transform-gpu"
          style={{ background: gradient(0), filter: "blur(24px)" }}
          animate={{ background: [gradient(0), gradient(360)] }}
          transition={{ duration, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}

export function BlobCard({
  header,
  children,
  headerHeight = 224,
  color = DEFAULT_COLOR,
  glow = true,
  glowDuration = 5,
  interactive = true,
  className,
}: BlobCardProps) {
  const isDark = useIsDark();
  const hsl = useMemo(
    () => rgbToHsl(parseHex(color) ?? parseHex(DEFAULT_COLOR)!),
    [color],
  );
  const blobColors = useMemo(
    () => buildBlobColors(hsl, isDark),
    [hsl, isDark],
  );
  const resolvedGlowColors = useMemo(() => buildGlowColors(hsl), [hsl]);
  const height = Number.isFinite(headerHeight)
    ? Math.max(0, headerHeight)
    : 224;
  const seconds = Number.isFinite(glowDuration)
    ? Math.max(0.5, glowDuration)
    : 5;

  return (
    <div className={cn("relative w-full", className)}>
      {glow && <GlowBorder colors={resolvedGlowColors} duration={seconds} />}

      <div className="relative z-10 overflow-hidden rounded-[20px] border border-border bg-card text-foreground">
        <div
          className="relative overflow-hidden rounded-t-[20px]"
          style={{ height }}
        >
          <FluidBlobs colors={blobColors} interactive={interactive} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-card"
          />
          {header != null && (
            <div className="relative z-10 p-8 pb-0">{header}</div>
          )}
        </div>

        {children != null && <div>{children}</div>}
      </div>
    </div>
  );
}

export default BlobCard;
