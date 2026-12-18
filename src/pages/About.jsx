import { Link } from 'react-router-dom';
import SafeImage from '../components/SafeImage.jsx';
import { IconPlay } from '../components/icons.jsx';

// About, placeholder story, final structure and tone.
export default function About() {
  return (
    <main>
      <section className="detail-hero about-hero">
        <SafeImage
          src="assets/barrels.jpg"
          alt="Wine barrels"
          fallbackTitle="Wine Education, Simplified."
          loading="eager"
          fetchPriority="high"
        />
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
          confidence, short courses that teach you what’s in your glass, why it tastes that
          way, and how to choose the next bottle like you mean it.
        </p>
        <p>
          Built professionals-first, for servers, bartenders, sommeliers, and wine reps who
          sell wine for a living, with every series ending at the table: how to sell and serve
          what you just learned. And if you simply love wine, you’re equally at home here.
          Start here and learn to taste, read a label, and order without the knot in your
          stomach.
        </p>
        <p>
          I built Vine45 after fifteen years on restaurant floors, watching good servers
          freeze when a guest asked one question too many. Nobody taught us wine in a way
          that fit the job. So this is the training I always wanted: short, practical, and
          built for the table, not the exam room.
        </p>
        <p className="founder-signoff">Elias Campos, founder</p>
        <div className="detail-cta">
          <Link to="/signup" className="btn btn-primary">
            <IconPlay /> Start learning
          </Link>
          <Link to="/courses" className="btn btn-translucent">See the courses</Link>
        </div>
      </section>
    </main>
  );
}
