import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconCheck, IconChevronDown } from '../components/icons.jsx';
import { FAQS, PREMIUM_PRICE } from '../data/content.js';
import { useAuth } from '../state/auth.js';

// Premium page + paywall destination. Quiet by design. All current
// courses are Premium; a free account browses the library. Price is a
// placeholder from the old vine45.co.
const COMPARE = [
  ['Browse the library & lesson lists', true, true],
  ['Every course, every lesson', false, true],
  ['Grapes, regions, winemaking & sparkling', false, true],
  ['Narration on every lesson', false, true],
  ['Certificates', false, 'Every series'],
  ['New series, the day they land', false, true],
];

function Cell({ value }) {
  if (value === true) return <span className="compare-check"><IconCheck /></span>;
  if (value === false) return <span className="compare-dash">—</span>;
  return <span className="compare-text">{value}</span>;
}

export default function Premium() {
  const { isPremium } = useAuth();
  const [openFaq, setOpenFaq] = useState(null);
  const faqs = FAQS.filter((f) => /Premium|cancel|certificate/i.test(f.q));

  return (
    <main className="page">
      <h1 className="page-title">
        <span className="a">V45</span> <span className="b">Premium</span>
      </h1>
      <p className="meta auth-sub">Every series. One price. No more staring at a wine list hoping.</p>

      <div className="price-card">
        <div className="price-line">
          <span className="price">{PREMIUM_PRICE}</span>
          <span className="meta">/month · placeholder price</span>
        </div>
        <ul className="outcome-list">
          <li><span className="outcome-check"><IconCheck /></span>Every series — grapes, regions, winemaking, sparkling</li>
          <li><span className="outcome-check"><IconCheck /></span>A certificate for every series you finish, proof you did the work</li>
          <li><span className="outcome-check"><IconCheck /></span>Cancel anytime — no calls, no guilt trips</li>
        </ul>
        {isPremium ? (
          <p className="meta">You’re in. Every series is open — enjoy. Manage your plan in <Link to="/settings" className="text-link">Settings</Link>.</p>
        ) : (
          <Link to="/checkout" className="btn btn-primary form-submit">Unlock every series</Link>
        )}
        <p className="meta auth-fine">Not ready? Browse the library first — Premium will wait.</p>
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
