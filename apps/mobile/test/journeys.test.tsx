import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import * as WebBrowser from 'expo-web-browser';
import { account, addAccount, CODE, fakeFetch, openSession, reset, signups, state } from './backend';

jest.mock('@/lib/supabase', () => ({ supabase: jest.requireActual('./backend').supabase }));
jest.mock('expo-font', () => ({ ...jest.requireActual('expo-font'), useFonts: () => [true, null] }));
jest.mock('expo-localization', () => ({ getLocales: () => [{ languageCode: 'fr' }] }));
jest.mock('expo-web-browser', () => ({ openAuthSessionAsync: jest.fn(), openBrowserAsync: jest.fn(), maybeCompleteAuthSession: jest.fn() }));

const PASSWORD = 'Baobab2026';

beforeEach(() => {
  reset();
  jest.mocked(WebBrowser.openAuthSessionAsync).mockReset();
  global.fetch = fakeFetch as unknown as typeof fetch;
});

const open = async (initialUrl: string) => void (await renderRouter('./app', { initialUrl }));
const press = async (name: string | RegExp) => void (await fireEvent.press(await screen.findByRole('button', { name })));
const fill = async (label: string, value: string) => void (await fireEvent.changeText(await screen.findByLabelText(label), value));
const title = (name: string | RegExp) => screen.findByRole('header', { name });
const path = () => (screen as unknown as { getPathname: () => string }).getPathname();
const continueButton = () => screen.findByRole('button', { name: /^Continuer/ });

// E01-REQ-12 à 15 — mêmes pages réservées et mêmes titres que le web.
test.each([
  ['/annuaire', 'L’annuaire est réservé aux membres'],
  ['/membres/x', 'Les profils sont réservés aux membres'],
  ['/entreprises/x', 'Les pages entreprise sont réservées aux membres'],
  ['/opportunites/x', 'Les opportunités sont réservées aux membres'],
  ['/cercles/x', 'Les cercles sont réservés aux membres'],
  ['/fil', 'Le fil est réservé aux membres'],
  ['/publications/x', 'Les publications sont réservées aux membres'],
])('visiteur sur %s : page d’accès', async (url, heading) => {
  await open(url);
  await title(heading);
  expect(screen.getByRole('button', { name: 'Rejoindre ConnectLène' })).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Se connecter' })).toBeOnTheScreen();
  expect(screen.queryByText(/Demander mon accès/)).toBeNull();
  expect(screen.getByText(/Ouvrez le lien reçu/)).toBeOnTheScreen();
  expect(screen.queryByRole('tab')).toBeNull();
  expect(screen.getByTestId('fond')).toBeOnTheScreen(); // E01-REQ-16
});

test('profil → inscription par e-mail → 4 étapes → profil', async () => {
  await open('/membres/x');
  await press('Rejoindre ConnectLène');
  await title('Créez votre compte');
  expect(screen.getByText(/accordé après contrôle de l’équipe/)).toBeOnTheScreen(); // E01-REQ-30
  await press('Utiliser mon e-mail');
  await fill('E-mail', 'fatou@example.test');
  await fill('Mot de passe', PASSWORD);
  await press('Créer mon compte');

  // E01-REQ-21
  await title('Présentez-vous');
  expect(await continueButton()).toBeDisabled();
  await fill('Nom complet', 'Fatou Test');
  expect(screen.getByText(/Remplissez «\sMétier\s» pour continuer/)).toBeOnTheScreen();
  expect(await continueButton()).toBeDisabled();
  await fill('Métier', 'Juriste');
  await press('Continuer');

  await title(/Où vivez-vous/);
  expect(screen.getByText('Votre ville est visible de la communauté.')).toBeOnTheScreen(); // E01-REQ-31
  await fill('Pays', 'Sénégal');
  await fill('Ville', 'Dakar');
  await press('Continuer');

  await title(/Que cherchez-vous/);
  await press('Continuer');

  // E01-REQ-29 : 0, 1 puis 5 cercles.
  await title('Choisissez vos cercles');
  const boxes = await screen.findAllByRole('checkbox');
  expect(boxes).toHaveLength(5);
  expect(await continueButton()).toBeDisabled();
  await fireEvent.press(boxes[0]!);
  expect(await continueButton()).toBeEnabled();
  for (const name of ['Tech et numérique', 'Santé', 'Entrepreneuriat', 'Droit']) await fireEvent.press(screen.getByRole('checkbox', { name }));
  await press('Continuer · 5 choisis');

  // E01-REQ-22, 28
  await title('Profil d’un membre');
  expect(path()).toBe('/membres/x');
  expect(account('fatou@example.test').member).toMatchObject({ fullName: 'Fatou Test', city: 'Dakar', onboardingStep: null });
  expect(signups).toEqual([{ email: 'fatou@example.test', method: 'email' }]);
});

test('e-mail déjà utilisé : « Se connecter » proposé', async () => {
  addAccount('awa@example.test');
  await open('/adhesion?next=%2Fannuaire');
  await press('Utiliser mon e-mail');
  await fill('E-mail', 'awa@example.test');
  await fill('Mot de passe', PASSWORD);
  await press('Créer mon compte');
  expect(await screen.findByText('Un compte existe déjà avec cet e-mail.')).toBeOnTheScreen();
  await press('Se connecter');
  await title(/Bon retour/);
  await fill('E-mail', 'awa@example.test');
  await fill('Mot de passe', PASSWORD);
  await press('Se connecter');
  await title('Annuaire');
  expect(path()).toBe('/annuaire');
});

test('mauvais mot de passe : message unique', async () => {
  addAccount('awa@example.test');
  await open('/connexion');
  for (const email of ['awa@example.test', 'inconnu@example.test']) {
    await fill('E-mail', email);
    await fill('Mot de passe', 'Mauvais2026');
    await press('Se connecter');
    expect(await screen.findByText('E-mail ou mot de passe incorrect.')).toBeOnTheScreen();
  }
});

test.each([
  ['Continuer avec Google', 'google', 'google'],
  ['Continuer avec LinkedIn', 'linkedin_oidc', 'linkedin'],
])('%s : retour, étapes, mesure', async (button, provider, method) => {
  addAccount('o@example.test', { provider, step: 1, fullName: 'Nom Prérempli' });
  jest.mocked(WebBrowser.openAuthSessionAsync).mockImplementation(async (url, redirect) => {
    expect(url).toContain(`provider=${provider}`);
    expect(new URL(url).searchParams.get('redirect_to')).toBe(`${redirect}?next=%2Fannuaire`);
    return { type: 'success', url: `${redirect}?code=o%40example.test&next=%2Fannuaire` };
  });
  await open('/adhesion?next=%2Fannuaire');
  await press(button);
  await title('Présentez-vous');
  expect(screen.getByLabelText('Nom complet')).toHaveDisplayValue('Nom Prérempli');
  expect(signups).toEqual([{ email: 'o@example.test', method }]);
});

test('fournisseur refusé : message ; fenêtre fermée : aucun message', async () => {
  await open('/adhesion');
  jest.mocked(WebBrowser.openAuthSessionAsync).mockResolvedValueOnce({ type: 'cancel' } as never);
  await press('Continuer avec Google');
  await waitFor(() => expect(screen.getByRole('button', { name: 'Continuer avec Google' })).toBeEnabled());
  expect(screen.queryByText(/n’a pas abouti/)).toBeNull();
  jest.mocked(WebBrowser.openAuthSessionAsync).mockResolvedValueOnce({ type: 'success', url: 'connectlene://auth/callback?error=access_denied' });
  await press('Continuer avec Google');
  expect(await screen.findByText(/n’a pas abouti/)).toBeOnTheScreen();
});

test('retour du fournisseur après fermeture de l’app par le téléphone', async () => {
  addAccount('o@example.test', { provider: 'google' });
  await open('/auth/callback?next=%2Fannuaire&code=o%40example.test');
  await title('Annuaire');
  expect(signups).toEqual([{ email: 'o@example.test', method: 'google' }]);
});

test('fournisseur refusé après fermeture de l’app : inscription avec message', async () => {
  await open('/auth/callback?next=%2Fannuaire&error=access_denied');
  await title('Créez votre compte');
  expect(screen.getByText(/n’a pas abouti/)).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'J’ai déjà un compte' })).toBeOnTheScreen();
});

test('mot de passe oublié : code faux, expiré, puis valide', async () => {
  addAccount('awa@example.test');
  await open('/connexion?next=%2Fannuaire');
  await press(/Mot de passe oublié/);
  await fill('E-mail', 'awa@example.test');
  await press('Recevoir le code');
  await title('Vérifiez vos e-mails');
  expect(state.codeSentTo).toBe('awa@example.test');
  expect(screen.getByText(/^Nouveau code possible dans/)).toBeOnTheScreen();
  expect(screen.queryByRole('button', { name: 'Renvoyer le code' })).toBeNull();
  await fill('Code à 6 chiffres', '00000');
  expect(screen.getByRole('button', { name: 'Valider' })).toBeDisabled();
  // Validation automatique au 6e chiffre (écran 60).
  await fill('Code à 6 chiffres', '000000');
  expect(await screen.findByText('Ce code est faux ou a expiré.')).toBeOnTheScreen();
  state.codeExpired = true;
  await fill('Code à 6 chiffres', CODE);
  expect(await screen.findByText('Ce code est faux ou a expiré.')).toBeOnTheScreen();
  state.codeExpired = false;
  await press('Valider');
  await title('Choisissez un nouveau mot de passe');
  expect(screen.getByRole('button', { name: 'Enregistrer le mot de passe' })).toBeDisabled();
  await fill('Nouveau mot de passe', 'Teranga2027');
  await fill('Confirmer le mot de passe', 'Teranga2027');
  await press('Enregistrer le mot de passe');
  await title('Votre mot de passe est enregistré.');
  await press('Continuer');
  await title('Annuaire');
  expect(account('awa@example.test').password).toBe('Teranga2027');
});

test('app rouverte pendant l’accueil : reprise à l’étape en cours', async () => {
  addAccount('awa@example.test', { step: 3 });
  openSession('awa@example.test');
  await open('/');
  await title(/Que cherchez-vous/);
});

test('E01-REQ-26/27 premier Accueil et barre à 5 onglets', async () => {
  addAccount('awa@example.test', { fullName: 'Fatou Test', circles: ['c0'] });
  openSession('awa@example.test');
  await open('/');
  await title('Accueil');
  expect(screen.getByText('Bonjour Fatou')).toBeOnTheScreen();
  expect(screen.getByRole('header', { name: 'Pour bien démarrer' })).toBeOnTheScreen();
  expect(screen.getByText('1 étape sur 3')).toBeOnTheScreen();
  const labels = ['Accueil', 'Cercles', 'Événements', 'Messages', 'Profil'];
  const tabs = screen.getAllByLabelText(new RegExp(`^(${labels.join('|')})(,|$)`));
  expect(tabs).toHaveLength(5);
  await fireEvent.press(tabs[4]!);
  await press('Se déconnecter');
  await title('Le cercle des talents africains');
});

test.each([false, true])('réseau coupé à l’ouverture (jeton expiré : %s) : la session est gardée, « Réessayer »', async (tokenExpired) => {
  addAccount('awa@example.test', { fullName: 'Fatou Test' });
  openSession('awa@example.test');
  Object.assign(state, { online: false, tokenExpired });
  await open('/');
  const retry = await screen.findByRole('button', { name: 'Réessayer' });
  state.online = true;
  await act(async () => void fireEvent.press(retry));
  await title('Accueil');
  expect(screen.getByText('Bonjour Fatou')).toBeOnTheScreen();
});
