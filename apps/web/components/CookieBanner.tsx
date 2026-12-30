'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE,
  CONSENT_VERSION,
  OPEN_CONSENT_EVENT,
  serializeConsent,
  type Consent,
} from '@/lib/consent';
import { routes } from '@/lib/site';
import { Button } from './Button';
import styles from './CookieBanner.module.css';

function saveConsent(consent: Consent) {
  document.cookie = `${CONSENT_COOKIE}=${serializeConsent(consent)}; Path=/; Max-Age=${CONSENT_MAX_AGE}; SameSite=Lax`;
}

/**
 * Bandeau cookies W01b (E01-REQ-06/07). Aucun cookie non essentiel n'existe en S1 :
 * « Tout accepter » enregistre seulement le choix, pour le jour où une mesure d'audience
 * sera ajoutée. Le focus va sur le titre à l'ouverture et revient ensuite là où il était
 * (ou au contenu principal).
 */
export function CookieBanner({ initialOpen, initialAudience }: { initialOpen: boolean; initialAudience: boolean }) {
  const t = useTranslations('cookies');
  const [open, setOpen] = useState(initialOpen);
  const [customizing, setCustomizing] = useState(false);
  const [audience, setAudience] = useState(initialAudience);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const bodyId = useId();
  const panelId = useId();

  useEffect(() => {
    function reopen() {
      returnTo.current = document.activeElement as HTMLElement | null;
      setCustomizing(false);
      setOpen(true);
    }
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (open) titleRef.current?.focus();
  }, [open]);

  const decide = useCallback((consent: Consent) => {
    saveConsent(consent);
    setAudience(consent.audience);
    setOpen(false);
    const target = returnTo.current ?? document.getElementById('contenu');
    returnTo.current = null;
    target?.focus();
  }, []);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="false" aria-labelledby={titleId} aria-describedby={bodyId} className={styles.banner}>
      <h2 id={titleId} ref={titleRef} tabIndex={-1} className={styles.title}>
        {t('title')}
      </h2>
      <p id={bodyId} className={styles.body}>
        {t('body')}{' '}
        <Link href={routes.privacy}>{t('learnMore')}</Link>
      </p>

      {customizing && (
        <div id={panelId} className={styles.panel}>
          <h3 className={styles.panelTitle}>{t('panelTitle')}</h3>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle}>{t('necessary.title')}</p>
              <p className={styles.rowBody}>{t('necessary.body')}</p>
            </div>
            <span className={styles.status}>{t('necessary.status')}</span>
          </div>
          <div className={styles.row}>
            <div>
              <p className={styles.rowTitle} id={`${panelId}-audience`}>
                {t('audience.title')}
              </p>
              <p className={styles.rowBody} id={`${panelId}-audience-body`}>
                {t('audience.body')}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={audience}
              aria-labelledby={`${panelId}-audience`}
              aria-describedby={`${panelId}-audience-body`}
              className={styles.switch}
              onClick={() => setAudience((v) => !v)}
            >
              <span aria-hidden="true" className={styles.track} />
              <span aria-hidden="true" className={styles.thumb} />
            </button>
          </div>
          <Button className={styles.save} onClick={() => decide({ v: CONSENT_VERSION, audience })}>
            {t('save')}
          </Button>
        </div>
      )}

      <div className={styles.actions}>
        <Button variant="secondary" size="medium" onClick={() => decide({ v: CONSENT_VERSION, audience: false })}>
          {t('reject')}
        </Button>
        <Button
          variant="text"
          size="medium"
          aria-expanded={customizing}
          aria-controls={customizing ? panelId : undefined}
          onClick={() => setCustomizing((v) => !v)}
        >
          {t('customize')}
        </Button>
        <Button variant="secondary" size="medium" onClick={() => decide({ v: CONSENT_VERSION, audience: true })}>
          {t('accept')}
        </Button>
      </div>
    </div>
  );
}
