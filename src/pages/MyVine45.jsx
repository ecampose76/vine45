import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import { getAllCourses } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';

// "My Vine45" — profile, continue learning, and My List.
export default function MyVine45() {
  const [courses, setCourses] = useState([]);
  const { completed, myList } = useProgress();
  const { user, isPremium } = useAuth();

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
              <CourseCard key={c.id} course={c} showProgress wide />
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
              Nothing saved yet. Tap “+ My List” on a course to keep it here.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
