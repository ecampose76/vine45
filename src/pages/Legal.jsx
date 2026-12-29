// Terms + Privacy. Text reviewed and approved by Elias 2026-12-29
// (LEGAL-REVIEW-2026-12-29.md). Prices interpolate from the single
// pricing source so this page can never drift from checkout.
import { PREMIUM_PRICE_MONTHLY, PREMIUM_PRICE_YEARLY } from '../data/content.js';

const TERMS = [
  ['1. The service', 'Vine45 provides online wine education courses and quizzes, built for people who sell wine and open to anyone who loves it. Course content is for your personal learning. It does not replace formal qualifications or certification.'],
  ['2. Accounts', 'You must be of legal drinking age in your jurisdiction to use Vine45. You are responsible for your account and password, and for activity under your account. Tell us promptly at support@vine45.co about any unauthorized use.'],
  ['3. Free and Premium plans', 'A free account can browse the catalog and take the free courses in full. Premium is a recurring subscription that opens the full catalog while it is active. The catalog changes over time: courses may be added, updated, or removed. Prices are shown before purchase. If a price changes, the new price applies to future billing periods, and we will notify you before it takes effect.'],
  ['4. Trial, billing, and cancellation', `Your first Premium subscription starts with a 7-day free trial, and a payment method is required to start it. Unless you cancel before the trial ends, the payment method on file is charged ${PREMIUM_PRICE_MONTHLY} per month or ${PREMIUM_PRICE_YEARLY} per year, depending on the plan you chose, and the subscription renews automatically at the end of each period until canceled. You can cancel anytime in Settings under Manage billing; access continues until the end of the period you have paid for. Payments are non-refundable except where required by law. From time to time we may offer promotions, such as staff or partner offers. A promotion applies on the terms shown when you sign up for it.`],
  ['5. Acceptable use', 'Do not copy, redistribute, or resell course content, scrape the catalog, share your account, or interfere with the service. We may suspend or end accounts that break these rules.'],
  ['6. Our content', 'Vine45 and its course content belong to Vine45. Your subscription gives you personal access to learn from it; it does not transfer any ownership.'],
  ['7. Accuracy and liability', "We work to keep course material accurate, but we cannot guarantee it, and course content is education, not professional advice. Wine is alcohol: please drink responsibly. To the extent permitted by law, Vine45's total liability for any claim connected to the service is limited to the amount you paid Vine45 in the 12 months before the claim. Nothing in these terms limits liability that cannot be limited by law."],
  ['8. Governing law', 'These terms are governed by the laws of the State of Texas. Any dispute will be resolved in the state or federal courts located in Harris County, Texas.'],
  ['9. Changes', 'We may update these terms. Material changes will be announced in the app or by email before they take effect.'],
  ['10. Contact', 'Questions about these terms: support@vine45.co.'],
];

const PRIVACY = [
  ['What we collect', 'Account details (your name and email), your learning progress, course completions, quiz answers, and the preferences you save during setup. When you subscribe, our payment processor sends us your plan and subscription status; we never see or store your full card number. We also collect basic technical data, such as device, browser, and pages visited, through privacy-respecting analytics, and error reports when something goes wrong so we can fix it.'],
  ['How we use it', 'To run your account, track your progress, process Premium billing, send account emails such as password resets, answer support messages, fix problems, and improve the courses.'],
  ['Who helps us run Vine45', 'We use service providers that process data only to provide their service to us: Stripe for payments, Supabase for accounts and our database, Cloudflare for hosting and audio delivery, Google and ImprovMX for email, Umami for website analytics, and Sentry for error reports.'],
  ['What we never do', 'We do not sell your personal data. We do not share your learning history with advertisers, and Vine45 carries no advertising trackers.'],
  ['Cookies and storage', 'Vine45 uses essential storage on your device to keep you signed in and remember your progress. Our analytics are cookieless and aggregate.'],
  ['How long we keep it', 'We keep your data while your account exists. If you ask us to delete your account, we delete your personal data within 30 days, except for records we are required to keep for tax or legal reasons, such as payment records.'],
  ['Your choices', 'You can update your profile and manage or cancel Premium in Settings. You can request a copy of your data, or its deletion, at any time via support@vine45.co, and we will complete requests within 30 days.'],
  ['Security', 'Data is encrypted in transit, passwords are hashed by our auth provider, and access to systems is limited to what is needed to run the service.'],
  ['Children', 'Vine45 is for adults of legal drinking age. We do not knowingly collect data from minors.'],
  ['Changes', 'We may update this policy. Material changes will be announced in the app or by email before they take effect.'],
  ['Contact', 'Questions about privacy: support@vine45.co.'],
];

function LegalPage({ title, sections }) {
  return (
    <main className="page prose">
      <h1 className="page-title">{title}</h1>
      <p className="meta auth-sub">Last updated December 29, 2026.</p>
      {sections.map(([heading, body]) => (
        <section key={heading}>
          <h2 className="legal-heading">{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
    </main>
  );
}

export function Terms() {
  return <LegalPage title="Terms of Service" sections={TERMS} />;
}

export function Privacy() {
  return <LegalPage title="Privacy Policy" sections={PRIVACY} />;
}
