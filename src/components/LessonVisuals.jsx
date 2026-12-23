// In-lesson visual blocks, data-driven, calm, rationed color.
//
// DATA MODEL (chosen placement): a section may carry `visual`, either one
// visual object or an array of them. CoursePage renders it/them right after
// that section's paragraphs (before the callout / taste-this / takeaways),
// so a visual always sits next to the words it illustrates:
//
//   sections: [{
//     heading, paragraphs,
//     visual: { type: 'structure', title, items: [...] }   // or [ {...}, {...} ]
//   }]
//
// Visual shapes by `type`:
//   figure    { type, src, alt, caption?, credit? }
//   structure { type, title?, caption?, items: [{ label, value, descriptor? }] }
//             value is 0-5 (half steps fine) or 0-100; >5 is read as /100.
//   map       { type, src, alt, title?, caption?, credit? }
//             A real map image (dark basemap + plotted markers, built by
//             design/build-maps.py). Credit line carries the map
//             attribution and must stay with the image.
//   pairing   { type, title?, caption?,
//               rows: [{ dish, verdict: 'works' | 'trap', why }] }
//   compare   { type, title?, caption?, columns: [a, b],
//               rows: [{ label, a, b }] }
//
// Unknown types render nothing. No video type: the MVP has no video,
// lessons are read + audio (see DESIGN-SYSTEM.md).

import { Suspense, lazy, useEffect, useState } from 'react';
import SafeImage from './SafeImage.jsx';

// Fullscreen viewer, loaded only when a lesson image is first tapped
// so it adds nothing to the initial bundle (PageSpeed discipline).
const Lightbox = lazy(() => import('./Lightbox.jsx'));

// Lesson figure/map image that enlarges on tap (lightbox). The button
// carries the accessible name; the img inside is decorative for AT so
// the name is announced once. If the image failed to load, SafeImage
// shows its fallback panel and the button disables itself.
function ZoomableImage({ visual }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  // A new image starts un-failed (finding 37): the latch was
  // mount-only, so a src change after a failure kept the fallback
  // panel and the disabled button for the new, healthy image.
  useEffect(() => { setFailed(false); setOpen(false); }, [visual.src]);
  const label = visual.alt ?? visual.caption ?? visual.title ?? 'Lesson image';
  return (
    <>
      <button
        type="button"
        className="lv-zoom"
        onClick={() => setOpen(true)}
        disabled={failed}
        aria-label={failed ? label : `Enlarge image: ${label}`}
        aria-haspopup="dialog"
      >
        <SafeImage
          src={visual.src}
          alt=""
          fallbackTitle={visual.title ?? visual.alt ?? visual.caption}
          loading="lazy"
          onError={() => setFailed(true)}
        />
        {!failed && (
          <span className="lv-zoom-hint" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
      </button>
      {open && (
        <Suspense fallback={null}>
          <Lightbox
            src={visual.src}
            alt={visual.alt ?? visual.caption ?? ''}
            caption={visual.caption}
            credit={visual.credit}
            onClose={() => setOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}

function VisualShell({ title, caption, children, className = '' }) {
  return (
    <figure className={`lv ${className}`}>
      {title && <figcaption className="lv-title">{title}</figcaption>}
      {children}
      {caption && <figcaption className="lv-caption">{caption}</figcaption>}
    </figure>
  );
}

function FigureVisual({ visual }) {
  if (!visual.src) return null;
  return (
    <figure className="lv lv-figure">
      <ZoomableImage visual={visual} />
      {(visual.caption || visual.credit) && (
        <figcaption className="lv-caption">
          {visual.caption}
          {visual.credit && <span className="lv-credit"> {visual.credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}

function StructureVisual({ visual }) {
  const items = visual.items ?? [];
  if (!items.length) return null;
  return (
    <VisualShell title={visual.title} caption={visual.caption} className="lv-structure">
      <div className="lv-scale">
        {items.map((item) => {
          const frac = Math.min(1, Math.max(0, item.value > 5 ? item.value / 100 : item.value / 5));
          return (
            <div className="lv-scale-row" key={item.label}>
              <div className="lv-scale-head">
                <span className="lv-scale-label">{item.label}</span>
                {item.descriptor && <span className="lv-scale-desc">{item.descriptor}</span>}
              </div>
              <div
                className="lv-scale-track"
                role="img"
                aria-label={`${item.label}: ${item.descriptor ?? `${Math.round(frac * 100)} percent`}`}
              >
                <div className="lv-scale-fill" style={{ width: `${frac * 100}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </VisualShell>
  );
}

// Real map image. The schematic SVG maps were retired 2026-12-14 at
// Elias's direction ("look like someone made them on windows paint"),
// maps are now rendered from real basemap tiles with markers plotted at
// true coordinates (design/build-maps.py). Attribution rides in `credit`.
function MapVisual({ visual }) {
  if (!visual.src) return null;
  return (
    <VisualShell title={visual.title} className="lv-map">
      <ZoomableImage visual={visual} />
      {(visual.caption || visual.credit) && (
        <figcaption className="lv-caption">
          {visual.caption}
          {visual.credit && <span className="lv-credit"> {visual.credit}</span>}
        </figcaption>
      )}
    </VisualShell>
  );
}

function PairingVisual({ visual }) {
  const rows = visual.rows ?? [];
  if (!rows.length) return null;
  const groups = [
    { verdict: 'works', heading: 'Works', rows: rows.filter((r) => r.verdict !== 'trap') },
    { verdict: 'trap', heading: 'Watch out', rows: rows.filter((r) => r.verdict === 'trap') },
  ].filter((g) => g.rows.length);
  return (
    <VisualShell title={visual.title} caption={visual.caption} className="lv-pairing">
      {groups.map((g) => (
        <div className="lv-pair-group" key={g.verdict}>
          <div className={`lv-pair-heading ${g.verdict}`}>{g.heading}</div>
          <dl className="lv-pair-rows">
            {g.rows.map((r) => (
              <div className="lv-pair-row" key={r.dish}>
                <dt>{r.dish}</dt>
                <dd>{r.why}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </VisualShell>
  );
}

function CompareVisual({ visual }) {
  const [colA, colB] = visual.columns ?? [];
  const rows = visual.rows ?? [];
  if (!colA || !colB || !rows.length) return null;
  return (
    <VisualShell title={visual.title} caption={visual.caption} className="lv-compare">
      <table className="lv-compare-table">
        <thead>
          <tr>
            <th aria-hidden="true" />
            <th scope="col" className="col-a">{colA}</th>
            <th scope="col" className="col-b">{colB}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{r.a}</td>
              <td>{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </VisualShell>
  );
}

const RENDERERS = {
  figure: FigureVisual,
  structure: StructureVisual,
  map: MapVisual,
  pairing: PairingVisual,
  compare: CompareVisual,
};

// Renders one visual object or an array of them; unknown types are skipped.
export function LessonVisual({ visual }) {
  if (!visual) return null;
  const list = Array.isArray(visual) ? visual : [visual];
  return (
    <>
      {list.map((v, i) => {
        const Renderer = RENDERERS[v?.type];
        return Renderer ? <Renderer key={i} visual={v} /> : null;
      })}
    </>
  );
}
