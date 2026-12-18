import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconCheck } from '../components/icons.jsx';
import { getCourse } from '../data/service.js';
import { useAuth } from '../state/auth.js';

// Lightweight post-signup onboarding: level, interests, goal. Answers
// save to the Supabase profile (profiles.onboarding) so they follow the
// account, with a per-account localStorage copy as fallback if the save
// fails or the visitor is a guest. They drive the Structure starting
// nudge below and are loaded back here on revisit; nothing else orders
// itself by them yet, and the copy says no more than that.
//
// Sequencing nudge (quiet, no gate): beginners, tasting-curious, and
// food-pairing-curious learners land on The Structure of Wine first,
// pairing and tasting both run on acid / tannin / body, so Structure is
// the on-ramp even when pairing is the goal. Everyone else lands Home,
// Skip always lands Home, and if Structure is not in the catalog yet the
// nudge silently falls back to Home instead of a dead end.
const STRUCTURE_COURSE_ID = 'structure-of-wine';
const STRUCTURE_INTERESTS = ['Tasting skills', 'Food pairing'];

function shouldStartWithStructure(answers) {
  return (
    answers.level === 'Complete beginner' ||
    answers.interests.some((interest) => STRUCTURE_INTERESTS.includes(interest))
  );
}
const STEPS = [
  {
    key: 'level',
    title: ['Where are', 'you starting?'],
    sub: 'No wrong answer, this just sets your starting line.',
    multi: false,
    options: ['Complete beginner', 'I know the basics', 'Confident taster', 'Industry professional'],
  },
  {
    key: 'interests',
    title: ['What pulls', 'you in?'],
    sub: 'Follow your curiosity. You can change course anytime.',
    multi: true,
    options: ['Regions', 'Grapes', 'Sparkling wines', 'Tasting skills', 'Food pairing', 'Selling wine', 'How it’s made'],
  },
  {
    key: 'goal',
    title: ['What’s the', 'goal?'],
    sub: 'Saved to your profile, and used to suggest where to start.',
    multi: false,
    options: ['Order with confidence', 'Build a cellar', 'Pass an exam', 'Grow at work', 'Pure curiosity'],
  },
];

// Local fallback copy, scoped per account like progress state: the bare
// key is the guest scope, a signed-in scope appends the user id, so one
// person's answers never prefill another's on a shared browser.
const LOCAL_KEY = 'vine45-onboarding-v1';
const localKeyFor = (userId) => (userId ? `${LOCAL_KEY}:${userId}` : LOCAL_KEY);

function loadLocalAnswers(userId) {
  try {
    const raw = localStorage.getItem(localKeyFor(userId))
      ?? (userId ? localStorage.getItem(LOCAL_KEY) : null);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveLocalAnswers(userId, answers) {
  try {
    localStorage.setItem(localKeyFor(userId), JSON.stringify(answers));
  } catch {
    /* storage unavailable */
  }
}

// Only answers that still match a current option prefill the form; a
// stale or malformed saved shape degrades to a blank start, never a
// step that looks unanswered but lets you continue.
function sanitizeAnswers(saved) {
  if (!saved || typeof saved !== 'object') return null;
  const clean = { level: null, interests: [], goal: null };
  for (const stepDef of STEPS) {
    const value = saved[stepDef.key];
    if (stepDef.multi) {
      clean[stepDef.key] = Array.isArray(value)
        ? value.filter((v) => stepDef.options.includes(v))
        : [];
    } else {
      clean[stepDef.key] = stepDef.options.includes(value) ? value : null;
    }
  }
  return clean.level || clean.interests.length || clean.goal ? clean : null;
}

export default function Onboarding() {
  const navigate = useNavigate();
  const { user, onboarding, saveOnboarding } = useAuth();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ level: null, interests: [], goal: null });
  const [structureAvailable, setStructureAvailable] = useState(false);
  const touchedRef = useRef(false);
  const current = STEPS[step];

  useEffect(() => {
    let live = true;
    getCourse(STRUCTURE_COURSE_ID).then((c) => {
      if (live) setStructureAvailable(Boolean(c));
    });
    return () => { live = false; };
  }, []);

  // Prefill from the profile once it loads (local copy until then), but
  // never over answers the person is already picking in this visit.
  useEffect(() => {
    if (touchedRef.current) return;
    const saved = sanitizeAnswers(onboarding) ?? sanitizeAnswers(loadLocalAnswers(user.id));
    if (saved) setAnswers(saved);
  }, [onboarding, user.id]);

  const startWithStructure = structureAvailable && shouldStartWithStructure(answers);
  const selected = answers[current.key];
  const canContinue = current.multi ? selected.length > 0 : selected !== null;

  const pick = (option) => {
    touchedRef.current = true;
    setAnswers((a) => {
      if (!current.multi) return { ...a, [current.key]: option };
      const list = a[current.key].includes(option)
        ? a[current.key].filter((o) => o !== option)
        : [...a[current.key], option];
      return { ...a, [current.key]: list };
    });
  };

  const isPicked = (option) =>
    current.multi ? selected.includes(option) : selected === option;

  // Persist whatever was answered, profile first, local copy always.
  // Fire-and-forget: a failed save never blocks getting to the courses,
  // and the local copy still prefills a later visit on this device.
  const persist = () => {
    if (!answers.level && !answers.interests.length && !answers.goal) return;
    saveLocalAnswers(user.id, answers);
    if (user.id) saveOnboarding(answers).catch(() => {});
  };

  const next = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      persist();
      navigate(startWithStructure ? `/course/${STRUCTURE_COURSE_ID}/detail` : '/');
    }
  };

  const skip = () => {
    persist();
    navigate('/');
  };

  return (
    <main className="page onboard-page">
      <div className="onboard-top">
        <div className="dots" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
          {STEPS.map((s, i) => (
            <span key={s.key} className={`dot${i <= step ? ' on' : ''}`} />
          ))}
        </div>
        <button type="button" className="skip-link" onClick={skip}>
          Skip
        </button>
      </div>

      <h1 className="page-title">
        <span className="a">{current.title[0]}</span> <span className="b">{current.title[1]}</span>
      </h1>
      <p className="meta auth-sub">{current.sub}</p>

      <div className="option-grid">
        {current.options.map((option) => (
          <button
            key={option}
            type="button"
            className={`option-card${isPicked(option) ? ' picked' : ''}`}
            aria-pressed={isPicked(option)}
            onClick={() => pick(option)}
          >
            <span>{option}</span>
            {isPicked(option) && <span className="option-check"><IconCheck /></span>}
          </button>
        ))}
      </div>

      <div className="onboard-actions">
        <button type="button" className="btn btn-primary" disabled={!canContinue} onClick={next}>
          {step < STEPS.length - 1 ? 'Continue' : startWithStructure ? 'Start with Structure' : 'See my courses'}
        </button>
        {step > 0 && (
          <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>
            Back
          </button>
        )}
      </div>
    </main>
  );
}
