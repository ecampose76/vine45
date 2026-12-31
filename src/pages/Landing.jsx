import { useEffect } from 'react';
import { Link } from 'react-router-dom';

// Logged-out front door (/welcome), rebuilt 2026-12-31 from the
// approved landing mock (overnight/landing-mock): a page that looks
// like a landing page, not another app screen. Minimal top bar (logo
// plus one call to action), one hero, one action repeated three
// times, the product shown large in a phone twice, three scenes in
// three different shapes, questions, the founder note last. The app
// shell steps aside on this route (Nav, Footer, and TabBar hide
// themselves; the body class below drops the tab bar clearance), so
// the bar and footer here are this page's own.
const FAQS = [
  {
    q: 'Do I need experience to start?',
    a: 'None. The Grapevine starts at the very beginning, the vine itself, in short reads you can finish with a coffee. By the end you will taste, order, and talk about wine with confidence.',
  },
  {
    q: 'How much time does a course take?',
    a: 'Less than you think. Lessons are short, focused reads, most under ten minutes, with narration when you would rather listen. Near the end of each course, a quick check shows you what stuck.',
  },
  {
    q: 'What does Premium include?',
    a: 'Every course in the library, from grape varieties and wine regions to winemaking, sparkling wine, and food pairing, with narration to listen to and a selling lesson at the end of every course.',
  },
  {
    q: 'How much does Premium cost?',
    a: 'Premium is $10 a month or $100 a year: two months free on the yearly plan. You can try it free for 7 days first, and the free courses stay free either way.',
  },
  {
    q: 'Can I cancel Premium anytime?',
    a: 'Yes. Open Settings and tap Manage billing to reach the billing portal, where you can cancel in a few taps. You keep Premium until the end of the period you paid for, and your progress stays on your account either way.',
  },
];

export default function Landing() {
  // Same pattern as the lesson view (CoursePage): a body class for
  // the page's own chrome rules, removed on unmount.
  useEffect(() => {
    document.body.classList.add('landing-view');
    return () => document.body.classList.remove('landing-view');
  }, []);

  return (
    <div className="landing">
      <header className="lp-topbar">
        <Link to="/" className="lp-logo" aria-label="Vine45 home">
          <img src="assets/brand/vine45-wordmark-cream.png" alt="Vine45" width="560" height="125" />
        </Link>
        <Link to="/" className="btn btn-primary btn-small">Start a free course</Link>
      </header>

      <main className="lp-wrap">
        <section className="lp-hero">
          <h1>Wine Education, Simplified.</h1>
          <p className="lp-one-line">
            Vine45 is a library of short wine courses that teach the grapes, regions,
            and pairings people actually ask about, in plain language you can use
            the same day.
          </p>
          <p className="lp-support">
            Every lesson is a short read with narration, so you can listen on the go
            or follow the words as they play. A quick check at the end of each course
            shows you what actually stuck.
          </p>
          <div className="lp-cta-row">
            <Link to="/" className="btn btn-primary">Start a free course</Link>
          </div>

          <div className="lp-hero-visual">
            <img className="lp-float-poster lp-poster-left" src="assets/posters/cabernet-sauvignon.jpg" alt="Cabernet Sauvignon course poster" />
            <img className="lp-float-poster lp-poster-right" src="assets/posters/burgundy.jpg" alt="Burgundy course poster" />
            <div className="lp-phone">
              <div className="lp-screen">
                <img src="assets/landing/app-home.jpg" alt="The Vine45 app home screen on a phone, showing course rows" />
              </div>
            </div>
          </div>
        </section>

        <section className="lp-strip" aria-label="How Vine45 works">
          <div className="lp-item">
            <span className="lp-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16v-3a8 8 0 0 1 16 0v3" /><rect x="3" y="15" width="4.5" height="7" rx="2" /><rect x="16.5" y="15" width="4.5" height="7" rx="2" /></svg>
            </span>
            <span className="lp-lbl">Read or listen</span>
          </div>
          <div className="lp-item">
            <span className="lp-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
            </span>
            <span className="lp-lbl">Lessons in minutes</span>
          </div>
          <div className="lp-item">
            <span className="lp-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6.5C10.2 5.1 8 4.4 5.5 4.4v13.2c2.5 0 4.7.7 6.5 2.1 1.8-1.4 4-2.1 6.5-2.1V4.4c-2.5 0-4.7.7-6.5 2.1z" /><path d="M12 6.5v13.2" /></svg>
            </span>
            <span className="lp-lbl">Five free courses</span>
          </div>
          <div className="lp-item">
            <span className="lp-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="6" width="16" height="14" rx="2" /><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4" /></svg>
            </span>
            <span className="lp-lbl">Free 7-day trial</span>
          </div>
        </section>

        <section className="lp-lesson-sec">
          <div>
            <h2>One lesson, one clear answer.</h2>
            <p>
              Open a lesson and get straight to the point: what the wine is, why it
              tastes the way it does, and the words to say about it out loud. Read it
              in minutes, or press play and follow along while it narrates.
            </p>
            <div className="lp-glass-wrap">
              <svg width="52" height="80" viewBox="0 0 64 96" fill="none" aria-hidden="true">
                <defs>
                  <clipPath id="lp-bowl"><path d="M15 7h34c0 15.5-6.5 25-17 25S15 22.5 15 7z" /></clipPath>
                </defs>
                <g clipPath="url(#lp-bowl)">
                  <rect className="lp-wine-fill" x="11" y="8" width="42" height="26" rx="3" fill="#7c3aed" opacity="0.9" />
                </g>
                <path d="M15 7h34c0 15.5-6.5 25-17 25S15 22.5 15 7z" stroke="#b9c6f5" strokeWidth="2.4" />
                <path d="M32 32v42M19 88h26M32 74c-4 6-8 10-13 14M32 74c4 6 8 10 13 14" stroke="#b9c6f5" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              <span className="lp-note">Most lessons finish in under ten minutes.</span>
            </div>
          </div>
          <div className="lp-phone">
            <div className="lp-screen">
              <img src="assets/landing/app-lesson.jpg" alt="A Vine45 lesson open on a phone" />
            </div>
          </div>
        </section>

        <section className="lp-scenes">
          <div className="lp-scene lp-scene-a">
            <span className="lp-kicker">You, with a red that dries your mouth out</span>
            <h3>Why does this wine make my mouth feel dry?</h3>
            <p className="lp-answer">
              That dry grip is tannin, and it comes from the grape skins, the seeds,
              and the oak. A young Cabernet has the most of it, which is why it feels
              firm instead of soft.
            </p>
            <div className="lp-from">From the Cabernet Sauvignon course</div>
          </div>

          <div className="lp-scene lp-scene-b">
            <span className="lp-kicker">You, looking at a Burgundy label</span>
            <h3>Why does the label name a village instead of a grape?</h3>
            <p className="lp-answer">
              Because in Burgundy the place comes first and the grape is assumed. A
              red Burgundy is Pinot Noir, and the village on the label is what tells
              you how it will pour.
            </p>
            <div className="lp-from">From the Burgundy course</div>
          </div>

          <div className="lp-scene lp-scene-c">
            <span className="lp-kicker">You, choosing bubbles</span>
            <h3>Is Prosecco just Italian Champagne?</h3>
            <p className="lp-answer">
              No. Prosecco is Glera, fermented in a tank and made to taste fresh,
              while Champagne gets its bubbles from a second fermentation in the
              bottle and ages on its lees.
            </p>
            <div className="lp-from">From the Sparkling Wines course</div>
          </div>
        </section>

        <section className="lp-faq">
          <h2>Common questions</h2>
          <div className="lp-faq-list">
            {FAQS.map((f, i) => (
              <details className="lp-faq-item" key={f.q} open={i === 0}>
                <summary>{f.q}<span className="lp-chev">⌄</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-founder">
          <h2>Why I built it</h2>
          <div className="lp-card">
            <img src="assets/elias-campos.jpg" alt="Elias Campos" />
            <div>
              <p>
                Fifteen years on restaurant floors, watching good servers freeze when
                a guest asked one question too many. I built Vine45 to be the training
                I wanted before those shifts.
              </p>
              <div className="lp-sig">Elias</div>
              <div className="lp-role">Founder of Vine45</div>
            </div>
          </div>
        </section>

        <section className="lp-closing">
          <Link to="/" className="btn btn-primary">Start a free course</Link>
        </section>
      </main>

      <footer className="lp-footer">© 2026 Vine45. All rights reserved.</footer>
    </div>
  );
}
