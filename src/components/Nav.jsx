import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../state/auth.js';
import { IconSearch } from './icons.jsx';

// Mobile-first top bar (Netflix pattern): wordmark + page label left,
// search / notifications / avatar right. Text links appear on desktop,
// where the floating tab bar is hidden.
const LABELS = [
  [/^\/$/, 'Home'],
  [/^\/welcome/, 'Welcome'],
  [/^\/signin/, 'Sign in'],
  [/^\/signup/, 'Sign up'],
  [/^\/forgot-password/, 'Reset password'],
  [/^\/reset-password/, 'New password'],
  [/^\/onboarding/, 'Getting started'],
  [/^\/courses/, 'Courses'],
  [/^\/search/, 'Search'],
  // No label on My Vine45: wordmark + avatar + tab bar already say it,
  // and "Vine45 My Vine45" truncated on phones.
  [/^\/my/, ''],
  [/^\/course\/[^/]+\/detail/, 'Series'],
  [/^\/course\//, 'Series'],
  [/^\/premium/, 'Premium'],
  [/^\/checkout/, 'Checkout'],
  [/^\/settings/, 'Settings'],
  [/^\/help/, 'Help'],
  [/^\/about/, 'About'],
  [/^\/terms/, 'Terms'],
  [/^\/privacy/, 'Privacy'],
];

export default function Nav() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();
  const label = LABELS.find(([re]) => re.test(pathname))?.[1] ?? 'Home';

  return (
    <header className="topbar">
      <Link to="/" className="wordmark" aria-label="Vine45 home"><img src="assets/brand/vine45-wordmark-cream.png" alt="" width="560" height="125" /></Link>
      {label && <span className="page-label">{label}</span>}
      <nav className="desk-links" aria-label="Primary">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
        <NavLink to="/courses" className={({ isActive }) => (isActive ? 'active' : '')}>Courses</NavLink>
        <NavLink to="/search" className={({ isActive }) => (isActive ? 'active' : '')}>Search</NavLink>
        <NavLink to="/my" className={({ isActive }) => (isActive ? 'active' : '')}>My Vine45</NavLink>
      </nav>
      <span className="spacer" />
      <Link to="/search" className="icon-btn" aria-label="Search courses">
        <IconSearch />
      </Link>
      <Link to="/my" className="avatar" title={user.name} aria-label="My Vine45">
        {loading ? '·' : user.initial}
      </Link>
    </header>
  );
}
