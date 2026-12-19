import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../state/auth.js';
import { IconSearch } from './icons.jsx';

// Mobile-first top bar (Netflix pattern): wordmark + page label left,
// search / notifications / avatar right. Text links appear on desktop,
// where the floating tab bar is hidden.
const LABELS = [
  [/^\/$/, ''],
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
  // Home hero runs under the header (Elias, 2026-12-19): the bar is
  // transparent over the poster art at the top of the page and turns
  // solid once the hero has scrolled past, so it stays readable
  // over the rows below.
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return undefined;
    }
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  return (
    <header className={`topbar${isHome ? ' topbar--overlay' : ''}${isHome && scrolled ? ' is-solid' : ''}`}>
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
