// Data access seam. Components call these functions only — never the raw
// catalog. When Supabase lands, reimplement these against Supabase queries
// (courses / modules / lessons / quizzes tables, content behind RLS) and no
// component changes. All functions are async-shaped for that reason.
import { courses, rowOrder, trendingIds } from './catalog.js';

export async function getFeaturedCourse() {
  return courses.find((c) => c.featured) ?? courses[0];
}

export async function getRows() {
  return rowOrder
    .map((name) => ({ name, courses: courses.filter((c) => c.row === name) }))
    .filter((r) => r.courses.length > 0);
}

export async function getTrending() {
  return trendingIds
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean);
}

export async function getCourse(courseId) {
  return courses.find((c) => c.id === courseId) ?? null;
}

export function courseLessons(course) {
  return course.modules.flatMap((m) => m.lessons);
}

export function courseQuizCount(course) {
  return courseLessons(course).filter((l) => l.type === 'quiz').length;
}
