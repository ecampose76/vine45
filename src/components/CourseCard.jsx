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
// Taps land on the course detail (sell/overview) page; Continue learning
// cards pass `to` to go straight back into the lesson.
export default function CourseCard({ course, showProgress = false, to }) {
  const { completed } = useProgress();
  const pct = coursePercent(course, completed);
  return (
    <Link to={to ?? `/course/${course.id}/detail`} className="card">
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
