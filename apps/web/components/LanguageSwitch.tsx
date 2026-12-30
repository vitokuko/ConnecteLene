'use client';

import { useRef, useTransition, type KeyboardEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { locales, type Locale } from '@connectlene/i18n';
import { usePathname, useRouter } from '@/i18n/navigation';
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE } from '@/i18n/routing';
import styles from './LanguageSwitch.module.css';

/**
 * Bascule de langue FR | EN (INV-12) : `role="radiogroup"`, chaque option porte `lang`
 * et `aria-checked`. Flèches gauche/droite pour changer d'option (tabindex itinérant).
 * Le choix est gardé dans le cookie de langue (strictement nécessaire, 1 an).
 */
export function LanguageSwitch({ size = 'medium', onChange }: { size?: 'medium' | 'large'; onChange?: () => void }) {
  const t = useTranslations();
  const current = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();
  const refs = useRef<Partial<Record<Locale, HTMLButtonElement | null>>>({});

  function choose(next: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${next}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax`;
    onChange?.();
    if (next === current) return;
    // Les paramètres suivent, dont `next` : la page demandée ne se perd pas en changeant de langue (INV-3).
    startTransition(() => router.replace(`${pathname}${window.location.search}`, { locale: next, scroll: false }));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!delta) return;
    event.preventDefault();
    const index = locales.indexOf(current as Locale);
    const next = locales[(index + delta + locales.length) % locales.length] as Locale;
    refs.current[next]?.focus();
    choose(next);
  }

  return (
    <div
      role="radiogroup"
      aria-label={t('a11y.languageSwitch')}
      className={`${styles.group} ${size === 'large' ? styles.large : ''}`}
      onKeyDown={onKeyDown}
    >
      {locales.map((l) => {
        const checked = l === current;
        return (
          <button
            key={l}
            ref={(el) => {
              refs.current[l] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            lang={l}
            className={styles.option}
            onClick={() => choose(l)}
          >
            {t(`language.${l}.short`)}
            <span className="sr-only"> {t(`language.${l}.name`)}</span>
          </button>
        );
      })}
    </div>
  );
}
