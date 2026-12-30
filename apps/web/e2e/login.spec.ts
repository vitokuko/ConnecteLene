import { expect, test } from '@playwright/test';
import { createMember, newEmail, PASSWORD, query, readCode } from './db';
import { dismissConsent, logIn } from './helpers';

test.beforeEach(async ({ context, baseURL }) => dismissConsent(context, baseURL!));

test('E01-REQ-23 mot de passe faux et e-mail inconnu : le même message', async ({ page }) => {
  const member = await createMember();
  await page.goto('/connexion');
  const main = page.getByRole('main');
  await expect(main.getByRole('button', { name: 'LinkedIn' })).toBeVisible();
  await expect(main.getByRole('button', { name: 'Google' })).toBeVisible();
  for (const [email, password] of [
    [member.email, 'Mauvais2026'],
    [newEmail(), PASSWORD],
  ] as const) {
    await page.goto('/connexion');
    await logIn(page, email, password);
    await expect(main.getByRole('alert')).toHaveText('E-mail ou mot de passe incorrect.');
    await expect(main.locator('[aria-invalid="true"]')).toHaveCount(0);
    await expect(page.getByLabel('E-mail', { exact: true })).toHaveValue(email);
  }
});

test('un membre connecté qui ouvre /adhesion ou /connexion va dans l’espace membre', async ({ page, baseURL }) => {
  const member = await createMember();
  await page.goto('/connexion');
  await logIn(page, member.email, PASSWORD);
  await expect(page).toHaveURL(`${baseURL}/fil`);
  for (const path of ['/adhesion', '/connexion']) {
    await page.goto(path);
    await expect(page).toHaveURL(`${baseURL}/fil`);
  }
});

// E01-REQ-24 / 25 — code faux, code expiré, puis code valide.
test('E01-REQ-24/25 mot de passe oublié', async ({ page, baseURL }) => {
  const member = await createMember();
  const fresh = 'Teranga2027';
  await page.goto('/connexion?next=%2Fannuaire');
  await page.getByRole('link', { name: /Mot de passe oublié/ }).click();
  await expect(page).toHaveURL(`${baseURL}/mot-de-passe-oublie?next=%2Fannuaire`);
  await page.getByLabel('E-mail', { exact: true }).fill(member.email);
  await page.getByRole('button', { name: 'Recevoir le code' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vérifiez vos e-mails');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  const resend = page.getByRole('button', { name: 'Renvoyer le code' });
  await expect(resend).toBeDisabled();
  await expect(page.getByText(/Nouveau code possible dans \d+\ss/)).toBeVisible();

  const code = await readCode(member.email);
  expect(code).toMatch(/^\d{6}$/);
  const field = page.getByLabel('Code à 6 chiffres');
  const submit = page.getByRole('button', { name: 'Valider' });

  await field.fill(code === '000000' ? '111111' : '000000');
  await submit.click();
  await expect(field).toHaveAccessibleDescription(/faux ou a expiré/);
  await expect(resend).toBeVisible();

  // Expiré : envoyé il y a plus de 10 minutes.
  const shift = (minutes: number) =>
    query(`update auth.users set recovery_sent_at = now() - make_interval(mins => $2) where id = $1`, [member.id, minutes]);
  await shift(11);
  await field.fill(code);
  await submit.click();
  await expect(submit).toBeEnabled();
  await expect(field).toHaveAccessibleDescription(/faux ou a expiré/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vérifiez vos e-mails');

  // Encore valable à 9 minutes.
  await shift(9);
  await submit.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choisissez un nouveau mot de passe');
  await page.getByLabel('Nouveau mot de passe').fill(fresh);
  await expect(page.getByRole('listitem').filter({ hasText: 'Une lettre majuscule' })).toHaveText(/fait/);
  await page.getByLabel('Confirmer le mot de passe').fill('Autre2027');
  await page.getByRole('button', { name: 'Enregistrer le mot de passe' }).click();
  await expect(page.getByLabel('Confirmer le mot de passe')).toHaveAccessibleDescription(/pas identiques/);
  await page.getByLabel('Confirmer le mot de passe').fill(fresh);
  await page.getByRole('button', { name: 'Enregistrer le mot de passe' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Votre mot de passe est enregistré.');
  await page.getByRole('main').getByRole('link', { name: 'Continuer' }).click();
  await expect(page).toHaveURL(`${baseURL}/annuaire`);

  await page.getByRole('button', { name: 'Se déconnecter' }).click();
  await expect(page).toHaveURL(`${baseURL}/`);
  await page.goto('/connexion');
  await logIn(page, member.email, PASSWORD);
  await expect(page.getByRole('main').getByRole('alert')).toHaveText('E-mail ou mot de passe incorrect.');
  await logIn(page, member.email, fresh);
  await expect(page).toHaveURL(`${baseURL}/fil`);
});

test('E01-REQ-25 un nouveau code est envoyé après 60 s', async ({ page }) => {
  const member = await createMember();
  await page.clock.install();
  await page.goto('/mot-de-passe-oublie');
  await page.getByLabel('E-mail', { exact: true }).fill(member.email);
  await page.getByRole('button', { name: 'Recevoir le code' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vérifiez vos e-mails');
  await readCode(member.email);
  await query(`update auth.users set recovery_sent_at = now() - interval '61 seconds' where id = $1`, [member.id]);
  for (let i = 0; i < 61; i++) await page.clock.runFor(1000);
  await page.clock.resume();
  await page.getByRole('button', { name: 'Renvoyer le code' }).click();
  await expect(page.getByText(/Nouveau code possible dans \d+\ss/)).toBeVisible();
  await readCode(member.email, 2);
});

test('mot de passe oublié : un e-mail inconnu ouvre le même écran', async ({ page }) => {
  await page.goto('/mot-de-passe-oublie');
  await page.getByLabel('E-mail', { exact: true }).fill(newEmail());
  await page.getByRole('button', { name: 'Recevoir le code' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vérifiez vos e-mails');
});
