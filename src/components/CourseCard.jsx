import { Link } from 'react-router-dom';
import SafeImage from './SafeImage.jsx';
import { IconBookmark, IconCheck, IconLock } from './icons.jsx';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';

// Quiet tier indicator for the two places that still name the tier
// in a meta line: the course header inside CoursePage and the kicker
// on CourseDetail. Cards no longer use it (Elias, 2026-12-28): the
// repeated "Premium"/"Free" word under every card was tiring, so a
// locked course is marked only by the yellow lock on its poster
// (see .card-lock) and a free course carries no mark at all.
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
// any started course shows its progress bar (Elias, 2026-12-17). A
// locked course (Premium tier, viewer not on Premium) carries one
// small yellow lock at the poster's top right and no text label;
// free courses and Premium members see no tier mark (Elias, 2026-12-28).
export default function CourseCard({ course, showProgress = false, to, listToggle = false, showTitle = false, titleOverride }) {
  const { completed, myList, toggleMyList } = useProgress();
  const { isPremium } = useAuth();
  const inList = myList.has(course.id);
  const locked = course.tier === 'premium' && !isPremium;
  const pct = coursePercent(course, completed);
  const finished = pct >= 100;
  const started = pct > 0;
  // The Free courses row prints a title line under the poster (Elias,
  // 2026-12-31); the grape-of-the-month slot passes titleOverride so
  // its card reads "Grape Of The Month" there and nowhere else.
  const displayTitle = titleOverride ?? course.title;
  // aria-label replaces the card contents for screen readers, so it must
  // carry everything the meta line shows: tier, finished, progress.
  const label = [
    titleOverride ? `${displayTitle}: ${course.title}` : course.title,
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
        {locked && (
          <span
            className={`card-lock${listToggle ? ' card-lock--offset' : ''}`}
            aria-hidden="true"
          >
            <IconLock />
          </span>
        )}
        {finished && (
          <span className="card-badge-done">
            <IconCheck /> Finished
          </span>
        )}
        {listToggle && (
          // One-tap add/remove without opening the series (finding
          // 36). Lives inside the Link, so it must never navigate:
          // preventDefault + stopPropagation, and it is a real button
          // for keyboard and screen readers.
          <button
            type="button"
            className={`card-list-toggle${inList ? ' in-list' : ''}`}
            aria-label={inList ? `Remove ${course.title} from My List` : `Save ${course.title} to My List`}
            aria-pressed={inList}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleMyList(course.id);
            }}
          >
            <IconBookmark filled={inList} />
          </button>
        )}
        {(showProgress || started) && !finished && (
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        )}
      </div>
      {/* Title lives in the poster art; meta line only underneath.
          No tier text here anymore (Elias, 2026-12-28): the lock on
          the poster carries the locked state, and the aria-label
          above still names the tier for screen readers. The one
          exception is the Free courses row, which passes showTitle
          (Elias, 2026-12-31). */}
      {showTitle && <div className="card-title">{displayTitle}</div>}
      <div className="card-meta">
        {finished ? (
          <span className="card-finished">Finished</span>
        ) : showProgress || started ? (
          <span>{pct}% complete</span>
        ) : null}
      </div>
    </Link>
  );
}
