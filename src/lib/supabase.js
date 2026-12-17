import { createClient } from '@supabase/supabase-js';

// Publishable (anon) key, safe in the frontend; RLS protects the data.
// Env vars win when present; constants are the GitHub Pages fallback.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://uoomlzyrbysnjzgshzln.supabase.co';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_TZ4QkPOXmPpvSQHd66znfA_jlWWgHdd';

export const supabase = createClient(url, anonKey);

// Audio lives in the private 'audio' bucket at <course-id>/<file>.mp3.
// Lesson metadata carries the same path prefixed with 'audio/' (the
// public fallback copy under public/audio/). Strip that prefix for
// storage, and rebuild an absolute, base-aware URL for the fallback:
// a bare relative 'audio/...' resolves against the document path, so
// it 404s whenever the page URL lacks a trailing slash (GitHub Pages
// project subpath /vine45 vs /vine45/). Hash routing means the
// pathname is always the app directory, never a lesson path.
export function audioStoragePath(lesson) {
  const local = lesson?.audio;
  if (!local) return null;
  return local.replace(/^\.?\/?audio\//, '');
}

export function audioFallbackUrl(lesson) {
  const path = audioStoragePath(lesson);
  if (!path) return null;
  if (typeof window === 'undefined') return `audio/${path}`;
  const dir = window.location.pathname.endsWith('/')
    ? window.location.pathname
    : `${window.location.pathname}/`;
  return `${window.location.origin}${dir}audio/${path}`;
}

// Signed URLs are cached per storage path for the session: minting a
// fresh token on every render and swapping the <audio> src reloads
// the element and kills playback (the 2026-12-16 content-protection
// regression, where the merged lesson object changed identity on
// every parent render).
const signedUrlCache = new Map();

// Prefer a signed URL; fall back to the public local copy so playback
// keeps working before/without storage access.
export async function resolveAudioUrl(lesson) {
  const path = audioStoragePath(lesson);
  if (!path) return null;
  if (signedUrlCache.has(path)) return signedUrlCache.get(path);
  try {
    const { data, error } = await supabase.storage.from('audio').createSignedUrl(path, 60 * 60 * 6);
    if (!error && data?.signedUrl) {
      signedUrlCache.set(path, data.signedUrl);
      return data.signedUrl;
    }
  } catch { /* fall through to local */ }
  return audioFallbackUrl(lesson);
}
