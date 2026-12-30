import { useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { withNext } from '@connectlene/core';
import { Loading } from '@/components/ui';
import { exchangeCode, isWaitingForProvider } from '@/lib/auth';
import { useEnter, useGo, useNext } from '@/lib/navigation';

/**
 * Retour de LinkedIn ou Google par lien profond. D'ordinaire l'écran d'accès, encore en
 * mémoire, termine le parcours ; celui-ci le fait si le téléphone a fermé l'app entre-temps.
 */
export default function AuthCallbackScreen() {
  const { code } = useLocalSearchParams<{ code?: string }>();
  const next = useNext();
  const enter = useEnter();
  const go = useGo();
  const router = useRouter();

  useEffect(() => {
    if (isWaitingForProvider()) {
      // Android ouvre aussi ce lien : on rend la main à l'écran d'accès, qui affiche le résultat.
      if (router.canGoBack()) router.back();
      return;
    }
    void (async () => {
      const result = code ? await exchangeCode(code).catch(() => ({ error: 'provider' as const })) : { error: 'provider' as const };
      const entered = 'ok' in result && result.ok ? await enter(next) : result;
      if (entered.error) go(`${withNext('/adhesion', next)}&error=provider`);
    })();
    // Un code ne sert qu'une fois : l'effet ne doit pas être rejoué.
  }, [code]);

  return <Loading />;
}
