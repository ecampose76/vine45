import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SafeImage from '../components/SafeImage.jsx';
import { IconCheck } from '../components/icons.jsx';
import { pathPercent } from '../components/PathCard.jsx';
import { courseLessons, getCourseTierSync, getPathSync } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import NotFound from './NotFound.jsx';

// Learning path detail: the path's courses in order, each with its
// position, the learner's standing in it, and a clear marker on the
// first unfinished course. A path guides, it never gates: every row
// links straight to the course, finished or not, in any order.
export default function PathPage() {
  const { pathId } = useParams();
  const [path] = useState(() => getPathSync(pathId));
  const { completed } = useProgress();

  if (!path) return <NotFound />;

  const pct = pathPercent(path, completed);
  const nextUpId = path.courses.find((c) => coursePercent(c, completed) < 100)?.id;

  return (
    <main>
      <div className="page path-page">
        <Link to="/courses" className="back-link">‹ All courses</Link>
        <h1 className="page-title">{path.title}</h1>
        <p className="path-promise">{path.promise}</p>
        {pct > 0 && (
          <div className="course-progress path-progress">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="pct">{pct >= 100 ? 'Path finished' : `${pct}% of this path complete`}</span>
          </div>
        )}

        <ol className="path-steps">
          {path.courses.map((course, i) => {
            const cpct = coursePercent(course, completed);
            const finished = cpct >= 100;
            const isNext = course.id === nextUpId;
            const tier = getCourseTierSync(course);
            const lessons = courseLessons(course).length;
            return (
              <li key={course.id}>
                <Link
                  to={`/course/${course.id}/detail`}
                  className={`path-step${isNext ? ' is-next' : ''}`}
                  aria-label={`${course.title}${isNext ? ', up next' : ''}${finished ? ', finished' : ''}`}
                >
                  <span className="path-step-num" aria-hidden="true">{i + 1}</span>
                  <span className="path-step-thumb">
                    <SafeImage
                      src={course.poster ?? course.artwork}
                      alt=""
                      fallbackTitle={course.title}
                      loading="lazy"
                    />
                  </span>
                  <span className="path-step-body">
                    <span className="path-step-title">{course.title}</span>
                    <span className="path-step-meta">
                      {[tier, `${lessons} ${lessons === 1 ? 'lesson' : 'lessons'}`].filter(Boolean).join(' · ')}
                    </span>
                    {finished ? (
                      <span className="path-step-status is-done">
                        <IconCheck /> Finished
                      </span>
                    ) : isNext ? (
                      <span className="path-step-status is-next">Up next</span>
                    ) : cpct > 0 ? (
                      <span className="path-step-status">{cpct}% complete</span>
                    ) : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
