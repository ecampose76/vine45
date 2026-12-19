import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import { getRows, getRowsSync } from '../data/service.js';

// Full catalog, grouped by category, poster grid, mobile-first.
// Rows start from the bundled catalog so first paint already has the
// grid (no layout shift), then refresh from the service. An empty
// catalog says so instead of leaving a bare page.
export default function Courses() {
  const [rows, setRows] = useState(() => getRowsSync());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let live = true;
    getRows()
      .then((next) => {
        if (!live) return;
        setRows(next);
        setLoaded(true);
      })
      .catch(() => {
        if (live) setLoaded(true);
      });
    return () => {
      live = false;
    };
  }, []);

  return (
    <main>
      <div className="page" style={{ paddingBottom: 0 }}>
        <h1 className="page-title">All courses</h1>
      </div>
      {rows.length === 0 ? (
        <div className="page" aria-live="polite">
          <p className="empty-note">
            {loaded
              ? 'No courses are available right now. Check back soon.'
              : 'Loading courses.'}
          </p>
        </div>
      ) : (
        rows.map((row) => (
          <section className="row-section" key={row.name} aria-label={row.name}>
            <h2 className="row-title">{row.name}</h2>
            <div className="page" style={{ paddingTop: 0 }}>
              <div className="poster-grid">
                {row.courses.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </div>
          </section>
        ))
      )}
    </main>
  );
}
