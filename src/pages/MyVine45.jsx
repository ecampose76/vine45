import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import { IconAward, IconGear, IconHelp, IconSparkle } from '../components/icons.jsx';
import { getAllCourses } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';

// "My Vine45" — profile, continue learning, and My List.
export default function MyVine45() {
  const [courses, setCourses] = useState([]);
  const { completed, myList } = useProgress();
  const { user, isPremium, signOut, session } = useAuth();

  useEffect(() => {
    getAllCourses().then(setCourses);
  }, []);

  const inProgress = courses.filter((c) => {
    const pct = coursePercent(c, completed);
    return pct > 0 && pct < 100;
  });
  const finished = courses.filter((c) => coursePercent(c, completed) === 100);
  const saved = courses.filter((c) => myList.has(c.id));

  return (
    <main>
      <div className="page" style={{ paddingBottom: 0 }}>
        <div className="profile-head">
          <span className="avatar">{user.initial}</span>
          <div>
            <div className="name">{user.name}</div>
            <div className="sub">
              {isPremium ? 'V45 Premium' : 'Free plan'} · {completed.size} lessons complete
              {finished.length > 0 ? ` · ${finished.length} course${finished.length > 1 ? 's' : ''} finished` : ''}
            </div>
          </div>
        </div>
      </div>

      {inProgress.length > 0 && (
        <section className="row-section">
          <div className="row-title">
            Continue <span className="accent-v">learning</span>
          </div>
          <div className="row-scroll">
            {inProgress.map((c) => (
              <CourseCard key={c.id} course={c} showProgress to={`/course/${c.id}`} />
            ))}
          </div>
        </section>
      )}

      <section className="row-section">
        <div className="row-title">
          My <span className="accent-y">List</span>
        </div>
        {saved.length > 0 ? (
          <div className="page" style={{ paddingTop: 0 }}>
            <div className="poster-grid">
              {saved.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        ) : (
          <div className="page" style={{ paddingTop: 0 }}>
            <p className="empty-note">
              Your next obsession goes here. Save a course with “+ My List” and it’ll wait for you.
            </p>
          </div>
        )}
      </section>

      {finished.length > 0 && (
        <section className="row-section">
          <div className="row-title">
            Your <span className="accent-y">certificates</span>
          </div>
          <div className="page" style={{ paddingTop: 0 }}>
            <div className="menu-list">
              {finished.map((c) => (
                <Link key={c.id} to={`/certificate/${c.id}`} className="menu-row">
                  <span className="menu-icon"><IconAward /></span>
                  <span className="menu-label">{c.title}</span>
                  <span className="menu-chev">›</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="row-section">
        <div className="page" style={{ paddingTop: 8 }}>
          <div className="menu-list">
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
