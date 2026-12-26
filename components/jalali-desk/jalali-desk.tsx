"use client";
import { useState, useRef, useId, useLayoutEffect, useEffect, type KeyboardEvent } from "react";
import "./jalali-desk.css";

export type JalaliDeskProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (date: string) => void;
  timeZone?: string;
  showGregorian?: boolean;
  animateLandscape?: boolean;
  showSoundToggle?: boolean;
  showHint?: boolean;
  className?: string;
  ariaLabel?: string;
};

type Context = CanvasRenderingContext2D;
type Paint = string | CanvasGradient;
const day = 86400000;
const toFaDigits = (n: number | string) => String(n).replace(/\d/g, (c) => "۰۱۲۳۴۵۶۷۸۹"[Number(c)]);
const format = (lang: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(lang, { timeZone: "UTC", ...options });
const persian = format("fa-IR-u-ca-persian-nu-latn", {
  day: "numeric",
  year: "numeric",
  month: "long",
  weekday: "long",
});
const greg = format("en-GB", { day: "numeric", year: "numeric", month: "long" });
function parts(d: number): Record<string, string> {
  return Object.fromEntries(persian.formatToParts(d * day).map((p) => [p.type, p.value]));
}
function full(d: number) {
  const p = parts(d);
  return toFaDigits(p.weekday + " " + p.day + " " + p.month + " " + p.year);
}
function todayIn(timeZone: string) {
  const p = Object.fromEntries(
    format("en-US", { timeZone, year: "numeric", month: "numeric", day: "numeric" })
      .formatToParts()
      .map((p) => [p.type, p.value]),
  );
  return Date.UTC(+p.year, +p.month - 1, +p.day) / day;
}
const iso = (d: number) => new Date(d * day).toISOString().slice(0, 10);
function parseDate(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
  const d = Date.parse(value) / day;
  if (Number.isFinite(d) && iso(d) === value) return d;
}
const first = (d: number) => d - Number(parts(d).day) + 1,
  weekday = (d: number) => (new Date(d * day).getUTCDay() + 1) % 7;
const end = (d: number) => first(first(d) + 31) - 1;
function adjacent(d: number, sign: number) {
  const start = sign > 0 ? end(d) + 1 : first(first(d) - 1);
  return Math.min(start + d - first(d), end(start));
}

const W = 360,
  H = 432,
  S = 2.5,
  TAU = Math.PI * 2;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  mix = (a: number, b: number, t: number) => a + (b - a) * t;
function random(seed: number) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
function surface(w: number, h: number, node = document.createElement("canvas"), scale = S) {
  node.width = Math.round(w * scale);
  node.height = Math.round(h * scale);
  const c = node.getContext("2d")!;
  c.scale(scale, scale);
  return c;
}
function grad(
  c: Context,
  x: number,
  y: number,
  u: number,
  v: number,
  ...stops: (string | [number, string])[]
) {
  const g = c.createLinearGradient(x, y, u, v);
  stops.forEach((s, i) =>
    Array.isArray(s) ? g.addColorStop(...s) : g.addColorStop(i / (stops.length - 1), s),
  );
  return g;
}
function box(c: Context, x: number, y: number, w: number, h: number, col: Paint, r = 0) {
  c.fillStyle = col;
  if (!r) c.fillRect(x, y, w, h);
  else {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
}
function oval(c: Context, x: number, y: number, w: number, h: number, col: Paint) {
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, TAU);
  c.fillStyle = col;
  c.fill();
}
function line(c: Context, points: number[], col: Paint, width = 1) {
  c.beginPath();
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.lineWidth = width;
  c.strokeStyle = col;
  c.stroke();
}
function star(c: Context, x: number, y: number, r: number, col: string) {
  c.beginPath();
  for (let i = 0; i < 16; i++) {
    let a = (i * TAU) / 16,
      s = r * (i % 2 ? 0.32 : i % 4 ? 0.67 : 1);
    c.lineTo(x + s * Math.cos(a), y + s * Math.sin(a));
  }
  c.fillStyle = col;
  c.fill();
}
const pigments = [
  [
    "#f9edef",
    "#fff9ef",
    "#fa6983",
    "#93a3a2",
    "#465e65",
    "#233e47",
    "#182d37",
    "#ad3052",
    "#f2a4b5",
    "#fff1f2",
  ],
  [
    "#bae1e2",
    "#fffbe8",
    "#f7ac44",
    "#548e8c",
    "#286166",
    "#124347",
    "#102b38",
    "#01726b",
    "#62ad5b",
    "#bdcf67",
  ],
  [
    "#ffdfba",
    "#fff7e7",
    "#f05225",
    "#b28269",
    "#805143",
    "#492f2d",
    "#291f28",
    "#bb4124",
    "#e35717",
    "#ffb22e",
  ],
  [
    "#a9c6df",
    "#fafbfa",
    "#ee5942",
    "#6389a7",
    "#2b5270",
    "#143247",
    "#101f32",
    "#285882",
    "#b1cde6",
    "#ffffff",
  ],
];
const monthFormat = format("en-u-ca-persian", { month: "numeric" });
const seasonOf = (d: number) => Math.floor((Number(monthFormat.format(d * day)) - 1) / 3);
const seeded = random(721);
const field = Float32Array.from({ length: 65536 }, () => seeded() - 0.5);
function inkNoise(x: number, y: number) {
  const u = Math.floor(x),
    v = Math.floor(y),
    i = (u + v * 263) & 65535;
  let a = x - u,
    b = y - v;
  a *= a * (3 - 2 * a);
  b *= b * (3 - 2 * b);
  return mix(
    mix(field[i], field[(i + 1) & 65535], a),
    mix(field[(i + 263) & 65535], field[(i + 264) & 65535], a),
    b,
  );
}
function wash(x: number, y: number) {
  return (
    inkNoise(x, y) +
    0.55 * inkNoise(2.19 * x, 2.19 * y) +
    0.31 * inkNoise(x * 4.7, y * 4.7) +
    0.16 * inkNoise(x * 10, y * 10) +
    0.09 * inkNoise(x * 21, y * 21)
  );
}
function path(c: Context, points: number[], col: string) {
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.closePath();
  c.fill();
}
function dab(c: Context, x: number, y: number, w: number, h: number, color: string, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, w, h, rot, 0, TAU);
  c.fillStyle = color;
  c.fill();
}
function painting(s: number) {
  const c = surface(360, 144),
    r = random(752 + s),
    p = pigments[s],
    snowy = s === 3;
  const [sky, pale, sun, far, mid, deep, ink] = p;
  c.lineJoin = "round";
  c.lineCap = "round";
  box(c, 0, 0, W, 144, grad(c, 0, 0, 0, 129, sky, [0.43, pale], [0.78, pale], sky));
  function pool(x: number, y: number, w: number, h: number, col: string) {
    c.save();
    c.translate(x, y);
    c.scale(w, h);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + "00");
    oval(c, 0, 0, 1, 1, g);
    c.restore();
  }
  pool(70, 63, 72, 62, sun + "3b");
  const sx = 89,
    sy = 56;
  oval(c, sx, sy, 18.5, 18.5, grad(c, 0, 38, 0, 75, sun, sun + "dd", sun + "85"));
  for (let j = 0; j < 32; j++)
    dab(c, 30 + r() * 180, 43 + r() * 43, 7 + r() * 37, 0.18 + r() * 0.75, pale + "69", -0.025);

  function range(
    layer: number,
    base: number,
    amplitude: number,
    freq: number,
    color: string,
    alpha: number,
    peak: number,
  ) {
    const profile = (x: number) => {
      const h = peak ? Math.max(0, 1 - Math.abs(x - 149) / 75) : 0;
      return base - amplitude * wash(x / freq, layer * 11.12) - Math.pow(h, 1.46) * peak;
    };
    c.save();
    c.globalAlpha = alpha;
    c.beginPath();
    c.moveTo(0, 118);
    for (let x = 0; x <= 360; x += 0.4) c.lineTo(x, profile(x) + r() * 0.95);
    c.lineTo(360, 116);
    c.closePath();
    c.clip();
    box(c, 0, 0, 360, 118, grad(c, 0, base - peak - 7, 0, 111, color, [0.6, color + "87"], color + "00"));
    for (let i = 0; i < 600; i++) {
      const x = r() * 270,
        y = profile(x),
        side = x < 150 ? -1 : 1;
      const len = 3 + r() ** 2 * 38;
      dab(
        c,
        x,
        y + r() * 12,
        len,
        0.24 + r() * 4,
        r() > 0.56 ? color + "1f" : pale + "28",
        -side * (0.7 + r() * 0.45),
      );
    }
    if (peak) {
      for (let i = 0; i < 480; i++) {
        let x = 93 + r() * 110,
          y = profile(x),
          k = (x - 147) / 33;
        const len = 6 + 32 * r(),
          a = [x, y];
        for (let n = 1; n < 8; n++) {
          x += k * len * 0.14 + r() * 2.3 - 1.25;
          y += len / 8;
          a.push(x, y);
        }
        const tint = r() < (snowy ? 0.69 : 0.29) ? pale : deep;
        line(c, a, tint + (r() > 0.85 ? "84" : "45"), 0.25 + r() ** 3 * 2.3);
      }
    }
    c.restore();
  }
  range(1, 78, 27, 50, far, 0.44, 0);
  range(2, 89, 19, 46, mid, 0.93, 52);
  pool(129, 89, 127, 20, pale + "ee");
  range(3, 96, 23, 43, mid, 0.66, 0);
  function pine(x: number, y: number, h: number, col: string, snow: boolean) {
    const lean = (r() - 0.5) * h * 0.12;
    line(c, [x, y, x + lean, y - h * 0.955], col, Math.max(0.26, h * 0.027));
    for (let i = 0; i < 15; i++) {
      const k = (i + 1) / 17,
        hh = y - h + k * h,
        xx = x + lean * (1 - k);
      for (let sign of [-1, 1]) {
        const w = h * (0.02 + 0.23 * k) * (0.46 + 0.62 * r()) * sign;
        const b = hh + (r() * 0.085 + 0.04) * h;
        path(c, [xx, hh, xx + w, b, xx + w * 0.45, hh + h * 0.068, xx, hh + 0.04 * h], col);
        if (snow && r() > 0.12)
          line(c, [xx, hh, xx + w * 0.61, b - 0.018 * h, xx + w, b], pale + "e3", 0.014 * h);
      }
    }
  }
  for (let i = 0; i < 215; i++) {
    const x = r() * 255,
      y = 102 + Math.sin(x * 0.056) * 5 + inkNoise(0.052 * x, 22) * 9;
    pine(x, y, 2 + 8 * r() ** 2, mid + "6e", false);
  }
  pool(122, 105, 133, 11, pale);

  box(c, 0, 108, W, 36, grad(c, 0, 108, 0, 144, pale, [0.14, sky], [0.79, pale], pale));
  for (let i = 0; i < 430; i++) {
    const x = r() * 265,
      y = 108 + r() * 35;
    dab(
      c,
      x,
      y,
      r() ** 3 * 18 + 0.2,
      0.06 + r() * 0.34,
      Math.abs(x - sx) < r() * 15 ? sun + "6b" : r() > 0.65 ? mid + "36" : pale + "ac",
    );
  }
  function bank(start: number, end: number, y: number, high: number, strength: string) {
    const n = Math.ceil(Math.abs(end - start));
    for (let i = 0; i < n; i++) {
      const t = i / n,
        x = mix(start, end, t),
        h = high * (1 - t) ** 1.4;
      const a = y - h * (0.65 + wash(x * 0.043, 45) * 0.5);
      box(c, x, a, 1.8, y - a + r() * 1.1, strength);
      if (r() < 0.63) pine(x, a + 1, 2 + h * (r() ** 2 + 0.05), strength, snowy && i % 2 === 0);
      if (snowy) dab(c, x, a, 1 + r() * 2, 0.6, pale + "ea");
      dab(c, x, y + 1 + r() * 8, 1 + r() * 4, 0.35, strength + "59");
    }
  }
  bank(280, 148, 112, 16, mid);
  bank(0, 83, 118, 26, deep);
  bank(275, 192, 121, 17, deep);
  pool(252, 81, 66, 96, pale + "dc");
  box(c, 212, 0, 148, 144, grad(c, 212, 0, 273, 0, pale + "00", pale + "ec", pale));

  const hx = 192,
    hy = 111;
  box(c, hx, hy - 6, 13, 6, ink);
  path(c, [hx - 3, hy - 6, hx + 3, hy - 11, hx + 13, hy - 10, hx + 17, hy - 5], deep);
  line(
    c,
    [hx - 3, hy - 6, hx + 3, hy - 11, hx + 13, hy - 10, hx + 17, hy - 5],
    snowy ? "#ffffff" : "#f9e6c2",
    snowy ? 1.5 : 0.55,
  );
  box(c, hx + 10, hy - 13, 1.5, 4, ink);
  box(c, hx + 2, hy - 5, 3, 3, "#ffbe60");
  box(c, hx + 8, hy - 5, 2, 3, "#ffe6ad");
  line(c, [180, 111, 210, 111.6], deep, 1);

  function bough(x: number, y: number, angle: number, len: number, w: number, depth: number) {
    const bend = (r() - 0.5) * 0.87;
    for (let i = 0; i < 6; i++) {
      const theta = angle + (bend * i) / 6 + (r() - 0.5) * 0.3;
      const X = x + (Math.cos(theta) * len) / 6,
        Y = y + (Math.sin(theta) * len) / 6;
      line(c, [x, y, X, Y], ink, w * (1 - (0.55 * i) / 6));
      if (snowy && w > 0.68) line(c, [x, y - w * 0.46, X, Y - w * 0.45], "#ffffffed", w * 0.42);
      x = X;
      y = Y;
      if (i === 3 && depth > 0) bough(x, y, theta - (0.4 + r() * 0.77), len * 0.51, w * 0.52, depth - 1);
    }
    if (depth > 0) {
      bough(x, y, angle + bend * 0.6 + 0.34, len * (0.62 + 0.13 * r()), w * 0.54, depth - 1);
      bough(x, y, angle + bend * 0.6 - 0.29, len * (0.54 + 0.22 * r()), w * 0.41, depth - 1);
    }
    if (depth > 1) return;
    const count = snowy ? 5 : s === 0 ? 13 : 18;
    for (let i = 0; i < count; i++) {
      const xx = x + (r() - 0.5) * 12,
        yy = y + (r() - 0.5) * 9,
        rad = 0.38 + r() ** 2 * 2.6;
      const col = p[7 + Math.floor(r() * 3)];
      if (snowy) {
        if (i < 3) dab(c, xx, yy, rad * 1.2, rad * 0.68, i === 1 ? mid + "d9" : "#ffffffdf", -0.25);
        else line(c, [x, y, xx + r() * 4, yy], ink + "b3", 0.43);
      } else if (s === 0) {
        oval(c, xx, yy, rad, rad * 0.8, col + "cc");
        if (i % 3 === 0) oval(c, xx + 0.6, yy, 0.55, 0.55, "#ac1842");
      } else dab(c, xx, yy, rad * 1.55, rad * 0.72, col + "be", r() * 3);
    }
  }
  if (!snowy) {
    bough(-11, 143, -1.32, 45, 7.9, 4);
    bough(-10, 97, -0.64, 38, 4.4, 4);
    bough(-4, 49, 0.11, 24, 3, 3);
  } else {
    pine(16, 140, 87, ink, true);
    pine(39, 139, 56, deep, true);
    pine(5, 138, 58, ink, true);
    pine(51, 136, 28, mid, true);
  }
  path(c, [0, 128, 11, 132, 25, 133, 42, 138, 56, 139, 72, 144, 0, 144], snowy ? "#d9e7f1" : ink);
  for (let i = 0; i < 430; i++) {
    const x = r() * 84,
      y = 130 + Math.pow(x / 84, 0.54) * 15 + inkNoise(0.08 * x, 1) * 5 + r() * 5;
    dab(c, x, y, 0.3 + r() * 5, 0.25 + r() * 1.4, r() > 0.65 ? deep : ink, r() * 0.2);
    if (snowy) dab(c, x, y - 2, 0.3 + r() * 6, 0.7, pale);
    else if (i % 4 === 0) dab(c, x, y - 2, 0.3 + r() * 2, 0.7, p[7 + (i % 3)] + "ba");
  }
  if (snowy) {
    for (let k = 0; k < 118; k++) {
      const x = r() * 58,
        y = 88 + r() * 53;
      if (y > 70 + x * 0.85)
        dab(c, x, y, 1 + r() * 3, 0.25 + r() * 0.6, r() > 0.4 ? pale + "d8" : deep + "aa", r() - 0.5);
    }
  }
  for (let i = 0; i < 35; i++) {
    const x = 5 + r() * 64,
      y = 79 + r() * 64;
    oval(c, x, y, r() * 0.8, 0.35 + r() * 0.44, ink + "a5");
  }

  const pic = c.getImageData(0, 0, 900, 360),
    v = pic.data;
  for (let y = 0; y < 360; y++)
    for (let x = 0; x < 900; x++) {
      const i = 4 * (x + y * 900);
      const grain =
        (r() + r() - 1) * 13 + inkNoise(x * 0.17, y * 0.17) * 6 + inkNoise(x * 0.042, y * 0.042) * 6;
      const bleed = x > 1 && y > 0 ? Math.abs(v[i] - v[i - 4]) * 0.12 : 0;
      for (let j = 0; j < 3; j++) v[i + j] += grain - bleed;
    }
  c.putImageData(pic, 0, 0);
  return c.canvas;
}
function createRenderer(root: HTMLDivElement, showGregorian: boolean, animateLandscape: boolean) {
  const binding = root.querySelector<HTMLElement>(".fjd-binding")!;
  const sheen = root.querySelector<HTMLElement>(".fjd-sheen")!;
  const canvas = (name: string) => root.querySelector<HTMLCanvasElement>(".fjd-" + name)!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fontFamily = getComputedStyle(root).fontFamily || "sans-serif";
  let cursor = 0,
    open = false,
    ready = false,
    disposed = false;
  type Drag = {
    id: number;
    y: number;
    x: number;
    t: number;
    dir: number;
    scale: number;
    grip: number;
    last: number;
    v: number;
  };
  type Sheet = {
    tex: HTMLCanvasElement;
    p: number;
    v: number;
    drawn: number;
    target: number;
    grip: number;
    sound: boolean;
  };
  let drag: Drag | null = null;

  const inkAtlas = new Map<number, HTMLCanvasElement>();
  function landscape(d: number) {
    const s = seasonOf(d);
    if (!inkAtlas.has(s)) inkAtlas.set(s, painting(s));
    return inkAtlas.get(s)!;
  }
  const still = surface(W, H, canvas("still")),
    wire = surface(W, 66, canvas("wire")),
    motion = surface(480, 506, canvas("motion"), Math.min(2, devicePixelRatio * 1.35));
  function coils(light = 0) {
    const c = wire;
    c.clearRect(0, 0, 360, 66);
    for (let k = 0; k < 8; k++)
      for (let m = 0; m < 2; m++) {
        const x = 29 + k * 42 + m * 8,
          lean = (x - 180) * 0.008;
        c.save();
        c.translate(x, 38);
        oval(c, 0, 0.6, 3.8, 4.2, "#d7e0e7");
        oval(c, 0, 0, 3.65, 4, "#101c29");
        c.transform(1, 0, lean * 0.04, 1, 0, 0);
        c.shadowBlur = 6;
        c.shadowColor = "#13232c88";
        c.shadowOffsetX = 5;
        c.shadowOffsetY = 7;
        box(c, -2.18, -34, 4.36, 35, "#4b5a68", 2.2);
        c.shadowBlur = c.shadowOffsetX = c.shadowOffsetY = 0;
        box(
          c,
          -2.05,
          -34,
          4.1,
          35,
          grad(c, -2, -15, 2, -15, "#38424f", "#b9cedb", "#fff", "#8b99ac", "#303c4b"),
          2,
        );
        box(
          c,
          -2.05,
          -34,
          4.1,
          35,
          grad(
            c,
            0,
            -34,
            0,
            1,
            "#828d96",
            [0.08, "#fff"],
            [0.19, "#536270ad"],
            [0.33 + light * 0.06, "#ffffffb3"],
            [0.51, "#8ecfff00"],
            [0.76, "#65717b45"],
            [0.93, "#243240d6"],
            "#101820",
          ),
          2,
        );
        box(c, -1.25, -31, 0.65, 26, "#ffffff83", 0.32);
        c.restore();
      }
  }
  function label(
    c: Context,
    text: string,
    x: number,
    y: number,
    font: string,
    col: Paint,
    maxWidth: number,
    align: CanvasTextAlign = "center",
  ) {
    c.font = font;
    c.textAlign = align;
    c.textBaseline = "alphabetic";
    c.fillStyle = col;
    const m = c.measureText(text);
    c.fillText(text, x, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, maxWidth);
  }
  function orbit(c: Context, tones: string[], wide: boolean) {
    const r = random(2434);
    c.save();
    c.translate(180, 232);
    c.scale(wide ? 1.28 : 1, 1);
    for (let i = 0; i < 118; i++) {
      const h = r(),
        a0 = -1.15 + r() * 0.18,
        a1 = a0 + 4.68 + r() * 1.29;
      c.beginPath();
      c.lineWidth = 0.18 + r() * 0.88;
      for (let j = 0; j < 135; j++) {
        const v = j / 134,
          a = mix(a0, a1, v);
        const radius =
          72 +
          (h - 0.5) * (3 + Math.sin(v * Math.PI) * 16) +
          0.85 * Math.sin(6 * a) +
          1.1 * Math.sin(3 * a) +
          r() * 0.51;
        c.lineTo(Math.cos(a) * radius, Math.sin(a) * radius * 0.97);
      }
      c.globalAlpha = 0.014 + r() * 0.039;
      c.strokeStyle = tones[3];
      c.stroke();
    }
    c.restore();
  }
  function seal(c: Context, x: number, y: number) {
    const r = random(130);
    c.save();
    c.translate(x, y);
    c.rotate(-0.065);
    for (let i = 0; i < 16; i++) box(c, r() * 0.9, r() * 0.9, 14.5, 17.5, "#c5392bc0", 2 + r());
    c.beginPath();
    c.roundRect(2.1, 2.1, 11.1, 14, 0.85);
    c.lineWidth = 0.68;
    c.strokeStyle = "#fff9";
    c.stroke();
    c.translate(7.5, 9);
    for (let j = 0; j < 8; j++) {
      c.rotate(TAU / 8);
      dab(c, 0, -3.2, 0.85, 1.72, "#fff8eb");
    }
    oval(c, 0, 0, 1.2, 1.2, "#fff6ee");
    c.translate(-7.5, -9);
    for (let i = 0; i < 28; i++) oval(c, r() * 15, r() * 18, 0.11 + r() * 0.29, 0.26, "#fff9");
    c.restore();
  }
  const paper = surface(W, H);
  box(paper, 0, 0, W, H, grad(paper, 0, 144, 0, H, "#f9fafc", "#fff", "#f8fafb"));
  const cache = new Map<string, HTMLCanvasElement>(),
    grounds = new Map<number, HTMLCanvasElement>();
  function ground(s: number) {
    if (grounds.has(s)) return grounds.get(s)!;
    const c = surface(W, H),
      p = pigments[s],
      r = random(214);
    box(c, 0, 0, 360, H, grad(c, 0, 144, 0, H, p[1], [0.15, "#fff"], [0.64, "#fff"], p[1]));
    for (let n = 0; n < 4; n++) {
      c.beginPath();
      c.moveTo(0, 432);
      for (let x = 0; x <= 360; x += 0.55) {
        const h = wash(x * 0.024, 117 + n * 8) * 16 + 9 * Math.sin(n * 8 + x * 0.038);
        const y = 370 + 15 * n + Math.sin(x * 0.009) * 22 + h;
        c.lineTo(x, y);
      }
      c.lineTo(360, 432);
      c.closePath();
      c.fillStyle = grad(c, 0, 366 + n * 14, 0, 420 + n * 5, p[3] + ["21", "25", "34", "3d"][n], p[3] + "09");
      c.fill();
    }
    const pic = c.getImageData(0, 0, 900, 1080);
    for (let k = 1440 * 360; k < pic.data.length; k += 4) {
      const n = (r() - 0.5) * 5;
      for (let m = 0; m < 3; m++) pic.data[k + m] += n;
    }
    c.putImageData(pic, 0, 0);
    grounds.set(s, c.canvas);
    return c.canvas;
  }
  function dayArrow(c: Context, x: number, side: number, p: string[]) {
    c.save();
    c.translate(x, 252);
    c.shadowBlur = 11;
    c.shadowOffsetY = 3;
    c.shadowColor = p[5] + "22";
    oval(c, 0, 0, 19.5, 19.5, "#ffffff");
    c.shadowColor = "transparent";
    c.beginPath();
    c.arc(0, 0, 19.5, 0, TAU);
    c.strokeStyle = p[3] + "54";
    c.lineWidth = 0.8;
    c.stroke();
    c.scale(side, 1);
    c.lineCap = "round";
    c.lineJoin = "round";
    line(c, [-7, 0, 7, 0], p[5], 1.65);
    line(c, [1, -6, 7, 0, 1, 6], p[5], 1.65);
    c.restore();
  }
  function renderSheet(d: number, grid = false) {
    const key = d + "-" + grid;
    if (cache.has(key)) return cache.get(key)!;
    const c = surface(W, H),
      p = parts(d),
      s = seasonOf(d),
      tones = pigments[s];
    c.drawImage(ground(s), 0, 0, W, H);
    c.drawImage(landscape(d), 0, 0, W, 144);
    box(c, 0, 0, W, 32, grad(c, 0, 0, 0, 32, "#0d22671a", "#0d226700"));
    const holiday = weekday(d) === 6,
      ink = holiday ? "#bb3545" : tones[6];
    c.direction = "rtl";
    label(c, p.month, 293, 65, `770 29px ${fontFamily}`, tones[6], 119);
    label(c, toFaDigits(p.year), 293, 99, `540 19px ${fontFamily}`, tones[5], 119);
    c.lineCap = "round";
    c.lineJoin = "round";
    line(c, [288, 120, 293, 124, 298, 120], tones[5], 1.8);
    if (!grid) {
      orbit(c, tones, Number(p.day) > 9);
      label(c, toFaDigits(p.day), 180, 232, `780 124px ${fontFamily}`, ink, 149);
      seal(c, Number(p.day) > 9 ? 98 : 115, 270);
      label(c, p.weekday, 180, 331, `750 23px ${fontFamily}`, ink, 149);
      for (let side of [-1, 1]) {
        dayArrow(c, 180 + side * 146, side, tones);
        const col = tones[3];
        line(
          c,
          [180 + side * 63, 331, 180 + side * 109, 331],
          grad(c, 180 + side * 62, 331, 180 + side * 110, 331, col + "a6", col + "00"),
          0.85,
        );
        star(c, 180 + side * 59, 331, 3.1, col);
      }
      c.direction = "ltr";
      if (showGregorian)
        label(c, greg.format(d * day), 24, 396, "500 14px system-ui,sans-serif", tones[5], 195, "left");
      c.direction = "rtl";
      c.save();
      c.shadowColor = tones[5] + "32";
      c.shadowBlur = 12;
      c.shadowOffsetY = 5;
      box(c, 244, 377, 95, 38, grad(c, 243, 377, 336, 412, tones[4], tones[5]), 19);
      c.restore();
      label(c, "امروز", 282, 396, `690 15px ${fontFamily}`, "#fff", 46);
      c.strokeStyle = "#fff";
      c.lineWidth = 1.5;
      c.beginPath();
      c.roundRect(309, 389, 14, 14, 3);
      c.stroke();
      for (let x of [313, 319]) line(c, [x, 387.5, x, 391], "#fff", 1.5);
      line(c, [309, 394, 323, 394], "#fff", 1.45);
      oval(c, 316, 399, 1.5, 1.5, "#fff");
    }
    box(c, 0, 0, W, 1, "#ffffff46");
    if (cache.size >= 6) cache.delete(cache.keys().next().value!);
    cache.set(key, c.canvas);
    return c.canvas;
  }
  function show(d: number, grid = false) {
    still.drawImage(renderSheet(d, grid), 0, 0, W, H);
    seasonChange(d);
  }
  coils();

  const buffer = surface(W, H, document.createElement("canvas"), 1.5);
  const reverse = surface(W, H, document.createElement("canvas"), 1.5);
  const N = 209,
    step = 2,
    points = Array.from({ length: N + 1 }, () => ({ x: 0, y: 0, half: 0, slant: 0 }));
  const scale = motion.canvas.width / 480;
  let sheet: Sheet | null = null,
    frame = 0,
    lastTime = 0,
    press = 0,
    roll = 0,
    tilt = 0,
    tx = 0,
    ty = 0;
  let sound = false,
    audio: AudioContext | null = null,
    noise: AudioBuffer | null = null;
  function foley(strength = 1, land = false) {
    if (!sound || !audio || audio.state === "closed") return;
    const t = audio.currentTime,
      src = audio.createBufferSource(),
      gain = audio.createGain(),
      filter = audio.createBiquadFilter();
    src.buffer = noise;
    src.playbackRate.value = 0.92 + Math.random() * 0.16;
    filter.type = "bandpass";
    filter.Q.value = land ? 0.8 : 0.52;
    filter.frequency.setValueAtTime(land ? 480 : 1250, t);
    filter.frequency.exponentialRampToValueAtTime(land ? 155 : 4350, t + (land ? 0.09 : 0.14));
    const v = gain.gain;
    v.setValueAtTime(0, t);
    for (const [dt, level] of land
      ? [
          [0.005, 0.24],
          [0.033, 0.06],
          [0.046, 0.095],
          [0.105, 0],
        ]
      : [
          [0.02, 0.04],
          [0.066, 0.145],
          [0.095, 0.065],
          [0.14, 0.115],
          [0.23, 0],
        ])
      v.linearRampToValueAtTime(level * strength, t + dt);
    src.connect(filter).connect(gain).connect(audio.destination);
    src.start(t, Math.random() * 0.58, 0.31);
  }
  function setSound(enabled: boolean) {
    sound = enabled;
    if (!enabled || !window.AudioContext) return;
    try {
      if (!audio) {
        audio = new AudioContext();
        noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
        const samples = noise.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
      }
      void audio
        .resume()
        .then(() => {
          if (!disposed) foley(0.65);
        })
        .catch(() => {
          sound = false;
        });
    } catch {
      sound = false;
    }
  }
  function shade(tex: HTMLCanvasElement, p: number, grip: number) {
    const c = motion;
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.clearRect(0, 0, 480, 506);
    if (p <= 0.0001 || p >= 0.9999) {
      if (p <= 0.0001) c.drawImage(tex, 60, 30, W, H);
      return;
    }
    const start = 1 - 1.42 * p,
      band = 0.32 + 0.1 * Math.sin(p * Math.PI),
      twist = Math.sin(Math.PI * p) * grip;
    let y = 14,
      z = 0,
      edge = 14,
      top = 0;
    const g = buffer.createLinearGradient(0, 0, 0, H),
      b = reverse.createLinearGradient(0, 0, 0, H);
    for (let i = 0; i <= N; i++) {
      const s = i / N;
      const angle = 2.99 * clamp((s - start) / band) + 0.09 * p * s;
      const co = Math.cos(angle),
        si = Math.sin(angle);
      if (i) {
        y += co * step;
        z += si * step;
      }
      const q = points[i],
        h = z / 155,
        zoom = 1 + z * 0.00067;
      q.y = 14 + (y - 14) * zoom - 15 * clamp((p - 0.79) / 0.21);
      const tuck = co < 0 ? clamp((69 - q.y) / 82) : 0;
      q.x = 180 + twist * (s * s * 10 + 4 * h) * (1 - tuck);
      q.half = 180 * mix(zoom, 0.972, tuck * tuck);
      q.slant = -twist * (47 * s * s + 12 * h) * (1 - tuck);
      if (q.y > edge) {
        edge = q.y;
        top = i;
      }
      if (i % 3 === 0 || i === N) {
        const v = (i * step + 14) / H,
          light = co * 0.67 - si * 0.68;
        g.addColorStop(v, "rgba(35,46,82," + clamp((0.67 - light) * 0.42, 0, 0.56) + ")");
        b.addColorStop(
          v,
          "rgba(49,66,115," +
            clamp(
              0.32 + 0.35 * light + 0.23 * Math.exp(-((angle - 1.7) ** 2) / 0.082) + 0.47 * tuck * tuck,
              0.002,
              0.5,
            ) +
            ")",
        );
      }
    }
    const intensity = clamp(p * 12) * clamp((1 - p) * 4),
      rim = points[top];
    c.save();
    c.translate(60, 30);
    c.beginPath();
    c.roundRect(0, 0, W, H, 15);
    c.clip();
    c.translate(rim.x, edge);
    c.transform(1, rim.slant / rim.half, 0, 1, 0, 0);
    const reach = 14 + 55 * Math.sin(Math.PI * p);
    box(
      c,
      -260,
      -reach * 2,
      520,
      reach * 3,
      grad(
        c,
        0,
        -reach * 2,
        0,
        reach,
        "#1f0f0500",
        [0.64, "rgba(24,38,75," + 0.35 * intensity + ")"],
        [0.78, "rgba(25,39,79," + 0.19 * intensity + ")"],
        "#24160700",
      ),
    );
    c.restore();
    buffer.drawImage(tex, 0, 0, W, H);
    box(buffer, 0, 0, W, H, g);
    if (top < N) {
      reverse.drawImage(paper.canvas, 0, 0, W, H);
      reverse.globalAlpha = 0.064;
      reverse.drawImage(tex, 0, 0, W, H);
      reverse.globalAlpha = 1;
      box(reverse, 0, 0, W, H, b);
      box(reverse, 0, 0, W, H, grad(reverse, 0, 0, 360, 0, "#2e51991f", "#e9f3ff0f", "#29387311"));
      box(reverse, 0, H - 1.6, W, 1.6, "#8e9cbd");
      box(reverse, 0, H - 3, W, 1.4, "#f9faff");
    }

    c.save();
    c.beginPath();
    c.moveTo(60, 46);
    c.arcTo(60, 30, 76, 30, 16);
    c.lineTo(404, 30);
    c.arcTo(420, 30, 420, 46, 16);
    c.bezierCurveTo(420, 90, 480, 125, 480, 175);
    c.lineTo(480, 506);
    c.lineTo(0, 506);
    c.lineTo(0, 175);
    c.bezierCurveTo(0, 125, 60, 90, 60, 46);
    c.closePath();
    c.clip();
    if (p > 0.78) c.globalAlpha = clamp((0.96 - p) / 0.18);
    c.drawImage(buffer.canvas, 0, 0, 540, 22, 60, 30, 360, 14.7);
    for (let i = 0; i < N; i++) {
      const a = points[i],
        d = points[i + 1],
        dy = d.y - a.y;
      if (a.y + Math.abs(a.slant) < -5 || Math.abs(dy) < 0.002) continue;
      const back = i >= top,
        src = back ? reverse.canvas : buffer.canvas;
      const corner = step * (N - 1 - i);
      const inset = corner < 14 ? 14 - Math.sqrt(196 - (14 - corner) ** 2) : 0;
      const u = a.half / 180,
        v = a.slant / 180,
        k = (d.x - a.x) / step;
      const yp = a.y + 30 - a.slant,
        sy = (i * step + 14) * 1.5;
      c.setTransform(
        scale * u,
        scale * v,
        scale * k,
        (scale * dy) / step,
        scale * (a.x + 60 - a.half),
        scale * yp,
      );
      const overlap = Math.min(4, 1.1 / (scale * Math.abs(dy / step)));
      c.drawImage(src, inset * 1.5, sy, 540 - inset * 3, 3, inset, 0, W - inset * 2, step + overlap);
    }
    c.restore();
  }
  function wake() {
    if (!frame) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function tick(time: number) {
    frame = 0;
    const dt = clamp((time - lastTime) / 1000, 0.001, 0.035);
    lastTime = time;
    if (sheet) {
      const f = sheet;
      const speed = drag ? 52 : 15;
      const dx = f.p - f.target,
        k = f.v + speed * dx,
        decay = Math.exp(-speed * dt);
      f.p = clamp(f.target + (dx + k * dt) * decay);
      f.v = (f.v - speed * k * dt) * decay;
      if (!drag && ((Math.abs(f.p - f.target) < 0.002 && Math.abs(f.v) < 0.09) || reduced.matches)) {
        if (f.target === 0 && f.sound) foley(0.65, true);
        clearSheet();
        show(cursor, open);
      } else if (Math.abs(f.p - f.drawn) > 0.00045) {
        shade(f.tex, f.p, f.grip);
        f.drawn = f.p;
      }
    }
    const ease = 1 - Math.exp(-dt * 13);
    tilt += (ty - tilt) * ease;
    roll += (tx - roll) * ease;
    press *= Math.exp(-dt * 15);
    const activity = Math.abs(ty - tilt) + Math.abs(tx - roll) + press;
    if (!reduced.matches) {
      binding.style.transform =
        activity < 0.006 && Math.abs(roll) + Math.abs(tilt) < 0.02
          ? "none"
          : "rotateY(" +
            roll +
            "deg) rotateX(" +
            (tilt - press * 1.4) +
            "deg) translateY(" +
            press * 1.35 +
            "px)";
    }
    if ((sheet && (!drag || Math.abs(sheet.target - sheet.p) > 0.0008)) || activity > 0.005)
      frame = requestAnimationFrame(tick);
  }
  function clearSheet() {
    sheet = null;
    motion.setTransform(scale, 0, 0, scale, 0, 0);
    motion.clearRect(0, 0, 480, 506);
  }
  function startSheet(front: number, under: number, p: number, grip: number) {
    sheet = { tex: renderSheet(front), p, v: 0, drawn: p, target: p, grip, sound: false };
    show(under);
    shade(sheet.tex, p, grip);
  }
  function settle(target: number, velocity = 0) {
    if (!sheet) return;
    sheet.target = target;
    sheet.v = velocity;
    if (sheet.sound) foley(0.85);
    press = 0.64;
    wake();
  }

  const veil = surface(W, 144, canvas("atmosphere"), 2);
  const weatherSeed = random(731981);
  const flecks = Array.from({ length: 104 }, () => ({
    x: weatherSeed() * 243,
    y: weatherSeed() * 167,
    phase: weatherSeed() * TAU,
    depth: 0.22 + 0.78 * weatherSeed(),
    drift: weatherSeed(),
    speed: weatherSeed(),
  }));
  const bleedMap = new Float32Array(252 * 144);
  for (let j = 0; j < 144; j++)
    for (let i = 0; i < 252; i++) {
      const a = Math.hypot(i - 72, (j - 80) * 1.27);
      const b = Math.hypot(i - 195, (j - 109) * 1.16);
      bleedMap[j * 252 + i] =
        (0.14 + Math.min(a / 186, 0.24 + b / 172) + wash(i * 0.031, j * 0.031) * 0.23) * 0.84;
    }
  const wet = surface(252, 144, document.createElement("canvas"), 1);
  const alpha = wet.createImageData(252, 144);
  let turning = false,
    climate = -1,
    stage = 0,
    clock = 0,
    prior: HTMLCanvasElement | null = null,
    changing = 0,
    lastPaint = 0,
    loop = 0,
    inView = true;
  function seasonChange(d: number) {
    const next = seasonOf(d);
    if (sheet) {
      veil.clearRect(0, 0, W, 144);
      prior = null;
      turning = true;
      return;
    }
    if (next !== climate) {
      if (climate >= 0 && !reduced.matches && !turning) {
        prior = inkAtlas.get(climate) ?? null;
        changing = 0;
      }
      climate = next;
      const p = pigments[next];
      binding.style.setProperty("--fjd-season", p[5]);
      binding.style.setProperty("--fjd-accent", p[7]);
      binding.style.setProperty("--fjd-ink", p[6]);
      binding.style.background = "linear-gradient(135deg," + p[3] + "," + p[4] + " 48%," + p[6] + ")";
    }
    turning = false;
    stage = (Number(monthFormat.format(d * day)) - 1) % 3;
    if (!animateLandscape || reduced.matches) {
      prior = null;
      veil.clearRect(0, 0, W, 144);
    } else {
      paintAir();
      runWeather();
    }
  }
  function diffuse(c: Context) {
    if (!prior) return;
    const progress = changing / 1.06;
    if (progress >= 1) {
      prior = null;
      return;
    }
    for (let i = 0; i < bleedMap.length; i++) {
      const rim = clamp((bleedMap[i] - progress * 1.24 + 0.065) * 9);
      alpha.data[4 * i + 3] = 255 * rim * rim * (3 - 2 * rim) * clamp((248 - (i % 252)) / 24);
    }
    wet.putImageData(alpha, 0, 0);
    c.drawImage(prior, 0, 0, W, 144);
    c.globalCompositeOperation = "destination-in";
    c.clearRect(252, 0, 108, 144);
    c.drawImage(wet.canvas, 0, 0, 252, 144);
    c.globalCompositeOperation = "source-over";
  }
  function birds(c: Context, t: number) {
    const count = [3, 5, 4, 3][climate];
    const lead = 230 - ((t * 9.4 + 16) % 296);
    for (let i = 0; i < count; i++) {
      const x = lead + i * 9.3,
        y = 52 + Math.sin(t * 0.57 + i * 0.6) * 4 - i * 3.9;
      if (x < 3 || x > 241) continue;
      const wing = Math.sin(t * (3.7 + i * 0.06) + i * 2.57);
      const span = 3.4 + Math.sin(i * 12) * 1.1;
      c.globalAlpha = clamp((240 - x) / 28) * clamp(x / 25) * 0.91;
      c.strokeStyle = pigments[climate][6];
      c.lineWidth = 0.86;
      c.beginPath();
      c.moveTo(x - span, y - 1.7 * wing - 0.65);
      c.quadraticCurveTo(x - span * 0.36, y - 2.2 * wing - 0.38, x, y + 0.69);
      c.quadraticCurveTo(x + span * 0.4, y - 2.3 * wing, x + span, y - 1.9 * wing - 0.95);
      c.stroke();
    }
    c.globalAlpha = 1;
  }
  function lake(c: Context, t: number) {
    const p = pigments[climate];
    c.save();
    for (let i = 0; i < 33; i++) {
      const f = flecks[i],
        k = t * (0.64 + f.speed) + f.phase;
      const x = 77 + f.x * 0.42 + Math.sin(k) * 2.2;
      const y = 112 + i * 0.85 + Math.cos(k) * 0.32;
      c.globalAlpha = 0.12 + 0.36 * (0.5 + 0.5 * Math.cos(k * 1.6));
      dab(
        c,
        x,
        y,
        1 + f.depth * 6 * (1 + 0.66 * Math.sin(k)),
        0.18 + 0.18 * f.depth,
        i % 3 === 0 ? p[4] : "#ffffff",
      );
    }
    for (let i = 0; i < 4; i++) {
      const u = (i * 0.28 + t * 0.29) % 1;
      c.globalAlpha = 0.38 * Math.sin(u * Math.PI);
      c.strokeStyle = p[4];
      c.lineWidth = 0.42;
      c.beginPath();
      c.ellipse(86 + i * 28, 126 + Math.sin(i * 24) * 6, 2 + 12 * u, 0.3 + 1.76 * u, 0, 0, TAU);
      c.stroke();
    }
    c.restore();
  }
  function mist(c: Context, t: number) {
    c.save();
    for (let i = 0; i < 7; i++) {
      const f = flecks[20 + i];
      const x = 44 + f.x * 0.58 + Math.sin(0.18 * t + f.phase) * 19;
      const y = 78 + f.drift * 21 + Math.cos(0.33 * t + f.phase) * 2.1;
      c.save();
      c.translate(x, y);
      c.scale(30 + f.speed * 24, 2.2 + f.depth * 5);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, "#ffffff60");
      g.addColorStop(1, "#ffffff00");
      oval(c, 0, 0, 1, 1, g);
      c.restore();
    }
    c.restore();
  }
  function paintAir() {
    const c = veil,
      t = clock,
      s = climate;
    c.clearRect(0, 0, W, 144);
    if (sheet || reduced.matches || s < 0) return;
    c.save();
    if (prior) diffuse(c);
    c.lineCap = "round";
    lake(c, t);
    mist(c, t);
    if (s === 3 || s === 2) {
      for (let i = 0; i < 19; i++) {
        const u = (i / 19 + t * 0.205) % 1;
        const x = 202.5 + 8 * u + Math.sin(t * 1.6 - u * 6) * 3.4 * u;
        dab(c, x, 98 - u * 23, 0.8 + u * 3, 1.6 + u * 1.5, "rgba(63,79,96," + 0.16 * (1 - u) + ")", 0.3);
      }
      c.globalAlpha = 0.12 + 0.05 * Math.cos(t * 4.2);
      oval(c, 195.5, 107, 4.1, 3.1, "#ffb956");
      c.globalAlpha = 1;
    }
    birds(c, t);
    const count = [
      [27, 33, 18],
      [10, 14, 12],
      [18, 24, 30],
      [73, 99, 58],
    ][s][stage];
    for (let i = 0; i < count; i++) {
      const f = flecks[i],
        a = f.phase,
        r = f.depth,
        k = t * (0.8 + f.speed * 0.7);
      if (s === 3) {
        const y = ((f.y + t * (6 + 19 * r) + Math.sin(k) * 1.8) % 155) - 5;
        const x = ((f.x + t * (2 + 6 * r) + 3 * Math.cos(k + a) + Math.sin(0.65 * t) * 7 + 253) % 253) - 4;
        c.globalAlpha = clamp((247 - x) / 22) * (0.5 + 0.47 * r);
        if (r > 0.58) oval(c, x + 0.22, y + 0.45, 1.7 * r, 1.7 * r, "#44699049");
        if (r > 0.83) oval(c, x, y, 1.95, 1.95, "#ffffff42");
        oval(c, x, y, 0.24 + 1.18 * r * r, 0.24 + 1.25 * r * r, "#fff");
      } else if (s === 1) {
        const x = 22 + f.x * 0.79 + Math.sin(k * 1.4 + a) * 11,
          y = 88 + f.drift * 42 + Math.cos(k * 1.6) * 6;
        const v = 0.5 + 0.5 * Math.sin(2.5 * k + a);
        c.globalAlpha = v * 0.96;
        oval(c, x, y, 2.4, 2.4, "#ecff8e54");
        oval(c, x, y, 0.86, 0.86, "#fff863");
      } else {
        const u = (a / TAU + t * (0.072 + 0.062 * f.speed)) % 1;
        const x = 3 + f.x * 0.24 + u * (42 + 119 * r) + Math.sin(k * 1.8 + a) * 8 + Math.sin(0.73 * t) * 9;
        const y = 28 + f.drift * 44 + u * 90 + Math.cos(k * 1.7 + a) * 6;
        c.globalAlpha = clamp(7 * u) * clamp(7 - 7 * u) * clamp((144 - y) / 10);
        const size = (s === 0 ? 1.7 : 2.6) * (0.48 + 0.72 * r);
        const rot = a + Math.sin(k * 1.78) * 1.45;
        const tint =
          s === 0 ? ["#db476d", "#ff91ac", "#f18ba0"][i % 3] : ["#ca4721", "#e98919", "#ae3614"][i % 3];
        dab(c, x, y, size, size * (0.2 + 0.42 * Math.abs(Math.sin(k * 2.1 + a))), tint, rot);
        if (s === 2 && r > 0.6)
          line(c, [x, y, x + Math.cos(rot) * size * 1.5, y + Math.sin(rot) * size * 1.5], "#833413", 0.28);
      }
    }
    c.restore();
  }
  function animateWeather(now: number) {
    loop = 0;
    if (!animateLandscape || reduced.matches) {
      prior = null;
      veil.clearRect(0, 0, W, 144);
      return;
    }
    if (document.hidden || !inView) return;
    if (now - lastPaint >= 31) {
      const dt = Math.min(0.08, (now - lastPaint) / 1000);
      lastPaint = now;
      clock += dt;
      changing += dt;
      if (!sheet) paintAir();
    }
    runWeather();
  }
  function runWeather() {
    if (animateLandscape && !disposed && !loop && !document.hidden && !reduced.matches && inView)
      loop = requestAnimationFrame(animateWeather);
  }
  function cancelTurn() {
    drag = null;
    clearSheet();
    if (ready) show(cursor, open);
  }
  function resetMotion() {
    cancelTurn();
    tx = ty = roll = tilt = 0;
    binding.style.transform = "none";
  }
  function tiltBook(e: PointerEvent) {
    if (reduced.matches || e.pointerType === "touch" || drag) return;
    const rect = root.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width,
      y = (e.clientY - rect.top) / rect.height;
    tx = (x - 0.5) * 3.4;
    ty = (0.5 - y) * 2.9;
    sheen.style.setProperty("--fjd-x", 100 * x + "%");
    sheen.style.setProperty("--fjd-y", 100 * y + "%");
    coils(x * 2 - 1);
    wake();
  }
  function leave() {
    tx = ty = 0;
    coils();
    sheen.style.removeProperty("--fjd-x");
    sheen.style.removeProperty("--fjd-y");
    wake();
  }
  function start(e: PointerEvent, page: HTMLElement) {
    if ((e.target as Element).closest("button") || e.button !== 0 || drag || open || !e.isPrimary) return;
    cancelTurn();
    const rect = page.getBoundingClientRect();
    drag = {
      id: e.pointerId,
      y: e.clientY,
      x: e.clientX,
      t: 0,
      dir: 0,
      scale: rect.height / 288,
      grip: clamp((2 * (e.clientX - rect.left)) / rect.width - 1, -1, 1),
      last: e.timeStamp,
      v: 0,
    };
    page.setPointerCapture(e.pointerId);
    if (!reduced.matches) {
      press = 0.74;
      wake();
    }
  }
  function pull(e: PointerEvent) {
    const a = drag;
    if (!a || e.pointerId !== a.id) return;
    const travel = (a.y - e.clientY) / a.scale;
    const dir = travel > 0 ? 1 : -1;
    if (!a.dir && Math.abs(travel) < 4) return;
    if (!a.dir || (a.dir !== dir && Math.abs(travel) > 7)) {
      a.dir = dir;
      if (!reduced.matches) {
        startSheet(dir > 0 ? cursor : cursor - 1, dir > 0 ? cursor + 1 : cursor, dir > 0 ? 0 : 1, a.grip);
        foley(0.29);
      }
    }
    const t = clamp((travel * a.dir - 3) / 208);
    a.v = mix(a.v, ((t - a.t) * 1000) / Math.max(8, e.timeStamp - a.last), 0.48);
    a.last = e.timeStamp;
    a.t = t;
    if (!sheet) return;
    sheet.grip = clamp(a.grip + (a.x - e.clientX) / 220, -1, 1);
    const distance = Math.max(0, travel * a.dir - 3);
    sheet.target =
      a.dir > 0
        ? clamp(0.15 * (1 - Math.exp(-distance / 22)) + 0.00086 * distance, 0, 0.72)
        : clamp(1 - 0.25 * (1 - Math.exp(-distance / 12)) - 0.00145 * distance);
    wake();
  }
  function finish(e: PointerEvent) {
    if (!drag || e.pointerId !== drag.id) return;
    const a = drag;
    drag = null;
    if (!a.dir) return;
    const v = e.timeStamp - a.last < 90 ? clamp(a.v, -3, 3) : 0;
    const commit = e.type === "pointerup" && (a.t > 0.42 || (a.t > 0.19 && a.t + 0.064 * v > 0.42));
    if (sheet) {
      sheet.sound = a.t > 0.065 && !commit;
      settle(a.dir > 0 ? 0 : 1, a.dir * v * 0.54);
    }
    if (commit) return cursor + a.dir;
  }
  function sync(d: number, grid: boolean) {
    const prev = cursor,
      wasOpen = open;
    cursor = d;
    open = grid;
    drag = null;
    if (ready && !grid && !wasOpen && prev !== d && !reduced.matches) {
      const forward = d > prev,
        front = forward ? prev : d,
        back = forward ? d : prev;
      if (!sheet || sheet.tex !== renderSheet(front))
        startSheet(front, back, forward ? 0 : 1, forward ? -0.58 : 0.58);
      else show(back);
      if (sheet) {
        sheet.sound = true;
        settle(forward ? 1 : 0, sheet.v);
      }
    } else {
      clearSheet();
      show(d, grid);
      if (ready && grid !== wasOpen && !reduced.matches) {
        press = 0.62;
        wake();
        if (grid)
          root.querySelector(".fjd-month")?.animate(
            [
              { opacity: 0.2, transform: "translateY(-5px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 175, easing: "ease-out" },
          );
      }
    }
    ready = true;
  }
  function blur() {
    if (drag) cancelTurn();
  }
  function reloadFonts() {
    if (disposed) return;
    cache.clear();
    if (!sheet && ready) show(cursor, open);
  }
  const observer =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          runWeather();
        })
      : null;
  observer?.observe(root);
  document.addEventListener("visibilitychange", runWeather);
  window.addEventListener("blur", blur);
  root.addEventListener("pointermove", tiltBook);
  root.addEventListener("pointerleave", leave);
  reduced.addEventListener("change", resetMotion);
  document.fonts?.addEventListener("loadingdone", reloadFonts);
  void document.fonts?.ready.then(reloadFonts);
  return {
    sync,
    start,
    pull,
    finish,
    cancelTurn,
    isDragging: () => !!drag,
    setSound,
    destroy() {
      disposed = true;
      observer?.disconnect();
      window.removeEventListener("blur", blur);
      document.removeEventListener("visibilitychange", runWeather);
      document.fonts?.removeEventListener("loadingdone", reloadFonts);
      root.removeEventListener("pointermove", tiltBook);
      root.removeEventListener("pointerleave", leave);
      reduced.removeEventListener("change", resetMotion);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(loop);
      if (audio) void audio.close();
    },
  };
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export function JalaliDesk({
  value,
  defaultValue,
  onChange,
  timeZone = "Asia/Tehran",
  showGregorian = true,
  animateLandscape = true,
  showSoundToggle = true,
  showHint = true,
  className,
  ariaLabel = "تقویم شمسی",
}: JalaliDeskProps) {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLButtonElement>(null);
  const dayButton = useRef<HTMLButtonElement>(null);
  const engine = useRef<ReturnType<typeof createRenderer> | null>(null);
  const panelId = useId();
  const [today, setToday] = useState<number>();
  const [local, setLocal] = useState(() => parseDate(defaultValue));
  const [browsing, setBrowsing] = useState<number | null>(null);
  const [sound, setSound] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(false);
  const [painted, setPainted] = useState(false);
  const selected = (value === undefined ? local : parseDate(value)) ?? today;
  const grid = browsing !== null;
  const cursor = browsing ?? selected;
  const focus = useRef<"heading" | "day" | null>(null);
  useEffect(() => {
    function update() {
      setToday(todayIn(timeZone));
    }
    update();
    const id = window.setInterval(update, 30000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", update);
    };
  }, [timeZone]);
  useLayoutEffect(() => {
    const node = root.current!;
    setAudioAvailable(typeof window.AudioContext === "function");
    if (!node.querySelector("canvas")?.getContext("2d")) {
      setPainted(false);
      return;
    }
    const renderer = createRenderer(node, showGregorian, animateLandscape);
    engine.current = renderer;
    setPainted(true);
    return () => {
      renderer.destroy();
      engine.current = null;
    };
  }, [showGregorian, animateLandscape, className]);
  useLayoutEffect(() => {
    if (cursor !== undefined) engine.current?.sync(cursor, grid);
    if (focus.current) {
      const button = focus.current === "day" ? dayButton.current : heading.current;
      button?.focus({ preventScroll: true });
      focus.current = null;
    }
  }, [cursor, grid, showGregorian, animateLandscape, className]);
  useEffect(() => {
    engine.current?.setSound(sound && showSoundToggle);
  }, [sound, showSoundToggle, showGregorian, animateLandscape, className]);
  function select(d: number) {
    if (grid) focus.current = "heading";
    setBrowsing(null);
    if (d === selected) return;
    if (value === undefined) setLocal(d);
    onChange?.(iso(d));
  }
  function browse(d: number) {
    if (grid) setBrowsing(d);
    else select(d);
  }
  function toggle() {
    if (selected === undefined) return;
    engine.current?.cancelTurn();
    focus.current = grid ? "heading" : "day";
    setBrowsing(grid ? null : selected);
  }
  function key(e: KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey || cursor === undefined) return;
    if (engine.current?.isDragging()) {
      if (e.key === "Escape") {
        e.preventDefault();
        engine.current.cancelTurn();
      }
      return;
    }
    if (e.key === "Escape" && grid) {
      e.preventDefault();
      toggle();
      return;
    }
    const delta: Record<string, number> = {
      ArrowLeft: 1,
      ArrowRight: -1,
      ArrowDown: grid ? 7 : 1,
      ArrowUp: grid ? -7 : -1,
    };
    let d: number;
    if (Object.prototype.hasOwnProperty.call(delta, e.key)) d = cursor + delta[e.key];
    else if (e.key === "PageDown" || e.key === "PageUp") d = adjacent(cursor, e.key === "PageDown" ? 1 : -1);
    else if (e.key === "Home") d = first(cursor);
    else if (e.key === "End") d = end(cursor);
    else return;
    e.preventDefault();
    if (grid && d !== cursor) focus.current = "day";
    browse(d);
  }
  function arrow(sign: number) {
    return (
      <button
        type="button"
        className="fjd-arrow"
        aria-label={(grid ? "ماه" : "روز") + (sign > 0 ? " بعد" : " قبل")}
        onClick={() => {
          if (cursor !== undefined) browse(grid ? adjacent(cursor, sign) : cursor + sign);
        }}
      >
        <Icon path={sign > 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </button>
    );
  }
  function renderMonth(d: number) {
    const from = first(d),
      count = end(d) - from + 1;
    const rows = Math.ceil((weekday(from) + count) / 7);
    return (
      <div className="fjd-month">
        <div className="fjd-nav">
          {arrow(-1)}
          <button type="button" className="fjd-today" onClick={() => select(todayIn(timeZone))}>
            برو به امروز
          </button>
          {arrow(1)}
        </div>
        <div
          className="fjd-grid"
          role="group"
          aria-label="انتخاب روز"
          style={{ gridTemplateRows: "0.85fr repeat(" + rows + ",1fr)" }}
        >
          {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((l) => (
            <span key={l} aria-hidden="true">
              {l}
            </span>
          ))}
          {Array.from({ length: count }, (_, i) => {
            const date = from + i;
            return (
              <button
                type="button"
                key={date}
                ref={date === d ? dayButton : undefined}
                style={{ gridColumn: weekday(date) + 1 }}
                tabIndex={date === d ? 0 : -1}
                className={weekday(date) === 6 ? "fjd-friday" : undefined}
                aria-label={full(date)}
                aria-pressed={date === selected}
                aria-current={date === today ? "date" : undefined}
                onClick={() => select(date)}
              >
                {toFaDigits(i + 1)}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  const p = cursor === undefined ? null : parts(cursor);
  return (
    <div className={["fjd-root", className].filter(Boolean).join(" ")} dir="rtl" lang="fa">
      <div
        className="fjd-book"
        role="group"
        ref={root}
        aria-label={ariaLabel}
        onKeyDown={key}
        data-painted={painted}
      >
        <div className="fjd-binding">
          <div className="fjd-stack">
            <div className="fjd-leaves" />
            <canvas className="fjd-still" aria-hidden="true" />
            <canvas className="fjd-atmosphere" aria-hidden="true" />
            <canvas className="fjd-motion" aria-hidden="true" />
            <div className="fjd-sheen" />
            <canvas className="fjd-wire" aria-hidden="true" />
            <button
              type="button"
              className="fjd-heading"
              ref={heading}
              aria-expanded={grid}
              aria-controls={panelId}
              onClick={toggle}
              aria-label={
                p
                  ? p.month + " " + toFaDigits(p.year) + "، " + (grid ? "بازگشت به روز" : "انتخاب تاریخ")
                  : "انتخاب تاریخ"
              }
            >
              {p && (
                <>
                  {p.month} {toFaDigits(p.year)}
                </>
              )}
            </button>
            <div
              id={panelId}
              className="fjd-page"
              data-month={grid}
              onPointerDown={(e) => engine.current?.start(e.nativeEvent, e.currentTarget)}
              onPointerMove={(e) => engine.current?.pull(e.nativeEvent)}
              onPointerUp={(e) => {
                const next = engine.current?.finish(e.nativeEvent);
                if (next !== undefined) select(next);
              }}
              onPointerCancel={(e) => engine.current?.finish(e.nativeEvent)}
              onLostPointerCapture={(e) => engine.current?.finish(e.nativeEvent)}
            >
              {cursor !== undefined &&
                p &&
                (grid ? (
                  renderMonth(cursor)
                ) : (
                  <>
                    <div className="fjd-center">
                      {arrow(-1)}
                      <div className="fjd-date">
                        <strong>{toFaDigits(p.day)}</strong>
                        <span>{p.weekday}</span>
                      </div>
                      {arrow(1)}
                    </div>
                    <div className="fjd-foot">
                      <button type="button" className="fjd-today" onClick={() => select(todayIn(timeZone))}>
                        امروز
                      </button>
                      {showGregorian && (
                        <time dir="ltr" lang="en" dateTime={iso(cursor)}>
                          {greg.format(cursor * day)}
                        </time>
                      )}
                    </div>
                  </>
                ))}
            </div>
          </div>
        </div>
      </div>
      {(showHint || (showSoundToggle && audioAvailable)) && (
        <div className="fjd-guidebar">
          {showHint && (
            <p className="fjd-guide">
              {grid ? "یک روز را انتخاب کن یا با Esc برگرد" : "برگه را بالا بکش یا روی نام ماه بزن"}
            </p>
          )}
          {showSoundToggle && audioAvailable && (
            <button
              type="button"
              className="fjd-sound"
              aria-label="صدای ورق زدن"
              aria-pressed={sound}
              onClick={() => setSound((v) => !v)}
            >
              <Icon
                path={
                  "M3 9h4l5-4v14l-5-4H3z " + (sound ? "M16 8q4 4 0 8m3-11q7 7 0 14" : "M16 9l6 6m-6 0 6-6")
                }
              />
            </button>
          )}
        </div>
      )}
      <div role="status" className="fjd-sr">
        {p && cursor !== undefined && (grid ? p.month + " " + toFaDigits(p.year) : full(cursor))}
      </div>
    </div>
  );
}
