import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../state/auth.js';
import { IconSearch, IconMenu, IconClose } from './icons.jsx';

// Mobile-first top bar (Netflix pattern): wordmark + page label left,
// search / avatar right. Text links appear on desktop, where the
// floating tab bar is hidden. Below 900px the bar holds only the
// wordmark and a hamburger button (Elias, 2027-01-02: the full row
// truncated the page label to "Cour..."); the label, links, Sign in,
// Premium, search and avatar move into the dropdown panel instead.
const LABELS = [
  [/^\/$/, ''],
  [/^\/welcome/, 'Welcome'],
  [/^\/signin/, 'Sign in'],
  [/^\/signup/, 'Sign up'],
  [/^\/forgot-password/, 'Reset password'],
  [/^\/reset-password/, 'New password'],
  [/^\/onboarding/, 'Getting started'],
  [/^\/courses/, 'Courses'],
  [/^\/path\//, 'Learning path'],
  [/^\/search/, 'Search'],
  // No label on My Vine45: wordmark + avatar + tab bar already say it,
  // and "Vine45 My Vine45" truncated on phones.
  [/^\/my/, ''],
  [/^\/course\/[^/]+\/detail/, 'Course'],
  [/^\/course\//, 'Course'],
  [/^\/premium/, 'Premium'],
  [/^\/checkout/, 'Checkout'],
  [/^\/settings/, 'Settings'],
  [/^\/help/, 'Help'],
  [/^\/about/, 'About'],
  [/^\/terms/, 'Terms'],
  [/^\/privacy/, 'Privacy'],
];

export default function Nav() {
  const { user, session, loading, isPremium, profileLoading } = useAuth();
  const signedOut = !loading && !session;
  const { pathname } = useLocation();
  // An unmatched path is the 404 page, and the label says so
  // (finding 45): it used to fall back to "Home" everywhere.
  const label = LABELS.find(([re]) => re.test(pathname))?.[1] ?? 'Not found';
  // Premium links show to anyone not on Premium, signed in or not
  // (finding 45): signed-in free members are the buyers, and the old
  // signed-out-only gate hid Premium from exactly them. Held while
  // the profile loads so a member never flashes an upsell.
  const showPremiumLinks = !loading && !isPremium && !profileLoading;
  // Home hero runs under the header (Elias, 2026-12-19): the bar is
  // transparent over the poster art at the top of the page and turns
  // solid once the hero has scrolled past, so it stays readable
  // over the rows below.
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  // The panel never survives a navigation: tapping a link closes it
  // (the links also close it directly), and so does any route change
  // from elsewhere, like the tab bar.
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  const closeMenu = () => setMenuOpen(false);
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

  // The welcome page carries its own minimal bar (logo plus one call
  // to action) and no app chrome at all (Elias, 2026-12-31): the
  // global header steps aside there, same as Footer and TabBar do.
  if (pathname === '/welcome') return null;

  // An open menu also turns the bar solid (Elias, 2027-01-02): over
  // the hero the transparent bar left the wordmark sitting on the
  // hero title while the panel below it was solid black.
  return (
    <header className={`topbar${isHome ? ' topbar--overlay' : ''}${isHome && (scrolled || menuOpen) ? ' is-solid' : ''}`}>
      <Link to="/" className="wordmark" aria-label="Vine45 home"><img src="assets/brand/vine45-wordmark-cream.png" alt="" width="560" height="125" /></Link>
      {label && <span className="page-label">{label}</span>}
      <nav className="desk-links" aria-label="Primary">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
        <NavLink to="/courses" className={({ isActive }) => (isActive ? 'active' : '')}>Courses</NavLink>
        <NavLink to="/search" className={({ isActive }) => (isActive ? 'active' : '')}>Search</NavLink>
        <NavLink to="/my" className={({ isActive }) => (isActive ? 'active' : '')}>My Vine45</NavLink>
        {showPremiumLinks && (
          <NavLink to="/premium" className={({ isActive }) => (isActive ? 'active' : '')}>Premium</NavLink>
        )}
      </nav>
      <span className="spacer" />
      {signedOut && (
        <>
          {/* The return path rides along (finding 19), so signing in
              from here lands back on this page. */}
          <Link to="/signin" state={{ from: pathname }} className="nav-signin">Sign in</Link>
          <Link to="/premium" className="nav-premium">Premium</Link>
        </>
      )}
      {!signedOut && session && showPremiumLinks && (
        <Link to="/premium" className="nav-premium">Premium</Link>
      )}
      <Link to="/search" className="icon-btn" aria-label="Search courses">
        <IconSearch />
      </Link>
      {/* The guest avatar steps aside once Sign in / Premium are in the
          bar: at phone widths all five elements do not fit, and a "G"
          circle means nothing to a new visitor. My Vine45 stays one
          tap away in the tab bar and the desktop links. */}
      {!signedOut && (
        <Link to="/my" className="avatar" title={user.name} aria-label="My Vine45">
          {loading ? '·' : user.initial}
        </Link>
      )}
      {/* Hamburger (below 900px only; CSS hides it on desktop). The
          panel is the mobile home for everything the bar no longer
          squeezes in: the nav links, Premium under the same rule as
          the desktop links, and Sign in while signed out. */}
      <button
        type="button"
        className="menu-btn"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <IconClose /> : <IconMenu />}
      </button>
      {menuOpen && (
        <nav id="site-menu" className="menu-panel" aria-label="Menu">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/courses" onClick={closeMenu}>Courses</Link>
          <Link to="/search" onClick={closeMenu}>Search</Link>
          <Link to="/my" onClick={closeMenu}>My Vine45</Link>
          {showPremiumLinks && (
            <Link to="/premium" onClick={closeMenu}>Premium</Link>
          )}
          {signedOut && (
            <Link to="/signin" state={{ from: pathname }} onClick={closeMenu}>Sign in</Link>
          )}
        </nav>
      )}
    </header>
  );
}
