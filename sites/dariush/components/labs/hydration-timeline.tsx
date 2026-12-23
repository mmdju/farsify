"use client";

import { memo, useEffect, useRef, useState } from "react";
import { playSound } from "@/lib/utils";

/* Hydration Timeline — a tiny 266px "phone" with a draggable date scale. */

type Scene = { day: number; open: boolean };

const INITIAL: Scene = { day: 6, open: false };

const ICONS: Record<string, React.ReactNode> = {
  calendar: (
    <>
      <path
        fillRule="evenodd"
        d="M4.3 2h15.4A3.3 3.3 0 0 1 23 5.3v13.4a3.3 3.3 0 0 1-3.3 3.3H4.3A3.3 3.3 0 0 1 1 18.7V5.3A3.3 3.3 0 0 1 4.3 2Zm.2 6a1 1 0 0 0-1 1v9.5a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1Z"
      />
      <path d="M10 9.7h2.1v2H10zm4.1 0h2.1v2h-2.1zm-8.2 3H8v2H5.9zm4.1 0h2.1v2H10zm4.1 0h2.1v2h-2.1zm-8.2 3H8v2H5.9zm4.1 0h2.1v2H10z" />
    </>
  ),
  profile: (
    <path
      fillRule="evenodd"
      d="M12 1a11 11 0 1 1 0 22 11 11 0 0 1 0-22Zm0 4.9c-2 0-3.5 1.5-3.5 3.6 0 2.2 1.5 3.8 3.5 3.8s3.5-1.6 3.5-3.8c0-2.1-1.5-3.6-3.5-3.6Zm0 8.9c-2.8 0-5.2 1.2-6 3.1a8.4 8.4 0 0 0 12 0c-.8-1.9-3.2-3.1-6-3.1Z"
    />
  ),
  book: (
    <path d="M11.4 5.1C8.3 2.3 4.7 2 1.5 3.7c-.6.3-.9.8-.9 1.5v15c0 .7.5 1 1.1.7 3.4-1.7 6.7-1.6 9.7.5Zm1.2 0C15.7 2.3 19.3 2 22.5 3.7c.6.3.9.8.9 1.5v15c0 .7-.5 1-1.1.7-3.4-1.7-6.7-1.6-9.7.5Z" />
  ),
  arrow: (
    <path
      d="M3 12h17M13 4.7l7.5 7.3-7.5 7.3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  plus: <path d="M12 4.4v15.2M4.4 12h15.2" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />,
  consumption: (
    <path
      fillRule="evenodd"
      d="M12 1a11 11 0 1 1 0 22 11 11 0 0 1 0-22Zm0 4.4C10.6 7.6 7.4 11 7.4 14a4.6 4.6 0 1 0 9.2 0c0-3-3.2-6.4-4.6-8.6Z"
    />
  ),
  bottle: (
    <path
      fillRule="evenodd"
      d="M9 1h6v3l-1 1v2c0 .6.3 1 .9 1.5 2 1.5 3.1 3.2 3.1 5.6V21a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.9c0-2.4 1.1-4.1 3.1-5.6.6-.5.9-.9.9-1.5V5L9 4Zm2.8 4v2.3c0 1.5-.6 2.3-1.8 3.2-1.3 1-2 2-2 3.6v.9h8v-.9c0-1.6-.7-2.6-2-3.6-1.2-.9-1.8-1.7-1.8-3.2V5ZM8 17v4h8v-4Z"
    />
  ),
};

function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      {ICONS[name]}
    </svg>
  );
}

/* FlowText: rolls digits/glyphs when the value changes. */
function Glyph({ char, down, index, duration, stagger }: { char: string; down: boolean; index: number; duration: number; stagger: number }) {
  const [glyphs, setGlyphs] = useState([{ char, id: 0 }]);
  const current = glyphs[glyphs.length - 1];
  if (current.char !== char) setGlyphs([...glyphs, { char, id: current.id + 1 }]);

  useEffect(() => {
    if (!current.id) return;
    const timeout = setTimeout(() => setGlyphs([current]), 375);
    return () => clearTimeout(timeout);
  }, [current]);

  return (
    <span className="relative inline-grid h-[1.18em] shrink-0 overflow-clip leading-[1.18]">
      <span className="invisible col-start-1 row-start-1">{char}</span>
      {glyphs.map((glyph) => {
        const leaving = glyph.id !== current.id;
        return (
          <span
            key={glyph.id}
            style={{ "--glyph-delay": `${Math.min(index, 5) * stagger}ms`, "--glyph-duration": `${duration}ms` } as React.CSSProperties}
            className={`absolute inset-0 text-center transition-[translate,opacity,filter] delay-(--glyph-delay) duration-(--glyph-duration) ease-[cubic-bezier(.22,.67,.2,1)] motion-reduce:delay-0 motion-reduce:duration-[1ms] ${
              leaving
                ? `${down ? "translate-y-[64%]" : "-translate-y-[64%]"} opacity-0 blur-[.08em]`
                : glyph.id > 0
                  ? `${down ? "starting:-translate-y-[64%]" : "starting:translate-y-[64%]"} starting:opacity-0 starting:blur-[.08em]`
                  : ""
            }`}
          >
            {glyph.char}
          </span>
        );
      })}
    </span>
  );
}

const FlowText = memo(function FlowText({
  text,
  value,
  date = false,
  duration = 215,
  stagger = 26,
}: {
  text: string;
  value?: number;
  date?: boolean;
  duration?: number;
  stagger?: number;
}) {
  const next = value ?? Number(text.replaceAll(",", ""));
  const [state, setState] = useState({ number: next, down: false });
  if (next !== state.number) setState({ number: next, down: next < state.number });

  const width = date ? (text === "Today" ? "w-[2.85em]" : text.length === 6 ? "w-[3.3em]" : "w-[2.7em]") : "";

  return (
    <span
      className={`inline-flex justify-center whitespace-pre tabular-nums transition-[width] duration-[310ms] ease-out motion-reduce:transition-none ${width}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from(text).map((char, i) => (
          <Glyph key={text.length - i} char={char} down={state.down} index={i} duration={duration} stagger={stagger} />
        ))}
      </span>
    </span>
  );
});

const ROUND_BTN = "grid place-items-center rounded-full bg-[#1c1922] text-white";
const FOCUS = "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const FADE = "transition-[translate,scale,opacity,filter] duration-[320ms] ease-out motion-reduce:transition-none";

const Scale = memo(function Scale({ min, max }: { min: number; max: number }) {
  return (
    <>
      {Array.from({ length: max - min + 1 }, (_, i) => {
        const day = min + i;
        return (
          <div className="relative h-full w-[88em] shrink-0" key={day}>
            <i className="absolute top-[5em] left-0 h-[25em] w-[2em] -translate-x-1/2 rounded-full bg-[#97949b]" />
            {day !== max && (
              <i className="absolute inset-x-[5em] top-[11em] h-[13em] bg-[repeating-linear-gradient(to_right,transparent_0_4em,#5c5862_4em_5em,transparent_5em_9.78em)]" />
            )}
            <span className="absolute top-[3.35em] left-0 -translate-x-1/2 text-[13em] leading-none text-[#d0cdd4]">
              {day > 0 ? day : day + 31}
            </span>
          </div>
        );
      })}
    </>
  );
});

function DayPickerControls({ scene, onToggle, onSelect }: { scene: Scene; onToggle: () => void; onSelect: (day: number) => void }) {
  const { open, day } = scene;
  const today = day === 6;
  const label = today ? "Today" : day > 0 ? `${day} Nov` : `${day + 31} Oct`;
  const drag = useRef<{ x: number; day: number; step: number } | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const clamp = (value: number) => Math.max(-1, Math.min(11, value));
  const hidden = "pointer-events-none scale-90 opacity-0 blur-[5em]";

  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute right-[32em] bottom-[52em] flex h-[51em] w-[98em] items-center justify-center rounded-full bg-linear-to-b from-white to-[#d4d2d0] text-black ${FADE} ${open || !today ? hidden : "delay-75"}`}
      >
        <Icon name="plus" className="size-[21em]" />
      </div>

      <div
        aria-hidden="true"
        className={`absolute bottom-[52em] left-0 flex h-[48em] gap-[11em] transition-[translate,filter,opacity] duration-[420ms] ease-[cubic-bezier(.22,.73,.16,1)] motion-reduce:transition-none ${today ? "translate-x-[159em]" : "translate-x-[218em]"} ${open ? "pointer-events-none -translate-y-[2em] opacity-0 blur-[5em]" : ""}`}
      >
        <span className={`${ROUND_BTN} size-[47em]`}>
          <Icon name="profile" className="size-[20.5em]" />
        </span>
        <span className={`${ROUND_BTN} size-[47em]`}>
          <Icon name="book" className="size-[23em]" />
        </span>
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={`${open ? "Close" : "Open"} date picker, ${label}`}
        className={`absolute bottom-[53em] left-1/2 z-10 flex h-[47em] items-center justify-center gap-[9em] rounded-full bg-[#1c1922] text-white transition-[translate,width] duration-[560ms] ease-[linear(0,.14_12%,.42_24%,.67_32%,.83_42%,.94_59%,.98_75%,1)] motion-reduce:transition-none ${FOCUS} ${open ? "-translate-x-1/2 -translate-y-[83em]" : today ? "translate-x-[calc(-50%-135em)]" : "translate-x-[calc(-50%-79em)]"} ${today ? "w-[116em]" : label.length > 5 ? "w-[120em]" : "w-[109em]"}`}
      >
        <Icon name="calendar" className="size-[20em] shrink-0" />
        <span className="inline-flex text-[18em] leading-tight font-semibold tracking-[-.01em]">
          <FlowText text={label} value={day} date />
        </span>
      </button>

      {(["past", "future"] as const).map((kind) => {
        const past = kind === "past";
        const active = past ? day < 6 : day > 6;
        return (
          <button
            key={kind}
            type="button"
            disabled={!active}
            aria-hidden={!active}
            aria-label="Return to Today"
            onClick={() => onSelect(6)}
            className={`absolute bottom-[54em] size-[43em] transition-[translate,opacity,scale,filter] duration-[480ms] ease-[cubic-bezier(.23,.74,.18,1)] motion-reduce:transition-none ${ROUND_BTN} ${FOCUS} ${active ? "" : hidden} ${open ? "-translate-y-[84em]" : ""} ${past && open ? "left-[377em]" : "left-[34em]"}`}
          >
            <Icon name="arrow" className={`size-[22em] ${past ? "" : "rotate-180"}`} />
          </button>
        );
      })}

      <div
        role="slider"
        aria-label="Report date"
        aria-valuemin={-1}
        aria-valuemax={11}
        aria-valuenow={day}
        aria-valuetext={label}
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          const rect = event.currentTarget.getBoundingClientRect();
          drag.current = { x: event.clientX, day, step: (rect.width * 88) / 388 };
          setPreview(day);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const next = clamp(drag.current.day + (drag.current.x - event.clientX) / drag.current.step);
          setPreview(next);
          const rounded = Math.round(next);
          if (rounded !== day) onSelect(rounded);
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          setPreview(null);
        }}
        onPointerUp={(event) => {
          const start = drag.current;
          if (start && Math.abs(start.x - event.clientX) < 4) {
            const rect = event.currentTarget.getBoundingClientRect();
            onSelect(clamp(day + Math.round((event.clientX - rect.left - rect.width / 2) / start.step)));
          }
          drag.current = null;
          setPreview(null);
        }}
        onKeyDown={(event) => {
          const delta = ({ ArrowLeft: day - 1, ArrowRight: day + 1, Home: -1, End: 11 } as Record<string, number>)[event.key];
          if (delta !== undefined) {
            event.preventDefault();
            onSelect(clamp(delta));
          }
          if (event.key === "Escape") {
            event.preventDefault();
            onToggle();
          }
        }}
        className={`absolute inset-x-[33em] bottom-[47em] h-[63em] touch-none overflow-hidden rounded-[4em] focus-visible:outline-2 focus-visible:outline-white ${FADE} ${open ? "cursor-ew-resize" : "pointer-events-none translate-y-[32em] opacity-0 blur-[4em]"}`}
      >
        <div className="absolute inset-0 mask-[linear-gradient(90deg,transparent,#000_26%,#000_74%,transparent)]" aria-hidden="true">
          <div
            style={{ "--track-x": `${(-1 - (preview ?? day)) * 88}em` } as React.CSSProperties}
            className={`absolute top-0 bottom-0 left-1/2 flex translate-x-(--track-x) ${preview === null ? "transition-transform duration-[430ms] ease-[cubic-bezier(.2,.8,.23,1.035)] motion-reduce:transition-none" : ""}`}
          >
            <Scale min={-1} max={11} />
          </div>
        </div>
        <i aria-hidden="true" className="absolute top-0 left-1/2 h-[35em] w-[4em] -translate-x-1/2 rounded-full bg-[#f1edf4]" />
      </div>
    </>
  );
}

const CARD = "rounded-[24em] bg-[#f4f0f8] px-[17em] py-[14em] dark:bg-[#1a171f]";
const numberFormat = new Intl.NumberFormat("en-US");

function Meta({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div className="flex h-[18em] items-center gap-[9em] text-[#696570] dark:text-[#aaa4b0]">
      <Icon name={icon} className="size-[16em]" />
      <span className="text-[14em] leading-none font-medium tracking-[.02em] uppercase">{children}</span>
    </div>
  );
}

function Amount({ label, amount, color }: { label: string; amount: number; color: string }) {
  return (
    <div className="flex h-[28em] items-center gap-[8em]">
      <span className={`size-[6em] rounded-full ${color}`} />
      <span className="text-[17em] leading-none font-medium tracking-[.012em]">{label}</span>
      <span className="ml-auto flex items-baseline gap-[.2em] text-[16em] leading-none text-[#66616e] dark:text-[#b8b2bf]">
        {numberFormat.format(amount)} ml
      </span>
    </div>
  );
}

function HydrationReport({ open }: { open: boolean }) {
  return (
    <div
      className={`absolute inset-x-[16em] top-[16em] bottom-[118em] overflow-hidden rounded-[34em] bg-[#fdfbf8] text-[#0c0910] transition-transform duration-[560ms] ease-[linear(0,.14_12%,.42_24%,.67_32%,.83_42%,.94_59%,.98_75%,1)] dark:bg-[#0f0c12] dark:text-[#f3eef6] motion-reduce:transition-none ${open ? "-translate-y-[82em]" : ""}`}
    >
      <div className="absolute inset-x-[17em] top-[562em]">
        <div className={`absolute inset-x-0 bottom-[calc(100%+19em)] h-[161em] ${CARD}`}>
          <Meta icon="bottle">Containers</Meta>
          <div className="relative mt-[12em] h-[100em] w-[50em] overflow-hidden bg-[#e6e4ec] [clip-path:polygon(0_0,100%_0,97%_36%,85%_64%,85%_100%,14%_100%,15%_65%,3%_36%)] dark:bg-[#2a2630]">
            <div className="absolute inset-x-[3%] top-[39%] bottom-[6%] rounded-b-[5em] bg-linear-to-b from-[#167af2] to-[#199cea]" />
          </div>
        </div>

        <div className={CARD}>
          <Meta icon="calendar">Daily goal</Meta>
          <div className="mt-[12em] flex h-[49em] -translate-y-[2em] items-baseline gap-[6em] font-semibold">
            <span className="text-[42em] leading-none tracking-[-.01em]">3,410</span>
            <span className="text-[27em] leading-none font-bold tracking-[-.015em]">ml</span>
          </div>
          <div className="relative h-[21em] text-[#18131b] dark:text-[#ddd6e2]">
            <div className="-translate-y-[.1em] text-[17em] leading-tight font-medium tracking-[.022em]">
              9% higher than your base goal.
            </div>
          </div>
          <div className="mt-[14em] mb-[5em] grid h-[6em] grid-cols-[3129fr_268fr_14fr] gap-[8em]">
            <i className="min-w-0 rounded-full bg-[#0c0810] dark:bg-[#ded7e4]" />
            <i className="min-w-0 rounded-full bg-[#55bf65]" />
            <i className="min-w-0 rounded-full bg-[#9c9791]" />
          </div>
          <Amount label="Base goal" amount={3129} color="bg-[#100c16] dark:bg-[#ded7e4]" />
          <Amount label="Exercise" amount={268} color="bg-[#55b56e]" />
          <Amount label="Caffeine" amount={14} color="bg-[#99968e]" />
        </div>
      </div>
    </div>
  );
}

const MASK = "mask-[linear-gradient(to_bottom,transparent,#0003_3%,#000b_8%,black_13%)]";

function Phone({ scene, children }: { scene: Scene; children?: React.ReactNode }) {
  return (
    <div
      className="absolute bottom-[4em] left-1/2 h-[956em] w-[454em] origin-bottom -translate-x-1/2 rounded-[73em] bg-[#030104] shadow-[20em_0_32em_-8em_rgb(41_48_64/0.34)]"
      style={{ fontFamily: "var(--font-sf-rounded), ui-rounded, system-ui, sans-serif" }}
    >
      <HydrationReport open={scene.open} />
      {children}
      <div aria-hidden="true" className="absolute bottom-[24em] left-1/2 h-[6em] w-[150em] -translate-x-1/2 rounded-full bg-[#d0cdd1]" />
    </div>
  );
}

export function HydrationTimeline() {
  const [scene, setScene] = useState<Scene>(INITIAL);
  const latest = useRef<Scene>(INITIAL);
  const lastSound = useRef(0);

  return (
    <section
      aria-label="Hydration timeline"
      className="[container-type:inline-size] relative isolate h-[266px] w-[266px] overflow-hidden font-sans select-none"
    >
      <div className={`absolute inset-0 text-[.174825175cqw] ${MASK}`}>
        <Phone scene={scene}>
          <DayPickerControls
            scene={scene}
            onSelect={(day) => {
              const previous = latest.current;
              if (previous.day === day) return;
              const now = performance.now();
              if (now - lastSound.current >= 70) {
                playSound("select", { emphasis: "subtle", direction: day > previous.day ? "forward" : "back" });
                lastSound.current = now;
              }
              const next = { ...previous, day };
              latest.current = next;
              setScene(next);
            }}
            onToggle={() => {
              const previous = latest.current;
              playSound("select", { emphasis: "subtle", direction: previous.open ? "back" : "forward" });
              const next = { ...previous, open: !previous.open };
              latest.current = next;
              setScene(next);
            }}
          />
        </Phone>
      </div>
    </section>
  );
}

export function HydrationTimelinePreview() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="[container-type:size] relative aspect-[572/520] h-[95%] max-w-full overflow-hidden">
        <div className={`absolute inset-0 text-[min(.174825cqw,.192308cqh)] ${MASK}`}>
          <Phone scene={{ ...INITIAL, open: true }}>
            <div className="absolute bottom-[136em] left-1/2 flex -translate-x-1/2 items-center gap-[9em] rounded-full bg-[#1c1922] px-[18em] py-[9em] text-white">
              <Icon name="calendar" className="size-[20em]" />
              <span className="text-[18em] font-semibold tracking-[-.01em]">Today</span>
            </div>
            <div className="absolute inset-x-[40em] bottom-[84em] h-[14em] bg-[repeating-linear-gradient(to_right,transparent_0_8em,#67636d_8em_9em)] mask-[linear-gradient(90deg,transparent,black,transparent)]" />
            <i className="absolute bottom-[75em] left-1/2 h-[34em] w-[4em] rounded-full bg-white" />
          </Phone>
        </div>
      </div>
    </div>
  );
}
