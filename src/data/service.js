// Data access seam. Components call these functions only — never the raw
// catalog. When Supabase lands, reimplement these against Supabase queries
// (courses / modules / lessons / quizzes tables, content behind RLS) and no
// component changes. All functions are async-shaped for that reason.
import { courses as bundled, rowOrder, startHereIds, trendingIds } from './catalog.js';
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

export function courseQuizCount(course) {
  return courseLessons(course).filter((l) => l.type === 'quiz').length;
}
