import { Link } from 'react-router-dom';
import { courseLessons } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';

export function TierBadge({ tier }) {
  return tier === 'free' ? (
    <span className="badge badge-free">FREE</span>
  ) : (
    <span className="badge badge-premium">PREMIUM</span>
  );
}

export default function CourseCard({ course, showProgress = false, wide = false }) {
  const { completed } = useProgress();
  const pct = coursePercent(course, completed);
  const lessons = courseLessons(course).length;
  return (
    <Link to={`/course/${course.id}`} className={`card${wide ? ' wide' : ''}`}>
      <div className="thumb">
        <img src={course.artwork} alt="" loading="lazy" />
        <TierBadge tier={course.tier} />
      </div>
      {showProgress && (
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      )}
      <div className="card-title">{course.title}</div>
      <div className="card-meta">
        {course.level} · {lessons} lessons
        {showProgress ? ` · ${pct}% complete` : ''}
      </div>
    </Link>
  );
}
