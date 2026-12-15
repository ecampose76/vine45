import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth.js';
import { PREMIUM_PRICE } from '../data/content.js';

// Account settings — visual state with working toggles. Supabase seam:
// profile fields and notification prefs persist to the profile row;
// password change and sign-out go through supabase.auth.
function Toggle({ label, sub, value, onChange }) {
  return (
    <div className="setting-row">
      <div>
        <div className="setting-label">{label}</div>
        {sub && <div className="setting-sub">{sub}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={label}
        className={`toggle${value ? ' on' : ''}`}
        onClick={() => onChange(!value)}
      >
        <span className="toggle-knob" />
      </button>
    </div>
  );
}

export default function Settings() {
  const { user, isPremium, signOut } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState('you@example.com');
  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState({ reminders: true, newCourses: true, offers: false });

  const save = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <main className="page">
      <h1 className="page-title">
        <span className="a">Account</span> <span className="b">settings</span>
      </h1>

      <section className="settings-block">
        <h2 className="section-title">Profile</h2>
        <form className="form" onSubmit={save}>
          <label className="field">
            <span>Name</span>
            <input type="text" value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} />
          </label>
          <label className="field">
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setSaved(false); }} />
          </label>
          <button type="submit" className="btn btn-violet">
            {saved ? 'Saved' : 'Save changes'}
          </button>
        </form>
      </section>

      <section className="settings-block">
        <h2 className="section-title">Plan</h2>
        <div className="setting-row">
          <div>
            <div className="setting-label">{isPremium ? 'V45 Premium' : 'Free plan'}</div>
            <div className="setting-sub">
              {isPremium ? `${PREMIUM_PRICE}/month · renews monthly` : 'Browse free — Premium unlocks every lesson'}
            </div>
          </div>
          <Link to="/premium" className="btn btn-ghost btn-small">
            {isPremium ? 'Manage' : 'Go Premium'}
          </Link>
        </div>
      </section>

      <section className="settings-block">
        <h2 className="section-title">Notifications</h2>
        <Toggle
          label="Learning reminders"
          sub="A gentle nudge to keep your streak"
          value={prefs.reminders}
          onChange={(v) => setPrefs({ ...prefs, reminders: v })}
        />
        <Toggle
          label="New courses"
          sub="First taste of every new course"
          value={prefs.newCourses}
          onChange={(v) => setPrefs({ ...prefs, newCourses: v })}
        />
        <Toggle
          label="Offers"
          sub="Premium deals, rarely"
          value={prefs.offers}
          onChange={(v) => setPrefs({ ...prefs, offers: v })}
        />
      </section>

      <section className="settings-block">
        <h2 className="section-title">Security</h2>
        <div className="setting-row">
          <div>
            <div className="setting-label">Password</div>
            <div className="setting-sub">Managed by your Vine45 account</div>
          </div>
          <button type="button" className="btn btn-ghost btn-small">Change</button>
        </div>
        <button
          type="button"
          className="btn btn-translucent form-submit"
          onClick={async () => { await signOut?.(); navigate('/welcome'); }}
        >
          Sign out
        </button>
      </section>
    </main>
  );
}
