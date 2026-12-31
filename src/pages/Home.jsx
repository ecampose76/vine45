import { useCallback, useEffect, useRef, useState } from 'react';
import ScrollRow from '../components/ScrollRow.jsx';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IconPlus, IconCheck } from '../components/icons.jsx';
import {
  courseLessons,
  getFirstFiveSync,
  getFreeCoursesSync,
  getHeroCoursesSync,
  getHomeCollectionsSync,
  getJustAddedSync,
  getLearnNextSync,
  getPathsSync,
  getRowsSync,
  grapeOfMonth,
} from '../data/service.js';
import { useAuth } from '../state/auth.js';
import PathsRow from '../components/PathsRow.jsx';
import CollectionRow from '../components/CollectionRow.jsx';
import LearnNextItem from '../components/LearnNextItem.jsx';
import { coursePercent, useProgress } from '../state/progress.jsx';
import './home-hero.css';

// Rotating hero (approved mock, 2026-12-19): the exact title-in-art
// poster file fills the hero and runs under the transparent header,
// title low in one cream color, quiet meta line, one-line hook,
// pale-yellow Start Learning pill, circular My List button, segment
// timer bars. No category chips on Home, no invented ranking, no
// play icon (there is no video). Rotation pauses on hover, focus,
// touch, and while the tab is hidden; prefers-reduced-motion turns
// auto-rotation off. Manual navigation (2026-12-23): the whole hero
// surface is swipeable (any press that does not start on a link or
// button, tracked with pointer capture so a drag ending outside the
// hero still counts, and the trailing click after a swipe is
// swallowed), plus prev/next chevrons, clickable segment bars, and
// arrow keys when focus is inside the hero; each resets the timer
// and pauses rotation briefly. Hero slides use dedicated
// high-resolution landscape art where a course has it
// (service.js HERO_ART), with a 3:4 portrait crop of the same
// photo on narrow screens via SafeImage's portraitSrc: the phone
// hero is a tall portrait window, and cover-fitting the landscape
// crop there zooms into a narrow center strip.
const HERO_MS = 4000;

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

// Hero-art crops (2026-12-23): courses with dedicated landscape hero
// art need no transform scaling, the focal framing is baked into the
// crop. Only the cover-fit anchor remains, echoing the poster focal
// intent above (subject high in frame, face clear of the header).
const HERO_ART_POS = {
  'cabernet-sauvignon': '50% 0%',
  'napa-valley': '50% 0%',
  'structure-of-wine': '50% 0%',
  chardonnay: '50% 0%',
  'sparkling-wines': '62% 0%',
  // The sommelier stands left of center in this crop; the shifted
  // anchor keeps his face inside the narrow phone window (desktop
  // shows the full width, so it is unaffected).
  'selling-on-the-floor': '20% 0%',
};

function IconChevron({ dir }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={dir === 'prev' ? 'M14.5 5.5 8 12l6.5 6.5' : 'M9.5 5.5 16 12l-6.5 6.5'} />
    </svg>
  );
}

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
  // Set when a swipe completes: the click the drag would otherwise
  // deliver to whatever it ends over (Start Learning, My List) is
  // swallowed once by onClickCapture. Cleared by a timeout if no
  // click follows. Declared with the other refs, before the
  // early return below.
  const swallowClickRef = useRef(false);
  const swallowTimerRef = useRef(null);
  const clearSwallow = useCallback(() => {
    swallowClickRef.current = false;
    if (swallowTimerRef.current) {
      window.clearTimeout(swallowTimerRef.current);
      swallowTimerRef.current = null;
    }
  }, []);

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
      if (swallowTimerRef.current) window.clearTimeout(swallowTimerRef.current);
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

  // Manual navigation (2026-12-23): chevrons, segment bars, arrow
  // keys, and swipe all land here. goTo resets the timer; the brief
  // touch-pause keeps the chosen slide from rotating away while it
  // is being read, same mechanism as the touch pause above.
  const pauseBriefly = useCallback(() => {
    if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    setTouchPaused(true);
    touchTimerRef.current = window.setTimeout(() => setTouchPaused(false), 4000);
  }, []);
  const navigate = useCallback((next) => {
    goTo(next);
    pauseBriefly();
  }, [goTo, pauseBriefly]);

  // Swipe/drag: the whole hero surface is swipeable (Elias,
  // 2026-12-23: nobody knows to touch the timer bar). A press
  // anywhere that does not start on a link or button - artwork,
  // title, meta line, hook, empty shade - begins a potential swipe;
  // a mostly-horizontal drag past ~48px moves one slide. Drags
  // starting on Start Learning, My List, the chevrons, and the
  // segment bars are left alone so those taps keep working;
  // touch-action: pan-y (home-hero.css) keeps vertical page
  // scroll native.
  const dragRef = useRef(null);
  const pendingFocusRef = useRef(null);
  const sectionRef = useRef(null);
  const onPointerDown = (e) => {
    // A fresh press means any pending swallow is stale.
    clearSwallow();
    if (e.target.closest?.('a, button')) {
      dragRef.current = null;
      return;
    }
    dragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    // Capture the pointer on the section so the drag keeps
    // tracking as one gesture and the release is delivered here
    // even when it lands outside the hero (past the bottom edge,
    // off a side, a fast flick). Without this, only releases over
    // the hero itself completed a swipe.
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // Pointer already gone; the drag simply never completes.
    }
  };
  const onPointerUp = (e) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      clearSwallow();
      swallowClickRef.current = true;
      swallowTimerRef.current = window.setTimeout(clearSwallow, 500);
      navigate(index + (dx < 0 ? 1 : -1));
    }
  };
  const onPointerCancel = () => {
    dragRef.current = null;
  };
  const onClickCapture = (e) => {
    if (!swallowClickRef.current) return;
    clearSwallow();
    e.preventDefault();
    e.stopPropagation();
  };
  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    // Focus on a control inside the outgoing slide would be dropped
    // when that slide hides; move it to the same control on the new
    // slide so repeated arrowing keeps working. Focus on the
    // chevrons or segment bars (outside the slides) is left alone.
    const inner = e.target.closest?.('.hh-slide')
      ? e.target.closest('a, button')?.className.match(/hh-(start|list-btn)/)?.[1]
      : null;
    if (inner) pendingFocusRef.current = inner;
    navigate(index + (e.key === 'ArrowRight' ? 1 : -1));
  };

  // After a keyboard slide change, move focus to the same control
  // on the new slide (post-commit, so the browser does not drop it
  // when the old slide hides). See pendingFocusRef in onKeyDown.
  useEffect(() => {
    const inner = pendingFocusRef.current;
    if (!inner) return;
    pendingFocusRef.current = null;
    sectionRef.current
      ?.querySelector(`.hh-slide.is-active .hh-${inner}`)
      ?.focus({ preventScroll: true });
  }, [index]);

  return (
    <section
      ref={sectionRef}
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
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onClickCapture={onClickCapture}
      onKeyDown={onKeyDown}
    >
      <div className="hh-art" aria-hidden="true">
        {courses.map((course, i) => (
          <SafeImage
            key={course.id}
            className={`hh-art-img${i === index ? ' is-active' : ''}`}
            src={course.heroArt ?? course.poster ?? course.artwork}
            portraitSrc={course.heroArtPortrait}
            alt=""
            style={course.heroArt
              ? { objectPosition: HERO_ART_POS[course.id] ?? '50% 0%' }
              : HERO_FOCAL[course.id]}
            fallbackTitle={course.title}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
            sizes={course.heroArt ? '100vw' : '(min-width: 900px) 1360px, 100vw'}
          />
        ))}
        <div className="hh-shade" />
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            className="hh-nav hh-nav-prev"
            onClick={() => navigate(index - 1)}
            aria-label="Previous course"
          >
            <IconChevron dir="prev" />
          </button>
          <button
            type="button"
            className="hh-nav hh-nav-next"
            onClick={() => navigate(index + 1)}
            aria-label="Next course"
          >
            <IconChevron dir="next" />
          </button>
        </>
      )}

      {courses.map((course, i) => {
        const isActive = i === index;
        const saved = myList.has(course.id);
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
            </p>
            <p className="hh-hook">{hookLine(course)}</p>
            <div className="hh-actions">
              <Link
                to={`/course/${course.id}`}
                className="hh-start"
                tabIndex={isActive ? undefined : -1}
              >
                Start learning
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
            onClick={() => navigate(i)}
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
  // Sync first paint from the bundled catalog, First Five included:
  // the row is a fixed recommended order, so nothing resolves later.
  const [heroCourses] = useState(getHeroCoursesSync);
  const [rows] = useState(getRowsSync);
  const [freeCourses] = useState(getFreeCoursesSync);
  const { isPremium } = useAuth();
  const [firstFive] = useState(getFirstFiveSync);
  const [paths] = useState(getPathsSync);
  const [justAdded] = useState(getJustAddedSync);
  const [homeCollections] = useState(() => getHomeCollectionsSync());
  const { completed, lastStudied } = useProgress();

  const allCourses = rows.flatMap((r) => r.courses);
  const pctOf = (c) => coursePercent(c, completed);
  // Continue learning (merchandising plan, Decision 6): almost
  // finished first, so the next completion is always the closest
  // one; recency breaks ties (finding 46).
  const inProgress = allCourses
    .filter((c) => {
      const pct = pctOf(c);
      return pct > 0 && pct < 100;
    })
    .sort((a, b) => pctOf(b) - pctOf(a) || (lastStudied[b.id] ?? 0) - (lastStudied[a.id] ?? 0));

  const finishedCourses = allCourses.filter((c) => pctOf(c) >= 100);
  // Recommended for beginners retires once the first course is
  // finished (Decision 6): the Foundation Path takes over the
  // on-ramp job from there. Signed-out visitors have finished
  // nothing, so they keep the row.
  const showBeginners = finishedCourses.length === 0;

  // Because you finished: the most recently studied finished course
  // whose editorial next steps still hold something unfinished.
  let because = null;
  const byRecency = [...finishedCourses]
    .sort((a, b) => (lastStudied[b.id] ?? 0) - (lastStudied[a.id] ?? 0));
  for (const c of byRecency) {
    const steps = getLearnNextSync(c.id).filter((s) => pctOf(s.course) < 100);
    if (steps.length) {
      because = { course: c, steps };
      break;
    }
  }

  const { featured, more, extra } = homeCollections;

  return (
    <main className="hh-home">
      <Hero courses={heroCourses} />

      {/* Free courses (Elias, 2026-12-31): the whole free set in one
          row, first shelf under the hero, so it stops being scattered
          through the category rows. Hidden for Premium members, who
          already have every course. Cards here print their title
          under the poster; the grape-of-the-month slot reads "Grape
          Of The Month" instead of the grape's name, in this row only. */}
      {!isPremium && freeCourses.length > 0 && (
        <section className="row-section">
          <RowTitle name="Free courses" />
          <ScrollRow>
            {freeCourses.map((c) => (
              <CourseCard
                key={c.id}
                course={c}
                showTitle
                titleOverride={c.id === grapeOfMonth.courseId ? grapeOfMonth.title : undefined}
              />
            ))}
          </ScrollRow>
        </section>
      )}

      {inProgress.length > 0 && (
        <section className="row-section">
          <RowTitle name="Continue learning" />
          <ScrollRow>
            {inProgress.map((c) => (
              <CourseCard key={c.id} course={c} showProgress to={`/course/${c.id}`} />
            ))}
          </ScrollRow>
        </section>
      )}

      {/* Recommended for beginners (Elias, 2026-12-22): the recommended
          starting order for a viewer beginning from zero, in place of the old
          Trending row. The numerals are the same outlined Top 5
          numerals; here they mean position in the path, not a rank
          earned from viewing data. Cards are the standard CourseCard,
          so finished/progress states and the quiet Premium note come
          with them. Retires after the first finished course
          (merchandising plan, Decision 6). */}
      {showBeginners && firstFive.length > 0 && (
        <section className="row-section">
          <RowTitle name="Recommended for beginners" />
          <ScrollRow>
            {firstFive.map((c, i) => (
              <div className="first-five-item" key={c.id}>
                <svg className="top5-num" viewBox="0 0 60 92" aria-hidden="true">
                  <text x="30" y="84" textAnchor="middle">{i + 1}</text>
                </svg>
                <CourseCard course={c} />
              </div>
            ))}
          </ScrollRow>
        </section>
      )}

      <PathsRow paths={paths} />

      {justAdded.length > 0 && (
        <section className="row-section">
          <RowTitle name="Just added" />
          <ScrollRow>
            {justAdded.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </ScrollRow>
        </section>
      )}

      {featured && <CollectionRow collection={featured} featured />}

      {because && (
        <section className="row-section" aria-label={`Because you finished ${because.course.title}`}>
          <RowTitle name={`Because you finished ${because.course.title}`} />
          <ScrollRow>
            {because.steps.map((s) => (
              <LearnNextItem key={s.course.id} course={s.course} reason={s.reason} />
            ))}
          </ScrollRow>
        </section>
      )}

      {more.map((c) => (
        <CollectionRow key={c.id} collection={c} />
      ))}
      {extra.map((c) => (
        <CollectionRow key={c.id} collection={c} />
      ))}

      {/* The category rows close the page: the full library as a
          reference index, one scroll away (Decision 1 and 6). */}

      {rows.map((row) => (
        <section className="row-section" key={row.name} id={rowId(row.name)}>
          <RowTitle name={row.name} />
          <ScrollRow>
            {row.courses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </ScrollRow>
        </section>
      ))}
    </main>
  );
}
