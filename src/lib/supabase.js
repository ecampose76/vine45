import { createClient } from '@supabase/supabase-js';

// Publishable (anon) key, safe in the frontend; RLS protects the data.
// Env vars win when present; constants are the GitHub Pages fallback.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://uoomlzyrbysnjzgshzln.supabase.co';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_TZ4QkPOXmPpvSQHd66znfA_jlWWgHdd';

export const supabase = createClient(url, anonKey);

// Audio lives in the private Cloudflare R2 bucket vine45-audio at
// <course-id>/<file>.mp3, served through presigned URLs minted by the
// audio-url Edge Function: Premium accounts for premium courses,
// anyone for free courses (2026-12-27). The Supabase 'audio' bucket
// copy remains as a signed-URL fallback if R2 or the function fails;
// its storage policies split by course tier the same way. Lesson
// metadata carries the same path prefixed with 'audio/'; that prefix
// is stripped to derive the storage path. There is no public copy of
// premium-course narration: it is part of the paid content.
export function audioStoragePath(lesson) {
  const meta = lesson?.audio;
  if (!meta) return null;
  return meta.replace(/^\.?\/?audio\//, '');
}

// Signed URLs are cached per storage path for the session: minting a
// fresh token on every render and swapping the <audio> src reloads
// the element and kills playback (the 2026-12-16 content-protection
// regression, where the merged lesson object changed identity on
// every parent render).
const signedUrlCache = new Map();

export function invalidateAudioUrl(lesson) {
  const path = audioStoragePath(lesson);
  if (path) signedUrlCache.delete(path);
}

// Sign-out must not leave the previous account's signed Premium audio
// URLs usable in memory (2026-12-22 full audit, finding 28). The lesson
// content cache already clears on any auth change; this is its twin.
export function clearSignedUrlCache() {
  signedUrlCache.clear();
}

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

// Mint a signed URL, retrying transient failures (network blip,
// storage hiccup) with a short backoff. Throws after the last
// attempt so the player can show a clear error state instead of
// silently pointing at a dead src. Pass { force: true } to bypass
// and replace the cached URL, e.g. after the element errors on an
// expired or revoked token.
export async function resolveAudioUrl(lesson, { force = false } = {}) {
  const path = audioStoragePath(lesson);
  if (!path) throw new Error('This lesson has no narration file.');
  if (!force && signedUrlCache.has(path)) return signedUrlCache.get(path);
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (attempt > 0) await sleep(attempt * 600);
    try {
      const { data: fnData, error: fnError } = await supabase.functions
        .invoke('audio-url', { body: { path } });
      if (!fnError && fnData?.url) {
        signedUrlCache.set(path, fnData.url);
        return fnData.url;
      }
      const { data, error } = await supabase.storage
        .from('audio')
        .createSignedUrl(path, 60 * 60 * 6);
      if (!error && data?.signedUrl) {
        signedUrlCache.set(path, data.signedUrl);
        return data.signedUrl;
      }
      lastError = error || new Error('No signed URL returned.');
    } catch (err) {
      lastError = err;
    }
  }
  signedUrlCache.delete(path);
  throw lastError || new Error('Could not load narration.');
}
