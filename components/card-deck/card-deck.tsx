"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import "./card-deck.css";

const STAGE_X = 30;
const STAGE_Y = 24;

export type CardSwapCard = {
  id?: string;
  title: string;
  src: string;
  alt?: string;
};

export type CardSwapProps = {
  cards?: CardSwapCard[];
  width?: number;
  height?: number;
  cardWidth?: number;
  cardHeight?: number;
  stepX?: number;
  stepY?: number;
  stepZ?: number;
  skew?: number;
  cardRadius?: number;
  perspective?: number;
  duration?: number;
  auto?: boolean;
  every?: number;
  draggable?: boolean;
  pauseOnHover?: boolean;
  onChange?: (card: CardSwapCard, index: number) => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};

const svg = (markup: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 480" preserveAspectRatio="xMidYMid slice">${markup}</svg>`,
  )}`;

const SAMPLE_CARDS: CardSwapCard[] = [
  {
    id: "mount",
    title: "کوهستان",
    src: svg(
      `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a52"/><stop offset="0.45" stop-color="#a8466c"/><stop offset="0.72" stop-color="#f28a5b"/><stop offset="1" stop-color="#ffd392"/></linearGradient></defs><rect width="380" height="480" fill="url(#a)"/><circle cx="272" cy="182" r="44" fill="#ffe6b0" opacity="0.95"/><path d="M0 316L86 208 158 292 226 224 306 318 380 250V480H0Z" fill="#5b2d5f"/><path d="M0 366L74 292 148 358 232 288 306 354 380 300V480H0Z" fill="#3c1f4a"/><path d="M0 420L118 350 204 408 286 352 380 402V480H0Z" fill="#1e1231"/>`,
    ),
  },
  {
    id: "bloom",
    title: "شکوفه",
    src: svg(
      `<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3ee"/><stop offset="0.55" stop-color="#ffb1cf"/><stop offset="1" stop-color="#ff86ae"/></linearGradient><radialGradient id="b" cx="0.5" cy="0.35" r="0.75"><stop offset="0" stop-color="#fff4f8"/><stop offset="0.6" stop-color="#ff86b2"/><stop offset="1" stop-color="#f04f88"/></radialGradient><radialGradient id="c" cx="0.5" cy="0.35" r="0.75"><stop offset="0" stop-color="#fff0d6"/><stop offset="1" stop-color="#ff9a6b"/></radialGradient></defs><rect width="380" height="480" fill="url(#a)"/><path d="M30 480C70 380 105 310 152 236" fill="none" stroke="#2f8f72" stroke-width="16" stroke-linecap="round"/><path d="M120 330C86 318 68 290 62 252C100 262 122 288 130 316Z" fill="#3aa583"/><path d="M360 480C330 400 302 344 268 292" fill="none" stroke="#2f8f72" stroke-width="14" stroke-linecap="round"/><path d="M312 364C340 344 352 318 356 286C322 300 302 326 298 350Z" fill="#3aa583"/><ellipse cx="200" cy="150" rx="44" ry="70" fill="url(#b)"/><ellipse cx="200" cy="302" rx="44" ry="70" fill="url(#b)"/><ellipse cx="124" cy="226" rx="70" ry="44" fill="url(#b)"/><ellipse cx="276" cy="226" rx="70" ry="44" fill="url(#b)"/><ellipse cx="146" cy="172" rx="48" ry="60" fill="url(#b)" transform="rotate(-45 146 172)"/><ellipse cx="254" cy="172" rx="48" ry="60" fill="url(#b)" transform="rotate(45 254 172)"/><ellipse cx="146" cy="280" rx="48" ry="60" fill="url(#b)" transform="rotate(45 146 280)"/><ellipse cx="254" cy="280" rx="48" ry="60" fill="url(#b)" transform="rotate(-45 254 280)"/><circle cx="200" cy="226" r="38" fill="#ffd166"/><circle cx="200" cy="226" r="20" fill="#f6b53d"/><circle cx="56" cy="96" r="34" fill="url(#c)"/><circle cx="330" cy="120" r="22" fill="url(#c)"/><circle cx="306" cy="70" r="12" fill="#fff4f8" opacity="0.8"/><circle cx="86" cy="168" r="10" fill="#fff4f8" opacity="0.75"/>`,
    ),
  },
  {
    id: "peak",
    title: "قله",
    src: svg(
      `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071a31"/><stop offset="0.45" stop-color="#0f3a5b"/><stop offset="0.78" stop-color="#4f9fb8"/><stop offset="1" stop-color="#c8eef0"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fcff"/><stop offset="1" stop-color="#b9dfec"/></linearGradient></defs><rect width="380" height="480" fill="url(#a)"/><circle cx="96" cy="106" r="30" fill="#f2fbff"/><circle cx="96" cy="106" r="44" fill="#cfe9f5" opacity="0.18"/><g fill="#e8f6ff"><circle cx="188" cy="70" r="2.5"/><circle cx="250" cy="48" r="2"/><circle cx="318" cy="92" r="2.5"/><circle cx="290" cy="150" r="2"/><circle cx="150" cy="128" r="1.8"/><circle cx="340" cy="176" r="1.8"/><circle cx="52" cy="190" r="2"/></g><path d="M0 340L88 254 166 320 236 270 300 328 380 278V480H0Z" fill="#13405e"/><path d="M22 480L190 132L282 290 330 236 380 322V480Z" fill="#235c7c"/><path d="M190 132L244 236 216 222 198 252 178 214 142 230Z" fill="url(#b)"/><path d="M0 480V392L96 338 188 398 282 342 380 400V480Z" fill="#0b2a42"/><path d="M0 480V430L110 392 220 442 320 398 380 428V480Z" fill="#071d31"/>`,
    ),
  },
  {
    id: "wings",
    title: "پروانه",
    src: svg(
      `<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c3040"/><stop offset="0.55" stop-color="#17727d"/><stop offset="1" stop-color="#f2b06b"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd166"/><stop offset="0.55" stop-color="#ff8c42"/><stop offset="1" stop-color="#e85d2a"/></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3a1"/><stop offset="1" stop-color="#ff9d5c"/></linearGradient></defs><rect width="380" height="480" fill="url(#a)"/><circle cx="316" cy="84" r="40" fill="#ffe0a8" opacity="0.22"/><circle cx="70" cy="402" r="64" fill="#0b2533" opacity="0.45"/><path d="M186 232C130 148 62 128 48 180C36 226 94 292 186 276Z" fill="url(#b)"/><path d="M194 232C250 148 318 128 332 180C344 226 286 292 194 276Z" fill="url(#b)"/><path d="M184 282C138 292 92 338 106 382C120 424 176 388 190 314Z" fill="url(#c)"/><path d="M196 282C242 292 288 338 274 382C260 424 204 388 190 314Z" fill="url(#c)"/><path d="M118 182C102 206 106 234 128 252C140 222 136 198 118 182Z" fill="#0f4959" opacity="0.55"/><path d="M262 182C278 206 274 234 252 252C240 222 244 198 262 182Z" fill="#0f4959" opacity="0.55"/><ellipse cx="160" cy="352" rx="18" ry="12" fill="#0f5f74" opacity="0.5" transform="rotate(-30 160 352)"/><ellipse cx="220" cy="352" rx="18" ry="12" fill="#0f5f74" opacity="0.5" transform="rotate(30 220 352)"/><rect x="182" y="206" width="16" height="128" rx="8" fill="#152232"/><circle cx="190" cy="202" r="14" fill="#152232"/><path d="M184 192C174 174 160 164 146 160M196 192C206 174 220 164 234 160" fill="none" stroke="#152232" stroke-width="4" stroke-linecap="round"/>`,
    ),
  },
];

type Drag = {
  id: string;
  real: boolean;
  pid: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  t: number;
  started: boolean;
};

type State = {
  hover: boolean;
  focus: boolean;
  drag: Drag | null;
};

export function CardSwap({
  cards = SAMPLE_CARDS,
  width = 360,
  height = 350,
  cardWidth = 196,
  cardHeight = 246,
  stepX = 34,
  stepY = 26,
  stepZ = 70,
  skew = 6,
  cardRadius = 20,
  perspective = 1000,
  duration = 600,
  auto = false,
  every = 2.5,
  draggable = true,
  pauseOnHover = true,
  onChange,
  ariaLabel = "پشتهٔ کارت‌ها",
  className,
  style,
}: CardSwapProps = {}) {
  const entries = cards.map((card, index) => ({
    card,
    index,
    key: card.id ?? `card-${index}`,
  }));
  const cardKey = entries.map((entry) => entry.key).join("\u0000");
  const entryByKey = new Map(entries.map((entry) => [entry.key, entry]));

  const [order, setOrder] = useState<string[]>(() =>
    cards.map((card, index) => card.id ?? `card-${index}`),
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef(1);
  const els = useRef<Record<string, HTMLDivElement | null>>({});
  const st = useRef<State>({ hover: false, focus: false, drag: null });
  const unhook = useRef(() => {});
  const swapRef = useRef<() => void>(() => {});

  useEffect(() => {
    setOrder((prev) => {
      const keys = cardKey ? cardKey.split("\u0000") : [];
      const next = prev.filter((key) => keys.includes(key));
      for (const key of keys) if (!next.includes(key)) next.push(key);
      return next.length === prev.length && next.every((key, i) => key === prev[i])
        ? prev
        : next;
    });
  }, [cardKey]);

  const w = Math.max(1, width);
  const h = Math.max(1, height);
  const cw = Math.max(1, cardWidth);
  const ch = Math.max(1, cardHeight);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const frame = frameRef.current;
    if (!root || !frame) return;
    const fit = () => {
      const next = Math.min(1, root.clientWidth / w);
      scaleRef.current = next > 0 ? next : 1;
      frame.style.transform = `scale(${scaleRef.current})`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(root);
    return () => observer.disconnect();
  }, [w]);

  const settle = () => {
    for (const el of Object.values(els.current)) {
      if (el) {
        el.style.transition = "";
        el.style.transform = "";
      }
    }
  };

  const swap = () => {
    settle();
    if (order.length < 2) return;
    const nextKey = order[1];
    setOrder((o) => (o.length > 1 ? [...o.slice(1), o[0]] : o));
    const entry = entryByKey.get(nextKey);
    if (entry) onChange?.(entry.card, entry.index);
  };

  swapRef.current = swap;

  useEffect(() => () => unhook.current(), []);

  useEffect(() => {
    const root = rootRef.current;
    const active = document.activeElement;
    if (!root || !(active instanceof HTMLElement) || !root.contains(active)) return;
    if (!active.classList.contains("csw-card")) return;
    const frontEl = els.current[order[0]];
    if (frontEl && active !== frontEl) frontEl.focus({ preventScroll: true });
  }, [order]);

  const slot = (k: number) =>
    `translate3d(${k * stepX}px, ${-k * stepY}px, ${-k * stepZ}px) skewY(${skew}deg)`;

  const grab = (
    e: ReactPointerEvent<HTMLDivElement>,
    id: string,
    front: boolean,
  ) => {
    if (!draggable) return;
    const s = st.current;
    if (s.drag && e.nativeEvent.isTrusted && !s.drag.real) {
      unhook.current();
      s.drag = null;
      settle();
    }
    if (!front || s.drag || e.button !== 0) return;
    const el = e.currentTarget;
    try {
      el.setPointerCapture(e.pointerId);
    } catch {}
    s.drag = {
      id,
      real: e.nativeEvent.isTrusted,
      pid: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      dx: 0,
      dy: 0,
      t: performance.now(),
      started: false,
    };
    el.style.transition = "none";
    const rub = (d: number) => 160 * Math.tanh(d / 160);
    const mine = (ev: PointerEvent) =>
      !!s.drag && ev.pointerId === s.drag.pid && ev.isTrusted === s.drag.real;
    const mv = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      d.dx = ev.clientX - d.x;
      d.dy = ev.clientY - d.y;
      if (!d.started) {
        if (Math.hypot(d.dx, d.dy) < 5) return;
        d.started = true;
      }
      const sc = scaleRef.current || 1;
      const x = rub(d.dx / sc);
      const y = rub(d.dy / sc);
      el.style.transform = `${slot(0)} translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(x * 0.05).toFixed(2)}deg)`;
    };
    const up = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      s.drag = null;
      unhook.current();
      const far = Math.hypot(d.dx, d.dy);
      const quick = far / Math.max(1, performance.now() - d.t) > 0.6;
      if (
        ev.type !== "pointercancel" &&
        ev.type !== "lostpointercapture" &&
        (far < 6 || far > 70 || (quick && far > 24))
      ) {
        swapRef.current();
        return;
      }
      settle();
    };
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    el.addEventListener("lostpointercapture", up);
    unhook.current = () => {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      el.removeEventListener("lostpointercapture", up);
      try {
        if (el.hasPointerCapture(e.pointerId)) {
          el.releasePointerCapture(e.pointerId);
        }
      } catch {}
      unhook.current = () => {};
    };
  };

  useEffect(() => {
    if (!auto) return;
    const seconds = Number.isFinite(every) ? Math.max(1.5, every) : 2.5;
    const id = window.setInterval(() => {
      if (
        (!pauseOnHover || !st.current.hover) &&
        !st.current.focus &&
        !st.current.drag &&
        !document.hidden
      ) {
        swapRef.current();
      }
    }, seconds * 1000);
    return () => window.clearInterval(id);
  }, [auto, every, pauseOnHover, order]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>, front: boolean) => {
    if (!front) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      swap();
    }
  };

  const rootStyle = {
    width: `min(${w}px, 100%)`,
    aspectRatio: `${w} / ${h}`,
    "--csw-ox": `${w / 2 - STAGE_X}px`,
    "--csw-oy": `${ch + STAGE_Y - h / 2}px`,
    "--csw-r": `${Math.max(0, cardRadius)}px`,
    "--csw-persp": `${Math.max(1, perspective)}px`,
    "--csw-dur": `${Math.max(0, duration)}ms`,
    "--csw-stage-x": `${STAGE_X}px`,
    "--csw-stage-y": `${STAGE_Y}px`,
    ...style,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={className ? `csw ${className}` : "csw"}
      style={rootStyle}
      role="group"
      aria-label={ariaLabel}
      onPointerEnter={() => {
        st.current.hover = true;
      }}
      onPointerLeave={() => {
        st.current.hover = false;
      }}
      onFocus={() => {
        st.current.focus = true;
      }}
      onBlur={() => {
        st.current.focus = false;
      }}
    >
      <div
        ref={frameRef}
        className="csw-frame"
        style={{ width: w, height: h }}
      >
        <div className="csw-stage" style={{ width: cw, height: ch }}>
          {entries.map(({ card, key }) => {
            const idx = order.indexOf(key);
            const k = idx === -1 ? order.length : idx;
            const front = k === 0;
            return (
              <div
                key={key}
                ref={(el) => {
                  els.current[key] = el;
                }}
                className="csw-card"
                data-front={front || undefined}
                data-draggable={front && draggable ? "" : undefined}
                role={front ? "button" : undefined}
                tabIndex={front ? 0 : -1}
                aria-hidden={!front || undefined}
                aria-label={front ? `${card.title} — بفرست به پشت` : undefined}
                style={{
                  zIndex: entries.length - k,
                  ["--csw-t" as string]: slot(k),
                }}
                onPointerDown={(e) => grab(e, key, front)}
                onKeyDown={(e) => onKeyDown(e, front)}
                onClick={front && !draggable ? () => swap() : undefined}
              >
                <img
                  className="csw-photo"
                  src={card.src}
                  alt={card.alt ?? ""}
                  draggable={false}
                />
                <div className="csw-tag">{card.title}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CardSwap;
