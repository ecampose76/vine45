import { Link } from 'react-router-dom';

// On-brand 404.
export default function NotFound() {
  return (
    <main className="page notfound">
      <div className="notfound-code" aria-hidden="true">404</div>
      <h1 className="page-title">This bottle is empty</h1>
      <p className="meta auth-sub">The page you’re looking for isn’t in the cellar.</p>
      <div className="detail-cta">
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
        <Link to="/courses" className="btn btn-translucent">See the courses</Link>
      </div>
    </main>
  );
}
