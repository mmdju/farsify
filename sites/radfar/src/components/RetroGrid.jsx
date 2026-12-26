import { useEffect, useRef } from 'react';

/**
 * Retro perspective floor at the bottom of the hero, drawn on a 2D canvas.
 * It rises from the horizon over 1800ms and then scrolls its horizontal lines
 * slowly towards the viewer. The loop only runs while the hero is on screen and
 * the tab is visible; reduced-motion visitors get the static grid immediately.
 */
const REVEAL_MS = 1800;

const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function RetroGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = canvas?.parentElement;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const speed = Number(canvas.dataset.speed) || 1;
    let strokeColor = getComputedStyle(canvas).color;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let floorSize = 0;
    let lineCount = 0;
    let rowStep = 1;

    let rafId = 0;
    let running = false;
    let started = false;
    let done = false;
    let revealStart = 0;
    let scrollOffset = 0;
    let lastTick = 0;

    const measure = () => {
      const rect = wrapper.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      floorSize = Math.min(240, height * 0.82);
      lineCount = Math.ceil(width / 2 / floorSize) + 6;
      rowStep = (floorSize / Math.max(height - floorSize, 1)) * 0.5;
    };

    const draw = (offset, reveal, elapsedMs) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;

      // Perspective lines fanning out from the vanishing point to the bottom edge.
      for (let i = -lineCount; i <= lineCount; i++) {
        const bottomX = width / 2 + i * floorSize;
        const startX = width / 2 + (i * floorSize) / height;
        const startY = 1;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(startX + (bottomX - startX) * reveal, startY + (height - startY) * reveal);
        ctx.stroke();
      }

      // Horizontal lines: spacing grows geometrically towards the bottom edge.
      const revealClamped = Math.min(1, elapsedMs / REVEAL_MS);
      const revealEase = 1 - Math.pow(1 - revealClamped, 5);
      const horizonSkip = ((height / 1.5 - 1) / (height - 1)) * (1 - revealEase);
      ctx.beginPath();
      for (let i = 0; i < 400; i++) {
        const v = 1 + (i + offset) * rowStep;
        const y = height / v;
        if (y < 1.5) break;
        if ((v - 1) / (height - 1) < horizonSkip) continue;
        const snappedY = Math.round(y) + 0.5;
        ctx.moveTo(0, snappedY);
        ctx.lineTo(width, snappedY);
      }
      ctx.stroke();
    };

    const snapshot = () => {
      if (!started) return { reveal: 0, elapsedMs: 0 };
      const elapsedMs = performance.now() - revealStart;
      const clamped = Math.min(1, elapsedMs / REVEAL_MS);
      return { reveal: easeOutExpo(clamped), elapsedMs };
    };

    const tick = (now) => {
      if (!running) return;
      const dt = Math.min((now - lastTick) / 1000, 0.05);
      lastTick = now;
      const clamped = revealStart > 0 ? Math.min(1, (now - revealStart) / REVEAL_MS) : 0;
      const reveal = easeOutExpo(clamped);
      const elapsedMs = revealStart > 0 ? now - revealStart : 0;
      if (clamped >= 1) done = true;
      scrollOffset = (((scrollOffset - speed * dt) % 1) + 1) % 1;
      draw(scrollOffset, reveal, elapsedMs);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      lastTick = performance.now();
      if (!started) {
        revealStart = performance.now();
        started = true;
      }
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    measure();
    if (!reducedMotion && !done) wrapper.classList.add('is-entering');
    if (done) draw(0, 1, 999999);
    else draw(0, 0, 0);

    const resizeObserver = new ResizeObserver(() => {
      measure();
      if (!running) {
        const { reveal, elapsedMs } = snapshot();
        draw(scrollOffset, reveal, elapsedMs);
      }
    });
    resizeObserver.observe(wrapper);

    const themeObserver = new MutationObserver(() => {
      strokeColor = getComputedStyle(canvas).color;
      if (!running) {
        const { reveal, elapsedMs } = snapshot();
        draw(scrollOffset, reveal, elapsedMs);
      }
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    if (reducedMotion) {
      started = true;
      done = true;
      revealStart = performance.now() - REVEAL_MS * 2;
      draw(0, 1, 999999);
      return () => {
        resizeObserver.disconnect();
        themeObserver.disconnect();
      };
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(wrapper);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      wrapper.classList.remove('is-entering');
    };
  }, []);

  return (
    <div className="retro-grid" aria-hidden="true">
      <canvas ref={canvasRef} className="retro-grid__canvas" data-speed="0.35"></canvas>
    </div>
  );
}
