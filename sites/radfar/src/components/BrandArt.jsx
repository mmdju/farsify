import { SITE } from '../content/site';
import { PROJECTS } from '../content/projects';

/**
 * Inline SVG icons, brand mark and the three fictional project logos.
 * Everything inherits colour from CSS variables/currentColor, so no colour is
 * hard-coded inside components.
 */

/* ── Brand mark & wordmark ─────────────────────────────────────────────── */

export function BrandMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.2 19V5.8h6.1a4.55 4.55 0 0 1 0 9.1H9.4"
        stroke="currentColor"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.6" cy="18.4" r="2.15" fill="var(--accent)" />
    </svg>
  );
}

export function BrandLogo({ showRole = true }) {
  return (
    <span className="brand">
      <span className="brand__mark" aria-hidden="true">
        <BrandMark />
      </span>
      <span className="brand__text" aria-hidden={showRole ? undefined : 'true'}>
        <span className="brand__name">{SITE.brandShort}</span>
        {showRole ? <span className="brand__sub">{SITE.roleShort}</span> : null}
      </span>
    </span>
  );
}

/* ── Theme / utility icons ─────────────────────────────────────────────── */

export function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = '' }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M9 3 5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M16 10H4M9 5l-5 5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
}

export function TocArrowPrevIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 11V3M3.5 6.5 7 3l3.5 3.5" />
    </svg>
  );
}

export function TocArrowNextIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 3v8M3.5 7.5 7 11l3.5-3.5" />
    </svg>
  );
}

/* ── Social icons ──────────────────────────────────────────────────────── */

export function DribbbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94M21.75 12.84C15.13 11.43 9.61 13.84 5.37 19.16M8.56 2.75C12.93 8.75 14.56 12.17 16.56 20.47M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM6 9H2v12h4V9ZM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SocialIcon({ id }) {
  if (id === 'dribbble') return <DribbbleIcon />;
  if (id === 'linkedin') return <LinkedinIcon />;
  return <MailIcon />;
}

/* ── Fictional project logos ───────────────────────────────────────────── */

function SepidarMark() {
  return (
    <svg className="project-logo__mark" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5 6.8 10h2.7L5 16.3h4.7V21h4.6v-4.7H19L14.5 10h2.7L12 2.5Z" fill="currentColor" />
      <circle cx="12" cy="12.4" r="1.5" fill="var(--brand-sepidar-coral)" />
    </svg>
  );
}

function JamMark() {
  return (
    <svg className="project-logo__mark" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="8.4" cy="8.4" r="4.2" fill="var(--brand-jam-coral)" />
      <circle cx="15.6" cy="8.4" r="4.2" fill="var(--brand-jam-amber)" />
      <circle cx="8.4" cy="15.6" r="4.2" fill="var(--brand-jam-teal)" />
      <circle cx="15.6" cy="15.6" r="4.2" fill="var(--brand-jam-violet)" />
      <circle cx="12" cy="12" r="2.1" fill="var(--brand-jam-ink)" />
    </svg>
  );
}

function AramMark() {
  return (
    <svg className="project-logo__mark" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="9.2" r="4.6" fill="var(--brand-aram-sun)" />
      <path d="M2.8 17.2c3-2.4 6-2.4 9.2 0s6.2 2.4 9.2 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const PROJECT_MARKS = {
  sepidar: SepidarMark,
  jam: JamMark,
  aram: AramMark,
};

export function ProjectLogo({ slug, className = '' }) {
  const project = PROJECTS[slug];
  if (!project) return null;
  const Mark = PROJECT_MARKS[slug];
  return (
    <span className={`project-logo ${className}`.trim()}>
      <Mark />
      <span className="project-logo__name">{project.name}</span>
    </span>
  );
}
