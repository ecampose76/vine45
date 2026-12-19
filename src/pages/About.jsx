import { Link } from 'react-router-dom';
import SafeImage from '../components/SafeImage.jsx';

// About: founder story, in Elias's specifics.
export default function About() {
  return (
    <main>
      <section className="detail-hero about-hero">
        <SafeImage
          src="assets/elias-campos.jpg"
          alt="Elias Campos, founder of Vine45"
          fallbackTitle="Elias Campos"
          loading="eager"
          fetchPriority="high"
        />
        <div className="shade" />
        <div className="detail-hero-content">
          <h1 className="two-tone">Wine Education, Simplified.</h1>
          <div className="kicker">Elias Campos, founder of Vine45</div>
        </div>
      </section>

      <section className="page prose">
        <p>
          I am Elias Campos. I have spent fifteen years working restaurant floors in
          Houston, I manage the floor at a steakhouse, and I hold a WSET Level 3
          certification. Vine45 comes from a moment I have watched too many times: a
          good server, a guest asking one question too many about a bottle, and no good
          answer ready.
        </p>
        <p>
          So the lessons here are built for that moment. Each one takes about five
          minutes to read or listen to, and each series ends at the table, with a quick
          check and a selling capstone on what to actually say to a guest. The catalog
          is built professionals-first, for servers, bartenders, sommeliers, and wine
          reps. If you simply love wine, you will get the same lessons they do.
        </p>
        <p>
          Nobody taught us wine in a way that fit the job. The training was too long,
          too academic, and too far from the next shift. Vine45 is the training I
          always wanted on the floor: short enough to finish before service, specific
          enough to use during it.
        </p>
        <p
          className="founder-signoff"
          style={{ fontWeight: 800, marginTop: 22, color: 'var(--yellow)' }}
        >
          Elias Campos, founder
        </p>
        <div className="detail-cta">
          <Link to="/signup" className="btn btn-primary">Start learning</Link>
          <Link to="/courses" className="btn btn-translucent">See the courses</Link>
        </div>
      </section>
    </main>
  );
}
