---
title: "ConnectLène v1 — Architecture Spine"
template: arch-spine
version: 1.0.0
status: final
created: "2026-12-30"
updated: "2026-12-30"
sources:
  - ../initiative-connectlene-v1.md
  - ../prd-connectlene-v1/prd-connectlene-v1.md
  - ../../ux-connectlene/EXPERIENCE.md
  - ../../ux-connectlene/decisions-ux.md
  - ../../../connectlene-bmad/connectlene-handoff-bmad.md
  - ../tickets/epic-acces-et-inscription/epic-acces-et-inscription.md
---

# ConnectLène v1 — Architecture Spine

## Table of Contents

- [Context and inherited invariants](#context-and-inherited-invariants) — OKR, INV, projet neuf
- [Coupling radar](#coupling-radar) — besoins communes à plusieurs epics
- [Design paradigm and boundaries](#design-paradigm-and-boundaries) — trois applications, un backend
- [Invariants and decisions](#invariants-and-decisions) — AD-1 à AD-14
- [Consistency conventions](#consistency-conventions) — noms, formats, erreurs
- [Stack](#stack) — versions
- [Structural seed and operations](#structural-seed-and-operations) — environnements, coûts, dossiers, ERD
- [Contract index](#contract-index) — contrats partagés
- [Capability map](#capability-map) — epics vers modules
- [Explicitly deferred decisions](#explicitly-deferred-decisions) — laissé aux epics
- [Open questions](#open-questions) — à trancher
- [Assumptions](#assumptions) — hypothèses H-1 à H-6

## Context and inherited invariants

Projet neuf : aucun code existant ; le site actuel d'un autre prestataire est remplacé (reprise des données : OQ-4). Contrats d'entrée : l'[initiative](../initiative-connectlene-v1.md) et le [PRD](../prd-connectlene-v1/prd-connectlene-v1.md).

- **OKR à servir par l'instrumentation** : OKR-1 Demandes mentionnées (Passable 50 %, Good 70 %), OKR-2 Demandes résolues (25 %, 40 %), OKR-3 Membres qui aident (8, 15), OKR-4 Bascule (30, 40), OKR-5 Croissance (100, 150), OKR-6 Croissance par parrainage (30 %, 50 %), OKR-7 Délai de modération (90 %, 100 % en moins de 48 h). Aucun OKR ne fixe de latence ni de charge : le volume visé est de quelques centaines de membres en 6 mois.
- **Invariants hérités** : INV-1 Rien pour les visiteurs, INV-2 Accès réservé ouvert, INV-3 Retour à la page demandée, INV-4 Aucun texte en dur, INV-5 Consentement des messages, INV-6 Journal des décisions, INV-7 Rôles de l'équipe, INV-8 Double vérification, INV-9 Pas de mécanique LinkedIn, INV-10 Recommandations privées, INV-11 Modération après publication, INV-12 Accessibilité, INV-13 Mêmes règles partout.
- **Noms partagés** : Membre, Visiteur inscrit, Équipe, Demande, Mention, Cercle, Animateur, Événement, Inscription, Invitation, Signalement, Décision, Conversation, Article, Abonné (PRD, section Shared nouns and seams).
- Pas de parent `arch-enterprise`.

## Coupling radar

| Signal commun | Epics qui le partagent | Réponse |
|---|---|---|
| Session et identité (membre, équipe, visiteur) | tous | AD-3, AD-4 |
| Règles métier identiques web et app (INV-13) | tous | AD-1, AD-2 |
| Envois sortants avec consentement (WhatsApp, e-mail, push) | E05, E06, E07, E08, E10, E11 | AD-7 |
| Journal des décisions (badges, modération, rôles, exports, badge d'office) | E03, E08, E10, E11, E12 | AD-8 |
| Masquage automatique à 3 signalements | E02, E05, E10 | AD-9 |
| Mesure des OKR (mention, résolution, inscription, parrainage) | E01, E02, E04, E08, E10 | AD-10 |
| Contenus FR et EN saisis par l'équipe (articles, événements, cercles) | E04, E06, E07 | AD-5 |
| Fichiers (photos, documents 25 Mo, images d'événements, couvertures) | E02, E05, E06, E07 | AD-6 |
| Temps réel (messages, saisie, lecture) | E05 | AD-6 |
| Tâches planifiées (rappels, anonymisation à 6 mois, suppression à 30 jours, expiration des liens) | E06, E08, E11 | AD-7, AD-12 |
| Back-office séparé des membres, rôles et MFA | E03, E04, E06–E10, E12 | AD-11 |

## Design paradigm and boundaries

**Monolithe modulaire** : un backend de données unique, une couche d'API unique qui porte les règles métier, trois applications clientes. Aucun microservice : le volume (quelques centaines de membres) et une équipe inconnue (OQ-11) ne le justifient pas.

- `apps/web` : site public, espace membre web et API `/api/v1` (Next.js).
- `apps/admin` : back-office (Next.js), sur un sous-domaine séparé.
- `apps/mobile` : application iOS et Android (Expo).
- `packages/core` : règles métier, validation des entrées, droits ; seul endroit où une règle s'écrit (INV-13).
- `packages/db` : schéma, migrations, politiques d'accès de la base.
- `packages/i18n` : `fr.json` et `en.json` issus du glossaire (INV-4).
- `packages/ui-tokens` : variables de couleur, typographie et espacements de Figma, partagées par le web et l'app.
- `workers` : envois sortants et tâches planifiées (AD-7, AD-12).

```mermaid
flowchart TD
  WEB[apps/web\nsite public + espace membre] --> API
  MOB[apps/mobile\nExpo] --> API
  ADM[apps/admin\nback-office] --> API
  API[/api/v1 + packages/core\nrègles, droits, validation/] --> DB[(Supabase EU\nPostgres, Auth, Storage, Realtime)]
  API --> OUT[outbox]
  OUT --> WRK[workers]
  WRK --> BREVO[Brevo\ne-mail + WhatsApp]
  WRK --> PUSH[Expo Push]
  MOB -. temps réel messages .-> DB
  WEB -. temps réel messages .-> DB
  WEB --> I18N[packages/i18n]
  MOB --> I18N
  ADM --> I18N
```

**Sens des dépendances** : les applications dépendent de `packages/*` ; `packages/core` ne dépend d'aucune application ; seul l'API écrit dans la base (le temps réel ne fait que lire).

## Invariants and decisions

### AD-1 — Monorepo TypeScript, une règle écrite une fois
- **Binds:** all
- **Prevents:** une règle (limite d'invitations, 3 mentions, 24 h pour modifier un message) codée deux fois et différente entre le web et l'app.
- **Rule:** Le code vit dans un monorepo TypeScript ; chaque règle métier vit dans `packages/core` et les trois applications l'importent.
- **Why:** INV-13 et une petite équipe : un seul langage, un seul dépôt.

### AD-2 — Une seule API d'écriture
- **Binds:** all
- **Prevents:** l'app et le web qui écrivent dans la base par des chemins différents et contournent une règle ou un droit.
- **Rule:** Toute écriture passe par `/api/v1` (gestionnaires de routes de `apps/web`), qui appelle `packages/core` ; les politiques d'accès de la base (RLS) bloquent toute écriture directe d'un client.
- **Why:** les politiques RLS servent de seconde barrière, pas de lieu des règles.

### AD-3 — Identité : Supabase Auth, membres et équipe séparés
- **Binds:** E01, E03, E10, E11, E12
- **Prevents:** un compte membre qui obtient des droits du back-office, ou deux systèmes d'identité à maintenir.
- **Rule:** Supabase Auth gère les membres (LinkedIn OIDC, Google, e-mail et mot de passe, code à 6 chiffres par e-mail) et l'équipe (e-mail et mot de passe, MFA TOTP obligatoire, INV-8).
- **Rule (rôles):** Le rôle d'équipe (modérateur, administrateur) vit dans une table `team_member` lue côté serveur ; l'API refuse toute action hors rôle (INV-7).
- **Why:** les trois méthodes d'inscription de E01 et la MFA sont fournies d'origine ; LinkedIn passe par le fournisseur LinkedIn (OIDC), l'ancien étant déprécié ([doc Supabase](https://supabase.com/docs/guides/auth/social-login/auth-linkedin)).

### AD-4 — Frontière visiteur
- **Binds:** E01, E02, E06, E07, E09
- **Prevents:** une donnée de membre envoyée à un navigateur non connecté (INV-1).
- **Rule:** Les pages publiques et les pages d'accès sont rendues côté serveur à partir de requêtes qui ne lisent aucune table de membres ; les aperçus floutés sont des images statiques.
- **Rule (contrôle):** Un test automatique parcourt chaque page publique sans session et échoue si une réponse contient un identifiant ou un nom de membre.

### AD-5 — Traductions et contenus bilingues
- **Binds:** all
- **Prevents:** du texte en dur, des clés manquantes en anglais, ou des contenus FR/EN rangés de deux façons différentes.
- **Rule:** Les libellés viennent de `packages/i18n` au format ICU ; l'intégration continue échoue si une clé manque dans une langue ou si un texte visible est en dur (INV-4).
- **Rule (contenus):** Un contenu saisi par l'équipe porte un champ par langue ; le français est obligatoire ; sans anglais, l'anglais affiche le français avec la mention prévue (D-15 à D-17).

### AD-6 — Fichiers et temps réel
- **Binds:** E02, E05, E06, E07
- **Prevents:** des fichiers publics par erreur, ou deux mécanismes de temps réel.
- **Rule:** Les fichiers vont dans Supabase Storage, dans des espaces privés servis par liens signés ; seules les images publiques (couvertures d'articles, images d'événements publiés) sont dans un espace public.
- **Rule (limites):** L'API refuse tout fichier de plus de 25 Mo avant l'envoi.
- **Rule (temps réel):** Les messages, la saisie et la lecture passent par Supabase Realtime, limité aux participants d'une conversation.

### AD-7 — Envois sortants par une file unique, consentement vérifié
- **Binds:** E05, E06, E07, E08, E10, E11
- **Prevents:** un message envoyé deux fois, ou envoyé sans consentement (INV-5).
- **Rule:** L'API écrit chaque envoi (e-mail, WhatsApp, push) dans une table `outbox`, dans la même transaction que l'action qui le déclenche.
- **Rule (consentement):** Le worker vérifie le consentement du destinataire juste avant l'envoi ; un consentement retiré annule l'envoi.
- **Rule (fournisseurs):** E-mail et WhatsApp passent par Brevo (un seul fournisseur, société européenne, modèles WhatsApp approuvés) ; les notifications de l'app passent par Expo Push.
- **Why:** un seul point de contrôle pour le RGPD ; un envoi raté se rejoue sans doublon grâce à une clé d'unicité.

### AD-8 — Journal des décisions en ajout seul
- **Binds:** E03, E08, E10, E11, E12
- **Prevents:** une décision de l'équipe sans trace, ou une trace modifiable (INV-6).
- **Rule:** L'API écrit une ligne `decision` dans la même transaction que chaque action de badge, modération, rôle, export ou badge d'office ; personne ne modifie ni ne supprime une ligne.

### AD-9 — Masquage automatique dans la transaction du signalement
- **Binds:** E02, E05, E10
- **Prevents:** un contenu qui reste visible après son 3e signalement parce qu'un traitement différé a échoué (INV-11).
- **Rule:** L'API compte les signalements et masque le contenu dans la transaction du 3e signalement ; le seuil vient d'un réglage (question client n° 11).

### AD-10 — Événements produit pour les OKR
- **Binds:** E01, E02, E04, E08, E10
- **Prevents:** des OKR calculés différemment selon l'écran, ou un outil d'analyse tiers qui dépose des cookies sans consentement.
- **Rule:** L'API écrit une ligne `product_event` (type, membre, objet, date) pour chaque inscription, demande publiée, mention, conversation ouverte, demande résolue, invitation utilisée et signalement traité.
- **Rule (lecture):** Le tableau de bord B01 lit uniquement des vues calculées sur `product_event`.

### AD-11 — Back-office isolé
- **Binds:** E03, E04, E06, E07, E08, E09, E10, E12
- **Prevents:** du code ou des écrans du back-office livrés aux membres.
- **Rule:** Le back-office est l'application `apps/admin`, servie sur un sous-domaine séparé ; elle exige une session d'équipe avec MFA validée.

### AD-12 — Tâches planifiées dans les workers
- **Binds:** E06, E08, E11
- **Prevents:** des durées (30 jours, 6 mois, rappels la veille et 2 h avant) appliquées par des chemins différents.
- **Rule:** Les workers exécutent les tâches datées : rappels d'événements, expiration des liens d'invitation (30 jours), anonymisation des visiteurs inscrits (6 mois), suppression des comptes (30 jours).
- **Rule (reprise):** Chaque tâche est rejouable sans effet en double.

### AD-13 — Hébergement en Europe
- **Binds:** all
- **Prevents:** des données de membres hébergées hors du cadre RGPD sans décision.
- **Rule:** La base, les fichiers et les fonctions serveur sont hébergés dans une région de l'Union européenne.
- **Why:** RGPD pour les membres en France et en Irlande ; la conformité à la loi sénégalaise sur les données reste à confirmer par le juriste (OQ-8, question n° 21).

### AD-14 — Web et app livrés ensemble
- **Binds:** all
- **Prevents:** une app qui prend du retard sur le web et finit avec d'autres règles.
- **Rule:** Chaque story livre son comportement sur le web et dans l'app, sauf si la story ne concerne qu'une surface (le back-office, le site public). (hypothèse H-2)

## Consistency conventions

| Concern | Convention |
|---|---|
| Langue du code | Anglais dans le code et la base ; français dans l'interface, par les clés i18n |
| Noms du domaine | Membre `member` · Visiteur inscrit `guest_registrant` · Équipe `team_member` · Demande `request` · Mention `mention` · Cercle `circle` · Animateur `circle_host` · Événement `event` · Séance `event_session` · Inscription `registration` · Invitation `invitation` · Signalement `report` · Décision `decision` · Conversation `conversation` · Article `article` · Abonné `subscriber` |
| Mot interdit | « need » et « besoin » n'apparaissent ni dans le code ni dans l'interface ; on écrit `request` et « demande » |
| Identifiants | UUID v7 partout ; jamais d'identifiant séquentiel exposé |
| Dates | Stockées en UTC (ISO 8601) ; affichées dans le fuseau du membre (diaspora sur plusieurs fuseaux) |
| Téléphones | Format E.164 (`+221…`) ; WhatsApp utilise ce même numéro |
| Erreurs d'API | `{ "error": { "code": "invitation_expired", "messageKey": "invite.expired" } }` ; le client affiche la clé traduite |
| Validation | Schémas d'entrée dans `packages/core`, partagés par l'API, le web et l'app |
| Suppression | Suppression logique avec date ; une tâche planifiée purge ou anonymise selon la durée de la règle |
| Journalisation | Aucun nom, e-mail ni téléphone en clair dans les journaux techniques |
| Configuration | Les seuils réglables (3 signalements, 5 invitations par mois, 3 filleuls actifs, 3 mentions) vivent dans une table de réglages lue par `packages/core` |
| Accessibilité | Chaque composant partagé passe un test automatique WCAG AA avant fusion (INV-12) |

## Stack

Versions vérifiées sur le web le 30 décembre 2026 sauf mention « à vérifier » ; confirmer chaque numéro exact à l'installation.

| Name | Version |
|---|---|
| Node.js | 26 LTS ([nodejs.org](https://nodejs.org/en/blog/release/v26.0.0)) |
| Next.js (web, admin, API) | 16.5.x, ligne LTS active ([nextjs.org](https://nextjs.org/support-policy), [releases](https://releases.sh/vercel/next-js.md)) |
| React | 19.2 (de mémoire, à vérifier avec Next.js 16.5) |
| Expo (application) | SDK 58 stable ; SDK 59 en bêta, à ne pas utiliser ([expo.dev](https://expo.dev/changelog/sdk-58)) |
| TypeScript | dernière version stable (à vérifier) |
| Supabase (Postgres, Auth, Storage, Realtime) | service géré, région UE ([doc LinkedIn OIDC](https://supabase.com/docs/guides/auth/social-login/auth-linkedin)) |
| Brevo (e-mail, WhatsApp) | API v3, crédits WhatsApp au message ([brevo.com](https://www.brevo.com/whatsapp-api/)) |
| Expo Push, EAS Build | service géré |
| pnpm + Turborepo | dernières versions stables (à vérifier) |
| Hébergement web | Vercel, fonctions en région UE (hypothèse H-3) |

## Structural seed and operations

**Environnements** : `local` (Supabase local), `preview` (une par branche), `production`. Une base séparée par environnement ; jamais de données réelles hors production.

**Fournisseurs** : Supabase (UE), Vercel (UE), Brevo, Expo EAS. Les comptes développeur Apple, Google Play, LinkedIn et Google sont au nom de la cliente (hypothèse A-8 du PRD).

**Enveloppe d'exploitation** :
- Sauvegardes : sauvegarde quotidienne de la base avec restauration à un instant donné ; test de restauration avant la bascule.
- Disponibilité : pas d'objectif chiffré dans le PRD ; on s'appuie sur les services gérés.
- Coûts mesurés : WhatsApp est le seul coût au message ; plafond mensuel de crédits WhatsApp dans Brevo, et passage à l'e-mail si le plafond est atteint (OQ-8).
- Contrôles avant mise en ligne : test de frontière visiteur (AD-4), contrôle des traductions (AD-5), audit WCAG AA (INV-12), test de restauration.

**Dossiers** :

```
apps/
  web/        # site public, espace membre, /api/v1
  admin/      # back-office
  mobile/     # Expo
packages/
  core/       # règles métier, droits, validation
  db/         # schéma, migrations, politiques RLS
  i18n/       # fr.json, en.json
  ui-tokens/  # variables Figma
workers/      # outbox, tâches planifiées
```

```mermaid
erDiagram
  MEMBER ||--o{ REQUEST : publie
  REQUEST ||--o{ MENTION : recoit
  MEMBER ||--o{ MENTION : "est mentionné"
  MEMBER }o--o{ CIRCLE : rejoint
  CIRCLE ||--o{ REQUEST : cible
  CIRCLE ||--o{ CIRCLE_HOST : anime
  CIRCLE ||--o{ EVENT : propose
  EVENT ||--o{ EVENT_SESSION : comporte
  EVENT ||--o{ REGISTRATION : recoit
  GUEST_REGISTRANT ||--o{ REGISTRATION : fait
  MEMBER ||--o{ INVITATION : parraine
  REQUEST |o--o{ CONVERSATION : ouvre
  MEMBER ||--o{ REPORT : signale
  TEAM_MEMBER ||--o{ DECISION : prend
  ARTICLE }o--o{ SUBSCRIBER : "lettre"
```

## Contract index

| Contract | Status | Owning epic | Canonical path |
|---|---|---|---|
| Enveloppe d'erreur et conventions de `/api/v1` | à écrire au premier build | E01 | `packages/core` (README du module) |
| Schéma de la base et politiques RLS | à écrire, par epic | chaque epic | `packages/db/migrations` |
| Événements produit (types et champs) | à écrire | E02 | `arch-epic` de E02 |
| Table `outbox` et modèles de messages | à écrire | E06 | `arch-epic` de E06 |
| Table `decision` (journal) | à écrire | E10 | `arch-epic` de E10 |
| Clés de traduction | en place | tous | `connectlene-bmad/fr.json`, `connectlene-bmad/en.json` → `packages/i18n` |

## Capability map

| Epic | Modules | Décisions |
|---|---|---|
| E01 Accès et inscription | apps/web, apps/mobile, core, i18n | AD-1 à AD-5, AD-10, AD-14 |
| E02 Demandes | apps/web, apps/mobile, core | AD-2, AD-6, AD-9, AD-10 |
| E03 Profils et vérification | apps/web, apps/mobile, apps/admin | AD-3, AD-8, AD-11 |
| E04 Cercles | apps/web, apps/mobile, apps/admin | AD-5, AD-10, AD-11 |
| E05 Messagerie | apps/web, apps/mobile, core | AD-6, AD-7, AD-9 |
| E06 Événements | apps/web, apps/mobile, apps/admin, workers | AD-4, AD-5, AD-7, AD-12 |
| E07 Blog et lettre | apps/web, apps/admin, workers | AD-4, AD-5, AD-7 |
| E08 Parrainage | apps/web, apps/mobile, apps/admin, workers | AD-8, AD-10, AD-12 |
| E09 Entreprises et opportunités | apps/web, apps/mobile, apps/admin | AD-4, AD-11 |
| E10 Modération et pilotage | apps/admin, core | AD-8, AD-9, AD-10, AD-11 |
| E11 Compte et réglages | apps/web, apps/mobile, workers | AD-7, AD-12 |
| E12 Bascule | packages/db, workers | AD-8, AD-13 |

## Explicitly deferred decisions

| Décision | Epic | Quand y revenir |
|---|---|---|
| Tables et champs de chaque domaine | chaque epic (`arch-epic` si besoin) | à l'ouverture de l'epic |
| Moteur de recherche de l'annuaire (recherche plein texte de Postgres en v1) | E03 | si la recherche dépasse 1 s ou passe 5 000 membres |
| Fournisseur de transcription vocale et de GIF | E05 | quand OQ-6 est tranchée |
| Modèles WhatsApp et plafond mensuel | E06 | avant le premier rappel d'événement |
| Reprise des données du site actuel et redirections | E12 | quand OQ-4 est tranchée |
| Mode hors ligne de l'application (au-delà du cache des listes) | E05, E11 | si les retours des membres au Sénégal le demandent |

## Open questions

- OQ-11 — Équipe : la pile TypeScript (Next.js, Expo) convient-elle aux développeurs prévus ? Owner : vous ; avant le premier build.
- Budget mensuel accepté pour Supabase, Vercel, Brevo et les comptes Apple et Google. Owner : vous et la cliente ; avant la mise en production.
- OQ-8 — Hébergement en UE et loi sénégalaise sur les données : faut-il une déclaration ou une autorisation de la CDP ? Owner : le juriste ; avant E06.

## Assumptions

Hypothèses de Winston en mode rapide, à confirmer au fil des epics.

- **H-1** (Stack) : Supabase géré plutôt qu'un Postgres et une authentification hébergés par l'équipe, parce que l'équipe et le budget sont inconnus (OQ-11).
- **H-2** (AD-14) : le web et l'app sont livrés ensemble (OQ-14).
- **H-3** (Stack) : Vercel pour héberger le web, l'admin et l'API, avec des fonctions en région UE.
- **H-4** (AD-7) : Brevo pour l'e-mail et WhatsApp, plutôt que l'API WhatsApp de Meta en direct.
- **H-5** (Coupling radar) : quelques centaines de membres la première année ; aucune exigence de charge au-delà.
- **H-6** (AD-3) : les membres de l'équipe ont des comptes distincts de leur éventuel compte membre.
