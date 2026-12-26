import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/scroll';

/**
 * Accent-coloured click spark: a fixed, click-through canvas that draws eight short
 * rays for 300ms whenever a link, button, summary or [role=button] is pressed.
 * The colour comes from the `--accent-rgb` token so it follows the active theme.
 */
const SPARK_LIFETIME_MS = 300;
const INTERACTIVE_SELECTOR = 'a, button, summary, [role="button"]';

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export function ClickSpark() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let sparks = [];
    let rafId = 0;
    let strokeColor = '';

    const readColor = () => {
      const triplet = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim();
      strokeColor = triplet ? `rgb(${triplet})` : '';
    };
    readColor();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
    };

    const render = (now) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      sparks = sparks.filter((spark) => now - spark.start < SPARK_LIFETIME_MS);

      ctx.lineWidth = 1;
      ctx.lineCap = 'round';
      ctx.strokeStyle = strokeColor;

      for (const spark of sparks) {
        const progress = (now - spark.start) / SPARK_LIFETIME_MS;
        const inner = easeOutCubic(progress) * 16;
        const length = 12 * (1 - progress);
        ctx.globalAlpha = (1 - progress) * 0.45;
        for (let i = 0; i < 8; i++) {
          const angle = spark.rot + (i / 8) * Math.PI * 2;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          ctx.beginPath();
          ctx.moveTo(spark.x + cos * inner, spark.y + sin * inner);
          ctx.lineTo(spark.x + cos * (inner + length), spark.y + sin * (inner + length));
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      rafId = sparks.length ? requestAnimationFrame(render) : 0;
    };

    const onPointerDown = (event) => {
      if (event.button !== 0 || prefersReducedMotion()) return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target || !target.closest(INTERACTIVE_SELECTOR)) return;
      readColor();
      if (!strokeColor) return;
      sparks.push({
        x: event.clientX,
        y: event.clientY,
        start: performance.now(),
        rot: Math.random() * Math.PI,
      });
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('pointerdown', onPointerDown);

    return () => {
      cancelAnimationFrame(rafId);
      sparks = [];
      rafId = 0;
      window.removeEventListener('resize', resize);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="click-spark" aria-hidden="true"></canvas>;
}
