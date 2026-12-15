// Auth: Supabase email/password with guest fallback. Components read
// { user, isPremium, session, signIn, signUp, signOut } from useAuth().
import { createContext, createElement, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

const AuthContext = createContext(null);
const GUEST = { name: 'Guest', initial: 'G', email: null, id: null };

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    }).catch(() => setLoading(false));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session?.user) { setProfile(null); return; }
    supabase.from('profiles').select('display_name,is_premium').eq('id', session.user.id).single()
      .then(({ data }) => setProfile(data ?? null))
      .catch(() => setProfile(null));
  }, [session]);

  const su = session?.user;
  const name = profile?.display_name || su?.user_metadata?.display_name || su?.email?.split('@')[0] || GUEST.name;
  const user = su ? { name, initial: name.charAt(0).toUpperCase(), email: su.email, id: su.id } : GUEST;

  const value = {
    user,
    session,
    loading,
    isPremium: Boolean(profile?.is_premium),
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signUp: (email, password, displayName) =>
      supabase.auth.signUp({ email, password, options: { data: { display_name: displayName } } }),
    signOut: () => supabase.auth.signOut(),
  };
  return createElement(AuthContext.Provider, { value }, children);
}

export function useAuth() {
  return useContext(AuthContext) ?? { user: GUEST, isPremium: false, session: null, loading: false };
}
