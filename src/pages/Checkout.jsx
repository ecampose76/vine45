import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IconLock } from '../components/icons.jsx';
import {
  PLANS,
  billingFailureMessage,
  normalizePlan,
  openBillingPortal,
  parseCheckoutStatus,
  portalFailureMessage,
  startCheckout,
} from '../lib/billing.js';
import { useAuth } from '../state/auth.js';

// Checkout hands off to Stripe's hosted checkout. No card fields live
// here and Vine45 never sees a card number. Premium only switches on
// when the Stripe webhook updates the profile, so a success return
// says "confirming" until the profile itself flips.
export default function Checkout() {
  const { isPremium, session, user, refreshProfile } = useAuth();
  const location = useLocation();
  const [plan, setPlan] = useState(() =>
    normalizePlan(new URLSearchParams(location.search).get('plan')));
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsTouched, setTermsTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const selected = PLANS[plan];
  const checkoutStatus = parseCheckoutStatus(location.search);

  // Back from Stripe: poll the profile briefly while the webhook
  // lands. The copy below stays at "confirming" until is_premium
  // actually flips on the server.
  useEffect(() => {
    if (checkoutStatus !== 'success' || isPremium) return undefined;
    refreshProfile();
    const timer = setInterval(refreshProfile, 3000);
    const stop = setTimeout(() => clearInterval(timer), 30000);
    return () => { clearInterval(timer); clearTimeout(stop); };
  }, [checkoutStatus, isPremium, refreshProfile]);

  const pay = async (e) => {
    e.preventDefault();
    if (busy) return;
    setTermsTouched(true);
    if (!termsAccepted) return;
    setBusy(true);
    setNote('');
    const result = await startCheckout(plan, { userId: user.id, termsAccepted });
    if (result.ok) {
      window.location.assign(result.url);
      return;
    }
    setNote(billingFailureMessage(result));
    setBusy(false);
  };

  const manageBilling = async () => {
    if (busy) return;
    setBusy(true);
    setNote('');
    const result = await openBillingPortal();
    if (result.ok) {
      window.location.assign(result.url);
      return;
    }
    setNote(portalFailureMessage(result));
    setBusy(false);
  };

  if (checkoutStatus === 'success') {
    return (
      <main className="page auth-page">
        <Link to="/premium" className="back-link">‹ Premium</Link>
        <h1 className="page-title">
          <span className="a">Almost</span> <span className="b">there</span>
        </h1>
        {isPremium ? (
          <>
            <p className="meta auth-sub">
              Premium is confirmed and every series is open. Go learn something delicious.
            </p>
            <Link to="/" className="btn btn-primary form-submit">Browse the library</Link>
          </>
        ) : (
          <>
            <p className="meta auth-sub">
              Payment received, thank you. We are confirming your Premium access now, it may
              take a moment. This page updates on its own once confirmation lands.
            </p>
            <button
              type="button"
              className="btn btn-primary form-submit"
              onClick={() => refreshProfile()}
            >
              Check again
            </button>
            <p className="meta auth-fine">
              Still not open after a minute? Refresh the page, then check{' '}
              <Link to="/settings" className="text-link">Settings</Link>. If it stays stuck,
              contact support and keep your Stripe receipt handy. Do not pay twice.
            </p>
          </>
        )}
      </main>
    );
  }

  return (
    <main className="page auth-page">
      <Link to="/premium" className="back-link">‹ Premium</Link>
      <h1 className="page-title">
        <span className="a">Unlock</span> <span className="b">everything</span>
      </h1>
      <p className="meta auth-sub">
        You will finish on Stripe's secure checkout. Vine45 never sees your card number.
      </p>

      {checkoutStatus === 'cancel' && (
        <p className="billing-banner" role="status">
          Checkout cancelled, no charge was made. Pick a plan whenever you are ready.
        </p>
      )}

      <div className="plan-toggle" role="group" aria-label="Billing period">
        {Object.values(PLANS).map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={plan === option.id}
            className={plan === option.id ? 'on' : ''}
            onClick={() => setPlan(option.id)}
          >
            {option.label} · {option.price}/{option.per}
            {option.isPlaceholder ? ' (placeholder)' : ''}
          </button>
        ))}
      </div>

      <div className="order-summary">
        <div className="order-row">
          <span>V45 Premium, {selected.label.toLowerCase()}</span>
          <span>{selected.price}/{selected.per}</span>
        </div>
        <div className="order-row muted-row">
          <span>7-day free trial, full Premium</span>
          <span>Cancel anytime</span>
        </div>
        <div className="order-row order-total">
          <span>Due today</span>
          <span>$0</span>
        </div>
        <div className="order-row muted-row">
          <span>After 7 days</span>
          <span>{selected.price}/{selected.per}</span>
        </div>
      </div>
      <p className="meta billing-tax-note">
        {selected.isPlaceholder
          ? 'This is a placeholder price while final pricing is set. '
          : ''}
        Your card is collected now and charged when the trial ends. Cancel before
        day 7 and you pay nothing. Taxes may be added depending on where you live.
        Your plan renews automatically each {selected.per} until you cancel, and you
        keep access until the period you paid for ends.
      </p>

      {!session ? (
        <>
          <Link to="/signup" className="btn btn-primary form-submit">
            Create a free account first
          </Link>
          <p className="meta auth-fine">
            Premium attaches to your account, so it follows your progress.
            Already have one? <Link to="/signin" state={{ from: '/checkout' }} className="text-link">Sign in</Link>, then
            come back here.
          </p>
        </>
      ) : isPremium ? (
        <>
          <p className="meta auth-sub">You already have Premium, every series is open.</p>
          <button
            type="button"
            className="btn btn-primary form-submit"
            onClick={manageBilling}
            disabled={busy}
          >
            {busy ? 'Opening billing…' : 'Manage billing'}
          </button>
          {note && <p className="billing-banner" role="status">{note}</p>}
        </>
      ) : (
        <form className="form" onSubmit={pay} noValidate>
          <label className="terms-check">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
            />
            <span>
              I agree to the <Link to="/terms" className="text-link">Terms</Link>, including
              automatic renewal until I cancel.
            </span>
          </label>
          {termsTouched && !termsAccepted && (
            <p className="field-error" role="alert">
              Please tick the box to agree to the Terms before checkout.
            </p>
          )}
          {note && <p className="billing-banner" role="status">{note}</p>}
          <button type="submit" className="btn btn-primary form-submit" disabled={busy}>
            <IconLock /> {busy ? 'Opening secure checkout…' : `Continue to secure checkout`}
          </button>
        </form>
      )}

      <p className="meta auth-fine">
        Payments are processed by Stripe. See <Link to="/terms" className="text-link">Terms</Link>{' '}
        and <Link to="/privacy" className="text-link">Privacy Policy</Link>.
      </p>
    </main>
  );
}
