import { Link } from 'react-router-dom';
import { IconCard, IconLock } from '../components/icons.jsx';
import { PREMIUM_PRICE } from '../data/content.js';

// Checkout placeholder — visual only, no payment is taken. Stripe seam:
// this form becomes a Stripe Payment Element / hosted checkout redirect.
export default function Checkout() {
  return (
    <main className="page auth-page">
      <Link to="/premium" className="back-link">‹ Premium</Link>
      <h1 className="page-title">
        <span className="a">Unlock</span> <span className="b">everything</span>
      </h1>
      <p className="meta auth-sub">Demo checkout — no card is charged.</p>

      <div className="order-summary">
        <div className="order-row">
          <span>V45 Premium</span>
          <span>{PREMIUM_PRICE}/month</span>
        </div>
        <div className="order-row muted-row">
          <span>Every course, every certificate</span>
          <span>Cancel anytime</span>
        </div>
        <div className="order-row order-total">
          <span>Due today</span>
          <span>{PREMIUM_PRICE}</span>
        </div>
      </div>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <label className="field">
          <span>Name on card</span>
          <input type="text" autoComplete="cc-name" placeholder="Your name" disabled />
        </label>
        <label className="field">
          <span>Card number</span>
          <span className="field-wrap">
            <input type="text" inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242" disabled />
            <span className="field-eye" aria-hidden="true"><IconCard /></span>
          </span>
        </label>
        <div className="field-row">
          <label className="field">
            <span>Expiry</span>
            <input type="text" inputMode="numeric" autoComplete="cc-exp" placeholder="MM / YY" disabled />
          </label>
          <label className="field">
            <span>CVC</span>
            <input type="text" inputMode="numeric" autoComplete="cc-csc" placeholder="123" disabled />
          </label>
        </div>
        <button type="submit" className="btn btn-primary form-submit" disabled>
          <IconLock /> Pay {PREMIUM_PRICE} — demo only
        </button>
      </form>

      <p className="meta auth-fine">
        This checkout is a placeholder — no card is collected or charged here. Real payments arrive with Stripe.
        See <Link to="/terms" className="text-link">Terms</Link>.
      </p>
    </main>
  );
}
