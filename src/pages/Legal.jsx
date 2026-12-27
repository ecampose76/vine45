// Terms + Privacy, placeholder legal structure. Real text needs review
// before launch; section shape is what a site of this kind carries.
import { PREMIUM_PRICE_MONTHLY, PREMIUM_PRICE_YEARLY } from '../data/content.js';

const TERMS = [
  ['1. The service', 'Vine45 provides online wine education courses and quizzes. Course content is for your personal learning; it does not replace formal qualifications.'],
  ['2. Accounts', 'You are responsible for your account and password. Tell us promptly about any unauthorized use. You must be of legal drinking age in your jurisdiction to use Vine45.'],
  ['3. Free and Premium plans', 'A free account can browse the catalog and take the free courses in full. Premium is a recurring subscription that opens the full catalog while active. Prices are shown before purchase and may change with notice.'],
  // Prices come from the single pricing source (finding 35): a
  // hardcoded copy here would silently drift from the checkout price.
  ['4. Billing and cancellation', `Your first Premium subscription starts with a 7-day free trial. After the trial, Premium is ${PREMIUM_PRICE_MONTHLY} per month or ${PREMIUM_PRICE_YEARLY} per year, and it renews automatically until canceled. Cancel anytime in Settings; access continues until the end of the paid period. Payments are non-refundable except where required by law.`],
  ['5. Acceptable use', 'Do not copy, redistribute, or resell course content, scrape the catalog, or interfere with the service. Accounts that do may be suspended.'],
  ['6. Content and liability', 'We work to keep course material accurate but cannot guarantee it. Wine is alcohol: please drink responsibly. Vine45 is not liable for decisions made from course content.'],
  ['7. Changes', 'We may update these terms. Material changes will be announced in the app or by email before they take effect.'],
];

const PRIVACY = [
  ['What we collect', 'Account details (name, email), learning progress, course completions, and basic device/usage data needed to run the service. Payment details are handled by our payment processor, never stored by Vine45.'],
  ['How we use it', 'To run your account, track progress, process Premium billing, send account emails such as password resets, and improve courses.'],
  ['What we never do', 'We do not sell your personal data. We do not share your learning history with advertisers.'],
  ['Cookies and storage', 'We use essential storage to keep you signed in and remember progress on your device. Analytics, if enabled, are aggregate and privacy-respecting.'],
  ['Your choices', 'You can update your profile and cancel Premium in Settings, and request export or deletion of your data at any time via support@vine45.co.'],
  ['Security', 'Data is encrypted in transit, access is limited to people who need it, and passwords are hashed by our auth provider.'],
  ['Children', 'Vine45 is for adults of legal drinking age. We do not knowingly collect data from minors.'],
  ['Contact', 'Questions about privacy: support@vine45.co.'],
];

function LegalPage({ title, sections }) {
  return (
    <main className="page prose">
      <h1 className="page-title">{title}</h1>
      <p className="meta auth-sub">Last updated December 16, 2026.</p>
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
