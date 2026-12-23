// Fullscreen image viewer for lesson figures and maps (Elias,
// 2026-12-18: "maps and images in lessons can be made larger").
// Lazy-loaded by LessonVisuals on first tap, so it costs nothing in
// the initial bundle. Pinch zoom + pan on touch, double-tap/click
// toggles zoom, wheel zooms on desktop, +/-/0/arrows on keyboard.
// Accessible dialog: aria-modal, focus trapped inside, focus returns
// to the tapped image on close, Escape and backdrop tap close.
// Reduced motion: transitions are removed in styles.css.
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const DOUBLE_TAP_SCALE = 2.5;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function Lightbox({ src, alt, caption, credit, onClose }) {
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  // A broken image shows a message, not a silent black stage
  // (finding 37): the close button stays available either way.
  const [imgFailed, setImgFailed] = useState(false);
  const stageRef = useRef(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const lastTap = useRef(0);
  const viewRef = useRef(view);
  viewRef.current = view;

  // Keep pan within the overflow the zoom creates, so the image can
  // never be dragged off-screen and lost.
  const clampView = useCallback((next) => {
    const stage = stageRef.current;
    const scale = clamp(next.scale, MIN_SCALE, MAX_SCALE);
    if (!stage || scale <= 1) return { scale, x: 0, y: 0 };
    const maxX = ((scale - 1) * stage.clientWidth) / 2;
    const maxY = ((scale - 1) * stage.clientHeight) / 2;
    return { scale, x: clamp(next.x, -maxX, maxX), y: clamp(next.y, -maxY, maxY) };
  }, []);

  const zoomAt = useCallback(
    (targetScale, clientX, clientY) => {
      const stage = stageRef.current;
      const cur = viewRef.current;
      const scale = clamp(targetScale, MIN_SCALE, MAX_SCALE);
      if (!stage || scale <= 1) {
        setView({ scale: 1, x: 0, y: 0 });
        return;
      }
      // Keep the point under the finger/cursor stationary while zooming.
      const rect = stage.getBoundingClientRect();
      const px = clientX - rect.left - rect.width / 2;
      const py = clientY - rect.top - rect.height / 2;
      const ratio = scale / cur.scale;
      setView(
        clampView({
          scale,
          x: px - (px - cur.x) * ratio,
          y: py - (py - cur.y) * ratio,
        }),
      );
    },
    [clampView],
  );

  // Focus in on open, return focus to the trigger on close, lock body
  // scroll while open.
  useEffect(() => {
    const trigger = document.activeElement;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      if (trigger && typeof trigger.focus === 'function') trigger.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab') {
        // Trap focus among the dialog's buttons.
        const focusables = dialogRef.current?.querySelectorAll('button');
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if (e.key === '+' || e.key === '=') {
        zoomAt(viewRef.current.scale * 1.4, window.innerWidth / 2, window.innerHeight / 2);
      } else if (e.key === '-') {
        zoomAt(viewRef.current.scale / 1.4, window.innerWidth / 2, window.innerHeight / 2);
      } else if (e.key === '0') {
        setView({ scale: 1, x: 0, y: 0 });
      } else if (e.key.startsWith('Arrow') && viewRef.current.scale > 1) {
        e.preventDefault();
        const step = 60;
        const d = {
          ArrowLeft: [step, 0],
          ArrowRight: [-step, 0],
          ArrowUp: [0, step],
          ArrowDown: [0, -step],
        }[e.key];
        setView((v) => clampView({ ...v, x: v.x + d[0], y: v.y + d[1] }));
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, zoomAt, clampView]);

  // Wheel zoom (desktop). Non-passive so the page behind never scrolls.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      zoomAt(viewRef.current.scale * factor, e.clientX, e.clientY);
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  const onPointerDown = (e) => {
    stageRef.current?.setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    if (pts.length === 2) {
      gesture.current = {
        type: 'pinch',
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
        cx: (pts[0].x + pts[1].x) / 2,
        cy: (pts[0].y + pts[1].y) / 2,
        view: viewRef.current,
      };
    } else if (pts.length === 1) {
      gesture.current = {
        type: 'pan',
        startX: e.clientX,
        startY: e.clientY,
        startTime: Date.now(),
        moved: false,
        // Pointer capture retargets later events to the stage, so
        // record now whether the tap started on the image itself.
        onImage: Boolean(e.target?.closest?.('.lightbox-img')),
        view: viewRef.current,
      };
    }
    setDragging(true);
  };

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (!g) return;
    const pts = [...pointers.current.values()];
    if (g.type === 'pinch' && pts.length === 2) {
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const cx = (pts[0].x + pts[1].x) / 2;
      const cy = (pts[0].y + pts[1].y) / 2;
      const scale = clamp(g.view.scale * (dist / g.dist), MIN_SCALE, MAX_SCALE);
      // Zoom around the pinch midpoint, and follow its movement (pan).
      const stage = stageRef.current;
      const rect = stage.getBoundingClientRect();
      const px = g.cx - rect.left - rect.width / 2;
      const py = g.cy - rect.top - rect.height / 2;
      const ratio = scale / g.view.scale;
      setView(
        clampView({
          scale,
          x: px - (px - g.view.x) * ratio + (cx - g.cx),
          y: py - (py - g.view.y) * ratio + (cy - g.cy),
        }),
      );
    } else if (g.type === 'pan' && pts.length === 1) {
      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      if (Math.hypot(dx, dy) > 6) g.moved = true;
      if (g.moved && g.view.scale > 1) {
        setView(clampView({ scale: g.view.scale, x: g.view.x + dx, y: g.view.y + dy }));
      }
    }
  };

  const endPointer = (e) => {
    const g = gesture.current;
    const wasSingle = pointers.current.size === 1;
    pointers.current.delete(e.pointerId);
    if (pointers.current.size === 0) {
      setDragging(false);
      gesture.current = null;
      // Snap back to fit if a pinch ended below 1x territory.
      if (viewRef.current.scale <= 1.02) setView({ scale: 1, x: 0, y: 0 });
      // Tap handling: quick, unmoved, single-pointer.
      if (wasSingle && g?.type === 'pan' && !g.moved && Date.now() - g.startTime < 350) {
        const now = Date.now();
        const onImage = g.onImage;
        if (now - lastTap.current < 320) {
          // Double tap: toggle zoom at the tap point.
          lastTap.current = 0;
          if (viewRef.current.scale > 1) setView({ scale: 1, x: 0, y: 0 });
          else zoomAt(DOUBLE_TAP_SCALE, e.clientX, e.clientY);
        } else {
          lastTap.current = now;
          if (!onImage) {
            // Single tap on the backdrop closes. Delay briefly so a
            // double tap on the backdrop zooms instead of closing.
            const tapAt = now;
            setTimeout(() => {
              if (lastTap.current === tapAt) onClose();
            }, 330);
          }
        }
      }
    } else if (pointers.current.size === 1) {
      // Pinch released to one finger: restart as pan from here so the
      // image does not jump.
      const [pt] = [...pointers.current.values()];
      gesture.current = {
        type: 'pan',
        startX: pt.x,
        startY: pt.y,
        startTime: Date.now(),
        moved: true,
        view: viewRef.current,
      };
    }
  };

  const label = alt || caption || 'Lesson image';

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Enlarged image: ${label}`}
      ref={dialogRef}
    >
      <div
        className={`lightbox-stage${view.scale > 1 ? ' is-zoomed' : ''}${dragging ? ' is-dragging' : ''}`}
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
      >
        {imgFailed ? (
          <p className="lightbox-error" role="status">
            This image could not load. Close and keep reading; the lesson text is complete without it.
          </p>
        ) : (
          <img
            className="lightbox-img"
            src={src}
            alt={alt}
            draggable={false}
            decoding="async"
            onError={() => setImgFailed(true)}
            style={{
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            }}
          />
        )}
      </div>

      <button
        type="button"
        className="lightbox-btn lightbox-close"
        ref={closeRef}
        onClick={onClose}
        aria-label="Close enlarged image"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>

      <div className="lightbox-controls" role="group" aria-label="Zoom controls">
        <button
          type="button"
          className="lightbox-btn"
          onClick={() => zoomAt(view.scale / 1.5, window.innerWidth / 2, window.innerHeight / 2)}
          disabled={view.scale <= 1}
          aria-label="Zoom out"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
        <button
          type="button"
          className="lightbox-btn lightbox-reset"
          onClick={() => setView({ scale: 1, x: 0, y: 0 })}
          disabled={view.scale <= 1}
          aria-label="Reset zoom"
        >
          {Math.round(view.scale * 100)}%
        </button>
        <button
          type="button"
          className="lightbox-btn"
          onClick={() => zoomAt(view.scale * 1.5, window.innerWidth / 2, window.innerHeight / 2)}
          disabled={view.scale >= MAX_SCALE}
          aria-label="Zoom in"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {(caption || credit) && (
        <p className="lightbox-caption">
          {caption}
          {credit && <span className="lv-credit"> {credit}</span>}
        </p>
      )}
    </div>,
    document.body,
  );
}
