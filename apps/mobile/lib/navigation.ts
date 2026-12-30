import { useCallback } from 'react';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { destination, nextPath, type AuthState } from '@connectlene/core';
import { api } from './api';
import { useSession } from './session';

/** Page à retrouver (INV-3), contrôlée par la même règle que le web. */
export function useNext(): string {
  return nextPath(useLocalSearchParams<{ next?: string }>().next);
}

/** Remplace l'écran par un chemin de l'app, déjà contrôlé par `nextPath`. */
export function useGo() {
  const router = useRouter();
  return useCallback(
    (path: string) => {
      // Vide la pile : « Retour » ne revient pas sur un écran d'accès.
      if (router.canDismiss()) router.dismissAll();
      router.replace(path as Href);
    },
    [router],
  );
}

/**
 * Session ouverte : mesure l'inscription (idempotent, rejouée par `POST onboarding` en cas
 * d'échec), puis ouvre l'étape d'accueil en cours ou la page demandée.
 */
export function useEnter() {
  const { refresh } = useSession();
  const go = useGo();
  return useCallback(
    async (next: string): Promise<AuthState> => {
      await api.signupEvent().catch(() => undefined);
      const member = await refresh().catch(() => null);
      if (!member) return { error: 'generic' };
      go(destination(member.onboardingStep, next));
      return { ok: true };
    },
    [refresh, go],
  );
}
