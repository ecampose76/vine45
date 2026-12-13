import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import { getRows } from '../data/service.js';

// Full catalog, grouped by category — poster grid, mobile-first.
export default function Courses() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    getRows().then(setRows);
  }, []);

  return (
    <main>
      <div className="page" style={{ paddingBottom: 0 }}>
        <h1 className="page-title">
          <span className="a">All</span> <span className="b">Courses</span>
        </h1>
      </div>
      {rows.map((row) => (
        <section className="row-section" key={row.name}>
          <div className="row-title">{row.name}</div>
          <div className="page" style={{ paddingTop: 0 }}>
            <div className="poster-grid">
              {row.courses.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
