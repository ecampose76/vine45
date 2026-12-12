import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import { getFeaturedCourse, getRows, getTrending, courseLessons } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';

// Two-tone row titles in brand style.
const ACCENTS = {
  'Continue learning': ['Continue', 'learning', 'accent-v'],
  'Trending now': ['Trending', 'now', 'accent-y'],
  'Start Here': ['Start', 'here', 'accent-v'],
};

function RowTitle({ name, sub }) {
  const accent = ACCENTS[name];
  return (
    <div className="row-title">
      {accent ? (
        <>
          {accent[0]} <span className={accent[2]}>{accent[1]}</span>
        </>
      ) : (
        name
      )}
      {sub ? <span className="sub"> · {sub}</span> : null}
    </div>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [rows, setRows] = useState([]);
  const [trending, setTrending] = useState([]);
  const { completed } = useProgress();

  useEffect(() => {
    getFeaturedCourse().then(setFeatured);
    getRows().then(setRows);
    getTrending().then(setTrending);
  }, []);

  const allCourses = rows.flatMap((r) => r.courses);
  const inProgress = allCourses.filter((c) => {
    const pct = coursePercent(c, completed);
    return pct > 0 && pct < 100;
  });

  return (
    <main>
      {featured && (
        <section className="billboard">
          <img className="hero" src={featured.artwork} alt="" />
          <div className="shade" />
          <div className="content">
            <div className="kicker">#1 IN WINE COURSES TODAY</div>
            <h1 className="two-tone">
              <span className="a">{featured.titleParts[0]}</span>{' '}
              <span className="b">{featured.titleParts[1]}</span>
            </h1>
            <div className="meta">
              <span className="match">98% Match</span> · {featured.level} ·{' '}
              {courseLessons(featured).length} Lessons
            </div>
            <p className="synopsis">{featured.synopsis}</p>
            <div className="actions">
              <Link to={`/course/${featured.id}`} className="btn btn-primary">
                Start learning
              </Link>
              <Link to={`/course/${featured.id}`} className="btn btn-violet">
                More Info
              </Link>
            </div>
          </div>
        </section>
      )}

      {inProgress.length > 0 && (
        <section className="row-section">
          <RowTitle name="Continue learning" />
          <div className="row-scroll">
            {inProgress.map((c) => (
              <CourseCard key={c.id} course={c} showProgress />
            ))}
          </div>
        </section>
      )}

      {trending.length > 0 && (
        <section className="row-section">
          <RowTitle name="Trending now" sub="Top 5 this week" />
          <div className="row-scroll">
            {trending.map((c, i) => (
              <Link key={c.id} to={`/course/${c.id}`} className="top5-item" title={c.title}>
                <span className="top5-num">{i + 1}</span>
                <img src={c.artwork} alt={c.title} loading="lazy" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {rows.map((row) => (
        <section className="row-section" key={row.name}>
          <RowTitle name={row.name} />
          <div className="row-scroll">
            {row.courses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      ))}

      <footer className="footer">
        <div className="wordmark">Vine45</div>
        <p>Wine Education, Simplified. Bridging the gap between curiosity and mastery.</p>
      </footer>
    </main>
  );
}
