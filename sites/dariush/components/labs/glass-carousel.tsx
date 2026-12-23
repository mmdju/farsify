"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { playSound } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Glass Carousel - a draggable row of glass orbs.
 * Orbs are sprites in two sprite-sheets; a canvas draws the bent glass
 * reflections on top of the moving DOM row.
 * ------------------------------------------------------------------ */

const ITEMS = [
  { art: "bg-[url('/images/glass-orbs.webp')] bg-[length:500%_auto] bg-[position:0%_50%]", neck: "bg-[position:0%_50%]" },
  { art: "bg-[url('/images/glass-orbs.webp')] bg-[length:500%_auto] bg-[position:25%_50%]", neck: "bg-[position:16.6667%_50%]" },
  { art: "bg-[url('/images/glass-orbs.webp')] bg-[length:500%_auto] bg-[position:50%_50%]", neck: "bg-[position:33.3333%_50%]" },
  { art: "bg-[url('/images/glass-orbs.webp')] bg-[length:500%_auto] bg-[position:75%_50%]", neck: "bg-[position:50%_50%]" },
  { art: "bg-[url('/images/glass-orbs.webp')] bg-[length:500%_auto] bg-[position:100%_50%]", neck: "bg-[position:66.6667%_50%]" },
  { art: "bg-[url('/images/glass-orbs-nature.webp')] bg-[length:240%_auto] bg-[position:6%_50%]", neck: "bg-[position:83.3333%_50%]" },
  { art: "bg-[url('/images/glass-orbs-nature.webp')] bg-[length:240%_auto] bg-[position:92%_50%]", neck: "bg-[position:100%_50%]" },
];

const STEP = 88;
const TOTAL = ITEMS.length * STEP;
const START = 89 - (ITEMS.length + 5) * STEP;

const wrap = (x: number) => START + ((((x - START) % TOTAL) + TOTAL) % TOTAL);
const edgeFade = (x: number) => {
  const t = Math.min(1, Math.max(0, (58 - x) / 30));
  return t * t * (3 - t * 2);
};
const scaleAt = (x: number) => 0.64 + Math.max(0, 1 - Math.abs(x - 130) / 95) ** 1.6 * 0.4;

function CarouselItem({ index, x, glassReady }: { index: number; x: any; glassReady: boolean }) {
  const item = ITEMS[index % ITEMS.length];
  const position = useTransform(x, (v: number) => v + index * STEP + 41);
  const scale = useTransform(position, scaleAt);
  const opacity = useTransform(position, (v: number) => (glassReady && edgeFade(Math.min(v, 260 - v)) > 0 ? 0 : 1));

  return (
    <span className="relative grid size-[82px] shrink-0 place-items-center">
      <motion.span className={`relative size-[82px] ${item.art}`} style={{ scale, opacity }} />
    </span>
  );
}

function CarouselTrack({ x, glassReady }: { x: any; glassReady: boolean }) {
  return (
    <motion.div className="flex w-max items-center" style={{ x }}>
      {Array.from({ length: ITEMS.length * 3 }, (_, i) => (
        <span className="mr-[6px]" key={i}>
          <CarouselItem index={i} x={x} glassReady={glassReady} />
        </span>
      ))}
    </motion.div>
  );
}

/** Canvas layer: draws the curved glass refraction over the row. */
function GlassCanvas({ x, onReady }: { x: any; onReady: (v: boolean) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(dpr * 260);
    canvas.height = Math.round(dpr * 108);
    ctx.scale(dpr, dpr);

    Promise.all(
      ["/images/glass-orbs.webp", "/images/glass-orbs-nature.webp"].map((src) => {
        const img = new Image();
        img.src = src;
        return img.decode().then(() => img);
      })
    )
      .then(([orbs, nature]) => {
        if (cancelled) return;
        const tiles = ITEMS.map((_, i) => {
          const c = document.createElement("canvas");
          c.width = c.height = 246;
          const g = c.getContext("2d")!;
          const img = i < 5 ? orbs : nature;
          const width = (i < 5 ? 5 : 2.4) * 82;
          const height = (width * img.height) / img.width;
          g.scale(3, 3);
          g.drawImage(
            img,
            (82 - width) * (i < 5 ? i / 4 : i === 5 ? 0.06 : 0.92),
            (82 - height) / 2,
            width,
            height
          );
          return c;
        });

        const draw = () => {
          ctx.clearRect(0, 0, 260, 108);
          for (let i = 0; i < ITEMS.length * 3; i++) {
            const at = x.get() + i * STEP + 41;
            if (at < -42 || at > 302) continue;
            const flipped = at > 130;
            const edge = flipped ? 260 - at : at;
            const fade = edgeFade(edge);
            if (!fade || edge < -42) continue;

            const half = scaleAt(at) * 41;
            const from = (edge - half) * (1 - fade) - fade * 9;
            const to = edge + half;
            if (to <= 0) continue;

            ctx.save();
            if (flipped) {
              ctx.translate(260, 0);
              ctx.scale(-1, 1);
            }
            const alpha = Math.min(1, to / 12);
            ctx.globalAlpha = alpha * alpha * (3 - alpha * 2);
            ctx.save();
            ctx.translate(0, 54);
            ctx.scale(1, half / 10);
            const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 11);
            glow.addColorStop(0, `rgba(68, 199, 255, ${fade * 0.6})`);
            glow.addColorStop(0.5, `rgba(88, 128, 255, ${fade * 0.24})`);
            glow.addColorStop(1, "rgba(98, 155, 255, 0)");
            ctx.fillStyle = glow;
            ctx.fillRect(0, -11, 11, 22);
            ctx.restore();

            for (let p = Math.max(0, from); p < to; p += 1) {
              const past = p >= edge;
              const t = Math.min(1, Math.max(0, (p - from) / (edge - from)));
              const u = past ? (p - edge) / half : -(1 - t) * (1 - fade * 0.62);
              const dx = 41 + u * 41;
              if (dx < 0 || dx >= 82) continue;
              const bend = Math.sqrt(Math.max(0.001, 1 - u * u));
              const shade = 1 - Math.sin(Math.PI * t) ** 2 * 0.64 + (1 - t) ** 6 * 0.14;
              const h = past ? half * 2 : half * 2 * (1 + fade * (shade / bend - 1));
              const sx = flipped ? 82 - dx : dx;
              const w = Math.min(0.65, 82 - sx);
              if (w <= 0) continue;
              ctx.drawImage(tiles[i % ITEMS.length], sx * 3, 0, w * 3, 246, p, 54 - h / 2, 1.12, h);
            }

            ctx.globalCompositeOperation = "source-atop";
            const rim = ctx.createLinearGradient(0, 0, 15, 0);
            rim.addColorStop(0, `rgba(58, 216, 255, ${fade * 0.7})`);
            rim.addColorStop(0.35, `rgba(95, 116, 255, ${fade * 0.35})`);
            rim.addColorStop(1, "rgba(111, 92, 255, 0)");
            ctx.fillStyle = rim;
            ctx.fillRect(0, 0, Math.min(15, to), 108);
            ctx.restore();
          }
        };

        draw();
        onReady(true);
        unsubscribe = x.on("change", draw);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [x, onReady]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-[108px] w-[260px]" />;
}

export function GlassCarousel({ staticPreview = false }: { staticPreview?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(START);
  const reduceMotion = useReducedMotion() === true;

  const [visible, setVisible] = useState(true);
  const [grabbing, setGrabbing] = useState(false);
  const [glassReady, setGlassReady] = useState(false);
  const [dragging, setDragging] = useState(false);

  const drag = useRef({ active: false, x: 0, time: 0, velocity: 0 });
  const velocity = useRef(0);
  const resumeAt = useRef(0);
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  const lastIndex = useRef(5);
  const lastX = useRef(START);
  const lastPlay = useRef(-Infinity);
  const startAt = useRef<number | null>(null);
  const input = useRef<"pointer" | "keyboard" | null>(null);

  useEffect(() => {
    if (staticPreview || !containerRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "80px" });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [staticPreview]);

  useMotionValueEvent(x, "change", (value: number) => {
    if (staticPreview) return;
    let delta = value - lastX.current;
    lastX.current = value;
    if (delta > TOTAL / 2) delta -= TOTAL;
    else if (delta < -TOTAL / 2) delta += TOTAL;

    const index = ((Math.round((START - value) / STEP) % ITEMS.length) + ITEMS.length) % ITEMS.length;
    if (index === lastIndex.current) return;
    lastIndex.current = index;
    if (!input.current) return;
    const now = performance.now();
    if (now - lastPlay.current < 50) return;
    lastPlay.current = now;
    playSound("select", { emphasis: "subtle", direction: delta < 0 ? "forward" : "back" });
  });

  // Inertia + idle auto-scroll, driven by rAF.
  useEffect(() => {
    if (staticPreview) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = Math.min(now - last, 48);
      last = now;
      if (!visible) {
        raf = requestAnimationFrame(tick);
        return;
      }
      // startup time used for the gentle initial push
      if (startAt.current === null) startAt.current = now;
      if (drag.current.active || reduceMotion) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const dt = delta / 1000;
      if (Math.abs(velocity.current) > 1) {
        x.set(wrap(x.get() + velocity.current * dt));
        velocity.current *= Math.exp(-delta / 380);
        raf = requestAnimationFrame(tick);
        return;
      }
      if (velocity.current !== 0 && input.current === "pointer") input.current = null;
      velocity.current = 0;
      if (now < resumeAt.current) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const snap = Math.sin((Math.PI * ((((START - x.get()) % STEP) + STEP) % STEP)) / STEP) ** 2;
      const kick = Math.exp(-(now - startAt.current) / 1000) * 150;
      x.set(wrap(x.get() - (36 + snap * 140 + kick) * dt));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [x, visible, reduceMotion, staticPreview]);

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    velocity.current =
      e.timeStamp - drag.current.time < 90 ? Math.max(-360, Math.min(360, drag.current.velocity)) : 0;
    drag.current.active = false;
    if (e.type === "pointercancel" || reduceMotion || Math.abs(velocity.current) <= 1) input.current = null;
    resumeAt.current = performance.now() + 280;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  }

  return (
    <div
      ref={containerRef}
      className="relative isolate h-[432px] w-[274px] overflow-hidden rounded-t-[38px] border border-[color-mix(in_oklab,var(--foreground)_10%,var(--card))] bg-[color-mix(in_oklab,var(--card)_60%,var(--muted))] [mask-image:linear-gradient(to_bottom,#000_0%,#000_79%,rgb(0_0_0_/_96%)_83%,rgb(0_0_0_/_78%)_88%,rgb(0_0_0_/_38%)_94%,transparent_100%)] p-1.5 shadow-[inset_0_1px_1px_var(--card),0_0_0_1px_color-mix(in_oklab,var(--card)_70%,transparent)]"
    >
      <section
        aria-label="Glass image carousel"
        className="relative h-[570px] w-[260px] overflow-hidden rounded-t-[31px] bg-card text-card-foreground shadow-[0_0_0_1px_color-mix(in_oklab,var(--foreground)_9%,transparent),0_1px_0_1px_var(--card)]"
      >
        <span
          aria-hidden="true"
          className="absolute top-[12px] left-1/2 h-[3px] w-[26px] -translate-x-1/2 rounded-full bg-foreground/[0.08] shadow-[inset_0_1px_1px_#0000000a]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-5 top-[22px] z-[1] flex items-center justify-between text-[9px] leading-none font-semibold tracking-[-0.025em] text-card-foreground"
        >
          <span>9:41</span>
          <svg width="40" height="10" viewBox="0 0 40 10" fill="none">
            <path d="M1 8V7M3.5 8V5.5M6 8V3.5M8.5 8V1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M15 3.5a5 5 0 0 1 7 0M16.5 5a3 3 0 0 1 4 0M18 6.5a.8.8 0 0 1 1 0" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <rect x="28" y="2" width="10" height="6" rx="1.6" stroke="currentColor" strokeWidth=".8" />
            <rect x="29.3" y="3.3" width="7.4" height="3.4" rx=".6" fill="currentColor" />
            <path d="M39.2 4v2" stroke="currentColor" strokeWidth=".8" strokeLinecap="round" />
          </svg>
        </div>
        <header className="absolute top-[100px] left-[20px] flex items-center gap-[5px] text-[10px] leading-none tracking-[-0.03em]">
          <span className="rounded-full bg-secondary px-[5px] py-[3px] text-secondary-foreground">LAB</span>
          <h2 className="font-medium">Glass in motion</h2>
        </header>
        <div
          role="group"
          aria-label="Abstract glass images. Drag horizontally or use the arrow keys to explore."
          tabIndex={0}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || e.button === 0) {
              animation.current?.stop();
              animation.current = null;
              input.current = "pointer";
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { active: true, x: e.clientX, time: e.timeStamp, velocity: 0 };
              velocity.current = 0;
              setDragging(true);
            }
          }}
          onPointerMove={(e) => {
            if (!drag.current.active) return;
            const dx = e.clientX - drag.current.x;
            const dt = Math.max(e.timeStamp - drag.current.time, 1);
            x.set(wrap(x.get() + dx));
            drag.current.velocity = drag.current.velocity * 0.35 + (dx / dt) * 650;
            drag.current.x = e.clientX;
            drag.current.time = e.timeStamp;
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            animation.current?.stop();
            velocity.current = 0;
            resumeAt.current = performance.now() + 600;
            const dir = e.key === "ArrowLeft" ? -1 : 1;
            input.current = "keyboard";
            animation.current = animate(x, x.get() + dir * STEP, {
              duration: reduceMotion ? 0 : 0.45,
              ease: [0.22, 1, 0.36, 1],
              onComplete: () => {
                x.set(wrap(x.get()));
                animation.current = null;
                if (input.current === "keyboard") input.current = null;
              },
            });
          }}
          className={`absolute inset-x-0 top-[166px] flex h-[108px] touch-pan-y items-center overflow-hidden outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-ring ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        >
          <CarouselTrack x={x} glassReady={glassReady} />
          <GlassCanvas x={x} onReady={setGlassReady} />
        </div>
        <div className="absolute inset-x-[20px] bottom-[180px]">
          <p className="max-w-[218px] text-[9px] leading-[1.23] tracking-[-0.025em]">
            A row of glass objects that bends the light as it moves.
          </p>
          <p className="mt-[20px] max-w-[216px] text-[9px] leading-[1.23] tracking-[-0.025em] text-muted-foreground/65">
            Drag it with a pointer, or use the arrow keys. Let go and it settles on the nearest object.
          </p>
        </div>
        <span className="absolute bottom-[33px] left-[20px] rounded-full bg-secondary px-[8px] py-[3px] text-[8px] leading-none text-muted-foreground">
          Drag · arrow keys
        </span>
      </section>
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 left-0 z-[2] h-[86px]">
        <span className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000)] backdrop-blur-[6px]" />
      </div>
    </div>
  );
}

export function GlassCarouselPreview() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center overflow-hidden bg-muted">
      <div className="relative h-[268px] w-[170px]">
        <div className="absolute top-0 left-1/2 h-[432px] w-[274px] origin-top -translate-x-1/2 scale-[0.62]">
          <GlassCarousel staticPreview />
        </div>
      </div>
    </div>
  );
}
