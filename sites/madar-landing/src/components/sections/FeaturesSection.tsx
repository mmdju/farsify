import { useRef } from 'react';
import { ARC_ITEMS, FEATURES_COPY, type TargetKey } from '@/content/site';
import { ArcGallery, type ArcGalleryHandle } from '@/components/arc/ArcGallery';

interface FeaturesSectionProps {
  onSelectTarget: (target: TargetKey) => void;
}

/**
 * Features header with prev/next controls plus the full-bleed interactive
 * ArcGallery stage underneath. In RTL the strip flows right-to-left:
 * "previous" (right chevron) sits on the right and "next" (left chevron) on
 * the left.
 */
export function FeaturesSection({ onSelectTarget }: FeaturesSectionProps) {
  const galleryRef = useRef<ArcGalleryHandle>(null);

  return (
    <section className="sec sec--arc" id="features" aria-labelledby="features-heading">
      <div className="wrap">
        <div className="feat-head">
          <div>
            <p className="kicker">{FEATURES_COPY.kicker}</p>
            <h2 className="sec-title" id="features-heading">
              {FEATURES_COPY.title}
            </h2>
            <p className="sec-sub">{FEATURES_COPY.subtitle}</p>
          </div>

          <div className="arc-nav">
            <span className="arc-nav-hint">{FEATURES_COPY.hint}</span>
            <button
              className="btn ghost arc-step"
              id="arc-prev"
              type="button"
              aria-label={FEATURES_COPY.prevLabel}
              onClick={() => galleryRef.current?.step(-1)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3.5 10.5 8 6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              className="btn ghost arc-step"
              id="arc-next"
              type="button"
              aria-label={FEATURES_COPY.nextLabel}
              onClick={() => galleryRef.current?.step(1)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5 5.5 8 10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ArcGallery
        ref={galleryRef}
        items={ARC_ITEMS}
        viewLabel={FEATURES_COPY.viewLabel}
        listLabel={FEATURES_COPY.listLabel}
        onSelectTarget={onSelectTarget}
      />
    </section>
  );
}
