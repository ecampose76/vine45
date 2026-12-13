import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconCheck } from '../components/icons.jsx';

// Lightweight post-signup onboarding: level, interests, goal. Visual state
// only — answers would save to the Supabase profile and order the Home rows.
const STEPS = [
  {
    key: 'level',
    title: ['Where are', 'you starting?'],
    sub: 'No wrong answer — this just sets your starting line.',
    multi: false,
    options: ['Complete beginner', 'I know the basics', 'Confident taster', 'Industry professional'],
  },
  {
    key: 'interests',
    title: ['What pulls', 'you in?'],
    sub: 'Follow your curiosity. You can change course anytime.',
    multi: true,
    options: ['Regions', 'Grapes', 'Food pairing', 'Tasting skills', 'Service & selling', 'How it’s made'],
  },
  {
    key: 'goal',
    title: ['What’s the', 'goal?'],
    sub: 'We’ll point you at the courses that get you there.',
    multi: false,
    options: ['Order with confidence', 'Build a cellar', 'Pass an exam', 'Grow at work', 'Pure curiosity'],
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ level: null, interests: [], goal: null });
  const current = STEPS[step];
  const selected = answers[current.key];
  const canContinue = current.multi ? selected.length > 0 : selected !== null;

  const pick = (option) => {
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

  const next = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
    else navigate('/');
  };

  return (
    <main className="page onboard-page">
      <div className="onboard-top">
        <div className="dots" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
          {STEPS.map((s, i) => (
            <span key={s.key} className={`dot${i <= step ? ' on' : ''}`} />
          ))}
        </div>
        <button type="button" className="skip-link" onClick={() => navigate('/')}>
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
          {step < STEPS.length - 1 ? 'Continue' : 'See my courses'}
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
