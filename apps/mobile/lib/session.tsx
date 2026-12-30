import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { isAuthOutage, type MeResponse } from '@connectlene/core';
import { api, ApiError } from './api';
import { supabase } from './supabase';

export type Member = MeResponse['member'];
type State = { status: 'loading' } | { status: 'visitor' } | { status: 'error' } | { status: 'member'; member: Member };
type Session = State & {
  /** Relit le membre auprès de l'API ; `null` sans session. */
  refresh: () => Promise<Member | null>;
  logOut: () => Promise<void>;
};

const Context = createContext<Session | null>(null);

/** Session du membre, gardée entre deux ouvertures de l'app. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({ status: 'loading' });

  const refresh = useCallback(async () => {
    const { data, error: authError } = await supabase.auth.getSession();
    if (authError && isAuthOutage(authError)) {
      // Jeton expiré et réseau coupé : la session reste dans le trousseau, la personne réessaie.
      setState((current) => (current.status === 'member' ? current : { status: 'error' }));
      throw authError;
    }
    if (!data.session) {
      setState({ status: 'visitor' });
      return null;
    }
    try {
      const { member } = await api.me();
      setState({ status: 'member', member });
      return member;
    } catch (error) {
      if (error instanceof ApiError && error.code === 'unauthenticated') {
        await supabase.auth.signOut({ scope: 'local' });
        setState({ status: 'visitor' });
        return null;
      }
      // Réseau coupé : le membre n'est pas déconnecté, il peut réessayer.
      setState((current) => (current.status === 'member' ? current : { status: 'error' }));
      throw error;
    }
  }, []);

  const logOut = useCallback(async () => {
    await supabase.auth.signOut({ scope: 'local' });
    setState({ status: 'visitor' });
  }, []);

  useEffect(() => {
    refresh().catch(() => undefined);
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') setState({ status: 'visitor' });
    });
    return () => data.subscription.unsubscribe();
  }, [refresh]);

  const value = useMemo(() => ({ ...state, refresh, logOut }), [state, refresh, logOut]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useSession(): Session {
  const session = useContext(Context);
  if (!session) throw new Error('SessionProvider manquant');
  return session;
}
