import { randomUUID } from 'node:crypto';
import { expect, test, type Page } from '@playwright/test';
import { createMember, newEmail, PASSWORD, query, signupEvents, SUPABASE_URL } from './db';
import { dismissConsent, logIn } from './helpers';

test.beforeEach(async ({ context, baseURL }) => dismissConsent(context, baseURL!));

const next = (page: Page) => page.getByRole('main').getByRole('button', { name: /^Continuer/ });

async function signUp(page: Page, email: string, password = PASSWORD) {
  await page.getByRole('button', { name: 'Utiliser mon e-mail' }).click();
  await page.getByLabel('E-mail', { exact: true }).fill(email);
  await page.getByLabel('Mot de passe', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Créer mon compte' }).click();
}

// E01-REQ-17 à 22, 28, 29 — le parcours complet depuis un profil.
test('visiteur sur /membres/x → inscription → 4 étapes → /membres/x', async ({ page, baseURL }) => {
  const email = newEmail();
  const started = Date.now();
  await page.goto('/membres/x');
  await page.getByRole('main').getByRole('link', { name: 'Rejoindre ConnectLène' }).click();
  const main = page.getByRole('main');
  await expect(main.getByRole('button', { name: 'Continuer avec LinkedIn' })).toBeVisible();
  await expect(main.getByRole('button', { name: 'Continuer avec Google' })).toBeVisible();
  // E01-REQ-18, 30
  await expect(main.getByRole('link', { name: 'charte de la communauté' })).toHaveAttribute('href', '/charte');
  await expect(main.getByRole('link', { name: 'conditions d’utilisation' })).toHaveAttribute('href', '/conditions');
  await expect(main.getByText(/badge «\sMembre vérifié\s» arrive après un contrôle de l’équipe/)).toBeVisible();
  await signUp(page, email);

  // E01-REQ-19 : session ouverte tout de suite, étape 1.
  await expect(page).toHaveURL(`${baseURL}/bienvenue/1?next=%2Fmembres%2Fx`);
  await expect(page.getByText('Étape 1 sur 4', { exact: true })).toBeVisible();

  // E01-REQ-21 : métier vide → désactivé, champ nommé.
  await expect(next(page)).toBeDisabled();
  await page.getByLabel('Nom complet').fill('Fatou Test');
  await expect(next(page)).toBeDisabled();
  await expect(page.getByText(/Remplissez «\sMétier\s» pour continuer/)).toBeVisible();
  await page.getByLabel('Métier').fill('Juriste');
  await next(page).click();

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Où vivez-vous/);
  await expect(page.getByText('Votre ville est visible de la communauté.')).toBeVisible(); // E01-REQ-31
  await page.getByLabel('Pays').fill('Sénégal');
  await expect(page.getByText(/Remplissez «\sVille\s» pour continuer/)).toBeVisible();
  await page.getByLabel('Ville').fill('Dakar');
  await next(page).click();

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Que cherchez-vous/);
  await expect(next(page)).toBeEnabled(); // facultative
  await page.getByLabel('Un associé').check();
  await next(page).click();

  // E01-REQ-29 : 0 cercle désactivé, 1 accepté.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choisissez vos cercles');
  await expect(next(page)).toBeDisabled();
  await expect(page.getByText('Choisissez au moins un cercle pour continuer.')).toBeVisible();
  await page.getByLabel('Finance').check();
  await expect(next(page)).toHaveText('Continuer · 1 choisi');
  await next(page).click();

  // E01-REQ-22
  await expect(page).toHaveURL(`${baseURL}/membres/x`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Profil d’un membre');

  const [saved] = await query(
    `select m.full_name, m.profession, m.country, m.city, m.looking_for, m.onboarding_step
     from public.member m join auth.users u on u.id = m.id where u.email = $1`,
    [email],
  );
  expect(saved).toEqual({
    full_name: 'Fatou Test',
    profession: 'Juriste',
    country: 'Sénégal',
    city: 'Dakar',
    looking_for: ['partner'],
    onboarding_step: null,
  });

  // E01-REQ-28 : une ligne, avec date et méthode ; une reconnexion n'en ajoute pas.
  const events = await signupEvents(email);
  expect(events).toHaveLength(1);
  expect(events[0]).toMatchObject({ type: 'signup', method: 'email', invitation_id: null });
  expect(events[0]!.occurred_at.getTime()).toBeGreaterThan(started - 5_000);
  await page.getByRole('button', { name: 'Se déconnecter' }).click();
  await expect(page).toHaveURL(`${baseURL}/`);
  await page.goto('/connexion');
  await logIn(page, email, PASSWORD);
  await expect(page).toHaveURL(`${baseURL}/fil`);
  expect(await signupEvents(email)).toHaveLength(1);
});

test('E01-REQ-29 étape 4 : tous les cercles acceptés, sans maximum', async ({ page, baseURL }) => {
  const member = await createMember({ step: 4 });
  // La base locale n'a que 4 cercles ; le cinquième est vérifié par les tests de packages/core.
  await page.goto('/connexion');
  await logIn(page, member.email, PASSWORD);
  const boxes = page.getByRole('main').getByRole('checkbox');
  await expect(boxes).toHaveCount(4);
  for (const box of await boxes.all()) await box.check();
  await next(page).click();
  await expect(page).toHaveURL(`${baseURL}/fil`);
  expect(await query('select 1 from public.member_circle where member_id = $1', [member.id])).toHaveLength(4);
});

test('e-mail déjà utilisé : « Se connecter » proposé, pas de second compte', async ({ page, baseURL }) => {
  const member = await createMember();
  await page.goto('/adhesion?next=%2Fannuaire');
  await signUp(page, member.email);
  const field = page.getByLabel('E-mail', { exact: true });
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveAccessibleDescription(/Un compte existe déjà avec cet e-mail/);
  await page.getByRole('form').getByRole('link', { name: 'Se connecter' }).click();
  await expect(page).toHaveURL(`${baseURL}/connexion?next=%2Fannuaire`);
  expect(await query('select 1 from auth.users where email = $1', [member.email])).toHaveLength(1);
});

test('e-mail et mot de passe invalides : chaque champ porte son erreur', async ({ page }) => {
  await page.goto('/adhesion');
  await signUp(page, 'pas-un-email', 'court');
  await expect(page.getByLabel('E-mail', { exact: true })).toHaveAccessibleDescription(/adresse e-mail valide/);
  await expect(page.getByLabel('Mot de passe', { exact: true })).toHaveAccessibleDescription(/ne respecte pas encore toutes les règles/);
});

test('l’accueil reprend à l’étape où le membre s’est arrêté', async ({ page, baseURL }) => {
  const member = await createMember({ step: 3 });
  await page.goto('/connexion?next=%2Fannuaire');
  await logIn(page, member.email, PASSWORD);
  await expect(page).toHaveURL(`${baseURL}/bienvenue/3?next=%2Fannuaire`);
  await page.goto('/cercles/x'); // page réservée : retour à l'étape, en gardant la page
  await expect(page).toHaveURL(`${baseURL}/bienvenue/3?next=%2Fcercles%2Fx`);
  await page.goto('/bienvenue/4'); // pas de saut d'étape
  await expect(page).toHaveURL(/\/bienvenue\/3/);
  await page.getByRole('link', { name: 'Retour', exact: true }).click();
  await expect(page).toHaveURL(/\/bienvenue\/2/);
});

// E01-REQ-17, 22, 28 — LinkedIn et Google : départ réel vers Supabase Auth, puis retour simulé.
for (const { button, provider, method } of [
  { button: /Google$/, provider: 'google', method: 'google' },
  { button: /LinkedIn$/, provider: 'linkedin_oidc', method: 'linkedin' },
]) {
  for (const from of ['/adhesion', '/connexion']) {
    test(`E01-REQ-17 ${provider} depuis ${from} : redirection, retour et mesure`, async ({ page, baseURL }) => {
      let authorize: URL | undefined;
      await page.route(`${SUPABASE_URL}/auth/v1/authorize**`, (route) => {
        authorize = new URL(route.request().url());
        return route.fulfill({ body: 'provider' });
      });
      await page.goto(`${from}?next=%2Fannuaire`);
      await page.getByRole('button', { name: button }).click();
      await expect.poll(() => authorize?.searchParams.get('provider')).toBe(provider);
      const back = new URL(authorize!.searchParams.get('redirect_to')!);
      expect(`${back.origin}${back.pathname}`).toBe(`${baseURL}/auth/callback`);
      expect(back.searchParams.get('next')).toBe('/annuaire');

      // Le fournisseur a accepté : Supabase renvoie un code lié au défi PKCE du navigateur.
      const member = await createMember({ step: 1, provider, fullName: 'Nom Prérempli' });
      const code = randomUUID();
      await query(
        `insert into auth.flow_state (id, user_id, auth_code, code_challenge_method, code_challenge, provider_type,
           authentication_method, created_at, updated_at, auth_code_issued_at, provider_access_token, provider_refresh_token)
         values ($1, $2, $3, 's256', $4, $5, 'oauth', now(), now(), now(), '', '')`,
        [randomUUID(), member.id, code, authorize!.searchParams.get('code_challenge'), provider],
      );
      back.searchParams.set('code', code);
      await page.goto(back.href);
      await expect(page).toHaveURL(`${baseURL}/bienvenue/1?next=%2Fannuaire`);
      await expect(page.getByLabel('Nom complet')).toHaveValue('Nom Prérempli');
      const events = await signupEvents(member.email);
      expect(events.map((e) => e.method)).toEqual([method]);
    });
  }
}

test('fournisseur refusé : retour sur l’inscription avec un message', async ({ page, baseURL }) => {
  await page.goto('/auth/callback?next=%2Fannuaire&from=join&lang=fr&error=access_denied');
  await expect(page).toHaveURL(`${baseURL}/adhesion?next=%2Fannuaire&error=provider`);
  await expect(page.getByRole('main').getByRole('alert')).toHaveText(/n’a pas abouti/);
  await page.goto('/auth/callback?next=https%3A%2F%2Fevil.com&from=login&lang=en&code=faux');
  await expect(page).toHaveURL(`${baseURL}/en/connexion?next=%2Ffil&error=provider`);
});
