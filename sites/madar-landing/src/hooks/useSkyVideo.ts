import { useEffect, type RefObject } from 'react';

type NetworkNavigator = Navigator & { connection?: { saveData?: boolean } };

/**
 * Keeps the hero sky loop playing only once the page has loaded and while the
 * hero is on screen. The source lives on `data-src` and is attached here after
 * load, so the poster paints first and the video never competes with fonts,
 * scripts and the first paint for bandwidth. Reduced motion and Save-Data keep
 * the poster only; scrolling past the hero frees the decoder and returning
 * resumes the loop, and the first pointer or touch retries playback if the
 * browser blocked autoplay.
 */
export function useSkyVideo(videoRef: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = videoRef.current;
    const source = video?.dataset.src;
    if (!video || !source) return;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const connection = (navigator as NetworkNavigator).connection;
    const saveData = connection?.saveData === true;
    let reduced = motionQuery?.matches ?? false;
    let inView = true;
    let started = Boolean(video.getAttribute('src'));
    let settled = started;
    let playTimer: number | undefined;
    let idleId: number | undefined;
    let disposed = false;

    video.muted = true;

    const play = () => {
      if (disposed || !settled || reduced || saveData || !inView) return;
      if (!started) {
        started = true;
        video.preload = 'auto';
        video.src = source;
        video.load();
      }
      const attempt = video.play();
      // Older browsers may return undefined instead of a promise; blocked autoplay rejects.
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    };

    const schedule = () => {
      if (disposed) return;
      // Wait for the load event and an idle gap before spending bandwidth on the loop.
      playTimer = window.setTimeout(() => {
        if (disposed) return;
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(() => {
            settled = true;
            play();
          }, { timeout: 1200 });
        } else {
          settled = true;
          play();
        }
      }, 300);
    };

    const onVisibilityChange = () => {
      if (document.hidden) video.pause();
      else play();
    };

    const onFirstInteraction = () => {
      play();
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('scroll', onFirstInteraction);
    };

    const onMotionChange = () => {
      const next = motionQuery?.matches ?? false;
      if (next === reduced) return;
      reduced = next;
      if (reduced) video.pause();
      else play();
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          if (inView) play();
          else video.pause();
        },
        { rootMargin: '80px' },
      );
      observer.observe(video);
    }

    video.addEventListener('canplay', play);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pointerdown', onFirstInteraction, { passive: true });
    window.addEventListener('touchstart', onFirstInteraction, { passive: true });
    window.addEventListener('scroll', onFirstInteraction, { passive: true });
    motionQuery?.addEventListener?.('change', onMotionChange);

    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    return () => {
      disposed = true;
      window.removeEventListener('load', schedule);
      window.clearTimeout(playTimer);
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      observer?.disconnect();
      video.removeEventListener('canplay', play);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('scroll', onFirstInteraction);
      motionQuery?.removeEventListener?.('change', onMotionChange);
    };
  }, [videoRef]);
}
