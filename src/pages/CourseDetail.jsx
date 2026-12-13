import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TierNote } from '../components/CourseCard.jsx';
import { IconPlay, IconPlus, IconCheck, IconLock } from '../components/icons.jsx';
import { getCourse, courseLessons, courseQuizCount } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';
import NotFound from './NotFound.jsx';

// Course detail = sell/overview. CoursePage (/course/:id) = learning.
// Card taps land here; Start goes to learning — or to /premium when a free
// user starts a premium course (quiet paywall, no shame copy).
const OUTCOMES = {
  'basics-of-wine': ['Taste wine with a simple framework', 'Read any label with confidence', 'Serve and store wine properly'],
  'wine-traits': ['Name the five traits in any glass', 'Predict how a wine will feel', 'Talk about structure like a pro'],
  'grape-varieties': ['Recognize the major grapes blind', 'Know where each grape shines', 'Order beyond your usual'],
  'winemaking-journey': ['Follow grape to bottle', 'See how choices shape flavor', 'Spot quality signals'],
  'food-wine-pairing': ['Pair by principle, not memorized rules', 'Handle tricky foods with ease', 'Build a pairing for any menu'],
  'bordeaux-left-bank': ['Read the 1855 classification', 'Know the great Left Bank communes', 'Understand Cabernet blends'],
  burgundy: ['Decode village to Grand Cru', 'Understand terroir, practically', 'Buy Burgundy without fear'],
  tuscany: ['Tell Chianti from Brunello', 'Know the Super Tuscan story', 'Pair Sangiovese at the table'],
  napa: ['Know Napa’s key districts', 'Understand ripe Cabernet style', 'Spot value in an expensive valley'],
  champagne: ['Explain the traditional method', 'Read dosage and ageing clues', 'Serve bubbles like a sommelier'],
  'selling-wine': ['Start better wine conversations', 'Recommend with confidence', 'Handle price without flinching'],
  'tableside-service': ['Present and decant flawlessly', 'Choose glassware that sells', 'Recover from faults gracefully'],
};
const FALLBACK_OUTCOMES = ['Build real, usable wine knowledge', 'Learn in short focused lessons', 'Earn a certificate on completion'];

const TYPE_LABEL = { read: 'READ', quiz: 'QUIZ', video: 'VIDEO' };

export default function CourseDetail() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const { completed, myList, toggleMyList } = useProgress();
  const { isPremium } = useAuth();

  useEffect(() => {
    getCourse(courseId).then((c) => {
      if (c) setCourse(c);
      else setNotFound(true);
    });
  }, [courseId]);

  if (notFound) return <NotFound />;
  if (!course) return <main className="course-header">Loading…</main>;

  const lessons = courseLessons(course);
  const pct = coursePercent(course, completed);
  const saved = myList.has(course.id);
  const locked = course.tier === 'premium' && !isPremium;
  const startTo = locked ? '/premium' : `/course/${course.id}`;
  const startLabel = pct > 0 && pct < 100 ? 'Continue learning' : pct === 100 ? 'Review course' : 'Start learning';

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
              Included with <Link to="/premium" className="text-link">V45 Premium</Link>. The free course is always open.
            </p>
          )}
        </div>
      </section>

      <section className="page">
        <p className="detail-synopsis">{course.synopsis}</p>
        <h2 className="section-title">
          What you’ll <span className="accent-v">learn</span>
        </h2>
        <ul className="outcome-list">
          {(OUTCOMES[course.id] ?? FALLBACK_OUTCOMES).map((o) => (
            <li key={o}><span className="outcome-check"><IconCheck /></span>{o}</li>
          ))}
        </ul>
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <h2 className="section-title">
          Course <span className="accent-y">curriculum</span>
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
            <div className="step-title">Taught by Vine45</div>
            <p>Placeholder instructor bio. Courses are built by working sommeliers and hospitality trainers, in plain language.</p>
          </div>
        </div>
        <div className="detail-cta">
          <Link to={startTo} className="btn btn-primary">
            <IconPlay /> {startLabel}
          </Link>
        </div>
      </section>
    </main>
  );
}
