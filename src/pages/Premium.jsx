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
import { loadPurchaseIntent, savePurchaseIntent } from '../lib/intent.js';
import { useAuth } from '../state/auth.js';

// Premium page + paywall destination. Quiet by design. All current
// courses are Premium; a free account browses the library. Prices are
// display values from content.js, the real charge is set in Stripe.
//
// Since the 2026-12-22 signup audit this page is also the checkout
// step: plan toggle, order summary, Terms checkbox, and the button
// that opens Stripe all live here, so the plan is picked once and the
// pitch is made once. /checkout survives only as the address Stripe
// sends people back to. A signed-out visitor's plan and course are
// saved as purchase intent before signup, and Sign Up returns them
// here with the plan preselected.
export default function Premium() {
  const { isPremium, session, user, refreshProfile, loading: authLoading } = useAuth();
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState(null);
  const [plan, setPlan] = useState(() => {
    const fromUrl = new URLSearchParams(location.search).get('plan');
    if (fromUrl) return normalizePlan(fromUrl);
    if (location.state?.plan) return normalizePlan(location.state.plan);
    const intent = loadPurchaseIntent();
    return intent?.plan ? normalizePlan(intent.plan) : 'monthly';
  });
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

  // Back from Stripe with a success flag: the webhook may still be on
  // its way, so re-read the profile a few times. We only say Premium
  // is on once the profile itself says so.
  useEffect(() => {
    if (checkoutStatus !== 'success' || isPremium) return undefined;
    refreshProfile();
    const timer = setInterval(refreshProfile, 3000);
    const stop = setTimeout(() => clearInterval(timer), 30000);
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
    // can send the new member straight back to it after Stripe.
    if (intentCourse) {
      savePurchaseIntent({ plan, courseId: intentCourse.courseId, courseTitle: intentCourse.courseTitle });
    } else {
      savePurchaseIntent({ plan });
    }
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

  if (authLoading) return <main className="page"><p className="meta">Loading…</p></main>;

  return (
    <main className="page">
      <h1 className="page-title">V45 Premium</h1>
      <p className="meta auth-sub">
        A free account browses the library. Premium opens every series in it, for one
        monthly or yearly price.
      </p>

      {checkoutStatus === 'success' && !isPremium && (
        <p className="billing-banner" role="status">
          Payment received, thank you. We are confirming your Premium access now, it may take a
          moment. If it does not switch on within a minute, refresh this page or check Settings.
        </p>
      )}
      {checkoutStatus === 'success' && isPremium && (
        <p className="billing-banner" role="status">
          You are in. Premium is confirmed and every series is open.
        </p>
      )}
      {checkoutStatus === 'cancel' && (
        <p className="billing-banner" role="status">
          Checkout cancelled, no charge was made. Premium will be here when you are ready.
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
          <li><span className="outcome-check"><IconCheck /></span>7 days free, full Premium, cancel before day 7 and pay nothing</li>
          <li><span className="outcome-check"><IconCheck /></span>Every series, grapes, regions, winemaking, sparkling</li>
          <li><span className="outcome-check"><IconCheck /></span>Narration and follow along text on the lessons</li>
          <li><span className="outcome-check"><IconCheck /></span>A selling capstone at the end of every series</li>
        </ul>
        {isPremium ? (
          <>
            <p className="meta">You are in. Every series is open, enjoy.</p>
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
              Update your card, switch plan, see invoices, or cancel, all in one place.
              Account details live in <Link to="/settings" className="text-link">Settings</Link>.
            </p>
          </>
        ) : session ? (
          <>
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
              {payNote && <p className="billing-banner" role="status">{payNote}</p>}
              <button type="submit" className="btn btn-primary form-submit" disabled={payBusy}>
                <IconLock /> {payBusy ? 'Opening secure checkout…' : 'Continue to payment'}
              </button>
            </form>
            <p className="meta auth-fine">
              Have a promo code? You will add it on the payment page.
            </p>
            <p className="meta auth-fine">
              You will finish on Stripe's secure checkout. Vine45 never sees your card number.
              Payments are processed by Stripe. See <Link to="/terms" className="text-link">Terms</Link>{' '}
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
              Premium attaches to your account, so it follows your progress.
              Already have one? <Link to="/signin" state={{ from: '/premium' }} className="text-link">Sign in</Link>.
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
