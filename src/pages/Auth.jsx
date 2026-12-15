import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { IconEye, IconEyeOff } from '../components/icons.jsx';
import { useAuth } from '../state/auth.js';

// Sign in / sign up — visual only. Supabase seam: onSubmit becomes
// supabase.auth.signInWithPassword / signUp; the error state below maps to
// the auth error message; "continue as guest" stays a plain route to Home.
function AuthForm({ mode }) {
  const navigate = useNavigate();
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
      if (err) { setError(err.message); return; }
      if (isSignup && !data.session) {
        setError('Check your email to confirm your account, then sign in.');
        return;
      }
      navigate(isSignup ? '/onboarding' : '/');
    } catch {
      setError('Something went wrong. Try again.');
    } finally { setBusy(false); }
  };

  return (
    <main className="page auth-page">
      <h1 className="page-title">
        {isSignup ? (
          <><span className="a">Join</span> <span className="b">Vine45</span></>
        ) : (
          <><span className="a">Welcome</span> <span className="b">back</span></>
        )}
      </h1>
      <p className="meta auth-sub">
        {isSignup ? 'Your account is free — browse the library, Premium unlocks the lessons.' : 'Pick up right where you left off.'}
      </p>

      <form className="form" onSubmit={submit} noValidate>
        {isSignup && (
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
            {touched && !nameOk && <span className="field-error">We need a name for your certificate.</span>}
          </label>
        )}
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          {touched && !emailOk && <span className="field-error">That email doesn’t look right.</span>}
        </label>
        <label className="field">
          <span>Password</span>
          <span className="field-wrap">
            <input
              type={showPw ? 'text' : 'password'}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignup ? '8+ characters' : 'Your password'}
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
          {touched && !pwOk && <span className="field-error">Password needs at least 8 characters.</span>}
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}

        <button type="submit" className="btn btn-primary form-submit" disabled={busy}>
          {isSignup ? 'Create account' : 'Sign in'}
        </button>
      </form>

      <p className="meta auth-switch">
        {isSignup ? (
          <>Already have an account? <Link to="/signin" className="text-link">Sign in</Link></>
        ) : (
          <>New to Vine45? <Link to="/signup" className="text-link">Create account</Link></>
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
