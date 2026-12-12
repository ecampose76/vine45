// Progress state for the shell: completed lesson ids in localStorage.
// Supabase seam: replace load/save with a `progress` table keyed by
// (user_id, lesson_id) once auth exists; the context API stays the same.
import { createContext, useContext, useEffect, useState } from 'react';

const KEY = 'vine45-progress-v1';

// Demo seed so the shell shows Continue learning / checks on first run.
// Remove (or gate behind a flag) before real users.
const DEMO_SEED = [
  'basics-of-wine-l1',
  'basics-of-wine-l2',
  'basics-of-wine-l3',
  'basics-of-wine-l4',
  'bordeaux-left-bank-l1',
  'bordeaux-left-bank-l2',
  'wine-traits-l1',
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

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify([...completed]));
    } catch {
      /* storage unavailable */
    }
  }, [completed]);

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
    <ProgressContext.Provider value={{ completed, toggle, markComplete }}>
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
