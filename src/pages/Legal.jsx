// Terms + Privacy — placeholder legal structure. Real text needs review
// before launch; section shape is what a site of this kind carries.
const TERMS = [
  ['1. The service', 'Vine45 provides online wine education courses, quizzes, and certificates. Course content is for your personal learning; it does not replace formal qualifications.'],
  ['2. Accounts', 'You are responsible for your account and password. Tell us promptly about any unauthorized use. You must be of legal drinking age in your jurisdiction to use Vine45.'],
  ['3. Free and Premium plans', 'The free plan includes selected courses at no charge. Premium is a recurring subscription that unlocks the full catalog while active. Prices are shown before purchase and may change with notice.'],
  ['4. Billing and cancellation', 'Premium renews automatically until cancelled. Cancel anytime in Settings; access continues until the end of the paid period. Refunds follow applicable law and our posted policy.'],
  ['5. Certificates', 'Certificates record course completion on Vine45. They are not accredited awards and must not be represented as such.'],
  ['6. Acceptable use', 'Do not copy, redistribute, or resell course content, scrape the catalog, or interfere with the service. Accounts that do may be suspended.'],
  ['7. Content and liability', 'We work to keep course material accurate but cannot guarantee it. Wine is alcohol: please drink responsibly. Vine45 is not liable for decisions made from course content.'],
  ['8. Changes', 'We may update these terms. Material changes will be announced in the app or by email before they take effect.'],
];

const PRIVACY = [
  ['What we collect', 'Account details (name, email), learning progress, course completions, and basic device/usage data needed to run the service. Payment details are handled by our payment processor, never stored by Vine45.'],
  ['How we use it', 'To run your account, track progress, issue certificates, process Premium billing, send the notifications you opt into, and improve courses.'],
  ['What we never do', 'We do not sell your personal data. We do not share your learning history with advertisers.'],
  ['Cookies and storage', 'We use essential storage to keep you signed in and remember progress on your device. Analytics, if enabled, are aggregate and privacy-respecting.'],
  ['Your choices', 'You can update your profile, change notification preferences, cancel Premium, or request export or deletion of your data at any time via Settings or support@vine45.co.'],
  ['Security', 'Data is encrypted in transit, access is limited to people who need it, and passwords are hashed by our auth provider.'],
  ['Children', 'Vine45 is for adults of legal drinking age. We do not knowingly collect data from minors.'],
  ['Contact', 'Questions about privacy: support@vine45.co.'],
];

function LegalPage({ titleA, titleB, sections }) {
  return (
    <main className="page prose">
      <h1 className="page-title">
        <span className="a">{titleA}</span> <span className="b">{titleB}</span>
      </h1>
      <p className="meta auth-sub">Placeholder text — final legal copy pending review.</p>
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
  return <LegalPage titleA="Terms of" titleB="Service" sections={TERMS} />;
}

export function Privacy() {
  return <LegalPage titleA="Privacy" titleB="Policy" sections={PRIVACY} />;
}
