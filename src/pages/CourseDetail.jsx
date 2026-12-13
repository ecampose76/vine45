import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import { IconPlay, IconPlus, IconCheck, IconLock } from '../components/icons.jsx';
import { getCourse, getRelated, courseLessons, courseQuizCount } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';
import NotFound from './NotFound.jsx';

// Course detail = sell/overview. CoursePage (/course/:id) = learning.
// Card taps land here; Start goes to learning — or to /premium when a free
// user starts a premium course (quiet paywall, no shame copy).
const FALLBACK_OUTCOMES = ['Knowledge you’ll actually use at the table', 'Short lessons that respect your time', 'A certificate when you finish'];

const TYPE_LABEL = { read: 'READ', quiz: 'QUIZ', video: 'VIDEO' };

export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [related, setRelated] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const { completed, myList, toggleMyList } = useProgress();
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
  const startTo = locked ? '/premium' : `/course/${course.id}`;
  const startLabel =
    pct > 0 && pct < 100 ? 'Continue learning' : pct === 100 ? 'Review course' : locked ? 'Unlock with Premium' : course.tier === 'free' ? 'Start free' : 'Start learning';

  return (
    <main>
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
          <div className="actions">
            <Link to={startTo} className="btn btn-primary">
              <IconPlay /> {startLabel}
            </Link>
            <button
              type="button"
              className="btn btn-translucent"
              onClick={() => toggleMyList(course.id)}
              aria-pressed={saved}
            >
              {saved ? <IconCheck /> : <IconPlus />} My List
            </button>
          </div>
          {locked && (
            <p className="meta detail-lock-note">
              This one’s part of <Link to="/premium" className="text-link">Premium</Link> — every series, one price. The free series is always open, no card needed.
            </p>
          )}
        </div>
      </section>

      <section className="page">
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
        <h2 className="section-title">
          Inside the <span className="accent-y">series</span>
        </h2>
        {course.modules.map((mod, mi) => (
          <div key={mod.id}>
            <div className="module-label">MODULE {mi + 1} · {mod.title.toUpperCase()}</div>
            {mod.lessons.map((l) => {
              const done = completed.has(l.id);
              const row = (
                <>
                  <span className={`state ${done ? 'done' : 'todo'}`}>
                    {locked ? <span className="lesson-lock"><IconLock /></span> : done ? '✓' : '○'}
                  </span>
                  <span className="ltitle">{l.title}</span>
                  {l.capstone && <span className="chip chip-capstone">Capstone</span>}
                  <span className="chip">{TYPE_LABEL[l.type]} · {l.minutes} MIN</span>
                </>
              );
              return locked ? (
                <div key={l.id} className="lesson-row lesson-locked" aria-label={`${l.title} (Premium)`}>
                  {row}
                </div>
              ) : (
                <Link key={l.id} to={`/course/${course.id}/lesson/${l.id}`} className="lesson-row">
                  {row}
                </Link>
              );
            })}
          </div>
        ))}
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <div className="instructor-card">
          <span className="avatar">V</span>
          <div>
            <div className="step-title">Learn from people who pour for a living</div>
            <p>Working sommeliers and hospitality trainers, teaching in plain language — the way they’d explain it across the bar. (Placeholder bio.)</p>
          </div>
        </div>
        <div className="detail-cta">
          <Link to={startTo} className="btn btn-primary">
            <IconPlay /> {startLabel}
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="row-section">
          <div className="row-title">
            More like <span className="accent-v">this</span>
          </div>
          <div className="row-scroll">
            {related.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
