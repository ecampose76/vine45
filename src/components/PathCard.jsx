import { Link } from 'react-router-dom';
import SafeImage from './SafeImage.jsx';
import { coursePercent, useProgress } from '../state/progress.jsx';

// Percent of a path's live courses the learner has finished, weighted
// by lessons so a long course counts for more than a short one.
export function pathPercent(path, completed) {
  let total = 0;
  let done = 0;
  for (const course of path.courses) {
    const lessons = course.modules.flatMap((m) => m.lessons);
    total += lessons.length;
    done += lessons.filter((l) => completed.has(l.id)).length;
  }
  return total ? Math.round((done / total) * 100) : 0;
}

// Learning path card: wider than a course card, carried by the first
// course's landscape series art. Title and promise underneath, plus
// the learner's own progress when they have started the path. No
// counts on the card, per the standing no-totals rule.
export default function PathCard({ path }) {
  const { completed } = useProgress();
  const pct = pathPercent(path, completed);
  const lead = path.courses[0];
  return (
    <Link to={`/path/${path.id}`} className="path-card" aria-label={`${path.title}. ${path.promise}`}>
      <div className="path-card-art">
        <SafeImage
          src={lead.artwork}
          alt=""
          fallbackTitle={path.title}
          loading="lazy"
        />
      </div>
      <div className="path-card-body">
        <p className="path-card-title">{path.title}</p>
        <p className="path-card-promise">{path.promise}</p>
        {pct > 0 && (
          <>
            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <p className="path-card-progress">
              {pct >= 100 ? 'Finished' : `${pct}% complete`}
            </p>
          </>
        )}
      </div>
    </Link>
  );
}
