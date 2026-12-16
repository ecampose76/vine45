// Data access seam. Components call these functions only, never the raw
// catalog. When Supabase lands, reimplement these against Supabase queries
// (courses / modules / lessons / quizzes tables, content behind RLS) and no
// component changes. All functions are async-shaped for that reason.
import { courses as bundled, rowOrder, trendingIds } from './catalog.js';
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
    } catch { /* offline / unseeded, bundled stands */ }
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

// Trending now: real activity when there is enough of it, curated
// until then (Elias, 2026-12-16: keep the label, wire it up ready).
// trending_courses() RPC returns aggregate counts only (completions
// double, course starts single, last 7 days). Below the event
// threshold, or on any error (RPC not deployed yet, offline), the
// curated trendingIds stand. Real ranks fill first, curated courses
// fill any remaining slots so the row always shows five.
const TRENDING_MIN_EVENTS = 20;
export async function getTrending() {
  const curated = trendingIds
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean);
  try {
    const { data, error } = await supabase.rpc('trending_courses', { days: 7, lim: 5 });
    if (error || !data?.length) return curated;
    const totalEvents = data.reduce((sum, r) => sum + Number(r.events || 0), 0);
    if (totalEvents < TRENDING_MIN_EVENTS) return curated;
    const ranked = data
      .map((r) => courses.find((c) => c.id === r.course_id))
      .filter(Boolean);
    if (!ranked.length) return curated;
    const seen = new Set(ranked.map((c) => c.id));
    return [...ranked, ...curated.filter((c) => !seen.has(c.id))].slice(0, 5);
  } catch {
    return curated;
  }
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
// (Elias, 2026-12-15) via search and tag queries. The index is derived
// from the catalog, so new series/lessons appear automatically. Every
// entry carries the lesson's tags (data/tags.js), the metadata layer
// future homepage rows query.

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
          tags: lesson.tags ?? [],
          path: `/course/${course.id}/lesson/${lesson.id}`,
        };
      }),
    );
  });
}

export async function getLessonIndex() {
  return lessonIndex();
}

// Every lesson carrying a tag, across all courses, catalog order.
// This is how future homepage rows are built (data/collections.js).
export function lessonsByTag(tag) {
  const t = tag.trim().toLowerCase();
  return lessonIndex().filter((e) => e.tags.includes(t));
}

export async function getLessonsByTag(tag) {
  return lessonsByTag(tag);
}

// Tag-query collections from data/collections.js, config-only. A
// collection is { id, title, subtitle, tag }; empty ones drop out.
// Homepage renders none for now (courses only, Elias 2026-12-15).
export async function getCollections() {
  return collections
    .map((c) => ({ ...c, episodes: lessonsByTag(c.tag) }))
    .filter((c) => c.episodes.length > 0);
}

// Lesson search by title, tags, hook, series, module, or category.
// Title matches rank first, then exact tag, then series, then the rest.
// "traditional method" matches the tag traditional-method.
export async function searchLessons(query, limit = 24) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored = [];
  for (const e of lessonIndex()) {
    const title = e.title.toLowerCase();
    const course = e.courseTitle.toLowerCase();
    const rest = [e.hook, e.moduleTitle, e.category].join(' ').toLowerCase();
    const tagQuery = q.replace(/\s+/g, '-');
    let score = -1;
    if (title.includes(q)) score = 0;
    else if (e.tags.includes(tagQuery)) score = 1;
    else if (e.tags.some((tag) => tag.includes(tagQuery))) score = 2;
    else if (course.includes(q)) score = 3;
    else if (rest.includes(q)) score = 4;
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
