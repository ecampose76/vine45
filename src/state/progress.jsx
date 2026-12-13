// Progress state for the shell: completed lesson ids in localStorage.
// Supabase seam: replace load/save with a `progress` table keyed by
// (user_id, lesson_id) once auth exists; the context API stays the same.
import { createContext, useContext, useEffect, useState } from 'react';

const KEY = 'vine45-progress-v1';
const LIST_KEY = 'vine45-mylist-v1';
const LAST_KEY = 'vine45-last-lesson-v1';

// Demo seed so the shell shows Continue learning / checks on first run.
// Remove (or gate behind a flag) before real users.
const DEMO_SEED = [
  'basics-of-wine-l1',
  'basics-of-wine-l2',
  'basics-of-wine-l3',
  'basics-of-wine-l4',
  'cabernet-sauvignon-l1',
  'cabernet-sauvignon-l2',
  'selling-on-the-floor-l1',
];

const ProgressContext = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return new Set(JSON.parse(raw));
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
      if (raw) return new Set(JSON.parse(raw));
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
      if (raw) return JSON.parse(raw);
    } catch {
      /* storage unavailable */
    }
    return {};
  });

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

  const toggleMyList = (courseId) =>
    setMyList((prev) => {
      const next = new Set(prev);
      if (next.has(courseId)) next.delete(courseId);
      else next.add(courseId);
      return next;
    });

  const toggle = (lessonId) =>
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) next.delete(lessonId);
      else next.add(lessonId);
      return next;
    });

  const markComplete = (lessonId) =>
    setCompleted((prev) => (prev.has(lessonId) ? prev : new Set(prev).add(lessonId)));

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
