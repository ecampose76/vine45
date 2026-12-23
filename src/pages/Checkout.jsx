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
  const plan = normalizePlan(new URLSearchParams(location.search).get('plan'));
  const checkoutStatus = parseCheckoutStatus(location.search);
  const [intent] = useState(() => loadPurchaseIntent());

  // Back from Stripe: poll the profile briefly while the webhook
  // lands. Premium only counts once is_premium flips on the server.
  useEffect(() => {
    if (checkoutStatus !== 'success' || isPremium) return undefined;
    refreshProfile();
    const timer = setInterval(refreshProfile, 3000);
    const stop = setTimeout(() => clearInterval(timer), 30000);
    return () => { clearInterval(timer); clearTimeout(stop); };
  }, [checkoutStatus, isPremium, refreshProfile]);

  if (!checkoutStatus) {
    return <Navigate to={`/premium?plan=${plan}`} replace />;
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
        <Link to={`/premium?plan=${plan}`} className="btn btn-primary form-submit">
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
            <Link
              to={courseTo}
              onClick={clearPurchaseIntent}
              className="btn btn-primary form-submit"
            >
              {courseLabel}
            </Link>
          ) : (
            <Link to="/" onClick={clearPurchaseIntent} className="btn btn-primary form-submit">
              Browse the library
            </Link>
          )}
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
