// Data access seam. Components call these functions only — never the raw
// catalog. When Supabase lands, reimplement these against Supabase queries
// (courses / modules / lessons / quizzes tables, content behind RLS) and no
// component changes. All functions are async-shaped for that reason.
import { courses as bundled, rowOrder, startHereIds, trendingIds } from './catalog.js';
import { collections } from './collections.js';
import { supabase } from '../lib/supabase.js';

// Catalog source: bundled catalog is the fallback and carries lesson
// content for now. When Supabase tables are seeded, course metadata
// (title/tier/level/synopsis/artwork) overlays from the DB by id; empty
// tables or any error leave the bundled catalog untouched, so guest/demo
// never breaks. Premium bodies move behind RLS in a later step.
let courses = bundled;
let overlayPromise = null;
function overlayFromSupabase() {
  overlayPromise ??= (async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('id,title,tier,level,synopsis,artwork,row_name');
      if (error || !data?.length) return;
      const byId = new Map(data.map((r) => [r.id, r]));
      courses = bundled.map((c) => {
        const r = byId.get(c.id);
        if (!r) return c;
        return { ...c, title: r.title ?? c.title, tier: r.tier ?? c.tier,
          level: r.level ?? c.level, synopsis: r.synopsis ?? c.synopsis,
          artwork: r.artwork ?? c.artwork, row: r.row_name ?? c.row };
      });
    } catch { /* offline / unseeded — bundled stands */ }
  })();
  return overlayPromise;
}
overlayFromSupabase();

export async function getFeaturedCourse() {
  return courses.find((c) => c.featured) ?? courses[0];
}

export async function getRows() {
  return rowOrder
    .map((name) => ({ name, courses: courses.filter((c) => c.row === name) }))
    .filter((r) => r.courses.length > 0);
}

export async function getStartHere() {
  return startHereIds
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean);
}

export async function getTrending() {
  return trendingIds
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean);
}

export async function getCourse(courseId) {
  return courses.find((c) => c.id === courseId) ?? null;
}

export async function getAllCourses() {
  return courses;
}

// "More like this": same category first, then adjacent categories in
// library order, so the nonlinear library always offers a next series.
export async function getRelated(course, limit = 6) {
  const same = courses.filter((c) => c.row === course.row && c.id !== course.id);
  const idx = rowOrder.indexOf(course.row);
  const adjacentRows = [rowOrder[idx + 1], rowOrder[idx - 1], rowOrder[idx + 2], rowOrder[idx - 2]].filter(Boolean);
  const adjacent = adjacentRows.flatMap((name) => courses.filter((c) => c.row === name));
  return [...same, ...adjacent].slice(0, limit);
}

// Instant catalog search by title, category, level, or synopsis.
export async function searchCourses(query) {
  const q = query.trim().toLowerCase();
  if (!q) return courses;
  return courses.filter((c) =>
    [c.title, c.row, c.level, c.synopsis].join(' ').toLowerCase().includes(q),
  );
}

export function courseLessons(course) {
  return course.modules.flatMap((m) => m.lessons);
}

// ---- Lesson-level discovery (episodes) -----------------------------------
// Single lessons are completable anytime and discoverable on their own
// (Elias, 2026-12-15): homepage collection rows + search. The index is
// derived from the catalog, so new series/lessons appear automatically.

const TYPE_LABEL = { read: 'READ', quiz: 'QUIZ', video: 'READ' };

function hookFor(lesson, moduleTitle) {
  const t = lesson.takeaways?.[0];
  if (t && !t.startsWith('Placeholder')) return t;
  return `${TYPE_LABEL[lesson.type] ?? 'READ'} · ${moduleTitle}`;
}

export function lessonIndex() {
  return courses.flatMap((course) => {
    let n = 0;
    return course.modules.flatMap((mod, mi) =>
      mod.lessons.map((lesson) => {
        n += 1;
        return {
          lessonId: lesson.id,
          title: lesson.title,
          type: lesson.type,
          capstone: Boolean(lesson.capstone),
          minutes: lesson.minutes,
          hook: hookFor(lesson, mod.title),
          image: lesson.image ?? course.artwork,
          imagePosition: lesson.imagePosition,
          courseId: course.id,
          courseTitle: course.title,
          category: course.row,
          tier: course.tier,
          moduleId: mod.id,
          moduleTitle: mod.title,
          moduleNumber: mi + 1,
          number: n, // position in series (1-based)
          path: `/course/${course.id}/lesson/${lesson.id}`,
        };
      }),
    );
  });
}

export async function getLessonIndex() {
  return lessonIndex();
}

// Resolve a collection ref: "courseId/lessonId" or "courseId:Lesson Title".
function resolveRef(ref, index) {
  const slash = ref.indexOf('/');
  if (slash > 0) {
    const courseId = ref.slice(0, slash);
    const lessonId = ref.slice(slash + 1);
    return index.find((e) => e.courseId === courseId && e.lessonId === lessonId);
  }
  const colon = ref.indexOf(':');
  if (colon > 0) {
    const courseId = ref.slice(0, colon);
    const title = ref.slice(colon + 1);
    return index.find((e) => e.courseId === courseId && e.title === title);
  }
  return undefined;
}

// Curated collections from data/collections.js — config-only. Unknown
// refs skip silently; empty collections drop out.
export async function getCollections() {
  const index = lessonIndex();
  return collections
    .map((c) => ({
      ...c,
      episodes: c.lessons.map((ref) => resolveRef(ref, index)).filter(Boolean),
    }))
    .filter((c) => c.episodes.length > 0);
}

// Lesson search by title, hook, series, module, or category. Title
// matches rank first, then series matches, then the rest.
export async function searchLessons(query, limit = 24) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored = [];
  for (const e of lessonIndex()) {
    const title = e.title.toLowerCase();
    const course = e.courseTitle.toLowerCase();
    const rest = [e.hook, e.moduleTitle, e.category].join(' ').toLowerCase();
    let score = -1;
    if (title.includes(q)) score = 0;
    else if (course.includes(q)) score = 1;
    else if (rest.includes(q)) score = 2;
    if (score >= 0) scored.push({ score, e });
  }
  return scored
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map(({ e }) => e);
}

export function courseQuizCount(course) {
  return courseLessons(course).filter((l) => l.type === 'quiz').length;
}
