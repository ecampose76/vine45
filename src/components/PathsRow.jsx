import PathCard from './PathCard.jsx';
import ScrollRow from './ScrollRow.jsx';

// The Learning paths row, shared by Home and the Courses index:
// paths are part of discovery and part of the library. Renders
// nothing when no path has enough live courses yet.
export default function PathsRow({ paths }) {
  if (!paths?.length) return null;
  return (
    <section className="row-section" aria-label="Learning paths">
      <h2 className="row-title">Learning paths</h2>
      <ScrollRow className="path-scroll">
        {paths.map((p) => (
          <PathCard key={p.id} path={p} />
        ))}
      </ScrollRow>
    </section>
  );
}
