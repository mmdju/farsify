import { useRef } from 'react';
import { HERO } from '@/content/site';
import { useSkyVideo } from '@/hooks/useSkyVideo';

/**
 * Full-viewport hero: looping sky video, ambient veil and the centred
 * announcement pill / headline / subtitle / CTAs.
 */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  // useSkyVideo attaches the source after the page has loaded and only while
  // the hero is on screen; without an autoplay attribute and without a source
  // in the markup the poster shows first and stays put when JavaScript never
  // runs.
  useSkyVideo(videoRef);

  return (
    <div className="frame" id="top">
      <video
        ref={videoRef}
        className="sky"
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        poster={HERO.video.poster}
        data-src={HERO.video.src}
      />
      <div className="veil" aria-hidden="true" />

      <div className="screen">
        <div className="hero">
          <a className="pill" href={HERO.pill.href}>
            <span className="chip">{HERO.pill.chip}</span>
            <span className="pill-label">{HERO.pill.label}</span>
            <svg className="pill-arrow" aria-hidden="true" viewBox="0 0 9.5 8" fill="none">
              <path
                d="M0.7 4H8.8M5.6 0.75 8.85 4 5.6 7.25"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <h1>
            {HERO.headline.map((line) => (
              <span className="ln" key={line}>
                {line}{' '}
              </span>
            ))}
          </h1>

          <p>{HERO.subtitle}</p>

          <div className="cta">
            {HERO.ctas.map((cta) => (
              <a key={cta.label} className={`btn ${cta.variant}`} href={cta.href}>
                {cta.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
