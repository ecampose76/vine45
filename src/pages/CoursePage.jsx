import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import { ContinueBar, LessonList, SeriesTabs } from '../components/LessonList.jsx';
import { LessonVisual } from '../components/LessonVisuals.jsx';
import {
  IconArrowLeft,
  IconArrowRight,
  IconAward,
  IconCheck,
  IconGlass,
  IconList,
  IconPause,
  IconPlay,
  IconTarget,
} from '../components/icons.jsx';
import { getCourse, getRelated, courseLessons } from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';
import { resolveAudioUrl } from '../lib/supabase.js';
import { hasKaraoke, loadKaraoke } from '../data/karaoke.js';

// The LMS core: inside a series. Netflix discovery stops at the door,
// here it's an online class. Reading-first lessons in a deliberate order,
// one "Sell it" capstone at the end, progress you can see.
// Mobile: Lesson / All lessons toggle, fixed thumb action bar replaces the
// tab bar. Desktop: sticky curriculum sidebar, actions under the lesson.

// No video in the MVP: legacy 'video' lessons are read lessons with audio.
const TYPE_LABEL = { read: 'READ', quiz: 'QUIZ', video: 'READ' };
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
// and come back, progress stays honest either way.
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
              ? 'Nailed it. That’s the series, in your pocket, on to the capstone.'
              : 'Close. One more look and you’ve got it, the misses above are the lesson.'}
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
              {picked === question.answer ? 'Exactly right.' : 'Not quite, here’s the thing.'}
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

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

const SPEEDS = [1, 1.25, 1.5];

// Calm "Listen" bar under the lesson title, only when the lesson has
// narration. One accent (the play disc); everything else stays quiet.
// Keyed by lesson id by the caller, so changing lessons stops playback.
function AudioBar({ lesson, onPlayback, seekRef, showFollowToggle, followAlong, onToggleFollow }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [src, setSrc] = useState(lesson.audio);
  useEffect(() => { let on = true; resolveAudioUrl(lesson).then((u) => { if (on && u) setSrc(u); }); return () => { on = false; }; }, [lesson]);

  useEffect(() => {
    const el = audioRef.current;
    return () => el?.pause();
  }, []);

  // Karaoke: tapping a sentence seeks (and plays) from there.
  useEffect(() => {
    if (!seekRef) return undefined;
    seekRef.current = (secs) => {
      const el = audioRef.current;
      if (!el) return;
      el.currentTime = secs;
      setTime(secs);
      onPlayback?.({ playing: true, time: secs });
      el.play().catch(() => {});
    };
    return () => { seekRef.current = null; };
  }, [seekRef, onPlayback]);

  const report = (patch) => onPlayback?.(patch);

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  const scrub = (e) => {
    const el = audioRef.current;
    if (!el || !duration) return;
    el.currentTime = Number(e.target.value);
    setTime(el.currentTime);
    report({ time: el.currentTime });
  };

  const cycleSpeed = () => {
    const next = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(next);
    if (audioRef.current) audioRef.current.playbackRate = SPEEDS[next];
  };

  return (
    <div className="audio-bar">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={(e) => { setPlaying(true); report({ playing: true, time: e.currentTarget.currentTime }); }}
        onPause={(e) => { setPlaying(false); report({ playing: false, time: e.currentTarget.currentTime }); }}
        onEnded={() => { setPlaying(false); report({ playing: false }); }}
        onTimeUpdate={(e) => { setTime(e.currentTarget.currentTime); report({ time: e.currentTarget.currentTime }); }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <button
        type="button"
        className="audio-play"
        onClick={toggle}
        aria-label={playing ? 'Pause narration' : 'Listen to this lesson'}
      >
        {playing ? <IconPause /> : <IconPlay />}
      </button>
      <div className="audio-main">
        <div className="audio-label-row">
          <span className="audio-label">Listen</span>
          <span className="audio-time">
            {formatTime(time)} / {formatTime(duration)}
          </span>
        </div>
        <input
          type="range"
          className="audio-scrub"
          min="0"
          max={duration || 0}
          step="0.1"
          value={Math.min(time, duration || 0)}
          onChange={scrub}
          aria-label="Narration progress"
        />
      </div>
      <button
        type="button"
        className="audio-speed"
        onClick={cycleSpeed}
        aria-label={`Playback speed ${SPEEDS[speedIdx]}x. Tap to change.`}
      >
        {SPEEDS[speedIdx]}x
      </button>
      {showFollowToggle && (
        <button
          type="button"
          className={`audio-follow${followAlong ? ' is-on' : ''}`}
          onClick={onToggleFollow}
          aria-pressed={followAlong}
          aria-label="Follow along with the narration"
          title="Follow along"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 6h16" />
            <path d="M4 12h10" />
            <path d="M4 18h13" />
          </svg>
          <span>Follow</span>
        </button>
      )}
    </div>
  );
}

// Courses narrated before 2026-12-15 read the callout after all sections;
// their page matches the audio. New courses: callout after section 1 in both.
const CALLOUT_AT_END_COURSES = new Set(['cabernet-sauvignon', 'napa-valley', 'the-grapevine', 'from-vine-to-bottle']);
// ---- Karaoke follow-along -------------------------------------------
// Sentence timings (when a lesson has them) light the sentence being
// read and dim the rest, Spotify-lyrics style, inside the unchanged
// book layout. No timings: plain text, exactly as before.
function normSentence(s) {
  // British spellings in older narration scripts/timings match the
  // American spellings now on the page, so Follow along still lines up.
  const british = {
    flavour: 'flavor', flavours: 'flavors', ageing: 'aging',
    judgement: 'judgment', judgements: 'judgments', practise: 'practice',
    practised: 'practiced', honour: 'honor', honours: 'honors',
    honoured: 'honored', honouring: 'honoring', theatre: 'theater',
    apologise: 'apologize', apologised: 'apologized', apologising: 'apologizing',
    favourite: 'favorite', favourites: 'favorites', recognise: 'recognize',
    recognised: 'recognized', colour: 'color', colours: 'colors',
    centre: 'center', centres: 'centers', litre: 'liter', litres: 'liters',
    mould: 'mold', mouldy: 'moldy', defence: 'defense',
    millilitre: 'milliliter', millilitres: 'milliliters',
    metre: 'meter', metres: 'meters', organise: 'organize',
    organised: 'organized', organising: 'organizing', grey: 'gray',
    behaviour: 'behavior', tyre: 'tire', tyres: 'tires',
    summarise: 'summarize', sulphur: 'sulfur', programme: 'program',
    labour: 'labor', acknowledgement: 'acknowledgment',
  };
  return s
    .toLowerCase()
    .replace(/\b[a-z]+\b/g, (w) => british[w] ?? w)
    .replace(/[^a-z0-9']+/g, ' ')
    .trim();
}

function splitSentences(text) {
  return text
    .split(/(?<=[.?!])\s+(?=[A-Z“"'])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

// Renders one block of text as tappable sentences when karaoke data
// covers it; otherwise renders the text untouched.
function KaraokeText({ text, karaoke }) {
  if (!karaoke?.byText || !text) return text ?? null;
  const sentences = splitSentences(text);
  const covered = sentences.some((s) => karaoke.byText.has(normSentence(s)));
  if (!covered) return text;
  return sentences.map((sentence, i) => {
    const idx = karaoke.byText.get(normSentence(sentence));
    if (idx === undefined) return <span key={i}>{sentence} </span>;
    const timing = karaoke.sentences[idx];
    const cls =
      'karaoke-sentence' +
      (karaoke.playing ? ' karaoke-dim' : '') +
      (idx === karaoke.active ? ' karaoke-active' : '');
    return (
      <span
        key={i}
        ref={(el) => karaoke.registerRef(idx, el)}
        className={cls}
        role="button"
        tabIndex={-1}
        title="Play from here"
        onClick={() => karaoke.seek(timing.start + 0.01)}
      >
        {sentence}{' '}
      </span>
    );
  });
}

function LessonBody({ lesson, courseId, karaoke }) {
  const calloutAtEnd = CALLOUT_AT_END_COURSES.has(courseId);
  const sections = lesson.sections?.length
    ? lesson.sections
    : [{ heading: null, paragraphs: lesson.body ?? [] }];
  return (
    <>
      {/* No video in the MVP, a legacy lesson.video field renders nothing;
          the lesson is a read with the Listen bar above. */}
      {sections.map((section, si) => (
        <div key={si}>
          {section.heading && (
            <h3 className="lesson-heading">
              <KaraokeText text={section.heading} karaoke={karaoke} />
            </h3>
          )}
          <div className="lesson-body">
            {section.paragraphs.map((p, i) => (
              <p key={i}><KaraokeText text={p} karaoke={karaoke} /></p>
            ))}
          </div>
          <LessonVisual visual={section.visual} />
          {si === 0 && !calloutAtEnd && lesson.callout && (
            <blockquote className="lesson-callout">
              <span className="lesson-callout-label"><KaraokeText text={lesson.callout.label} karaoke={karaoke} /></span>
              <KaraokeText text={lesson.callout.text} karaoke={karaoke} />
            </blockquote>
          )}
        </div>
      ))}

      {calloutAtEnd && lesson.callout && (
        <blockquote className="lesson-callout">
          <span className="lesson-callout-label"><KaraokeText text={lesson.callout.label} karaoke={karaoke} /></span>
          <KaraokeText text={lesson.callout.text} karaoke={karaoke} />
        </blockquote>
      )}

      {lesson.tasteThis && (
        <div className="taste-this">
          <span className="taste-this-icon">
            <IconGlass />
          </span>
          <div>
            <div className="taste-this-label"><KaraokeText text="Taste this" karaoke={karaoke} /></div>
            <p className="taste-this-text"><KaraokeText text={lesson.tasteThis} karaoke={karaoke} /></p>
          </div>
        </div>
      )}

      {lesson.takeaways?.length > 0 && (
        <div className="takeaways">
          <div className="label"><KaraokeText text="Key takeaways" karaoke={karaoke} /></div>
          <ul className="takeaways-list">
            {lesson.takeaways.map((t) => (
              <li key={t}>
                <span className="outcome-check">
                  <IconCheck />
                </span>
                <span><KaraokeText text={t} karaoke={karaoke} /></span>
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
  const [listTab, setListTab] = useState('lessons'); // Lessons | More Like This
  const { completed, toggle, markComplete, myList, toggleMyList, lastLesson, setLastLesson } =
    useProgress();
  const { isPremium } = useAuth();
  const completionRef = useRef(null);

  // Karaoke follow-along state for the current lesson.
  const [karaokeSentences, setKaraokeSentences] = useState(null);
  const [karaokeActive, setKaraokeActive] = useState(-1);
  const [karaokePlaying, setKaraokePlaying] = useState(false);
  // Follow along is optional. Default on; the choice is remembered.
  const [followAlong, setFollowAlong] = useState(() => {
    try { return window.localStorage.getItem('vine45-follow-along') !== 'off'; }
    catch { return true; }
  });
  const toggleFollowAlong = () => {
    setFollowAlong((prev) => {
      const next = !prev;
      try { window.localStorage.setItem('vine45-follow-along', next ? 'on' : 'off'); } catch { /* private mode */ }
      return next;
    });
  };
  const seekRef = useRef(null);
  const sentenceRefs = useRef(new Map());
  const autoScrollUntilRef = useRef(0); // manual scroll pauses follow
  const karaokeSentencesRef = useRef(null);
  karaokeSentencesRef.current = karaokeSentences;

  const onPlayback = useMemo(
    () =>
      ({ playing, time }) => {
        if (playing !== undefined) setKaraokePlaying(playing);
        const sentences = karaokeSentencesRef.current;
        if (!sentences || time === undefined) return;
        let idx = -1;
        for (let i = 0; i < sentences.length; i += 1) {
          if (time >= sentences[i].start && time < sentences[i].end) { idx = i; break; }
          if (time >= sentences[i].start) idx = i;
        }
        setKaraokeActive((prev) => (prev === idx ? prev : idx));
      },
    [],
  );

  // Gentle follow: keep the active sentence in the middle band of the
  // viewport while playing. Manual scrolling suspends it for 8 seconds;
  // pausing stops it entirely; reduced motion scrolls instantly.
  useEffect(() => {
    if (!followAlong || !karaokePlaying || karaokeActive < 0) return;
    if (Date.now() < autoScrollUntilRef.current) return;
    const el = sentenceRefs.current.get(karaokeActive);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top > vh * 0.25 && rect.bottom < vh * 0.72) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }, [karaokeActive, karaokePlaying, followAlong]);

  useEffect(() => {
    if (!karaokePlaying) return undefined;
    const suspend = () => { autoScrollUntilRef.current = Date.now() + 8000; };
    window.addEventListener('wheel', suspend, { passive: true });
    window.addEventListener('touchmove', suspend, { passive: true });
    return () => {
      window.removeEventListener('wheel', suspend);
      window.removeEventListener('touchmove', suspend);
    };
  }, [karaokePlaying]);

  const karaoke = useMemo(() => {
    // Off means a normal book page: no dimming, no tap to seek.
    if (!followAlong || !karaokeSentences) return null;
    const byText = new Map();
    karaokeSentences.forEach((s, i) => {
      const key = normSentence(s.text);
      if (!byText.has(key)) byText.set(key, i);
    });
    return {
      sentences: karaokeSentences,
      byText,
      active: karaokeActive,
      playing: karaokePlaying,
      registerRef: (idx, el) => {
        if (el) sentenceRefs.current.set(idx, el);
        else sentenceRefs.current.delete(idx);
      },
      seek: (secs) => {
        autoScrollUntilRef.current = 0;
        seekRef.current?.(secs);
      },
    };
  }, [karaokeSentences, karaokeActive, karaokePlaying, followAlong]);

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

  const currentAudio = current?.audio;
  useEffect(() => {
    setKaraokeSentences(null);
    setKaraokeActive(-1);
    setKaraokePlaying(false);
    sentenceRefs.current.clear();
    if (!hasKaraoke(currentAudio)) return undefined;
    let on = true;
    loadKaraoke(currentAudio)
      .then((data) => {
        if (on && data?.sentences?.length) setKaraokeSentences(data.sentences);
      })
      .catch(() => {});
    return () => { on = false; };
  }, [currentAudio]);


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

  return (
    <main className="lms">
      <div className="reading-progress" aria-hidden="true">
        <div className="reading-progress-fill" style={{ width: `${readFrac * 100}%` }} />
      </div>

      <div className="course-header lms-header">
        <div className="lms-header-top">
          <Link
            to={`/course/${course.id}/detail`}
            className="back-link lms-back"
            aria-label="Back to series overview"
          >
            ‹
          </Link>
          <h1 className="lms-series-title">{course.title}</h1>
          <span className="lms-header-count">
            {doneCount} of {lessons.length}
          </span>
        </div>
        <div className="meta lms-meta">
          {course.row} · {course.level} · ~{totalMinutes} min ·{' '}
          <TierNote tier={course.tier} />
        </div>
        <div className="course-progress lms-progress">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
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
          <SeriesTabs tab={listTab} onChange={setListTab} showMore={related.length > 0} />
          {listTab === 'more' && related.length > 0 ? (
            <div className="ep-more">
              {related.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          ) : (
            <>
              <LessonList
                course={course}
                completed={completed}
                locked={locked}
                currentId={current.id}
              />
              {locked && (
                <p className="meta curriculum-lock-note">
                  This series is part of <Link to="/premium" className="text-link">Premium</Link>,
                  every series, one price.
                </p>
              )}
            </>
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
          <h2 className="lesson-title"><KaraokeText text={current.title} karaoke={karaoke} /></h2>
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

          {locked ? (
            <div className="premium-teaser">
              <div>
                <div className="step-title">This lesson is part of Premium</div>
                <p>
                  Browse every series free. Premium opens all {lessons.length} lessons in{' '}
                  {course.title}, with narration, quizzes, and progress that follows you.
                </p>
              </div>
              <Link to="/premium" className="btn btn-primary">
                See Premium
              </Link>
            </div>
          ) : (
            <>
              {!isQuiz && current.audio && (
                <AudioBar
                  key={current.id}
                  lesson={current}
                  onPlayback={onPlayback}
                  seekRef={seekRef}
                  showFollowToggle={hasKaraoke(current.audio)}
                  followAlong={followAlong}
                  onToggleFollow={toggleFollowAlong}
                />
              )}

              {isQuiz ? (
            <>
              <p className="lesson-intro">
                Quick check, no grades. Wrong answers teach; that’s the point.
              </p>
              <QuizBlock
                lesson={current}
                onPass={() => markComplete(current.id)}
                nextTo={next ? lessonPath(next) : undefined}
                nextLabel={next?.capstone ? 'The capstone' : 'Next lesson'}
              />
            </>
          ) : (
            <LessonBody lesson={current} courseId={course.id} karaoke={karaoke} />
              )}
            </>
          )}

          {!locked && seriesComplete && (
            <div className="series-complete" ref={completionRef}>
              <span className="series-complete-icon">
                <IconAward />
              </span>
              <h3 className="series-complete-title">Series complete</h3>
              <p className="series-complete-copy">
                {capstone
                  ? `You finished with “${capstone.title}”, and that is the part that pays. The knowledge is yours.`
                  : 'The knowledge is yours.'}
              </p>
              <Link to="/my" className="btn btn-primary">
                <IconCheck /> Back to My Vine45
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

            {locked ? (
              <Link to="/premium" className="btn btn-ghost ab-btn ab-complete">
                Premium
              </Link>
            ) : isQuiz ? (
              <span className="ab-center-label">Series check</span>
            ) : (
              <button
                type="button"
                className={`btn btn-ghost ab-btn ab-complete${isDone ? ' done' : ''}`}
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
              <Link to="/my" className="btn btn-primary ab-btn">
                <IconCheck /> <span>Done</span>
              </Link>
            ) : (
              <span className="btn btn-ghost ab-btn ab-disabled" aria-disabled="true">
                <span>Next</span> <IconArrowRight />
              </span>
            )}
          </div>
        </section>
      </div>

      {view === 'lessons' && (
        <ContinueBar
          className="continue-bar-lessons"
          to={locked ? '/premium' : lessonPath(seriesComplete ? lessons[0] : current)}
          label={
            locked
              ? 'Unlock with Premium'
              : seriesComplete
                ? 'Review the series'
                : doneCount === 0
                  ? 'Start Lesson 1'
                  : `Continue Lesson ${lessonNumber}`
          }
          saved={myList.has(course.id)}
          onToggleSaved={() => toggleMyList(course.id)}
        />
      )}

      {seriesComplete && related.length > 0 && (
        <section className="row-section">
          <div className="row-title">More like this</div>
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
