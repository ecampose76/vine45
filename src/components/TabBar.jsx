import { NavLink, useLocation } from 'react-router-dom';
import { IconHome, IconCourses, IconSearch, IconSmile } from './icons.jsx';

// Floating pill bottom tab bar, mobile only (hidden >=900px, top nav
// covers desktop). Netflix-mobile pattern.
//
// `inFlow` renders the same pill in the document flow instead of
// floating: the lesson page places it at the very bottom of the
// lesson, under the Prev / Mark complete / Next action bar, so a
// reader can leave without scrolling back to the top (Elias,
// 2026-12-28). Same destinations, same active-state logic.
const TABS = [
  { to: '/', label: 'Home', Icon: IconHome, end: true },
  { to: '/courses', label: 'Courses', Icon: IconCourses },
  { to: '/search', label: 'Search', Icon: IconSearch },
  { to: '/my', label: 'My Vine45', Icon: IconSmile },
];

export default function TabBar({ inFlow = false }) {
  const { pathname } = useLocation();
  if (!inFlow) {
    // Focused flows (auth, onboarding, checkout) keep the screen clean.
    // Course and lesson pages hide the floating pill: the lesson's own
    // action bar owns the thumb zone, and the in-flow pill at the
    // bottom of the lesson (rendered by CoursePage) covers leaving.
    if (['/signin', '/signup', '/onboarding', '/checkout', '/forgot-password', '/reset-password', '/welcome'].some((p) => pathname.startsWith(p))) {
      return null;
    }
    if (/^\/course\/[^/]+(\/lesson\/[^/]+)?$/.test(pathname)) return null;
  }
  // Course pages count as Courses for the active state.
  const activePath = pathname.startsWith('/course/') ? '/courses' : pathname;

  return (
    <nav className={`tabbar${inFlow ? ' tabbar--inflow' : ''}`} aria-label="Primary">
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
