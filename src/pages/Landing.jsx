import { useState } from 'react';
import ScrollRow from '../components/ScrollRow.jsx';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IconChevronDown } from '../components/icons.jsx';
import { getFreeCoursesSync, grapeOfMonth } from '../data/service.js';
import { FAQS, PREMIUM_PRICE_MONTHLY, PREMIUM_PRICE_YEARLY } from '../data/content.js';

// Logged-out front door (/welcome). Home stays the default route until
// Elias decides otherwise; this is linked from the footer and My Vine45.
// Copy rewritten 2026-12-31 at Elias's direction: a conversion page,
// outcome first, proof from a free course, then the price.
export default function Landing() {
  const [openFaq, setOpenFaq] = useState(null);

  // The showcase row is the free set itself (Elias, 2026-12-31): what a
  // visitor can open right now, in the free row's order.
  const featured = getFreeCoursesSync();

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
          <p className="meta landing-audience">
            Vine45 turns the wine list into the easiest part of your shift. Short
            lessons on the grapes, regions, and pairings guests actually ask about,
            and every course ends with the words to say at the table. Built for
            people who sell wine, and for anyone who wants to order it like they do.
          </p>
          <div className="actions">
            <Link to="/" className="btn btn-primary">Start a free course</Link>
            <Link to="/premium" className="btn btn-translucent">See Premium</Link>
          </div>
        </div>
      </section>

      <section className="row-section">
        <div className="row-title">Free courses</div>
        <ScrollRow>
          {featured.map((c) => (
            <CourseCard
              key={c.id}
              course={c}
              showTitle
              titleOverride={c.id === grapeOfMonth.courseId ? grapeOfMonth.title : undefined}
            />
          ))}
        </ScrollRow>
      </section>

      <section className="page">
        <h2 className="section-title">Five minutes before the shift</h2>
        <div className="step-card">
          <div className="step-title">Learn one thing well</div>
          <p>
            Open Tannic and Structured Reds in Red Wine. Five minutes of reading,
            or listen while the text follows along, and you know what tannin does
            to a fatty cut of meat, and how to explain it without wine-speak.
          </p>
        </div>
        <div className="step-card" style={{ maxWidth: 640, marginTop: 10 }}>
          <div className="step-title">Check what stuck</div>
          <p>
            A quick check near the end of every course shows you what actually
            landed, before a guest tests it for you.
          </p>
        </div>
        <div className="step-card" style={{ maxWidth: 640, marginTop: 10 }}>
          <div className="step-title">Say it at the table</div>
          <p>
            Every course ends with a lesson that turns knowledge into a sentence.
            For a guest eyeing a Cabernet with their steak, that can sound like:
            &ldquo;This one is firm enough to stand up to the fat in the steak, and
            it softens as it sits in the glass.&rdquo; A reason to order it, in
            words a guest understands.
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
              guest asked one question too many. I built Vine45 to be the training I
              wanted before those shifts.{' '}
              <Link to="/about" className="text-link">More about why I built it</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <div className="premium-teaser">
          <div>
            <div className="step-title">Premium opens all of it</div>
            <p>
              Every grape, every region, every pairing, every course in the library.{' '}
              {PREMIUM_PRICE_MONTHLY} a month, or {PREMIUM_PRICE_YEARLY} a year:
              two months free. Try it free for 7 days. Cancel anytime.
            </p>
          </div>
          <Link to="/premium" className="btn btn-ghost">Start free trial</Link>
        </div>
      </section>

      <section className="page" style={{ paddingTop: 0 }}>
        <h2 className="section-title">Your next shift is coming up</h2>
        <p style={{ maxWidth: 640 }}>
          Spend five minutes with a free course now, and the next wine question is
          the easiest one you answer all night.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          <Link to="/" className="btn btn-primary">Start a free course</Link>
          <Link to="/courses" className="btn btn-ghost">See the courses</Link>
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
