'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import {
  API_PATHS,
  isApiErrorBody,
  LOOKING_FOR,
  missingFields,
  ONBOARDING_STEPS,
  type OnboardingResponse,
  type OnboardingStep,
} from '@connectlene/core';
import { useRouter } from '@/i18n/navigation';
import { withNext } from '@/lib/access';
import { routes } from '@/lib/site';
import { Button, ButtonLink } from '../Button';
import { Field, FormAlert } from '../Field';
import { Icon } from '../Icon';
import authStyles from './Auth.module.css';
import styles from './Onboarding.module.css';

type Values = {
  fullName: string;
  profession: string;
  country: string;
  city: string;
  lookingFor: string[];
  circles: string[];
};

type Props = { step: OnboardingStep; next: string; initial: Values; circles: { slug: string; name: string }[] };

const FIELDS = { 1: ['fullName', 'profession'], 2: ['country', 'city'], 3: ['lookingFor'], 4: ['circles'] } as const;
const AUTOCOMPLETE = { fullName: 'name', profession: 'organization-title', country: 'country-name', city: 'address-level2' } as const;

/** Une étape d'accueil. « Continuer » reste désactivé, avec le champ manquant nommé (E01-REQ-21). */
export function OnboardingForm({ step, next, initial, circles }: Props) {
  const t = useTranslations();
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = ONBOARDING_STEPS.length;
  const progress = t('onboarding.stepOf', { step, total });
  const labels = {
    fullName: t('onboarding.step1.fullName'),
    profession: t('onboarding.step1.profession'),
    country: t('onboarding.step2.country'),
    city: t('onboarding.step2.city'),
  };
  const missing = missingFields(step, values)[0];
  const missingText = !missing
    ? null
    : missing === 'circles'
      ? t('onboarding.step4.missing')
      : t('onboarding.missing', { field: labels[missing] });

  function toggle(field: 'lookingFor' | 'circles', value: string) {
    setValues((v) => ({
      ...v,
      [field]: v[field].includes(value) ? v[field].filter((x) => x !== value) : [...v[field], value],
    }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (missing || pending) return;
    setPending(true);
    setError(null);
    try {
      const response = await fetch(API_PATHS.onboarding, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step, values: Object.fromEntries(FIELDS[step].map((f) => [f, values[f]])) }),
      });
      const body: unknown = await response.json();
      if (!response.ok) {
        setError(isApiErrorBody(body) ? body.error.messageKey : 'errors.generic');
        setPending(false);
        return;
      }
      if ((body as OnboardingResponse).onboardingStep === null) router.replace(next);
      else router.push(withNext(`${routes.welcome}/${step + 1}`, next));
    } catch {
      setError('errors.generic');
      setPending(false);
    }
  }

  const text = (name: 'fullName' | 'profession' | 'country' | 'city', hint: string) => (
    <Field
      name={name}
      type="text"
      label={labels[name]}
      hint={hint}
      autoComplete={AUTOCOMPLETE[name]}
      maxLength={step === 1 ? 120 : 80}
      required
      value={values[name]}
      onChange={(event) => setValues((v) => ({ ...v, [name]: event.target.value }))}
    />
  );
  const choices = (field: 'lookingFor' | 'circles', options: { value: string; label: string }[]) => (
    <fieldset className={field === 'circles' ? styles.cards : styles.choices}>
      <legend className="sr-only">{t(`onboarding.step${step}.title`)}</legend>
      {options.map(({ value, label }) => (
        <label key={value} className={field === 'circles' ? styles.cardChoice : styles.choice}>
          <input type="checkbox" checked={values[field].includes(value)} onChange={() => toggle(field, value)} />
          {field === 'circles' ? (
            <span className={styles.medallion}>
              <Icon name="cercles" />
            </span>
          ) : (
            <Icon name={values[field].includes(value) ? 'verifie' : 'plus'} size={20} />
          )}
          {label}
          {field === 'circles' ? (
            <span className={styles.mark}>{values[field].includes(value) ? <Icon name="verifie" size={20} /> : null}</span>
          ) : null}
        </label>
      ))}
    </fieldset>
  );

  return (
    <>
      <div className={styles.progress}>
        <p>{progress}</p>
        <div
          role="progressbar"
          aria-label={t('a11y.progress')}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={step}
          aria-valuetext={progress}
          className={styles.bar}
        >
          {ONBOARDING_STEPS.map((s) => (
            <span key={s} className={s <= step ? styles.done : undefined} />
          ))}
        </div>
      </div>
      <h1 className={authStyles.title}>{t(`onboarding.step${step}.title`)}</h1>
      {step === 1 ? null : <p className={authStyles.lead}>{t(`onboarding.step${step}.lead`)}</p>}
      {step === 3 ? <p className={authStyles.small}>{t('onboarding.optional')}</p> : null}
      <FormAlert>{error ? t(error as 'errors.generic') : null}</FormAlert>
      <form onSubmit={submit} noValidate className="stack">
        {step === 1 ? (
          <>
            {text('fullName', t('onboarding.step1.fullNameHint'))}
            {text('profession', t('onboarding.step1.professionHint'))}
          </>
        ) : null}
        {step === 2 ? (
          <>
            {text('country', t('onboarding.step2.countryHint'))}
            {text('city', t('onboarding.step2.cityHint'))}
          </>
        ) : null}
        {step === 3
          ? choices('lookingFor', LOOKING_FOR.map((value) => ({ value, label: t(`onboarding.step3.options.${value}`) })))
          : null}
        {step === 4 ? choices('circles', circles.map((circle) => ({ value: circle.slug, label: circle.name }))) : null}
        <p id="missing" aria-live="polite" className={authStyles.small}>
          {missingText}
        </p>
        <Button type="submit" icon="fleche-droite" fullWidth disabled={Boolean(missing) || pending} aria-describedby="missing">
          {step === 4 ? t('onboarding.step4.continue', { count: values.circles.length }) : t('common.continue')}
        </Button>
        {step > 1 ? (
          <ButtonLink href={withNext(`${routes.welcome}/${step - 1}`, next)} variant="text" icon="retour" fullWidth>
            {t('common.back')}
          </ButtonLink>
        ) : null}
      </form>
    </>
  );
}
