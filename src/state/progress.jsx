// Progress state for the shell: completed lesson ids in localStorage.
// Supabase seam: replace load/save with a `progress` table keyed by
// (user_id, lesson_id) once auth exists; the context API stays the same.
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const KEY = 'vine45-progress-v1';
const LIST_KEY = 'vine45-mylist-v1';
const LAST_KEY = 'vine45-last-lesson-v1';

// Demo seed so the shell shows Continue learning / checks on first run.
// Remove (or gate behind a flag) before real users.
const DEMO_SEED = ['cabernet-sauvignon-l1', 'cabernet-sauvignon-l2'];

// Only finished courses exist (2026-12-15); prune any saved ids from
// removed placeholder series so counts and My List stay honest.
const KEEP_COURSES = new Set([
  'cabernet-sauvignon', 'napa-valley', 'the-grapevine',
  'from-vine-to-bottle', 'sparkling-wines',
]);
const keepLesson = (id) => [...KEEP_COURSES].some((c) => id.startsWith(`${c}-l`));

const ProgressContext = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return new Set(JSON.parse(raw).filter(keepLesson));
  } catch {
    /* storage unavailable */
  }
  return new Set(DEMO_SEED);
}

export function ProgressProvider({ children }) {
  const [completed, setCompleted] = useState(load);
  const [myList, setMyList] = useState(() => {
    try {
      const raw = localStorage.getItem(LIST_KEY);
      if (raw) return new Set(JSON.parse(raw).filter((id) => KEEP_COURSES.has(id)));
    } catch {
      /* storage unavailable */
    }
    return new Set();
  });

  // Last lesson opened per series, so Continue Learning resumes where the
  // learner actually stopped — not just at the first incomplete lesson.
  const [lastLesson, setLastLessonMap] = useState(() => {
    try {
      const raw = localStorage.getItem(LAST_KEY);
      if (raw) return Object.fromEntries(Object.entries(JSON.parse(raw)).filter(([id]) => KEEP_COURSES.has(id)));
    } catch {
      /* storage unavailable */
    }
    return {};
  });

  // Supabase sync when signed in: merge remote progress/my-list into local
  // state on login; writes below upsert/delete. Guest = localStorage only.
  const userIdRef = useRef(null);
  useEffect(() => {
    let alive = true;
    const pull = async (uid) => {
      userIdRef.current = uid;
      if (!uid) return;
      try {
        const [{ data: prog }, { data: list }] = await Promise.all([
          supabase.from('lesson_progress').select('lesson_id').eq('user_id', uid),
          supabase.from('my_list').select('course_id').eq('user_id', uid),
        ]);
        if (!alive) return;
        if (prog?.length) setCompleted((prev) => new Set([...prev, ...prog.map((r) => r.lesson_id).filter(keepLesson)]));
        if (list?.length) setMyList((prev) => new Set([...prev, ...list.map((r) => r.course_id).filter((id) => KEEP_COURSES.has(id))]));
      } catch { /* tables may not exist yet — local state stands */ }
    };
    supabase.auth.getSession().then(({ data }) => pull(data.session?.user?.id ?? null)).catch(() => {});
    const { data: sub } = supabase.auth.onAuthStateChange((_e, sess) => pull(sess?.user?.id ?? null));
    return () => { alive = false; sub.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify([...completed]));
    } catch {
      /* storage unavailable */
    }
  }, [completed]);

  useEffect(() => {
    try {
      localStorage.setItem(LIST_KEY, JSON.stringify([...myList]));
    } catch {
      /* storage unavailable */
    }
  }, [myList]);

  useEffect(() => {
    try {
      localStorage.setItem(LAST_KEY, JSON.stringify(lastLesson));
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

  const syncLesson = (lessonId, done) => {
    const uid = userIdRef.current;
    if (!uid) return;
    const q = done
      ? supabase.from('lesson_progress').upsert({ user_id: uid, lesson_id: lessonId })
      : supabase.from('lesson_progress').delete().eq('user_id', uid).eq('lesson_id', lessonId);
    q.then(() => {}, () => {});
  };

  const toggle = (lessonId) =>
    setCompleted((prev) => {
      const next = new Set(prev);
      const done = !next.has(lessonId);
      if (done) next.add(lessonId); else next.delete(lessonId);
      syncLesson(lessonId, done);
      return next;
    });

  const markComplete = (lessonId) => {
    syncLesson(lessonId, true);
    setCompleted((prev) => (prev.has(lessonId) ? prev : new Set(prev).add(lessonId)));
  };

  return (
    <ProgressContext.Provider
      value={{ completed, toggle, markComplete, myList, toggleMyList, lastLesson, setLastLesson }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}

// 0–100 for a course given the completed set.
export function coursePercent(course, completed) {
  const lessons = course.modules.flatMap((m) => m.lessons);
  if (lessons.length === 0) return 0;
  const done = lessons.filter((l) => completed.has(l.id)).length;
  return Math.round((done / lessons.length) * 100);
}
