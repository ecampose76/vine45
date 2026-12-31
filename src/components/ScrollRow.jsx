import { useCallback, useEffect, useRef, useState } from 'react';
import { IconArrowLeft, IconArrowRight } from './icons.jsx';

// One horizontal poster row with desktop controls (Elias, 2026-12-30:
// on a PC there was no way to move a row past the right edge — the
// scrollbar is hidden, there were no arrows, and dragging did nothing).
//
// Desktop (hover-capable, >= 900px, enforced in CSS):
// - Left/right arrow buttons fade in when the row is hovered, only
//   while the row can actually scroll that way. A click pages the row
//   by one visible width.
// - Mouse drag scrolls the row. A drag past a few pixels suppresses
//   the click that follows, so letting go never opens a course.
//
// Touch devices keep the native swipe exactly as before: no arrows
// render usefully (CSS hides them) and pointer drag ignores touch.
export default function ScrollRow({ children, className = '', ariaLabel = 'Scrollable row' }) {
  const scrollRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [dragging, setDragging] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(max > 4 && el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = scrollRef.current;
    if (!el) return undefined;
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateArrows) : null;
    ro?.observe(el);
    window.addEventListener('resize', updateArrows);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateArrows);
    };
  }, [updateArrows, children]);

  const page = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.9, 200), behavior: 'smooth' });
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    dragRef.current = { x: e.clientX, left: el.scrollLeft, moved: 0 };
  };

  const onPointerMove = (e) => {
    const drag = dragRef.current;
    const el = scrollRef.current;
    if (!drag || !el) return;
    const dx = e.clientX - drag.x;
    drag.moved = Math.max(drag.moved, Math.abs(dx));
    if (drag.moved > 4) {
      if (!dragging) {
        setDragging(true);
        try { el.setPointerCapture(e.pointerId); } catch { /* capture is a nicety only */ }
      }
      el.scrollLeft = drag.left - dx;
    }
  };

  const endDrag = () => {
    if (dragRef.current && dragRef.current.moved > 4) {
      suppressClickRef.current = true;
      // Clear after the click event that follows pointerup has passed.
      setTimeout(() => { suppressClickRef.current = false; }, 0);
    }
    dragRef.current = null;
    setDragging(false);
  };

  const onClickCapture = (e) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  const overflow = canLeft || canRight;

  return (
    <div className={`row-wrap${overflow ? ' has-overflow' : ''}`}>
      <div
        ref={scrollRef}
        className={`row-scroll${className ? ` ${className}` : ''}${dragging ? ' dragging' : ''}`}
        onScroll={updateArrows}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        role="group"
        aria-label={ariaLabel}
      >
        {children}
      </div>
      {overflow && (
        <>
          <button
            type="button"
            className="row-arrow row-arrow-left"
            aria-label="Scroll this row left"
            disabled={!canLeft}
            tabIndex={canLeft ? 0 : -1}
            onClick={() => page(-1)}
          >
            <IconArrowLeft />
          </button>
          <button
            type="button"
            className="row-arrow row-arrow-right"
            aria-label="Scroll this row right"
            disabled={!canRight}
            tabIndex={canRight ? 0 : -1}
            onClick={() => page(1)}
          >
            <IconArrowRight />
          </button>
        </>
      )}
    </div>
  );
}
