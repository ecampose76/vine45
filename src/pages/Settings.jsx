import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth.js';
import { openBillingPortal, portalFailureMessage } from '../lib/billing.js';
import { friendlyError } from '../lib/friendlyError.js';

// Account settings. Everything here does what it says: name persists to
// the profile row, email is read-only (changing it goes through support
// until a verified email-change flow exists), password change sends a
// reset link, and there are no notification toggles because there is no
// notification system yet (audit 2026-12-17).
// Plain words, no raw Stripe status strings (finding 34): the old
// line printed "status: past due" and labeled the trial end as a
// renewal, telling a trialing member nothing about the first charge.
function planSubline(isPremium, billing) {
  if (!isPremium) {
    if (billing?.hasPriorSubscription) return 'Your Premium ended. Restart it any time.';
    return 'Free courses are fully open. Premium opens every course.';
  }
  const status = billing?.subscriptionStatus;
  const end = billing?.currentPeriodEnd ? new Date(billing.currentPeriodEnd) : null;
  const endLabel = end && !Number.isNaN(end.getTime())
    ? end.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    : null;
  if (status === 'trialing') {
    return endLabel
      ? `On free trial until ${endLabel}. Your card is charged then unless you cancel.`
      : 'On free trial. Your card is charged when the trial ends unless you cancel.';
  }
  if (status === 'past_due') {
    return 'There is a problem with your last payment. Update your card to keep Premium.';
  }
  if (!endLabel) return 'Every course is open.';
  return billing.cancelAtPeriodEnd
    ? `Every course stays open until ${endLabel}.`
    : `Every course is open. Your plan renews on ${endLabel}.`;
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
        setSaveError(friendlyError(error, 'Your changes could not be saved. Check your connection and try again.'));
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
    return <main className="page"><p className="meta">Loading your account…</p></main>;
  }

  if (!session) {
    return (
      <main className="page">
        <h1 className="page-title">Account settings</h1>
        <p className="meta auth-sub">Sign in to manage your account.</p>
        <p>
          <Link to="/signin" state={{ from: '/settings' }} className="btn btn-primary">
            Sign in
          </Link>
        </p>
        <p className="meta auth-switch">
          New to Vine45?{' '}
          <Link to="/signup" state={{ from: '/settings' }} className="text-link">Create account</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1 className="page-title">Account settings</h1>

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
            <div className="setting-label">
              {isPremium
                ? 'Premium'
                : billing?.hasPriorSubscription
                  ? 'Premium (ended)'
                  : 'Free plan'}
            </div>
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
          ) : billing?.hasStripeCustomer ? (
            // The portal stays reachable after Premium ends (finding
            // 1): a past-due or lapsed member's only fix lives there,
            // and the old isPremium gate hid it from exactly them.
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={manageBilling}
              disabled={portalBusy}
            >
              {portalBusy ? 'Opening…' : 'Update your card'}
            </button>
          ) : (
            <Link to="/premium" className="btn btn-ghost btn-small">
              Go Premium
            </Link>
          )}
        </div>
        {isPremium && (
          <p className="setting-sub billing-settings-note">
            Manage billing takes you to Stripe, where you can update your card, switch
            between monthly and yearly, see your invoices, or cancel. If you cancel,
            you keep Premium until the period you paid for ends.
          </p>
        )}
        {!isPremium && billing?.hasStripeCustomer && (
          <p className="setting-sub billing-settings-note">
            Update your card in Stripe billing to restore Premium. Your invoices and
            payment history are there too.
          </p>
        )}
        {portalNote && <p className="billing-banner" role="status">{portalNote}</p>}
      </section>

      <section className="settings-block">
        <h2 className="section-title">Learning</h2>
        <div className="setting-row">
          <div>
            <div className="setting-label">Learning preferences</div>
            <div className="setting-sub">
              Your level, interests, and goal. Used to suggest where to start.
            </div>
          </div>
          {/* Onboarding promised "you can change this later" at
              signup; this is where later lives (finding 10). */}
          <Link to="/onboarding" className="btn btn-ghost btn-small">
            Edit
          </Link>
        </div>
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
                  : 'We email you a link to set a new one.'}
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
