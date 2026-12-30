import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkCode,
  checkLogin,
  checkNewPassword,
  checkSignup,
  destination,
  isAuthOutage,
  loginFailure,
  savePasswordFailure,
  sendCodeFailure,
  signupFailure,
  verifyCodeFailure,
} from '../src/index';

const failure = (code: string, status = 400, message = '') => ({ code, status, message });

test('chaque champ invalide porte son erreur', () => {
  assert.deepEqual(checkSignup({ email: 'x', password: 'court' }).state, { fields: { email: 'emailInvalid', password: 'passwordWeak' } });
  assert.deepEqual(checkLogin({ email: 'a@b.co', password: '' }).state, { fields: { password: 'passwordRequired' } });
  assert.deepEqual(checkCode({ email: 'a@b.co', code: '12' }).state, { fields: { code: 'codeFormat' } });
  assert.deepEqual(checkNewPassword({ password: 'abc', confirm: 'abd' }).state, { fields: { password: 'passwordWeak' } });
  assert.deepEqual(checkNewPassword({ password: 'Abcdefg1', confirm: 'Abcdefg2' }).state, { fields: { confirm: 'passwordMismatch' } });
  assert.deepEqual(checkSignup({ email: 'A@b.co', password: 'Abcdefg1' }).data, { email: 'a@b.co', password: 'Abcdefg1' });
});

test('identifiants faux : aucun champ désigné', () => {
  assert.deepEqual(loginFailure(failure('invalid_credentials')), { error: 'invalidCredentials' });
});

test('e-mail déjà utilisé, limite atteinte, panne', () => {
  assert.deepEqual(signupFailure(failure('user_already_exists', 422)), { fields: { email: 'emailTaken' } });
  assert.deepEqual(signupFailure(failure('over_request_rate_limit', 429)), { error: 'rateLimited' });
  assert.deepEqual(signupFailure(failure('unexpected_failure', 500)), { error: 'generic' });
});

test('code : un renvoi trop rapide ne révèle pas le compte ; faux et expiré se valent', () => {
  const tooSoon = 'For security purposes, you can only request this after 42 seconds.';
  assert.deepEqual(sendCodeFailure(failure('over_email_send_rate_limit', 429, tooSoon)), { ok: true });
  assert.deepEqual(sendCodeFailure(failure('over_email_send_rate_limit', 429, 'email rate limit exceeded')), { error: 'rateLimited' });
  assert.deepEqual(verifyCodeFailure(failure('otp_expired', 403)), { fields: { code: 'codeInvalid' } });
  assert.deepEqual(verifyCodeFailure({ message: 'network' }), { error: 'generic' });
  assert.deepEqual(savePasswordFailure(failure('same_password', 422)), { ok: true });
});

test('destination : étape en cours, sinon la page demandée', () => {
  assert.equal(destination(2, '/membres/x'), '/bienvenue/2?next=%2Fmembres%2Fx');
  assert.equal(destination(null, '/membres/x'), '/membres/x');
});

test('panne du service d’authentification distinguée d’une session refusée', () => {
  for (const status of [undefined, 0, 429, 500, 503]) assert.equal(isAuthOutage({ status, message: '' }), true);
  for (const status of [400, 401, 403]) assert.equal(isAuthOutage({ status, message: '' }), false);
});
