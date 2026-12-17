import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IconCheck, IconChevronDown } from '../components/icons.jsx';
import { FAQS } from '../data/content.js';
import { PLANS, normalizePlan, openBillingPortal, parseCheckoutStatus, portalFailureMessage } from '../lib/billing.js';
import { useAuth } from '../state/auth.js';

// Premium page + paywall destination. Quiet by design. All current
// courses are Premium; a free account browses the library. Prices are
// display values from content.js, the real charge is set in Stripe.
const COMPARE = [
  ['Browse the library & lesson lists', true, true],
  ['Every course, every lesson', false, true],
  ['Grapes, regions, winemaking & sparkling', false, true],
  ['Narration on every lesson', false, true],
  ['A selling capstone in every series', false, true],
  ['New series, the day they land', false, true],
];

function Cell({ value }) {
  if (value === true) return <span className="compare-check"><IconCheck /></span>;
  if (value === false) return <span className="compare-no">No</span>;
  return <span className="compare-text">{value}</span>;
}

export default function Premium() {
  const { isPremium, session, refreshProfile, loading: authLoading } = useAuth();
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState(null);
  const [plan, setPlan] = useState(() =>
    normalizePlan(new URLSearchParams(location.search).get('plan')));
  const [portalBusy, setPortalBusy] = useState(false);
  const [portalNote, setPortalNote] = useState('');
  const faqs = FAQS.filter((f) => /Premium|cancel/i.test(f.q));
  const checkoutStatus = parseCheckoutStatus(location.search);
  const selected = PLANS[plan];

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

  if (authLoading) return <main className="page"><p className="meta">Loading…</p></main>;

  return (
    <main className="page">
      <h1 className="page-title">
        <span className="a">V45</span> <span className="b">Premium</span>
      </h1>
      <p className="meta auth-sub">Every series. One price. No more staring at a wine list hoping.</p>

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
          <li><span className="outcome-check"><IconCheck /></span>A selling capstone at the end of every series</li>
          <li><span className="outcome-check"><IconCheck /></span>Cancel anytime, no calls, no guilt trips</li>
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
            <Link to={`/checkout?plan=${plan}`} className="btn btn-primary form-submit">
              Start 7-day free trial
            </Link>
            <p className="meta auth-fine">Not ready? Browse the library first, Premium will wait.</p>
          </>
        ) : (
          <>
            <Link to="/signup" className="btn btn-primary form-submit">
              Create a free account first
            </Link>
            <p className="meta auth-fine">
              Premium attaches to your account, so it follows your progress.
              Already have one? <Link to="/signin" state={{ from: '/premium' }} className="text-link">Sign in</Link>.
            </p>
          </>
        )}
      </div>

      <h2 className="section-title">
        Free vs <span className="accent-y">Premium</span>
      </h2>
      <div className="compare" role="table" aria-label="Free versus Premium">
        <div className="compare-row compare-head" role="row">
          <span role="columnheader"></span>
          <span role="columnheader">Free</span>
          <span role="columnheader" className="compare-premium">Premium</span>
        </div>
        {COMPARE.map(([label, free, premium]) => (
          <div className="compare-row" role="row" key={label}>
            <span role="cell">{label}</span>
            <span role="cell"><Cell value={free} /></span>
            <span role="cell"><Cell value={premium} /></span>
          </div>
        ))}
      </div>

      <h2 className="section-title">
        Questions, <span className="accent-v">answered</span>
      </h2>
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
