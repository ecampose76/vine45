import { useEffect, useState } from 'react';
import ScrollRow from '../components/ScrollRow.jsx';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IconChevronDown } from '../components/icons.jsx';
import { getAllCourses } from '../data/service.js';
import { FAQS, PREMIUM_PRICE } from '../data/content.js';

// Logged-out front door (/welcome). Home stays the default route until
// Elias decides otherwise; this is linked from the footer and My Vine45.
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
        <div className="content">
          <h1 className="two-tone">Wine Education, Simplified.</h1>
          <div className="kicker">Stop guessing at the wine list.</div>
          <p className="meta landing-audience">
            Built professionals-first, for servers, bartenders, sommeliers, and wine
            reps who need a good answer before the guest decides. Wine lovers are
            welcome too.
          </p>
          <div className="actions">
            <Link to="/signup" className="btn btn-primary">Start learning</Link>
            <Link to="/courses" className="btn btn-translucent">See the courses</Link>
          </div>
        </div>
      </section>

      <section className="row-section">
        <div className="row-title">Start here</div>
        <ScrollRow>
          {featured.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </ScrollRow>
      </section>

      <section className="page">
        <h2 className="section-title">How it works on a shift</h2>
        <div className="step-card">
          <div className="step-title">Start with tannin, not a textbook</div>
          <p>
            Take the Tannin lesson in The Structure of Wine. Five minutes of reading,
            or listening with the text following along, and you know what tannin
            feels like in the glass, why it matters with a fatty cut of meat, and how
            to explain it without wine-speak. Near the end of the course there is a
            quick check, so you find out what actually stuck.
          </p>
        </div>
        <div className="step-card" style={{ maxWidth: 640, marginTop: 10 }}>
          <div className="step-title">Leave with a line you can say</div>
          <p>
            Every course ends at the table. For a guest eyeing a Cabernet with their steak,
            that can sound like: &ldquo;This one is firm enough to stand up to the
            fat in the steak, and it softens as it sits in the glass.&rdquo; No
            lecture, just a reason to order it.
          </p>
        </div>
        <div className="instructor-card founder-card" style={{ marginTop: 10 }}>
          <SafeImage
            className="avatar founder-photo"
            src="assets/elias-campos.jpg"
            alt="Elias Campos"
            fallbackTitle="EC"
          />
          <div>
            <div className="step-title">Elias Campos</div>
            <p className="founder-role">Founder of Vine45</p>
            <p>
              Fifteen years on restaurant floors, watching good servers freeze when a
              guest asked one question too many. Vine45 is the training I always
              wanted before a shift.{' '}
              <Link to="/about" className="text-link">More about why I built it</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <div className="premium-teaser">
          <div>
            <div className="step-title">Premium</div>
            <p>
              Premium opens every course in the library. Try it free for 7 days,
              then {PREMIUM_PRICE}/month. Start with The Structure of Wine for the
              foundation, or go straight to the grape on your list tonight.
            </p>
          </div>
          <Link to="/premium" className="btn btn-ghost">Start free trial</Link>
        </div>
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <h2 className="section-title">Common questions</h2>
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
