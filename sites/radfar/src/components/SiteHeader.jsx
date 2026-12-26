import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { BackIcon, BrandLogo, MoonIcon, SunIcon } from './BrandArt';
import { Roll } from './Roll';
import { NAV } from '../content/site';
import { commitTheme, readTheme, supportsViewTransition } from '../lib/theme';
import { prefersReducedMotion } from '../lib/scroll';

/**
 * Floating pill header.
 *
 *  variant="full"    – home and 404: wordmark, section links, contact and theme toggle,
 *                      with a scroll-spy dot under the active section.
 *  variant="minimal" – case studies: back button, centred mark and theme toggle. The pill
 *                      slides away when scrolling down and returns on scroll up or when
 *                      the pointer approaches the top edge.
 */

const NAV_OFFSET = 112;
const SECTION_LOCK_MS = 1400;

function ThemeToggle({ buttonRef, theme, onToggle }) {
  const label = theme === 'light' ? NAV.themeToDark : NAV.themeToLight;
  return (
    <button ref={buttonRef} className="nav__theme" type="button" aria-label={label} title={label} onClick={onToggle}>
      <span className="nav__theme-icon nav__theme-icon--sun" aria-hidden="true">
        <SunIcon />
      </span>
      <span className="nav__theme-icon nav__theme-icon--moon" aria-hidden="true">
        <MoonIcon />
      </span>
    </button>
  );
}

export function SiteHeader({ variant = 'full' }) {
  const minimal = variant === 'minimal';
  const location = useLocation();
  const isWorkPage = location.pathname.startsWith('/work/');

  const [theme, setTheme] = useState(readTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [navHidden, setNavHidden] = useState(false);

  const headerRef = useRef(null);
  const themeButtonRef = useRef(null);
  const panelRef = useRef(null);
  const menuButtonRef = useRef(null);
  const dividerRef = useRef(null);
  const sectionLockRef = useRef({ id: null, until: 0 });

  // Close the mobile panel whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Keep the panel out of the tab order while it is closed.
  useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !menuOpen;
  }, [menuOpen]);

  // --- Theme toggle (circular view transition from the button centre) --------------------
  const handleToggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    const apply = () => {
      commitTheme(next);
      setTheme(next);
    };
    const button = themeButtonRef.current;
    const startViewTransition = document.startViewTransition?.bind(document);
    if (prefersReducedMotion() || !supportsViewTransition() || !button || !startViewTransition) {
      apply();
      return;
    }
    const rect = button.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
    root.classList.add('theme-vt');
    const transition = startViewTransition(apply);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${radius}px at ${cx}px ${cy}px)`] },
          { duration: 480, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      })
      .catch(() => {});
    transition.finished.finally(() => root.classList.remove('theme-vt'));
  };

  // --- Divider fades out over the first 200px of scroll -----------------------------------
  useEffect(() => {
    const divider = dividerRef.current;
    if (!divider) return;
    const update = () => {
      const opacity = Math.max(0, Math.min(1, 1 - window.scrollY / 200));
      divider.style.opacity = String(opacity);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // --- Escape closes the mobile menu and returns focus to its trigger --------------------
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  // Keep the hidden minimal header out of the tab order until it slides back in.
  useEffect(() => {
    if (headerRef.current) headerRef.current.inert = navHidden;
  }, [navHidden]);

  // --- Hide header on scroll down for case-study pages, reveal on scroll up / top edge ----
  useEffect(() => {
    setNavHidden(false);
    if (!isWorkPage || prefersReducedMotion()) return;

    let lastY = window.scrollY;
    let ticking = false;
    let pointerAtTop = false;

    const update = () => {
      ticking = false;
      if (pointerAtTop || menuOpen) {
        setNavHidden(false);
        lastY = window.scrollY;
        return;
      }
      const y = window.scrollY;
      if (y < 140) {
        setNavHidden(false);
        lastY = y;
        return;
      }
      const delta = y - lastY;
      if (Math.abs(delta) < 6) return;
      setNavHidden(delta > 0);
      lastY = y;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    const onMouseMove = (event) => {
      if (event.clientY <= 100) {
        if (!pointerAtTop) {
          pointerAtTop = true;
          setNavHidden(false);
        }
      } else if (pointerAtTop && event.clientY > 140) {
        pointerAtTop = false;
        if (window.scrollY >= 140) setNavHidden(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [isWorkPage, menuOpen]);

  // --- Scroll spy for the three home sections ---------------------------------------------
  useEffect(() => {
    if (minimal || location.pathname !== '/') {
      setActiveSection(null);
      return;
    }
    let raf = 0;
    const compute = () => {
      raf = 0;
      const lock = sectionLockRef.current;
      if (lock.id && performance.now() < lock.until) {
        setActiveSection(lock.id);
        return;
      }
      let current = null;
      for (const link of NAV.links) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= NAV_OFFSET) current = link.id;
      }
      setActiveSection(current);
    };
    const requestCompute = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    window.addEventListener('scroll', requestCompute, { passive: true });
    window.addEventListener('resize', requestCompute);
    requestCompute();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', requestCompute);
      window.removeEventListener('resize', requestCompute);
    };
  }, [minimal, location.pathname]);

  const handleSectionClick = (event, id) => {
    setMenuOpen(false);
    if (location.pathname !== '/') return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    sectionLockRef.current = { id, until: performance.now() + SECTION_LOCK_MS };
    setActiveSection(id);
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `/#${id}`);
  };

  const logo = (
    <Link to="/" className="nav__logo" aria-label={NAV.homeLabel}>
      <BrandLogo />
    </Link>
  );

  if (minimal) {
    return (
      <>
        <div className="nav__top-mask" aria-hidden="true"></div>
        <div ref={dividerRef} className="nav__divider" aria-hidden="true"></div>
        <header ref={headerRef} className={`nav${navHidden ? ' nav--hidden' : ''}`}>
          <div className="nav__pill nav__pill--minimal">
            <div className="nav__pill-bg" aria-hidden="true"></div>
            <Link to="/#work" className="nav__back" aria-label={NAV.backToWork}>
              <span className="nav__back-icon" aria-hidden="true">
                <BackIcon />
              </span>
            </Link>
            {logo}
            <ThemeToggle buttonRef={themeButtonRef} theme={theme} onToggle={handleToggleTheme} />
          </div>
        </header>
      </>
    );
  }

  return (
    <>
      <div className="nav__top-mask" aria-hidden="true"></div>
      <div ref={dividerRef} className="nav__divider" aria-hidden="true"></div>
      <header ref={headerRef} className={`nav${menuOpen ? ' nav--open' : ''}${navHidden ? ' nav--hidden' : ''}`}>
        <div className="nav__pill">
          <div className="nav__pill-bg" aria-hidden="true"></div>
          {logo}
          <nav className="nav__primary" aria-label={NAV.primaryLabel}>
            <ul className="nav__items" role="list">
              {NAV.links.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.href}
                    className={`nav__item${activeSection === link.id ? ' is-active' : ''}`}
                    aria-current={activeSection === link.id ? 'location' : undefined}
                    onClick={(event) => handleSectionClick(event, link.id)}
                  >
                    <Roll text={link.label} />
                  </Link>
                </li>
              ))}
              <li>
                <a href={NAV.contact.href} className="nav__item">
                  <Roll text={NAV.contact.label} />
                </a>
              </li>
            </ul>
          </nav>
          <div className="nav__actions">
            <ThemeToggle buttonRef={themeButtonRef} theme={theme} onToggle={handleToggleTheme} />
            <button
              ref={menuButtonRef}
              className="nav__menu-toggle"
              type="button"
              aria-label={menuOpen ? NAV.closeMenu : NAV.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="nav__menu-line" aria-hidden="true"></span>
              <span className="nav__menu-line" aria-hidden="true"></span>
              <span className="nav__menu-line" aria-hidden="true"></span>
            </button>
          </div>
        </div>
        <nav
          ref={panelRef}
          id="mobile-menu"
          className="nav__panel"
          aria-label={NAV.mobileLabel}
          aria-hidden={menuOpen ? 'false' : 'true'}
        >
          <div className="nav__panel-bg" aria-hidden="true"></div>
          <ul className="nav__panel-items" role="list">
            {NAV.links.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.href}
                  className={`nav__panel-item${activeSection === link.id ? ' is-active' : ''}`}
                  onClick={(event) => handleSectionClick(event, link.id)}
                >
                  <Roll text={link.label} />
                </Link>
              </li>
            ))}
            <li>
              <a href={NAV.contact.href} className="nav__panel-item" onClick={() => setMenuOpen(false)}>
                <Roll text={NAV.contact.label} />
              </a>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
