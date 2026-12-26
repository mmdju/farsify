import { useEffect, useRef, useState } from 'react';
import { TocArrowNextIcon, TocArrowPrevIcon } from './BrandArt';
import { COMMON_COPY } from '../content/site';
import { prefersReducedMotion } from '../lib/scroll';

/**
 * Sticky "در این صفحه" pill at the bottom of case studies.
 *  - visible while the last section is still below the lower half of the viewport;
 *  - scroll-spy highlights the section whose top has passed 300px from the top;
 *  - chips smooth-scroll to their section and move focus for keyboard users;
 *  - Prev/Next buttons and ←/→ keys step through sections (RTL-aware);
 *  - the chip strip can be dragged with a mouse; edge fades appear when it scrolls.
 */
const SCROLL_OFFSET = 300;
const LOCK_MS = 1300;
const DRAG_THRESHOLD = 5;

export function CaseStudyToc({ sections, ariaLabel = COMMON_COPY.onThisPage }) {
  const barRef = useRef(null);
  const scrollRef = useRef(null);
  const lockRef = useRef(null);
  const lockTimerRef = useRef(0);
  const activeRef = useRef(null);
  const movedRef = useRef(false);

  const [visible, setVisible] = useState(true);
  const [activeId, setActiveId] = useState(null);

  const activeIndex = activeId ? sections.findIndex((section) => section.id === activeId) : -1;

  useEffect(() => {
    const bar = barRef.current;
    const scrollEl = scrollRef.current;
    if (!bar || !scrollEl) return;

    const reducedMotion = prefersReducedMotion();
    const sectionEls = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    if (!sectionEls.length) return;

    const sectionIds = sectionEls.map((el) => el.id);
    const lastSection = sectionEls[sectionEls.length - 1];
    let spyRaf = 0;

    // Start fresh if the section list changes (e.g. a reused component instance).
    lockRef.current = null;
    activeRef.current = null;
    movedRef.current = false;

    const setActiveBoth = (id) => {
      activeRef.current = id;
      setActiveId(id);
      if (id) {
        const chip = scrollEl.querySelector(`[data-section="${id}"]`);
        chip?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    };

    const goTo = (id, focus = false) => {
      const target = document.getElementById(id);
      if (!target) return;
      lockRef.current = id;
      setActiveBoth(id);
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(() => {
        lockRef.current = null;
      }, LOCK_MS);
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      if (focus) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    };

    const step = (delta) => {
      const current = activeRef.current;
      const index = current ? sectionIds.indexOf(current) : -1;
      const nextIndex = index === -1 ? (delta > 0 ? 0 : -1) : Math.min(sectionIds.length - 1, Math.max(0, index + delta));
      if (nextIndex >= 0 && sectionIds[nextIndex] && sectionIds[nextIndex] !== current) {
        goTo(sectionIds[nextIndex], true);
      }
    };

    const computeSpy = () => {
      if (lockRef.current !== null) return;
      let active = null;
      for (const section of sectionEls) {
        if (section.getBoundingClientRect().top <= SCROLL_OFFSET) active = section.id;
      }
      if (active !== activeRef.current) setActiveBoth(active);
    };

    const updateVisibility = () => {
      if (lockRef.current !== null) {
        setVisible(true);
        return;
      }
      const threshold = Math.min(window.innerHeight * 0.5, lastSection.offsetHeight + 50);
      setVisible(!(lastSection.getBoundingClientRect().bottom <= threshold));
    };

    const updateScrollable = () => {
      scrollEl.classList.toggle('is-scrollable', scrollEl.scrollWidth - scrollEl.clientWidth > 1);
    };

    const onScroll = () => {
      if (!spyRaf) {
        spyRaf = requestAnimationFrame(() => {
          computeSpy();
          updateVisibility();
          spyRaf = 0;
        });
      }
    };

    const onResize = () => {
      computeSpy();
      updateVisibility();
      updateScrollable();
    };

    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const barEl = barRef.current;
      if (!barEl || barEl.inert) return;
      // In RTL, ArrowLeft moves forward and ArrowRight moves back.
      const forward = event.key === 'ArrowLeft';
      event.preventDefault();
      step(forward ? 1 : -1);
    };

    // Drag-to-scroll (mouse only). RTL scrollLeft changes sign compared with LTR.
    let dragging = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    const onPointerDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      dragging = true;
      movedRef.current = false;
      dragStartX = event.clientX;
      dragStartScroll = scrollEl.scrollLeft;
    };
    const onPointerMove = (event) => {
      if (!dragging) return;
      const dx = event.clientX - dragStartX;
      if (!movedRef.current && Math.abs(dx) > DRAG_THRESHOLD) {
        movedRef.current = true;
        scrollEl.classList.add('is-dragging');
      }
      if (movedRef.current) {
        const rtl = getComputedStyle(scrollEl).direction === 'rtl';
        scrollEl.scrollLeft = rtl ? dragStartScroll + dx : dragStartScroll - dx;
        event.preventDefault();
      }
    };
    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      scrollEl.classList.remove('is-dragging');
      window.setTimeout(() => {
        movedRef.current = false;
      }, 0);
    };
    const onClickCapture = (event) => {
      if (movedRef.current) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    scrollEl.addEventListener('scroll', updateScrollable, { passive: true });
    scrollEl.addEventListener('pointerdown', onPointerDown);
    scrollEl.addEventListener('click', onClickCapture, true);
    document.addEventListener('keydown', onKeyDown);

    computeSpy();
    updateVisibility();
    updateScrollable();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      scrollEl.removeEventListener('scroll', updateScrollable);
      scrollEl.removeEventListener('pointerdown', onPointerDown);
      scrollEl.removeEventListener('click', onClickCapture, true);
      document.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(spyRaf);
      window.clearTimeout(lockTimerRef.current);
    };
  }, [sections]);

  useEffect(() => {
    if (barRef.current) barRef.current.inert = !visible;
  }, [visible]);

  const handleChipClick = (event, id) => {
    if (movedRef.current) return;
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    lockRef.current = id;
    activeRef.current = id;
    setActiveId(id);
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      lockRef.current = null;
    }, LOCK_MS);
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  const handleStep = (delta) => {
    const index = activeRef.current ? sections.findIndex((section) => section.id === activeRef.current) : -1;
    const nextIndex = index === -1 ? (delta > 0 ? 0 : -1) : Math.min(sections.length - 1, Math.max(0, index + delta));
    const next = sections[nextIndex];
    if (!next || next.id === activeRef.current) return;
    const target = document.getElementById(next.id);
    if (!target) return;
    lockRef.current = next.id;
    activeRef.current = next.id;
    setActiveId(next.id);
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      lockRef.current = null;
    }, LOCK_MS);
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  return (
    <div ref={barRef} className={`cs-toc-bar cs-toc-bar--${visible ? 'visible' : 'hidden'}`}>
      <div className="cs-toc__veil" aria-hidden="true"></div>
      <nav className="cs-toc__pill" aria-label={ariaLabel}>
        <button
          type="button"
          className="cs-toc__arrow cs-toc__arrow--prev"
          aria-label={COMMON_COPY.previousSection}
          disabled={activeIndex <= 0}
          onClick={() => handleStep(-1)}
        >
          <TocArrowPrevIcon />
        </button>
        <div ref={scrollRef} className="cs-toc-bar__scroll">
          {sections.map((section) =>
            section.phase ? (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`cs-toc__chip cs-toc__chip--phase${activeId === section.id ? ' is-active' : ''}`}
                data-section={section.id}
                aria-label={section.ariaLabel}
                aria-current={activeId === section.id ? 'location' : undefined}
                onClick={(event) => handleChipClick(event, section.id)}
              >
                <span className="cs-toc__chip-label" aria-hidden="true">
                  {section.label}
                </span>
              </a>
            ) : (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`cs-toc__chip${activeId === section.id ? ' is-active' : ''}`}
                data-section={section.id}
                aria-current={activeId === section.id ? 'location' : undefined}
                onClick={(event) => handleChipClick(event, section.id)}
              >
                <span className="cs-toc__chip-num">{`${section.num}.`}</span>
                <span className="cs-toc__chip-label">{section.label}</span>
              </a>
            )
          )}
        </div>
        <button
          type="button"
          className="cs-toc__arrow cs-toc__arrow--next"
          aria-label={COMMON_COPY.nextSection}
          disabled={activeIndex >= sections.length - 1}
          onClick={() => handleStep(1)}
        >
          <TocArrowNextIcon />
        </button>
      </nav>
    </div>
  );
}
