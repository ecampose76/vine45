import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCourse, courseLessons, courseQuizCount } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';

const TYPE_LABEL = { read: 'READ', quiz: 'QUIZ', video: 'VIDEO' };

function QuizBlock({ lesson, onPass }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const questions = lesson.quiz ?? [];
  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  const allAnswered = questions.every((_, i) => answers[i] !== undefined);

  // Reset when switching lessons.
  useEffect(() => {
    setAnswers({});
    setChecked(false);
  }, [lesson.id]);

  const check = () => {
    setChecked(true);
    if (score === questions.length) onPass();
  };

  return (
    <div className="quiz">
      {questions.map((q, qi) => (
        <div className="quiz-q" key={qi}>
          <div className="q-text">
            {qi + 1}. {q.q}
          </div>
          <div className="quiz-options">
            {q.options.map((opt, oi) => {
              let cls = 'quiz-option';
              if (checked && oi === q.answer) cls += ' correct';
              else if (checked && answers[qi] === oi) cls += ' wrong';
              else if (answers[qi] === oi) cls += ' selected';
              return (
                <button
                  key={oi}
                  className={cls}
                  onClick={() => !checked && setAnswers((a) => ({ ...a, [qi]: oi }))}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {checked && <div className="quiz-why">{q.why}</div>}
        </div>
      ))}
      {!checked ? (
        <div>
          <button className="btn btn-primary" disabled={!allAnswered} onClick={check}>
            Check answers
          </button>
        </div>
      ) : (
        <div className="quiz-score">
          You scored <span className="accent">{score} / {questions.length}</span>
          {score === questions.length ? ' — nailed it. Lesson complete.' : ' — close. One more look and you’ve got it.'}
          {score < questions.length && (
            <button
              className="btn btn-ghost"
              style={{ marginLeft: 12 }}
              onClick={() => {
                setAnswers({});
                setChecked(false);
              }}
            >
              Try again
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function CoursePage() {
  const { courseId, lessonId } = useParams();
  const [course, setCourse] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const { completed, toggle, markComplete } = useProgress();

  useEffect(() => {
    getCourse(courseId).then((c) => {
      if (c) setCourse(c);
      else setNotFound(true);
    });
  }, [courseId]);

  const lessons = useMemo(() => (course ? courseLessons(course) : []), [course]);
  const current =
    lessons.find((l) => l.id === lessonId) ??
    lessons.find((l) => !completed.has(l.id)) ??
    lessons[0];
  const currentIndex = lessons.findIndex((l) => l.id === current?.id);
  const next = lessons[currentIndex + 1];

  if (notFound) {
    return (
      <main className="course-header">
        <h1 className="course-title">That course isn’t in the cellar</h1>
        <p className="synopsis">
          <Link to="/" style={{ color: 'var(--periwinkle)' }}>← Back home</Link>
        </p>
      </main>
    );
  }
  if (!course || !current) return <main className="course-header">Loading…</main>;

  const pct = coursePercent(course, completed);
  const isDone = completed.has(current.id);
  const moduleOfCurrent = course.modules.find((m) => m.lessons.some((l) => l.id === current.id));
  const lessonNumber = currentIndex + 1;

  return (
    <main>
      <div className="course-header">
        <Link to="/courses" className="back-link">‹ All courses</Link>
        <div className="breadcrumb">
          {course.row} / {course.title}
        </div>
        <h1 className="course-title">
          <span className="a">{course.titleParts[0]}</span>{' '}
          <span className="b">{course.titleParts[1]}</span>
        </h1>
        <div className="meta">
          {course.level} · {course.modules.length} modules · {lessons.length} lessons ·{' '}
          {courseQuizCount(course)} quizzes · Certificate
          {course.tier === 'free' ? ' · Free course' : ' · Premium'}
        </div>
        <div className="course-progress">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="pct">{pct}% complete</span>
        </div>
      </div>

      <div className="course-body">
        <aside className="curriculum">
          <div className="curriculum-heading">
            Inside the <span className="accent-v">course</span>
          </div>
          {course.modules.map((mod, mi) => (
            <div key={mod.id}>
              <div className="module-label">
                MODULE {mi + 1} · {mod.title.toUpperCase()}
              </div>
              {mod.lessons.map((l) => {
                const done = completed.has(l.id);
                const isCurrent = l.id === current.id;
                return (
                  <Link
                    key={l.id}
                    to={`/course/${course.id}/lesson/${l.id}`}
                    className={`lesson-row${isCurrent ? ' current' : ''}`}
                  >
                    <span className={`state ${done ? 'done' : isCurrent ? 'now' : 'todo'}`}>
                      {done ? '✓' : isCurrent ? '●' : '○'}
                    </span>
                    <span className="ltitle">{l.title}</span>
                    <span className={`chip${isCurrent ? ' current' : ''}`}>{TYPE_LABEL[l.type]}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </aside>

        <section className="lesson-pane">
          <div className="lesson-kicker">
            LESSON {lessonNumber} · {TYPE_LABEL[current.type]} · {current.minutes} MIN
            {moduleOfCurrent ? ` · ${moduleOfCurrent.title.toUpperCase()}` : ''}
          </div>
          <h2 className="lesson-title">{current.title}</h2>

          {current.type === 'quiz' ? (
            <QuizBlock lesson={current} onPass={() => markComplete(current.id)} />
          ) : (
            <>
              <div className="lesson-body">
                {current.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {current.video && (
                <div className="video-block">
                  <img src={current.video.artwork} alt="" />
                  <div className="veil">
                    <span className="play-label">
                      ▶ Watch: {current.video.title} ({current.video.duration})
                    </span>
                  </div>
                </div>
              )}
              {current.takeaways && (
                <div className="takeaways">
                  <div className="label">KEY TAKEAWAYS</div>
                  <div className="text">{current.takeaways}</div>
                </div>
              )}
            </>
          )}

          <div className="lesson-actions">
            <button
              className={isDone ? 'btn btn-ghost' : 'btn btn-violet'}
              onClick={() => toggle(current.id)}
            >
              {isDone ? 'Completed ✓ — undo' : 'Mark complete ✓'}
            </button>
            {next && (
              <Link to={`/course/${course.id}/lesson/${next.id}`} className="btn btn-ghost">
                Next lesson →
              </Link>
            )}
            {!next && pct === 100 && (
              <Link to={`/certificate/${course.id}`} className="btn btn-primary">
                Claim your certificate
              </Link>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
