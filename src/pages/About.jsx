import { Link } from 'react-router-dom';
import { IconPlay } from '../components/icons.jsx';

// About — placeholder story, final structure and tone.
export default function About() {
  return (
    <main>
      <section className="detail-hero about-hero">
        <img src="assets/barrels.jpg" alt="" />
        <div className="shade" />
        <div className="detail-hero-content">
          <h1 className="two-tone">
            <span className="a">Wine Education,</span>{' '}
            <span className="b">Simplified.</span>
          </h1>
          <div className="kicker">Bridging the gap between curiosity and mastery</div>
        </div>
      </section>

      <section className="page prose">
        <p>
          Wine shouldn’t feel like an exam you didn’t study for. Vine45 turns curiosity into
          confidence — short courses that teach you what’s in your glass, why it tastes that
          way, and how to choose the next bottle like you mean it.
        </p>
        <p>
          New to wine? Start free and learn to taste, read a label, and order without the knot
          in your stomach. Work the floor? Learn to sell and serve wine in a way guests
          remember — and come back for.
        </p>
        <p>
          Placeholder — the founder’s note lands here. The short version: Vine45 is built by
          working hospitality people who believe wine knowledge should feel like an invitation,
          never a gate.
        </p>
        <div className="detail-cta">
          <Link to="/signup" className="btn btn-primary">
            <IconPlay /> Start learning free
          </Link>
          <Link to="/courses" className="btn btn-translucent">See the courses</Link>
        </div>
      </section>
    </main>
  );
}
