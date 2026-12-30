---
type: epic
title: "Accès et inscription"
parent: "initiative-connectlene-v1"
covers: ["CAP-1", "E01"]
okrs: ["OKR-4", "OKR-5"]
invariants: ["INV-1", "INV-2", "INV-3", "INV-4", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md", "_bmad-output/ux-connectlene/decisions-ux.md", "connectlene-bmad/connectlene-handoff-bmad.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md", "connectlene-bmad/fr.json", "connectlene-bmad/en.json"]
after: []
refined: true
risk: medium
---

# Accès et inscription

## Description

Un visiteur découvre ConnectLène en français ou en anglais, crée son compte en quelques minutes avec LinkedIn, Google ou son e-mail, et arrive dans l'espace membre sans attendre l'équipe. Les pages réservées l'invitent à rejoindre ConnectLène puis le ramènent là où il voulait aller. Contrat parent : [PRD, E01](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

Un visiteur s'inscrit depuis une page réservée et revient sur cette page, sur le web et sur l'application (OKR-4, OKR-5).

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-4 | **Bascule** — Membres WhatsApp inscrits 1 mois après la bascule | 0 / 48 | 30 | 40 | 46 | Inscriptions par invitation d'équipe, à J+30 | S2 (mesure), E08, E12 |
| OKR-5 | **Croissance** — Membres inscrits 6 mois après la bascule | 48 (WhatsApp) | 100 | 150 | 300 | Comptes actifs, chaque mois | S2 (mesure) |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-2 — Accès réservé ouvert :** IF un visiteur ouvre une page réservée, THEN ConnectLène shall proposer « Rejoindre ConnectLène » et « Se connecter ».
- **INV-3 — Retour à la page demandée :** WHEN un visiteur se connecte ou s'inscrit depuis une page réservée, ConnectLène shall ouvrir la page demandée.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Requirements

**Site public**
- **E01-REQ-01 — Pages publiques :** ConnectLène shall montrer à un visiteur l'Accueil, À propos, Comment ça marche, la Charte, Confidentialité, Conditions d'utilisation et la page 404.
- **E01-REQ-02 — Accueil sans membres :** L'Accueil shall montrer les témoignages avec des images floutées fixes, sans charger le nom des membres.
- **E01-REQ-03 — Sections de l'Accueil :** L'Accueil shall montrer les sections « Prochains événements » et « Derniers articles ».
- **E01-REQ-04 — Section vide :** IF aucun événement à venir ou aucun article publié n'existe, THEN l'Accueil shall masquer la section concernée.
- **E01-REQ-05 — Chiffres :** L'Accueil shall montrer uniquement des chiffres confirmés par la cliente (OQ-1).
- **E01-REQ-06 — Bandeau cookies :** WHEN un visiteur ouvre le site pour la première fois, le site shall montrer le bandeau cookies (W01b).
- **E01-REQ-07 — Refus des cookies :** IF le visiteur choisit « Tout refuser », THEN le site shall déposer zéro cookie non essentiel.
- **E01-REQ-08 — Choix de la langue :** WHEN une personne choisit FR ou EN dans la bascule de langue, ConnectLène shall afficher chaque libellé dans cette langue.
- **E01-REQ-09 — Langue mémorisée :** ConnectLène shall garder la langue choisie pour la visite suivante sur le même appareil.
- **E01-REQ-10 — Langue par défaut :** ConnectLène shall utiliser le français quand aucune langue n'a été choisie.
- **E01-REQ-11 — Adresse inconnue :** IF une personne ouvre une adresse inconnue, THEN le site shall montrer la page 404 (W14) avec un lien vers l'Accueil.

**Accès réservé**
- **E01-REQ-12 — Page d'accès :** IF un visiteur ouvre l'Annuaire, un profil, une entreprise, une opportunité, un cercle ou le fil, THEN ConnectLène shall montrer la page d'accès réservé.
- **E01-REQ-13 — Publication partagée :** IF un visiteur ouvre le lien d'une publication, THEN ConnectLène shall montrer la page d'accès « Les publications sont réservées aux membres » (W05c).
- **E01-REQ-14 — Actions de la page d'accès :** La page d'accès shall proposer « Rejoindre ConnectLène » en action principale et « Se connecter » en action secondaire (D-01).
- **E01-REQ-15 — Pas de demande d'accès :** La page d'accès shall montrer zéro bouton « Demander mon accès » (D-01).
- **E01-REQ-16 — Fond flouté :** La page d'accès shall montrer l'aperçu flouté de l'arrière-plan comme une image fixe.

**Inscription, connexion, accueil**
- **E01-REQ-17 — Méthodes d'inscription :** La page d'inscription shall proposer LinkedIn, Google et l'e-mail (W04, écran 03).
- **E01-REQ-18 — Conditions acceptées :** La page d'inscription shall indiquer que continuer vaut acceptation de la Charte et des Conditions d'utilisation, avec un lien vers chacune.
- **E01-REQ-19 — Accès immédiat :** WHEN une personne termine son inscription, ConnectLène shall ouvrir l'espace membre sans validation de l'équipe.
- **E01-REQ-20 — Quatre étapes d'accueil :** WHEN un nouveau membre a créé son compte, ConnectLène shall présenter les étapes 1 à 4 des écrans 04 à 07.
- **E01-REQ-21 — Étape incomplète :** IF un champ obligatoire d'une étape est vide, THEN ConnectLène shall garder « Continuer » désactivé et nommer le champ manquant.
- **E01-REQ-22 — Retour à la page demandée :** WHEN un visiteur termine une inscription ou une connexion commencée depuis une page d'accès, ConnectLène shall ouvrir la page demandée (INV-3).
- **E01-REQ-23 — Méthodes de connexion :** La page de connexion shall accepter LinkedIn, Google, ou l'e-mail avec un mot de passe.
- **E01-REQ-24 — Mot de passe oublié :** WHEN un membre demande un nouveau mot de passe, ConnectLène shall envoyer un code à 6 chiffres à son e-mail.
- **E01-REQ-25 — Code refusé :** IF le code est faux ou expiré, THEN ConnectLène shall refuser le changement et proposer un nouveau code.
- **E01-REQ-26 — Pour bien démarrer :** WHEN un nouveau membre ouvre l'Accueil pour la première fois, l'Accueil shall montrer la liste « Pour bien démarrer » (écran 51).
- **E01-REQ-27 — Navigation membre :** L'espace membre shall présenter Fil, Cercles, Annuaire, Événements, Messages sur le web, et Accueil, Cercles, Événements, Messages, Profil dans l'application (D-02, D-03).
- **E01-REQ-28 (OKR-4, OKR-5) — Mesure des inscriptions :** WHEN une personne termine son inscription, ConnectLène shall enregistrer la date, la méthode d'inscription et l'invitation utilisée.
- **E01-REQ-29 — Cercles au choix :** L'étape 4 d'accueil shall accepter un cercle au minimum, sans nombre maximal imposé (D-29).
- **E01-REQ-30 — Badge annoncé plus tard :** L'écran de création de compte shall annoncer que l'équipe du back-office accorde le badge « Membre vérifié » après un contrôle (D-30).
- **E01-REQ-31 — Ville sans suggestion :** L'étape 2 d'accueil shall expliquer que la ville est visible de la communauté, sans promettre de présenter des membres (D-31).
- **E01-REQ-32 — Pied de page aligné :** Le pied de page public shall reprendre les entrées du menu public validé, sans lien « Communauté » (D-32).

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **S1** | Un visiteur parcourt le site public en FR ou en EN, web et site mobile | E01-REQ-01 à E01-REQ-11, E01-REQ-32 | INV-1, INV-4, INV-12 | — |
| **S2** | Un visiteur bloqué par une page réservée crée son compte, passe l'accueil et revient sur la page voulue, web et app | E01-REQ-12 à E01-REQ-31 | INV-1, INV-2, INV-3, INV-4, INV-12, INV-13 | OKR-4, OKR-5 |

## Done when

- Sur le site déployé, un visiteur passe de l'Annuaire à l'inscription par e-mail puis revient sur l'Annuaire, connecté (E01-REQ-22).
- Le même parcours passe dans l'application avec LinkedIn et avec Google.
- Un contrôle réseau sur chaque page publique et d'accès ne trouve aucune donnée de membre (INV-1).
- Chaque libellé de ces écrans existe dans `fr.json` et `en.json` (INV-4).
- Un contrôle WCAG 2.1 AA passe sur chaque écran de l'epic (INV-12).

## Boundaries

- Non-goal: l'écran « Invitation reçue » (W16, M02) et ses états lien expiré ou révoqué ; owner: epic-parrainage (Decision du 2026-12-30 dans l'initiative).
- Non-goal: l'import du parcours LinkedIn ou CV dans le profil ; owner: epic-profils-et-verification.
- Non-goal: les pages Événements et Blog ; owner: epic-evenements, epic-blog-et-lettre.
- Touch point: sections « Prochains événements » et « Derniers articles » de l'Accueil — lisent les données publiées ; owner: epic-evenements, epic-blog-et-lettre.
- Touch point: réglage de la langue d'un membre connecté ; owner: epic-compte-et-reglages.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md, section Information Architecture
- design — _bmad-output/ux-connectlene/decisions-ux.md, section Étape 1 — Accès et navigation
- design — connectlene-bmad/connectlene-handoff-bmad.md, section 6. Inventaire des écrans (node-id Figma)
- design — https://www.figma.com/design/j5xCIaR3YXp45pK8fB8M4G

## Notes

- Decision: 2026-12-30 — pas de PRD d'epic pour E01 : les écrans existent dans Figma, et le PRD, EXPERIENCE.md et les décisions UX fixent les règles (mode rapide demandé par l'utilisateur).
- Decision: 2026-12-30 — pas de document d'architecture avant le découpage de E01 ; Winston reste recommandé avant le premier build (Notes de l'initiative).
- Decision: 2026-12-30 — cercles à l'inscription : au moins un, au choix du membre, rien d'imposé (E01-REQ-29, D-29).
- Decision: 2026-12-30 — l'écran 03 annonce que le badge est vérifié par l'équipe du back-office, plus tard (E01-REQ-30, D-30).
- Decision: 2026-12-30 — l'écran 05 dit « Votre ville est visible de la communauté. » à la place de « Pour vous présenter des membres près de chez vous » (E01-REQ-31, D-31).
- Decision: 2026-12-30 — le lien « Communauté » est retiré du pied de page public, aligné sur le menu public validé (E01-REQ-32, D-32).
- Assumption: le code de réinitialisation du mot de passe expire après 15 minutes.
- Assumption: la ligne « Vous avez reçu un lien de parrainage ? » (clé `access.haveReferral`) reste sur la page d'accès et explique d'ouvrir le lien reçu.
- Open question: OQ-1 — vrais chiffres ou aucun chiffre sur l'Accueil ; owner: la cliente.
