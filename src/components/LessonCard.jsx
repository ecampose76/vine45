import { Link } from 'react-router-dom';
import SafeImage from './SafeImage.jsx';
import { IconCheck, IconLock } from './icons.jsx';
import { useAuth } from '../state/auth.js';
import { useProgress } from '../state/progress.jsx';
import { courseIntentState, savePurchaseIntent } from '../lib/intent.js';

// One portrait card for a single lesson, same anatomy as
// CourseCard: poster + title + one muted meta line. Locked lessons
// carry the same yellow lock at the poster's top right and no tier
// text underneath (Elias, 2026-12-28, same rule as course cards).
// Tap goes straight into that lesson, lessons are completable anytime,
// not only in series order. Premium lesson + free user detours to
// /premium, same gating as starting a premium series.
export default function LessonCard({ episode }) {
  const { isPremium } = useAuth();
  const { completed } = useProgress();
  const locked = episode.tier === 'premium' && !isPremium;
  const done = completed.has(episode.lessonId);
  return (
    <Link
      to={locked ? '/premium' : episode.path}
      // Locked lesson results carry the course intent into Premium
      // like every other locked surface (finding 11): the member
      // lands back on this lesson after paying, not on a generic
      // library prompt.
      state={locked
        ? courseIntentState({ id: episode.courseId, title: episode.courseTitle })
        : undefined}
      onClick={locked
        ? () => savePurchaseIntent({ courseId: episode.courseId, courseTitle: episode.courseTitle })
        : undefined}
      className="card episode-card"
      aria-label={`${episode.title}, ${episode.courseTitle}${locked ? ' (Premium)' : ''}`}
    >
      <div className="thumb">
        <SafeImage
          src={episode.image}
          alt={`${episode.title} lesson artwork`}
          fallbackTitle={episode.title}
          loading="lazy"
          style={episode.imagePosition ? { objectPosition: episode.imagePosition } : undefined}
        />
        {locked && (
          <span className="card-lock" aria-hidden="true">
            <IconLock />
          </span>
        )}
        {done && (
          <span className="ep-badge ep-badge-done episode-done">
            <IconCheck /> Done
          </span>
        )}
      </div>
      <div className="card-title">{episode.title}</div>
      <div className="card-meta">
        <span>{episode.minutes}m</span>
      </div>
      <div className="card-meta episode-from">{episode.courseTitle}</div>
    </Link>
  );
}
