import { Link } from 'react-router';
import { ChevronLeftIcon, ProjectLogo } from './BrandArt';
import { ContentImage } from './ContentImage';
import { Roll } from './Roll';
import { SectionHeader } from './SectionHeader';
import { IMAGES } from '../content/assets';
import { COMMON_COPY } from '../content/site';
import { PROJECTS } from '../content/projects';

/** Shared building blocks for all case-study pages. */

export function CaseHero({ crumb, title, subheadline }) {
  return (
    <section className="cs-hero">
      <div className="cs-hero__glow" aria-hidden="true"></div>
      <div className="cs-hero__inner">
        <div className="cs-hero__text">
          <p className="cs-hero__eyebrow">
            <Link className="cs-hero__crumb" to="/#work">
              {COMMON_COPY.workCrumb}
            </Link>{' '}
            <span className="cs-hero__sep" aria-hidden="true">
              /
            </span>{' '}
            {crumb}
          </p>
          <h1 className="cs-hero__title">{title}</h1>
          <p className="cs-hero__subheadline">{subheadline}</p>
        </div>
      </div>
    </section>
  );
}

/** Numbered section ("۰۰. خلاصه") with the shared dotted eyebrow header. */
export function CaseSection({ id, title, children }) {
  return (
    <section className="csx-section" id={id} aria-labelledby={`${id}-title`}>
      <SectionHeader id={`${id}-title`} label={title} />
      {children}
    </section>
  );
}

/** Summary strip: four labelled columns. */
export function Tldr({ items }) {
  return (
    <ul className="csx-tldr" role="list" data-reveal="">
      {items.map((item) => (
        <li key={item.label} className="csx-tldr__item">
          <strong className="csx-tldr__label">{item.label}</strong>
          <p className="csx-tldr__text">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Bulleted list block with an optional bold heading. */
export function ListBlock({ heading, items, labeled = false }) {
  return (
    <div className="csx-listblock">
      {heading ? <p className="csx-list-heading">{heading}</p> : null}
      {labeled ? (
        <ul className="csx-list csx-list--labeled" role="list">
          {items.map((item) => (
            <li key={item.label} className="csx-list__item">
              <span className="csx-list__label">{item.label}</span>
              <span className="csx-list__desc">{item.desc}</span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="csx-list csx-list--plain" role="list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Two-column before/after comparison used in outcome sections. */
export function CompareCols({ items }) {
  return (
    <ul className="csx-cols" role="list">
      {items.map((item) => (
        <li key={item.heading} className="csx-cols__item">
          <p className="csx-cols__text">
            <strong className="csx-cols__heading">{item.heading}</strong>
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Renders a data-driven prose block (lead, paragraphs, lists, quote, compare). */
export function Prose({ block }) {
  const { sub = false, id, elements } = block;
  return (
    <div className={`csx-prose${sub ? ' csx-prose--sub' : ''}`} id={id}>
      <div className="csx-prose__col" data-reveal="">
        {elements.map((element, index) => {
          switch (element.type) {
            case 'lead':
              return (
                <p key={index} className="csx-lead">
                  {element.text}
                </p>
              );
            case 'title':
              return (
                <h3 key={index} className="csx-lead">
                  {element.text}
                </h3>
              );
            case 'para':
              return (
                <p key={index} className="csx-para">
                  {element.text}
                </p>
              );
            case 'emph':
              return (
                <p key={index} className="csx-emph">
                  {element.text}
                </p>
              );
            case 'quote':
              return (
                <blockquote key={index} className="csx-quote">
                  <p className="csx-quote__text">{element.text}</p>
                </blockquote>
              );
            case 'note':
              return (
                <p key={index} className="csx-para csx-para--fine">
                  {element.text}
                </p>
              );
            case 'list':
              return <ListBlock key={index} heading={element.heading} items={element.items} />;
            case 'labeledList':
              return <ListBlock key={index} labeled heading={element.heading} items={element.items} />;
            case 'compare':
              return <CompareCols key={index} items={element.items} />;
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}

/** Full-width image panel under a case-study hero or inside the article. */
export function CaseVisual({ imageKey, lead = false }) {
  const image = IMAGES[imageKey];
  if (!image) return null;
  return (
    <div className="cs-visual" {...(lead ? {} : { 'data-reveal': '' })}>
      <div className="cs-visual__inner">
        <div className="cs-visual__panel">
          <ContentImage
            image={image}
            className="cs-visual__img"
            loading={lead ? 'eager' : 'lazy'}
            fetchpriority={lead ? 'high' : undefined}
          />
        </div>
      </div>
    </div>
  );
}

/** Closing "next case study" pill between the body and the CTA. */
export function NextProject({ slug }) {
  const project = PROJECTS[slug];
  if (!project) return null;
  return (
    <>
      <div className="cs-divider cs-pill-divider" aria-hidden="true"></div>
      <div className="cs-pill-band">
        <Link
          className="cs-pill"
          data-reveal=""
          to={project.path}
          aria-label={`${COMMON_COPY.nextProjectAriaPrefix}${project.title}`}
        >
          <span className="cs-pill__main">
            <span className="cs-pill__logo" aria-hidden="true">
              <ProjectLogo slug={slug} />
            </span>
            <span className="cs-pill__desc">
              <span className="cs-pill__eyebrow">{COMMON_COPY.nextProject}</span>
              {project.description}
            </span>
          </span>
          <span className="cs-pill__btn">
            <Roll text={COMMON_COPY.viewProject} />
            <ChevronLeftIcon className="cs-pill__chevron" />
          </span>
        </Link>
      </div>
    </>
  );
}
