import { Link, useLocation } from 'react-router-dom';
import { courses } from '../data/catalog.js';

// Full site footer. Compact on mobile (above tab-bar clearance), columns on
// desktop. Hidden on focused flows (auth, onboarding, checkout) and in the
// lesson player, where the fixed action bar owns the bottom of the screen.
// Public category pages (SEO) live at /categories/<slug>/; slugs must
// match seo/generate.mjs slugify().
const slugify = (name) =>
  name.toLowerCase().replaceAll('&', ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const CATEGORIES = [...new Set(courses.map((c) => c.row))];

const HIDDEN = ['/signin', '/signup', '/onboarding', '/checkout', '/forgot-password', '/reset-password'];
const LEARNING_ROUTE = /^\/course\/[^/]+(\/lesson\/[^/]+)?$/;

const COLUMNS = [
  {
    title: 'Courses',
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
      ['My Vine45', '/my'],
    ],
  },
  {
    title: 'Support',
    links: [
      ['Help & FAQ', '/help'],
      ['Settings', '/settings'],
      ['Sign in', '/signin'],
    ],
  },
  {
    title: 'Legal',
    links: [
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
        <p>Wine Education, Simplified.<br />Bridging the gap between curiosity and mastery.</p>
      </div>
      <nav className="footer-cols" aria-label="Footer">
        {COLUMNS.map((col) => (
          <div className="footer-col" key={col.title}>
            <h2 className="footer-col-title">{col.title}</h2>
            {col.links.map(([label, to]) => (
              <Link key={to + label} to={to}>{label}</Link>
            ))}
          </div>
        ))}
      </nav>
      {/* Public course pages (SEO): plain links so search engines can
          crawl from the app into every course page. */}
      <nav className="footer-courses" aria-label="Course pages">
        <h2 className="footer-col-title">Courses</h2>
        <div className="footer-course-links">
          {courses.map((c) => (
            <a key={c.id} href={`https://vine45.co/courses/${c.id}/`}>{c.title}</a>
          ))}
        </div>
      </nav>
      <nav className="footer-courses" aria-label="Category pages">
        <h2 className="footer-col-title">Categories</h2>
        <div className="footer-course-links">
          {CATEGORIES.map((name) => (
            <a key={name} href={`https://vine45.co/categories/${slugify(name)}/`}>{name}</a>
          ))}
        </div>
      </nav>
      <p className="footer-legal">© {new Date().getFullYear()} Vine45. Please drink responsibly.</p>
    </footer>
  );
}
