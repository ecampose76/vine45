import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth.js';
import { openBillingPortal, portalFailureMessage } from '../lib/billing.js';

// Account settings. Everything here does what it says: name persists to
// the profile row, email is read-only (changing it goes through support
// until a verified email-change flow exists), password change sends a
// reset link, and there are no notification toggles because there is no
// notification system yet (audit 2026-12-17).
function planSubline(isPremium, billing) {
  if (!isPremium) return 'Browse free, Premium unlocks every lesson';
  const parts = ['Every series is open'];
  if (billing?.subscriptionStatus && billing.subscriptionStatus !== 'active') {
    parts.push(`status: ${billing.subscriptionStatus.replaceAll('_', ' ')}`);
  }
  if (billing?.currentPeriodEnd) {
    const date = new Date(billing.currentPeriodEnd);
    if (!Number.isNaN(date.getTime())) {
      const label = date.toLocaleDateString(undefined, {
        month: 'short', day: 'numeric', year: 'numeric',
      });
      parts.push(billing.cancelAtPeriodEnd ? `access until ${label}` : `renews ${label}`);
    }
  }
  return parts.join(' · ');
}

export default function Settings() {
  const {
    user, isPremium, billing, session, signOut, loading: authLoading,
    updateDisplayName, requestPasswordReset,
  } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [saveState, setSaveState] = useState('idle'); // idle|saving|saved|error
  const [saveError, setSaveError] = useState('');
  const [resetState, setResetState] = useState('idle'); // idle|sending|sent|error
  const [portalBusy, setPortalBusy] = useState(false);
  const [portalNote, setPortalNote] = useState('');

  useEffect(() => { setName(user.name); }, [user.name]);

  const manageBilling = async () => {
    if (portalBusy) return;
    setPortalBusy(true);
    setPortalNote('');
    const result = await openBillingPortal();
    if (result.ok) {
      window.location.assign(result.url);
      return;
    }
    setPortalNote(portalFailureMessage(result));
    setPortalBusy(false);
  };

  const save = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || saveState === 'saving') return;
    setSaveState('saving');
    setSaveError('');
    try {
      const { error } = await updateDisplayName(trimmed);
      if (error) {
        setSaveState('error');
        setSaveError(error.message || 'Could not save. Try again.');
        return;
      }
      setSaveState('saved');
    } catch {
      setSaveState('error');
      setSaveError('Something went wrong. Check your connection and try again.');
    }
  };

  const sendReset = async () => {
    if (!user.email || resetState === 'sending') return;
    setResetState('sending');
    try {
      const { error } = await requestPasswordReset(user.email);
      setResetState(error ? 'error' : 'sent');
    } catch {
      setResetState('error');
    }
  };

  if (authLoading) {
    return <main className="page"><p className="meta">Loading…</p></main>;
  }

  if (!session) {
    return (
      <main className="page">
        <h1 className="page-title">
          <span className="a">Account</span> <span className="b">settings</span>
        </h1>
        <p className="meta auth-sub">Sign in to manage your account.</p>
        <p>
          <Link to="/signin" state={{ from: '/settings' }} className="btn btn-primary">
            Sign in
          </Link>
        </p>
        <p className="meta auth-switch">
          New to Vine45? <Link to="/signup" className="text-link">Create account</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1 className="page-title">
        <span className="a">Account</span> <span className="b">settings</span>
      </h1>

      <section className="settings-block">
        <h2 className="section-title">Profile</h2>
        <form className="form" onSubmit={save}>
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => { setName(e.target.value); setSaveState('idle'); }}
            />
          </label>
          <label className="field">
            <span>Email</span>
            <input type="email" value={user.email || ''} readOnly aria-readonly="true" />
          </label>
          <p className="setting-sub">
            To change your email, write to{' '}
            <a href="mailto:support@vine45.co" className="text-link">support@vine45.co</a>{' '}
            from your current address.
          </p>
          {saveError && <p className="form-error" role="alert">{saveError}</p>}
          <button type="submit" className="btn btn-violet" disabled={saveState === 'saving' || !name.trim()}>
            {saveState === 'saving' ? 'Saving…' : saveState === 'saved' ? 'Saved' : 'Save changes'}
          </button>
        </form>
      </section>

      <section className="settings-block">
        <h2 className="section-title">Plan</h2>
        <div className="setting-row">
          <div>
            <div className="setting-label">{isPremium ? 'V45 Premium' : 'Free plan'}</div>
            <div className="setting-sub">{planSubline(isPremium, billing)}</div>
          </div>
          {isPremium ? (
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={manageBilling}
              disabled={portalBusy}
            >
              {portalBusy ? 'Opening…' : 'Manage billing'}
            </button>
          ) : (
            <Link to="/premium" className="btn btn-ghost btn-small">
              Go Premium
            </Link>
          )}
        </div>
        {isPremium && (
          <p className="setting-sub billing-settings-note">
            Manage billing opens Stripe, where you can update your card, switch between
            monthly and yearly, download invoices, or cancel. Cancelling keeps access
            until the period you paid for ends.
          </p>
        )}
        {portalNote && <p className="billing-banner" role="status">{portalNote}</p>}
      </section>

      <section className="settings-block">
        <h2 className="section-title">Security</h2>
        <div className="setting-row">
          <div>
            <div className="setting-label">Password</div>
            <div className="setting-sub">
              {resetState === 'sent'
                ? `Reset link sent to ${user.email}.`
                : resetState === 'error'
                  ? 'Could not send the link. Try again in a moment.'
                  : 'We email you a link to set a new one'}
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-small"
            onClick={sendReset}
            disabled={resetState === 'sending'}
          >
            {resetState === 'sending' ? 'Sending…' : 'Change'}
          </button>
        </div>
        <button
          type="button"
          className="btn btn-translucent form-submit"
          onClick={async () => { await signOut?.(); navigate('/welcome'); }}
        >
          Sign out
        </button>
      </section>

      <section className="settings-block">
        <h2 className="section-title">Your data</h2>
        <p className="setting-sub">
          To export or delete your account and data, write to{' '}
          <a href="mailto:support@vine45.co" className="text-link">support@vine45.co</a>{' '}
          and we will handle it.
        </p>
      </section>
    </main>
  );
}
