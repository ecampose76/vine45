// Data access seam. Components call these functions only, never the raw
// catalog. When Supabase lands, reimplement these against Supabase queries
// (courses / modules / lessons / quizzes tables, content behind RLS) and no
// component changes. All functions are async-shaped for that reason.
import { courses as bundled, firstFiveIds, rowOrder, trendingIds } from './catalog.js';
import { collections } from './collections.js';
import {
  addedOn,
  courseTiers,
  freeRowOrder,
  grapeOfMonth,
  learnNext,
  learningPaths,
  merchCollections,
} from './merchandising.js';

export { grapeOfMonth };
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
// A course whose row name is not in rowOrder silently vanishes from
// Home and Courses while staying findable in Search (finding 31).
// There is no build step over the catalog to fail, so the check runs
// here and names the orphans loudly in the console instead.
let orphanWarned = false;
function warnOnOrphanRows() {
  if (orphanWarned) return;
  orphanWarned = true;
  const orphans = courses.filter((c) => !rowOrder.includes(c.row));
  if (orphans.length) {
    console.warn(
      'Vine45: courses with a row name outside rowOrder are hidden from Home and Courses:',
      orphans.map((c) => `${c.id} (row: ${c.row})`).join(', '),
    );
  }
}

// Free courses row (Elias, 2026-12-31): the grape-of-the-month slot
// first, then the rest of the free set in its editorial order. Only
// courses whose tier is actually 'free' are returned, so the row can
// never show a course the tiers do not back up.
export function getFreeCoursesSync() {
  const byId = new Map(courses.map((c) => [c.id, c]));
  return [grapeOfMonth.courseId, ...freeRowOrder]
    .map((id) => byId.get(id))
    .filter((c) => c && c.tier === 'free');
}

export function getRowsSync() {
  warnOnOrphanRows();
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
// Dedicated high-resolution hero art (2026-12-23): the poster files
// top out at 800w, which the full-bleed hero upscales into blur.
// Each hero course gets a landscape crop baked from the original
// full-resolution photo behind its poster (no lettering in frame;
// the HTML title overlays it). Courses without an entry fall back
// to their poster in the Hero.
const HERO_ART = {
  'cabernet-sauvignon': 'assets/hero/cabernet-sauvignon.jpg',
  'napa-valley': 'assets/hero/napa-valley.jpg',
  'structure-of-wine': 'assets/hero/structure-of-wine.jpg',
  chardonnay: 'assets/hero/chardonnay.jpg',
  'sparkling-wines': 'assets/hero/sparkling-wines.jpg',
  'selling-on-the-floor': 'assets/hero/selling-on-the-floor.jpg',
};
export function getHeroCoursesSync() {
  const featured = getFeaturedCourseSync();
  const ordered = [featured?.id, ...HERO_IDS].filter(Boolean);
  const seen = new Set();
  return ordered
    .filter((id) => !seen.has(id) && seen.add(id))
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean)
    // heroArtPortrait: a 3:4 crop of the same photo for the tall
    // phone hero (2026-12-23). The landscape crop under object-fit:
    // cover in a portrait window zooms into a narrow center strip;
    // the portrait crop restores the full poster composition.
    .map((c) => (HERO_ART[c.id]
      ? {
        ...c,
        heroArt: HERO_ART[c.id],
        heroArtPortrait: HERO_ART[c.id].replace(/\.jpg$/, '-portrait.jpg'),
      }
      : c));
}

export async function getRows() {
  warnOnOrphanRows();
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

// Search text normalization (2026-12-22 full audit, finding 13):
// lowercase and strip accents on both sides, so "rose" finds "Rosé
// Wines" and "champange" can be rescued by the fuzzy fallback.
function normalizeText(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function queryTokens(query) {
  return normalizeText(query).split(' ').filter(Boolean);
}

// Every token must appear somewhere in the haystack: "cabernet napa"
// matches across title and region instead of demanding one exact
// phrase in one field.
function tokensMatch(haystack, tokens) {
  const hay = normalizeText(haystack);
  return tokens.every((t) => hay.includes(t));
}

// Small edit distance for the typo fallback, capped so it stays a
// fallback and never a second search engine.
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 2;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cur = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
  }
  return row[b.length];
}

function fuzzyWordMatch(haystack, tokens) {
  const words = normalizeText(haystack).split(/[^a-z0-9]+/).filter((w) => w.length >= 4);
  return tokens.every((t) =>
    t.length >= 4 && words.some((w) => editDistance(t, w) <= 1),
  );
}

// Instant catalog search by title, category, level, or synopsis.
export async function searchCourses(query) {
  const tokens = queryTokens(query);
  if (!tokens.length) return courses;
  const matched = courses.filter((c) =>
    tokensMatch([c.title, c.row, c.level, c.synopsis].join(' '), tokens),
  );
  if (matched.length) return matched;
  // Typo fallback: one wrong letter should not mean no results.
  return courses.filter((c) =>
    fuzzyWordMatch([c.title, c.row].join(' '), tokens),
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
// Title matches rank first, then exact tag, then series, then the
// rest. "traditional method" matches the tag traditional-method.
// Matching is token-based and accent-insensitive (finding 13): every
// word of the query must appear somewhere in the lesson's fields.
// The default limit is a display page size, not a silent cap: the
// Search page asks for everything and says how many there are.
export async function searchLessons(query, limit = 48) {
  const tokens = queryTokens(query);
  if (!tokens.length) return [];
  const phrase = tokens.join(' ');
  const tagQuery = phrase.replace(/\s+/g, '-');
  const scored = [];
  for (const e of lessonIndex()) {
    const title = normalizeText(e.title);
    const course = normalizeText(e.courseTitle);
    const rest = normalizeText([e.hook, e.moduleTitle, e.category].join(' '));
    let score = -1;
    if (title.includes(phrase)) score = 0;
    else if (e.tags.includes(tagQuery)) score = 1;
    else if (e.tags.some((tag) => tag.includes(tagQuery))) score = 2;
    else if (course.includes(phrase)) score = 3;
    else if (tokensMatch(title, tokens)) score = 4;
    else if (tokensMatch(course, tokens)) score = 5;
    else if (tokensMatch(rest, tokens)) score = 6;
    else if (tokensMatch([e.title, e.courseTitle, e.hook, e.moduleTitle, e.category].join(' '), tokens)) score = 7;
    if (score >= 0) scored.push({ score, e });
  }
  if (!scored.length) {
    // Typo fallback, titles and series names only.
    for (const e of lessonIndex()) {
      if (fuzzyWordMatch([e.title, e.courseTitle].join(' '), tokens)) {
        scored.push({ score: 8, e });
      }
    }
  }
  return scored
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map(({ e }) => e);
}

export function courseQuizCount(course) {
  return courseLessons(course).filter((l) => l.type === 'quiz').length;
}

// ---- Merchandising layer (data/merchandising.js) -------------------------
// Editorial structure over the catalog: level tiers, learning paths,
// curated collections, the Learn next map, and real add dates. Every
// resolver filters ids against the live catalog, so entries naming a
// course that has not landed yet stay hidden until it exists, and
// only finished courses ever surface.

const byId = (id) => courses.find((c) => c.id === id);
const resolveIds = (ids) => (ids ?? []).map(byId).filter(Boolean);

// Level tier for display, preferred over the catalog level label.
export function getCourseTierSync(courseOrId) {
  const id = typeof courseOrId === 'string' ? courseOrId : courseOrId?.id;
  return courseTiers[id] ?? null;
}

// A path renders once at least this many of its courses are live.
const PATH_MIN_COURSES = 3;

export function getPathsSync() {
  return learningPaths
    .map((p) => ({ ...p, courses: resolveIds(p.courseIds) }))
    .filter((p) => p.courses.length >= PATH_MIN_COURSES);
}

export function getPathSync(pathId) {
  return getPathsSync().find((p) => p.id === pathId) ?? null;
}

// The first visible path a course belongs to, with its position in
// that path (positions count live courses only, so the badge never
// points past a course that has not landed).
export function getPathMembershipSync(courseId) {
  for (const path of getPathsSync()) {
    const idx = path.courses.findIndex((c) => c.id === courseId);
    if (idx >= 0) return { path, position: idx + 1, total: path.courses.length };
  }
  return null;
}

// A shelf renders once it holds at least minCourses live courses
// (default 3; Sweet, Fortified, and Faulted carries its own floor).
export function getMerchCollectionsSync() {
  return merchCollections
    .map((c) => ({ ...c, courses: resolveIds(c.courseIds) }))
    .filter((c) => c.courses.length >= (c.minCourses ?? 3));
}

// Featured rotation: one launch collection per ISO week, picked by
// week number so the slot turns over on a fixed editorial schedule.
// The two shelves after it in the rotation follow as regular rows,
// and any non-launch shelf that qualifies (the pairing shelves, once
// their courses land) renders after those.
function isoWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}

export function getHomeCollectionsSync(now = new Date()) {
  const all = getMerchCollectionsSync();
  const launch = all.filter((c) => c.launch);
  const extra = all.filter((c) => !c.launch);
  if (!launch.length) return { featured: null, more: [], extra };
  const start = isoWeekNumber(now) % launch.length;
  const rotated = launch.map((_, i) => launch[(start + i) % launch.length]);
  return { featured: rotated[0], more: rotated.slice(1, 3), extra };
}

// Learn next steps for a course: editorial next courses with their
// reasons, resolved against the live catalog.
export function getLearnNextSync(courseId) {
  return (learnNext[courseId] ?? [])
    .map((step) => ({ course: byId(step.id), reason: step.reason }))
    .filter((s) => s.course);
}

// Just added: the courses from the newest recorded add date that is
// actually present in the catalog, in catalog order.
export function getJustAddedSync() {
  const dates = Object.keys(addedOn).sort().reverse();
  for (const date of dates) {
    const present = new Set(resolveIds(addedOn[date]).map((c) => c.id));
    const found = courses.filter((c) => present.has(c.id));
    if (found.length) return found;
  }
  return [];
}

// ---- Protected lesson content --------------------------------------------
// Bodies, callouts, takeaways, Follow along sentences, and quiz questions
// live in Supabase (lesson_content / quiz_questions) behind the tier
// gate (can_read_lesson: free courses open to everyone, premium
// courses Premium-only). A visitor who may not read a lesson gets
// zero rows, which the lesson page renders as the Premium panel.
// Answers never reach the client at all: grading goes through the
// grade_quiz_question() RPC.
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
    callout: typeof data.callout === 'string'
      ? { label: 'Worth knowing', text: data.callout }
      : (data.callout ?? null),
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
