---
title: 'E01 S1 — Site public FR/EN (socle du monorepo)'
type: feature
ticket: '1'
created: '2026-12-30'
status: built
baseline_revision: '17b28015dcdc505afce3c1cd3c3fb13741dfef50'
route: full
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - _bmad-output/initiative-connectlene-v1/arch-spine-connectlene-v1/arch-spine-connectlene-v1.md
  - _bmad-output/ux-connectlene/EXPERIENCE.md
  - connectlene-bmad/connectlene-handoff-bmad.md
  - connectlene-bmad/fr.json
  - connectlene-bmad/en.json
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Traces:** E01-REQ-01, E01-REQ-02, E01-REQ-03, E01-REQ-04, E01-REQ-05, E01-REQ-06, E01-REQ-07, E01-REQ-08, E01-REQ-09, E01-REQ-10, E01-REQ-11, E01-REQ-32, INV-1, INV-4, INV-12

**Problem:** Aucun code n'existe. Un visiteur ne peut ni lire les pages publiques de ConnectLène, ni choisir sa langue, ni décider des cookies.

**Approach:** Poser le monorepo (pnpm + Turborepo) avec `apps/web` (Next.js 16.5, App Router, rendu serveur), `packages/i18n` (fr/en ICU, contrôle des clés) et `packages/ui-tokens` (variables Figma). Construire les 7 pages publiques, en-tête, menu mobile, pied de page et bandeau cookies, responsives 390–1440 px, sans aucune donnée de membre.

## Boundaries & Constraints

**Always:**
- INV-1 : aucune requête vers une donnée de membre ; témoignages = citation + métier/ville + nom remplacé par une forme floutée statique (pas de texte du nom dans le HTML).
- INV-4 : tout libellé visible vient de `packages/i18n` ; un script CI échoue si une clé manque dans une langue ou si un texte JSX littéral apparaît.
- INV-12 : WCAG 2.1 AA ; bascule de langue en `role="radiogroup"` avec `lang` et `aria-checked` ; lien actif `aria-current="page"` ; focus visible 3 px ; cibles ≥ 44 px.
- Français par défaut sans préfixe (`/a-propos`), anglais sous `/en/...` ; le choix est gardé dans un cookie de préférence (essentiel) et respecté à la visite suivante.
- Mots : « demande » partout, jamais « besoin » (convention de l'architecture) ; typographie française du dossier §8.
- E01-REQ-05 : aucun chiffre affiché (OQ-1 ouverte) : bandeau « Chiffres », preuve sociale du héros et chiffres d'À propos masqués derrière un réglage `SHOW_FIGURES=false`.
- E01-REQ-04 : sections « Prochains événements » et « Derniers articles » rendues seulement si leur source renvoie au moins un élément ; en S1 la source renvoie une liste vide.

**Décisions du 2026-12-30 (porteur) :**
- Pied de page : colonne « Communauté » renommée « Nous suivre » (Rejoindre ConnectLène + LinkedIn, Facebook, Instagram, TikTok) ; liens Installer l'application, FAQ et Mon profil retirés tant que ces pages n'existent pas. Colonne Navigation = menu public.
- Témoignages : section masquée (réglage `SHOW_TESTIMONIALS=false`) tant que la cliente n'a pas fourni de vrais témoignages ; le composant existe et respecte INV-1.
- Textes reformulés, notés pour la cliente : À propos 2026 « Rejoindre est ouvert à tous ; on s'y trouve par recommandation. » ; Confidentialité §2 « Pour afficher votre profil, vous montrer les demandes utiles et vérifier les profils. Nous ne vendons jamais vos données. »
- FAQ de Comment ça marche : 5 questions ; 4 réponses écrites depuis le PRD (gratuit, badge vérifié, mentions, qui voit mon profil), à valider par la cliente.
- Page 404 « Ou explorez » : À propos, Comment ça marche, Charte.

**Never:**
- Pas de Supabase, d'API, d'authentification, d'outil d'analyse ni de cookie non essentiel (aucun n'existe en S1 ; « Tout accepter » enregistre seulement le choix).
- Pas de bouton thème ni de mode sombre (hors v1 web).
- Pas d'`apps/admin`, `apps/mobile`, `packages/core`, `packages/db`, `workers` : ils naissent avec la story qui les utilise.
- Pas de page d'accès réservé, d'inscription ni de connexion : story 1.2. Les liens Annuaire, Se connecter et Rejoindre pointent vers leurs routes futures (`/annuaire`, `/connexion`, `/adhesion`) qui renvoient la 404 tant que 1.2 n'est pas livrée ; Événements et Blog idem jusqu'à E06 et E07.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| E01-REQ-01 | Pages publiques | GET `/`, `/a-propos`, `/comment-ca-marche`, `/charte`, `/confidentialite`, `/conditions` | 200, page rendue sans session | — |
| E01-REQ-11 | Adresse inconnue | GET `/nexiste-pas`, `/en/nope` | 404 W14 dans la bonne langue, lien vers l'Accueil | — |
| E01-REQ-10 | Première visite | aucun cookie de langue | français | En-tête `Accept-Language` ignoré |
| E01-REQ-08/09 | Choix EN | clic EN, puis nouvelle visite sur `/` | `/en`, tous libellés en anglais ; la visite suivante redirige vers `/en` | — |
| E01-REQ-06 | Bandeau cookies | aucun cookie de consentement | bandeau W01b visible, focus géré | — |
| E01-REQ-07 | Tout refuser | clic « Tout refuser » | bandeau fermé ; seuls les cookies de langue et de consentement existent | — |
| E01-REQ-04 | Sections vides | sources événements/articles vides | les deux sections absentes du HTML | — |
| E01-REQ-32 | Pied de page | toute page | colonne Navigation = menu public ; aucun lien « Communauté » | — |
| INV-1 | Accueil | HTML et réponses réseau | aucun nom de membre (« Moussa Diop », etc.) | test échoue |

</frozen-after-approval>

## Code Map

Projet neuf : aucun fichier existant à réutiliser. Sources :
- `connectlene-bmad/fr.json`, `en.json` -- 227 clés plates par points ; copiées dans `packages/i18n/messages/`, puis complétées des clés des pages (`home.*`, `about.*`, `how.*`, `charter.*`, `privacy.*`, `terms.*`, `notFound.*`, `footer.*`, `cookies.*`). `access.request` retiré (D-01).
- Figma (lecture seule) : en-tête 131:678, pied de page 131:479, textes de W01b, W06, W11, W12, W13, W13b, W14, M01, M04 lus le 2026-12-30. Variables : texte/principal #1a1410, texte/secondaire #6e5a48, action/principale #a84a23, laterite-700 #8a3b1b, fond/sable #f3e6d3, fond/nuit #0e1320, texte/sur-nuit #f3e6d3, sur-nuit-secondaire #d9c7ae, bordure/douce #e6d9c6, bordure/forte #1a1410, fond/or #d9a441, rayon-l 16, espacements 8/12/20/24. Styles : Web/Display Fraunces 64/1.08, Web/T1 44/1.15, Titre/T2 24, Web/Grand Manrope 20/1.5, Corps 16/1.5, Libellé 16 bold capitales +8 %, Bouton 18 bold.
- Icônes du pied de page (LinkedIn, Facebook, Instagram, TikTok) et frise manjak : SVG à télécharger depuis `get_design_context` 131:479 dans `apps/web/public/`.

## Tasks & Acceptance

**Execution:**
- [x] `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig.base.json`, `.gitignore`, `.nvmrc` (26) -- monorepo pnpm + Turborepo -- AD-1.
- [x] `packages/ui-tokens/tokens.css` -- variables CSS nommées comme Figma (`--couleur-texte-principal`…) et styles de texte -- une source pour web et app.
- [x] `packages/i18n/messages/{fr,en}.json`, `packages/i18n/scripts/check.ts` -- messages + contrôle parité des clés et syntaxe ICU -- INV-4.
- [x] `apps/web` (Next.js 16.5, next-intl, `next/font` Fraunces + Manrope, CSS Modules) -- `middleware`/`proxy` de langue, `app/[locale]/layout.tsx`, pages des 6 routes, `not-found.tsx` -- E01-REQ-01, 08–11.
- [x] `apps/web/components/` -- `SiteHeader`, `MobileMenu` (M04, dialogue plein écran, Échap ferme, focus piégé), `LanguageSwitch`, `SiteFooter`, `CookieBanner` (+ panneau « Personnaliser » : un interrupteur « Mesure d'audience », désactivé par défaut), `Button`, `ManjakFrieze`, `LegalLayout` (sommaire + article, onglets Confidentialité/Conditions) -- E01-REQ-06, 07, 32.
- [x] `apps/web/lib/content.ts` -- `getUpcomingEvents()` et `getLatestArticles()` renvoient `[]` -- E01-REQ-03/04.
- [x] `apps/web/scripts/no-hardcoded-text.ts` -- échoue sur un texte JSX littéral hors clés -- INV-4.
- [x] `apps/web/e2e/*.spec.ts` (Playwright + axe) -- une spec par ligne de la matrice, audit axe sur chaque page en 1440 et 390 px -- vérification.

**Acceptance Criteria:**
- WHEN un visiteur ouvre une page publique sur 390 px, le site shall afficher l'en-tête mobile avec « Menu », et le menu M04 shall reprendre les entrées du menu public et la langue.
- WHEN la langue change, l'élément `<html>` shall porter `lang="fr"` ou `lang="en"`.
- IF le visiteur rouvre le site après avoir refusé les cookies, THEN le bandeau shall rester fermé.
- Le build `pnpm turbo build` shall réussir sans avertissement TypeScript.

## Design Notes

- Langue : next-intl, `localePrefix: 'as-needed'`, `localeDetection` par cookie seulement (pas `Accept-Language`, pour garder E01-REQ-10).
- Consentement : cookie `cl_consent` (`{v:1, audience:false}`, 6 mois) ; cookie de langue `NEXT_LOCALE` (1 an). Les deux sont strictement nécessaires.
- Témoignage : `<span class="blurredName" aria-hidden="true">` (bloc flou de largeur fixe) + `<span class="sr-only">{t('home.testimonials.anonymous')}</span>`.
- Routes en français pour les deux langues (`/en/a-propos`) : un seul jeu de slugs, moins de redirections ; à revoir avec le SEO plus tard.
- CSS Modules + variables de `ui-tokens`, sans Tailwind (rien ne l'impose, et la conversion depuis Figma reste lisible).

## Verification

**Commands:**
- `pnpm install && pnpm turbo build` -- expected: build vert.
- `pnpm --filter @connectlene/i18n check` -- expected: 0 clé manquante, 0 erreur ICU.
- `pnpm --filter web lint:text` -- expected: 0 texte en dur.
- `pnpm --filter web test:e2e` -- expected: toutes les specs vertes, 0 violation axe AA.

## Review Triage Log

| # | Finding | Verdict | Route | Evidence |
|---|---------|---------|-------|----------|
| 1 | INV-4 : `build` ne dépend pas de `lint:text`, aucun workflow CI | medium | patch (dépendance) + defer (workflow) | `turbo.json` : `build` dépend de `^build`, `^check` seulement ; pas de `.github/`. L'hôte Git et la CI ne sont pas encore choisis. |
| 2 | E01-REQ-05 : chiffres d'À propos hors `SHOW_FIGURES` | low | defer | La page n'affiche aucun chiffre (pas de clé `about.figures*`), donc l'exigence est tenue ; le réglage n'a rien à masquer tant que les textes Figma de W11 n'ont pas été relus. |
| 3 | Bascule de langue : nom accessible « Français » pour « FR » (WCAG 2.5.3) | medium | patch | `LanguageSwitch.tsx:60` `aria-label={t('language.${l}.name')}`. |
| 4 | `ContentList` : liens `<a>` sans langue | low | patch | `ContentList.tsx` `<a href={item.href}>` ; inactif tant que les sources sont vides, correction directe. |
| 5 | `metadataBase` absent : canonical/hreflang relatifs | maybe-false | defer | Le build n'affiche aucun avertissement ; l'origine en production dépend du domaine, non choisi. À trancher quand le domaine sera connu. |
| 6 | Bandeau rouvert : interrupteur remis à « désactivé » | medium | patch | `CookieBanner.tsx` `useState(false)` jamais relu depuis `cl_consent` ni mis à jour par `decide`. |
| 7 | E-mail de contact légal en texte simple | low | patch | `LegalLayout.tsx:69` texte simple alors que `.contact a` est stylé. |
| 8 | Contrôle typographique incomplet (début de chaîne, nombre + unité) | low | rejeté | Correctif = nouvelles règles de contrôle, peu de chances d'être rencontré en S1. |
| 9 | Cibles 56/64 px du dossier §8 au lieu de 44 px | maybe-false | defer | L'intention figée dit « cibles ≥ 44 px » ; le dossier demande plus. Conflit de sources à trancher avec l'UX. |
| 10 | `pnpm --filter web test:e2e` échoue sans build préalable | low | rejeté | La vérification du plan lance `pnpm turbo build` avant ; `pnpm test:e2e` à la racine construit d'abord. |
