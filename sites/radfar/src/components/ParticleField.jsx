import { useEffect, useRef } from 'react';

/**
 * Fixed star/particle layer behind the page content (z-index -1).
 *
 *  - Two layers of dots are spread over the whole document: small base "stars" and
 *    larger accent specks, denser near the viewport edges.
 *  - On first paint they fly out from a point below the viewport centre.
 *  - They scroll with the page, fade around the retro-grid floor and the closing CTA,
 *    thin out beside the 1120px content grid and below the main content start.
 *  - Colours come from CSS custom properties (`--particle-base-rgb`, `--particle-accent-rgb`),
 *    re-read whenever the theme changes.
 */

const REVEAL_STAGGER_MS = 850;
const REVEAL_DURATION_MS = 600;
const REVEAL_TOTAL_MS = REVEAL_STAGGER_MS + REVEAL_DURATION_MS + 80;
const REVEAL_START_SCALE = 0.45;
const GRID_FADE_DISTANCE = 90;
const CTA_FADE_HEIGHT = 90;
const CTA_FADE_EDGE = 70;
const EDGE_DENSITY_FLOOR = 0.32;
const CONTENT_FADE_FLOOR = 0.62;
const CONTENT_FADE_DISTANCE = 500;
const SIDE_FADE_FLOOR = 0.55;
const SIDE_FADE_RANGE = 400;
const SIDE_FADE_RAMP = 50;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

const clamp01 = (value) => (value < 0 ? 0 : value > 1 ? 1 : value);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export function ParticleField({ density = 0.72, top = 72, max = 2560, contentStart = '#work' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const densityFactor = Number(density) || 1;
    const topOffset = Number(top) || 0;
    const maxWidth = Number(max) || 2560;
    const contentStartSelector = contentStart;

    let width = 0;
    let height = 0;
    let docHeight = 0;
    let dpr = 1;
    let gridTop = 0;
    let gridBottom = 0;
    let ctaTop = 0;
    let contentLeft = 0;
    let contentRight = 0;
    let contentStartY = 0;

    let revealStart = 0;
    let baseParticles = [];
    let accentParticles = [];
    let centerX = 0;
    let centerY = 0;
    let diagonal = 1;
    let baseColor = '';
    let accentColor = '';

    const isLightTheme = () => document.documentElement.getAttribute('data-theme') === 'light';
    const readRgb = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    const refreshColors = () => {
      baseColor = readRgb('--particle-base-rgb');
      accentColor = readRgb('--particle-accent-rgb');
    };
    refreshColors();

    const gridFade = (docY) => {
      if (gridBottom <= gridTop || docY <= gridTop - GRID_FADE_DISTANCE || docY >= gridBottom + GRID_FADE_DISTANCE) return 1;
      if (docY >= gridTop && docY <= gridBottom) return 0;
      return docY < gridTop ? (gridTop - docY) / GRID_FADE_DISTANCE : (docY - gridBottom) / GRID_FADE_DISTANCE;
    };

    const ctaFade = (x, docY) => {
      if (!ctaTop) return 1;
      const vertical = clamp01((docY - (ctaTop - CTA_FADE_HEIGHT)) / CTA_FADE_HEIGHT);
      if (vertical <= 0) return 1;
      const horizontal = clamp01(Math.min(x - contentLeft, contentRight - x) / CTA_FADE_EDGE);
      return 1 - vertical * horizontal;
    };

    const edgeDensity = (x) => {
      const n = Math.abs(x - width / 2) / (width / 2);
      return EDGE_DENSITY_FLOOR + (1 - EDGE_DENSITY_FLOOR) * Math.pow(n, 1.4);
    };

    const contentFade = (docY) => {
      if (!contentStartY || docY <= contentStartY) return 1;
      const n = (docY - contentStartY) / CONTENT_FADE_DISTANCE;
      return n >= 1 ? CONTENT_FADE_FLOOR : 1 - (1 - CONTENT_FADE_FLOOR) * n;
    };

    const sideFade = (x) => {
      const n = Math.max(x - contentRight, contentLeft - x);
      if (n <= 0 || n >= SIDE_FADE_RANGE) return 1;
      const ramp = Math.min(n / SIDE_FADE_RAMP, 1);
      const strength = 1 - n / SIDE_FADE_RANGE;
      return 1 - (1 - SIDE_FADE_FLOOR) * ramp * strength;
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const buildParticles = () => {
      const area = width * docHeight;
      const baseCount = Math.min(1200, Math.round((area / 9800) * densityFactor));
      const accentCount = Math.min(440, Math.round((area / 21000) * densityFactor));
      const minY = Math.min(topOffset, docHeight - 1);
      centerX = width / 2;
      centerY = (window.scrollY || window.pageYOffset || 0) + height * 0.42;
      diagonal = Math.hypot(width, height) || 1;
      const revealDelayFor = (x, y) => Math.min(Math.hypot(x - centerX, y - centerY) / diagonal, 1) * REVEAL_STAGGER_MS;

      baseParticles = Array.from({ length: baseCount }, () => {
        const x = randomBetween(0, width);
        const y = randomBetween(minY, docHeight);
        return {
          x,
          y,
          radius: Math.random() < 0.82 ? randomBetween(0.5, 1.3) : randomBetween(1.3, 2.1),
          baseAlpha: randomBetween(0.32, 0.85),
          revealDelay: revealDelayFor(x, y),
        };
      });
      accentParticles = Array.from({ length: accentCount }, () => {
        const x = randomBetween(0, width);
        const y = randomBetween(minY, docHeight);
        return {
          x,
          y,
          radius: randomBetween(0.8, 2.1),
          baseAlpha: randomBetween(0.55, 1),
          revealDelay: revealDelayFor(x, y),
        };
      });
    };

    const render = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const elapsed = revealStart ? performance.now() - revealStart : Infinity;
      const revealing = elapsed < REVEAL_TOTAL_MS;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = isLightTheme() ? 'source-over' : 'lighter';

      const drawLayer = (particles, color) => {
        if (!color) return;
        ctx.fillStyle = `rgb(${color})`;
        for (const particle of particles) {
          let x = particle.x;
          let y = particle.y;
          let alphaScale = 1;
          let radiusScale = 1;

          if (revealing) {
            const progress = easeOutCubic(clamp01((elapsed - particle.revealDelay) / REVEAL_DURATION_MS));
            if (progress <= 0) continue;
            const scale = REVEAL_START_SCALE + (1 - REVEAL_START_SCALE) * progress;
            x = centerX + (particle.x - centerX) * scale;
            y = centerY + (particle.y - centerY) * scale;
            alphaScale = progress;
            radiusScale = 0.7 + 0.3 * progress;
          }

          const screenY = y - scrollY;
          if (screenY < -3 || screenY > height + 3) continue;

          const alpha =
            particle.baseAlpha *
            gridFade(particle.y) *
            ctaFade(particle.x, particle.y) *
            edgeDensity(particle.x) *
            contentFade(particle.y) *
            sideFade(particle.x) *
            alphaScale;
          if (alpha < 0.01) continue;

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, screenY, particle.radius * radiusScale, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      drawLayer(baseParticles, baseColor);
      drawLayer(accentParticles, accentColor);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const measure = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      width = Math.min(document.documentElement.clientWidth, maxWidth);
      height = window.innerHeight;
      docHeight = document.documentElement.scrollHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const grid = document.querySelector('.retro-grid');
      if (grid) {
        const rect = grid.getBoundingClientRect();
        gridTop = rect.top + scrollY;
        gridBottom = rect.bottom + scrollY;
      } else {
        gridTop = 0;
        gridBottom = 0;
      }

      const cta = document.querySelector('.section--cta');
      ctaTop = cta ? cta.getBoundingClientRect().top + scrollY : 0;

      const gridWidthVar = getComputedStyle(document.documentElement).getPropertyValue('--grid-width').trim();
      const gridWidth = gridWidthVar.endsWith('px') ? parseFloat(gridWidthVar) : width;
      contentLeft = Math.max(0, (width - gridWidth) / 2);
      contentRight = Math.min(width, (width + gridWidth) / 2);

      const startEl = document.querySelector(contentStartSelector);
      contentStartY = startEl ? startEl.getBoundingClientRect().top + scrollY : docHeight;
    };

    measure();
    buildParticles();

    let lastFrameId = 0;
    const frame = () => {
      render();
      if (performance.now() - revealStart < REVEAL_TOTAL_MS) {
        lastFrameId = requestAnimationFrame(frame);
      } else {
        revealStart = 0;
        render();
      }
    };

    if (reducedMotion) {
      render();
    } else {
      revealStart = performance.now();
      lastFrameId = requestAnimationFrame(frame);
    }

    let scrollQueued = false;
    const onScroll = () => {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        render();
        scrollQueued = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const previousWidth = width;
        measure();
        if (width !== previousWidth) buildParticles();
        render();
      }, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const bodyObserver = new ResizeObserver(onResize);
    bodyObserver.observe(document.body);

    const themeObserver = new MutationObserver(() => {
      refreshColors();
      render();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      cancelAnimationFrame(lastFrameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);
      bodyObserver.disconnect();
      themeObserver.disconnect();
    };
  }, [density, top, max, contentStart]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-field"
      data-density={density}
      data-top={top}
      data-max={max}
      data-content-start={contentStart}
      aria-hidden="true"
    ></canvas>
  );
}
