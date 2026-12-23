import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type Ref,
} from 'react';
import type { ArcItem, TargetKey } from '@/content/site';
import { createArcGallery, type ArcGalleryController } from '@/lib/arc/engine';

export interface ArcGalleryHandle {
  /** +1 moves to the next card, -1 to the previous one. */
  step(delta: number): void;
}

interface ArcGalleryProps {
  items: ArcItem[];
  /** Label shown in the hover puck over a card photo */
  viewLabel: string;
  /** Accessible name for the keyboard-readable card list */
  listLabel: string;
  onSelectTarget?: (target: TargetKey) => void;
  /** Imperative handle (React 19 ref-as-prop): `step(±1)` for the prev/next buttons */
  ref?: Ref<ArcGalleryHandle>;
}

const HIDDEN: CSSProperties = { display: 'none' };

/**
 * React wrapper around the imperative ArcGallery engine.
 * Renders the stage layers (canvas, the hover puck, screen-reader list) and, if
 * WebGL2 is unavailable, the scrollable fallback cards.
 * The engine starts only when the stage nears the viewport, so the five large
 * gallery photos are not downloaded during the initial page load.
 */
export function ArcGallery({ items, viewLabel, listLabel, onSelectTarget, ref }: ArcGalleryProps) {
  const paneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<ArcGalleryController | null>(null);
  const fallbackModeRef = useRef(false);
  const onSelectTargetRef = useRef(onSelectTarget);
  const [fallback, setFallback] = useState(false);

  // Keep the engine's callback fresh without re-creating it when the prop changes.
  useEffect(() => {
    onSelectTargetRef.current = onSelectTarget;
  }, [onSelectTarget]);

  useImperativeHandle(
    ref,
    () => ({
      step(delta: number) {
        if (fallbackModeRef.current) {
          const scroller = fallbackRef.current;
          if (!scroller) return;
          const cards = Array.from(scroller.querySelectorAll<HTMLElement>('.arc-fallback-card'));
          if (!cards.length) return;

          // Scroll the card closest to the centre into the middle of the strip.
          const box = scroller.getBoundingClientRect();
          const center = box.left + box.width / 2;
          let closest = 0;
          let closestDistance = Infinity;
          cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const distance = Math.abs(rect.left + rect.width / 2 - center);
            if (distance < closestDistance) {
              closestDistance = distance;
              closest = index;
            }
          });

          const next = Math.min(cards.length - 1, Math.max(0, closest + delta));
          const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
          cards[next].scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
            block: 'nearest',
            inline: 'center',
          });
          return;
        }
        controllerRef.current?.step(delta);
      },
    }),
    [],
  );

  useEffect(() => {
    const pane = paneRef.current;
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    if (!pane || !canvas || !cursor) return;

    let controller: ArcGalleryController | null = null;
    let started = false;
    let io: IntersectionObserver | null = null;

    const start = () => {
      if (started) return;
      started = true;
      controller = createArcGallery({
        pane,
        canvas,
        cursor,
        items,
        onFallback: () => {
          fallbackModeRef.current = true;
          setFallback(true);
        },
        onSelectTarget: (target) => onSelectTargetRef.current?.(target),
      });
      controllerRef.current = controller;
    };

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            io?.disconnect();
            io = null;
            start();
          }
        },
        { rootMargin: '240px 0px' },
      );
      io.observe(pane);
    } else {
      start();
    }

    return () => {
      io?.disconnect();
      controller?.destroy();
      controllerRef.current = null;
      fallbackModeRef.current = false;
    };
  }, [items]);

  return (
    <div
      className={fallback ? 'arc-stage arc-stage--fallback' : 'arc-stage'}
      id="arc-pane"
      ref={paneRef}
    >
      <canvas
        ref={canvasRef}
        className="arc-canvas"
        id="arc-canvas"
        aria-hidden="true"
        style={fallback ? HIDDEN : undefined}
      />

      <div
        ref={cursorRef}
        className="arc-cursor"
        data-cursor
        aria-hidden="true"
        style={fallback ? HIDDEN : undefined}
      >
        {viewLabel}
      </div>

      {fallback && (
        <div className="arc-fallback" id="arc-fallback" ref={fallbackRef} style={{ display: 'flex' }}>
          {items.map((item) => (
            <a
              key={item.title}
              className="arc-fallback-card"
              href={item.href || '#targets'}
              onClick={() => {
                if (item.target) onSelectTargetRef.current?.(item.target);
              }}
            >
              <strong>{item.title}</strong>
              <img
                src={item.image}
                alt={item.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <span>{item.caption || ''}</span>
            </a>
          ))}
        </div>
      )}

      {!fallback && (
        <ul className="arc-sr" id="arc-sr-list" aria-label={listLabel}>
          {items.map((item) => (
            <li key={item.title}>
              <a
                href={item.href || '#targets'}
                onClick={() => {
                  if (item.target) onSelectTargetRef.current?.(item.target);
                }}
              >
                {item.title}. {item.caption || ''}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
