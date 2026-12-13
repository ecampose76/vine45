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
  'basics-of-wine': ['Taste with confidence, not guesswork', 'Read any label and know what you’re buying', 'Serve wine at its best, every time'],
  'wine-traits': ['Name what you’re tasting — acid, tannin, body', 'Predict how a wine will feel before you sip', 'Talk structure like a sommelier'],
  'grape-varieties': ['Recognize the major grapes in the glass', 'Know which grape to reach for, and when', 'Order beyond your usual, on purpose'],
  'winemaking-journey': ['See why your wine tastes the way it does', 'Spot quality before you pay for it', 'Understand every choice from vine to bottle'],
  'food-wine-pairing': ['Pair by principle, not memorized rules', 'Never fear spicy, sweet, or tricky food again', 'Build a match for any menu in minutes'],
  'bordeaux-left-bank': ['Walk the Left Bank like you know it', 'Read the 1855 ranking without the headache', 'Buy Bordeaux without overpaying'],
  burgundy: ['Decode village to Grand Cru with ease', 'Understand terroir you can actually taste', 'Buy Burgundy without fear'],
  tuscany: ['Tell Chianti from Brunello at a glance', 'Know when Sangiovese is worth the splurge', 'Pair it at the table like a local'],
  napa: ['Know which Napa bottles earn their price', 'Taste the valley, district by district', 'Spot value in an expensive valley'],
  champagne: ['Know why Champagne costs what it costs', 'Read a label and pick your style', 'Serve bubbles like a sommelier'],
  'selling-wine': ['Start wine conversations guests enjoy', 'Recommend with confidence, not pressure', 'Sell the bottle, not the discount'],
  'tableside-service': ['Present and decant flawlessly, every table', 'Service that makes guests order again', 'Recover from faults without missing a beat'],
};
const FALLBACK_OUTCOMES = ['Knowledge you’ll actually use at the table', 'Short lessons that respect your time', 'A certificate when you finish'];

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
              This one’s part of <Link to="/premium" className="text-link">Premium</Link> — every course, one price. The free course is always open, no card needed.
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
          {(OUTCOMES[course.id] ?? FALLBACK_OUTCOMES).map((o) => (
            <li key={o}><span className="outcome-check"><IconCheck /></span>{o}</li>
          ))}
        </ul>
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <h2 className="section-title">
          Inside the <span className="accent-y">course</span>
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
    </main>
  );
}
