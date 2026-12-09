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

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import "./voice-pill.css";

export type VoicePillShape = "pill" | "rounded";
export type VoicePillMode = "auto" | "hold" | "toggle";
export type VoicePillSource = "simulated" | "mic";
export type VoicePillStopReason =
  | "release"
  | "tap"
  | "key"
  | "escape"
  | "blur"
  | "disabled"
  | "mic-denied"
  | "cancel"
  | "unmount";

export interface VoicePillProps {
  accentColor?: string;
  iconColor?: string;
  background?: string;
  size?: number;
  shape?: VoicePillShape;
  reach?: number;
  showTime?: boolean;
  waveform?: boolean;
  slideToCancel?: boolean;
  cancelDistance?: number;
  attack?: number;
  release?: number;
  sensitivity?: number;
  floor?: number;
  openDuration?: number;
  pressScale?: number;
  mode?: VoicePillMode;
  holdAfter?: number;
  reactive?: VoicePillSource;
  disabled?: boolean;
  ariaLabel?: string;
  onStart?: (info: { source: VoicePillSource }) => void;
  onStop?: (info: { reason: VoicePillStopReason; duration: number }) => void;
  autoPreview?: boolean;
  className?: string;
}

interface AudioBits {
  ctx: AudioContext;
  stream: MediaStream | null;
  src: MediaStreamAudioSourceNode | null;
  analyser: AnalyserNode | null;
  buf: Uint8Array<ArrayBuffer> | null;
}

interface State {
  listening: boolean;
  pointerId: number | null;
  ownPress: boolean;
  downX: number;
  cancelSign: 1 | -1;
  sliding: boolean;
  hist: number[];
  tick: number;
  acc: number;
  downAt: number;
  startedAt: number;
  raf: number;
  last: number;
  env: number;
  t0: number;
  micGen: number;
  audio: AudioBits | null;
}

interface Cfg {
  attack: number;
  release: number;
  sensitivity: number;
  floor: number;
  mode: VoicePillMode;
  holdAfter: number;
  reactive: VoicePillSource;
  showTime: boolean;
  waveform: boolean;
  slideToCancel: boolean;
  cancelDistance: number;
  accentColor: string;
  onStart?: VoicePillProps["onStart"];
  onStop?: VoicePillProps["onStop"];
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

const LOOP = 4.8;
const SYLLABLES: ReadonlyArray<readonly [number, number, number]> = [
  [0.1, 0.16, 0.9],
  [0.3, 0.12, 0.7],
  [0.5, 0.2, 1],
  [0.95, 0.14, 0.8],
  [1.15, 0.1, 0.6],
  [1.3, 0.22, 0.95],
  [1.9, 0.16, 0.85],
  [2.12, 0.12, 0.7],
  [2.3, 0.18, 0.9],
  [2.55, 0.1, 0.5],
  [3.05, 0.24, 1],
  [3.4, 0.12, 0.75],
  [3.6, 0.16, 0.9],
];
const MIC_BINS: ReadonlyArray<readonly [number, number]> = [
  [1, 4],
  [4, 11],
  [11, 33],
];
const MIC_GAIN = 2.2;
const DT_MAX = 0.05;
const SLIDE_MIN = 4;
const WAVE_EVERY = 4;
const WAVE_MAX = 80;

const simulatedLevel = (t: number) => {
  const u = t % LOOP;
  let a = 0.06;
  for (const [s, d, p] of SYLLABLES) {
    const x = (u - s) / d;
    if (x >= 0 && x <= 1) a = Math.max(a, p * 0.5 * (1 - Math.cos(2 * Math.PI * x)));
  }
  return a * (0.7 + 0.3 * Math.abs(Math.sin(2 * Math.PI * 7.1 * u)));
};

const micLevel = (analyser: AnalyserNode, buf: Uint8Array<ArrayBuffer>) => {
  analyser.getByteFrequencyData(buf);
  let total = 0;
  for (const [lo, hi] of MIC_BINS) {
    let s = 0;
    for (let i = lo; i < hi; i += 1) s += buf[i];
    total += s / ((hi - lo) * 255);
  }
  return (total / MIC_BINS.length) * MIC_GAIN;
};

const drawWave = (
  s: State,
  canvas: HTMLCanvasElement,
  level: number,
  color: string,
  floor: number,
) => {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const rect = canvas.getBoundingClientRect();
  const W = Math.max(1, Math.round(rect.width * dpr));
  const H = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== W || canvas.height !== H) {
    canvas.width = W;
    canvas.height = H;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  s.acc = Math.max(s.acc, level);
  s.tick = (s.tick + 1) % WAVE_EVERY;
  if (s.tick === 0) {
    s.hist.push(s.acc);
    s.acc = 0;
    if (s.hist.length > WAVE_MAX) s.hist.shift();
  }
  const bw = 2 * dpr;
  const step = 3 * dpr;
  const shift = (s.tick / WAVE_EVERY) * step;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = color;
  for (let i = 0; i < s.hist.length; i += 1) {
    const v = s.hist[s.hist.length - 1 - i];
    const x = W - (i + 1) * step - shift;
    if (x + bw < 0) break;
    const h = Math.max(bw, (floor + (1 - floor) * v) * H);
    const t = Math.min(1, Math.max(0, (x + bw / 2) / (W * 0.55)));
    const fade = t * t * (3 - 2 * t);
    ctx.globalAlpha = (0.35 + 0.65 * v) * fade;
    ctx.beginPath();
    ctx.roundRect(x, (H - h) / 2, bw, h, bw / 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

const clock = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return toFaDigits(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`);
};
const ZERO_CLOCK = "۰:۰۰";

const openMic = async (s: State, gen: number) => {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx || !navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
  s.audio ??= { ctx: new Ctx(), stream: null, src: null, analyser: null, buf: null };
  const a = s.audio;
  if (a.ctx.state === "suspended") a.ctx.resume();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  if (gen !== s.micGen || !s.listening) {
    stream.getTracks().forEach((t) => t.stop());
    return;
  }
  a.stream?.getTracks().forEach((t) => t.stop());
  a.src?.disconnect();
  a.stream = stream;
  a.src = a.ctx.createMediaStreamSource(stream);
  a.analyser = a.ctx.createAnalyser();
  a.analyser.fftSize = 256;
  a.analyser.smoothingTimeConstant = 0;
  a.src.connect(a.analyser);
  a.buf = new Uint8Array(a.analyser.frequencyBinCount);
};

const closeMic = (s: State) => {
  const a = s.audio;
  if (!a?.stream) return;
  a.stream.getTracks().forEach((t) => t.stop());
  a.src?.disconnect();
  a.stream = null;
  a.src = null;
  a.analyser = null;
  a.buf = null;
};

const MicIcon = ({ size, strokeWidth }: { size: number; strokeWidth: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
    aria-hidden="true"
  >
    <path d="M7 6.5C7 4.01472 9.01472 2 11.5 2C13.9853 2 16 4.01472 16 6.5V11.5C16 13.9853 13.9853 16 11.5 16C9.01472 16 7 13.9853 7 11.5V6.5Z" />
    <path d="M11.5 19H11.0828C7.57267 19 4.57706 16.4623 4 13M11.5 19H11.9172C15.4273 19 18.4229 16.4623 19 13M11.5 19V22" />
  </svg>
);

const CancelArrowIcon = ({ size, strokeWidth }: { size: number; strokeWidth: number }) => (
  <svg
    className="voice-pill-arrow"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
    aria-hidden="true"
  >
    <path d="M15 6C15 6 9.00001 10.4189 9 12C8.99999 13.5812 15 18 15 18" />
  </svg>
);

export function VoicePillBase({
  accentColor = "#fafafa",
  iconColor = "#a3a3a3",
  background = "#232323",
  size = 28,
  shape = "pill",
  reach = 8,
  showTime = true,
  waveform = true,
  slideToCancel = true,
  cancelDistance = 64,
  attack = 40,
  release = 240,
  sensitivity = 1,
  floor = 0.1,
  openDuration = 200,
  pressScale = 0.95,
  mode = "auto",
  holdAfter = 300,
  reactive = "simulated",
  disabled = false,
  ariaLabel = "ضبط صدا",
  onStart,
  onStop,
  autoPreview = false,
  className = "",
}: VoicePillProps) {
  const [listening, setListening] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [input, setInput] = useState("pointer");
  const [announce, setAnnounce] = useState("");
  const timeRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLButtonElement>(null);
  const waveRef = useRef<HTMLCanvasElement>(null);
  const st = useRef<State>({
    listening: false,
    pointerId: null,
    ownPress: false,
    downX: 0,
    cancelSign: -1,
    sliding: false,
    hist: [],
    tick: 0,
    acc: 0,
    downAt: 0,
    startedAt: 0,
    raf: 0,
    last: 0,
    env: 0,
    t0: 0,
    micGen: 0,
    audio: null,
  });

  const cfg = useRef<Cfg>({} as Cfg);
  cfg.current = {
    attack,
    release,
    sensitivity,
    floor,
    mode,
    holdAfter,
    reactive,
    showTime,
    waveform,
    slideToCancel,
    cancelDistance,
    accentColor,
    onStart,
    onStop,
  };

  const frame = (now: number) => {
    const s = st.current;
    const c = cfg.current;
    const dt = Math.min((now - s.last) / 1000, DT_MAX);
    s.last = now;
    let target = 0;
    if (s.listening) {
      const a = s.audio;
      if (a?.analyser && a.buf) target = micLevel(a.analyser, a.buf);
      else if (c.reactive !== "mic") target = simulatedLevel((now - s.t0) / 1000);
    }
    target = Math.min(1, target * c.sensitivity);
    const tau = Math.max(1, target > s.env ? c.attack : c.release) / 1000;
    s.env += (target - s.env) * (1 - Math.exp(-dt / tau));
    if (s.listening && c.showTime && timeRef.current) {
      const text = clock(now - s.startedAt);
      if (timeRef.current.textContent !== text) timeRef.current.textContent = text;
    }
    if (s.listening && c.waveform && waveRef.current)
      drawWave(s, waveRef.current, s.env, c.accentColor, c.floor);
    s.raf = s.listening ? requestAnimationFrame(frame) : 0;
  };

  const begin = (kind: "pointer" | "key") => {
    const s = st.current;
    const c = cfg.current;
    if (s.listening || disabled) return;
    s.listening = true;
    s.hist = [];
    s.tick = 0;
    s.acc = 0;
    s.env = 0;
    s.startedAt = performance.now();
    s.t0 = s.startedAt;
    s.last = s.startedAt;
    if (timeRef.current) timeRef.current.textContent = ZERO_CLOCK;
    setListening(true);
    setInput(kind);
    setAnnounce("در حال ضبط صدا");
    if (!s.raf) s.raf = requestAnimationFrame(frame);
    c.onStart?.({ source: c.reactive });
    if (c.reactive === "mic") {
      const gen = ++s.micGen;
      openMic(s, gen).catch(() => {
        if (gen === s.micGen && s.listening) end("mic-denied");
      });
    }
  };

  const end = (reason: VoicePillStopReason) => {
    const s = st.current;
    const c = cfg.current;
    if (!s.listening) return;
    s.listening = false;
    s.micGen += 1;
    closeMic(s);
    setListening(false);
    setInput(reason === "key" || reason === "escape" ? "key" : "pointer");
    setAnnounce(reason === "cancel" ? "ضبط لغو شد" : "ضبط متوقف شد");
    c.onStop?.({ reason, duration: Math.round(performance.now() - s.startedAt) });
  };

  const settleSlide = () => {
    const s = st.current;
    const root = rootRef.current;
    s.sliding = false;
    if (!root) return;
    delete root.dataset.sliding;
    root.style.setProperty("--vp-slide", "0px");
    root.style.setProperty("--vp-cancel", "0");
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const s = st.current;
    const c = cfg.current;
    const root = rootRef.current;
    if (!root || s.pointerId !== e.pointerId || !c.slideToCancel || !s.listening || !s.ownPress) return;
    const dx = e.clientX - s.downX;
    const travel = s.cancelSign * dx;
    if (!s.sliding && travel < SLIDE_MIN) return;
    s.sliding = true;
    root.dataset.sliding = "";
    const pull = Math.min(c.cancelDistance + 24, Math.max(0, travel));
    root.style.setProperty("--vp-slide", `${s.cancelSign * pull}px`);
    const progress = Math.min(1, pull / c.cancelDistance);
    root.style.setProperty("--vp-cancel", progress.toFixed(3));
    if (progress >= 1) {
      settleSlide();
      end("cancel");
    }
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const s = st.current;
    if (disabled || e.button !== 0 || !e.isPrimary || s.pointerId !== null) return;
    s.pointerId = e.pointerId;
    s.downX = e.clientX;
    s.downAt = performance.now();
    s.cancelSign = getComputedStyle(e.currentTarget).direction === "rtl" ? 1 : -1;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
    }
    setPressed(true);
    s.ownPress = !s.listening;
    if (!s.listening) begin("pointer");
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const s = st.current;
    const c = cfg.current;
    if (e.pointerId !== s.pointerId) return;
    s.pointerId = null;
    setPressed(false);
    if (s.sliding) settleSlide();
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId))
        e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
    }
    if (!s.listening) return;
    const held = performance.now() - s.downAt;
    const isHold = c.mode === "hold" || (c.mode === "auto" && held >= c.holdAfter);
    if (s.ownPress) {
      if (isHold) end("release");
    } else {
      end(held < c.holdAfter ? "tap" : "release");
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") {
      end("escape");
      return;
    }
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      if (st.current.listening) end("key");
      else begin("key");
    }
  };

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0 && st.current.pointerId === null && !(e.nativeEvent as PointerEvent).pointerType) {
      if (st.current.listening) end("key");
      else begin("key");
    }
  };

  useEffect(() => {
    if (!autoPreview || disabled || reactive === "mic") return undefined;
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const RECORD_MS = 2200;
    const GAP_MS = 900;

    const cycle = () => {
      if (!alive) return;
      if (st.current.listening) {
        timer = setTimeout(cycle, 400);
        return;
      }
      begin("pointer");
      timer = setTimeout(() => {
        if (!alive) return;
        end("release");
        timer = setTimeout(cycle, GAP_MS);
      }, RECORD_MS);
    };

    timer = setTimeout(cycle, 800);

    return () => {
      alive = false;
      clearTimeout(timer);
      if (st.current.listening) end("disabled");
    };
  }, [autoPreview, disabled, reactive]);

  useEffect(() => {
    if (!listening) return undefined;
    const stop = () => end("blur");
    const onVis = () => {
      if (document.hidden) stop();
    };
    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [listening]);

  useEffect(() => {
    if (disabled) end("disabled");
  }, [disabled]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rtl = getComputedStyle(root).direction === "rtl";
    st.current.cancelSign = rtl ? 1 : -1;
    root.dataset.flip = rtl ? "rtl" : "ltr";
  }, []);

  useEffect(() => {
    const s = st.current;
    return () => {
      end("unmount");
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.audio?.ctx.close();
    };
  }, []);

  const radius = shape === "rounded" ? Math.round(size * 0.29) : size / 2;
  const hit = Math.max(0, Math.min(10, (44 - size) / 2));
  const timeSize = Math.max(10, Math.round(size * 0.36));
  const clockW = showTime ? Math.round(timeSize * 2.5) + 4 : 0;
  const waveW = waveform ? Math.round(size * 1.9) : 0;
  const extra = clockW + waveW;

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-pressed={listening}
        className={cn(
          "voice-pill group relative isolate m-0 inline-grid cursor-pointer touch-none place-items-center border-0 bg-transparent p-0 outline-none select-none [width:var(--vp-size)] [height:var(--vp-size)] [border-radius:var(--vp-radius)] [color:var(--vp-icon)] [font-family:inherit] [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] [transition:transform_160ms_cubic-bezier(0.23,1,0.32,1),color_150ms_ease] before:absolute before:[inset:calc(-1*var(--vp-hit))] before:content-[''] data-[state=listening]:z-[1] data-[state=listening]:[color:var(--vp-accent)] data-[pressed]:[transform:scale(var(--vp-press))] disabled:pointer-events-none disabled:cursor-default disabled:opacity-55 motion-reduce:[transform:none]! motion-reduce:[transition:color_150ms_ease]",
          className,
        )}
        data-state={listening ? "listening" : "idle"}
        data-pressed={pressed ? "" : undefined}
        data-input={input}
        data-time={showTime ? "" : undefined}
        ref={rootRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onLostPointerCapture={onPointerUp}
        onKeyDown={onKeyDown}
        onClick={onClick}
        onContextMenu={(e) => e.preventDefault()}
        style={
          {
            "--vp-accent": accentColor,
            "--vp-icon": iconColor,
            "--vp-bg": background,
            "--vp-size": `${size}px`,
            "--vp-radius": `${radius}px`,
            "--vp-reach": `${reach}px`,
            "--vp-extra": `${extra}px`,
            "--vp-clock-w": `${clockW}px`,
            "--vp-wave-w": `${waveW}px`,
            "--vp-stop": `${Math.round(size * 0.32)}px`,
            "--vp-icon-size": `${Math.round(size * 0.54)}px`,
            "--vp-time-size": `${timeSize}px`,
            "--vp-open": `${openDuration}ms`,
            "--vp-press": pressScale,
            "--vp-hit": `${hit}px`,
            "--vp-slide": "0px",
            "--vp-cancel": "0",
          } as CSSProperties
        }
      >
        <span
          className="pointer-events-none absolute inset-y-0 end-0 [border-radius:var(--vp-radius)] [background:var(--vp-bg)] [inline-size:100%] [transition:inline-size_var(--vp-open)_cubic-bezier(0.23,1,0.32,1),background-color_150ms_ease] [@media(hover:hover)_and_(pointer:fine)]:group-enabled:group-data-[state=idle]:group-hover:[background:color-mix(in_srgb,var(--vp-icon)_10%,var(--vp-bg))] group-data-[state=listening]:[inline-size:calc(100%+var(--vp-reach)+var(--vp-extra))] group-data-[input=key]:[transition-duration:0ms] motion-reduce:[transition:background-color_150ms_ease]"
          aria-hidden="true"
        />
        {waveform ? (
          <canvas
            ref={waveRef}
            className="voice-pill-wave pointer-events-none absolute top-[18%] h-[64%] opacity-0 end-[calc(100%+var(--vp-clock-w))] [width:var(--vp-wave-w)] [filter:blur(2px)] [transform:translateX(var(--vp-slide))] [transition:opacity_200ms_ease,filter_200ms_ease,transform_240ms_cubic-bezier(0.23,1,0.32,1)] group-data-[state=listening]:[opacity:calc(1-var(--vp-cancel))] group-data-[state=listening]:[filter:blur(0)] group-data-[sliding]:[transition-property:opacity,filter] motion-reduce:[filter:none]! motion-reduce:[transition-property:opacity]"
            aria-hidden="true"
          />
        ) : null}
        {slideToCancel ? (
          <span
            className="pointer-events-none absolute inset-y-0 end-full inline-flex items-center justify-center gap-[3px] leading-[1.6] font-medium tracking-normal [width:var(--vp-extra)] [color:var(--foreground)] [font-size:var(--vp-time-size)] [opacity:var(--vp-cancel)]"
            aria-hidden="true"
          >
            <CancelArrowIcon size={12} strokeWidth={2.2} />
            <span>لغو</span>
          </span>
        ) : null}
        {showTime ? (
          <span
            ref={timeRef}
            className="pointer-events-none absolute inset-y-0 end-full box-border grid place-items-center leading-[1.6] font-medium tracking-normal tabular-nums opacity-0 [width:var(--vp-clock-w)] [color:var(--vp-accent)] [font-size:var(--vp-time-size)] [filter:blur(2px)] [transform:translateX(var(--vp-slide))] [transition:opacity_200ms_ease,filter_200ms_ease,transform_240ms_cubic-bezier(0.23,1,0.32,1)] group-data-[state=listening]:[opacity:calc(1-var(--vp-cancel))] group-data-[state=listening]:[filter:blur(0)] group-data-[sliding]:[transition-property:opacity,filter] group-data-[input=key]:[transition-duration:0ms] motion-reduce:[filter:none]! motion-reduce:[transition-property:opacity]"
            aria-hidden="true"
          >
            {ZERO_CLOCK}
          </span>
        ) : null}
        <span className="relative grid place-items-center [width:var(--vp-size)] [height:var(--vp-size)] [transform:translateX(var(--vp-slide))] [transition:transform_240ms_cubic-bezier(0.23,1,0.32,1)] group-data-[sliding]:[transition-property:opacity,filter] motion-reduce:[filter:none]! motion-reduce:[transition-property:opacity]">
          <span className="inline-flex [grid-area:1/1] [transition:opacity_200ms_ease,filter_200ms_ease,transform_200ms_cubic-bezier(0.23,1,0.32,1)] group-data-[state=listening]:opacity-0 group-data-[state=listening]:[filter:blur(2px)] group-data-[state=listening]:[transform:scale(0.7)] group-data-[input=key]:[transition-duration:0ms] motion-reduce:[filter:none]! motion-reduce:[transform:none]! motion-reduce:[transition:opacity_200ms_ease]">
            <MicIcon size={Math.round(size * 0.54)} strokeWidth={2} />
          </span>
          <span
            className="bg-current opacity-0 [grid-area:1/1] [width:var(--vp-stop)] [height:var(--vp-stop)] [border-radius:22%] [filter:blur(2px)] [transform:scale(0.6)] [transition:opacity_200ms_ease,filter_200ms_ease,transform_200ms_cubic-bezier(0.23,1,0.32,1)] group-data-[state=listening]:opacity-100 group-data-[state=listening]:[filter:blur(0)] group-data-[state=listening]:[transform:scale(1)] group-data-[input=key]:[transition-duration:0ms] motion-reduce:[filter:none]! motion-reduce:[transform:none]! motion-reduce:[transition:opacity_200ms_ease]"
            aria-hidden="true"
          />
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {announce}
      </span>
    </>
  );
}

export default VoicePillBase;
