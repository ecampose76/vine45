import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import SafeImage from '../components/SafeImage.jsx';
import {
  IconAward, IconBook, IconCheck, IconGear, IconGlass, IconHelp, IconLock,
  IconPlay, IconSparkle,
} from '../components/icons.jsx';
import { getAllCourses } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';

// "My Vine45", redesigned 2026-12-16: compact profile card with stats,
// wide resume cards, horizontal rows, compact empty states. Streaming
// density instead of one lonely card in a sea of black.
function resumeLesson(course, completed, lastLesson) {
  const lessons = course.modules.flatMap((m) => m.lessons);
  const saved = lastLesson[course.id];
  const lesson =
    lessons.find((l) => l.id === saved && !completed.has(l.id)) ??
    lessons.find((l) => !completed.has(l.id)) ??
    lessons[0];
  return { lesson, number: lessons.findIndex((l) => l.id === lesson?.id) + 1, total: lessons.length };
}

// Badge placeholders, coming soon. Locked outlines only, no earning
// logic yet. Names are illustrative until the real set is designed.
const COMING_BADGES = [
  { name: 'First Pour', hint: 'Finish your first lesson', Icon: IconGlass },
  { name: 'Region Explorer', hint: 'Tour a wine region', Icon: IconBook },
  { name: 'Service Pro', hint: 'Master tableside service', Icon: IconSparkle },
  { name: 'Series Finisher', hint: 'Complete a full series', Icon: IconAward },
];

function ProgressRing({ pct }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <span className="stat-ring" role="img" aria-label={`${pct}% of all lessons complete`}>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={r} className="ring-track" />
        <circle
          cx="32" cy="32" r={r} className="ring-fill"
          strokeDasharray={c} strokeDashoffset={c - (c * pct) / 100}
        />
      </svg>
      <span className="ring-pct">{pct}%</span>
    </span>
  );
}

export default function MyVine45() {
  const [courses, setCourses] = useState([]);
  const { completed, myList, lastLesson } = useProgress();
  const { user, isPremium, signOut, session, loading: authLoading } = useAuth();

  useEffect(() => {
    getAllCourses().then(setCourses);
  }, []);

  const inProgress = courses.filter((c) => {
    const pct = coursePercent(c, completed);
    return pct > 0 && pct < 100;
  });
  const finished = courses.filter((c) => coursePercent(c, completed) === 100);
  const saved = courses.filter((c) => myList.has(c.id));
  const notStarted = courses.filter(
    (c) => coursePercent(c, completed) === 0 && !myList.has(c.id),
  );
  const totalLessons = courses.reduce(
    (n, c) => n + c.modules.flatMap((m) => m.lessons).length, 0,
  );
  const overallPct = totalLessons ? Math.round((completed.size / totalLessons) * 100) : 0;

  if (authLoading) return <main className="my-page"><p className="meta">Loading…</p></main>;

  return (
    <main className="my-page">
      <h1 className="sr-only">My Vine45</h1>
      <section className="page my-head">
        <div className="profile-card">
          <div className="profile-main">
            <span className="avatar">{user.initial}</span>
            <div className="profile-id">
              <div className="name">{user.name}</div>
              <span className={`plan-badge${isPremium ? ' is-premium' : ''}`}>
                {isPremium ? 'V45 Premium' : 'Free plan'}
              </span>
            </div>
            <ProgressRing pct={overallPct} />
          </div>
          <div className="stat-row">
            <div className="stat">
              <span className="stat-num">{completed.size}</span>
              <span className="stat-label">Lessons done</span>
            </div>
            <div className="stat">
              <span className="stat-num">{finished.length}</span>
              <span className="stat-label">Series finished</span>
            </div>
            <div className="stat">
              <span className="stat-num">{inProgress.length}</span>
              <span className="stat-label">In progress</span>
            </div>
          </div>
        </div>
      </section>

      {inProgress.length > 0 && (
        <section className="row-section">
          <h2 className="row-title">
            Continue <span className="accent-v">learning</span>
          </h2>
          <div className="resume-list">
            {inProgress.map((c) => {
              const pct = coursePercent(c, completed);
              const { lesson, number, total } = resumeLesson(c, completed, lastLesson);
              return (
                <Link key={c.id} to={`/course/${c.id}/lesson/${lesson.id}`} className="resume-card">
                  {/* Title text rides on top, so alt stays empty and
                      the fallback is gradient only. */}
                  <SafeImage src={c.artwork} alt="" loading="lazy" />
                  <span className="resume-shade" />
                  <span className="resume-body">
                    <span className="resume-course">{c.title}</span>
                    <span className="resume-lesson">
                      Lesson {number} of {total}: {lesson.title}
                    </span>
                    <span className="resume-foot">
                      <span className="resume-btn"><IconPlay /> Resume</span>
                      <span className="resume-pct">{pct}% complete</span>
                    </span>
                    <span className="progress-track" aria-hidden="true">
                      <span className="progress-fill" style={{ width: `${pct}%` }} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="row-section">
        <h2 className="row-title">
          My <span className="accent-y">List</span>
        </h2>
        {saved.length > 0 ? (
          <div className="row-scroll">
            {saved.map((c) => (
              <CourseCard key={c.id} course={c} showProgress />
            ))}
          </div>
        ) : (
          <div className="page my-empty-wrap">
            <div className="empty-card">
              <p>Save a course and it will wait for you here.</p>
              <Link to="/courses" className="btn btn-translucent empty-btn">Browse courses</Link>
            </div>
          </div>
        )}
      </section>

      {finished.length > 0 && (
        <section className="row-section">
          <h2 className="row-title">
            Finished <span className="accent-y">series</span>
            <span className="finished-check"><IconCheck /></span>
          </h2>
          <div className="row-scroll">
            {finished.map((c) => (
              <CourseCard key={c.id} course={c} showProgress />
            ))}
          </div>
        </section>
      )}

      <section className="row-section" aria-label="Badges, coming soon">
        <h2 className="row-title">
          Badges <span className="coming-soon-pill">Coming soon</span>
        </h2>
        <div className="badge-row">
          {COMING_BADGES.map(({ name, hint, Icon }) => (
            <div key={name} className="badge-card">
              <span className="badge-medal">
                <Icon />
                <span className="badge-lock"><IconLock /></span>
              </span>
              <span className="badge-name">{name}</span>
              <span className="badge-hint">{hint}</span>
            </div>
          ))}
        </div>
        <p className="badge-note">
          Badges will mark the milestones as you learn. Your progress already counts.
        </p>
      </section>

      {notStarted.length > 0 && (
        <section className="row-section">
          <h2 className="row-title">
            Start something <span className="accent-v">new</span>
          </h2>
          <div className="row-scroll">
            {notStarted.slice(0, 8).map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      )}

      <section className="row-section">
        <div className="page my-menu-wrap">
          <div className="menu-list menu-compact">
            {!isPremium && (
              <Link to="/premium" className="menu-row">
                <span className="menu-icon"><IconSparkle /></span>
                <span className="menu-label">V45 Premium</span>
                <span className="menu-chev">›</span>
              </Link>
            )}
            <Link to="/settings" className="menu-row">
              <span className="menu-icon"><IconGear /></span>
              <span className="menu-label">Settings</span>
              <span className="menu-chev">›</span>
            </Link>
            <Link to="/help" className="menu-row">
              <span className="menu-icon"><IconHelp /></span>
              <span className="menu-label">Help &amp; FAQ</span>
              <span className="menu-chev">›</span>
            </Link>
            {session ? (
              <button type="button" className="menu-row" onClick={async () => { await signOut?.(); window.location.hash = '#/welcome'; }}>
                <span className="menu-icon"><IconGear /></span>
                <span className="menu-label">Sign out</span>
                <span className="menu-chev">›</span>
              </button>
            ) : (
              <Link to="/signin" className="menu-row">
                <span className="menu-icon"><IconGear /></span>
                <span className="menu-label">Sign in</span>
                <span className="menu-chev">›</span>
              </Link>
            )}
            <Link to="/welcome" className="menu-row">
              <span className="menu-icon"><IconSparkle /></span>
              <span className="menu-label">Why Vine45</span>
              <span className="menu-chev">›</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
