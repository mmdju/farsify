import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/scroll';

/**
 * Scroll-reveal driver for the current page.
 *
 * Elements opt in with [data-reveal] (slide up 56px) or [data-reveal-offset] (92px).
 * A [data-reveal-group] reveals all of its [data-reveal] children together with the
 * per-item transition-delay set inline (used by the FAQ list). The hidden start state
 * lives behind the `.reveal-ready` class on <html>, so without JS or with reduced
 * motion everything is visible.
 *
 * `resetKey` re-binds the observer when the page content changes without a remount
 * (for example if a case study is reused for another slug).
 */
export function useRevealOnScroll(resetKey = '') {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]:not(.is-revealed), [data-reveal-group]');
    if (!targets.length) return;

    const revealAll = () => {
      targets.forEach((el) => {
        if (el.hasAttribute('data-reveal-group')) {
          el.querySelectorAll('[data-reveal]').forEach((child) => child.classList.add('is-revealed'));
        } else {
          el.classList.add('is-revealed');
        }
      });
    };

    if (prefersReducedMotion()) return;
    if (typeof IntersectionObserver === 'undefined') {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target;
          observer.unobserve(target);
          if (target.hasAttribute('data-reveal-group')) {
            target.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
          } else {
            target.classList.add('is-revealed');
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );

    targets.forEach((el) => {
      if (!el.hasAttribute('data-reveal-group') && el.closest('[data-reveal-group]')) return;
      if (!el.hasAttribute('data-reveal-group') && el.classList.contains('is-revealed')) return;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [resetKey]);
}
