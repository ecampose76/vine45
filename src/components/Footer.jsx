import { Link, useLocation } from 'react-router-dom';

// Full site footer. Compact on mobile (above tab-bar clearance), columns on
// desktop. Hidden on focused flows (auth, onboarding, checkout) and in the
// lesson player, where the fixed action bar owns the bottom of the screen.
const HIDDEN = ['/signin', '/signup', '/onboarding', '/checkout', '/forgot-password', '/reset-password', '/welcome'];
const LEARNING_ROUTE = /^\/course\/[^/]+(\/lesson\/[^/]+)?$/;

const COLUMNS = [
  {
    title: 'Learn',
    links: [
      ['All courses', '/courses'],
      ['Start here', '/course/structure-of-wine/detail'],
      ['Premium', '/premium'],
      ['Search', '/search'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About Vine45', '/about'],
      ['Why Vine45', '/welcome'],
    ],
  },
  {
    title: 'Account',
    links: [
      ['Sign in', '/signin'],
      ['My Vine45', '/my'],
      ['Settings', '/settings'],
    ],
  },
  {
    title: 'Help and legal',
    links: [
      ['Help & FAQ', '/help'],
      ['Terms', '/terms'],
      ['Privacy', '/privacy'],
    ],
  },
];

export default function Footer() {
  const { pathname } = useLocation();
  if (HIDDEN.some((p) => pathname.startsWith(p)) || LEARNING_ROUTE.test(pathname)) return null;
  return (
    <footer className="footer">
      <div className="footer-brand">
        <div className="wordmark"><img src="assets/brand/vine45-wordmark-cream.png" alt="Vine45" width="560" height="125" /></div>
        <p>Wine Education, Simplified.<br />Wine education for people who sell wine.</p>
      </div>
      <nav className="footer-cols" aria-label="Footer">
        {COLUMNS.map((col) => (
          <div className="footer-col" key={col.title}>
            <h2 className="footer-col-title">{col.title}</h2>
            {col.links.map(([label, to]) => (
              // The footer Sign in carries the return path too
              // (finding 19), same as the header.
              <Link key={to + label} to={to} state={to === '/signin' ? { from: pathname } : undefined}>
                {label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <p className="footer-legal">© {new Date().getFullYear()} Vine45. Please drink responsibly.</p>
    </footer>
  );
}
