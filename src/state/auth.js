// Auth: Supabase email/password with guest fallback. Components read
// { user, isPremium, session, signIn, signUp, signOut } from useAuth().
// Billing fields ride along on the profile once the Stripe migration
// lands; until then the extended select fails and we fall back to the
// basic columns, so the app works before and after that migration.
import { createContext, createElement, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const AuthContext = createContext(null);
const GUEST = { name: 'Guest', initial: 'G', email: null, id: null };

const BASIC_PROFILE_COLUMNS = 'display_name,is_premium';
const BILLING_PROFILE_COLUMNS = [
  'subscription_plan_interval',
  'subscription_status',
  'current_period_end',
  'cancel_at_period_end',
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
  const userIdRef = useRef(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    }).catch(() => setLoading(false));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  // Re-read the profile on demand. Checkout uses this after Stripe
  // sends someone back: Premium only counts once the webhook has
  // flipped is_premium on the server, so the page polls this.
  const refreshProfile = useCallback(async () => {
    const userId = userIdRef.current;
    if (!userId) return null;
    try {
      const next = await fetchProfile(userId);
      setProfile(next);
      return next;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    userIdRef.current = session?.user?.id ?? null;
    if (!session?.user) { setProfile(null); return; }
    let cancelled = false;
    fetchProfile(session.user.id)
      .then((data) => { if (!cancelled) setProfile(data); })
      .catch(() => { if (!cancelled) setProfile(null); });
    return () => { cancelled = true; };
  }, [session]);

  const su = session?.user;
  const name = profile?.display_name || su?.user_metadata?.display_name || su?.email?.split('@')[0] || GUEST.name;
  const user = su ? { name, initial: name.charAt(0).toUpperCase(), email: su.email, id: su.id } : GUEST;

  const value = {
    user,
    session,
    loading,
    profile,
    isPremium: Boolean(profile?.is_premium),
    billing: {
      planInterval: profile?.subscription_plan_interval ?? null,
      subscriptionStatus: profile?.subscription_status ?? null,
      currentPeriodEnd: profile?.current_period_end ?? null,
      cancelAtPeriodEnd: Boolean(profile?.cancel_at_period_end),
    },
    refreshProfile,
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signUp: (email, password, displayName) =>
      supabase.auth.signUp({ email, password, options: { data: { display_name: displayName } } }),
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
      const result = await supabase.from('profiles')
        .update({ display_name: displayName }).eq('id', userId);
      if (!result.error) await refreshProfile();
      return result;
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
    profile: null,
    billing: {},
    onboarding: null,
    saveOnboarding: async () => ({ error: { message: 'Sign in first.' } }),
    refreshProfile: async () => null,
  };
}
