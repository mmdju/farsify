import { BRAND_NAME, FOOTER_COPY, NAV_LINKS } from '@/content/site';
import { BrandLogo } from '@/components/ui/BrandLogo';

/** Footer row: brand back-to-top link, quick links and copyright. */
export function Footer() {
  return (
    <footer className="foot">
      <a className="foot-brand" href="#top" aria-label={FOOTER_COPY.brandHomeLabel}>
        <BrandLogo />
        <span translate="no">{BRAND_NAME}</span>
      </a>
      <nav className="foot-links" aria-label={FOOTER_COPY.linksLabel}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <span className="foot-copy">
        {FOOTER_COPY.copyright}
        <span aria-hidden="true"> · </span>
        <a href={FOOTER_COPY.creditUrl} target="_blank" rel="noreferrer noopener">
          {FOOTER_COPY.credit}
        </a>
      </span>
    </footer>
  );
}
