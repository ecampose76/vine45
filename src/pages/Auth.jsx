import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IconEye, IconEyeOff } from '../components/icons.jsx';
import { useAuth } from '../state/auth.js';
import { supabase } from '../lib/supabase.js';
import { friendlyError } from '../lib/friendlyError.js';
import { loadPurchaseIntent } from '../lib/intent.js';

// Sign in / sign up, visual only. Supabase seam: onSubmit becomes
// supabase.auth.signInWithPassword / signUp; the error state below maps to
// the auth error message; "continue as guest" stays a plain route to Home.
function AuthForm({ mode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from || '/';
  const { signIn, signUp } = useAuth();
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');

  const isSignup = mode === 'signup';
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const pwOk = password.length >= 8;
  const nameOk = !isSignup || name.trim().length > 0;
  const valid = emailOk && pwOk && nameOk;

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid || busy) return;
    setBusy(true); setError('');
    try {
      const { data, error: err } = isSignup
        ? await signUp(email, password, name.trim())
        : await signIn(email, password);
      if (err) { setError(friendlyError(err)); return; }
      if (isSignup && !data.session) {
        setError('Check your email to confirm your account, then sign in.');
        return;
      }
      if (!isSignup) {
        // Replace, so Back does not land on the sign-in form again
        // while already signed in (finding 29).
        navigate(returnTo, { replace: true });
        return;
      }
      // Signup used to drop everyone on onboarding, which severed a
      // purchase in progress (2026-12-22 audit, friction 1). A visitor
      // who arrived to pay keeps their plan and course: they land on
      // the Premium page with the plan preselected, and onboarding
      // waits until after checkout. Everyone else gets onboarding
      // first, as before.
      const intent = loadPurchaseIntent();
      const wantsPremium = intent || returnTo === '/premium' || returnTo === '/checkout';
      if (wantsPremium) {
        const plan = intent?.plan;
        navigate(plan ? `/premium?plan=${plan}` : '/premium', {
          replace: true,
          state: intent?.courseId
            ? { courseId: intent.courseId, courseTitle: intent.courseTitle }
            : undefined,
        });
      } else {
        navigate('/onboarding', { replace: true });
      }
    } catch {
      setError('Something went wrong. Check your connection and try again.');
    } finally { setBusy(false); }
  };

  return (
    <main className="page auth-page">
      <img className="auth-logo" src="assets/brand/vine45-wordmark-cream.png" alt="Vine45" width="560" height="125" />
      <h1 className="page-title">{isSignup ? 'Join Vine45' : 'Sign in'}</h1>
      <p className="meta auth-sub">
        {isSignup
          ? 'A free account lets you learn the free courses in full and save your progress. Premium opens every course.'
          : 'Sign in to continue to your courses.'}
      </p>

      <form className="form" onSubmit={submit} noValidate>
        {isSignup && (
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              autoComplete="name"
              value={name}
              disabled={busy}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              aria-invalid={touched && !nameOk}
              aria-describedby={touched && !nameOk ? 'name-error' : undefined}
            />
            {touched && !nameOk && <span className="field-error" id="name-error">Enter your name.</span>}
          </label>
        )}
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            disabled={busy}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={touched && !emailOk}
            aria-describedby={touched && !emailOk ? 'email-error' : undefined}
          />
          {touched && !emailOk && <span className="field-error" id="email-error">Enter a valid email address.</span>}
        </label>
        <label className="field">
          <span>Password</span>
          <span className="field-wrap">
            <input
              type={showPw ? 'text' : 'password'}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              value={password}
              disabled={busy}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignup ? '8+ characters' : 'Your password'}
              aria-invalid={touched && !pwOk}
              aria-describedby={touched && !pwOk ? 'password-error' : undefined}
            />
            <button
              type="button"
              className="field-eye"
              onClick={() => setShowPw(!showPw)}
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <IconEyeOff /> : <IconEye />}
            </button>
          </span>
          {touched && !pwOk && <span className="field-error" id="password-error">Password needs at least 8 characters.</span>}
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}

        <button type="submit" className="btn btn-primary form-submit" disabled={busy}>
          {busy
            ? (isSignup ? 'Creating account…' : 'Signing in…')
            : (isSignup ? 'Create account' : 'Sign in')}
        </button>
      </form>

      {!isSignup && (
        <p className="meta auth-switch">
          <Link to="/forgot-password" className="text-link">Forgot your password?</Link>
        </p>
      )}
      <p className="meta auth-switch">
        {isSignup ? (
          <>Already have an account? <Link to="/signin" state={location.state} className="text-link">Sign in</Link></>
        ) : (
          <>New to Vine45? <Link to="/signup" state={location.state} className="text-link">Create account</Link></>
        )}
      </p>
      <p className="meta auth-switch">
        <Link to="/" className="text-link">Just browsing? Continue as guest</Link>
      </p>
      {isSignup && (
        <p className="meta auth-fine">
          By creating an account you agree to our <Link to="/terms" className="text-link">Terms</Link> and{' '}
          <Link to="/privacy" className="text-link">Privacy Policy</Link>.
        </p>
      )}
    </main>
  );
}

export function SignIn() {
  return <AuthForm mode="signin" />;
}

export function SignUp() {
  return <AuthForm mode="signup" />;
}


export function ForgotPassword() {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const submit = async (e) => {
    e.preventDefault();
    if (!emailOk || busy) return;
    setBusy(true); setError('');
    try {
      const { error: err } = await requestPasswordReset(email.trim());
      if (err) { setError(friendlyError(err)); return; }
      setSent(true);
    } catch {
      setError('Something went wrong. Check your connection and try again.');
    } finally { setBusy(false); }
  };

  return (
    <main className="page auth-page">
      <img className="auth-logo" src="assets/brand/vine45-wordmark-cream.png" alt="Vine45" width="560" height="125" />
      <h1 className="page-title">Reset password</h1>
      <p className="meta auth-sub">
        {sent
          ? 'Check your email. The reset link signs you in so you can set a new password.'
          : 'Enter your account email and we will send you a reset link.'}
      </p>
      {!sent && (
        <form className="form" onSubmit={submit} noValidate>
          <label className="field">
            <span>Email</span>
            <input type="email" autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </label>
          {/* Say why the button is waiting (finding 44): a disabled
              button with no explanation reads as broken. */}
          {email && !emailOk && (
            <span className="field-error">Enter a valid email to send the link.</span>
          )}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary form-submit" disabled={busy || !emailOk}>
            {busy ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
      )}
      {sent && (
        <button
          type="button"
          className="btn btn-ghost form-submit"
          disabled={busy}
          onClick={async () => {
            setBusy(true); setError('');
            try {
              const { error: err } = await requestPasswordReset(email.trim());
              if (err) setError(friendlyError(err));
            } catch {
              setError('Something went wrong. Check your connection and try again.');
            } finally { setBusy(false); }
          }}
        >
          {busy ? 'Sending…' : 'Didn’t get it? Send again'}
        </button>
      )}
      {sent && error && <p className="form-error" role="alert">{error}</p>}
      <p className="meta auth-switch">
        <Link to="/signin" className="text-link">Back to sign in</Link>
      </p>
    </main>
  );
}

export function ResetPassword() {
  const navigate = useNavigate();
  const { session, setNewPassword } = useAuth();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  // 'checking' covers the moment a valid link's tokens are still
  // being turned into a session, so the page never flashes its
  // no-session text at someone whose link is fine (finding 9).
  const [linkState, setLinkState] = useState('idle'); // idle|checking
  const pwOk = password.length >= 8;
  const confirmOk = confirm === password;
  const valid = pwOk && confirmOk;

  useEffect(() => {
    // An expired or already-used link lands with error parameters and
    // no token; main.jsx stashed a marker. Say what happened instead
    // of the generic text (finding 9).
    let linkError = null;
    try { linkError = sessionStorage.getItem('vine45-auth-link-error'); } catch { /* no storage */ }
    if (linkError) {
      try { sessionStorage.removeItem('vine45-auth-link-error'); } catch { /* no storage */ }
      setError('That link expired or was already used. Send a new one below.');
      return;
    }
    const raw = sessionStorage.getItem('vine45-recovery-hash');
    if (!raw) return;
    sessionStorage.removeItem('vine45-recovery-hash');
    const params = new URLSearchParams(raw.slice(raw.indexOf('access_token=')));
    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');
    if (access_token && refresh_token) {
      setLinkState('checking');
      supabase.auth.setSession({ access_token, refresh_token })
        .then(({ error: err }) => {
          setLinkState('idle');
          if (err) setError('That reset link expired. Send a new one below.');
        })
        .catch(() => {
          setLinkState('idle');
          setError('That reset link expired. Send a new one below.');
        });
    }
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!valid || busy) return;
    setBusy(true); setError('');
    try {
      const { error: err } = await setNewPassword(password);
      if (err) { setError(friendlyError(err)); return; }
      navigate('/my', { replace: true });
    } catch {
      setError('Something went wrong. Check your connection and try again.');
    } finally { setBusy(false); }
  };

  const checking = linkState === 'checking' && !session;

  return (
    <main className="page auth-page">
      <img className="auth-logo" src="assets/brand/vine45-wordmark-cream.png" alt="Vine45" width="560" height="125" />
      <h1 className="page-title">New password</h1>
      <p className="meta auth-sub">
        {session
          ? 'Choose a new password for your account.'
          : checking
            ? 'Checking your link…'
            : 'Open the reset link from your email to set a new password.'}
      </p>
      {error && !session && <p className="form-error" role="alert">{error}</p>}
      {session && (
        <form className="form" onSubmit={submit} noValidate>
          <label className="field">
            <span>New password</span>
            <span className="field-wrap">
              <input
                type={showPw ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                disabled={busy}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8+ characters"
                aria-invalid={password.length > 0 && !pwOk}
                aria-describedby={password.length > 0 && !pwOk ? 'reset-pw-error' : undefined}
              />
              <button
                type="button"
                className="field-eye"
                onClick={() => setShowPw(!showPw)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <IconEyeOff /> : <IconEye />}
              </button>
            </span>
            {/* The rule up front (finding 44): before, the button
                just stayed disabled with no hint why. */}
            {password.length > 0 && !pwOk && (
              <span className="field-error" id="reset-pw-error">
                Password needs at least 8 characters.
              </span>
            )}
          </label>
          <label className="field">
            <span>Confirm new password</span>
            <input
              type={showPw ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirm}
              disabled={busy}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Same password again"
              aria-invalid={confirm.length > 0 && !confirmOk}
              aria-describedby={confirm.length > 0 && !confirmOk ? 'reset-confirm-error' : undefined}
            />
            {confirm.length > 0 && !confirmOk && (
              <span className="field-error" id="reset-confirm-error">
                The two passwords do not match yet.
              </span>
            )}
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary form-submit" disabled={busy || !valid}>
            {busy ? 'Saving…' : 'Save new password'}
          </button>
        </form>
      )}
      <p className="meta auth-switch">
        <Link to="/forgot-password" className="text-link">Send a new reset link</Link>
      </p>
    </main>
  );
}
