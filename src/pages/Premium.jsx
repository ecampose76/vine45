import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IconCheck, IconChevronDown, IconLock } from '../components/icons.jsx';
import { FAQS } from '../data/content.js';
import {
  PLANS,
  billingFailureMessage,
  normalizePlan,
  openBillingPortal,
  parseCheckoutStatus,
  portalFailureMessage,
  startCheckout,
} from '../lib/billing.js';
import { loadPurchaseIntent, replacePurchaseIntent, savePurchaseIntent } from '../lib/intent.js';
import { useAuth } from '../state/auth.js';

function formatDate(iso) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

// Premium page + paywall destination. Quiet by design. Most courses
// are Premium; the free courses are open in full to everyone
// (2026-12-27). Prices are display values from content.js, the real
// charge is set in Stripe.
//
// Since the 2026-12-22 signup audit this page is also the checkout
// step: plan toggle, order summary, Terms checkbox, and the button
// that opens Stripe all live here, so the plan is picked once and the
// pitch is made once. /checkout survives only as the address Stripe
// sends people back to. A signed-out visitor's plan and course are
// saved as purchase intent before signup, and Sign Up returns them
// here with the plan preselected.
export default function Premium() {
  const {
    isPremium, session, user, refreshProfile,
    loading: authLoading, profileLoading, profileError, billing,
  } = useAuth();
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState(null);
  const [plan, setPlan] = useState(() => {
    const fromUrl = new URLSearchParams(location.search).get('plan');
    if (fromUrl) return normalizePlan(fromUrl);
    if (location.state?.plan) return normalizePlan(location.state.plan);
    const intent = loadPurchaseIntent();
    return intent?.plan ? normalizePlan(intent.plan) : 'monthly';
  });
  // A plan change in the URL while this page is open (a cancel return,
  // a shared link) is re-read, not frozen at mount (finding 33).
  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get('plan');
    if (fromUrl) setPlan(normalizePlan(fromUrl));
  }, [location.search]);
  const [portalBusy, setPortalBusy] = useState(false);
  const [portalNote, setPortalNote] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsTouched, setTermsTouched] = useState(false);
  const [payBusy, setPayBusy] = useState(false);
  const [payNote, setPayNote] = useState('');
  const faqs = FAQS.filter((f) => /Premium|cancel/i.test(f.q));
  const checkoutStatus = parseCheckoutStatus(location.search);
  const selected = PLANS[plan];
  const intentCourse = location.state?.courseId
    ? { courseId: location.state.courseId, courseTitle: location.state.courseTitle }
    : (() => {
        const intent = loadPurchaseIntent();
        return intent?.courseId
          ? { courseId: intent.courseId, courseTitle: intent.courseTitle }
          : null;
      })();
  // The course this visit arrived from, kept apart from the stored
  // intent: a new payment attempt attaches only this course, never
  // one left over from an earlier attempt (finding 33).
  const navCourse = location.state?.courseId
    ? { courseId: location.state.courseId, courseTitle: location.state.courseTitle }
    : null;
  const returning = Boolean(billing?.hasPriorSubscription);
  const trialing = billing?.subscriptionStatus === 'trialing';
  const periodEndLabel = formatDate(billing?.currentPeriodEnd);
  const cancelledButActive = isPremium && billing?.cancelAtPeriodEnd;

  // Back from Stripe with a success flag: the webhook may still be on
  // its way, so re-read the profile a few times. We only say Premium
  // is on once the profile itself says so. Poll for 90 seconds: the
  // copy promises a minute, and the old 30-second stop left slow
  // webhooks stranded on a screen that would never flip (finding 16).
  useEffect(() => {
    if (checkoutStatus !== 'success' || isPremium) return undefined;
    refreshProfile();
    const timer = setInterval(refreshProfile, 3000);
    const stop = setTimeout(() => clearInterval(timer), 90000);
    return () => { clearInterval(timer); clearTimeout(stop); };
  }, [checkoutStatus, isPremium, refreshProfile]);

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

  const pay = async (e) => {
    e.preventDefault();
    if (payBusy) return;
    setTermsTouched(true);
    if (!termsAccepted) return;
    setPayBusy(true);
    setPayNote('');
    // Keep the course attached to the intent so the confirmation page
    // can send the new member straight back to it after Stripe. The
    // intent is replaced, not merged: only the course from this
    // visit's navigation rides along, never a stale one (finding 33).
    replacePurchaseIntent({
      plan,
      courseId: navCourse?.courseId ?? null,
      courseTitle: navCourse?.courseTitle ?? null,
    });
    const result = await startCheckout(plan, { userId: user.id, termsAccepted });
    if (result.ok) {
      window.location.assign(result.url);
      return;
    }
    setPayNote(billingFailureMessage(result));
    setPayBusy(false);
  };

  const rememberIntent = () => {
    savePurchaseIntent({
      plan,
      courseId: intentCourse?.courseId ?? null,
      courseTitle: intentCourse?.courseTitle ?? null,
    });
  };

  if (authLoading) return <main className="page"><p className="meta">Loading your account…</p></main>;

  return (
    <main className="page">
      <h1 className="page-title">Premium</h1>
      <p className="meta auth-sub">
        Explore wine without limits. Premium opens every course and every lesson in
        the library, ready when you are.
      </p>

      {session && profileError && (
        <p className="billing-banner" role="alert">
          We could not load your account just now, so this page may not show your real plan.{' '}
          <button type="button" className="text-link" onClick={() => refreshProfile()}>
            Try again
          </button>
        </p>
      )}
      {intentCourse && !isPremium && (
        <p className="meta premium-intent-note">
          Premium opens {intentCourse.courseTitle}, including the lesson you were reading.
        </p>
      )}

      {checkoutStatus === 'success' && !isPremium && (
        <p className="billing-banner" role="status">
          Payment received, thank you. We are confirming your Premium access now. It may
          take a moment. If it does not switch on within a minute,{' '}
          <button type="button" className="text-link" onClick={() => refreshProfile()}>
            check again
          </button>{' '}
          or look in Settings.
        </p>
      )}
      {checkoutStatus === 'success' && isPremium && (
        <p className="billing-banner" role="status">
          You are in. Premium is confirmed, and your whole library is open.
        </p>
      )}
      {checkoutStatus === 'cancel' && (
        <p className="billing-banner" role="status">
          Checkout canceled, no charge was made. Premium will be here when you are ready.
        </p>
      )}

      <div className="price-card">
        <div className="plan-toggle" role="group" aria-label="Billing period">
          {Object.values(PLANS).map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={plan === option.id}
              className={plan === option.id ? 'on' : ''}
              onClick={() => setPlan(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="price-line">
          <span className="price">{selected.price}</span>
          <span className="meta">
            /{selected.per}{selected.isPlaceholder ? ' · placeholder price' : ''}
          </span>
        </div>
        <ul className="outcome-list">
          <li><span className="outcome-check"><IconCheck /></span>{trialing
            ? 'You are on your free trial. Your card is charged when it ends, unless you cancel'
            : cancelledButActive
              ? `Your plan is set to end on ${periodEndLabel ?? 'the last day of this period'}. Reactivate in billing to keep it going`
              : isPremium
                ? 'Your plan renews automatically. Cancel anytime in billing'
                : returning
                  ? 'Premium restarts today, the moment you check out. Cancel anytime'
                  : 'Enjoy 7 days of Premium free. Cancel before the trial ends and you will not be charged'}</li>
          <li><span className="outcome-check"><IconCheck /></span>Explore the whole library, from grape varieties and wine regions to winemaking, sparkling wines, and food pairing</li>
          <li><span className="outcome-check"><IconCheck /></span>Listen and follow along with narration and the full lesson text</li>
          <li><span className="outcome-check"><IconCheck /></span>Finish every course with a selling challenge that puts your knowledge to work</li>
        </ul>
        {session && profileLoading ? (
          // The profile is still arriving: showing the free checkout
          // form to a member in this window was the cold-load flash
          // (finding 5). One quiet line until it settles.
          <p className="meta" role="status">Loading your account…</p>
        ) : isPremium ? (
          <>
            {cancelledButActive ? (
              <p className="meta">
                Your Premium runs until {periodEndLabel ?? 'the end of this period'}. Every
                course stays open until then. Changed your mind? Reactivate in billing and
                nothing lapses.
              </p>
            ) : (
              <p className="meta">You are enjoying Premium. Your whole library is open.</p>
            )}
            <button
              type="button"
              className="btn btn-primary form-submit"
              onClick={manageBilling}
              disabled={portalBusy}
            >
              {portalBusy ? 'Opening billing…' : 'Manage billing'}
            </button>
            {portalNote && <p className="meta" role="status">{portalNote}</p>}
            <p className="meta auth-fine">
              Update your card, switch plan, see invoices, reactivate, or cancel in the
              billing portal. Account details live in{' '}
              <Link to="/settings" className="text-link">Settings</Link>.
            </p>
          </>
        ) : session ? (
          <>
            {billing?.hasStripeCustomer && (
              // A card is already on file but Premium is off: the
              // usual reason is a failed payment, and the fix lives in
              // the portal, not in a second purchase (finding 1).
              <div className="order-summary">
                <div className="order-row">
                  <span>Premium is off for this account</span>
                </div>
                <div className="order-row muted-row">
                  <span>
                    If a payment did not go through, update your card to restore Premium.
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-primary form-submit"
                  onClick={manageBilling}
                  disabled={portalBusy}
                >
                  {portalBusy ? 'Opening billing…' : 'Update your card'}
                </button>
                {portalNote && <p className="meta" role="status">{portalNote}</p>}
              </div>
            )}
            <div className="order-summary">
              <div className="order-row">
                <span>Premium, {selected.label.toLowerCase()}</span>
                <span>{selected.price}/{selected.per}</span>
              </div>
              {returning ? (
                <>
                  <div className="order-row muted-row">
                    <span>Welcome back. Your free trial came with your first membership</span>
                    <span>Cancel anytime</span>
                  </div>
                  <div className="order-row order-total">
                    <span>Due today</span>
                    <span>{selected.price}</span>
                  </div>
                  <div className="order-row muted-row">
                    <span>Then</span>
                    <span>{selected.price}/{selected.per}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="order-row muted-row">
                    <span>7-day free trial, every course included</span>
                    <span>Cancel anytime</span>
                  </div>
                  <div className="order-row order-total">
                    <span>Due today</span>
                    <span>$0</span>
                  </div>
                  <div className="order-row muted-row">
                    <span>After the trial</span>
                    <span>{selected.price}/{selected.per}</span>
                  </div>
                </>
              )}
            </div>
            <p className="meta billing-tax-note">
              {selected.isPlaceholder
                ? 'This is a placeholder price while final pricing is set. '
                : ''}
              {returning
                ? `Your card is charged ${selected.price} today. `
                : 'Your card is charged when the trial ends, not before. Cancel before day 7 and you pay nothing. '}
              Taxes may be added depending on where you live.
              Your plan renews automatically each {selected.per} until you cancel, and you
              keep access until the period you paid for ends.
            </p>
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
                  Check the box to agree to the Terms before checkout.
                </p>
              )}
              {payNote && <p className="billing-banner" role="status">{payNote}</p>}
              <button type="submit" className="btn btn-primary form-submit" disabled={payBusy}>
                <IconLock /> {payBusy ? 'Opening secure checkout…' : 'Continue to payment'}
              </button>
            </form>
            <p className="meta auth-fine">
              Have a promo code? You can add it on the payment page.
            </p>
            <p className="meta auth-fine">
              You will finish on Stripe's secure checkout, and Vine45 never sees your card
              number. See <Link to="/terms" className="text-link">Terms</Link>{' '}
              and <Link to="/privacy" className="text-link">Privacy Policy</Link>.
            </p>
          </>
        ) : (
          <>
            <Link
              to="/signup"
              state={{ from: '/premium' }}
              onClick={rememberIntent}
              className="btn btn-primary form-submit"
            >
              Create a free account first
            </Link>
            <p className="meta auth-fine">
              Premium belongs to your account, so it follows your progress.
              Already have one?{' '}
              <Link to="/signin" state={{ from: '/premium' }} onClick={rememberIntent} className="text-link">Sign in</Link>.
            </p>
          </>
        )}
      </div>

      <h2 className="section-title">Common questions</h2>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <div className="faq-item" key={f.q}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={openFaq === i}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <span>{f.q}</span>
              <span className={`faq-chev${openFaq === i ? ' open' : ''}`}><IconChevronDown /></span>
            </button>
            {openFaq === i && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
      <p className="meta" style={{ marginTop: 12 }}>
        Still curious? <Link to="/help" className="text-link">Help &amp; FAQ</Link> has the rest.
      </p>
    </main>
  );
}
