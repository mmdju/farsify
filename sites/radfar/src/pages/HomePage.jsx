import { useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeftIcon, ProjectLogo, SocialIcon } from '../components/BrandArt';
import { ClickSpark } from '../components/ClickSpark';
import { ContentImage } from '../components/ContentImage';
import { CtaSection } from '../components/CtaSection';
import { ParticleField } from '../components/ParticleField';
import { useRevealOnScroll } from '../components/Reveal';
import { RetroGrid } from '../components/RetroGrid';
import { Roll } from '../components/Roll';
import { SectionHeader } from '../components/SectionHeader';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { IMAGES } from '../content/assets';
import { HOME_COPY } from '../content/home';
import { PROJECTS, PROJECT_ORDER } from '../content/projects';
import { COMMON_COPY, PAGE_DESCRIPTIONS, PAGE_TITLES, SITE, SOCIAL_LINKS } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';

function WorkCard({ project, index }) {
  const image = IMAGES[project.thumb];
  const isFirst = index === 0;
  return (
    <li
      className="work-card"
      data-reveal=""
      {...(index !== 1 ? { 'data-reveal-offset': '' } : {})}
    >
      <Link className="work-card__link" to={project.path}>
        <div className="work-card__thumb">
          <ContentImage image={image} loading={isFirst ? 'eager' : 'lazy'} fetchpriority={isFirst ? 'high' : undefined} />
        </div>
        <div className="work-card__content">
          <div className="work-card__logo" role="img" aria-label={project.name}>
            <ProjectLogo slug={project.slug} />
          </div>
          <h3 className="work-card__title">{project.cardTitle}</h3>
          <p className="work-card__desc">{project.description}</p>
          <span className="work-card__cta">
            <Roll text={COMMON_COPY.viewProject} />
            <ChevronLeftIcon className="work-card__chevron" />
          </span>
        </div>
      </Link>
    </li>
  );
}

function Hero() {
  const { hero } = HOME_COPY;
  return (
    <section className="hero">
      <RetroGrid />
      <div className="hero__glow"></div>
      <div className="hero__content">
        <p className="hero__eyebrow">{hero.eyebrow}</p>
        <h1 className="hero__title" aria-label={hero.srTitle}>
          <span className="hero__line" aria-hidden="true">
            {hero.titleLines[0].phrases.map((phrase, index) => (
              <span key={phrase} className="hero__phrase" style={{ animationDelay: `${index * 120}ms` }}>
                {phrase}
              </span>
            ))}
          </span>{' '}
          <span className="hero__line" aria-hidden="true">
            {hero.titleLines[1].phrases.map((phrase, index) => (
              <span
                key={phrase}
                className="hero__phrase"
                style={{ animationDelay: `${140 + index * 140}ms` }}
              >
                {phrase}
              </span>
            ))}
          </span>
        </h1>
        <p className="hero__subtitle">{hero.subtitle}</p>
        <div className="hero__actions">
          <a href={hero.primaryCta.href} className="btn btn--primary">
            <Roll text={hero.primaryCta.label} />
          </a>
          <a href={hero.secondaryCta.href} className="btn btn--secondary">
            <Roll text={hero.secondaryCta.label} />
          </a>
        </div>
      </div>
    </section>
  );
}

function AboutAside({ side, title, items }) {
  return (
    <aside className={`about-aside about-aside--${side}`} aria-label={title} data-reveal="">
      <h3 className="about-aside__heading">{title}</h3>
      <ul className="about-aside__list" role="list">
        {items.map((item) => (
          <li key={item} className="about-aside__item">
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}

function AboutBio() {
  const { bio, socialLabel } = HOME_COPY.about;
  return (
    <div className="about-bio">
      <div className="about-bio__avatar-frame">
        <ContentImage image={IMAGES.avatar} className="about-bio__avatar" />
      </div>
      {bio.map((paragraph, index) => (
        <p key={paragraph.slice(0, 24)} className={index === 0 ? 'about-bio__intro' : undefined}>
          {paragraph}
        </p>
      ))}
      <div className="about-name">
        <div className="about-name__identity">
          <span className="about-name__name">{SITE.name}</span>
          <span className="about-name__role">{SITE.role}</span>
        </div>
        <ul className="about-name__social" role="list" aria-label={socialLabel}>
          {SOCIAL_LINKS.map((item) => (
            <li key={item.id}>
              <a
                className="about-name__social-link"
                href={item.href}
                aria-label={item.external ? `${item.label} ${COMMON_COPY.opensInNewTab}` : item.label}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="about-name__social-icon" aria-hidden="true">
                  <SocialIcon id={item.id} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-grid" data-reveal-group="">
      <ul className="faq" role="list">
        {HOME_COPY.faq.map((item, index) => (
          <li key={item.question} data-reveal="" style={{ transitionDelay: `${index * 50}ms` }}>
            <details className="faq__item" open={openIndex === index}>
              <summary
                className="faq__summary"
                onClick={(event) => {
                  event.preventDefault();
                  setOpenIndex((current) => (current === index ? -1 : index));
                }}
              >
                <h3 className="faq__question">
                  <Roll text={item.question} />
                </h3>
                <span className="faq__toggle" aria-hidden="true">
                  <span className="faq__toggle-bar faq__toggle-bar--h"></span>
                  <span className="faq__toggle-bar faq__toggle-bar--v"></span>
                </span>
              </summary>
              <div className="faq__content">
                <div className="faq__content-inner">
                  <p>{item.answer}</p>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  usePageMeta(PAGE_TITLES.home, PAGE_DESCRIPTIONS.home);
  useRevealOnScroll('home');

  return (
    <>
      <a href="#main-content" className="skip-link">
        {HOME_COPY.skipLink}
      </a>
      <ParticleField density={0.72} top={72} max={2560} contentStart="#work" />
      <SiteHeader variant="full" />
      <main id="main-content" tabIndex={-1}>
        <Hero />

        <div className="page-grid">
          <section className="section section--work" id="work" aria-labelledby="work-title">
            <div className="work-body">
              <SectionHeader id="work-title" label={HOME_COPY.sections.work} />
              <ul className="work-cards" role="list">
                {PROJECT_ORDER.map((slug, index) => (
                  <WorkCard key={slug} project={PROJECTS[slug]} index={index} />
                ))}
              </ul>
            </div>
          </section>

          <section className="section section--about" id="about" aria-labelledby="about-title">
            <div className="about-body">
              <SectionHeader id="about-title" label={HOME_COPY.sections.about} />
              <div className="about-grid">
                <AboutAside side="start" title={HOME_COPY.about.whatIDoTitle} items={HOME_COPY.about.whatIDo} />
                <div className="about-center" data-reveal="">
                  <AboutBio />
                </div>
                <AboutAside side="end" title={HOME_COPY.about.howIWorkTitle} items={HOME_COPY.about.howIWork} />
              </div>
            </div>
          </section>

          <section className="section section--faq" id="faq" aria-labelledby="faq-title">
            <SectionHeader id="faq-title" label={HOME_COPY.sections.faq} />
            <Faq />
          </section>
        </div>

        <CtaSection />
      </main>
      <SiteFooter />
      <ClickSpark />
    </>
  );
}
