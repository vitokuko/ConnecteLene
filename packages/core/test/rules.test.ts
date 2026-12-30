import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  codeSchema,
  firstName,
  isCodeFormatValid,
  isPasswordValid,
  loginSchema,
  missingFields,
  nextOnboardingStep,
  onboardingInputSchema,
  parseOnboardingStep,
  passwordRules,
  signupMethodFromProvider,
  signupSchema,
  step4Schema,
  apiError,
  isApiErrorBody,
  startChecklist,
} from '../src/index';

test('E01-REQ-21 étape 1 : métier vide → champ « Métier » nommé', () => {
  assert.deepEqual(missingFields(1, { fullName: 'Awa Ndiaye', profession: '  ' }), ['profession']);
  assert.deepEqual(missingFields(1, { fullName: '', profession: '' }), ['fullName', 'profession']);
  assert.deepEqual(missingFields(1, { fullName: 'Awa', profession: 'Juriste' }), []);
});

test('étape 2 : pays et ville obligatoires ; étape 3 facultative', () => {
  assert.deepEqual(missingFields(2, { country: 'Sénégal', city: '' }), ['city']);
  assert.deepEqual(missingFields(3, {}), []);
});

test('E01-REQ-29 étape 4 : 0 cercle refusé, 1 et 5 acceptés', () => {
  assert.deepEqual(missingFields(4, { circles: [] }), ['circles']);
  assert.equal(step4Schema.safeParse({ circles: [] }).success, false);
  assert.equal(step4Schema.safeParse({ circles: ['finance'] }).success, true);
  assert.equal(step4Schema.safeParse({ circles: ['a', 'b', 'c', 'd', 'e'] }).success, true);
});

test('corps de POST onboarding validé par étape', () => {
  assert.equal(onboardingInputSchema.safeParse({ step: 1, values: { fullName: 'A', profession: 'B' } }).success, true);
  assert.equal(onboardingInputSchema.safeParse({ step: 1, values: { fullName: 'A' } }).success, false);
  assert.equal(onboardingInputSchema.safeParse({ step: 3, values: { lookingFor: ['partner', 'newCity'] } }).success, true);
  assert.equal(onboardingInputSchema.safeParse({ step: 3, values: { lookingFor: ['autre'] } }).success, false);
  assert.equal(onboardingInputSchema.safeParse({ step: 5, values: {} }).success, false);
});

test('étapes : lecture et suite', () => {
  assert.equal(parseOnboardingStep('2'), 2);
  assert.equal(parseOnboardingStep('5'), null);
  assert.equal(parseOnboardingStep('1x'), null);
  assert.equal(nextOnboardingStep(3), 4);
  assert.equal(nextOnboardingStep(4), null);
});

test('E01-REQ-24 format du code : 6 chiffres', () => {
  assert.equal(isCodeFormatValid('123456'), true);
  assert.equal(isCodeFormatValid('12345'), false);
  assert.equal(isCodeFormatValid('12345a'), false);
  assert.equal(codeSchema.safeParse({ email: 'a@b.co', code: '000000' }).success, true);
});

test('règles du mot de passe (écran 57)', () => {
  assert.deepEqual(passwordRules('abc'), { length: false, uppercase: false, digit: false });
  assert.deepEqual(passwordRules('Abcdefg1'), { length: true, uppercase: true, digit: true });
  assert.equal(isPasswordValid('abcdefg1'), false);
  assert.equal(signupSchema.safeParse({ email: ' Awa@Example.com ', password: 'Abcdefg1' }).data?.email, 'awa@example.com');
  assert.equal(loginSchema.safeParse({ email: 'pas-un-email', password: 'x' }).success, false);
});

test('E01-REQ-28 méthode d’inscription depuis le fournisseur', () => {
  assert.equal(signupMethodFromProvider('email'), 'email');
  assert.equal(signupMethodFromProvider('google'), 'google');
  assert.equal(signupMethodFromProvider('linkedin_oidc'), 'linkedin');
  assert.equal(signupMethodFromProvider('github'), null);
});

test('prénom', () => {
  assert.equal(firstName('Awa Marie Ndiaye'), 'Awa');
  assert.equal(firstName(null), '');
});

test('enveloppe d’erreur', () => {
  const { status, body } = apiError('unauthenticated');
  assert.equal(status, 401);
  assert.deepEqual(body, { error: { code: 'unauthenticated', messageKey: 'errors.unauthenticated' } });
  assert.equal(isApiErrorBody(body), true);
  assert.equal(isApiErrorBody({ ok: true }), false);
});

test('E01-REQ-26 « Pour bien démarrer » : 1 sur 3, puis 2 sur 3 avec deux cercles', () => {
  assert.equal(startChecklist({ circles: 1 }).filter((t) => t.done).length, 1);
  assert.equal(startChecklist({ circles: 2 }).filter((t) => t.done).length, 2);
});
