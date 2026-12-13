// Auth seam — out of scope for the shell. When Supabase lands, this becomes
// a wrapper around supabase.auth (session, signIn, signOut) and Nav/My List
// read from here. For now: a static demo user.
export function useAuth() {
  return {
    user: { name: 'Elias', initial: 'E' },
    isPremium: false, // freemium: premium courses show a quiet tier note, not locks, in the shell
  };
}
