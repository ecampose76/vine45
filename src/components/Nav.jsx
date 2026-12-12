import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../state/auth.js';

export default function Nav() {
  const { user } = useAuth();
  return (
    <header className="nav">
      <Link to="/" className="wordmark">Vine45</Link>
      <NavLink to="/" end className={({ isActive }) => `link${isActive ? ' active' : ''}`}>Home</NavLink>
      <NavLink to="/" className="link hide-sm">Courses</NavLink>
      <NavLink to="/" className="link hide-sm">Regions</NavLink>
      <NavLink to="/" className="link hide-sm">Tasting Labs</NavLink>
      <NavLink to="/" className="link">My List</NavLink>
      <span className="spacer" />
      <span aria-hidden="true" style={{ opacity: 0.9 }}>⌕</span>
      <span className="avatar" title={user.name}>{user.initial}</span>
    </header>
  );
}
