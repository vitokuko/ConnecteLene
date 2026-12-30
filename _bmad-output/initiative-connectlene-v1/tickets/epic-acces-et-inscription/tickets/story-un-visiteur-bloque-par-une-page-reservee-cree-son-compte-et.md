---
id: 2
type: story
title: "Un visiteur bloqué par une page réservée crée son compte et revient sur sa page"
parent: epic-acces-et-inscription
covers: [E01-REQ-12, E01-REQ-13, E01-REQ-14, E01-REQ-15, E01-REQ-16, E01-REQ-17, E01-REQ-18, E01-REQ-19, E01-REQ-20, E01-REQ-21, E01-REQ-22, E01-REQ-23, E01-REQ-24, E01-REQ-25, E01-REQ-26, E01-REQ-27, E01-REQ-28, E01-REQ-29, E01-REQ-30, E01-REQ-31]
okrs: [OKR-4, OKR-5]
invariants: [INV-1, INV-2, INV-3, INV-4, INV-12, INV-13]
context: [_bmad-output/ux-connectlene/EXPERIENCE.md, _bmad-output/ux-connectlene/decisions-ux.md, connectlene-bmad/connectlene-handoff-bmad.md, connectlene-bmad/fr.json, connectlene-bmad/en.json]
after: [1]
refined: true
hitl: true
risk: high
---

# Un visiteur bloqué par une page réservée crée son compte et revient sur sa page

## Description

Un visiteur qui ouvre une page réservée rejoint ConnectLène, passe les 4 étapes d'accueil et retrouve la page qu'il voulait, sur le web et dans l'application. Un membre se reconnecte ou retrouve son mot de passe. Une personne crée les comptes développeur LinkedIn et Google (connexion par ces services) avant le build.

## Requirements

**Page d'accès réservé (sans maquette à jour : W05b, W05c et M05 montrent encore « Demander mon accès »)**
- **E01-REQ-12 — Page d'accès :** IF un visiteur ouvre l'Annuaire, un profil, une entreprise, une opportunité, un cercle ou le fil, THEN ConnectLène shall montrer la page d'accès réservé.
- **E01-REQ-13 — Publication partagée :** IF un visiteur ouvre le lien d'une publication, THEN ConnectLène shall montrer la page d'accès « Les publications sont réservées aux membres » (W05c).
- **E01-REQ-14 — Actions de la page d'accès :** La page d'accès shall proposer « Rejoindre ConnectLène » en action principale et « Se connecter » en action secondaire (D-01).
- **E01-REQ-15 — Pas de demande d'accès :** La page d'accès shall montrer zéro bouton « Demander mon accès » (D-01).
- **E01-REQ-16 — Fond flouté :** La page d'accès shall montrer l'aperçu flouté de l'arrière-plan comme une image fixe.
- **Titre de la page d'accès :** La page d'accès shall afficher le titre propre au contenu demandé (`access.directoryMembersOnly`, `access.postsMembersOnly`, ou un titre ajouté au glossaire pour profil, entreprise, opportunité, cercle).

**Inscription et accueil**
- **E01-REQ-17 — Méthodes d'inscription :** La page d'inscription shall proposer LinkedIn, Google et l'e-mail (W04, écran 03).
- **E01-REQ-18 — Conditions acceptées :** La page d'inscription shall indiquer que continuer vaut acceptation de la Charte et des Conditions d'utilisation, avec un lien vers chacune.
- **Inscription par e-mail :** WHEN une personne choisit « Utiliser mon e-mail », ConnectLène shall demander l'e-mail et un mot de passe.
- **E-mail déjà utilisé :** IF l'e-mail appartient déjà à un membre, THEN ConnectLène shall proposer « Se connecter » à la place de l'inscription.
- **E01-REQ-19 — Accès immédiat :** WHEN une personne termine son inscription, ConnectLène shall ouvrir l'espace membre sans validation de l'équipe.
- **E01-REQ-20 — Quatre étapes d'accueil :** WHEN un nouveau membre a créé son compte, ConnectLène shall présenter les étapes 1 à 4 des écrans 04 à 07.
- **E01-REQ-21 — Étape incomplète :** IF un champ obligatoire d'une étape est vide, THEN ConnectLène shall garder « Continuer » désactivé et nommer le champ manquant.
- **Champs obligatoires :** Les étapes d'accueil shall rendre obligatoires le nom complet, le métier, le pays et la ville.
- **E01-REQ-29 — Cercles au choix :** L'étape 4 d'accueil shall accepter un cercle au minimum, sans nombre maximal imposé (D-29).
- **E01-REQ-30 — Badge annoncé plus tard :** L'écran de création de compte shall annoncer que l'équipe du back-office accorde le badge « Membre vérifié » après un contrôle (D-30).
- **E01-REQ-31 — Ville sans suggestion :** L'étape 2 d'accueil shall expliquer que la ville est visible de la communauté, sans promettre de présenter des membres (D-31).
- **E01-REQ-26 — Pour bien démarrer :** WHEN un nouveau membre ouvre l'Accueil pour la première fois, l'Accueil shall montrer la liste « Pour bien démarrer » (écran 51).
- **E01-REQ-27 — Navigation membre :** L'espace membre shall présenter Fil, Cercles, Annuaire, Événements, Messages sur le web, et Accueil, Cercles, Événements, Messages, Profil dans l'application (D-02, D-03).
- **E01-REQ-22 — Retour à la page demandée :** WHEN un visiteur termine une inscription ou une connexion commencée depuis une page d'accès, ConnectLène shall ouvrir la page demandée (INV-3).
- **E01-REQ-28 (OKR-4, OKR-5) — Mesure des inscriptions :** WHEN une personne termine son inscription, ConnectLène shall enregistrer la date, la méthode d'inscription et l'invitation utilisée.

**Connexion et mot de passe**
- **E01-REQ-23 — Méthodes de connexion :** La page de connexion shall accepter LinkedIn, Google, ou l'e-mail avec un mot de passe.
- **Identifiants faux :** IF l'e-mail ou le mot de passe est faux, THEN ConnectLène shall afficher un message unique qui ne dit pas lequel est faux.
- **E01-REQ-24 — Mot de passe oublié :** WHEN un membre demande un nouveau mot de passe, ConnectLène shall envoyer un code à 6 chiffres à son e-mail.
- **E01-REQ-25 — Code refusé :** IF le code est faux ou expiré, THEN ConnectLène shall refuser le changement et proposer un nouveau code.

**Écrans (Figma, node-id) :** W04 Adhésion 138:1390 · W05b Annuaire, visiteur 321:5552 · W05c Publication, visiteur 323:6074 · M05 Annuaire, visiteur mobile 343:14691 · app 01 Lancement 33:4 · 02 Bienvenue 33:92 · 03 Créer un compte 33:202 · 04 à 07 Étapes 33:243, 33:289, 35:294, 35:364 · 09 Accueil 35:857 · parcours 9 (accueil nouveau membre, mot de passe oublié) 184:4549.

**Clés de traduction :** `auth.join`, `auth.login`, `auth.signup`, `auth.forgot`, `auth.sendCode`, `auth.checkEmail`, `auth.code`, `auth.newPassword`, `auth.showPassword`, `access.directoryMembersOnly`, `access.postsMembersOnly`, `access.postsBadge`, `access.haveReferral`, `onboarding.checklist`, `nav.home`, `nav.circles`, `nav.events`, `nav.messages`, `nav.profile`, `nav.directory`, `nav.posts`, `common.continue`, `common.back`. La clé `access.request` est retirée du glossaire (D-01).

## Invariants & Boundaries

- Binding invariants: `INV-1` (Rien pour les visiteurs), `INV-2` (Accès réservé ouvert), `INV-3` (Retour à la page demandée), `INV-4` (Aucun texte en dur), `INV-12` (Accessibilité), `INV-13` (Mêmes règles partout)
- Must not change: l'arrivée par un lien de parrainage (W16, M02) appartient à epic-parrainage ; cette story enregistre seulement l'invitation utilisée (E01-REQ-28).
- Must not change: l'import du parcours LinkedIn ou CV dans le profil appartient à epic-profils-et-verification.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-12 / 14 / 15 | Visiteur ouvre l'Annuaire, un profil, un cercle | Page d'accès avec « Rejoindre ConnectLène » et « Se connecter », sans « Demander mon accès » | Test de bout en bout |
| E01-REQ-13 | Visiteur ouvre un lien de publication | Page « Les publications sont réservées aux membres », zéro contenu de la publication | Test + contrôle réseau |
| E01-REQ-16 / INV-1 | Page d'accès, inspection réseau | Fond = une image ; aucun nom de membre dans les réponses | Contrôle réseau |
| E01-REQ-17 / 19 | Inscription par e-mail, LinkedIn, Google | Espace membre ouvert sans attente | Test de bout en bout |
| E-mail déjà utilisé | Inscription avec l'e-mail d'un membre | Proposition « Se connecter » | Test négatif |
| E01-REQ-20 / 21 | Étape 1 avec le métier vide | « Continuer » désactivé, champ « Métier » nommé | Test négatif |
| E01-REQ-22 | Visiteur sur un profil → inscription → étapes | Le profil demandé s'ouvre, connecté | Test de bout en bout |
| E01-REQ-23 / identifiants faux | Mauvais mot de passe | Message unique, sans préciser le champ | Test négatif |
| E01-REQ-24 / 25 | Code valide, puis code faux, puis code expiré | Changement accepté, puis refusé avec « nouveau code » | Test de bout en bout + négatif |
| E01-REQ-26 / 27 | Premier passage sur l'Accueil, web et app | « Pour bien démarrer » visible ; menus conformes à D-02, D-03 | Test de bout en bout |
| E01-REQ-29 | Étape 4 avec 0, 1 puis 5 cercles | 0 : « Continuer » désactivé ; 1 et 5 : acceptés | Test de bout en bout + négatif |
| E01-REQ-30 / 31 | Écrans 03 et 05, FR et EN | Textes D-30 et D-31, aucune promesse de membres à rencontrer | Relecture des libellés |
| E01-REQ-28 | Trois inscriptions (e-mail, Google, LinkedIn) | Trois enregistrements avec date et méthode | Requête sur les données |
| INV-13 | Mêmes cas sur le web et l'app | Mêmes résultats | Test de bout en bout |

Verify: Depuis l'Annuaire en visiteur, s'inscrire par e-mail sur le web puis par Google dans l'application : chaque fois l'Annuaire s'ouvre connecté après les 4 étapes, et l'inscription est enregistrée avec sa méthode.

## References

- parent — _bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/epic-acces-et-inscription.md, section Requirements
- design — _bmad-output/ux-connectlene/EXPERIENCE.md#information-architecture
- design — _bmad-output/ux-connectlene/decisions-ux.md, section Étape 1 — Accès et navigation
- design — https://www.figma.com/design/j5xCIaR3YXp45pK8fB8M4G?node-id=33-3
- tracker — https://trello.com/c/6NJOOtc0 (miroir Trello)

## Notes

- Decision: 2026-12-30 — au moins un cercle, au choix, rien d'imposé ; le titre de l'écran 07 devient « Choisissez vos cercles » (D-29).
- Decision: 2026-12-30 — l'écran 03 remplace « Profil vérifié par l'équipe ConnectLène » par « Badge « Membre vérifié » accordé après contrôle de l'équipe » (D-30).
- Decision: 2026-12-30 — l'écran 05 remplace le sous-titre par « Votre ville est visible de la communauté. » (D-31).
- Assumption: le code de réinitialisation expire après 15 minutes.
- Assumption: « Vous avez reçu un lien de parrainage ? » reste sur la page d'accès et explique d'ouvrir le lien reçu.
- Assumption: un visiteur qui ferme l'application pendant les étapes d'accueil les reprend à l'étape où il s'est arrêté.
- High risk check: tester le retour à la page demandée (E01-REQ-22) pour chaque type de page réservée, sur le web et l'app, y compris après une connexion LinkedIn qui quitte le site.
