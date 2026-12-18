import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IconPlay, IconBook, IconCheck, IconTarget, IconChevronDown } from '../components/icons.jsx';
import { getAllCourses } from '../data/service.js';
import { FAQS, PREMIUM_PRICE } from '../data/content.js';

// Logged-out front door (/welcome). Home stays the default route until
// Elias decides otherwise; this is linked from the footer and My Vine45.
const STEPS = [
  { Icon: IconBook, title: 'Learn in minutes', text: 'Short, sharp lessons that fit a coffee break, and actually stick.' },
  { Icon: IconCheck, title: 'Prove it to yourself', text: 'Quick checks after each module, so the knowledge is yours, not just familiar.' },
  { Icon: IconTarget, title: 'Sell with confidence', text: 'Every series ends at the table, with words you can use on your next shift.' },
];

export default function Landing() {
  const [courses, setCourses] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    getAllCourses().then(setCourses);
  }, []);

  // "Start here" order is the list order (not catalog order): Structure
  // leads when it exists, so the gentle sequence starts there. Ids not yet
  // in the catalog simply drop out.
  const featured = ['structure-of-wine', 'the-grapevine', 'cabernet-sauvignon', 'napa-valley', 'sparkling-wines']
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <main>
      <section className="billboard landing-hero">
        <SafeImage
          className="hero"
          src="assets/hero-bordeaux.jpg"
          alt="Bordeaux vineyard"
          fallbackTitle="Wine Education, Simplified."
          loading="eager"
          fetchPriority="high"
        />
        <div className="shade" />
        <span className="poster-mark" aria-hidden="true">Vine45</span>
        <div className="content">
          <h1 className="two-tone">
            <span className="a">Wine Education,</span>{' '}
            <span className="b">Simplified.</span>
          </h1>
          <div className="kicker">Stop guessing at the wine list.</div>
          <p className="meta landing-audience">
            Built for servers, bartenders, sommeliers, and wine reps, and anyone who simply loves wine.
          </p>
          <div className="actions">
            <Link to="/signup" className="btn btn-primary">
              <IconPlay /> Start learning
            </Link>
            <Link to="/courses" className="btn btn-translucent">
              See the courses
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
          Why it <span className="accent-y">works</span>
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
            <p>Every course. One price. No more staring at a wine list hoping. {PREMIUM_PRICE}/month.</p>
          </div>
          <Link to="/premium" className="btn btn-ghost">Unlock everything</Link>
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
          Still curious? <Link to="/help" className="text-link">Help &amp; FAQ</Link> has the rest.
        </p>
      </section>
    </main>
  );
}
