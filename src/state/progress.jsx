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

export function ProgressProvider({ children }) {
  // Which account the in-memory state belongs to: null = guest. Starts as
  // guest until the session resolves, then switches to that user's scope.
  const scopeRef = useRef(null);
  const [completed, setCompleted] = useState(() => loadCompleted(null));
  const [myList, setMyList] = useState(() => loadList(null));

  // Last lesson opened per series, so Continue Learning resumes where the
  // learner actually stopped, not just at the first incomplete lesson.
  const [lastLesson, setLastLessonMap] = useState(() => loadLast(null));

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
        setCompleted(loadCompleted(uid));
        setMyList(loadList(uid));
        setLastLessonMap(loadLast(uid));
      }
      if (!uid) return;
      flushRef.current?.();
      try {
        const [{ data: prog }, { data: list }] = await Promise.all([
          supabase.from('lesson_progress').select('lesson_id').eq('user_id', uid),
          supabase.from('my_list').select('course_id').eq('user_id', uid),
        ]);
        if (!alive) return;
        if (prog?.length) setCompleted((prev) => new Set([...prev, ...prog.map((r) => r.lesson_id).filter(keepLesson)]));
        if (list?.length) setMyList((prev) => new Set([...prev, ...list.map((r) => r.course_id).filter((id) => KEEP_COURSES.has(id))]));
      } catch { /* tables may not exist yet, local state stands */ }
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

  const setLastLesson = (courseId, lessonId) =>
    setLastLessonMap((prev) =>
      prev[courseId] === lessonId ? prev : { ...prev, [courseId]: lessonId },
    );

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
    if (!rows.length) return;
    flushingRef.current = true;
    const remaining = [];
    for (const r of rows) {
      try { await writeLesson(uid, r.lessonId, r.done, r.score); }
      catch { remaining.push(r); }
    }
    savePending(uid, remaining);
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
    supabase
      .from('quiz_attempts')
      .insert({ user_id: uid, lesson_id: lessonId, score, total, passed: score === total })
      .then(() => {}, () => {});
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
