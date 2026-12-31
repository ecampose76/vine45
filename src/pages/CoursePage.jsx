import { useEffect, useMemo, useRef, useState } from 'react';
import ScrollRow from '../components/ScrollRow.jsx';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CourseCard, { TierNote } from '../components/CourseCard.jsx';
import TabBar from '../components/TabBar.jsx';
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
import {
  getCourse,
  getRelated,
  courseLessons,
  getLessonContent,
  gradeQuizQuestion,
} from '../data/service.js';
import { coursePercent, useProgress } from '../state/progress.jsx';
import { useAuth } from '../state/auth.js';
import { resolveAudioUrl, invalidateAudioUrl } from '../lib/supabase.js';
import { courseIntentState, savePurchaseIntent } from '../lib/intent.js';
import NotFound from './NotFound.jsx';

// The LMS core: inside a series. Netflix discovery stops at the door,
// here it's an online class. Reading-first lessons in a deliberate order,
// one "Sell it" capstone at the end, progress you can see.
// Mobile: Lesson / All lessons toggle, fixed thumb action bar replaces the
// tab bar. Desktop: sticky curriculum sidebar, actions under the lesson.

// No video in the MVP: legacy 'video' lessons are read lessons with audio.
const TYPE_LABEL = { read: 'Read', quiz: 'Series check', video: 'Read' };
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
// Perfect score completes the lesson, and the Series check is a gate
// (policy default, 2026-12-22 full audit finding 14): until it is
// passed there is no Next, here or in the action bar, same as the
// "quiz needs a pass" rule everywhere else. Ordinary lessons are
// unaffected.
function QuizBlock({ lesson, onPass, onAttempt, nextTo, nextLabel, previousScore = null }) {
  const questions = lesson.quiz ?? [];
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState(false);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setFinished(false);
    setGrading(false);
    setGradeError(false);
  }, [lesson.id]);

  const score = questions.filter((q, i) => answers[i]?.correct).length;
  const question = questions[index];
  const answer = answers[index];
  const picked = answer?.choice;
  const revealed = answer !== undefined;
  const perfect = score === questions.length;

  // Answers live only in the database; each pick is graded server-side
  // and returns correctness plus the explanation, never the answer index.
  const pick = async (oi) => {
    if (revealed || grading) return;
    setGrading(true);
    setGradeError(false);
    try {
      const result = await gradeQuizQuestion(question.id, oi);
      if (!result) throw new Error('grading unavailable');
      setAnswers((a) => ({
        ...a,
        [index]: { choice: oi, correct: result.correct, why: result.explanation },
      }));
    } catch {
      setGradeError(true);
    } finally {
      setGrading(false);
    }
  };

  const advance = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setFinished(true);
      // Every finished attempt is persisted (pass or not); a perfect
      // score also completes the lesson with the score attached.
      onAttempt?.(score, questions.length);
      if (perfect) onPass(score);
    }
  };

  const retry = () => {
    setIndex(0);
    setAnswers({});
    setFinished(false);
  };

  // An empty questions array used to crash the whole page into the
  // error boundary (finding 32). It renders as a calm empty state.
  if (!questions.length) {
    return (
      <div className="quiz">
        <p className="quiz-result-copy">
          This check has no questions yet. Check back soon.
        </p>
      </div>
    );
  }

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
              ? 'All correct. This check is complete.'
              : 'Not complete yet. Review the questions you missed, then try again.'}
          </p>
          <div className="quiz-result-actions">
            {!perfect && (
              <button type="button" className="btn btn-primary" onClick={retry}>
                Try again
              </button>
            )}
            {/* No walking past an unpassed check (finding 14): Next
                exists here only once the quiz is passed. */}
            {perfect && nextTo && (
              <Link to={nextTo} className="btn btn-primary">
                {nextLabel} <IconArrowRight />
              </Link>
            )}
            {perfect && (
              <button type="button" className="btn btn-ghost" onClick={retry}>
                Take it again
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz">
      {previousScore != null && (
        <p className="quiz-result-copy">
          You scored {previousScore} of {questions.length} on this check. It counts as
          complete; take it again anytime.
        </p>
      )}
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
            if (revealed && picked === oi) cls += answer.correct ? ' correct' : ' wrong';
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
                {revealed && picked === oi && answer.correct && (
                  <span className="quiz-option-mark">
                    <IconCheck />
                  </span>
                )}
                {revealed && picked === oi && (
                  <span className="sr-only">{answer.correct ? '(correct)' : '(incorrect)'}</span>
                )}
              </button>
            );
          })}
        </div>
        {gradeError && (
          <p className="quiz-why" role="alert">
            That answer could not be checked. Check your connection and tap again.
          </p>
        )}
        {revealed && (
          <div className={`quiz-feedback${answer.correct ? ' good' : ''}`}>
            <div className="quiz-feedback-head">
              {answer.correct ? 'Exactly right.' : 'Not quite, here’s the thing.'}
            </div>
            <p className="quiz-why">{answer.why}</p>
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

// Calm "Listen" bar under the lesson title. The <audio> element lives
// in this component, keyed by lesson at the call site: changing lesson
// or leaving the page stops narration. Screen-on autoplay only
// (Elias, 2026-12-19, reverting the lock-screen fix): when narration
// ends with the screen on, the parent shows the 4-second Up-next
// countdown; locking/hiding cancels it and nothing advances in the
// background. Narration ending still marks the lesson complete.
function AudioBar({ lesson, onPlayback, seekRef, showFollowToggle, followAlong, onToggleFollow, autoPlay = false, onAutoPlayConsumed, upNext = null, onUserInteract, onEnded, initialPosition = 0, onSavePosition }) {
  const audioRef = useRef(null);
  const [src, setSrc] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  // Playback speed is a listener preference, not per-lesson state: it
  // persists like the Follow along choice (finding 38).
  const [speedIdx, setSpeedIdx] = useState(() => {
    try {
      const saved = Number(window.localStorage.getItem('vine45-playback-speed'));
      const idx = SPEEDS.indexOf(saved);
      return idx >= 0 ? idx : 0;
    } catch { return 0; }
  });
  const onPlaybackRef = useRef(onPlayback);
  onPlaybackRef.current = onPlayback;
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;
  const onSavePositionRef = useRef(onSavePosition);
  onSavePositionRef.current = onSavePosition;
  const lastSavedPosRef = useRef(0);
  const retriedRef = useRef(false);
  const resumeAtRef = useRef(0);
  const pendingSeekRef = useRef(null);
  const wantPlayRef = useRef(autoPlay);

  const load = (force = false) => {
    setStatus('loading');
    resolveAudioUrl(lesson, { force })
      .then((url) => setSrc(url))
      .catch(() => setStatus('error'));
  };

  // Mint the signed URL for this lesson. autoPlay is set only when the
  // Up-next countdown advanced into this lesson with the screen on.
  useEffect(() => {
    retriedRef.current = false;
    wantPlayRef.current = autoPlay;
    // Resume narration where the listener stopped (finding 24): the
    // saved position rides the same restore path as the error retry.
    resumeAtRef.current = initialPosition > 5 ? initialPosition : 0;
    lastSavedPosRef.current = resumeAtRef.current;
    if (autoPlay) onAutoPlayConsumed?.();
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  useEffect(() => {
    if (!seekRef) return undefined;
    seekRef.current = (secs) => {
      onUserInteract?.();
      const audio = audioRef.current;
      wantPlayRef.current = true;
      if (audio && src && status === 'ready') {
        audio.currentTime = secs;
        audio.play().catch(() => {});
      } else {
        pendingSeekRef.current = secs;
        if (status === 'error') load(true);
      }
    };
    return () => { seekRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seekRef, onUserInteract, src, status, lesson.id]);

  const toggle = () => {
    onUserInteract?.();
    const audio = audioRef.current;
    if (status === 'error' || !src) {
      wantPlayRef.current = true;
      load(true);
      return;
    }
    if (!audio) return;
    if (audio.paused) {
      wantPlayRef.current = true;
      audio.play().catch(() => {});
    } else {
      wantPlayRef.current = false;
      audio.pause();
    }
  };
  const scrub = (e) => {
    onUserInteract?.();
    const audio = audioRef.current;
    if (!audio || duration <= 0) return;
    audio.currentTime = Number(e.target.value);
    wantPlayRef.current = true;
    audio.play().catch(() => {});
  };
  const cycleSpeed = () => {
    onUserInteract?.();
    const idx = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(idx);
    try { window.localStorage.setItem('vine45-playback-speed', String(SPEEDS[idx])); } catch { /* private mode */ }
    if (audioRef.current) audioRef.current.playbackRate = SPEEDS[idx];
  };

  // Save the narration position every few seconds of playback and on
  // pause (finding 24); ending clears it so a finished lesson starts
  // at the top next visit.
  const savePosition = (secs, force = false) => {
    if (!onSavePositionRef.current) return;
    if (!force && Math.abs(secs - lastSavedPosRef.current) < 5) return;
    lastSavedPosRef.current = secs;
    onSavePositionRef.current(secs);
  };

  return (
    <div className="audio-bar">
      <audio
        ref={audioRef}
        src={src ?? undefined}
        preload="auto"
        onPlay={() => {
          // A successful start re-arms the one automatic URL refresh
          // (finding 39): the latch was one-shot per lesson, so a
          // second expiry in the same lesson got no second chance.
          retriedRef.current = false;
          setPlaying(true);
          onPlaybackRef.current?.({ playing: true, time: audioRef.current?.currentTime ?? 0 });
        }}
        onPause={() => {
          setPlaying(false);
          savePosition(audioRef.current?.currentTime ?? 0, true);
          onPlaybackRef.current?.({ playing: false, time: audioRef.current?.currentTime ?? 0 });
        }}
        onTimeUpdate={() => {
          const t = audioRef.current?.currentTime ?? 0;
          setTime(t);
          savePosition(t);
          onPlaybackRef.current?.({ playing: !(audioRef.current?.paused ?? true), time: t });
        }}
        onLoadedMetadata={() => {
          const audio = audioRef.current;
          if (!audio) return;
          setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
          audio.playbackRate = SPEEDS[speedIdx];
        }}
        onCanPlay={() => {
          const audio = audioRef.current;
          if (!audio) return;
          setStatus('ready');
          // A saved position in the last seconds counts as finished:
          // start at the top instead of replaying the sign-off.
          if (resumeAtRef.current > 0 && Number.isFinite(audio.duration) && audio.duration > 0 && resumeAtRef.current > audio.duration - 10) {
            resumeAtRef.current = 0;
          }
          if (resumeAtRef.current > 0) { audio.currentTime = resumeAtRef.current; resumeAtRef.current = 0; }
          if (pendingSeekRef.current != null) { audio.currentTime = pendingSeekRef.current; pendingSeekRef.current = null; }
          if (wantPlayRef.current && audio.paused && !document.hidden) audio.play().catch(() => {});
        }}
        onEnded={() => {
          wantPlayRef.current = false;
          setPlaying(false);
          savePosition(0, true);
          onPlaybackRef.current?.({ playing: false, time: audioRef.current?.duration ?? 0 });
          onEndedRef.current?.();
        }}
        onError={() => {
          if (!src) return;
          if (retriedRef.current) { setStatus('error'); return; }
          // Expired/revoked signed URL: mint fresh once, restore position.
          retriedRef.current = true;
          resumeAtRef.current = audioRef.current?.currentTime || 0;
          invalidateAudioUrl(lesson);
          setSrc(null);
          load(true);
        }}
      />
      <button
        type="button"
        className="audio-play"
        onClick={toggle}
        aria-label={status === 'error' ? 'Retry loading narration' : playing ? 'Pause narration' : 'Listen to this lesson'}
      >
        {playing ? <IconPause /> : <IconPlay />}
      </button>
      <div className="audio-main">
        <div className="audio-label-row">
          <span className="audio-label">
            {status === 'error' ? 'Audio unavailable' : status === 'loading' ? 'Loading audio' : 'Listen'}
          </span>
          <span className="audio-time">
            {formatTime(time)} / {formatTime(duration)}
          </span>
        </div>
        {status === 'error' ? (
          <p className="audio-error" role="alert">
            Narration could not load. Check your connection, then{' '}
            <button type="button" className="audio-retry" onClick={toggle}>try again</button>.
          </p>
        ) : (
          <input
            type="range"
            className="audio-scrub"
            min="0"
            max={duration || 0}
            step="0.1"
            value={Math.min(time, duration || 0)}
            onChange={scrub}
            disabled={status !== 'ready'}
            aria-label="Narration progress"
          />
        )}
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
      {upNext && (
        <div className="autoplay-next" role="group" aria-label={`Up next: ${upNext.title}`}>
          <div className="autoplay-ring" aria-hidden="true">
            <svg viewBox="0 0 44 44">
              <circle className="autoplay-ring-track" cx="22" cy="22" r="19" />
              <circle
                className="autoplay-ring-fill"
                cx="22" cy="22" r="19"
                strokeDasharray={2 * Math.PI * 19}
                strokeDashoffset={2 * Math.PI * 19 * (1 - upNext.fraction)}
              />
            </svg>
            <span>{Math.ceil(upNext.secondsLeft)}</span>
          </div>
          <div className="autoplay-copy" aria-live="polite">
            <span className="autoplay-kicker">Up next</span>
            <span className="autoplay-title">{upNext.title}</span>
          </div>
          <button type="button" className="btn btn-primary autoplay-btn" onClick={upNext.onPlayNow}>
            Play now
          </button>
          <button type="button" className="btn btn-ghost autoplay-btn" onClick={upNext.onCancel}>
            Cancel
          </button>
        </div>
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
const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function cardinal(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ` ${ONES[n % 10]}` : '');
  if (n < 1000) return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` ${cardinal(n % 100)}` : ''}`;
  if (n < 10000) return `${cardinal(Math.floor(n / 1000))} thousand${n % 1000 ? ` ${cardinal(n % 1000)}` : ''}`;
  return String(n);
}
function spokenNumber(raw) {
  // Page digits vs narration words: 1999 is read "nineteen ninety-nine",
  // 2009 "twenty oh nine", 43 "forty-three", 12.5 "twelve point five".
  if (raw.includes('.')) {
    const [whole, frac] = raw.split('.');
    return `${cardinal(Number(whole))} point ${[...frac].map((d) => ONES[Number(d)]).join(' ')}`;
  }
  const n = Number(raw);
  if (n >= 1000 && n <= 2099) {
    const hi = Math.floor(n / 100); const lo = n % 100;
    if (lo === 0) return `${cardinal(hi)} hundred`;
    if (lo < 10) return `${cardinal(hi)} oh ${ONES[lo]}`;
    return `${cardinal(hi)} ${cardinal(lo)}`;
  }
  return cardinal(n);
}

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
    .replace(/°\s*f\b/g, ' fahrenheit ')
    .replace(/°\s*c\b/g, ' celsius ')
    .replace(/&/g, ' and ')
    .replace(/(\d+(?:\.\d+)?)\s*%/g, '$1 percent')
    .replace(/\b(\d+)s\b/g, (m, y) => {
      const decade = { twenty: 'twenties', thirty: 'thirties', forty: 'forties', fifty: 'fifties', sixty: 'sixties', seventy: 'seventies', eighty: 'eighties', ninety: 'nineties' };
      const words = spokenNumber(y).split(' ');
      const last = words[words.length - 1];
      if (decade[last]) words[words.length - 1] = decade[last];
      else words[words.length - 1] = `${last}s`;
      return words.join(' ');
    })
    .replace(/\b(\d+)(?:st|nd|rd|th)\b/g, (m, n) => {
      const ord = { 1: 'first', 2: 'second', 3: 'third', 5: 'fifth', 8: 'eighth', 9: 'ninth', 12: 'twelfth' };
      const num = Number(n);
      return ord[num] ?? `${cardinal(num)}th`;
    })
    .replace(/\b(\d+)\/(\d+)\b/g, (m, a, b) => {
      const den = { 2: 'half', 3: 'third', 4: 'quarter' }[Number(b)] ?? `${cardinal(Number(b))}th`;
      return `${cardinal(Number(a))} ${den}`;
    })
    .replace(/\d+(?:\.\d+)?/g, (m) => spokenNumber(m))
    .replace(/\b[a-z]+\b/g, (w) => british[w] ?? w)
    .replace(/\bavas\b/g, 'a v as')
    .replace(/\bava\b/g, 'a v a')
    .replace(/\ba (hundred|thousand)\b/g, 'one $1')
    .replace(/[^a-z0-9']+/g, ' ')
    .replace(/\bdegrees?\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitSentences(text) {
  return text
    .split(/(?<=[.?!])\s+(?=[A-Z“"'])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

// Renders one block of text as sentences. Timed sentences are tappable
// and light up when read; untimed text (labels, headings the narration
// skips, sentences the script reworded) still dims while playing, so
// nothing stays bright by accident. Matching is sequential in page
// order (karaoke.match consumes timings), so a sentence repeated in
// takeaways lights its own occurrence, not the first one.
function KaraokeText({ text, karaoke }) {
  if (!karaoke?.match || !text) return text ?? null;
  return splitSentences(text).map((sentence, i) => {
    const idx = karaoke.match(sentence);
    const cls =
      'karaoke-sentence' +
      // Untimed sentences are not tappable; they must not wear the
      // pointer cursor that promises a seek (finding 43).
      (idx < 0 ? ' is-untimed' : '') +
      (karaoke.playing ? ' karaoke-dim' : '') +
      (karaoke.playing && idx >= 0 && idx === karaoke.active ? ' karaoke-active' : '');
    if (idx < 0) return <span key={i} className={cls}>{sentence} </span>;
    const timing = karaoke.sentences[idx];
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
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [related, setRelated] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const [view, setView] = useState('lesson'); // mobile toggle: lesson | lessons
  const [listTab, setListTab] = useState('lessons'); // Lessons | More Like This
  const {
    completed, toggle, markComplete, myList, toggleMyList,
    lastLesson, setLastLesson, enrollInCourse, recordQuizAttempt,
    quizScores, audioPositions, setAudioPosition,
  } = useProgress();
  const { isPremium, loading: authLoading, profileLoading } = useAuth();
  const completionRef = useRef(null);
  const viewRef = useRef('lesson');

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

  const karaokePlayingRef = useRef(false);
  const onPlayback = useMemo(
    () =>
      ({ playing, time }) => {
        if (playing !== undefined) {
          karaokePlayingRef.current = playing;
          setKaraokePlaying(playing);
          // Pause/end clears the highlight; nothing stays lit at rest.
          if (!playing) { setKaraokeActive(-1); return; }
        }
        if (!karaokePlayingRef.current || time === undefined) {
          if (!karaokePlayingRef.current) setKaraokeActive(-1);
          return;
        }
        const sentences = karaokeSentencesRef.current;
        if (!sentences) return;
        // Only the sentence whose window contains the playhead lights;
        // gaps and seeks land on no highlight rather than a stale one.
        const idx = sentences.findIndex((s) => time >= s.start && time < s.end);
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
    const norms = karaokeSentences.map((s) => normSentence(s.text));
    const tokenSets = norms.map((n) => new Set(n.split(' ')));
    // Sequential cursor, reset by beginRender() at the top of each
    // render pass; KaraokeText consumes timings in page order, which
    // matches narration order, so duplicates get their own occurrence
    // and each timing lights at most one spot on the page.
    const cursor = { used: new Set(), last: -1 };
    const match = (sentence) => {
      const key = normSentence(sentence);
      let idx = norms.findIndex((n, i) => n === key && !cursor.used.has(i) && i > cursor.last);
      if (idx < 0) idx = norms.findIndex((n, i) => n === key && !cursor.used.has(i));
      if (idx < 0) {
        // Script reworded it slightly (dates, parentheticals): accept a
        // strong token overlap ahead of the cursor, never behind it.
        const tokens = new Set(key.split(' '));
        let best = -1; let bestScore = 0.75;
        for (let i = cursor.last + 1; i < norms.length; i += 1) {
          if (cursor.used.has(i)) continue;
          const other = tokenSets[i];
          let hit = 0;
          tokens.forEach((t) => { if (other.has(t)) hit += 1; });
          const score = hit / Math.max(tokens.size, other.size);
          if (score > bestScore) { bestScore = score; best = i; }
        }
        idx = best;
      }
      if (idx >= 0) { cursor.used.add(idx); cursor.last = Math.max(cursor.last, idx); }
      return idx;
    };
    return {
      sentences: karaokeSentences,
      match,
      beginRender: () => { cursor.used = new Set(); cursor.last = -1; },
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
  useEffect(() => { viewRef.current = view; }, [view]);

  // While a lesson is showing, the page ends with the in-flow menu
  // pill, not the floating tab bar, so the body's floating-bar
  // clearance (styles.css) would sit under the pill as dead space.
  // The .lesson-view body class shrinks it to a small margin; the
  // cleanup restores the clearance when the view changes to the
  // curriculum and when leaving the page. (Elias, 2026-12-28.)
  useEffect(() => {
    if (view !== 'lesson') return;
    document.body.classList.add('lesson-view');
    return () => document.body.classList.remove('lesson-view');
  }, [view]);

  const lessons = useMemo(() => (course ? courseLessons(course) : []), [course]);

  // A lesson id that matches nothing is a bad link, not a reason to
  // silently swap in a different lesson (finding 8): a bad course id
  // already 404s, and a bad lesson id now does too. The fallback
  // chain below still serves the bare /course/:id route, which
  // carries no lesson id at all.
  const lessonNotFound = Boolean(
    course && lessonId && lessons.length > 0 && !lessons.some((l) => l.id === lessonId),
  );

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

  // Protected content: fetched from Supabase only when this visitor may
  // read it. RLS is the real gate; `locked` just avoids a pointless fetch
  // and shows the Premium panel. A null result (RLS hid the row) is also
  // treated as locked, never as an empty lesson.
  const [contentState, setContentState] = useState({ status: 'idle', data: null, lessonId: null });
  const [contentRetry, setContentRetry] = useState(0);
  const mayRead = Boolean(course && current && (course.tier !== 'premium' || isPremium));
  useEffect(() => {
    if (!mayRead || !current) {
      setContentState({ status: 'idle', data: null, lessonId: current?.id ?? null });
      return undefined;
    }
    let on = true;
    setContentState({ status: 'loading', data: null, lessonId: current.id });
    getLessonContent(current)
      .then((data) => {
        if (!on) return;
        if (data) {
          setContentState({ status: 'ready', data, lessonId: current.id });
          return;
        }
        // Null is ambiguous at the fetch layer: "RLS hid it" and "the
        // row does not exist" look the same. For a reader who is
        // entitled, a null is a missing row, and showing them a
        // paywall for a product they own hides a real data gap
        // (finding 3). Show the error state with a retry, and log
        // the lesson id so the gap is findable.
        const entitled = isPremium || course.tier !== 'premium';
        if (entitled) {
          console.error(`Vine45: no content row returned for lesson ${current.id}`);
          setContentState({ status: 'error', data: null, lessonId: current.id });
        } else {
          setContentState({ status: 'locked', data: null, lessonId: current.id });
        }
      })
      .catch(() => {
        if (on) setContentState({ status: 'error', data: null, lessonId: current.id });
      });
    return () => { on = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mayRead, current?.id, contentRetry]);
  // If content still failed after its retries, try again automatically
  // on wake/reconnect instead of leaving the error panel sitting there.
  useEffect(() => {
    if (contentState.status !== 'error') return undefined;
    const retry = () => { if (!document.hidden && navigator.onLine) setContentRetry((n) => n + 1); };
    document.addEventListener('visibilitychange', retry);
    window.addEventListener('online', retry);
    window.addEventListener('pageshow', retry);
    return () => {
      document.removeEventListener('visibilitychange', retry);
      window.removeEventListener('online', retry);
      window.removeEventListener('pageshow', retry);
    };
  }, [contentState.status]);
  const contentReady = contentState.status === 'ready' && contentState.lessonId === current?.id;
  // Memoized: a fresh merged object every render retriggered the
  // AudioBar's signed-URL effect and killed playback (2026-12-16).
  const currentLesson = useMemo(
    () => (contentReady ? { ...current, ...contentState.data } : current),
    [current, contentReady, contentState.data],
  );

  useEffect(() => {
    // The resume point moves only for a lesson the reader can
    // actually read (finding 41): paging through locked teasers used
    // to drag it to lessons never opened. A bad lesson id never
    // writes it either (finding 8).
    if (course && current && mayRead && !lessonNotFound) {
      setLastLesson(course.id, current.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course?.id, current?.id, mayRead, lessonNotFound]);

  // Course start = opening a lesson you can actually read. Enroll then
  // (idempotent, first start wins), not on course-detail browsing and
  // never for guests or a locked Premium lesson. mayRead flips true
  // once the profile loads for Premium members, so the effect re-runs
  // and enrolls then; the progress store dedupes repeat calls.
  useEffect(() => {
    if (course && mayRead) enrollInCourse(course.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course?.id, mayRead]);

  const readFrac = useReadingProgress([current?.id, view]);

  const fetchedSentences = contentReady ? contentState.data.karaokeSentences : null;
  useEffect(() => {
    setKaraokeActive(-1);
    setKaraokePlaying(false);
    karaokePlayingRef.current = false;
    sentenceRefs.current.clear();
    setKaraokeSentences(fetchedSentences?.length ? fetchedSentences : null);
  }, [current?.id, fetchedSentences]);


  // Autoplay next, screen-on only (Elias, 2026-12-19: reverting the
  // lock-screen continuation, he prefers the original behavior).
  // Narration ending marks the lesson complete, then, if the screen
  // is on, a 4-second Up-next countdown runs; locking/hiding cancels
  // it and nothing advances in the background. Cancel/seek/scrub/
  // scroll also stop it. A locked next lesson never starts a countdown.
  const [countdown, setCountdown] = useState(null); // { fromId, endsAt, left }
  const [autoplayLessonId, setAutoplayLessonId] = useState(null);
  const [autoplayConsumedId, setAutoplayConsumedId] = useState(null);
  const cancelCountdown = () => setCountdown(null);
  const goToNextAutoplay = () => {
    if (!course || !next || document.hidden) { setCountdown(null); return; }
    setCountdown(null);
    setAutoplayConsumedId(null);
    setAutoplayLessonId(next.id);
    navigate(`/course/${course.id}/lesson/${next.id}`);
  };
  const goNextRef = useRef(goToNextAutoplay);
  goNextRef.current = goToNextAutoplay;
  const onNarrationEnded = () => {
    if (!current) return;
    // Narration finishing completes the lesson (quiz has no narration
    // and never auto-completes; it needs a pass).
    if (current.type !== 'quiz') markComplete(current.id);
    if (!next || document.hidden) return;
    if (course.tier === 'premium' && !isPremium) return; // locked next: stop gracefully
    // No countdown in the All-lessons view (finding 25): the countdown
    // UI lives in the lesson pane, which is hidden there, so the
    // advance used to happen on a timer the listener never saw. The
    // lesson still completes; it just does not auto-advance.
    if (viewRef.current !== 'lesson') return;
    setCountdown({ fromId: current.id, endsAt: Date.now() + 4000, left: 4 });
  };
  // Autoplay intent is consumed by AudioBar when it mounts for that
  // lesson (content may load after navigation), so navigating back
  // to the same lesson later does not replay narration.

  useEffect(() => {
    if (!countdown) return undefined;
    if (countdown.fromId !== current?.id) { setCountdown(null); return undefined; }
    const tick = () => {
      const left = (countdown.endsAt - Date.now()) / 1000;
      if (left <= 0) goNextRef.current();
      else setCountdown((c) => (c ? { ...c, left } : c));
    };
    const id = window.setInterval(tick, 100);
    const stop = () => setCountdown(null);
    // Locking/hiding mid-countdown cancels autoplay (pre-fix behavior).
    const onVis = () => { if (document.hidden) stop(); };
    const onKey = (e) => { if (e.key === 'Escape') stop(); };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('wheel', stop, { passive: true });
    // Touch scroll cancels too (finding 25): on a phone a swipe is
    // the scroll, and the comment always claimed scroll stopped it.
    window.addEventListener('touchmove', stop, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchmove', stop);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countdown?.fromId, countdown?.endsAt, current?.id]);

  // One face for a bad id (finding 40): the real NotFound page, same
  // as CourseDetail and the router catch-all, not an ad-hoc block.
  if (notFound || lessonNotFound) {
    return <NotFound />;
  }
  if (!course || !current) return <main className="course-header">Loading course…</main>;

  const pct = coursePercent(course, completed);
  const doneCount = lessons.filter((l) => completed.has(l.id)).length;
  const totalMinutes = lessons.reduce((sum, l) => sum + l.minutes, 0);
  const isDone = completed.has(current.id);
  const isQuiz = current.type === 'quiz';
  // Locked waits for the profile too (finding 5): during the
  // profile-loading window a member is not yet known to be a member,
  // and the page shows its loading state, not a paywall.
  const locked = course.tier === 'premium' && !isPremium && !authLoading && !profileLoading;
  const contentLocked = locked || contentState.status === 'locked';
  const seriesComplete = pct === 100;
  const capstone = lessons.find((l) => l.capstone);
  const moduleOfCurrent = course.modules.find((m) => m.lessons.some((l) => l.id === current.id));
  const lessonNumber = currentIndex + 1;

  const lessonPath = (l) => `/course/${course.id}/lesson/${l.id}`;
  // Fresh sequential match for this render pass (see karaoke.match).
  karaoke?.beginRender();

  // Intentional, every time (Elias, 2026-12-18): Mark complete marks
  // and advances to the next lesson. Last lesson: if that finished the
  // series, stay for the completion moment; otherwise go to the series
  // overview. Already completed: tapping unmarks and stays put.
  // (Before, this only toggled; advancing happened by accident when
  // the URL had no lesson id and resume logic picked the next
  // incomplete lesson, which is why it felt random.)
  const onMarkComplete = () => {
    // Defense in depth for finding 2: the button is not rendered
    // until content is ready, and the handler refuses too, so no
    // path can complete a lesson nobody has seen.
    if (!contentReady) return;
    cancelCountdown();
    if (isDone) { toggle(current.id); return; }
    markComplete(current.id);
    if (next) {
      navigate(lessonPath(next));
    } else if (doneCount + 1 >= lessons.length) {
      setTimeout(
        () => completionRef.current?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'center',
        }),
        80,
      );
    } else {
      navigate(`/course/${course.id}/detail`);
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
            aria-label="Back to course overview"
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
        <aside className="curriculum" aria-label="Course curriculum">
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
                  This course is part of <Link to="/premium" state={courseIntentState(course)} onClick={() => savePurchaseIntent({ courseId: course.id, courseTitle: course.title })} className="text-link">Premium</Link>.
                </p>
              )}
            </>
          )}
        </aside>

        <section className={`lesson-pane${karaoke?.playing ? ' karaoke-playing' : ''}`}>
          {current.capstone && (
            <div className="capstone-badge">
              <IconTarget /> Final lesson: sell it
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

          {contentLocked ? (
            <div className="premium-teaser">
              <div>
                <div className="step-title">This lesson is part of Premium</div>
                <p>
                  Browse every course free. Premium opens all {lessons.length} lessons in{' '}
                  {course.title}, narration and Follow along included, with your place
                  saved as you go.
                </p>
              </div>
              <Link
                to="/premium"
                state={courseIntentState(course)}
                onClick={() => savePurchaseIntent({ courseId: course.id, courseTitle: course.title })}
                className="btn btn-primary"
              >
                See Premium
              </Link>
            </div>
          ) : !contentReady ? (
            <div className="premium-teaser" aria-live="polite">
              <div>
                <div className="step-title">
                  {contentState.status === 'error' ? 'This lesson could not load' : 'Loading lesson…'}
                </div>
                <p>
                  {contentState.status === 'error'
                    ? 'Check your connection and try again. Your progress is safe.'
                    : 'Just a moment.'}
                </p>
              </div>
              {contentState.status === 'error' && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setContentRetry((n) => n + 1)}
                >
                  Try again
                </button>
              )}
            </div>
          ) : (
            <>
              {!isQuiz && currentLesson.audio && (
                <AudioBar
                  key={current.id}
                  lesson={currentLesson}
                  initialPosition={audioPositions?.[current.id] ?? 0}
                  onSavePosition={(secs) => setAudioPosition(current.id, secs)}
                  autoPlay={autoplayLessonId === current.id && autoplayConsumedId !== current.id}
                  onAutoPlayConsumed={() => setAutoplayConsumedId(current.id)}
                  onEnded={onNarrationEnded}
                  onPlayback={onPlayback}
                  seekRef={seekRef}
                  showFollowToggle={Boolean(fetchedSentences?.length)}
                  followAlong={followAlong}
                  onToggleFollow={toggleFollowAlong}
                  onUserInteract={cancelCountdown}
                  upNext={countdown && next ? {
                    title: next.title,
                    secondsLeft: Math.max(0, countdown.left),
                    fraction: Math.min(1, Math.max(0, countdown.left / 4)),
                    onPlayNow: goToNextAutoplay,
                    onCancel: cancelCountdown,
                  } : null}
                />
              )}

              {isQuiz ? (
                <>
                  <p className="lesson-intro">
                    Quick check, no grades. Wrong answers teach; that’s the point.
                  </p>
                  <QuizBlock
                    lesson={currentLesson}
                    previousScore={isDone ? (quizScores?.[current.id] ?? null) : null}
                    onPass={(score) => markComplete(current.id, score)}
                    onAttempt={(score, total) => recordQuizAttempt(current.id, score, total)}
                    nextTo={next ? lessonPath(next) : undefined}
                    nextLabel={next?.capstone ? 'The final lesson' : 'Next lesson'}
                  />
                </>
              ) : (
                <LessonBody lesson={currentLesson} courseId={course.id} karaoke={karaoke} />
              )}
            </>
          )}

          {!contentLocked && seriesComplete && (
            <div className="series-complete" ref={completionRef}>
              <span className="series-complete-icon">
                <IconAward />
              </span>
              <h3 className="series-complete-title">Course complete</h3>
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

            {contentLocked ? (
              <Link
                to="/premium"
                state={courseIntentState(course)}
                onClick={() => savePurchaseIntent({ courseId: course.id, courseTitle: course.title })}
                className="btn btn-ghost ab-btn ab-complete"
              >
                Premium
              </Link>
            ) : !contentReady ? (
              // No Mark Complete while content is loading or failed
              // (finding 2): the button used to render the moment
              // course metadata existed, so a learner could advance
              // through a series without seeing a lesson, and guests
              // hit it on locked lessons during the auth window.
              <span className="ab-center-label">
                {contentState.status === 'error' ? 'Could not load' : 'Loading…'}
              </span>
            ) : isQuiz ? (
              isDone ? (
                // A completed check can be unmarked like any read
                // lesson (finding 41); before, the static label left
                // no way back.
                <button
                  type="button"
                  className="btn btn-ghost ab-btn ab-complete done"
                  onClick={() => toggle(current.id)}
                  aria-pressed={isDone}
                >
                  <IconCheck /> <span>Completed</span>
                </button>
              ) : (
                <span className="ab-center-label">Pass to complete</span>
              )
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

            {isQuiz && !isDone ? (
              // The Series check gates sequence (finding 14): no Next
              // until it is passed, not even mid-quiz.
              <span className="btn btn-ghost ab-btn ab-disabled" aria-disabled="true">
                <span>Next</span> <IconArrowRight />
              </span>
            ) : next ? (
              <Link to={lessonPath(next)} className="btn btn-primary ab-btn">
                <span>{next.capstone ? 'Final lesson' : 'Next'}</span> <IconArrowRight />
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

          {/* The menu pill lives at the very bottom of the lesson,
              under the action bar (Elias, 2026-12-28): the floating
              tab bar stays hidden on course routes, so without this a
              reader had to scroll all the way back up to leave. */}
          <TabBar inFlow />
        </section>
      </div>

      {view === 'lessons' && (
        <ContinueBar
          className="continue-bar-lessons"
          to={locked ? '/premium' : lessonPath(seriesComplete ? lessons[0] : current)}
          state={locked ? courseIntentState(course) : undefined}
          onNavigate={locked ? () => savePurchaseIntent({ courseId: course.id, courseTitle: course.title }) : undefined}
          label={
            locked
              ? 'See Premium'
              : seriesComplete
                ? 'Review the course'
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
          <h2 className="row-title">More like this</h2>
          <ScrollRow>
            {related.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </ScrollRow>
        </section>
      )}
    </main>
  );
}
