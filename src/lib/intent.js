// Purchase intent: what a visitor was trying to do when the paywall
// sent them to create an account. Kept in localStorage so it survives
// the signup detour and the round trip to Stripe and back (same tab,
// same origin). Shape: { plan, courseId, courseTitle, savedAt }.
// Any field may be null: a plan with no course (Premium page), or a
// course with no plan yet (locked course tap). Cleared once Premium
// is confirmed or the intent is a day old, whichever comes first.
const KEY = 'vine45-purchase-intent-v1';
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

export function savePurchaseIntent({ plan = null, courseId = null, courseTitle = null } = {}) {
  try {
    const prev = loadPurchaseIntent() || {};
    const next = {
      plan: plan ?? prev.plan ?? null,
      courseId: courseId ?? prev.courseId ?? null,
      courseTitle: courseTitle ?? prev.courseTitle ?? null,
      savedAt: Date.now(),
    };
    if (!next.plan && !next.courseId) return;
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: the flow still works, it just forgets */
  }
}

export function loadPurchaseIntent() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (!parsed.savedAt || Date.now() - parsed.savedAt > MAX_AGE_MS) {
      localStorage.removeItem(KEY);
      return null;
    }
    return {
      plan: parsed.plan === 'yearly' || parsed.plan === 'monthly' ? parsed.plan : null,
      courseId: typeof parsed.courseId === 'string' ? parsed.courseId : null,
      courseTitle: typeof parsed.courseTitle === 'string' ? parsed.courseTitle : null,
    };
  } catch {
    return null;
  }
}

// Replace instead of merge: a new payment attempt must never inherit
// a course id from an earlier, abandoned attempt (2026-12-22 full
// audit, finding 33).
export function replacePurchaseIntent({ plan = null, courseId = null, courseTitle = null } = {}) {
  clearPurchaseIntent();
  savePurchaseIntent({ plan, courseId, courseTitle });
}

export function clearPurchaseIntent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
}

// Router state for links that head to /premium from a course, so the
// Premium page can name the course and the confirmation page can send
// the member back to it after payment.
export function courseIntentState(course) {
  if (!course) return undefined;
  return { courseId: course.id, courseTitle: course.title };
}
