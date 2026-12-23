// Auth: Supabase email/password with guest fallback. Components read
// { user, isPremium, session, signIn, signUp, signOut } from useAuth().
// Billing fields ride along on the profile once the Stripe migration
// lands; until then the extended select fails and we fall back to the
// basic columns, so the app works before and after that migration.
import { createContext, createElement, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { supabase, clearSignedUrlCache } from '../lib/supabase.js';
import { clearPurchaseIntent } from '../lib/intent.js';

const AuthContext = createContext(null);
const GUEST = { name: 'Guest', initial: 'G', email: null, id: null };

const BASIC_PROFILE_COLUMNS = 'display_name,is_premium';
const BILLING_PROFILE_COLUMNS = [
  'subscription_plan_interval',
  'subscription_status',
  'current_period_end',
  'cancel_at_period_end',
  // Provider ids let the UI tell a past-due or lapsed member (who has a
  // card to fix in the portal) apart from a never-subscriber (2026-12-22
  // full audit, findings 1 and 15).
  'provider_customer_id',
  'provider_subscription_id',
  // Onboarding answers (2026-12-18 audit). Rides the extended select so
  // a database without the column yet falls back to basic, same as billing.
  'onboarding',
].join(',');

// A select naming a column that does not exist yet errors the whole
// query, so try the extended shape first and fall back to basic.
async function fetchProfile(userId) {
  const extended = await supabase
    .from('profiles')
    .select(`${BASIC_PROFILE_COLUMNS},${BILLING_PROFILE_COLUMNS}`)
    .eq('id', userId)
    .single();
  if (!extended.error) return extended.data ?? null;
  const basic = await supabase
    .from('profiles')
    .select(BASIC_PROFILE_COLUMNS)
    .eq('id', userId)
    .single();
  return basic.data ?? null;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  // Profile loading is its own flag (2026-12-22 full audit, finding 5):
  // `loading` ends when the session resolves, but is_premium arrives in
  // a second fetch, and in that gap members used to render as free
  // users everywhere. Surfaces that show locks, badges, or the checkout
  // form gate on profileLoading instead. profileError marks a fetch
  // that failed outright, so a member is not silently "free forever".
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState(false);
  const userIdRef = useRef(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    }).catch(() => setLoading(false));
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === 'SIGNED_OUT') {
        // Leave nothing of the previous account behind on a shared
        // device (finding 28): their purchase intent and their cached
        // signed audio URLs go with them. Progress, My List, and
        // resume points are account-scoped and already safe.
        clearPurchaseIntent();
        clearSignedUrlCache();
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  // Email-confirmation landing (finding 4): if confirmation is ever
  // switched on in Supabase, the confirmation link lands at the site
  // root with its tokens in the hash; main.jsx stashes them and routes
  // to /onboarding. Consume the stash here so the new account actually
  // gets its session, wherever the app booted.
  useEffect(() => {
    let raw = null;
    try { raw = sessionStorage.getItem('vine45-signup-hash'); } catch { /* no storage */ }
    if (!raw) return;
    try { sessionStorage.removeItem('vine45-signup-hash'); } catch { /* no storage */ }
    const params = new URLSearchParams(raw.slice(raw.indexOf('access_token=')));
    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');
    if (access_token && refresh_token) {
      supabase.auth.setSession({ access_token, refresh_token }).catch(() => {});
    }
  }, []);

  // Re-read the profile on demand. Checkout uses this after Stripe
  // sends someone back: Premium only counts once the webhook has
  // flipped is_premium on the server, so the page polls this.
  const refreshProfile = useCallback(async () => {
    const userId = userIdRef.current;
    if (!userId) return null;
    setProfileLoading(true);
    try {
      const next = await fetchProfile(userId);
      setProfile(next);
      setProfileError(false);
      return next;
    } catch {
      setProfileError(true);
      return null;
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    userIdRef.current = session?.user?.id ?? null;
    if (!session?.user) {
      setProfile(null);
      setProfileLoading(false);
      setProfileError(false);
      return;
    }
    let cancelled = false;
    setProfileLoading(true);
    setProfileError(false);
    fetchProfile(session.user.id)
      .then((data) => {
        if (cancelled) return;
        setProfile(data);
        setProfileLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setProfile(null);
        setProfileError(true);
        setProfileLoading(false);
      });
    return () => { cancelled = true; };
  }, [session]);

  const su = session?.user;
  const name = profile?.display_name || su?.user_metadata?.display_name || su?.email?.split('@')[0] || GUEST.name;
  const user = su ? { name, initial: name.charAt(0).toUpperCase(), email: su.email, id: su.id } : GUEST;

  const value = {
    user,
    session,
    loading,
    profileLoading,
    profileError,
    profile,
    isPremium: Boolean(profile?.is_premium),
    billing: {
      planInterval: profile?.subscription_plan_interval ?? null,
      subscriptionStatus: profile?.subscription_status ?? null,
      currentPeriodEnd: profile?.current_period_end ?? null,
      cancelAtPeriodEnd: Boolean(profile?.cancel_at_period_end),
      // A Stripe customer record means there is a card on file the
      // portal can fix, whatever Premium status says right now
      // (finding 1). A subscription id or a recorded status means this
      // account has subscribed before, so no second free trial
      // (finding 15, policy default 2026-12-22).
      hasStripeCustomer: Boolean(profile?.provider_customer_id),
      hasPriorSubscription: Boolean(
        profile?.provider_subscription_id || profile?.subscription_status,
      ),
    },
    refreshProfile,
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signUp: (email, password, displayName) =>
      supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName },
          // If email confirmation is ever enabled, land back on this
          // app (finding 4): main.jsx stashes the signup tokens from
          // the hash and routes to onboarding instead of the router
          // reading the token hash as a 404 route.
          emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
        },
      }),
    signOut: () => supabase.auth.signOut(),
    requestPasswordReset: (email) => supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}${window.location.pathname}#/reset-password`,
    }),
    setNewPassword: (password) => supabase.auth.updateUser({ password }),
    // Onboarding answers live on the profile (profiles.onboarding jsonb)
    // so they follow the account; the page keeps a localStorage copy as
    // fallback. Update first, insert if no row matched: right after
    // signup the profile row may not exist yet if the trigger lagged,
    // and a bare update would silently affect zero rows. Not an upsert:
    // PostgREST merge-duplicates needs table-level UPDATE, which clients
    // must never have on profiles (billing columns). Column grants cover
    // exactly {id, onboarding}; is_premium and billing stay server-only.
    onboarding: profile?.onboarding ?? null,
    saveOnboarding: async (answers) => {
      const userId = userIdRef.current;
      if (!userId) return { error: { message: 'Sign in first.' } };
      try {
        let result = await supabase.from('profiles')
          .update({ onboarding: answers }).eq('id', userId).select('id');
        if (!result.error && !result.data?.length) {
          result = await supabase.from('profiles')
            .insert({ id: userId, onboarding: answers });
        }
        if (!result.error) {
          setProfile((prev) => (prev ? { ...prev, onboarding: answers } : prev));
        }
        return result;
      } catch (error) {
        return { error };
      }
    },
    updateDisplayName: async (displayName) => {
      const userId = userIdRef.current;
      if (!userId) return { error: { message: 'Sign in first.' } };
      // Same zero-row trap the onboarding save already guards against
      // (finding 18): a bare update that matches no profile row
      // returns success while saving nothing, so select on update and
      // insert (or surface an error) when no row matched.
      try {
        let result = await supabase.from('profiles')
          .update({ display_name: displayName }).eq('id', userId).select('id');
        if (!result.error && !result.data?.length) {
          result = await supabase.from('profiles')
            .insert({ id: userId, display_name: displayName });
        }
        if (!result.error) await refreshProfile();
        return result;
      } catch (error) {
        return { error };
      }
    },
  };
  return createElement(AuthContext.Provider, { value }, children);
}

export function useAuth() {
  return useContext(AuthContext) ?? {
    user: GUEST,
    isPremium: false,
    session: null,
    loading: false,
    profileLoading: false,
    profileError: false,
    profile: null,
    billing: {},
    onboarding: null,
    saveOnboarding: async () => ({ error: { message: 'Sign in first.' } }),
    refreshProfile: async () => null,
  };
}
