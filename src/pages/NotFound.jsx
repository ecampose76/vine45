import { Link } from 'react-router-dom';
import { IconPlay } from '../components/icons.jsx';

// On-brand 404.
export default function NotFound() {
  return (
    <main className="page notfound">
      <div className="notfound-code">
        <span className="a">4</span>
        <span className="b">0</span>
        <span className="a">4</span>
      </div>
      <h1 className="page-title">
        <span className="a">This bottle</span> <span className="b">is empty</span>
      </h1>
      <p className="meta auth-sub">The page you’re looking for isn’t in the cellar.</p>
      <div className="detail-cta">
        <Link to="/" className="btn btn-primary">
          <IconPlay /> Take me home
        </Link>
        <Link to="/courses" className="btn btn-translucent">See the courses</Link>
      </div>
    </main>
  );
}
