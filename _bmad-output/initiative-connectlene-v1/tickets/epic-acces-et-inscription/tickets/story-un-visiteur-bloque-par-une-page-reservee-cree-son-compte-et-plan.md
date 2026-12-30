---
title: 'E01 S2 — Inscription, connexion et accès réservé (web et app)'
type: feature
ticket: '2'
created: '2026-12-30'
status: built
baseline_revision: '4b48c853888dc8a173df5df842433edf20d059bd'
route: full
route_source: auto
risk: high
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - _bmad-output/initiative-connectlene-v1/arch-spine-connectlene-v1/arch-spine-connectlene-v1.md
  - _bmad-output/ux-connectlene/EXPERIENCE.md
  - _bmad-output/ux-connectlene/decisions-ux.md
  - connectlene-bmad/connectlene-handoff-bmad.md
  - connectlene-bmad/fr.json
  - connectlene-bmad/en.json
  - _bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/tickets/story-un-visiteur-parcourt-le-site-public-en-francais-ou-en-anglai-plan.md
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Traces:** E01-REQ-12, E01-REQ-13, E01-REQ-14, E01-REQ-15, E01-REQ-16, E01-REQ-17, E01-REQ-18, E01-REQ-19, E01-REQ-20, E01-REQ-21, E01-REQ-22, E01-REQ-23, E01-REQ-24, E01-REQ-25, E01-REQ-26, E01-REQ-27, E01-REQ-28, E01-REQ-29, E01-REQ-30, E01-REQ-31, INV-1, INV-2, INV-3, INV-4, INV-12, INV-13, OKR-4, OKR-5

**Problem:** Un visiteur qui ouvre une page réservée tombe sur la 404 : il ne peut ni rejoindre ConnectLène, ni se connecter, ni retrouver la page voulue, sur le web comme dans l'application, qui n'existe pas encore.

**Approach:** Ajouter Supabase Auth (LinkedIn OIDC, Google, e-mail + mot de passe, code à 6 chiffres) avec `packages/db` (schéma, RLS), `packages/core` (règles et validation partagées) et `/api/v1` dans `apps/web` ; construire la page d'accès réservé, l'inscription, la connexion, le mot de passe oublié, les 4 étapes d'accueil et l'accueil membre sur le web ; puis créer `apps/mobile` (Expo SDK 58) avec les mêmes parcours et les mêmes règles.

## Boundaries & Constraints

**Always:**
- INV-1 : une page d'accès ne lit aucune table de membres ; le fond flouté est une image statique de `public/` (E01-REQ-16) ; le contenu d'une publication n'est jamais envoyé à un visiteur (E01-REQ-13).
- INV-2 : toute route réservée vue sans session rend la page d'accès, avec « Rejoindre ConnectLène » (principal) et « Se connecter » (secondaire), zéro « Demander mon accès ».
- INV-3 : la page demandée voyage dans un paramètre `next` validé (chemin interne seulement, jamais une URL externe) à travers inscription, connexion, retour LinkedIn/Google et les 4 étapes ; elle s'ouvre à la fin.
- INV-4 : chaque libellé vient de `packages/i18n` ; les clés nouvelles sont ajoutées en FR et EN ; les contrôles `check` et `lint:text` de S1 s'appliquent aussi à `apps/mobile`.
- INV-12 : WCAG 2.1 AA ; erreurs de champ liées par `aria-describedby` ; « Continuer » désactivé avec le champ manquant nommé (E01-REQ-21).
- INV-13 : les règles (champs obligatoires, au moins un cercle, format du code, validation de `next`) vivent dans `packages/core` et sont importées par le web, l'API et l'app.
- AD-2 : toute écriture métier (profil d'accueil, cercles choisis, `product_event`) passe par `/api/v1` ; RLS interdit l'écriture directe d'un client.
- OKR-4 / OKR-5 (E01-REQ-28) : une ligne `product_event` de type `signup` par compte créé, avec date, méthode (`email`, `google`, `linkedin`) et invitation (nulle en S2), écrite une seule fois.
- E01-REQ-19 : aucune confirmation d'e-mail ni validation de l'équipe avant l'accès.
- E01-REQ-24 / 25 : code à 6 chiffres envoyé par e-mail, valable 10 minutes (écran 56), nouveau code possible après 60 s ; un code faux ou expiré est refusé avec « Recevoir un nouveau code ».
- Identifiants faux : un seul message, qui ne dit pas si l'e-mail ou le mot de passe est faux.
- Mot « demande », jamais « besoin ».

**Décisions du 2026-12-30 (porteur) :**
- Pages membres pas encore construites (Annuaire, profil, entreprise, opportunité, cercle, fil, publication, Événements, Messages, Inviter un proche) : pour un membre connecté, une page vide de l'espace membre avec son titre et « bientôt disponible » ; le retour vers chacune est vérifiable.
- Cercles de l'étape 4 : S2 crée la table `circle` et la remplit avec les cercles de l'écran 07 (Finance, Tech et numérique, Santé, Entrepreneuriat), liste à confirmer par la cliente ; E04 la reprend.
- Textes : lus dans Figma le 2026-12-30 (écrans 01–07, 09, 51, 55–57, W04, W05b, W05c) et corrigés par D-01, D-29, D-30, D-31.
- LinkedIn et Google : boutons et retour `/auth/callback` livrés ; les tests automatiques vérifient la redirection et le retour avec une session simulée ; le vrai parcours se teste à la main quand les clés de la cliente arrivent.
- Code du mot de passe : valable 10 minutes, comme l'écran 56 (remplace l'hypothèse de 15 minutes de la story).
- LinkedIn : en S2, seul le nom est prérempli depuis LinkedIn ; écran 03 « Votre nom est prérempli depuis LinkedIn » au lieu de « on remplit tout pour vous » ; la ligne « Parcours importé depuis LinkedIn ou votre CV » de W04 est retirée jusqu'à E03.
- Application : tests de composants (Jest) sur la machine ; parcours vérifiés à la main sur téléphone avec Expo Go (pas de simulateur).

**Never:**
- Pas d'écran « Invitation reçue » (W16, M02) ni de logique de parrainage : epic-parrainage (E08).
- Pas d'import du parcours LinkedIn ou CV dans le profil : epic-profils-et-verification (E03).
- Pas de contenu réel de l'Annuaire, des profils, entreprises, opportunités, cercles, fil ou publications : leurs epics (E02, E03, E04, E09).
- Pas de back-office ni de compte d'équipe (`apps/admin`, `team_member`) : E10.
- Pas de `workers` ni d'`outbox` : les e-mails d'authentification sont envoyés par Supabase Auth.
- Pas d'outil d'analyse tiers : la mesure passe par `product_event`.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| E01-REQ-12/14/15 | Page réservée | visiteur sur `/annuaire`, `/membres/x`, `/entreprises/x`, `/opportunites/x`, `/cercles/x`, `/fil` | page d'accès, titre propre au contenu, « Rejoindre » + « Se connecter », 0 « Demander mon accès » | — |
| E01-REQ-13 | Publication partagée | visiteur sur `/publications/x` | « Les publications sont réservées aux membres », 0 contenu de la publication | — |
| E01-REQ-16 / INV-1 | Réseau de la page d'accès | réponses HTML et réseau | fond = une image ; 0 nom ou identifiant de membre | test échoue |
| E01-REQ-17/19 | Inscription e-mail | e-mail neuf + mot de passe | session ouverte, étape 1, sans attente | — |
| E01-REQ-17 | Inscription Google, LinkedIn | clic sur le bouton | redirection vers le fournisseur avec retour vers `/auth/callback?next=…` | fournisseur refusé : retour sur l'inscription avec message |
| E-mail déjà utilisé | Inscription | e-mail d'un membre | proposition « Se connecter », pas de second compte | — |
| E01-REQ-20/21 | Étape incomplète | étape 1, métier vide | « Continuer » désactivé, « Métier » nommé | — |
| E01-REQ-29 | Étape 4 | 0, 1 puis 5 cercles | 0 : désactivé ; 1 et 5 : acceptés | — |
| E01-REQ-22 / INV-3 | Retour | `/membres/x` → inscription → 4 étapes | `/membres/x` s'ouvre, connecté | `next=https://evil.com` → espace membre par défaut |
| E01-REQ-23 | Mauvais mot de passe | connexion | message unique sans préciser le champ | — |
| E01-REQ-24/25 | Code | valide, puis faux, puis après 10 min | accepté ; refusé + « nouveau code » ; refusé + « nouveau code » | — |
| E01-REQ-26/27 | Premier Accueil | nouveau membre | « Pour bien démarrer » visible ; menu web Fil, Cercles, Annuaire, Événements, Messages ; app Accueil, Cercles, Événements, Messages, Profil | — |
| E01-REQ-28 | Mesure | inscriptions e-mail, Google, LinkedIn | 3 lignes `product_event` `signup` avec date et méthode | reconnexion : 0 ligne de plus |
| INV-13 | App | mêmes cas dans `apps/mobile` | mêmes résultats | — |

</frozen-after-approval>

## Code Map

- `apps/web/lib/site.ts` -- `routes` (déjà `directory`, `login: '/connexion'`, `join: '/adhesion'`) ; ajouter les routes réservées et membres ici.
- `apps/web/proxy.ts` -- proxy de langue next-intl ; y chaîner le rafraîchissement de session Supabase (`@supabase/ssr`) sans casser la redirection `NEXT_LOCALE`.
- `apps/web/components/SiteShell.tsx` -- `CLIENT_NAMESPACES` : ajouter `auth`, `access`, `onboarding`, `member` pour les composants client.
- `apps/web/components/SiteHeader.tsx`, `MobileMenu.tsx` -- en-tête public ; l'espace membre a son propre en-tête (D-02).
- `apps/web/app/global-not-found.tsx` -- 404 ; les routes réservées ne doivent plus y tomber.
- `apps/web/e2e/visitor-boundary.spec.ts` -- étendre à chaque page d'accès (AD-4).
- `packages/i18n/messages/{fr,en}.json` -- `auth.*`, `access.*`, `onboarding.checklist`, `nav.*`, `common.continue/back` existent ; ajouter les titres d'accès (profil, entreprise, opportunité, cercle, fil), les textes D-29, D-30, D-31, les erreurs.
- `packages/i18n/scripts/check.ts`, `apps/web/scripts/no-hardcoded-text.ts` -- à étendre à `apps/mobile`.
- Figma (lu le 2026-12-30) :
  - W04 « Rejoignez le cercle » : « L'accès est immédiat. Le badge « Membre vérifié » arrive après un contrôle de l'équipe. » ; LinkedIn (principal), Google (secondaire), « Utiliser mon e-mail » (texte) ; lignes Cercles par métier, Gratuit sans publicité ; « En continuant, vous acceptez la charte de la communauté et les conditions d'utilisation. » ; panneau nuit « Le réseau sélectif des talents africains, partout dans le monde. » ; « Retour au site ».
  - W05b : en-tête « Annuaire des membres » avec recherche désactivée, fond flouté ; carte « L'annuaire est réservé aux membres » / « Pour protéger nos membres, leurs profils, leurs entreprises et leurs opportunités ne sont visibles qu'une fois connecté. » ; « Demander mon accès » → « Rejoindre ConnectLène » (D-01) ; « Vous avez reçu un lien de parrainage ? » + explication. W05c : « Publications de la communauté » / « Le fil d'actualité, les demandes et les échanges de la communauté ne sont visibles qu'une fois connecté. »
  - App 02 « Le cercle des talents africains » / « Rencontrez, recommandez et avancez ensemble, partout dans le monde. », « Rejoindre ConnectLène », « J'ai déjà un compte ».
  - Étape 1 « Présentez-vous » : Nom complet (« Affiché sur votre carte. »), Métier (« Ex. : ingénieur, juriste, designer… »). Étape 2 « Où vivez-vous ? » : Pays (« Votre pays de résidence actuel. »), Ville (« Visible de toute la communauté. »), sous-titre D-31. Étape 3 « Que cherchez-vous ? » (facultative, choix multiple : Un associé, Des experts, Des clients, Des opportunités, Cap sur une nouvelle ville ; « Choisissez autant de réponses que vous voulez. »). Étape 4 « Choisissez vos cercles » (D-29) / « Chaque cercle réunit des talents de tous les pays autour d'un métier. », bouton « Continuer · N choisis ». En-tête « Étape N sur 4 » + barre, « Retour ».
  - Écran 51 Accueil : « Bonjour {prénom} », « Qui peut vous aider aujourd'hui ? », « Pour bien démarrer » (« 1 étape sur 3 » : Compléter mon profil — Fait ; Rejoindre 2 cercles « Pour voir les demandes de votre métier » ; Inviter un proche « ConnectLène grandit par recommandation »), état vide « Votre fil est encore calme ».
  - Écrans 55–57 : « Mot de passe oublié ? » / « Recevoir le code » / « Revenir à la connexion » ; « Vérifiez vos e-mails » (6 cases, « Vous n'avez rien reçu ? Regardez dans les indésirables. », « Nouveau code possible dans 42 s », « Valider », « Changer d'adresse e-mail ») ; « Choisissez un nouveau mot de passe » : règles 8 caractères minimum, une majuscule, un chiffre, chacune « fait / manquant », « Confirmer le mot de passe », « Enregistrer le mot de passe ».
  - Ignorer le bouton thème des en-têtes (hors v1 web).
- Outils : Docker Desktop installé mais arrêté ; CLI Supabase absente (à ajouter en dépendance `supabase`) ; Xcode.app présent mais `xcode-select` pointe sur les outils en ligne de commande (pas de simulateur) ; pas d'Android SDK.

## Tasks & Acceptance

**Execution:**
- [x] `packages/db` -- `supabase/config.toml` (confirmations e-mail coupées, `otp_expiry = 600`, fournisseurs `linkedin_oidc` et `google` lus depuis l'environnement, modèle d'e-mail de récupération avec `{{ .Token }}`), migrations `member`, `circle`, `member_circle`, `product_event` + RLS -- AD-3, AD-2, E01-REQ-28.
- [x] `packages/core` -- schémas d'entrée (étapes 1 à 4, connexion, code), `safeNext()`, enveloppe d'erreur `{ error: { code, messageKey } }` et son README -- INV-13, INV-3.
- [x] `apps/web/app/api/v1/` -- `POST onboarding`, `GET circles`, `POST signup-event` (idempotent) -- AD-2, E01-REQ-28.
- [x] `apps/web/app/auth/callback/route.ts` -- échange du code PKCE, écriture de l'événement, redirection vers l'étape d'accueil ou `next` -- E01-REQ-17, 22.
- [x] `apps/web/app/[locale]/` -- `adhesion`, `connexion`, `mot-de-passe-oublie`, `bienvenue/[etape]`, routes réservées (`annuaire`, `membres/[id]`, `entreprises/[id]`, `opportunites/[id]`, `cercles/[slug]`, `fil`, `publications/[id]`) avec `AccessGate`, en-tête membre -- E01-REQ-12 à 27.
- [x] `apps/mobile` -- Expo SDK 58, Expo Router, `expo-auth-session` + schéma `connectlene://`, mêmes écrans 01–07, 09, barre à 5 onglets, i18n et tokens partagés -- INV-13, AD-14.
- [x] `apps/web/e2e/*.spec.ts` + tests de `packages/core` -- une spec par ligne de la matrice ; Mailpit de Supabase local pour lire le code -- vérification.

**Acceptance Criteria:**
- WHEN un membre connecté ouvre `/adhesion` ou `/connexion`, ConnectLène shall ouvrir l'espace membre.
- WHEN un visiteur ferme l'app pendant les étapes d'accueil puis la rouvre, l'app shall reprendre à l'étape où il s'est arrêté.
- La page d'accès shall afficher « Vous avez reçu un lien de parrainage ? » avec l'explication d'ouvrir le lien reçu.
- `pnpm turbo build typecheck check lint:text` shall réussir sans avertissement.

## Implementation Notes

**État au 2026-12-30 :** tout le code est écrit. `turbo build typecheck check lint:text test` : vert ; `packages/core` 22/22, `apps/mobile` 23/23, e2e web 121/121, bundle iOS construit (après l'alignement sur Figma).

**Reste à faire :**
1. Tests à la main : LinkedIn et Google avec les vraies clés, application avec Expo Go.

Alignement sur Figma (demandé par le porteur le 2026-12-30) : app et site repris d'après les maquettes, textes FR et EN compris.
- Écarts gardés : décisions D-01 à D-03 et D-29 à D-31, « demande » et jamais « besoin », aucun chiffre, témoignage, événement ou article inventé, pas de bouton de thème, bordures de champs plus foncées (contraste AA), logo provisoire, pas de délai de réponse promis.
- À confirmer par le porteur : l'historique de la page À propos (2024 Dakar, 2025 premiers cercles « en quelques heures ») et la FAQ « Qui peut rejoindre » (talents africains) face à « ouvert à tous ».

Choix faits pendant le build :
- Connexion, inscription et mot de passe passent par des actions serveur (`apps/web/lib/actions/auth.ts`) : aucune clé Supabase n'est envoyée au navigateur. Les étapes d'accueil passent par `POST /api/v1/onboarding`.
- Routes groupées : pages publiques dans `(public)` ; `SiteShell` est séparé en `DocumentShell` (document) et `PublicChrome` (en-tête, pied de page).
- Code à 6 chiffres : un seul champ au lieu des 6 cases de l'écran 56 (saisie automatique du code, lecteurs d'écran).
- Page d'accès : la recherche désactivée de W05b fait partie de l'image floutée.
- `/cercles`, `/messages` et `/inviter` sont réservées comme les autres. `/evenements` reste une 404 pour un visiteur (page publique de E06) et affiche « Bientôt disponible » à un membre.
- Règles partagées par le web et l'app : contrôle des formulaires et traduction des erreurs de Supabase dans `packages/core/src/auth-form.ts`.
- App : langue du téléphone (français sinon) ; session dans le trousseau du téléphone ; mêmes chemins que le web, donc le même `next`. Un visiteur ne voit pas la barre d'onglets. L'Annuaire s'ouvre par un bouton de l'Accueil en attendant la recherche.
- La mesure `signup` ne bloque pas l'accès : si elle échoue, `POST onboarding` la rejoue.
- Étape 4 : la base n'a que 4 cercles ; « 5 cercles acceptés » est vérifié dans `packages/core`, « les 4 » de bout en bout.
- Retour LinkedIn / Google : les specs vérifient la redirection vers Supabase Auth, puis échangent un vrai code PKCE inséré dans la base locale. Fournisseurs activés le 2026-12-30 avec les clés de `packages/db/supabase/.env.local` (voir `packages/db/README.md`).
- Supabase local : l'image Postgres 17.11.0.006 en cache est corrompue sur ce poste ; `packages/db/supabase/.temp/postgres-version` (ignoré par Git) fixe 17.12.0.013.

## Plan Change Log

## Review Triage Log

| Verdict | Suite | Remarque | Preuve |
|---|---|---|---|
| medium | patch | En-tête et menu mobile de la page d'accès sans `next` (INV-3) | `SiteHeader` et `MobileMenu` utilisaient `routes.login` / `routes.join` nus. Corrigé par la propriété `next` ; specs ajoutées. |
| medium | patch | `/evenements` ouvert à un membre dont l'accueil est inachevé | La page ne lisait pas `onboardingStep`. Redirection ajoutée ; spec ajoutée. |
| low | rejeté | `/evenements` : 404 sur le web, page d'accès dans l'app | Réel, mais un visiteur de l'app n'a pas d'onglets : seul un lien profond y mène. E06 livre la page publique. |
| medium | patch | App : page d'accès sans fond flouté (E01-REQ-16) | `AccessGate` mobile n'avait aucune image. Image fixe `assets/access-preview.jpg` tirée du SVG du web ; test ajouté, rendu à vérifier sur téléphone. |
| medium | patch | App hors ligne avec jeton expiré : membre vu comme visiteur | auth-js 2.121.0 rend `session: null` avec une erreur ; `refresh()` l'ignorait. Corrigé par `isAuthOutage` ; test ajouté. |
| high | patch | Panne de Supabase Auth lue comme « pas de session » ; l'app efface la sienne | `readMember` ignorait l'erreur de `getClaims`. Panne simulée : `/api/v1/me` répond 500 ; jeton illisible ou absent : 401. |
| high | patch | Migration sans `GRANT` sur les tables | Changelog Supabase 45329 : plus de droits d'office. `GRANT` ajoutés ; migration rejouée sans droits d'office dans une transaction annulée. |
| low | rejeté | Majuscule et chiffre du mot de passe non exigés par Supabase | Réel seulement pour qui appelle Supabase Auth hors du site et de l'app, sur son propre compte. Aucune valeur de `password_requirements` ne correspond aux règles de l'écran 57. |
| medium | patch | App : refus du fournisseur sans message après fermeture de l'app | `/auth/callback` ne transmettait pas l'erreur. Retour sur l'inscription avec message ; test ajouté. |
| high | patch | Adresses de retour de production exactes dans le README | Essai sur Supabase Auth : l'adresse exacte refuse `?next=…`, `**` l'accepte et refuse un autre domaine. README corrigé. |
| low | rejeté | AD-2 : `product_event` écrit par une action serveur | Le serveur web appelle la même fonction que `/api/v1` et la RLS bloque toujours les clients ; aucun chemin ne contourne une règle. Le retour OAuth, voulu par le plan, fait de même. |
| medium | patch | Mesure rejouée datée du jour du rejeu (OKR-5) | `occurred_at` prenait `now()`. Il reprend `member.created_at` ; spec ajoutée. |
| medium | patch | Règle du nom prérempli en double et divergente | `prefilledName` ne servait qu'à son test. Supprimé ; le SQL ignore les noms vides ; spec ajoutée. |

## Design Notes

- Accès : un composant serveur `AccessGate` par route réservée ; sans session il rend la page d'accès (titre selon le type), sinon le contenu membre. Il ne requête jamais de données avant d'avoir une session.
- `next` : `safeNext(value)` de `packages/core` accepte seulement un chemin qui commence par `/` et pas par `//` ; sinon renvoie l'Accueil membre.
- Méthode d'inscription : lue dans `user.app_metadata.provider` (`email`, `google`, `linkedin_oidc` → `linkedin`) au premier passage par l'API ; contrainte d'unicité `(member_id, type='signup')` pour l'idempotence.
- Accueil inachevé : `member.onboarding_step` (1–4, null = terminé) ; toute route membre renvoie vers l'étape en cours, en gardant `next`.
- E-mails d'authentification : Supabase Auth avec le SMTP de Brevo en production ; Mailpit en local.

## Verification

**Commands:**
- `pnpm supabase start` (Docker lancé) puis `pnpm turbo build typecheck check lint:text` -- expected: vert, sans avertissement.
- `pnpm --filter @connectlene/core test` -- expected: règles et `safeNext` verts.
- `pnpm --filter web test:e2e` -- expected: toutes les specs vertes, 0 violation axe AA, contrôle réseau INV-1 vert.
- `pnpm --filter mobile test` -- expected: tests de l'app verts.
