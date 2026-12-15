import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import { IconAward, IconShare, IconDownload } from '../components/icons.jsx';
import { getAllCourses, getCourse } from '../data/service.js';
import { useAuth } from '../state/auth.js';
import NotFound from './NotFound.jsx';

// Completion celebration + certificate. Share/download are visual until
// certificates are generated server-side.
export default function Certificate() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [next, setNext] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    getCourse(courseId ?? 'cabernet-sauvignon').then((c) => {
      if (c) setCourse(c);
      else setNotFound(true);
    });
    getAllCourses().then((all) =>
      setNext(all.filter((c) => c.id !== (courseId ?? 'cabernet-sauvignon')).slice(0, 6)),
    );
  }, [courseId]);

  if (notFound) return <NotFound />;
  if (!course) return <main className="course-header">Loading…</main>;

  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <main>
      <div className="page">
        <h1 className="page-title">
          <span className="a">You</span> <span className="b">did it.</span>
        </h1>
        <p className="meta auth-sub">Nicely done, {user.name}. That knowledge is yours now — here’s the proof.</p>

        <div className="certificate">
          <span className="cert-mark">Vine45</span>
          <span className="cert-icon"><IconAward /></span>
          <div className="cert-label">CERTIFICATE OF COMPLETION</div>
          <div className="cert-name">{user.name}</div>
          <p className="cert-text">has completed</p>
          <div className="cert-course">{course.title}</div>
          <div className="cert-meta">{date} · Vine45 — Wine Education, Simplified.</div>
        </div>

        <div className="cert-actions">
          <button type="button" className="btn btn-primary"><IconShare /> Share</button>
          <button type="button" className="btn btn-translucent"><IconDownload /> Download</button>
        </div>
        <p className="meta auth-fine">Demo certificate for now — sharing and downloads arrive soon.</p>
      </div>

      <section className="row-section">
        <div className="row-title">
          Keep <span className="accent-v">going</span>
        </div>
        <div className="row-scroll">
          {next.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      <div className="page">
        <Link to="/my" className="text-link">Back to My Vine45</Link>
      </div>
    </main>
  );
}
