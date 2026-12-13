import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import {
  IconArrowLeft,
  IconArrowRight,
  IconAward,
  IconCheck,
  IconGlass,
  IconList,
  IconLock,
  IconPlay,
  IconTarget,
} from '../components/icons.jsx';
import { getCourse, getRelated, courseLessons } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';

// The LMS core: inside a series. Netflix discovery stops at the door —
// here it's an online class. Reading-first lessons in a deliberate order,
// one "Sell it" capstone at the end, progress you can see.
// Mobile: Lesson / All lessons toggle, fixed thumb action bar replaces the
// tab bar. Desktop: sticky curriculum sidebar, actions under the lesson.

const TYPE_LABEL = { read: 'READ', quiz: 'QUIZ', video: 'VIDEO' };
const LETTERS = ['A', 'B', 'C', 'D'];

// Thin reading-progress bar under the top bar, filling as you scroll.
function useReadingProgress(deps) {
  const [frac, setFrac] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setFrac(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return frac;
}

// One question at a time: instant feedback, wrong answers teach.
// Perfect score completes the lesson; anything less can retry or move on
// and come back — progress stays honest either way.
function QuizBlock({ lesson, onPass, nextTo, nextLabel }) {
  const questions = lesson.quiz ?? [];
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setFinished(false);
  }, [lesson.id]);

  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  const question = questions[index];
  const picked = answers[index];
  const revealed = picked !== undefined;
  const perfect = score === questions.length;

  const pick = (oi) => {
    if (revealed) return;
    setAnswers((a) => ({ ...a, [index]: oi }));
  };

  const advance = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setFinished(true);
      if (perfect) onPass();
    }
  };

  const retry = () => {
    setIndex(0);
    setAnswers({});
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="quiz">
        <div className="quiz-result">
          <div className="quiz-result-score">
            {score}
            <span className="quiz-result-total"> / {questions.length}</span>
          </div>
          <p className="quiz-result-copy">
            {perfect
              ? 'Nailed it. That’s the series, in your pocket — on to the capstone.'
              : 'Close. One more look and you’ve got it — the misses above are the lesson.'}
          </p>
          <div className="quiz-result-actions">
            {!perfect && (
              <button type="button" className="btn btn-primary" onClick={retry}>
                Try again
              </button>
            )}
            {nextTo && (
              <Link to={nextTo} className={perfect ? 'btn btn-primary' : 'btn btn-ghost'}>
                {nextLabel} <IconArrowRight />
              </Link>
            )}
            {perfect && (
              <button type="button" className="btn btn-ghost" onClick={retry}>
                Run it back
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz">
      <div className="quiz-progress" aria-label={`Question ${index + 1} of ${questions.length}`}>
        <div className="quiz-progress-track">
          <div
            className="quiz-progress-fill"
            style={{ width: `${((index + (revealed ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
        <span className="quiz-progress-label">
          Question {index + 1} of {questions.length}
        </span>
      </div>

      <div className="quiz-q" key={index}>
        <div className="q-text">{question.q}</div>
        <div className="quiz-options">
          {question.options.map((opt, oi) => {
            let cls = 'quiz-option';
            if (revealed && oi === question.answer) cls += ' correct';
            else if (revealed && picked === oi) cls += ' wrong';
            return (
              <button
                key={oi}
                type="button"
                className={cls}
                onClick={() => pick(oi)}
                aria-pressed={picked === oi}
              >
                <span className="quiz-letter">{LETTERS[oi]}</span>
                <span className="quiz-option-text">{opt}</span>
                {revealed && oi === question.answer && (
                  <span className="quiz-option-mark">
                    <IconCheck />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className={`quiz-feedback${picked === question.answer ? ' good' : ''}`}>
            <div className="quiz-feedback-head">
              {picked === question.answer ? 'Exactly right.' : 'Not quite — here’s the thing.'}
            </div>
            <p className="quiz-why">{question.why}</p>
            <button type="button" className="btn btn-primary quiz-continue" onClick={advance}>
              {index + 1 < questions.length ? 'Next question' : 'See my score'} <IconArrowRight />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function LessonBody({ lesson }) {
  const sections = lesson.sections?.length
    ? lesson.sections
    : [{ heading: null, paragraphs: lesson.body ?? [] }];
  return (
    <>
      {lesson.video && (
        <div className="video-block">
          <img src={lesson.video.artwork} alt="" />
          <div className="veil">
            <span className="play-disc">
              <IconPlay />
            </span>
            <span className="play-label">
              Watch: {lesson.video.title} · {lesson.video.duration}
            </span>
          </div>
        </div>
      )}

      {sections.map((section, si) => (
        <div key={si}>
          {section.heading && <h3 className="lesson-heading">{section.heading}</h3>}
          <div className="lesson-body">
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {si === 0 && lesson.callout && (
            <blockquote className="lesson-callout">
              <span className="lesson-callout-label">{lesson.callout.label}</span>
              {lesson.callout.text}
            </blockquote>
          )}
        </div>
      ))}

      {lesson.tasteThis && (
        <div className="taste-this">
          <span className="taste-this-icon">
            <IconGlass />
          </span>
          <div>
            <div className="taste-this-label">Taste this</div>
            <p className="taste-this-text">{lesson.tasteThis}</p>
          </div>
        </div>
      )}

      {lesson.takeaways?.length > 0 && (
        <div className="takeaways">
          <div className="label">Key takeaways</div>
          <ul className="takeaways-list">
            {lesson.takeaways.map((t) => (
              <li key={t}>
                <span className="outcome-check">
                  <IconCheck />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default function CoursePage() {
  const { courseId, lessonId } = useParams();
  const [course, setCourse] = useState(null);
  const [related, setRelated] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const [view, setView] = useState('lesson'); // mobile toggle: lesson | lessons
  const { completed, toggle, markComplete, lastLesson, setLastLesson } = useProgress();
  const { isPremium } = useAuth();
  const completionRef = useRef(null);

  useEffect(() => {
    setCourse(null);
    setNotFound(false);
    getCourse(courseId).then((c) => {
      if (c) {
        setCourse(c);
        getRelated(c).then(setRelated);
      } else setNotFound(true);
    });
  }, [courseId]);

  // Navigating to a lesson always shows the lesson.
  useEffect(() => {
    setView('lesson');
  }, [lessonId]);

  const lessons = useMemo(() => (course ? courseLessons(course) : []), [course]);

  // Resume order: explicit lesson → where you stopped (if unfinished) →
  // first incomplete → where you stopped → first lesson.
  const resumeId = course ? lastLesson[course.id] : undefined;
  const current =
    lessons.find((l) => l.id === lessonId) ??
    lessons.find((l) => l.id === resumeId && !completed.has(l.id)) ??
    lessons.find((l) => !completed.has(l.id)) ??
    lessons.find((l) => l.id === resumeId) ??
    lessons[0];
  const currentIndex = lessons.findIndex((l) => l.id === current?.id);
  const prev = lessons[currentIndex - 1];
  const next = lessons[currentIndex + 1];

  useEffect(() => {
    if (course && current) setLastLesson(course.id, current.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course?.id, current?.id]);

  const readFrac = useReadingProgress([current?.id, view]);

  if (notFound) {
    return (
      <main className="course-header">
        <h1 className="course-title">That series isn’t in the cellar</h1>
        <p className="synopsis">
          <Link to="/" style={{ color: 'var(--periwinkle)' }}>← Back home</Link>
        </p>
      </main>
    );
  }
  if (!course || !current) return <main className="course-header">Loading…</main>;

  const pct = coursePercent(course, completed);
  const doneCount = lessons.filter((l) => completed.has(l.id)).length;
  const totalMinutes = lessons.reduce((sum, l) => sum + l.minutes, 0);
  const isDone = completed.has(current.id);
  const isQuiz = current.type === 'quiz';
  const locked = course.tier === 'premium' && !isPremium;
  const seriesComplete = pct === 100;
  const capstone = lessons.find((l) => l.capstone);
  const moduleOfCurrent = course.modules.find((m) => m.lessons.some((l) => l.id === current.id));
  const lessonNumber = currentIndex + 1;
  const lessonPath = (l) => `/course/${course.id}/lesson/${l.id}`;

  const onMarkComplete = () => {
    const finishing = !isDone && !next;
    toggle(current.id);
    if (finishing) {
      // Let the completion moment render, then bring it into view.
      setTimeout(
        () => completionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
        80,
      );
    }
  };

  let runningNumber = 0;

  return (
    <main className="lms">
      <div className="reading-progress" aria-hidden="true">
        <div className="reading-progress-fill" style={{ width: `${readFrac * 100}%` }} />
      </div>

      <div className="course-header lms-header">
        <Link to={`/course/${course.id}/detail`} className="back-link">
          ‹ Series overview
        </Link>
        <div className="lms-kicker">{course.row}</div>
        <h1 className="course-title">
          <span className="a">{course.titleParts[0]}</span>{' '}
          <span className="b">{course.titleParts[1]}</span>
        </h1>
        <div className="meta lms-meta">
          {course.level} · {lessons.length} lessons · ~{totalMinutes} min ·{' '}
          <TierNote tier={course.tier} />
        </div>
        <div className="course-progress">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="pct">
            {doneCount} of {lessons.length} lessons
          </span>
        </div>

        <div className="lms-toggle" role="tablist" aria-label="Lesson or all lessons">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'lesson'}
            className={view === 'lesson' ? 'on' : ''}
            onClick={() => setView('lesson')}
          >
            Lesson {lessonNumber}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'lessons'}
            className={view === 'lessons' ? 'on' : ''}
            onClick={() => {
              setView('lessons');
              window.scrollTo(0, 0);
            }}
          >
            <IconList /> All lessons
          </button>
        </div>
      </div>

      <div className="course-body" data-view={view}>
        <aside className="curriculum" aria-label="Series curriculum">
          <div className="curriculum-heading">
            Inside the <span className="accent-v">series</span>
          </div>
          {course.modules.map((mod, mi) => (
            <div key={mod.id}>
              <div className="module-label">
                Module {mi + 1} · {mod.title}
              </div>
              {mod.lessons.map((l) => {
                runningNumber += 1;
                const n = runningNumber;
                const done = completed.has(l.id);
                const isCurrent = l.id === current.id;
                const rowLocked = locked && !isCurrent;
                const inner = (
                  <>
                    <span
                      className={`lesson-disc${done ? ' done' : ''}${isCurrent ? ' now' : ''}${
                        rowLocked ? ' locked' : ''
                      }${l.capstone && !done ? ' capstone' : ''}`}
                    >
                      {done ? <IconCheck /> : rowLocked ? <IconLock /> : n}
                    </span>
                    <span className="lesson-row-main">
                      <span className="ltitle">{l.title}</span>
                      <span className="lesson-row-meta">
                        {TYPE_LABEL[l.type]} · {l.minutes} min
                        {l.capstone ? ' · Sell it' : ''}
                      </span>
                    </span>
                    {l.capstone && <span className="chip chip-capstone">Capstone</span>}
                  </>
                );
                const cls = `lesson-row${isCurrent ? ' current' : ''}${l.capstone ? ' capstone-row' : ''}${
                  rowLocked ? ' lesson-locked' : ''
                }`;
                return rowLocked ? (
                  <Link
                    key={l.id}
                    to="/premium"
                    className={cls}
                    aria-label={`${l.title} (Premium)`}
                  >
                    {inner}
                  </Link>
                ) : (
                  <Link
                    key={l.id}
                    to={lessonPath(l)}
                    className={cls}
                    aria-current={isCurrent ? 'true' : undefined}
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
          ))}
          {locked && (
            <p className="meta curriculum-lock-note">
              This series is part of <Link to="/premium" className="text-link">Premium</Link> —
              every series, one price. The free series is always open.
            </p>
          )}
        </aside>

        <section className="lesson-pane">
          <div className="lesson-kicker">
            {course.title} · Lesson {lessonNumber} of {lessons.length}
          </div>
          {current.capstone && (
            <div className="capstone-badge">
              <IconTarget /> Capstone · Sell it
            </div>
          )}
          <h2 className="lesson-title">{current.title}</h2>
          <div className="lesson-meta-row">
            <span className="chip chip-type">{TYPE_LABEL[current.type]}</span>
            <span>{current.minutes} min</span>
            {moduleOfCurrent && <span>· {moduleOfCurrent.title}</span>}
            {isDone && (
              <span className="lesson-done-note">
                <IconCheck /> Completed
              </span>
            )}
          </div>

          {isQuiz ? (
            <>
              <p className="lesson-intro">
                Quick check — three questions, no grades. Wrong answers teach; that’s the point.
              </p>
              <QuizBlock
                lesson={current}
                onPass={() => markComplete(current.id)}
                nextTo={next ? lessonPath(next) : undefined}
                nextLabel={next?.capstone ? 'The capstone' : 'Next lesson'}
              />
            </>
          ) : (
            <LessonBody lesson={current} />
          )}

          {seriesComplete && (
            <div className="series-complete" ref={completionRef}>
              <span className="series-complete-icon">
                <IconAward />
              </span>
              <h3 className="series-complete-title">
                Series <span className="accent-y">complete</span>
              </h3>
              <p className="series-complete-copy">
                {capstone
                  ? `You finished with “${capstone.title}” — that’s the part that pays. The knowledge is yours; here’s the proof.`
                  : 'The knowledge is yours; here’s the proof.'}
              </p>
              <Link to={`/certificate/${course.id}`} className="btn btn-primary">
                <IconAward /> Claim your certificate
              </Link>
            </div>
          )}

          <div className="lesson-actionbar" aria-label="Lesson navigation">
            {prev ? (
              <Link to={lessonPath(prev)} className="btn btn-ghost ab-btn">
                <IconArrowLeft /> <span>Prev</span>
              </Link>
            ) : (
              <span className="btn btn-ghost ab-btn ab-disabled" aria-disabled="true">
                <IconArrowLeft /> <span>Prev</span>
              </span>
            )}

            {isQuiz ? (
              <span className="ab-center-label">Series check</span>
            ) : (
              <button
                type="button"
                className={`btn ab-btn ab-complete${isDone ? ' done' : ' btn-violet'}`}
                onClick={onMarkComplete}
                aria-pressed={isDone}
              >
                <IconCheck /> <span>{isDone ? 'Completed' : 'Mark complete'}</span>
              </button>
            )}

            {next ? (
              <Link to={lessonPath(next)} className="btn btn-primary ab-btn">
                <span>{next.capstone ? 'Capstone' : 'Next'}</span> <IconArrowRight />
              </Link>
            ) : seriesComplete ? (
              <Link to={`/certificate/${course.id}`} className="btn btn-primary ab-btn">
                <IconAward /> <span>Certificate</span>
              </Link>
            ) : (
              <span className="btn btn-ghost ab-btn ab-disabled" aria-disabled="true">
                <IconAward /> <span>Certificate</span>
              </span>
            )}
          </div>
        </section>
      </div>

      {seriesComplete && related.length > 0 && (
        <section className="row-section">
          <div className="row-title">
            More like <span className="accent-v">this</span>
          </div>
          <div className="row-scroll">
            {related.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
