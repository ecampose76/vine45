// Progress state for the shell: completed lesson ids in localStorage.
// Supabase seam: replace load/save with a `progress` table keyed by
// (user_id, lesson_id) once auth exists; the context API stays the same.
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { courses } from '../data/catalog.js';

const KEY = 'vine45-progress-v1';
const LIST_KEY = 'vine45-mylist-v1';
const LAST_KEY = 'vine45-last-lesson-v1';
const PENDING_KEY = 'vine45-progress-pending-v1';
const ATTEMPTS_PENDING_KEY = 'vine45-quiz-attempts-pending-v1';
const AUDIO_POS_KEY = 'vine45-audio-position-v1';
const STUDIED_KEY = 'vine45-last-studied-v1';
const SYNCED_FLAG = 'vine45-progress-synced-v1';
const GUEST_MIGRATED_FLAG = 'vine45-guest-migrated-v1';

// Local progress is scoped per account (2026-12-17 audit): the bare keys
// are the guest scope, a signed-in user's scope appends their user id.
// Without this, whoever signed in next on a shared browser inherited the
// previous person's completed lessons, My List, and resume points, and
// that inherited progress then merged into their account.
const keyFor = (base, scope) => (scope ? `${base}:${scope}` : base);

// Only finished courses exist (2026-12-15); prune any saved ids from
// removed placeholder series so counts and My List stay honest.
// Derived from the catalog so new courses keep their progress.
const KEEP_COURSES = new Set(courses.map((c) => c.id));
const keepLesson = (id) => [...KEEP_COURSES].some((c) => id.startsWith(`${c}-l`));

// One-time remap (2026-12-16): Napa Valley trimmed from 23 lessons to 16,
// so lesson ids shifted. Old id -> new id for kept lessons; deleted AVA
// lessons (old l5-l7, l16, l17, l19, l20) drop out. Flagged so it runs
// exactly once per browser; the database side is remapped by
// supabase/migrations/20261216_napa_trim.sql.
const NAPA_TRIM_FLAG = 'vine45-napa-trim-v1';
const NAPA_OLD_TO_NEW = {
  'napa-valley-l1': 'napa-valley-l1',
  'napa-valley-l2': 'napa-valley-l2',
  'napa-valley-l3': 'napa-valley-l3',
  'napa-valley-l4': 'napa-valley-l4',
  'napa-valley-l8': 'napa-valley-l5',
  'napa-valley-l9': 'napa-valley-l6',
  'napa-valley-l10': 'napa-valley-l7',
  'napa-valley-l11': 'napa-valley-l8',
  'napa-valley-l12': 'napa-valley-l9',
  'napa-valley-l13': 'napa-valley-l10',
  'napa-valley-l14': 'napa-valley-l11',
  'napa-valley-l15': 'napa-valley-l12',
  'napa-valley-l18': 'napa-valley-l13',
  'napa-valley-l21': 'napa-valley-l14',
  'napa-valley-l22': 'napa-valley-l15',
  'napa-valley-l23': 'napa-valley-l16',
};
function remapNapaId(id) {
  if (!id.startsWith('napa-valley-l')) return id;
  return NAPA_OLD_TO_NEW[id] ?? null;
}
function napaTrimPending() {
  try {
    return !localStorage.getItem(NAPA_TRIM_FLAG);
  } catch {
    return false;
  }
}
function markNapaTrimDone() {
  try {
    localStorage.setItem(NAPA_TRIM_FLAG, '1');
  } catch {
    /* storage unavailable */
  }
}

const ProgressContext = createContext(null);

function loadCompleted(scope) {
  try {
    const raw = localStorage.getItem(keyFor(KEY, scope));
    if (raw) {
      let ids = JSON.parse(raw).filter(keepLesson);
      if (napaTrimPending()) ids = ids.map(remapNapaId).filter(Boolean);
      return new Set(ids);
    }
  } catch {
    /* storage unavailable */
  }
  return new Set();
}

function loadList(scope) {
  try {
    const raw = localStorage.getItem(keyFor(LIST_KEY, scope));
    if (raw) return new Set(JSON.parse(raw).filter((id) => KEEP_COURSES.has(id)));
  } catch {
    /* storage unavailable */
  }
  return new Set();
}

function loadLast(scope) {
  try {
    const raw = localStorage.getItem(keyFor(LAST_KEY, scope));
    if (raw) {
      const entries = Object.entries(JSON.parse(raw)).filter(([id]) => KEEP_COURSES.has(id));
      if (!napaTrimPending()) return Object.fromEntries(entries);
      return Object.fromEntries(
        entries
          .map(([id, lessonId]) => [id, id === 'napa-valley' ? remapNapaId(lessonId) : lessonId])
          .filter(([, lessonId]) => lessonId),
      );
    }
  } catch {
    /* storage unavailable */
  }
  return {};
}

// Pending progress sync (2026-12-19): narration can finish and mark a
// lesson complete while the phone is locked or offline, when the
// Supabase write may fail or never run. Failed writes queue in
// localStorage (per account scope) and flush on unlock/online/login,
// so background completion is never lost.
function loadPending(scope) {
  try {
    const raw = localStorage.getItem(keyFor(PENDING_KEY, scope));
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
function savePending(scope, rows) {
  try { localStorage.setItem(keyFor(PENDING_KEY, scope), JSON.stringify(rows)); } catch { /* storage unavailable */ }
}
function queuePending(scope, row) {
  const rows = loadPending(scope).filter((r) => r.lessonId !== row.lessonId);
  rows.push(row);
  savePending(scope, rows);
}

// Quiz attempts queue too (2026-12-22 full audit, finding 22): an
// attempt finished offline used to vanish, while completions queued.
// Same per-scope pending pattern as progress writes.
function loadPendingAttempts(scope) {
  try {
    const raw = localStorage.getItem(keyFor(ATTEMPTS_PENDING_KEY, scope));
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
function savePendingAttempts(scope, rows) {
  try { localStorage.setItem(keyFor(ATTEMPTS_PENDING_KEY, scope), JSON.stringify(rows)); } catch { /* storage unavailable */ }
}
function queuePendingAttempt(scope, row) {
  const rows = loadPendingAttempts(scope);
  rows.push(row);
  savePendingAttempts(scope, rows);
}

// Within-lesson narration position per lesson (finding 24), and the
// last-studied timestamp per course (finding 46). Both live in the
// same account-scoped local store as the rest of progress state.
function loadAudioPos(scope) {
  try {
    const raw = localStorage.getItem(keyFor(AUDIO_POS_KEY, scope));
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}
function loadStudied(scope) {
  try {
    const raw = localStorage.getItem(keyFor(STUDIED_KEY, scope));
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}
function flagGet(base, scope) {
  try { return Boolean(localStorage.getItem(keyFor(base, scope))); } catch { return false; }
}
function flagSet(base, scope) {
  try { localStorage.setItem(keyFor(base, scope), '1'); } catch { /* storage unavailable */ }
}

export function ProgressProvider({ children }) {
  // Which account the in-memory state belongs to: null = guest. Starts as
  // guest until the session resolves, then switches to that user's scope.
  const scopeRef = useRef(null);
  const [completed, setCompleted] = useState(() => loadCompleted(null));
  const [myList, setMyList] = useState(() => loadList(null));

  // Last lesson opened per series, so Continue Learning resumes where the
  // learner actually stopped, not just at the first incomplete lesson.
  const [lastLesson, setLastLessonMap] = useState(() => loadLast(null));

  // Stored quiz scores (lesson_progress.score), so a passed Series
  // check can show "you scored 5 of 5" instead of a blank retake
  // (finding 22). Passing scores only; attempts live server-side.
  const [quizScores, setQuizScores] = useState({});
  // Narration position per lesson (finding 24) and last-studied time
  // per course (finding 46), both account-scoped like the rest.
  const [audioPos, setAudioPos] = useState(() => loadAudioPos(null));
  const [studied, setStudied] = useState(() => loadStudied(null));

  // Supabase sync when signed in: merge remote progress/my-list into local
  // state on login; writes below upsert/delete. Guest = localStorage only.
  // Napa trim remap ran during initial load above; flag it so the new
  // ids are never remapped a second time.
  useEffect(() => {
    markNapaTrimDone();
  }, []);

  const userIdRef = useRef(null);
  useEffect(() => {
    let alive = true;
    const pull = async (uid) => {
      userIdRef.current = uid;
      if (scopeRef.current !== uid) {
        // Different person (or sign-out): swap in only their own local
        // scope before any remote merge, so nothing carries across.
        scopeRef.current = uid;
        let comp = loadCompleted(uid);
        let list = loadList(uid);
        let last = loadLast(uid);
        // Guest migration (finding 7): a visitor who learned or saved
        // courses signed out, then created an account, used to open it
        // to zero progress. On the first sign-in with an empty account
        // scope, one-time-copy the guest scope in and let the normal
        // sync carry it up; the flag keeps it one-time per account.
        if (uid && !flagGet(GUEST_MIGRATED_FLAG, uid)) {
          const gComp = loadCompleted(null);
          const gList = loadList(null);
          const gLast = loadLast(null);
          const accountEmpty = comp.size === 0 && list.size === 0 && Object.keys(last).length === 0;
          const guestHas = gComp.size > 0 || gList.size > 0 || Object.keys(gLast).length > 0;
          if (accountEmpty && guestHas) {
            comp = gComp;
            list = gList;
            last = { ...gLast };
            gComp.forEach((id) => queuePending(uid, { lessonId: id, done: true, score: null }));
            gList.forEach((courseId) => {
              supabase.from('my_list').upsert({ user_id: uid, course_id: courseId })
                .then(() => {}, () => {});
            });
          }
          flagSet(GUEST_MIGRATED_FLAG, uid);
        }
        setCompleted(comp);
        setMyList(list);
        setLastLessonMap(last);
        setAudioPos(loadAudioPos(uid));
        setStudied(loadStudied(uid));
        setQuizScores({});
      }
      if (!uid) return;
      flushRef.current?.();
      try {
        const [{ data: prog }, { data: list }] = await Promise.all([
          supabase.from('lesson_progress').select('lesson_id,score').eq('user_id', uid),
          supabase.from('my_list').select('course_id').eq('user_id', uid),
        ]);
        if (!alive) return;
        if (prog) {
          const remoteIds = prog.map((r) => r.lesson_id).filter(keepLesson);
          const scores = {};
          prog.forEach((r) => { if (r.score != null) scores[r.lesson_id] = r.score; });
          setQuizScores((prev) => ({ ...scores, ...prev }));
          if (flagGet(SYNCED_FLAG, uid)) {
            // Once an account has synced once, a successful pull is
            // authoritative (finding 23): an unmark on another device
            // must clear here too, not union forever. Writes that
            // have not reached the server yet sit in the pending
            // queue and are applied on top, so nothing in flight is
            // lost by the replace.
            const next = new Set(remoteIds);
            loadPending(uid).forEach((r) => {
              if (r.done) next.add(r.lessonId); else next.delete(r.lessonId);
            });
            setCompleted(next);
          } else if (remoteIds.length) {
            setCompleted((prev) => new Set([...prev, ...remoteIds]));
          }
          flagSet(SYNCED_FLAG, uid);
        }
        if (list?.length) setMyList((prev) => new Set([...prev, ...list.map((r) => r.course_id).filter((id) => KEEP_COURSES.has(id))]));
      } catch { /* tables may not exist yet, local state stands */ }
      // Resume points sync (finding 23): the resume map used to be
      // device-local. The resume_points table arrives with migration
      // 20261222; until it exists this pull fails quietly and local
      // resume stands, same as every other table here.
      try {
        const { data: resume, error } = await supabase
          .from('resume_points')
          .select('course_id,lesson_id')
          .eq('user_id', uid);
        if (!alive || error || !resume?.length) return;
        const remoteMap = {};
        resume.forEach((r) => {
          if (KEEP_COURSES.has(r.course_id)) remoteMap[r.course_id] = r.lesson_id;
        });
        setLastLessonMap((prev) => {
          // Local points the server has never seen go up; points the
          // server has win, they are the cross-device truth.
          Object.entries(prev).forEach(([courseId, lessonId]) => {
            if (!(courseId in remoteMap)) {
              supabase.from('resume_points')
                .upsert(
                  { user_id: uid, course_id: courseId, lesson_id: lessonId, updated_at: new Date().toISOString() },
                  { onConflict: 'user_id,course_id' },
                )
                .then(() => {}, () => {});
            }
          });
          return { ...prev, ...remoteMap };
        });
      } catch { /* table may not exist yet, local resume stands */ }
    };
    supabase.auth.getSession().then(({ data }) => pull(data.session?.user?.id ?? null)).catch(() => {});
    const { data: sub } = supabase.auth.onAuthStateChange((_e, sess) => pull(sess?.user?.id ?? null));
    return () => { alive = false; sub.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(keyFor(KEY, scopeRef.current), JSON.stringify([...completed]));
    } catch {
      /* storage unavailable */
    }
  }, [completed]);

  useEffect(() => {
    try {
      localStorage.setItem(keyFor(LIST_KEY, scopeRef.current), JSON.stringify([...myList]));
    } catch {
      /* storage unavailable */
    }
  }, [myList]);

  useEffect(() => {
    try {
      localStorage.setItem(keyFor(LAST_KEY, scopeRef.current), JSON.stringify(lastLesson));
    } catch {
      /* storage unavailable */
    }
  }, [lastLesson]);

  useEffect(() => {
    try {
      localStorage.setItem(keyFor(AUDIO_POS_KEY, scopeRef.current), JSON.stringify(audioPos));
    } catch {
      /* storage unavailable */
    }
  }, [audioPos]);

  useEffect(() => {
    try {
      localStorage.setItem(keyFor(STUDIED_KEY, scopeRef.current), JSON.stringify(studied));
    } catch {
      /* storage unavailable */
    }
  }, [studied]);

  const setLastLesson = (courseId, lessonId) => {
    setStudied((prev) => ({ ...prev, [courseId]: Date.now() }));
    setLastLessonMap((prev) => {
      if (prev[courseId] === lessonId) return prev;
      // Carry the resume point to the account (finding 23) so a
      // phone switch resumes in the same place. Fire-and-forget: the
      // table may not exist until its migration runs, and a failed
      // write must never break reading.
      const uid = userIdRef.current;
      if (uid) {
        supabase.from('resume_points')
          .upsert(
            { user_id: uid, course_id: courseId, lesson_id: lessonId, updated_at: new Date().toISOString() },
            { onConflict: 'user_id,course_id' },
          )
          .then(() => {}, () => {});
      }
      return { ...prev, [courseId]: lessonId };
    });
  };

  // Narration position (finding 24): seconds into the lesson's audio,
  // kept per lesson in the account scope. 0 clears the entry, a
  // finished lesson starts over next time.
  const setAudioPosition = (lessonId, secs) =>
    setAudioPos((prev) => {
      const next = { ...prev };
      if (!secs || secs < 5) delete next[lessonId];
      else next[lessonId] = Math.floor(secs);
      return next;
    });

  const toggleMyList = (courseId) => {
    const uid = userIdRef.current;
    setMyList((prev) => {
      const next = new Set(prev);
      const adding = !next.has(courseId);
      if (adding) next.add(courseId); else next.delete(courseId);
      if (uid) {
        const q = adding
          ? supabase.from('my_list').upsert({ user_id: uid, course_id: courseId })
          : supabase.from('my_list').delete().eq('user_id', uid).eq('course_id', courseId);
        q.then(() => {}, () => {});
      }
      return next;
    });
  };

  const writeLesson = async (uid, lessonId, done, score) => {
    const row = { user_id: uid, lesson_id: lessonId };
    if (score != null) row.score = score;
    const q = done
      ? supabase.from('lesson_progress').upsert(row)
      : supabase.from('lesson_progress').delete().eq('user_id', uid).eq('lesson_id', lessonId);
    const { error } = await q;
    if (error) throw error;
  };

  const flushingRef = useRef(false);
  const flushPending = async () => {
    const uid = userIdRef.current;
    if (!uid || flushingRef.current) return;
    const rows = loadPending(uid);
    const attempts = loadPendingAttempts(uid);
    if (!rows.length && !attempts.length) return;
    flushingRef.current = true;
    const remaining = [];
    for (const r of rows) {
      try { await writeLesson(uid, r.lessonId, r.done, r.score); }
      catch { remaining.push(r); }
    }
    savePending(uid, remaining);
    // Queued quiz attempts flush alongside completions (finding 22).
    const remainingAttempts = [];
    for (const a of attempts) {
      try {
        const { error } = await supabase.from('quiz_attempts')
          .insert({ user_id: uid, lesson_id: a.lessonId, score: a.score, total: a.total, passed: a.passed });
        if (error) throw error;
      } catch { remainingAttempts.push(a); }
    }
    savePendingAttempts(uid, remainingAttempts);
    flushingRef.current = false;
  };
  const flushRef = useRef(flushPending);
  flushRef.current = flushPending;

  // Flush queued background completions whenever the app wakes,
  // reconnects, or is restored from the back/forward cache.
  useEffect(() => {
    const flush = () => { if (!document.hidden) flushRef.current(); };
    document.addEventListener('visibilitychange', flush);
    window.addEventListener('online', flush);
    window.addEventListener('pageshow', flush);
    flush();
    return () => {
      document.removeEventListener('visibilitychange', flush);
      window.removeEventListener('online', flush);
      window.removeEventListener('pageshow', flush);
    };
  }, []);

  const syncLesson = (lessonId, done, score) => {
    const uid = userIdRef.current;
    if (!uid) return;
    // Score rides along only when given (a passed quiz). Omitting the
    // column leaves any stored score untouched on conflict, so toggling
    // a read lesson never wipes a quiz score. A failed write (locked
    // phone, offline) queues for the next wake instead of vanishing.
    writeLesson(uid, lessonId, done, score).catch(() => {
      queuePending(uid, { lessonId, done, score: score ?? null });
    });
  };

  // Enrollment (2026-12-18 audit): a signed-in user opening a readable
  // lesson is a course start, so upsert the enrollments row then, not on
  // course-detail browsing (looking is not starting, and Trending counts
  // enrollments as starts). ignoreDuplicates keeps the first enrolled_at
  // forever; the per-session set stops repeat calls on lesson navigation.
  // Guests and locked (unreadable) lessons never reach this, and every
  // error is swallowed: enrollment must never break learning.
  const enrolledRef = useRef(new Set());
  const enrollInCourse = (courseId) => {
    const uid = userIdRef.current;
    if (!uid || !courseId || !KEEP_COURSES.has(courseId)) return;
    const key = `${uid}:${courseId}`;
    if (enrolledRef.current.has(key)) return;
    enrolledRef.current.add(key);
    supabase
      .from('enrollments')
      .upsert(
        { user_id: uid, course_id: courseId },
        { onConflict: 'user_id,course_id', ignoreDuplicates: true },
      )
      .then(
        ({ error }) => { if (error) enrolledRef.current.delete(key); },
        () => { enrolledRef.current.delete(key); },
      );
  };

  // Quiz attempts (2026-12-18 audit): every finished attempt is recorded,
  // pass or not. A non-passing attempt must not create a lesson_progress
  // row (that row means completed), so attempts live in quiz_attempts;
  // the passing score also lands on lesson_progress via markComplete.
  const recordQuizAttempt = (lessonId, score, total) => {
    const uid = userIdRef.current;
    if (!uid || !lessonId || !total) return;
    const row = { lessonId, score, total, passed: score === total };
    supabase
      .from('quiz_attempts')
      .insert({ user_id: uid, lesson_id: lessonId, score, total, passed: row.passed })
      .then(({ error }) => {
        // Offline attempts queue like completions do (finding 22)
        // instead of vanishing.
        if (error) queuePendingAttempt(uid, row);
      }, () => queuePendingAttempt(uid, row));
  };

  const toggle = (lessonId) =>
    setCompleted((prev) => {
      const next = new Set(prev);
      const done = !next.has(lessonId);
      if (done) next.add(lessonId); else next.delete(lessonId);
      syncLesson(lessonId, done);
      return next;
    });

  const markComplete = (lessonId, score) => {
    syncLesson(lessonId, true, score);
    if (score != null) {
      setQuizScores((prev) => (prev[lessonId] === score ? prev : { ...prev, [lessonId]: score }));
    }
    // Persist locally right now, not just via the state effect: if the
    // OS kills the page while locked, the completion still survives.
    try {
      const scope = scopeRef.current;
      const ids = new Set(loadCompleted(scope));
      ids.add(lessonId);
      localStorage.setItem(keyFor(KEY, scope), JSON.stringify([...ids]));
    } catch { /* storage unavailable */ }
    setCompleted((prev) => (prev.has(lessonId) ? prev : new Set(prev).add(lessonId)));
  };

  return (
    <ProgressContext.Provider
      value={{
        completed, toggle, markComplete, myList, toggleMyList,
        lastLesson, setLastLesson, enrollInCourse, recordQuizAttempt,
        quizScores, audioPositions: audioPos, setAudioPosition,
        lastStudied: studied,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}

// 0-100 for a course given the completed set.
export function coursePercent(course, completed) {
  const lessons = course.modules.flatMap((m) => m.lessons);
  if (lessons.length === 0) return 0;
  const done = lessons.filter((l) => completed.has(l.id)).length;
  return Math.round((done / lessons.length) * 100);
}
