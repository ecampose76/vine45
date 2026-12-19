// Persistent narration player (2026-12-19 screen-lock fix).
//
// Before: the <audio> element lived inside AudioBar, keyed by lesson
// id, so every lesson change unmounted and paused it; the Up-next
// countdown cancelled when the tab hid; and the next lesson only got
// a player after its content fetch succeeded, which fails while the
// phone is locked. Result: lock the screen, narration stops at the
// lesson boundary, unlock to "This lesson could not load".
//
// Now: one detached Audio element for the whole session, never
// unmounted by React. It owns a queue (the course's lessons from
// bundled metadata, so advancing needs no content fetch), preloads
// the next lesson's signed URL before the current one ends, and on
// 'ended' while hidden it swaps src on the same element and keeps
// playing, streaming-style. Media Session metadata/handlers give
// lock-screen controls. The page syncs its route to the player when
// it becomes visible again; lesson content loads then, with retries.
import { resolveAudioUrl, invalidateAudioUrl } from './supabase.js';

const audio = typeof Audio !== 'undefined' ? new Audio() : null;
if (audio) {
  audio.preload = 'auto';
  // iOS Safari: keep inline/background playback eligible.
  audio.setAttribute?.('playsinline', '');
}

const listeners = new Set();
let queue = []; // [{ lesson, courseId, courseTitle, artwork }]
let queueIndex = -1;
let canPlayQueue = false;
let completionHandler = null; // (lesson) => void, marks progress
let endedVisibleHandler = null; // (item, nextItem) => void, countdown UI
let navigateHandler = null; // (item) => void, route sync on manual skip
let wantPlaying = false; // user intent, survives OS pauses
let status = 'idle'; // idle | loading | ready | error
let retried = false;
let resumeAt = 0;
let pendingSeek = null;
const preloaded = new Map(); // lessonId -> Promise<url>

function snapshot() {
  const item = queue[queueIndex] ?? null;
  return {
    lessonId: item?.lesson.id ?? null,
    courseId: item?.courseId ?? null,
    playing: audio ? !audio.paused && !audio.ended : false,
    time: audio?.currentTime ?? 0,
    duration: Number.isFinite(audio?.duration) ? audio.duration : 0,
    speed: audio?.playbackRate ?? 1,
    status,
    wantPlaying,
  };
}
function emit() {
  const s = snapshot();
  listeners.forEach((fn) => { try { fn(s); } catch { /* listener gone */ } });
}
export function subscribePlayer(fn) {
  listeners.add(fn);
  fn(snapshot());
  return () => listeners.delete(fn);
}
export function playerState() { return snapshot(); }
export function setCompletionHandler(fn) { completionHandler = fn; }
export function setEndedVisibleHandler(fn) { endedVisibleHandler = fn; }
export function setNavigateHandler(fn) { navigateHandler = fn; }

function artworkUrl(item) {
  if (!item?.artwork) return undefined;
  try { return new URL(item.artwork, window.location.href).href; } catch { return undefined; }
}

function updateMediaSession() {
  if (!('mediaSession' in navigator) || !audio) return;
  const item = queue[queueIndex];
  try {
    if (item) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: item.lesson.title,
        artist: item.courseTitle,
        album: 'Vine45',
        artwork: artworkUrl(item)
          ? [{ src: artworkUrl(item), sizes: '512x512', type: 'image/jpeg' }]
          : [],
      });
    }
    navigator.mediaSession.playbackState = audio.paused ? 'paused' : 'playing';
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      navigator.mediaSession.setPositionState?.({
        duration: audio.duration,
        playbackRate: audio.playbackRate,
        position: Math.min(audio.currentTime, audio.duration),
      });
    }
  } catch { /* Media Session is progressive enhancement */ }
}

function preloadNext() {
  const next = queue[queueIndex + 1];
  if (!next?.lesson.audio || next.lesson.type === 'quiz' || !canPlayQueue) return;
  if (!preloaded.has(next.lesson.id)) {
    // Mint (and cache in supabase.js) the signed URL early so the
    // ended-while-locked advance needs no network round trip then.
    preloaded.set(next.lesson.id, resolveAudioUrl(next.lesson).catch(() => null));
  }
}

async function loadItem(index, { autoplay = false } = {}) {
  const item = queue[index];
  if (!item || !audio) return null;
  queueIndex = index;
  retried = false;
  status = 'loading';
  wantPlaying = autoplay;
  emit();
  updateMediaSession();
  try {
    const url = (await preloaded.get(item.lesson.id)) || (await resolveAudioUrl(item.lesson));
    if (queue[queueIndex] !== item) return item; // superseded while minting
    if (audio.src !== url) audio.src = url;
    status = 'ready';
    preloadNext();
    emit();
    if (autoplay) await audio.play().catch(() => { /* OS may defer; wake handler retries */ });
    updateMediaSession();
    return item;
  } catch {
    if (queue[queueIndex] === item) { status = 'error'; wantPlaying = false; emit(); }
    return item;
  }
}

// CoursePage registers the queue from bundled metadata whenever the
// displayed lesson changes. If the player is already on a later
// lesson (background advance), the queue follows the player, not the
// stale route, until the page syncs on wake.
export function setQueue({ course, lessons, index, canPlay }) {
  canPlayQueue = Boolean(canPlay);
  const items = lessons.map((lesson) => ({
    lesson,
    courseId: course.id,
    courseTitle: course.title,
    artwork: course.poster || course.artwork,
  }));
  const playingId = snapshot().lessonId;
  queue = items;
  const playingIdx = items.findIndex((i) => i.lesson.id === playingId);
  if (playingIdx >= 0 && (wantPlaying || snapshot().playing)) {
    queueIndex = playingIdx;
  } else if (queueIndex < 0 || items[queueIndex]?.lesson.id !== playingId) {
    queueIndex = index;
  }
  preloadNext();
  emit();
}

export function loadLessonById(lessonId, { autoplay = false } = {}) {
  const idx = queue.findIndex((i) => i.lesson.id === lessonId);
  if (idx < 0) return Promise.resolve(null);
  if (idx === queueIndex && audio?.src && status !== 'error') {
    if (autoplay) return play();
    return Promise.resolve(queue[idx]);
  }
  return loadItem(idx, { autoplay });
}

export async function play() {
  if (!audio) return;
  wantPlaying = true;
  if (status === 'error' || !audio.src) {
    await loadItem(queueIndex, { autoplay: true });
    return;
  }
  await audio.play().catch(() => {});
  emit();
}
export function pause() {
  wantPlaying = false;
  audio?.pause();
  emit();
}
export function toggle() {
  if (!audio) return Promise.resolve();
  return audio.paused ? play() : (pause(), Promise.resolve());
}
export function seek(secs) {
  if (!audio) return;
  wantPlaying = true;
  if (audio.src && status === 'ready') {
    audio.currentTime = secs;
    play();
  } else {
    pendingSeek = secs;
    loadItem(queueIndex, { autoplay: true });
  }
  emit();
}
export function setSpeed(rate) {
  if (audio) audio.playbackRate = rate;
  updateMediaSession();
  emit();
}

// Advance to the next queue item on the same element. Returns the
// next item, or null at the end. Quiz lessons have no narration:
// return them without playing so the page can navigate and stop.
export async function advance({ autoplay = true, navigate = false } = {}) {
  const next = queue[queueIndex + 1];
  if (!next) { wantPlaying = false; emit(); return null; }
  if (next.lesson.type === 'quiz' || !next.lesson.audio) {
    queueIndex += 1;
    wantPlaying = false;
    audio?.pause();
    status = 'idle';
    emit();
    if (navigate) navigateHandler?.(next);
    return next;
  }
  const item = await loadItem(queueIndex + 1, { autoplay });
  if (navigate && item) navigateHandler?.(item);
  return item;
}
export async function goPrevious() {
  if (audio && audio.currentTime > 3) { audio.currentTime = 0; return queue[queueIndex] ?? null; }
  const prev = queue[queueIndex - 1];
  if (!prev || prev.lesson.type === 'quiz' || !prev.lesson.audio) return null;
  const item = await loadItem(queueIndex - 1, { autoplay: wantPlaying });
  if (item) navigateHandler?.(item);
  return item;
}

if (audio) {
  audio.addEventListener('play', () => { updateMediaSession(); emit(); });
  audio.addEventListener('pause', () => { updateMediaSession(); emit(); });
  audio.addEventListener('timeupdate', () => {
    // Keep lock-screen scrubber honest without spamming position state.
    if (Math.floor(audio.currentTime) !== Math.floor(audio.currentTime - 0.25)) updateMediaSession();
    emit();
  });
  audio.addEventListener('loadedmetadata', () => { updateMediaSession(); emit(); });
  audio.addEventListener('canplay', () => {
    if (resumeAt > 0) { audio.currentTime = resumeAt; resumeAt = 0; }
    if (pendingSeek != null) { audio.currentTime = pendingSeek; pendingSeek = null; }
    if (wantPlaying && audio.paused) audio.play().catch(() => {});
    emit();
  });
  audio.addEventListener('error', () => {
    if (!audio.src) return;
    const item = queue[queueIndex];
    if (!item || retried) { status = 'error'; wantPlaying = false; emit(); return; }
    // Expired/revoked signed URL: mint fresh once, restore position.
    retried = true;
    resumeAt = audio.currentTime || 0;
    preloaded.delete(item.lesson.id);
    invalidateAudioUrl(item.lesson);
    loadItem(queueIndex, { autoplay: wantPlaying });
  });
  audio.addEventListener('ended', () => {
    const finished = queue[queueIndex];
    const next = queue[queueIndex + 1] ?? null;
    // Narration finishing completes the lesson (Elias, 2026-12-19),
    // screen on or locked. Quiz lessons never auto-complete.
    if (finished && finished.lesson.type !== 'quiz') {
      try { completionHandler?.(finished.lesson); } catch { /* progress queue retries */ }
    }
    if (!next || !canPlayQueue) { wantPlaying = false; emit(); return; }
    if (document.hidden) {
      // Locked/background: no countdown, no content fetch, same
      // element, preloaded URL. Route syncs when the page wakes.
      advance({ autoplay: true });
    } else if (endedVisibleHandler) {
      wantPlaying = false;
      emit();
      endedVisibleHandler(finished, next);
    } else {
      advance({ autoplay: true, navigate: true });
    }
  });

  // Wake handling: if the OS paused us while locked but the user
  // never asked to pause, resume; always refresh lock-screen state.
  const onWake = () => {
    updateMediaSession();
    if (!document.hidden && wantPlaying && audio.paused && !audio.ended && audio.src) {
      audio.play().catch(() => {});
    }
    emit();
  };
  document.addEventListener('visibilitychange', onWake);
  window.addEventListener('pageshow', onWake);
  window.addEventListener('online', onWake);

  if ('mediaSession' in navigator) {
    const set = (action, fn) => { try { navigator.mediaSession.setActionHandler(action, fn); } catch { /* unsupported */ } };
    set('play', () => play());
    set('pause', () => pause());
    set('nexttrack', () => advance({ autoplay: true, navigate: !document.hidden }));
    set('previoustrack', () => goPrevious());
    set('seekbackward', (d) => { audio.currentTime = Math.max(0, audio.currentTime - (d.seekOffset || 10)); });
    set('seekforward', (d) => { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + (d.seekOffset || 10)); });
    set('seekto', (d) => { if (d.seekTime != null) audio.currentTime = d.seekTime; });
    set('stop', () => pause());
  }
}
