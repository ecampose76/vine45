import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SafeImage from './SafeImage.jsx';
import { IconBookmark, IconCheck, IconChevronDown, IconLock, IconPlay } from './icons.jsx';
import { courseIntentState, savePurchaseIntent } from '../lib/intent.js';

// Streaming-style lesson list (Crunchyroll anatomy, Vine45 words): landscape
// thumbnail + duration badge, numbered title, module headers like season
// rows, "Lessons | More Like This" tabs, sticky Continue pill + bookmark.
// Shared by the series detail page and the learning view's All-lessons list
// so both read the same. Colors stay rationed: the Continue pill is the one
// filled element; violet appears only as the active-tab underline.

// No video in the MVP: legacy 'video' lessons are read lessons with audio.
const TYPE_LABEL = { read: 'Read', quiz: 'Series check', video: 'Read' };

// One-line hook under the title: the lesson's first takeaway when it's real
// copy (Cabernet), otherwise quiet type/module meta, never placeholder text.
function hookFor(lesson, moduleTitle) {
  if (lesson.hook) return lesson.hook;
  return `${TYPE_LABEL[lesson.type]} · ${moduleTitle}`;
}

function LessonRow({ course, lesson, number, moduleTitle, done, isCurrent, locked }) {
  const rowLocked = locked && !isCurrent;
  const inner = (
    <>
      <span className={`ep-thumb${done ? ' done' : ''}`}>
        {/* Lesson title sits beside the thumb, so alt stays empty;
            the fallback panel still carries the title visually. */}
        <SafeImage
          src={lesson.image ?? course.artwork}
          alt=""
          fallbackTitle={lesson.title}
          loading="lazy"
          style={lesson.imagePosition ? { objectPosition: lesson.imagePosition } : undefined}
        />
        {done ? (
          <span className="ep-badge ep-badge-done">
            <IconCheck /> Done
          </span>
        ) : rowLocked ? (
          <span className="ep-badge ep-badge-lock" aria-hidden="true">
            <IconLock />
          </span>
        ) : null}
        <span className="ep-duration">{lesson.minutes}m</span>
      </span>
      <span className="ep-main">
        <span className="ep-title">
          {number}. {lesson.title}
        </span>
        <span className="ep-meta">{hookFor(lesson, moduleTitle)}</span>
        {lesson.capstone && <span className="ep-capstone">Final lesson: sell it</span>}
      </span>
    </>
  );
  const cls = `ep-row${isCurrent ? ' current' : ''}${rowLocked ? ' locked' : ''}`;
  return rowLocked ? (
    <Link
      to="/premium"
      state={courseIntentState(course)}
      onClick={() => savePurchaseIntent({ courseId: course.id, courseTitle: course.title })}
      className={cls}
      aria-label={`${lesson.title} (Premium)`}
    >
      {inner}
    </Link>
  ) : (
    <Link
      to={`/course/${course.id}/lesson/${lesson.id}`}
      className={cls}
      aria-current={isCurrent ? 'true' : undefined}
    >
      {inner}
    </Link>
  );
}

// Module headers collapse like season rows. Collapsed by default, only the
// module holding the current (or next unfinished) lesson starts open.
export function LessonList({ course, completed, locked = false, currentId = null }) {
  const computeCollapsed = () => {
    const focusId =
      currentId ??
      course.modules.flatMap((m) => m.lessons).find((l) => !completed.has(l.id))?.id ??
      course.modules[0]?.lessons[0]?.id;
    const openModule = course.modules.find((m) => m.lessons.some((l) => l.id === focusId));
    return new Set(course.modules.filter((m) => m.id !== openModule?.id).map((m) => m.id));
  };
  const [collapsed, setCollapsed] = useState(computeCollapsed);
  // Re-sync when the course or the current lesson changes (finding
  // 17): the mount-only computation left the current lesson hidden
  // inside a collapsed module after navigation, and reused the old
  // course's module ids when switching series. A course switch
  // recomputes from scratch; a lesson switch just opens its module,
  // leaving the reader's own toggles alone.
  const prevCourseRef = useRef(course.id);
  useEffect(() => {
    if (prevCourseRef.current !== course.id) {
      prevCourseRef.current = course.id;
      setCollapsed(computeCollapsed());
      return;
    }
    if (!currentId) return;
    const mod = course.modules.find((m) => m.lessons.some((l) => l.id === currentId));
    if (mod) {
      setCollapsed((prev) => {
        if (!prev.has(mod.id)) return prev;
        const next = new Set(prev);
        next.delete(mod.id);
        return next;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id, currentId]);
  const toggleModule = (id) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  let running = 0;
  return (
    <div className="ep-list">
      {course.modules.map((mod, mi) => {
        const start = running;
        running += mod.lessons.length;
        const open = !collapsed.has(mod.id);
        return (
          <div key={mod.id} className="ep-module">
            <button
              type="button"
              className="ep-module-head"
              aria-expanded={open}
              onClick={() => toggleModule(mod.id)}
            >
              <span className={`ep-chev${open ? ' open' : ''}`} aria-hidden="true">
                <IconChevronDown />
              </span>
              <span className="ep-module-title">
                Module {mi + 1} · {mod.title}
              </span>
              <span className="ep-module-count">
                {mod.lessons.length} {mod.lessons.length === 1 ? 'lesson' : 'lessons'}
              </span>
            </button>
            {open &&
              mod.lessons.map((l, li) => (
                <LessonRow
                  key={l.id}
                  course={course}
                  lesson={l}
                  number={start + li + 1}
                  moduleTitle={mod.title}
                  done={completed.has(l.id)}
                  isCurrent={l.id === currentId}
                  locked={locked}
                />
              ))}
          </div>
        );
      })}
    </div>
  );
}

// "Lessons | More like this", active tab underlined in violet.
export function SeriesTabs({ tab, onChange, showMore = true }) {
  return (
    <div className="series-tabs" role="tablist" aria-label="Lessons or more like this">
      <button
        type="button"
        role="tab"
        aria-selected={tab === 'lessons'}
        className={tab === 'lessons' ? 'on' : ''}
        onClick={() => onChange('lessons')}
      >
        Lessons
      </button>
      {showMore && (
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'more'}
          className={tab === 'more' ? 'on' : ''}
          onClick={() => onChange('more')}
        >
          More like this
        </button>
      )}
    </div>
  );
}

// Sticky bottom: big pale-yellow Continue pill + circular My List bookmark.
// `aboveTabBar` lifts it over the floating tab bar (detail page); the
// learning view hides the tab bar, so it sits at the safe-area bottom.
export function ContinueBar({ to, label, saved, onToggleSaved, aboveTabBar = false, className = '', state, onNavigate }) {
  return (
    <div className={`continue-bar${aboveTabBar ? ' above-tabbar' : ''} ${className}`}>
      <Link to={to} state={state} onClick={onNavigate} className="continue-pill">
        <IconPlay /> {label}
      </Link>
      <button
        type="button"
        className={`continue-bookmark${saved ? ' saved' : ''}`}
        onClick={onToggleSaved}
        aria-pressed={saved}
        aria-label={saved ? 'Remove from My List' : 'Add to My List'}
      >
        <IconBookmark filled={saved} />
      </button>
    </div>
  );
}
