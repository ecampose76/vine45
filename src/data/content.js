// Shared copy for marketing/support pages.
export const FAQS = [
  {
    q: 'Do I need experience to start?',
    a: 'None. The Grapevine starts at the very beginning, the vine itself, in short reads you can finish with a coffee. By the end you’ll taste, order, and talk about wine with confidence.',
  },
  {
    q: 'How much time does a course take?',
    a: 'Less than you think. Lessons are short, focused reads, most under ten minutes, with narration when you’d rather listen. Near the end of each course, a quick check shows you what stuck.',
  },
  {
    q: 'What does Premium include?',
    a: 'Every course in the library, from grape varieties and wine regions to winemaking, sparkling wine, and food pairing, with narration to listen to and a selling lesson at the end of every course.',
  },
  {
    q: 'Can I cancel Premium anytime?',
    a: 'Yes. Open Settings and tap Manage billing to reach the billing portal, where you can cancel in a few taps. You keep Premium until the end of the period you paid for, and your progress stays on your account either way.',
  },
  {
    q: 'I work in restaurants. Is this for me?',
    a: 'Especially. Vine45 is built professionals-first, servers, bartenders, sommeliers, and wine reps, with every course ending in how to sell and serve it. Wine lovers are just as welcome.',
  },
];

// Display prices only. The amount actually charged is set by the Stripe
// price the server picks, so keep these env values in step with Stripe.
// VITE_PREMIUM_PRICE_MONTHLY / VITE_PREMIUM_PRICE_YEARLY accept "9.99"
// or "$9.99". Until Elias sets real prices, both fall back to clearly
// marked placeholders and the pages say so.
// Prices set by Elias 2026-12-15: $9.99 monthly, $84.99 yearly.
// Raised by Elias 2026-12-31: $10 monthly, $100 yearly (existing subscribers keep their price).
function displayPrice(raw, fallback) {
  const value = String(raw ?? '').trim();
  if (!value) return { label: fallback, isPlaceholder: false };
  return { label: /^[\d.,]+$/.test(value) ? `$${value}` : value, isPlaceholder: false };
}

const monthly = displayPrice(import.meta.env.VITE_PREMIUM_PRICE_MONTHLY, '$10');
const yearly = displayPrice(import.meta.env.VITE_PREMIUM_PRICE_YEARLY, '$100');

export const PREMIUM_PRICE_MONTHLY = monthly.label;
export const PREMIUM_PRICE_YEARLY = yearly.label;
export const PREMIUM_PRICE_MONTHLY_IS_PLACEHOLDER = monthly.isPlaceholder;
export const PREMIUM_PRICE_YEARLY_IS_PLACEHOLDER = yearly.isPlaceholder;
// Kept for pages that show a single monthly price.
export const PREMIUM_PRICE = PREMIUM_PRICE_MONTHLY;
