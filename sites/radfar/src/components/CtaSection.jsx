import { useEffect, useRef } from 'react';
import { ArrowLeftIcon } from './BrandArt';
import { Roll } from './Roll';
import { Starfield } from './Starfield';
import { CTA, CONTACT_INQUIRY } from '../content/site';
import { prefersReducedMotion } from '../lib/scroll';

/**
 * Closing call-to-action band. The inner block reveals once it enters the viewport;
 * reduced-motion visitors see it at rest.
 */
export function CtaSection({ email = CONTACT_INQUIRY }) {
  const innerRef = useRef(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el || prefersReducedMotion()) return;
    el.classList.add('cta__inner--armed');
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add('cta__inner--in');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section section--cta" id="contact" aria-labelledby="cta-title">
      <div className="cs-divider" aria-hidden="true"></div>
      <div className="cta__glow" aria-hidden="true"></div>
      <Starfield />
      <div className="cta__inner" ref={innerRef}>
        <h2 className="cta__title" id="cta-title">
          {CTA.title}
        </h2>
        <p className="cta__tagline">{CTA.tagline}</p>
        <a href={email} className="cta__btn" aria-label={CTA.buttonAria}>
          <Roll text={CTA.button} />
          <ArrowLeftIcon />
        </a>
      </div>
    </section>
  );
}
