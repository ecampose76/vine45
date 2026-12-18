import { Link } from 'react-router-dom';
import SafeImage from './SafeImage.jsx';
import { IconCheck, IconLock } from './icons.jsx';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';

// Quiet tier indicator under the title (Prime Video style): poster stays
// clean, no bright PREMIUM/FREE pills on artwork. Premium members see no
// lock at all (Elias, 2026-12-17): the lock is a paywall cue, not a label.
export function TierNote({ tier }) {
  const { isPremium } = useAuth();
  if (tier === 'free') return <span className="tier-note tier-free">Free</span>;
  if (isPremium) return null;
  return (
    <span className="tier-note">
      <IconLock /> Premium
    </span>
  );
}

// One portrait card everywhere: poster + title + one muted meta line.
// Taps land on the course detail (sell/overview) page; Continue learning
// cards pass `to` to go straight back into the lesson. Finished courses
// carry a check badge on the poster and "Finished" in the meta line, and
// any started course shows its progress bar (Elias, 2026-12-17).
export default function CourseCard({ course, showProgress = false, to }) {
  const { completed } = useProgress();
  const { isPremium } = useAuth();
  const pct = coursePercent(course, completed);
  const finished = pct >= 100;
  const started = pct > 0;
  // aria-label replaces the card contents for screen readers, so it must
  // carry everything the meta line shows: tier, finished, progress.
  const label = [
    course.title,
    course.tier === 'free' ? 'Free' : isPremium ? null : 'Premium',
    finished ? 'Finished' : started ? `${pct}% complete` : null,
  ].filter(Boolean).join(', ');
  return (
    <Link to={to ?? `/course/${course.id}/detail`} className="card" aria-label={label}>
      <div className="thumb">
        <SafeImage
          src={course.poster ?? course.artwork}
          alt={`${course.title} course poster`}
          fallbackTitle={course.title}
          loading="lazy"
        />
        {finished && (
          <span className="card-badge-done">
            <IconCheck /> Finished
          </span>
        )}
        {(showProgress || started) && !finished && (
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        )}
      </div>
      {/* Title lives in the poster art; meta line only underneath. */}
      <div className="card-meta">
        <TierNote tier={course.tier} />
        {finished ? (
          <span className="card-finished">Finished</span>
        ) : showProgress || started ? (
          <span>{pct}% complete</span>
        ) : null}
      </div>
    </Link>
  );
}
