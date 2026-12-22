// Data access seam. Components call these functions only, never the raw
// catalog. When Supabase lands, reimplement these against Supabase queries
// (courses / modules / lessons / quizzes tables, content behind RLS) and no
// component changes. All functions are async-shaped for that reason.
import { courses as bundled, firstFiveIds, rowOrder, trendingIds } from './catalog.js';
import { collections } from './collections.js';
import { supabase } from '../lib/supabase.js';

// Catalog source: the bundled catalog is public metadata only (titles,
// descriptions, tags, artwork, durations, hooks). Course metadata may
// overlay from Supabase by id; empty tables or any error leave the
// bundled metadata untouched. Lesson bodies and quizzes are never
// bundled: getLessonContent() below fetches them from Supabase, where
// RLS returns rows only to premium profiles.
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

// Synchronous bundled-catalog reads for first paint (PageSpeed CLS fix,
// 2026-12-18): Home used to render empty, then populate in an effect,
// shifting the whole page (CLS 0.934). Catalog metadata is bundled, so
// featured/rows/curated trending are known before first render.
export function getFeaturedCourseSync() {
  return courses.find((c) => c.featured) ?? courses[0];
}
export function getRowsSync() {
  return rowOrder
    .map((name) => ({ name, courses: courses.filter((c) => c.row === name) }))
    .filter((r) => r.courses.length > 0);
}
// Recommended for beginners (Elias, 2026-12-22): fixed recommended starting
// order on Home, resolved synchronously from the bundled catalog
// like the other first-paint reads. This row replaced the Trending
// row; getTrending() below stays for the backend RPC but Home no
// longer renders it.
export function getFirstFiveSync() {
  return firstFiveIds.map((id) => courses.find((c) => c.id === id)).filter(Boolean);
}

export function getTrendingCuratedSync() {
  return {
    courses: trendingIds.map((id) => courses.find((c) => c.id === id)).filter(Boolean),
    isReal: false,
  };
}

// Rotating Home hero (approved mock, 2026-12-19): featured course
// first, then strong courses across categories. Ids verified against
// the catalog; any id that stops existing simply drops out.
const HERO_IDS = [
  'cabernet-sauvignon', // featured
  'napa-valley',
  'structure-of-wine',
  'chardonnay',
  'sparkling-wines',
  'selling-on-the-floor',
];
export function getHeroCoursesSync() {
  const featured = getFeaturedCourseSync();
  const ordered = [featured?.id, ...HERO_IDS].filter(Boolean);
  const seen = new Set();
  return ordered
    .filter((id) => !seen.has(id) && seen.add(id))
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean);
}

export async function getRows() {
  return rowOrder
    .map((name) => ({ name, courses: courses.filter((c) => c.row === name) }))
    .filter((r) => r.courses.length > 0);
}

// Trending: honest ranking only (audit 2026-12-19). Returns
// { courses, isReal }. trending_courses() RPC returns aggregate
// counts only (completions double, course starts single, last 7
// days). Numerals and the "Trending now" label are earned only when
// the row is purely real RPC data above the event threshold, so
// curated courses never fill slots beside real ranks: a short real
// row shows only the real courses. Below the threshold, or on any
// error (RPC not deployed yet, offline), the curated trendingIds
// stand with isReal false and Home labels them as starting points
// with no numerals.
const TRENDING_MIN_EVENTS = 20;
export async function getTrending() {
  const curated = {
    courses: trendingIds.map((id) => courses.find((c) => c.id === id)).filter(Boolean),
    isReal: false,
  };
  try {
    const { data, error } = await supabase.rpc('trending_courses', { days: 7, lim: 5 });
    if (error || !data?.length) return curated;
    const totalEvents = data.reduce((sum, r) => sum + Number(r.events || 0), 0);
    if (totalEvents < TRENDING_MIN_EVENTS) return curated;
    const seen = new Set();
    const ranked = data
      .map((r) => courses.find((c) => c.id === r.course_id))
      .filter((c) => c && !seen.has(c.id) && seen.add(c.id))
      .slice(0, 5);
    if (!ranked.length) return curated;
    return { courses: ranked, isReal: true };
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
  if (lesson.hook) return lesson.hook;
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

// ---- Premium lesson content ----------------------------------------------
// Bodies, callouts, takeaways, Follow along sentences, and quiz questions
// live in Supabase (lesson_content / quiz_questions) behind premium-only
// RLS. Free and signed-out visitors get zero rows, which the lesson page
// renders as the Premium panel. Answers never reach the client at all:
// grading goes through the grade_quiz_question() RPC.
//
// Session cache: one fetch per lesson per signed-in identity. The cache
// clears on any auth change so a free attempt can never mask content
// after upgrading, and premium content never lingers after sign-out.
const contentCache = new Map();
supabase.auth.onAuthStateChange(() => contentCache.clear());

export function clearLessonContentCache() {
  contentCache.clear();
}

// Content loads defer while the phone is locked/offline and retry
// with backoff (2026-12-19): a single fetch attempt while locked
// failed, greeting Elias on unlock with "This lesson could not
// load". The fetch waits for a visible, online moment between
// attempts and only throws after real retries, so the error panel
// means a real problem. Kept after the lock-screen autoplay revert.
function waitForWake() {
  if (!document.hidden && navigator.onLine) return Promise.resolve();
  return new Promise((resolve) => {
    const check = () => {
      if (!document.hidden && navigator.onLine) {
        document.removeEventListener('visibilitychange', check);
        window.removeEventListener('online', check);
        window.removeEventListener('pageshow', check);
        resolve();
      }
    };
    document.addEventListener('visibilitychange', check);
    window.addEventListener('online', check);
    window.addEventListener('pageshow', check);
  });
}
const sleepMs = (ms) => new Promise((r) => { setTimeout(r, ms); });

async function fetchLessonContentOnce(lesson) {
  if (lesson.type === 'quiz') {
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('id,question,options,sort_order')
      .eq('lesson_id', lesson.id)
      .order('sort_order');
    if (error) throw error;
    if (!data?.length) return null; // RLS hid it: not premium
    return {
      quiz: data.map((q) => ({ id: q.id, q: q.question, options: q.options ?? [] })),
    };
  }
  const { data, error } = await supabase
    .from('lesson_content')
    .select('body,sections,callout,taste_this,takeaways,audio_path,karaoke_sentences')
    .eq('lesson_id', lesson.id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null; // RLS hid it: not premium
  return {
    body: data.body ?? [],
    sections: data.sections ?? [],
    callout: data.callout ?? null,
    tasteThis: data.taste_this ?? null,
    takeaways: data.takeaways ?? [],
    audio: data.audio_path ? `audio/${data.audio_path}` : lesson.audio,
    karaokeSentences: data.karaoke_sentences ?? null,
  };
}

async function fetchLessonContent(lesson) {
  let lastError = null;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    if (attempt > 0) await sleepMs(Math.min(8000, 800 * 2 ** (attempt - 1)));
    await waitForWake();
    try {
      return await fetchLessonContentOnce(lesson);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Lesson content unavailable.');
}

// Returns the protected fields for a lesson, or null when RLS hides them
// (free / signed-out). Throws on network/server errors so the page can
// show a retry state instead of a misleading paywall.
export function getLessonContent(lesson) {
  if (!lesson?.id) return Promise.resolve(null);
  if (!contentCache.has(lesson.id)) {
    const promise = fetchLessonContent(lesson).catch((err) => {
      contentCache.delete(lesson.id); // errors are not cached; retry refetches
      throw err;
    });
    contentCache.set(lesson.id, promise);
  }
  return contentCache.get(lesson.id);
}

// Server-side grading: returns { correct, explanation } or null when the
// caller may not read the lesson. The answer index itself never leaves
// the database.
export async function gradeQuizQuestion(questionId, choice) {
  const { data, error } = await supabase.rpc('grade_quiz_question', {
    p_question_id: questionId,
    p_choice: choice,
  });
  if (error) throw error;
  return data?.[0] ?? null;
}
