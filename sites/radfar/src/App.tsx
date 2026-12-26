import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router';
import HomePage from './pages/HomePage';

// Case studies and 404 are split into their own chunks; the home page loads eagerly.
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

/** Scroll positions of history entries, keyed by React Router location.key. */
const scrollPositions = new Map<string, number>();

function RouteScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousKey = useRef(location.key);
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    const previous = previousKey.current;
    const pathChanged = previousPath.current !== location.pathname;
    const isNewEntry = previous !== location.key;
    if (isNewEntry) scrollPositions.set(previous, window.scrollY);
    previousKey.current = location.key;
    previousPath.current = location.pathname;

    // A hash target (e.g. /#work from a case study) jumps straight to its section.
    // The target may mount one commit later when coming from a lazy route, so retry briefly
    // instead of falling through to the scroll-to-top branch below.
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.replace(/^#/, ''));
      let cancelled = false;
      let timer = 0;
      let tries = 0;
      const jump = () => {
        if (cancelled) return;
        const target = document.getElementById(targetId);
        if (!target) {
          if (tries++ < 40) timer = window.setTimeout(jump, 25);
          return;
        }
        const align = () => {
          if (!cancelled) target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
        };
        align();
        requestAnimationFrame(align);
        // Content above the target can still reflow when the web font swaps in or the window
        // finishes loading, so align again once fonts are ready and after the load event.
        document.fonts?.ready.then(() => requestAnimationFrame(align));
        if (document.readyState !== 'complete') {
          window.addEventListener('load', () => requestAnimationFrame(align), { once: true });
        }
      };
      jump();
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }

    // Clicking the logo while already on the home page is a same-path PUSH/REPLACE (React Router
    // replaces when the URL does not change): treat it as "back to top". Only POP keeps its place.
    if (!pathChanged && navigationType === 'POP') return;

    if (navigationType === 'POP' && scrollPositions.has(location.key)) {
      const y = scrollPositions.get(location.key)!;
      window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
      requestAnimationFrame(() => {
        if (window.scrollY !== y && document.documentElement.scrollHeight - window.innerHeight >= y) {
          window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        }
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.key, location.hash, location.pathname, navigationType]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteScrollManager />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Each case study gets its own key so next-project navigation remounts the page cleanly. */}
          <Route path="/work/sepidar" element={<CaseStudyPage key="sepidar" slug="sepidar" />} />
          <Route path="/work/jam" element={<CaseStudyPage key="jam" slug="jam" />} />
          <Route path="/work/aram" element={<CaseStudyPage key="aram" slug="aram" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
