import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import { IconPlay, IconBook, IconCheck, IconAward, IconChevronDown } from '../components/icons.jsx';
import { getAllCourses } from '../data/service.js';
import { FAQS, PREMIUM_PRICE } from '../data/content.js';

// Logged-out front door (/welcome). Home stays the default route until
// Elias decides otherwise; this is linked from the footer and My Vine45.
const STEPS = [
  { Icon: IconBook, title: 'Read & watch', text: 'Short lessons, reading-first, video where it helps.' },
  { Icon: IconCheck, title: 'Check yourself', text: 'A quick quiz closes every module.' },
  { Icon: IconAward, title: 'Earn the certificate', text: 'Finish a course, keep the proof.' },
];

export default function Landing() {
  const [courses, setCourses] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    getAllCourses().then(setCourses);
  }, []);

  const featured = courses.filter((c) =>
    ['basics-of-wine', 'bordeaux-left-bank', 'grape-varieties', 'food-wine-pairing'].includes(c.id),
  );

  return (
    <main>
      <section className="billboard landing-hero">
        <img className="hero" src="assets/hero-bordeaux.jpg" alt="" />
        <div className="shade" />
        <span className="poster-mark" aria-hidden="true">Vine45</span>
        <div className="content">
          <h1 className="two-tone">
            <span className="a">Wine Education,</span>{' '}
            <span className="b">Simplified.</span>
          </h1>
          <div className="kicker">Mini courses for wine lovers &amp; professionals</div>
          <div className="actions">
            <Link to="/signup" className="btn btn-primary">
              <IconPlay /> Start free
            </Link>
            <Link to="/courses" className="btn btn-translucent">
              Browse courses
            </Link>
          </div>
        </div>
      </section>

      <section className="row-section">
        <div className="row-title">
          Start <span className="accent-v">here</span>
        </div>
        <div className="row-scroll">
          {featured.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      <section className="page">
        <h2 className="section-title">
          How it <span className="accent-y">works</span>
        </h2>
        <div className="step-grid">
          {STEPS.map(({ Icon, title, text }) => (
            <div className="step-card" key={title}>
              <span className="step-icon"><Icon /></span>
              <div className="step-title">{title}</div>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <div className="premium-teaser">
          <div>
            <div className="step-title">
              V45 <span className="accent-y">Premium</span>
            </div>
            <p>Every course in the catalog, one quiet price — {PREMIUM_PRICE}/month. The free course stays free.</p>
          </div>
          <Link to="/premium" className="btn btn-ghost">See Premium</Link>
        </div>
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <h2 className="section-title">
          Questions, <span className="accent-v">answered</span>
        </h2>
        <div className="faq-list">
          {FAQS.slice(0, 3).map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button
                type="button"
                className="faq-q"
                aria-expanded={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{f.q}</span>
                <span className={`faq-chev${openFaq === i ? ' open' : ''}`}><IconChevronDown /></span>
              </button>
              {openFaq === i && <p className="faq-a">{f.a}</p>}
            </div>
          ))}
        </div>
        <p className="meta" style={{ marginTop: 12 }}>
          More in <Link to="/help" className="text-link">Help &amp; FAQ</Link>
        </p>
      </section>
    </main>
  );
}
