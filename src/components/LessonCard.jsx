import { Link } from 'react-router-dom';
import SafeImage from './SafeImage.jsx';
import { TierNote } from './CourseCard.jsx';
import { IconCheck } from './icons.jsx';
import { useAuth } from '../state/auth.js';
import { useProgress } from '../state/progress.jsx';

// One portrait card for a single lesson ("episode"), same anatomy as
// CourseCard: poster + title + one muted meta line, quiet tier note.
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
        {done && (
          <span className="ep-badge ep-badge-done episode-done">
            <IconCheck /> Done
          </span>
        )}
      </div>
      <div className="card-title">{episode.title}</div>
      <div className="card-meta">
        <TierNote tier={episode.tier} />
        <span>· {episode.minutes}m</span>
      </div>
      <div className="card-meta episode-from">{episode.courseTitle}</div>
    </Link>
  );
}
