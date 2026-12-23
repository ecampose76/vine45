import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { normalizePlan, parseCheckoutStatus } from '../lib/billing.js';
import { clearPurchaseIntent, loadPurchaseIntent } from '../lib/intent.js';
import { useAuth } from '../state/auth.js';

// /checkout is Stripe's return address and nothing else since the
// 2026-12-22 signup audit merged the plan picker, summary, and Terms
// checkbox into the Premium page. Stripe's success_url and cancel_url
// (built server side in create-checkout) point here, so this page
// confirms, or reports a cancel, and sends the member on. A bare visit
// with no return flag goes straight to Premium.
export default function Checkout() {
  const { isPremium, refreshProfile } = useAuth();
  const location = useLocation();
  // The plan is only carried back to Premium when Stripe's return URL
  // actually brought one (finding 6): defaulting to monthly here used
  // to override a yearly pick the member had already made.
  const planParam = new URLSearchParams(location.search).get('plan');
  const plan = planParam ? normalizePlan(planParam) : null;
  const checkoutStatus = parseCheckoutStatus(location.search);
  const [intent] = useState(() => loadPurchaseIntent());

  // The intent is consumed by arriving here, not by clicking the
  // success button (finding 33): leaving via the tab bar used to keep
  // a stale course attached to some later, unrelated purchase.
  useEffect(() => {
    if (checkoutStatus) clearPurchaseIntent();
  }, [checkoutStatus]);

  // Back from Stripe: poll the profile while the webhook lands.
  // Premium only counts once is_premium flips on the server. 90
  // seconds, matching the "within a minute" copy with room to spare
  // (finding 16).
  useEffect(() => {
    if (checkoutStatus !== 'success' || isPremium) return undefined;
    refreshProfile();
    const timer = setInterval(refreshProfile, 3000);
    const stop = setTimeout(() => clearInterval(timer), 90000);
    return () => { clearInterval(timer); clearTimeout(stop); };
  }, [checkoutStatus, isPremium, refreshProfile]);

  if (!checkoutStatus) {
    return <Navigate to={plan ? `/premium?plan=${plan}` : '/premium'} replace />;
  }

  if (checkoutStatus === 'cancel') {
    return (
      <main className="page auth-page">
        <Link to="/premium" className="back-link">‹ Premium</Link>
        <h1 className="page-title">Checkout cancelled</h1>
        <p className="meta auth-sub">
          No charge was made. Your plan pick is saved, pick up right where you left off
          whenever you are ready.
        </p>
        <Link
          to={plan ? `/premium?plan=${plan}` : '/premium'}
          className="btn btn-primary form-submit"
        >
          Back to Premium
        </Link>
      </main>
    );
  }

  // Success return. If the member arrived from a course, the button
  // takes them back to it now that it is open; otherwise the library.
  const courseTo = intent?.courseId ? `/course/${intent.courseId}` : null;
  const courseLabel = intent?.courseTitle ? `Start ${intent.courseTitle}` : 'Start the series';

  return (
    <main className="page auth-page">
      <Link to="/premium" className="back-link">‹ Premium</Link>
      <h1 className="page-title">{isPremium ? 'Premium is on' : 'Confirming Premium'}</h1>
      {isPremium ? (
        <>
          <p className="meta auth-sub">
            Premium is confirmed. Every series is open.
          </p>
          {courseTo ? (
            <Link to={courseTo} className="btn btn-primary form-submit">
              {courseLabel}
            </Link>
          ) : (
            <Link to="/" className="btn btn-primary form-submit">
              Browse the library
            </Link>
          )}
          {/* Buyers skipped onboarding on the way in (their purchase
              came first); offer it here, where it costs nothing to
              skip (finding 10). */}
          <p className="meta auth-switch">
            New here?{' '}
            <Link to="/onboarding" className="text-link">
              Tell us your level and interests
            </Link>{' '}
            so we can suggest where to start.
          </p>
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
