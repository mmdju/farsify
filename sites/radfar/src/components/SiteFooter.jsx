import { SocialIcon } from './BrandArt';
import { Roll } from './Roll';
import { scrollToTop } from '../lib/scroll';
import { COMMON_COPY, FOOTER_COPY, SITE, SOCIAL_LINKS } from '../content/site';

/** Site footer: copyright, social links, back-to-top and the visible Farsify credit. */
export function SiteFooter() {
  return (
    <footer className="footer" aria-label={FOOTER_COPY.label}>
      <div className="cs-divider" aria-hidden="true"></div>
      <div className="footer__inner">
        <p className="footer__copyright">{FOOTER_COPY.copyright}</p>
        <div className="footer__social" role="group" aria-label={FOOTER_COPY.socialLabel}>
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              className="footer__social-link"
              href={item.href}
              aria-label={item.external ? `${item.label} ${COMMON_COPY.opensInNewTab}` : item.label}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="footer__social-icon" aria-hidden="true">
                <SocialIcon id={item.id} />
              </span>
            </a>
          ))}
        </div>
        <a
          href="#top"
          className="footer__back-to-top"
          onClick={(event) => {
            event.preventDefault();
            scrollToTop();
          }}
        >
          <Roll text={FOOTER_COPY.backToTop} />
        </a>
      </div>
      <div className="footer__credit-row">
        <p className="footer__credit">
          <span>{SITE.credit.prefix}</span>
          <a
            className="footer__credit-link"
            href={SITE.credit.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={FOOTER_COPY.creditAria}
          >
            {SITE.credit.label}
          </a>
        </p>
      </div>
    </footer>
  );
}
