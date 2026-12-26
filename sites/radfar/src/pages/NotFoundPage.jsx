import { Link } from 'react-router';
import { ArrowLeftIcon } from '../components/BrandArt';
import { ClickSpark } from '../components/ClickSpark';
import { ParticleField } from '../components/ParticleField';
import { Roll } from '../components/Roll';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { NAV, NOT_FOUND, PAGE_DESCRIPTIONS, PAGE_TITLES } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';

/** Clean 404 page for unknown routes. */
export default function NotFoundPage() {
  usePageMeta(PAGE_TITLES.notFound, PAGE_DESCRIPTIONS.notFound);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {NAV.skipToContent}
      </a>
      <ParticleField density={0.55} top={72} max={2560} contentStart="#none" />
      <SiteHeader variant="full" />
      <main id="main-content" tabIndex={-1} className="nf">
        <div className="nf__glow" aria-hidden="true"></div>
        <p className="nf__code" aria-hidden="true">
          {NOT_FOUND.code}
        </p>
        <h1 className="nf__title">{NOT_FOUND.title}</h1>
        <p className="nf__text">{NOT_FOUND.text}</p>
        <div className="nf__actions">
          <Link to="/" className="nf__home">
            <Roll text={NOT_FOUND.home} />
            <ArrowLeftIcon />
          </Link>
          <Link to="/#work" className="nf__work">
            <Roll text={NOT_FOUND.work} />
          </Link>
        </div>
      </main>
      <SiteFooter />
      <ClickSpark />
    </>
  );
}
