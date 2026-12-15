import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import LessonCard from '../components/LessonCard.jsx';
import { IconPlay, IconPlus, IconCheck } from '../components/icons.jsx';
import { getCollections, getFeaturedCourse, getRows, getStartHere, getTrending } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';

// Two-tone row titles in brand style.
const ACCENTS = {
  'Continue learning': ['Continue', 'learning', 'accent-v'],
  'Trending now': ['Trending', 'now', 'accent-y'],
  'Start Here': ['Start', 'here', 'accent-v'],
};

// Category chips (Netflix-mobile pattern) scroll to their library row.
// The 9 categories from CONCEPT.md, in library order.
const CHIPS = [
  'Episodes',
  'Grape Varieties',
  'Wine Regions',
  'Winemaking',
  'Wine Styles',
  'Wine & Food Pairing',
  'Wine Service',
  'Wine Sales Techniques',
  'Wine Tasting & Evaluation',
  'Hospitality & Guest Experience',
];

const rowId = (name) => `row-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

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

function scrollToRow(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [rows, setRows] = useState([]);
  const [startHere, setStartHere] = useState([]);
  const [trending, setTrending] = useState([]);
  const [collections, setCollections] = useState([]);
  const { completed, myList, toggleMyList } = useProgress();

  useEffect(() => {
    getFeaturedCourse().then(setFeatured);
    getRows().then(setRows);
    getStartHere().then(setStartHere);
    getTrending().then(setTrending);
    getCollections().then(setCollections);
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
        {CHIPS.map((label) => (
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
          <img className="hero" src={featured.artwork} alt="" />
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

      {startHere.length > 0 && (
        <section className="row-section">
          <RowTitle name="Start Here" sub="free first series" />
          <div className="row-scroll">
            {startHere.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      )}

      {trending.length > 0 && (
        <section className="row-section">
          <RowTitle name="Trending now" />
          <div className="row-scroll">
            {trending.map((c, i) => (
              <Link key={c.id} to={`/course/${c.id}/detail`} className="top5-item" title={c.title}>
                <span className="top5-num">{i + 1}</span>
                <img src={c.artwork} alt={c.title} loading="lazy" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Episode collections: single lessons, completable anytime, mixed
          across series (data/collections.js). Placed after the series
          discovery rows and before the category library, so a guest can
          grab one lesson without committing to a series first. */}
      {collections.map((collection, i) => (
        <section
          className="row-section"
          key={collection.id}
          id={i === 0 ? 'row-episodes' : undefined}
        >
          <RowTitle name={collection.title} sub={collection.subtitle} />
          <div className="row-scroll">
            {collection.episodes.map((episode) => (
              <LessonCard key={episode.lessonId} episode={episode} />
            ))}
          </div>
        </section>
      ))}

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
