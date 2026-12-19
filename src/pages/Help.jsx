import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconChevronDown } from '../components/icons.jsx';
import { FAQS } from '../data/content.js';

export default function Help() {
  const [open, setOpen] = useState(0);
  return (
    <main className="page">
      <h1 className="page-title">Help &amp; FAQ</h1>
      <p className="meta auth-sub">
        Quick answers below. If you still need help, you can write to{' '}
        <a href="mailto:support@vine45.co" className="text-link">support@vine45.co</a>.
        That inbox is not monitored around the clock yet, so include the email on your
        account and allow some time for a reply.
      </p>
      <div className="faq-list">
        {FAQS.map((f, i) => (
          <div className="faq-item" key={f.q}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{f.q}</span>
              <span className={`faq-chev${open === i ? ' open' : ''}`}><IconChevronDown /></span>
            </button>
            {open === i && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
      <p className="meta" style={{ marginTop: 16 }}>
        Managing your account? <Link to="/settings" className="text-link">Settings</Link> has it.{' '}
        Curious about Premium? <Link to="/premium" className="text-link">Start there</Link>.
      </p>
    </main>
  );
}
