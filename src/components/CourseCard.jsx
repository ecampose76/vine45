import { Link } from 'react-router-dom';
import { IconLock } from './icons.jsx';
import { coursePercent, useProgress } from '../state/progress.jsx';

// Quiet tier indicator under the title (Prime Video style): poster stays
// clean, no bright PREMIUM/FREE pills on artwork.
export function TierNote({ tier }) {
  return tier === 'free' ? (
    <span className="tier-note tier-free">Free</span>
  ) : (
    <span className="tier-note">
      <IconLock /> Premium
    </span>
  );
}

// One portrait card everywhere: poster + title + one muted meta line.
export default function CourseCard({ course, showProgress = false }) {
  const { completed } = useProgress();
  const pct = coursePercent(course, completed);
  return (
    <Link to={`/course/${course.id}`} className="card">
      <div className="thumb">
        <img src={course.artwork} alt="" loading="lazy" />
        {showProgress && (
          <div className="progress-track" aria-label={`${pct}% complete`}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        )}
      </div>
      <div className="card-title">{course.title}</div>
      <div className="card-meta">
        <TierNote tier={course.tier} />
        {showProgress ? <span>· {pct}% complete</span> : null}
      </div>
    </Link>
  );
}
