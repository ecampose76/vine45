import { createClient } from '@supabase/supabase-js';

// Publishable (anon) key — safe in the frontend; RLS protects the data.
// Env vars win when present; constants are the GitHub Pages fallback.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://uoomlzyrbysnjzgshzln.supabase.co';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_TZ4QkPOXmPpvSQHd66znfA_jlWWgHdd';

export const supabase = createClient(url, anonKey);

// Audio lives in the private 'audio' bucket at <course-id>/<file>.mp3.
// Prefer a signed URL; fall back to the bundled local path so the demo
// keeps working before/without storage uploads.
export async function resolveAudioUrl(lesson) {
  const local = lesson?.audio;
  if (!local) return null;
  const path = local.replace(/^\.?\/?audio\//, '');
  try {
    const { data, error } = await supabase.storage.from('audio').createSignedUrl(path, 60 * 60 * 6);
    if (!error && data?.signedUrl) return data.signedUrl;
  } catch { /* fall through to local */ }
  return local;
}
