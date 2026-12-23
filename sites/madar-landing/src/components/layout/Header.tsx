import { useEffect, useRef, useState } from 'react';
import { BRAND_NAME, HEADER_ACTIONS, HEADER_COPY, NAV_LINKS } from '@/content/site';
import { BrandLogo } from '@/components/ui/BrandLogo';

/**
 * Floating header bar. On viewports below 1024px the primary links and the
 * access button collapse into the hamburger + dropdown sheet.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const onDocumentClick = (event: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      // Return keyboard focus to the trigger instead of letting it drop to <body>.
      barRef.current?.querySelector<HTMLButtonElement>('#menu-btn')?.focus();
    };
    const onResize = () => {
      // The sheet is a compact-bar-only element; close it when the full nav returns.
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="bar" data-open={open ? 'true' : 'false'} ref={barRef}>
      <a className="brand" href="#top" aria-label={HEADER_COPY.brandHomeLabel}>
        <BrandLogo />
        <span translate="no">{BRAND_NAME}</span>
      </a>

      <nav className="links" aria-label={HEADER_COPY.navLabel}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="actions">
        <a className="btn ghost" href={HEADER_ACTIONS.startFree.href}>
          {HEADER_ACTIONS.startFree.label}
        </a>
        <a className="btn solid" href={HEADER_ACTIONS.access.href}>
          {HEADER_ACTIONS.access.label}
        </a>

        <button
          className="menu"
          id="menu-btn"
          type="button"
          aria-label={open ? HEADER_COPY.closeMenuLabel : HEADER_COPY.openMenuLabel}
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={(event) => {
            event.stopPropagation();
            setOpen((value) => !value);
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 20 14" fill="none">
            <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        <nav className="sheet" id="menu-sheet" aria-label={HEADER_COPY.sheetLabel}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="btn solid" href={HEADER_ACTIONS.access.href} onClick={close}>
            {HEADER_ACTIONS.access.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
