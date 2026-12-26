// Friendly error text. The UX writing guide (Error messages) is
// plain: a user never sees a raw provider or database string. Known
// Supabase auth and storage errors map to a plain statement of what
// happened plus the next step; anything unrecognized falls back to
// the guide's standard line, or to a caller-supplied fallback so a
// surface can name its own failure ("Your changes could not be
// saved…") in the same pattern.

const STANDARD_FALLBACK = 'Something went wrong. Check your connection and try again.';

// supabase-js v2 auth errors carry a stable `code`; match on that
// first. Message-text patterns below cover the shapes that arrive
// without one (older auth responses, PostgREST and storage errors,
// network failures).
const BY_CODE = {
  invalid_credentials:
    'That email or password does not match our records. Check both and try again.',
  user_already_exists:
    'An account with this email already exists. Sign in instead, or reset your password if you have forgotten it.',
  email_exists:
    'An account with this email already exists. Sign in instead, or reset your password if you have forgotten it.',
  email_not_confirmed:
    'Your email is not confirmed yet. Open the confirmation message we sent when you created your account, then sign in.',
  weak_password: 'Password needs at least 8 characters.',
  same_password:
    'Your new password needs to be different from your current one. Choose another and try again.',
  over_email_send_rate_limit:
    'That email was sent a moment ago. Wait a minute, then try again.',
  over_request_rate_limit: 'Too many tries in a row. Wait a minute, then try again.',
  otp_expired: 'That link expired or was already used. Send a new one and try again.',
  session_expired: 'Your session expired. Sign in again to continue.',
  session_not_found: 'Your session expired. Sign in again to continue.',
  user_banned: 'This account has been suspended. Write to support@vine45.co and we will help.',
};

const BY_MESSAGE = [
  [/invalid login credentials/i, BY_CODE.invalid_credentials],
  [/user already registered/i, BY_CODE.user_already_exists],
  [/email not confirmed/i, BY_CODE.email_not_confirmed],
  [/password should be at least/i, BY_CODE.weak_password],
  [/new password should be different/i, BY_CODE.same_password],
  [/only request this once every|rate limit/i, BY_CODE.over_email_send_rate_limit],
  [/token has expired|token is invalid|invalid token/i, BY_CODE.otp_expired],
  [/unable to validate email|invalid format/i, 'Enter a valid email address.'],
  [/failed to fetch|network|load failed/i, STANDARD_FALLBACK],
];

export function friendlyError(error, fallback = STANDARD_FALLBACK) {
  if (!error) return fallback;
  if (error.code && BY_CODE[error.code]) return BY_CODE[error.code];
  const message = typeof error.message === 'string' ? error.message : '';
  for (const [pattern, text] of BY_MESSAGE) {
    if (pattern.test(message)) return text;
  }
  return fallback;
}
