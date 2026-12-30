'use client';

import { useTranslations } from 'next-intl';
import { continueWithProvider } from '@/lib/actions/auth';
import { Button } from '../Button';
import styles from './Auth.module.css';

/** LinkedIn puis Google. À l'inscription (W04), LinkedIn est le bouton principal ; à la connexion (W10), les deux sont côte à côte. */
export function ProviderButtons({ next, from }: { next: string; from: 'login' | 'join' }) {
  const t = useTranslations('auth');
  return (
    <form action={continueWithProvider} className={from === 'join' ? styles.providers : styles.providersRow}>
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="from" value={from} />
      <Button type="submit" name="provider" value="linkedin_oidc" variant={from === 'join' ? 'primary' : 'secondary'} icon="profil" fullWidth>
        {t(from === 'join' ? 'withLinkedin' : 'linkedin')}
      </Button>
      <Button type="submit" name="provider" value="google" variant="secondary" icon="globe" fullWidth>
        {t(from === 'join' ? 'withGoogle' : 'google')}
      </Button>
    </form>
  );
}
