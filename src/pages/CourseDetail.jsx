import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import { ContinueBar, LessonList, SeriesTabs } from '../components/LessonList.jsx';
import { IconCheck } from '../components/icons.jsx';
import { getCourse, getRelated, courseLessons, courseQuizCount } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';
import NotFound from './NotFound.jsx';

// Course detail = sell/overview. CoursePage (/course/:id) = learning.
// Card taps land here; Start goes to learning — or to /premium when a free
// user starts a premium course (quiet paywall, no shame copy).
const FALLBACK_OUTCOMES = ['Knowledge you’ll actually use at the table', 'Short lessons that respect your time', 'A certificate when you finish'];


export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [related, setRelated] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const [tab, setTab] = useState('lessons'); // Lessons | More Like This
  const { completed, myList, toggleMyList, lastLesson } = useProgress();
  const { isPremium } = useAuth();

  useEffect(() => {
    getCourse(courseId).then((c) => {
      if (c) {
        setCourse(c);
        getRelated(c).then(setRelated);
      } else setNotFound(true);
    });
  }, [courseId]);

  if (notFound) return <NotFound />;
  if (!course) return <main className="course-header">Loading…</main>;

  const lessons = courseLessons(course);
  const pct = coursePercent(course, completed);
  const saved = myList.has(course.id);
  const locked = course.tier === 'premium' && !isPremium;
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
    ? 'Unlock with Premium'
    : pct === 100
      ? 'Review the series'
      : pct === 0
        ? 'Start Lesson 1'
        : `Continue Lesson ${resumeNumber}`;

  return (
    <main className="detail-page">
      <section className="detail-hero">
        <img src={course.artwork} alt="" />
        <div className="shade" />
        <div className="detail-hero-content">
          <Link to="/courses" className="back-link">‹ All courses</Link>
          <h1 className="two-tone">
            <span className="a">{course.titleParts[0]}</span>{' '}
            <span className="b">{course.titleParts[1]}</span>
          </h1>
          <div className="kicker">
            {course.level} · {lessons.length} lessons · {courseQuizCount(course)} quizzes · Certificate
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
              This one’s part of <Link to="/premium" className="text-link">Premium</Link> — every series, one price. The free series is always open, no card needed.
            </p>
          )}
        </div>
      </section>

      <div className="page detail-tabs-wrap">
        <SeriesTabs tab={tab} onChange={setTab} showMore={related.length > 0} />
      </div>

      {tab === 'more' && related.length > 0 ? (
        <section className="row-section">
          <div className="row-scroll">
            {related.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      ) : (
        <>
          <section className="page" style={{ paddingTop: 0 }}>
            <p className="detail-synopsis">{course.synopsis}</p>
            <h2 className="section-title">
              What you’ll <span className="accent-v">walk away with</span>
            </h2>
            <ul className="outcome-list">
              {(course.outcomes ?? FALLBACK_OUTCOMES).map((o) => (
                <li key={o}><span className="outcome-check"><IconCheck /></span>{o}</li>
              ))}
            </ul>
          </section>

          <section className="page" style={{ paddingTop: 0 }}>
            <LessonList course={course} completed={completed} locked={locked} />
          </section>

          <section className="page" style={{ paddingTop: 0 }}>
            <div className="instructor-card">
              <span className="avatar">V</span>
              <div>
                <div className="step-title">Learn from people who pour for a living</div>
                <p>Working sommeliers and hospitality trainers, teaching in plain language — the way they’d explain it across the bar. (Placeholder bio.)</p>
              </div>
            </div>
          </section>
        </>
      )}

      <ContinueBar
        aboveTabBar
        to={startTo}
        label={startLabel}
        saved={saved}
        onToggleSaved={() => toggleMyList(course.id)}
      />
    </main>
  );
}
