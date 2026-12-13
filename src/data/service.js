// Data access seam. Components call these functions only — never the raw
// catalog. When Supabase lands, reimplement these against Supabase queries
// (courses / modules / lessons / quizzes tables, content behind RLS) and no
// component changes. All functions are async-shaped for that reason.
import { courses, rowOrder, startHereIds, trendingIds } from './catalog.js';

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
