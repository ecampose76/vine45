import { useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import PathsRow from '../components/PathsRow.jsx';
import { getFreeCoursesSync, getPathsSync, getRowsSync, grapeOfMonth } from '../data/service.js';
import { useAuth } from '../state/auth.js';

// Full catalog, grouped by category, poster grid, mobile-first.
// Rows come from the bundled catalog only: the async refresh this
// page used to run returned the same data (finding 31), so it is
// gone. An empty catalog says so instead of leaving a bare page.
const rowId = (name) => `row-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export default function Courses() {
  const [rows] = useState(() => getRowsSync());
  const [paths] = useState(() => getPathsSync());
  const [freeCourses] = useState(() => getFreeCoursesSync());
  const { isPremium } = useAuth();

  // Jump to a category instead of scrolling the whole catalog
  // (finding 31). Buttons, not hash links: the HashRouter owns the
  // URL hash, so a #row-... href would be read as a route.
  const jumpTo = (name) => {
    document.getElementById(rowId(name))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <div className="page" style={{ paddingBottom: 0 }}>
        <h1 className="page-title">All courses</h1>
      </div>
      {rows.length === 0 ? (
        <div className="page">
          <p className="empty-note">
            No courses are available right now. Check back soon.
          </p>
        </div>
      ) : (
        <>
          <div className="courses-jumpbar" role="navigation" aria-label="Jump to a category">
            {rows.map((row) => (
              <button
                key={row.name}
                type="button"
                className="chip-btn"
                onClick={() => jumpTo(row.name)}
              >
                {row.name}
              </button>
            ))}
          </div>
          {/* Free courses (Elias, 2026-12-31): the free set together
              at the top of the library, same as Home. Hidden for
              Premium members. The grape-of-the-month slot reads
              "Grape Of The Month" here too, and nowhere else. */}
          {!isPremium && freeCourses.length > 0 && (
            <section className="row-section" aria-label="Free courses">
              <h2 className="row-title">Free courses</h2>
              <div className="page" style={{ paddingTop: 0 }}>
                <div className="poster-grid">
                  {freeCourses.map((c) => (
                    <CourseCard
                      key={c.id}
                      course={c}
                      showTitle
                      titleOverride={c.id === grapeOfMonth.courseId ? grapeOfMonth.title : undefined}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}
          {/* Paths sit in the library index too (merchandising plan,
              Decision 3): the guided way through sits above the
              category shelves it draws from. */}
          <PathsRow paths={paths} />
          {rows.map((row) => (
            <section className="row-section" key={row.name} id={rowId(row.name)} aria-label={row.name}>
              <h2 className="row-title">{row.name}</h2>
              <div className="page" style={{ paddingTop: 0 }}>
                <div className="poster-grid">
                  {row.courses.map((c) => (
                    <CourseCard key={c.id} course={c} />
                  ))}
                </div>
              </div>
            </section>
          ))}
        </>
      )}
    </main>
  );
}
