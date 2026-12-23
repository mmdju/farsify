import type { ArcItem, TargetKey } from '@/content/site';
import { createArcProgram } from './shaders';

/**
 * ArcGallery engine — an imperative WebGL2 card carousel.
 *
 * Cards are laid out on a horizontal strip in "card units" (`drag.off`), wrapped
 * infinitely, rendered on a curved 3D swell with a spring-damped position and
 * bend, revealed with a staggered wipe when the stage first scrolls into view,
 * and driven by pointer drag, touch swipe, horizontal / shift-wheel, vertical
 * page scroll (subtle drift), prev/next buttons and clicks on a card photo.
 *
 * The engine owns everything outside React's render tree (GL resources, canvases,
 * observers, listeners, rAF loop) and exposes a tiny controller back to React:
 * `step(±1)` for the prev/next buttons and `destroy()` for unmount cleanup.
 * If WebGL2 or the shaders are unavailable it calls `onFallback` so the React
 * component can show the scrollable card fallback instead.
 */

export interface ArcGalleryOptions {
  /** Stage element (`#arc-pane`) — receives pointer/wheel listeners and hosts the layers */
  pane: HTMLElement;
  /** Canvas the WebGL2 scene is drawn into */
  canvas: HTMLCanvasElement;
  /** Hover puck that follows the pointer over card photos */
  cursor: HTMLElement;
  items: ArcItem[];
  /** Called once when WebGL2 is unavailable; React swaps in the fallback cards */
  onFallback?: () => void;
  /** Called when a card with a `target` is activated (so the overview can switch tabs) */
  onSelectTarget?: (target: TargetKey) => void;
}

export interface ArcGalleryController {
  /** Move the strip by `delta` cards (+1 = next, -1 = previous). */
  step(delta: number): void;
  destroy(): void;
}

const NOOP_CONTROLLER: ArcGalleryController = {
  step() {},
  destroy() {},
};

/** Strip spring + bend spring tuning (critically-ish damped). */
const POS_STIFFNESS = 34;
const POS_DAMPING = 2 * Math.sqrt(34) * 0.95;
const BEND_STIFFNESS = 28;
const BEND_DAMPING = 2 * Math.sqrt(28) * 0.8;

function createSolidTexture(gl: WebGL2RenderingContext, pixel: Uint8Array): WebGLTexture | null {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return texture;
}

export function createArcGallery(options: ArcGalleryOptions): ArcGalleryController {
  const { pane, canvas: el, cursor: dot, items: ITEMS, onFallback, onSelectTarget } = options;

  const context = el.getContext('webgl2', { premultipliedAlpha: true, antialias: true });
  if (!context) {
    onFallback?.();
    return NOOP_CONTROLLER;
  }
  const gl = context;

  const program = createArcProgram(gl);
  if (!program) {
    onFallback?.();
    return NOOP_CONTROLLER;
  }

  /* ── Look & feel constants ─────────────────────────────────────────── */

  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const curve = 1;
  const split = 1;
  const parallax = 1;
  const ratio = 1.48; // photo aspect (3:2-ish) used for layout until images load
  const titleWeight = 580;
  const captionWeight = 400;
  const n = ITEMS.length;

  /* ── Direction + type stacks (the page is RTL / Persian) ───────────── */

  const paneStyle = getComputedStyle(pane);
  const accent = paneStyle.getPropertyValue('--arc-accent').trim();
  const ink = paneStyle.getPropertyValue('--arc-caption').trim();
  // Dark placeholder tint shown for a moment before each photo finishes loading.
  const [phR = 0, phG = 0, phB = 0] = paneStyle
    .getPropertyValue('--arc-placeholder')
    .trim()
    .split(/\s+/)
    .map((channel) => {
      const value = Number(channel);
      return Number.isFinite(value) ? value : 0;
    });
  const rtl = paneStyle.direction === 'rtl';
  /** +1 = strip flows to the right (LTR), -1 = strip flows to the left (RTL). */
  const stripDir = rtl ? -1 : 1;
  const bodyFamily = paneStyle.fontFamily || 'sans-serif';
  const displayFamily = paneStyle.getPropertyValue('--font-display').trim() || bodyFamily;

  // Text canvas metrics (in ems, alphabetic baseline).
  const titleBaseline = 1.08; // title baseline below the top of the card, in title ems
  const capFirst = 1.82; // first caption baseline below the photo, in caption ems
  const capLead = 1.62; // caption line advance, in ems
  const capBlock = 5.5; // total caption block reserved below the photo, in ems

  /* ── Geometry: one subdivided quad, re-drawn once per visible card ──── */

  const SX = 48;
  const SY = 6;
  const verts: number[] = [];
  for (let sj = 0; sj <= SY; sj++) {
    for (let si = 0; si <= SX; si++) verts.push(si / SX - 0.5, sj / SY - 0.5);
  }
  const indices: number[] = [];
  for (let ij = 0; ij < SY; ij++) {
    for (let ii = 0; ii < SX; ii++) {
      const a = ij * (SX + 1) + ii;
      indices.push(a, a + 1, a + SX + 1, a + 1, a + SX + 2, a + SX + 1);
    }
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

  const uLoc = (name: string) => gl.getUniformLocation(program, name);
  const U = {
    view: uLoc('uView'),
    center: uLoc('uCenter'),
    size: uLoc('uSize'),
    bend: uLoc('uBend'),
    dist: uLoc('uDist'),
    split: uLoc('uSplit'),
    reveal: uLoc('uReveal'),
    text: uLoc('uText'),
    photo: uLoc('uPhoto'),
    img: uLoc('uImg'),
    radius: uLoc('uRadius'),
    aspect: uLoc('uPhotoAspect'),
    par: uLoc('uPar'),
  };

  /* ── Assets: photos (for the rounded window) + per-card text textures ─ */

  const pictures = ITEMS.map((item) => {
    const image = new Image();
    image.referrerPolicy = 'no-referrer';
    image.decoding = 'async';
    image.src = item.image;
    return image;
  });

  // Start with 1×1 placeholders so drawing is always valid before assets arrive.
  const textures = ITEMS.map(() => createSolidTexture(gl, new Uint8Array([0, 0, 0, 0])));
  const photos = ITEMS.map(() => createSolidTexture(gl, new Uint8Array([phR, phG, phB, 255])));

  // Keep photo textures around 1024 px on their longest side: cards render at
  // most 520 CSS px wide with DPR capped at 2, so this stays sharp while
  // saving roughly a third of the GPU memory and upload time on phones.
  const MAX_TEXTURE_SIDE = 1024;

  function upload(i: number) {
    const image = pictures[i];
    if (!image.complete || !image.naturalWidth) return;

    let source: HTMLImageElement | HTMLCanvasElement = image;
    const longest = Math.max(image.naturalWidth, image.naturalHeight);
    if (longest > MAX_TEXTURE_SIDE) {
      const scale = MAX_TEXTURE_SIDE / longest;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      if (context) {
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        source = canvas;
      }
    }

    gl.bindTexture(gl.TEXTURE_2D, photos[i]);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  /* ── Layout state ──────────────────────────────────────────────────── */

  let W = 0;
  let H = 0;
  let dpr = 1;
  let size = { w: 0, h: 0, img: 0, top: 0, name: 0, cap: 0, wrap: 0 };
  let gap = 0;

  /** Paints one card's title + wrapped caption into a 2D canvas and uploads it as a texture. */
  function paint(i: number) {
    const item = ITEMS[i];
    const cw = Math.round(size.w * dpr);
    const ch = Math.round(size.h * dpr);
    if (!cw || !ch) return;

    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const g = c.getContext('2d');
    if (!g) return;

    // RTL copy is flush to the right edge of the card texture, LTR to the left.
    g.direction = rtl ? 'rtl' : 'ltr';
    g.textAlign = rtl ? 'right' : 'left';
    const ax = rtl ? cw : 0;
    g.textBaseline = 'alphabetic';

    const nameSz = size.name * dpr;
    g.font = titleWeight + ' ' + nameSz + 'px ' + displayFamily;
    g.fillStyle = accent;
    g.fillText(item.title, ax, nameSz * titleBaseline);

    const top = size.top * dpr;
    const imageHeight = size.img * dpr;
    if (item.caption) {
      const fsz = size.cap * dpr;
      g.font = captionWeight + ' ' + fsz + 'px ' + bodyFamily;
      g.fillStyle = ink;
      let line = '';
      let y = top + imageHeight + fsz * capFirst;
      const words = item.caption.split(' ');
      for (let wIdx = 0; wIdx < words.length; wIdx++) {
        const word = words[wIdx];
        const test = line ? line + ' ' + word : word;
        if (g.measureText(test).width > size.wrap * dpr && line) {
          g.fillText(line, ax, y);
          line = word;
          y += fsz * capLead;
        } else {
          line = test;
        }
      }
      if (line) g.fillText(line, ax, y);
    }

    gl.bindTexture(gl.TEXTURE_2D, textures[i]);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  function paintAll() {
    for (let i = 0; i < n; i++) paint(i);
  }

  /** Sizes the canvas and recomputes the card box for the current stage dimensions. */
  function layout() {
    W = pane.clientWidth;
    H = pane.clientHeight;
    if (!W || !H) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    el.width = Math.round(W * dpr);
    el.height = Math.round(H * dpr);

    const phone = W < 640;
    const upright = !phone && W < 1024 && H > W;
    const w = phone
      ? Math.min(W * 0.8, 380)
      : upright
        ? Math.min(W * 0.64, 520)
        : Math.min(W * 0.34, 520, (H * 0.84) / (0.044 * 1.6 + 1 / ratio + 0.033 * capBlock));
    const name = Math.max(w * 0.044, 15.5);
    const cap = Math.max(w * 0.033, 13);
    const wrap = phone ? w * 0.92 : w * 0.78;
    const top = name * 1.6;
    const imH = w / ratio;

    size = { w, h: top + imH + cap * capBlock, img: imH, top, name, cap, wrap };
    gap = phone ? 14 : upright ? 18 : 22;
    paintAll();
  }

  /* ── Animation state ───────────────────────────────────────────────── */

  let raf = 0;
  let then = performance.now();
  let started = false;
  let running = false;
  let visible = false;

  const pos = { x: 0, v: 0 }; // spring-followed strip position (in cards)
  const bend = { x: 0, v: 0 }; // curved swell amount, driven by strip speed
  const drag = { off: 0, vel: 0, down: false, x: 0, t: 0, v: 0, moved: 0, id: -1 };
  let born = Infinity; // timestamp when the reveal started
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, inside: false };
  let hovered = -1;
  const hits: { x: number; i: number }[] = [];

  const motionQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
  let reduced = motionQuery?.matches ?? false;
  const onMotionChange = () => {
    reduced = motionQuery?.matches ?? false;
  };
  motionQuery?.addEventListener?.('change', onMotionChange);

  function frame(now: number) {
    if (!W || !H) {
      running = false;
      return;
    }
    const dt = Math.min(0.05, (now - then) / 1000);
    then = now;

    const stepPx = size.w + gap;

    // Inertia after a drag / wheel / button nudge
    if (!drag.down) {
      drag.off += drag.vel * dt;
      drag.vel *= Math.exp(-dt * 2.2);
    }

    const goal = drag.off;
    if (!started) {
      pos.x = goal;
      started = true;
    }

    // Sub-step the springs so large frame gaps stay stable
    const sub = Math.ceil(dt / 0.008);
    for (let q = 0; q < sub; q++) {
      const h = dt / sub;
      pos.v += (POS_STIFFNESS * (goal - pos.x) - POS_DAMPING * pos.v) * h;
      pos.x += pos.v * h;
      const target = reduced ? 0 : Math.min(1.4, Math.abs(pos.v) * 0.55) * curve;
      bend.v += (BEND_STIFFNESS * (target - bend.x) - BEND_DAMPING * bend.v) * h;
      bend.x += bend.v * h;
    }
    const spl = reduced ? 0 : clamp(pos.v * 0.0022, -0.008, 0.008) * split;

    gl.viewport(0, 0, el.width, el.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(program);
    gl.bindVertexArray(vao);
    gl.uniform2f(U.view, W, H);
    gl.uniform2f(U.size, size.w, size.h);
    gl.uniform1f(U.bend, bend.x);
    gl.uniform1f(U.dist, Math.max(900, W * 1.1));
    gl.uniform1f(U.split, spl);
    gl.uniform1i(U.text, 0);
    gl.uniform1i(U.photo, 1);
    gl.uniform4f(U.img, 0, size.top, size.w, size.img);
    gl.uniform1f(U.radius, 10);

    const cy = H * 0.04;
    hovered = -1;
    hits.length = 0;
    let cursorMoving = false;

    const since = reduced ? 99 : (performance.now() - born) / 1000;
    const base = Math.floor(pos.x);
    const reach = Math.ceil((W / 2 + size.w) / Math.max(1, stepPx)) + 1;

    for (let k = base - reach; k <= base + reach; k++) {
      const i = ((k % n) + n) % n;
      const x = (k - pos.x) * stepPx * stripDir;
      if (Math.abs(x) > W / 2 + size.w) continue;

      // Staggered wipe-in: cards reveal centre-out (x = 0 first), bottom-up
      const t = clamp((since - 0.15 - ((x + W / 2) / W) * 0.45) / 1.1);
      const rv = 1 - Math.pow(1 - t, 3);
      if (rv <= 0) continue;

      gl.uniform1f(U.reveal, rv);
      gl.uniform1f(U.par, reduced ? 0 : clamp(x / (W * 0.5), -1.4, 1.4) * parallax);
      gl.uniform1f(
        U.aspect,
        pictures[i].naturalWidth ? pictures[i].naturalWidth / pictures[i].naturalHeight : ratio,
      );
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, photos[i]);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, textures[i]);
      gl.uniform2f(U.center, x, cy);
      hits.push({ x, i });
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

      // Hover hit-test against the card's photo window
      const top = cy - size.h / 2 + size.top;
      if (
        ptr.inside &&
        !drag.down &&
        Math.abs(ptr.tx - x) < size.w / 2 &&
        ptr.ty > top &&
        ptr.ty < top + size.img
      ) {
        hovered = i;
      }
    }

    // Smooth pointer-following hover puck
    const kLerp = 1 - Math.exp(-dt * 10);
    ptr.x += (ptr.tx - ptr.x) * kLerp;
    ptr.y += (ptr.ty - ptr.y) * kLerp;
    const onGoal = hovered >= 0 && !reduced ? 1 : 0;
    if (
      Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y) > 0.3 ||
      Math.abs(onGoal - ptr.on) > 1e-3
    ) {
      cursorMoving = true;
    }
    ptr.on += (onGoal - ptr.on) * (1 - Math.exp(-dt * 9));
    dot.style.transform =
      'translate3d(' +
      (W / 2 + ptr.x).toFixed(1) +
      'px, ' +
      (H / 2 + ptr.y).toFixed(1) +
      'px, 0) translate(-50%, -50%) scale(' +
      ptr.on.toFixed(3) +
      ')';
    el.style.cursor = hovered >= 0 && ITEMS[hovered].href ? 'pointer' : '';

    const moving =
      (Number.isFinite(since) && since < 2) ||
      Math.abs(goal - pos.x) > 1e-4 ||
      Math.abs(pos.v) > 1e-3 ||
      bend.x > 1e-3 ||
      Math.abs(bend.v) > 1e-3 ||
      drag.down ||
      Math.abs(drag.vel) > 1e-3 ||
      cursorMoving;
    if (visible && moving) raf = requestAnimationFrame(frame);
    else running = false;
  }

  function wake() {
    if (running || !visible) return;
    running = true;
    then = performance.now();
    raf = requestAnimationFrame(frame);
  }

  /* ── Visibility + reveal gating ────────────────────────────────────── */

  let assetsReady = false;
  let revealed = false;

  function tryStartReveal() {
    if (assetsReady && visible && !revealed) {
      revealed = true;
      born = performance.now();
    }
  }

  function syncVisibility() {
    const r = pane.getBoundingClientRect();
    const inView = r.bottom > -120 && r.top < (window.innerHeight || 900) + 120;
    if (inView !== visible) {
      visible = inView;
      tryStartReveal();
      wake();
    } else if (visible) {
      tryStartReveal();
    }
  }

  let io: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        tryStartReveal();
        wake();
      },
      { rootMargin: '120px' },
    );
    io.observe(pane);
  } else {
    visible = true;
  }

  layout();
  syncVisibility();

  /* ── Asset readiness ───────────────────────────────────────────────── */

  let disposed = false;
  const pictureLoadHandlers = pictures.map((image, i) => {
    const onLoad = () => {
      upload(i);
      wake();
    };
    if (image.complete && image.naturalWidth) {
      upload(i);
    } else {
      image.addEventListener('load', onLoad);
    }
    return onLoad;
  });

  const readyTimer = window.setTimeout(() => {
    assetsReady = true;
    tryStartReveal();
    wake();
  }, 350);

  const allCopy = ITEMS.map((item) => item.title + ' ' + item.caption).join(' ');
  const fontsReady: Promise<unknown> =
    document.fonts && document.fonts.ready
      ? document.fonts.ready.then(() =>
          Promise.all([
            document.fonts.load(titleWeight + ' 20px ' + displayFamily, allCopy).catch(() => []),
            document.fonts.load(captionWeight + ' 14px ' + bodyFamily, allCopy).catch(() => []),
          ]),
        )
      : Promise.resolve();
  Promise.all([
    fontsReady,
    ...pictures.map((image) => (image.decode ? image.decode().catch(() => {}) : Promise.resolve())),
  ]).then(() => {
    if (disposed) return;
    window.clearTimeout(readyTimer);
    paintAll();
    for (let i = 0; i < n; i++) upload(i);
    assetsReady = true;
    tryStartReveal();
    wake();
  });

  let roTimer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(roTimer);
    roTimer = window.setTimeout(() => {
      layout();
      syncVisibility();
      wake();
    }, 80);
  });
  ro.observe(pane);

  /* ── Pointer input ─────────────────────────────────────────────────── */

  const onHoverMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const b = pane.getBoundingClientRect();
    ptr.tx = e.clientX - b.left - b.width / 2;
    ptr.ty = e.clientY - b.top - b.height / 2;
    if (!ptr.inside) {
      ptr.x = ptr.tx;
      ptr.y = ptr.ty;
    }
    ptr.inside = true;
    wake();
  };

  const onPointerLeave = () => {
    ptr.inside = false;
    wake();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (reduced || e.button !== 0) return;
    drag.down = true;
    drag.id = e.pointerId;
    drag.x = e.clientX;
    drag.t = performance.now();
    drag.v = 0;
    drag.vel = 0;
    drag.moved = 0;
    wake();
  };

  const onDragMove = (e: PointerEvent) => {
    if (!drag.down || e.pointerId !== drag.id) return;
    const now = performance.now();
    const dx = e.clientX - drag.x;
    drag.moved += Math.abs(dx);
    if (drag.moved > 6 && !pane.hasPointerCapture(e.pointerId)) pane.setPointerCapture(e.pointerId);
    const stepPx = Math.max(1, size.w + gap);
    // Content follows the finger: mirrored in RTL so cards travel right-to-left.
    drag.off -= (dx / stepPx) * stripDir;
    const v = ((-dx / stepPx) * stripDir) / Math.max(0.008, (now - drag.t) / 1000);
    drag.v += (v - drag.v) * 0.35;
    drag.x = e.clientX;
    drag.t = now;
  };

  const endDrag = (e: PointerEvent) => {
    if (!drag.down || e.pointerId !== drag.id) return;
    drag.down = false;
    drag.vel = clamp(drag.v, -6, 6);
    wake();
  };

  pane.addEventListener('pointermove', onHoverMove);
  pane.addEventListener('pointerleave', onPointerLeave);
  pane.addEventListener('pointerdown', onPointerDown);
  pane.addEventListener('pointermove', onDragMove);
  // Listen on window: before pointer capture kicks in (first 6px of movement) the
  // pointer can leave the stage, and a release outside it must still end the drag.
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* ── Card activation ───────────────────────────────────────────────── */

  const onClick = (e: MouseEvent) => {
    if (drag.moved > 6) return; // it was a drag, not a click
    let at = hovered;
    if (at < 0) {
      const b = pane.getBoundingClientRect();
      const tx = e.clientX - b.left - b.width / 2;
      const ty = e.clientY - b.top - b.height / 2;
      const top = H * 0.04 - size.h / 2 + size.top;
      for (let hIdx = 0; hIdx < hits.length; hIdx++) {
        if (Math.abs(tx - hits[hIdx].x) < size.w / 2 && ty > top && ty < top + size.img) {
          at = hits[hIdx].i;
          break;
        }
      }
    }
    const item = at >= 0 ? ITEMS[at] : null;
    if (!item) return;

    // Jump the targets section to the matching world, then glide to the section.
    if (item.target) onSelectTarget?.(item.target);
    const dest = item.href ? document.querySelector(item.href) : null;
    if (dest) dest.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };
  el.addEventListener('click', onClick);

  /* ── Horizontal wheel / trackpad swipe ─────────────────────────────── */

  const onWheel = (e: WheelEvent) => {
    if (reduced) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1;
      const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
      drag.vel = 0;
      drag.off += (d / Math.max(1, size.w + gap)) * 0.9 * stripDir;
      wake();
    }
  };
  pane.addEventListener('wheel', onWheel, { passive: false });

  /* ── Page scroll: drift the strip slightly while the stage is visible ─ */

  let lastScrollY = window.scrollY;
  const onScroll = () => {
    syncVisibility();
    const dy = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    if (reduced || !visible || Math.abs(dy) < 0.5) return;
    drag.off += (dy / Math.max(1, (size.w + gap) * 1.8)) * stripDir;
    wake();
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Controller ────────────────────────────────────────────────────── */

  return {
    step(delta: number) {
      drag.vel = 0;
      drag.off += delta;
      // Reduced motion: jump straight to the new card instead of springing to it.
      if (reduced) {
        pos.x = drag.off;
        pos.v = 0;
      }
      wake();
    },
    destroy() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(readyTimer);
      window.clearTimeout(roTimer);
      io?.disconnect();
      ro.disconnect();

      pane.removeEventListener('pointermove', onHoverMove);
      pane.removeEventListener('pointerleave', onPointerLeave);
      pane.removeEventListener('pointerdown', onPointerDown);
      pane.removeEventListener('pointermove', onDragMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      pane.removeEventListener('wheel', onWheel);
      el.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      motionQuery?.removeEventListener?.('change', onMotionChange);

      pictures.forEach((image, i) => image.removeEventListener('load', pictureLoadHandlers[i]));

      el.style.cursor = '';
      dot.style.transform = '';
      gl.deleteProgram(program);
      gl.deleteVertexArray(vao);
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      textures.forEach((texture) => gl.deleteTexture(texture));
      photos.forEach((texture) => gl.deleteTexture(texture));
    },
  };
}
