import { useEffect, useState } from 'react';
import ScrollRow from '../components/ScrollRow.jsx';
import { Link, useParams } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import { ContinueBar, LessonList, SeriesTabs } from '../components/LessonList.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IconCheck } from '../components/icons.jsx';
import {
  getCourse, getRelated, courseLessons, courseQuizCount,
  getCourseTierSync, getLearnNextSync, getPathMembershipSync,
} from '../data/service.js';
import LearnNextItem from '../components/LearnNextItem.jsx';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';
import { courseIntentState, savePurchaseIntent } from '../lib/intent.js';
import NotFound from './NotFound.jsx';

// Course detail = sell/overview. CoursePage (/course/:id) = learning.
// Card taps land here; Start goes to learning, or to /premium when a free
// user starts a premium course (quiet paywall, no shame copy).
// Five founder notes, one per course, picked deterministically by course id
// hash so a course always shows the same card and the set spreads evenly.
const FOUNDER_NOTES = [
  'I built Vine45 because wine training never fit the job. Too long, too academic, nothing you could use on tonight’s shift. So we made lessons short, practical, and ready for the floor.',
  '15 years in hospitality taught me this: guests do not need a lecture, they need confidence. Courses end with what to say at the table, because that is where wine gets sold.',
  'Wine has a language problem. Vine45 teaches it the way I explain it across the bar, plain words first, fancy terms only when they earn their place.',
  'Vine45 is built for people who sell wine for a living, servers, bartenders, sommeliers, reps. If it does not help you on your next shift, it does not make the cut.',
  'Most lessons take about five minutes. Learn one thing well, use it tonight, come back tomorrow for the next. Small lessons, real confidence.',
];

function founderNote(courseId) {
  let h = 7;
  for (let i = 0; i < courseId.length; i += 1) h = ((h * 19) ^ courseId.charCodeAt(i)) >>> 0;
  return FOUNDER_NOTES[h % FOUNDER_NOTES.length];
}

// Sequencing nudges (quiet, never gates, see design/DESIGN-SYSTEM.md):
// a course may carry startWith { courseId?, title, note } ("take that one
// first") and/or recommendedBefore { title, note } ("this one sets up that
// one"). Both render as calm notes above the synopsis; neither ever blocks
// starting this course. startWith links only when its courseId resolves in
// the catalog, until then (or without a courseId) it is text only.
function SequenceNotes({ course }) {
  const startWith = course.startWith;
  const recommendedBefore = course.recommendedBefore;
  const [startWithCourse, setStartWithCourse] = useState(null);

  useEffect(() => {
    let live = true;
    setStartWithCourse(null);
    if (startWith?.courseId && startWith.courseId !== course.id) {
      getCourse(startWith.courseId).then((c) => {
        if (live) setStartWithCourse(c);
      });
    }
    return () => { live = false; };
  }, [course.id, startWith?.courseId]);

  const startWithTitle = startWith?.title ?? startWithCourse?.title;
  if (!startWithTitle && !recommendedBefore?.title) return null;

  return (
    <>
      {startWithTitle && (
        <aside className="sequence-note">
          {startWithCourse ? (
            <Link to={`/course/${startWithCourse.id}/detail`} className="sequence-note-title sequence-note-link">
              Start with {startWithTitle} <span aria-hidden="true">›</span>
            </Link>
          ) : (
            <p className="sequence-note-title">Start with {startWithTitle}</p>
          )}
          {startWith.note && <p className="sequence-note-text">{startWith.note}</p>}
        </aside>
      )}
      {recommendedBefore?.title && (
        <aside className="sequence-note sequence-note-quiet">
          <p className="sequence-note-title">Recommended before {recommendedBefore.title}</p>
          {recommendedBefore.note && <p className="sequence-note-text">{recommendedBefore.note}</p>}
        </aside>
      )}
    </>
  );
}


// Path badge (merchandising plan, Decision 7): when a course sits
// in a learning path, say so under the same calm note styling as the
// sequence nudges, and link to the path. Guidance, never a gate.
function PathBadge({ courseId }) {
  const membership = getPathMembershipSync(courseId);
  if (!membership) return null;
  const { path, position, total } = membership;
  return (
    <aside className="sequence-note">
      <Link to={`/path/${path.id}`} className="sequence-note-title sequence-note-link">
        Part of {path.title} <span aria-hidden="true">›</span>
      </Link>
      <p className="sequence-note-text">
        Course {position} of {total} in this path. {path.promise}
      </p>
    </aside>
  );
}

// Learn next rail (Decision 5): the hand-authored next steps for
// this course, each with its reason, under the lesson list. Renders
// nothing for a course with no mapped steps.
function LearnNextRail({ courseId }) {
  const steps = getLearnNextSync(courseId);
  if (!steps.length) return null;
  return (
    <section className="row-section" aria-label="Learn next">
      <h2 className="row-title">Learn next</h2>
      <ScrollRow>
        {steps.map((s) => (
          <LearnNextItem key={s.course.id} course={s.course} reason={s.reason} />
        ))}
      </ScrollRow>
    </section>
  );
}

export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [related, setRelated] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const [tab, setTab] = useState('lessons'); // Lessons | More Like This
  const { completed, myList, toggleMyList, lastLesson } = useProgress();
  const { isPremium, profileLoading } = useAuth();

  useEffect(() => {
    // Reset before the fetch (finding 42): course-to-course
    // navigation used to show the previous course's hero and synopsis
    // under the new URL until the new course landed.
    setCourse(null);
    setRelated([]);
    setNotFound(false);
    setTab('lessons');
    getCourse(courseId).then((c) => {
      if (c) {
        setCourse(c);
        getRelated(c).then(setRelated);
      } else setNotFound(true);
    });
  }, [courseId]);

  if (notFound) return <NotFound />;
  if (!course) return <main className="course-header">Loading course…</main>;

  const lessons = courseLessons(course);
  const pct = coursePercent(course, completed);
  const saved = myList.has(course.id);
  // Not locked until the profile settles (finding 5): this page had
  // no loading guard at all, so a paying member's Start button read
  // "See Premium plans" on every cold load, and a tap in that window
  // saved a spurious purchase intent.
  const locked = course.tier === 'premium' && !isPremium && !profileLoading;
  // Resume where they stopped: last-opened if unfinished, else first
  // incomplete, else last-opened, else lesson 1.
  const resumeId = lastLesson[course.id];
  const resume =
    lessons.find((l) => l.id === resumeId && !completed.has(l.id)) ??
    lessons.find((l) => !completed.has(l.id)) ??
    lessons.find((l) => l.id === resumeId) ??
    lessons[0];
  const resumeNumber = lessons.findIndex((l) => l.id === resume?.id) + 1;
  const startTo = locked
    ? '/premium'
    : `/course/${course.id}/lesson/${pct === 100 ? lessons[0].id : resume.id}`;
  const startLabel = locked
    ? 'See Premium plans'
    : pct === 100
      ? 'Review the course'
      : pct === 0
        ? 'Start Lesson 1'
        : `Continue Lesson ${resumeNumber}`;

  return (
    <main className="detail-page">
      <section className="detail-hero">
        <SafeImage
          src={course.artwork}
          alt={`${course.title} course artwork`}
          fallbackTitle={course.title}
          loading="eager"
          fetchPriority="high"
        />
        <div className="shade" />
        <div className="detail-hero-content">
          <Link to="/courses" className="back-link">‹ All courses</Link>
          <h1 className="two-tone">{course.title}</h1>
          <div className="kicker">
            {getCourseTierSync(course) ?? course.level} · {lessons.length} lessons · {courseQuizCount(course)} {courseQuizCount(course) === 1 ? 'quiz' : 'quizzes'}
            <span className="kicker-tier">· <TierNote tier={course.tier} /></span>
          </div>
          {pct > 0 && (
            <div className="course-progress">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="pct">{pct}% complete</span>
            </div>
          )}
          {locked && (
            <p className="meta detail-lock-note">
              Premium opens this course, and every other course in the library. See <Link to="/premium" state={courseIntentState(course)} onClick={() => savePurchaseIntent({ courseId: course.id, courseTitle: course.title })} className="text-link">Premium</Link>.
            </p>
          )}
        </div>
      </section>

      <div className="page detail-tabs-wrap">
        <SeriesTabs tab={tab} onChange={setTab} showMore={related.length > 0} />
      </div>

      {tab === 'more' && related.length > 0 ? (
        <section className="row-section">
          <ScrollRow>
            {related.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </ScrollRow>
        </section>
      ) : (
        <>
          <section className="page" style={{ paddingTop: 0 }}>
            <SequenceNotes course={course} />
            <PathBadge courseId={course.id} />
            <p className="detail-synopsis">{course.synopsis}</p>
            {course.outcomes?.length > 0 && (
              <>
                <h2 className="section-title">What you’ll walk away with</h2>
                <ul className="outcome-list">
                  {course.outcomes.map((o) => (
                    <li key={o}><span className="outcome-check"><IconCheck /></span>{o}</li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section className="page" style={{ paddingTop: 0 }}>
            {/* The resume lesson is the list's current lesson, so its
                module opens (finding 17) instead of the module of the
                first incomplete lesson. */}
            <LessonList course={course} completed={completed} locked={locked} currentId={resume?.id ?? null} />
          </section>

          <LearnNextRail courseId={course.id} />

          <section className="page" style={{ paddingTop: 0 }}>
            <div className="instructor-card founder-card">
              <SafeImage
                className="avatar founder-photo"
                src="assets/elias-campos.jpg"
                alt="Elias Campos"
                fallbackTitle="EC"
              />
              <div>
                <div className="step-title">Elias Campos</div>
                <p className="founder-role">Founder of Vine45</p>
                <p>{founderNote(course.id)}</p>
              </div>
            </div>
          </section>
        </>
      )}

      <ContinueBar
        aboveTabBar
        to={startTo}
        label={startLabel}
        state={locked ? courseIntentState(course) : undefined}
        onNavigate={locked ? () => savePurchaseIntent({ courseId: course.id, courseTitle: course.title }) : undefined}
        saved={saved}
        onToggleSaved={() => toggleMyList(course.id)}
      />
    </main>
  );
}
