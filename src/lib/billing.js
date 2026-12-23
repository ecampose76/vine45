// Billing: the frontend half of Stripe. The browser never touches card
// details and never holds a secret key. It asks a Supabase Edge Function
// for a hosted Stripe Checkout or Customer Portal URL and sends the
// member there. Premium itself only flips when the Stripe webhook
// updates the profile server side, never from anything the browser says.
//
// Contract with the Edge Functions (built separately):
//   supabase.functions.invoke('create-checkout', { body: { plan } })
//     plan is 'monthly' or 'yearly'
//   supabase.functions.invoke('create-portal', { body: {} })
//   Success: { url } (checkout_url / portal_url also accepted)
//   Not set up yet: an error body with code 'payments_not_configured'
// Every failure is normalized to { ok: false, code, message } so pages
// can show a calm "payments opening soon" state instead of breaking.
import { supabase } from './supabase.js';
import {
  PREMIUM_PRICE_MONTHLY,
  PREMIUM_PRICE_YEARLY,
  PREMIUM_PRICE_MONTHLY_IS_PLACEHOLDER,
  PREMIUM_PRICE_YEARLY_IS_PLACEHOLDER,
} from '../data/content.js';

export const TERMS_VERSION = '2026-12-15';

export const PLANS = {
  monthly: {
    id: 'monthly',
    label: 'Monthly',
    price: PREMIUM_PRICE_MONTHLY,
    per: 'month',
    isPlaceholder: PREMIUM_PRICE_MONTHLY_IS_PLACEHOLDER,
  },
  yearly: {
    id: 'yearly',
    label: 'Yearly',
    price: PREMIUM_PRICE_YEARLY,
    per: 'year',
    isPlaceholder: PREMIUM_PRICE_YEARLY_IS_PLACEHOLDER,
  },
};

export function normalizePlan(plan) {
  return plan === 'yearly' ? 'yearly' : 'monthly';
}

// Reads the return state Stripe sends people back with. Accepts the
// common spellings so the page copy works whatever the server sets:
// ?status=success, ?checkout=success, ?result=cancelled, and friends.
export function parseCheckoutStatus(search) {
  const params = new URLSearchParams(search || '');
  const raw = (
    params.get('status') || params.get('checkout') || params.get('result') || ''
  ).toLowerCase();
  if (raw === 'success' || raw === 'succeeded' || raw === 'complete') return 'success';
  if (raw === 'cancel' || raw === 'cancelled' || raw === 'canceled') return 'cancel';
  return null;
}

// Best effort record that the member accepted the Terms before paying.
// The terms_acceptances table may not exist yet, and column naming is
// the migration's call, so try the likely shapes and ignore every
// failure. Checkout must never be blocked by this.
export async function recordTermsAcceptance(userId) {
  if (!userId) return;
  const attempts = [
    { user_id: userId, terms_version: TERMS_VERSION },
    { user_id: userId, version: TERMS_VERSION },
  ];
  for (const row of attempts) {
    try {
      const { error } = await supabase.from('terms_acceptances').insert(row);
      if (!error) return;
    } catch {
      // Table or column not there yet. Move on quietly.
    }
  }
}

function pickUrl(data) {
  if (!data || typeof data !== 'object') return null;
  return data.url || data.checkout_url || data.portal_url || data.session_url || null;
}

function pickCode(data) {
  if (!data || typeof data !== 'object') return null;
  return data.code || data.error_code || (typeof data.error === 'string' ? data.error : null);
}

// supabase-js wraps a non-2xx function reply in a FunctionsHttpError
// whose context is the raw Response. Read the JSON body out of it so
// 'payments_not_configured' survives the trip.
async function readErrorBody(error) {
  try {
    const context = error?.context;
    if (context && typeof context.clone === 'function') {
      return await context.clone().json();
    }
    if (context && typeof context.json === 'function') {
      return await context.json();
    }
  } catch {
    // Body was not JSON. Fall through to the generic code.
  }
  return null;
}

async function invokeBilling(functionName, body) {
  try {
    const { data, error } = await supabase.functions.invoke(functionName, { body });
    if (error) {
      const errorBody = await readErrorBody(error);
      const code = pickCode(errorBody) || pickCode(data) || 'billing_error';
      return { ok: false, code, message: errorBody?.message || error.message || '' };
    }
    const url = pickUrl(data);
    if (url) return { ok: true, url };
    const code = pickCode(data) || 'billing_error';
    return { ok: false, code, message: data?.message || '' };
  } catch (err) {
    return { ok: false, code: 'billing_error', message: err?.message || '' };
  }
}

// Starts hosted Stripe Checkout for the chosen plan. Records Terms
// acceptance first when the caller says the box was ticked.
export async function startCheckout(plan, { userId, termsAccepted } = {}) {
  if (termsAccepted) await recordTermsAcceptance(userId);
  return invokeBilling('create-checkout', { plan: normalizePlan(plan) });
}

// Opens the Stripe Customer Portal, where a Premium member can update
// their card, switch plan, see invoices, or cancel.
export async function openBillingPortal() {
  return invokeBilling('create-portal', {});
}

// One calm line for every billing failure. Until Stripe is configured
// the honest answer is "opening soon", and a hiccup after launch reads
// the same way rather than showing a raw error.
export function billingFailureMessage(result) {
  if (result?.code === 'payments_not_configured') {
    return 'Payments are opening soon. Premium checkout is not live yet, so nothing was charged. Check back shortly.';
  }
  if (result?.code === 'already_subscribed') {
    // The server refuses a second subscription (2026-12-22 full
    // audit, finding 1): the fix is a card update, not a new purchase.
    return 'You already have a subscription on this account, so nothing was charged. To fix a card or restart billing, use Manage billing in Settings.';
  }
  return 'Payments are opening soon, or something hiccuped on the way to checkout. Nothing was charged. Try again in a bit.';
}

export function portalFailureMessage(result) {
  if (result?.code === 'payments_not_configured') {
    return 'Billing management is opening soon. Your Premium access is not affected.';
  }
  if (result?.code === 'no_billing_customer') {
    // Premium granted without a checkout (a comp, a manual grant):
    // there is no card on file, and retrying can never work, so say
    // why instead of a generic try-again (finding 30).
    return 'Your Premium was not bought through checkout, so there is no card or invoice to manage here. Write to support@vine45.co and we will sort out any billing question.';
  }
  return 'We could not open billing management just now. Your Premium access is not affected. Try again in a bit.';
}
