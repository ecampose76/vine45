import { NavLink, useLocation } from 'react-router-dom';
import { IconHome, IconCourses, IconSearch, IconSmile } from './icons.jsx';

// Floating pill bottom tab bar, mobile only (hidden >=900px, top nav
// covers desktop). Netflix-mobile pattern.
const TABS = [
  { to: '/', label: 'Home', Icon: IconHome, end: true },
  { to: '/courses', label: 'Courses', Icon: IconCourses },
  { to: '/search', label: 'Search', Icon: IconSearch },
  { to: '/my', label: 'My Vine45', Icon: IconSmile },
];

export default function TabBar() {
  const { pathname } = useLocation();
  // Focused flows (auth, onboarding, checkout) keep the screen clean.
  // The lesson player replaces the tab bar with its own action bar
  // (Prev / Mark complete / Next), one thumb zone, one job.
  if (['/signin', '/signup', '/onboarding', '/checkout', '/forgot-password', '/reset-password'].some((p) => pathname.startsWith(p))) {
    return null;
  }
  if (/^\/course\/[^/]+(\/lesson\/[^/]+)?$/.test(pathname)) return null;
  // Course pages count as Courses for the active state.
  const activePath = pathname.startsWith('/course/') ? '/courses' : pathname;

  return (
    <nav className="tabbar" aria-label="Primary">
      {TABS.map(({ to, label, Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={activePath === to ? 'active' : ''}
          aria-current={activePath === to ? 'page' : undefined}
        >
          <Icon />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
