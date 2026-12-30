import { useEffect, useState } from 'react';
import { Redirect, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useLocale, useTranslations } from 'use-intl';
import {
  destination,
  LOOKING_FOR,
  missingFields,
  ONBOARDING_STEPS,
  parseOnboardingStep,
  WELCOME_PATH,
  withNext,
  type Circle,
  type OnboardingInput,
  type OnboardingStep,
} from '@connectlene/core';
import { colors, space } from '@connectlene/ui-tokens';
import { Retry } from '@/components/AccessGate';
import { BackButton } from '@/components/AuthParts';
import { Body, Button, Chip, ChoiceCard, ErrorText, Field, fonts, Lead, Loading, Screen, Title } from '@/components/ui';
import { api, ApiError } from '@/lib/api';
import { useGo, useNext } from '@/lib/navigation';
import { useSession, type Member } from '@/lib/session';

/** Étapes d'accueil 1 à 4 (écrans 04 à 07). L'étape en cours vient du serveur : l'app rouverte reprend là. */
export default function OnboardingScreen() {
  const step = parseOnboardingStep(useLocalSearchParams<{ etape: string }>().etape);
  const next = useNext();
  const session = useSession();
  if (session.status === 'loading') return <Loading />;
  if (session.status === 'error') return <Retry />;
  if (session.status === 'visitor') return <Redirect href={withNext('/connexion', next) as Href} />;
  const current = session.member.onboardingStep;
  if (!step || current === null || step > current) return <Redirect href={destination(current, next) as Href} />;
  return <Step key={step} step={step} next={next} member={session.member} />;
}

const FIELDS = { 1: ['fullName', 'profession'], 2: ['country', 'city'], 3: ['lookingFor'], 4: ['circles'] } as const;

function Step({ step, next, member }: { step: OnboardingStep; next: string; member: Member }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const go = useGo();
  const { refresh } = useSession();
  const [values, setValues] = useState({
    fullName: member.fullName ?? '',
    profession: member.profession ?? '',
    country: member.country ?? '',
    city: member.city ?? '',
    lookingFor: member.lookingFor,
    circles: member.circles,
  });
  const [circles, setCircles] = useState<Circle[] | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCircles = () => {
    setError(null);
    api.circles().then(
      (response) => setCircles(response.circles),
      () => setError('errors.generic'),
    );
  };
  useEffect(() => {
    if (step === 4) loadCircles();
  }, [step]);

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
    ? undefined
    : missing === 'circles'
      ? t('onboarding.step4.missing')
      : t('onboarding.missing', { field: labels[missing] });

  const toggle = (field: 'lookingFor' | 'circles', value: string) =>
    setValues((v) => ({
      ...v,
      [field]: v[field].includes(value) ? v[field].filter((x) => x !== value) : [...v[field], value],
    }));

  async function submit() {
    setPending(true);
    setError(null);
    try {
      const input = { step, values: Object.fromEntries(FIELDS[step].map((f) => [f, values[f]])) } as OnboardingInput;
      const { onboardingStep } = await api.onboarding(input);
      // Relu avant de changer d'écran : l'écran suivant se fie à l'étape connue du serveur.
      await refresh();
      if (onboardingStep === null) go(next);
      else router.replace(withNext(`${WELCOME_PATH}/${step + 1}`, next) as Href);
    } catch (failure) {
      setError(failure instanceof ApiError ? failure.messageKey : 'errors.generic');
      setPending(false);
    }
  }

  const text = (name: 'fullName' | 'profession' | 'country' | 'city', hint: string, maxLength: number) => (
    <Field
      label={labels[name]}
      hint={hint}
      value={values[name]}
      onChangeText={(value) => setValues((v) => ({ ...v, [name]: value }))}
      maxLength={maxLength}
    />
  );

  const back = () => router.replace(withNext(`${WELCOME_PATH}/${step - 1}`, next) as Href);

  return (
    <Screen
      header={step > 1 ? <BackButton onPress={back} /> : undefined}
      actions={
        <>
          {missingText ? (
            <Body tone="soft" center accessibilityLiveRegion="polite">
              {missingText}
            </Body>
          ) : null}
          <Button
            label={step === 4 ? t('onboarding.step4.continue', { count: values.circles.length }) : t('common.continue')}
            icon="fleche-droite"
            hint={missingText}
            disabled={Boolean(missing) || pending}
            onPress={() => void submit()}
          />
        </>
      }
    >
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={t('a11y.progress')}
        accessibilityValue={{ min: 1, max: total, now: step, text: progress }}
        style={styles.progress}
      >
        <Text style={styles.stepText}>{progress}</Text>
        <View style={styles.segments}>
          {ONBOARDING_STEPS.map((n) => (
            <View key={n} style={[styles.segment, n <= step && styles.segmentDone]} />
          ))}
        </View>
      </View>
      <View style={styles.heading}>
        <Title>{t(`onboarding.step${step}.title`)}</Title>
        {step === 1 ? null : <Lead>{t(`onboarding.step${step}.lead`)}</Lead>}
      </View>
      {error ? <ErrorText>{t(error as 'errors.generic')}</ErrorText> : null}
      {step === 1 ? (
        <>
          {text('fullName', t('onboarding.step1.fullNameHint'), 120)}
          {text('profession', t('onboarding.step1.professionHint'), 120)}
        </>
      ) : null}
      {step === 2 ? (
        <>
          {text('country', t('onboarding.step2.countryHint'), 80)}
          {text('city', t('onboarding.step2.cityHint'), 80)}
        </>
      ) : null}
      {step === 3 ? (
        <>
          <View style={styles.chips}>
            {LOOKING_FOR.map((id) => (
              <Chip
                key={id}
                label={t(`onboarding.step3.options.${id}`)}
                checked={values.lookingFor.includes(id)}
                onPress={() => toggle('lookingFor', id)}
              />
            ))}
          </View>
          <Text style={styles.count}>
            {values.lookingFor.length > 0 ? t('onboarding.step3.count', { count: values.lookingFor.length }) : t('onboarding.optional')}
          </Text>
        </>
      ) : null}
      {step === 4 ? (
        <View style={styles.cards}>
          {circles?.map(({ slug, name }) => (
            <ChoiceCard
              key={slug}
              icon="cercles"
              label={name[locale]}
              checked={values.circles.includes(slug)}
              onPress={() => toggle('circles', slug)}
            />
          ))}
          {!circles && error ? <Button label={t('common.retry')} variant="secondary" onPress={loadCircles} /> : null}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  progress: { gap: space[8] },
  stepText: { fontFamily: fonts.strong, fontSize: 16, lineHeight: 24, color: colors.texteSecondaire },
  segments: { flexDirection: 'row', gap: 6 },
  segment: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.bordureDouce },
  segmentDone: { backgroundColor: colors.actionPrincipale },
  heading: { gap: space[8] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space[12] },
  cards: { gap: space[16] },
  count: { fontFamily: fonts.figures, fontSize: 16, lineHeight: 22, color: colors.texteSecondaire },
});
