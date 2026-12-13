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
          Vine45 is an online wine school built like the streaming apps you already use:
          browse the catalog, start a course in one tap, and learn in short, focused lessons.
          Inside every course it is a real class — modules, reading-first lessons, quizzes,
          and a certificate when you finish.
        </p>
        <p>
          We teach wine lovers who want to order, taste, and talk about wine with confidence,
          and industry professionals who sell and serve it every night. Beginners start free
          with The Basics of Wine; Premium opens the full catalog, from Bordeaux and Burgundy
          to tableside service.
        </p>
        <p>
          Placeholder story — the founder’s note lands here. Vine45 is built by working
          hospitality people who believe wine knowledge should feel welcoming, never like a
          gate you have to pass.
        </p>
        <div className="detail-cta">
          <Link to="/signup" className="btn btn-primary">
            <IconPlay /> Start free
          </Link>
          <Link to="/courses" className="btn btn-translucent">Browse courses</Link>
        </div>
      </section>
    </main>
  );
}
