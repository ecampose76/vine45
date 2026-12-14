// In-lesson visual blocks — data-driven, calm, rationed color.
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
//             value is 0–5 (half steps fine) or 0–100; >5 is read as /100.
//   map       { type, title?, caption?, variant: 'river-banks' | 'valley',
//               riverLabel?, bayLabel?, zones: [{ label, sub?, x, y, anchor? }],
//               places: [{ label, x, y, anchor?, tone? }] }
//             x/y are 0–100 schematic coordinates. Abstract by design —
//             every map is labeled "Schematic — not to scale".
//   pairing   { type, title?, caption?,
//               rows: [{ dish, verdict: 'works' | 'trap', why }] }
//   compare   { type, title?, caption?, columns: [a, b],
//               rows: [{ label, a, b }] }
//
// Unknown types render nothing. No video type: the MVP has no video —
// lessons are read + audio (see DESIGN-SYSTEM.md).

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
      <img src={visual.src} alt={visual.alt ?? ''} loading="lazy" />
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

// Schematic region map. Two abstract layouts share one label/place system:
// 'river-banks' — a river band runs diagonally, zones sit on either bank;
// 'valley' — a valley floor strip between two mountain flanks, bay below.
// Shapes suggest relationships only; coordinates place labels, nothing more.
function MapVisual({ visual }) {
  const zones = visual.zones ?? [];
  const places = visual.places ?? [];
  const W = 360;
  const H = 248;
  const px = (x) => (x / 100) * W;
  const py = (y) => (y / 100) * H;
  const anchor = (a) => (a === 'end' ? 'end' : a === 'middle' ? 'middle' : 'start');

  return (
    <VisualShell
      title={visual.title}
      caption={visual.caption}
      className="lv-map"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={visual.alt ?? visual.title ?? 'Schematic region map'}
      >
        {visual.variant === 'valley' ? (
          <>
            {/* mountain flanks */}
            <path d="M0,0 L118,0 L96,120 L104,248 L0,248 Z" className="lv-map-land lv-map-land-a" />
            <path d="M360,0 L242,0 L264,120 L256,248 L360,248 Z" className="lv-map-land lv-map-land-a" />
            {/* valley floor */}
            <path d="M118,0 L242,0 L264,120 L256,248 L104,248 L96,120 Z" className="lv-map-land lv-map-land-b" />
            {/* river down the floor to the bay */}
            <path d="M188,6 C176,70 196,130 182,196 C178,216 180,232 182,248" className="lv-map-river" />
            {visual.riverLabel && (
              <text x={196} y={118} className="lv-map-river-label" transform="rotate(84 196 118)">
                {visual.riverLabel}
              </text>
            )}
            {visual.bayLabel && (
              <text x={180} y={240} textAnchor="middle" className="lv-map-river-label">
                {visual.bayLabel}
              </text>
            )}
          </>
        ) : (
          <>
            {/* two banks either side of a diagonal river band */}
            <path d="M0,0 L150,0 L196,248 L0,248 Z" className="lv-map-land lv-map-land-a" />
            <path d="M216,0 L360,0 L360,248 L262,248 Z" className="lv-map-land lv-map-land-b" />
            <path d="M150,0 L216,0 L262,248 L196,248 Z" className="lv-map-river-band" />
            {visual.riverLabel && (
              <text x={206} y={128} textAnchor="middle" className="lv-map-river-label" transform="rotate(80 206 128)">
                {visual.riverLabel}
              </text>
            )}
          </>
        )}

        {zones.map((z, i) => (
          <g key={`${z.label}-${i}`}>
            <text x={px(z.x)} y={py(z.y)} textAnchor={anchor(z.anchor)} className="lv-map-zone">
              {z.label}
            </text>
            {z.sub && (
              <text x={px(z.x)} y={py(z.y) + 15} textAnchor={anchor(z.anchor)} className="lv-map-zone-sub">
                {z.sub}
              </text>
            )}
          </g>
        ))}

        {places.map((p) => (
          <g key={p.label}>
            <circle cx={px(p.x)} cy={py(p.y)} r="3.2" className={`lv-map-dot${p.tone ? ` tone-${p.tone}` : ''}`} />
            <text
              x={px(p.x) + (p.anchor === 'end' ? -8 : 8)}
              y={py(p.y) + 4}
              textAnchor={anchor(p.anchor)}
              className="lv-map-place"
            >
              {p.label}
            </text>
          </g>
        ))}

        <text x={W - 8} y={H - 8} textAnchor="end" className="lv-map-note">
          Schematic — not to scale
        </text>
      </svg>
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
