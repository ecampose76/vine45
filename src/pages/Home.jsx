import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IconPlus, IconCheck } from '../components/icons.jsx';
import {
  courseLessons,
  getHeroCoursesSync,
  getRowsSync,
  getTrending,
  getTrendingCuratedSync,
} from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';
import './home-hero.css';

// Rotating hero (approved mock, 2026-12-19): the exact title-in-art
// poster file fills the hero and runs under the transparent header,
// title low in one cream color, quiet meta line, one-line hook,
// pale-yellow Start Learning pill, circular My List button, segment
// timer bars. No category chips on Home, no invented ranking, no
// play icon (there is no video). Rotation pauses on hover, focus,
// touch, and while the tab is hidden; prefers-reduced-motion turns
// auto-rotation off.
const HERO_MS = 7000;

// Per-course focal crop for the poster art. The poster title sits in
// a different place on every poster (top on Cabernet, low on the
// rest), so each crop keeps the subject and moves the title-in-art
// out of frame or under the black blend. That leaves one title on
// screen, the HTML one, and keeps the header clear of lettering.
const HERO_FOCAL = {
  // Title across the top: shift the poster up so the lettering
  // crops out above the hero and the grapes and leaves carry it.
  // The poster's foot lands inside the black blend, so no seam.
  'cabernet-sauvignon': { objectPosition: '50% 50%', transform: 'translateY(-34%) scale(1.08)', transformOrigin: '50% 0%' },
  // Title low: vineyard rows from the top, title under the blend.
  'napa-valley': { objectPosition: '50% 0%', transform: 'scale(1.04)', transformOrigin: '50% 0%' },
  // Title mid-low left: glasses from the top, title under the blend.
  'structure-of-wine': { objectPosition: '50% 0%', transform: 'scale(1.18)', transformOrigin: '50% 0%' },
  // Title at the foot: grape cluster centered.
  chardonnay: { objectPosition: '50% 12%', transform: 'scale(1.08)', transformOrigin: '50% 12%' },
  // Title at the foot: flutes and hand centered.
  'sparkling-wines': { objectPosition: '62% 14%', transform: 'scale(1.08)', transformOrigin: '62% 14%' },
  // Title low right: keep the sommelier's face clear of the header.
  'selling-on-the-floor': { objectPosition: '64% 0%', transform: 'scale(1.1)', transformOrigin: '64% 0%' },
};

const rowId = (name) => `row-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

function RowTitle({ name }) {
  return <h2 className="row-title">{name}</h2>;
}

// One-line hook: first sentence of the synopsis, clamped in CSS.
function hookLine(course) {
  const text = (course.synopsis ?? '').trim();
  const first = text.match(/^[^.!?]+[.!?]/);
  return first ? first[0] : text;
}

function Hero({ courses }) {
  const { myList, toggleMyList } = useProgress();
  const { isPremium } = useAuth();
  const [index, setIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && document.hidden);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const fillRefs = useRef([]);
  const elapsedRef = useRef(0);
  const generationRef = useRef(0);
  const touchTimerRef = useRef(null);

  const paused = hoverPaused || focusPaused || touchPaused || hidden;
  const count = courses.length;

  const goTo = useCallback((next) => {
    generationRef.current += 1;
    elapsedRef.current = 0;
    setIndex(((next % count) + count) % count);
  }, [count]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onMotion);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      mq.removeEventListener?.('change', onMotion);
      if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    };
  }, []);

  // Segment timer: rAF drives the active fill directly (no re-render
  // per frame). Pausing banks the elapsed time so the bar resumes
  // where it stopped instead of restarting.
  useEffect(() => {
    // Reset every bar explicitly: React will not rewrite a transform
    // string it thinks is unchanged, and rAF mutates these nodes.
    fillRefs.current.forEach((el, i) => {
      if (el && i !== index) el.style.transform = i < index ? 'scaleX(1)' : 'scaleX(0)';
    });
    const fill = fillRefs.current[index];
    if (count < 2 || reducedMotion) {
      if (fill) fill.style.transform = 'scaleX(1)';
      return undefined;
    }
    if (fill) fill.style.transform = `scaleX(${Math.min(1, elapsedRef.current / HERO_MS)})`;
    if (paused) return undefined;

    const generation = generationRef.current;
    const startedAt = performance.now();
    let raf = 0;
    const tick = (now) => {
      const total = elapsedRef.current + (now - startedAt);
      const el = fillRefs.current[index];
      if (el) el.style.transform = `scaleX(${Math.min(1, total / HERO_MS)})`;
      if (total >= HERO_MS) {
        goTo(index + 1);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      // Bank elapsed only if this run was paused, not if goTo already
      // reset the clock for the next slide.
      if (generationRef.current === generation) {
        elapsedRef.current = Math.min(HERO_MS, elapsedRef.current + (performance.now() - startedAt));
      }
    };
  }, [index, paused, reducedMotion, count, goTo]);

  if (!count) return null;

  const onTouchStart = () => {
    if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    setTouchPaused(true);
  };
  const onTouchEnd = () => {
    // Stay paused a beat after the finger lifts so the slide does
    // not change under the reader, then resume.
    if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    touchTimerRef.current = window.setTimeout(() => setTouchPaused(false), 4000);
  };

  return (
    <section
      className="hh-hero"
      aria-roledescription="carousel"
      aria-label="Featured courses"
      onMouseEnter={() => {
        if (window.matchMedia('(hover: hover)').matches) setHoverPaused(true);
      }}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={(e) => {
        // Keyboard focus pauses rotation; a mouse or touch tap that
        // merely lands focus does not freeze the hero.
        if (e.target.matches?.(':focus-visible')) setFocusPaused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocusPaused(false);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
    >
      <div className="hh-art" aria-hidden="true">
        {courses.map((course, i) => (
          <SafeImage
            key={course.id}
            className={`hh-art-img${i === index ? ' is-active' : ''}`}
            src={course.poster ?? course.artwork}
            alt=""
            style={HERO_FOCAL[course.id]}
            fallbackTitle={course.title}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
            sizes="(min-width: 900px) 1360px, 100vw"
          />
        ))}
        <div className="hh-shade" />
      </div>

      {courses.map((course, i) => {
        const isActive = i === index;
        const saved = myList.has(course.id);
        const showTier = course.tier === 'free' || !isPremium;
        const lessons = courseLessons(course).length;
        return (
          <div
            key={course.id}
            className={`hh-slide${isActive ? ' is-active' : ''}`}
            aria-hidden={!isActive}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${course.title}`}
          >
            {isActive ? (
              <h1 className="hh-title">{course.title}</h1>
            ) : (
              <p className="hh-title" aria-hidden="true">{course.title}</p>
            )}
            <p className="hh-meta">
              <span>{course.row}</span>
              <span aria-hidden="true"> · </span>
              <span>{course.level}</span>
              <span aria-hidden="true"> · </span>
              <span>{lessons} {lessons === 1 ? 'lesson' : 'lessons'}</span>
              {showTier && (
                <>
                  <span aria-hidden="true"> · </span>
                  <TierNote tier={course.tier} />
                </>
              )}
            </p>
            <p className="hh-hook">{hookLine(course)}</p>
            <div className="hh-actions">
              <Link
                to={`/course/${course.id}`}
                className="hh-start"
                tabIndex={isActive ? undefined : -1}
              >
                Start Learning
              </Link>
              <button
                type="button"
                className="hh-list-btn"
                onClick={() => toggleMyList(course.id)}
                aria-pressed={saved}
                aria-label={saved
                  ? `Remove ${course.title} from My List`
                  : `Add ${course.title} to My List`}
                tabIndex={isActive ? undefined : -1}
              >
                {saved ? <IconCheck /> : <IconPlus />}
              </button>
            </div>
          </div>
        );
      })}

      <div className="hh-segments" role="group" aria-label="Choose featured course">
        {courses.map((course, i) => (
          <button
            key={course.id}
            type="button"
            className="hh-segment"
            onClick={() => goTo(i)}
            aria-label={`Show ${course.title}`}
            aria-current={i === index ? 'true' : undefined}
          >
            <span className="hh-segment-track">
              <span
                className="hh-segment-fill"
                ref={(el) => { fillRefs.current[i] = el; }}
                style={{
                  transform: i < index || (reducedMotion && i === index)
                    ? 'scaleX(1)'
                    : 'scaleX(0)',
                }}
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  // Sync first paint from the bundled catalog; only the trending RPC
  // resolves later, into a row that already occupies its space.
  const [heroCourses] = useState(getHeroCoursesSync);
  const [rows] = useState(getRowsSync);
  const [trending, setTrending] = useState(getTrendingCuratedSync);
  const { completed } = useProgress();

  useEffect(() => {
    let live = true;
    getTrending().then((result) => {
      if (live) setTrending(result);
    });
    return () => { live = false; };
  }, []);

  const allCourses = rows.flatMap((r) => r.courses);
  const inProgress = allCourses.filter((c) => {
    const pct = coursePercent(c, completed);
    return pct > 0 && pct < 100;
  });

  return (
    <main className="hh-home">
      <Hero courses={heroCourses} />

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

      {trending.courses.length > 0 && (
        <section className="row-section">
          <RowTitle name={trending.isReal ? 'Trending now' : 'Popular starting points'} />
          <div className="row-scroll">
            {trending.courses.map((c, i) => (
              trending.isReal ? (
                <Link
                  key={c.id}
                  to={`/course/${c.id}/detail`}
                  className="top5-item"
                  aria-label={`Number ${i + 1}: ${c.title}`}
                >
                  <span className="top5-main">
                    <svg className="top5-num" viewBox="0 0 60 92" aria-hidden="true">
                      <text x="30" y="84" textAnchor="middle">{i + 1}</text>
                    </svg>
                    <SafeImage
                      src={c.poster ?? c.artwork}
                      alt=""
                      fallbackTitle={c.title}
                      loading="lazy"
                    />
                  </span>
                </Link>
              ) : (
                <Link
                  key={c.id}
                  to={`/course/${c.id}/detail`}
                  className="hh-trend-item"
                  aria-label={c.title}
                >
                  <SafeImage
                    className="hh-trend-poster"
                    src={c.poster ?? c.artwork}
                    alt=""
                    fallbackTitle={c.title}
                    loading="lazy"
                  />
                </Link>
              )
            ))}
          </div>
        </section>
      )}

      {/* Courses only (Elias, 2026-12-15): no episode or collection
          rows on Home, and no category chips (2026-12-19). Future
          rows are tag queries, see data/collections.js and
          data/tags.js. Single lessons stay findable via search. */}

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
