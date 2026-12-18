import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IconPlay, IconPlus, IconCheck } from '../components/icons.jsx';
import { getFeaturedCourseSync, getRowsSync, getTrending, getTrendingCuratedSync } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';

// Two-tone row titles in brand style.
const ACCENTS = {
  'Continue learning': ['Continue', 'learning', 'accent-v'],
  'Trending now': ['Trending', 'now', 'accent-y'],
};

// Category chips (Netflix-mobile pattern) scroll to their library row.
// Only categories with finished courses (Elias, 2026-12-15).
// Chips derive from the live rows so every category gets a shortcut.

const rowId = (name) => `row-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

function RowTitle({ name, sub }) {
  const accent = ACCENTS[name];
  return (
    <h2 className="row-title">
      {accent ? (
        <>
          {accent[0]} <span className={accent[2]}>{accent[1]}</span>
        </>
      ) : (
        name
      )}
      {sub ? <span className="sub"> · {sub}</span> : null}
    </h2>
  );
}

function scrollToRow(id) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

export default function Home() {
  // Sync first paint from the bundled catalog; only the trending RPC
  // resolves later, into a row that already occupies its space.
  const [featured] = useState(getFeaturedCourseSync);
  const [rows] = useState(getRowsSync);
  const [trending, setTrending] = useState(getTrendingCuratedSync);
  const { completed, myList, toggleMyList } = useProgress();

  useEffect(() => {
    getTrending().then(setTrending);
  }, []);

  const allCourses = rows.flatMap((r) => r.courses);
  const inProgress = allCourses.filter((c) => {
    const pct = coursePercent(c, completed);
    return pct > 0 && pct < 100;
  });
  const saved = featured ? myList.has(featured.id) : false;

  return (
    <main>
      <div className="chips" role="navigation" aria-label="Categories">
        {rows.map((r) => r.name).map((label) => (
          <button
            key={label}
            type="button"
            className="chip-btn"
            onClick={() => scrollToRow(rowId(label))}
          >
            {label}
          </button>
        ))}
      </div>

      {featured && (
        <section className="billboard">
          <SafeImage
            className="hero"
            src={featured.artwork}
            alt={`${featured.title} course artwork`}
            fallbackTitle={featured.title}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 900px) 1200px, 100vw"
          />
          <div className="shade" />
          <span className="poster-mark" aria-hidden="true">Vine45</span>
          <div className="content">
            <h1 className="two-tone">
              <span className="a">{featured.titleParts[0]}</span>{' '}
              <span className="b">{featured.titleParts[1]}</span>
            </h1>
            <div className="kicker">
              <span className="top-badge">TOP<br />5</span>
              #1 in Wine Courses Today
              <span className="kicker-tier">
                · <TierNote tier={featured.tier} />
              </span>
            </div>
            <div className="actions">
              <Link to={`/course/${featured.id}`} className="btn btn-primary">
                <IconPlay /> Start Learning
              </Link>
              <button
                type="button"
                className="btn btn-translucent"
                onClick={() => toggleMyList(featured.id)}
                aria-pressed={saved}
              >
                {saved ? <IconCheck /> : <IconPlus />} My List
              </button>
            </div>
          </div>
        </section>
      )}

      {inProgress.length > 0 && (
        <section className="row-section">
          <RowTitle name="Continue learning" />
          <div className="row-scroll">
            {inProgress.map((c) => (
              <CourseCard key={c.id} course={c} showProgress to={`/course/${c.id}`} />
            ))}
          </div>
        </section>
      )}

      {trending.length > 0 && (
        <section className="row-section">
          <RowTitle name="Trending now" />
          <div className="row-scroll">
            {trending.map((c, i) => (
              <Link key={c.id} to={`/course/${c.id}/detail`} className="top5-item" aria-label={`Number ${i + 1}: ${c.title}`}>
                <span className="top5-main">
                  <svg className="top5-num" viewBox="0 0 60 92" aria-hidden="true">
                    <text x="30" y="84" textAnchor="middle">{i + 1}</text>
                  </svg>
                  <SafeImage
                    src={c.poster ?? c.artwork}
                    alt={`${c.title} course poster`}
                    fallbackTitle={c.title}
                    loading="lazy"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Courses only (Elias, 2026-12-15): no episode/collection rows
          on Home. Future rows are tag queries, see data/collections.js
          and data/tags.js. Single lessons stay findable via search. */}

      {rows.map((row) => (
        <section className="row-section" key={row.name} id={rowId(row.name)}>
          <RowTitle name={row.name} />
          <div className="row-scroll">
            {row.courses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
