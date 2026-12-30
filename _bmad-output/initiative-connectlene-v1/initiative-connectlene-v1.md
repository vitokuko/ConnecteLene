---
type: initiative
title: "ConnectLène v1"
parent: none
okrs: ["OKR-1", "OKR-2", "OKR-3", "OKR-4", "OKR-5", "OKR-6", "OKR-7"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md", "_bmad-output/brief-connectlene/brief-connectlene.md", "_bmad-output/ux-connectlene/decisions-ux.md", "connectlene-bmad/connectlene-handoff-bmad.md"]
companions: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md", "_bmad-output/ux-connectlene/EXPERIENCE.md", "connectlene-bmad/fr.json", "connectlene-bmad/en.json"]
risk: high
---

# ConnectLène v1

## Description

ConnectLène v1 remplace le site actuel par un réseau communautaire (site public, espace membre web, application mobile, back-office, FR et EN) centré sur le bouche-à-oreille organisé. Contrat détaillé : le [PRD](prd-connectlene-v1/prd-connectlene-v1.md).

## Outcome

Les membres de ConnectLène trouvent la bonne personne par recommandation : 70 % des demandes reçoivent une mention en 48 h et 40 % sont résolues (OKR-1, OKR-2).

## OKRs

Mesures lues depuis la date de bascule (OQ-10) dans le tableau de bord B01. Contre-mesures : [PRD, section OKRs](prd-connectlene-v1/prd-connectlene-v1.md#okrs).

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Children |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | **Demandes mentionnées** — % des demandes avec au moins une mention en 48 h | inconnu (WhatsApp) | 50 % | 70 % | 85 % | Événements « demande publiée » et « mention », chaque semaine | E02, E04 |
| OKR-2 | **Demandes résolues** — % des demandes marquées « résolues » | inconnu | 25 % | 40 % | 60 % | Statut des demandes de plus de 30 jours, chaque mois | E02, E05 |
| OKR-3 | **Membres qui aident** — Membres différents qui mentionnent quelqu'un dans le mois | inconnu | 8 | 15 | 30 | Auteurs distincts de mentions, chaque mois | E02, E04 |
| OKR-4 | **Bascule** — Membres WhatsApp inscrits 1 mois après la bascule | 0 / 48 | 30 | 40 | 46 | Inscriptions par invitation d'équipe, à J+30 | E12, E01, E08 |
| OKR-5 | **Croissance** — Membres inscrits 6 mois après la bascule | 48 (WhatsApp) | 100 | 150 | 300 | Comptes actifs, chaque mois | E01, E08 |
| OKR-6 | **Croissance par parrainage** — Part des nouveaux membres arrivés par une invitation | — | 30 % | 50 % | 65 % | Inscriptions avec parrain, chaque mois (B22) | E08 |
| OKR-7 | **Délai de modération** — Signalements traités en moins de 48 h | — | 90 % | 100 % | 100 % en moins de 24 h | Journal des décisions (B12), chaque semaine | E10 |

## Capabilities

| ID | Capability / Workstream | Owning Children | OKRs Moved |
| --- | --- | --- | --- |
| CAP-1 | Accès et compte | E01, E11 | OKR-4, OKR-5 |
| CAP-2 | Bouche-à-oreille | E02 | OKR-1, OKR-2, OKR-3 |
| CAP-3 | Confiance et vérification | E03, E08 | OKR-4, OKR-6 |
| CAP-4 | Cercles | E04 | OKR-1, OKR-3 |
| CAP-5 | Messagerie | E05 | OKR-2 |
| CAP-6 | Événements | E06 | OKR-5 |
| CAP-7 | Contenus éditoriaux | E07 | OKR-5 |
| CAP-8 | Parrainage | E08 | OKR-5, OKR-6 |
| CAP-9 | Entreprises et opportunités | E09 | OKR-5 |
| CAP-10 | Modération et pilotage | E10 | OKR-7 |
| CAP-11 | Bascule | E12 | OKR-4 |

| Epic | Livre | Capacités |
| --- | --- | --- |
| E01 | Accès et inscription | CAP-1 |
| E02 | Demandes et bouche-à-oreille | CAP-2 |
| E03 | Profils et vérification | CAP-3 |
| E04 | Cercles | CAP-4 |
| E05 | Messagerie | CAP-5 |
| E06 | Événements | CAP-6 |
| E07 | Blog et lettre d'information | CAP-7 |
| E08 | Parrainage | CAP-8 |
| E09 | Entreprises et opportunités | CAP-9 |
| E10 | Modération et pilotage | CAP-10 |
| E11 | Compte et réglages | CAP-1 |
| E12 | Bascule | CAP-11 |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-2 — Accès réservé ouvert :** IF un visiteur ouvre une page réservée, THEN ConnectLène shall proposer « Rejoindre ConnectLène » et « Se connecter ».
- **INV-3 — Retour à la page demandée :** WHEN un visiteur se connecte ou s'inscrit depuis une page réservée, ConnectLène shall ouvrir la page demandée.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-5 — Consentement des messages :** ConnectLène shall envoyer un message non transactionnel (WhatsApp ou e-mail) seulement à une personne qui a donné un consentement révocable.
- **INV-6 — Journal des décisions :** Le back-office shall inscrire au journal chaque décision de modération, de badge, de rôle et d'export de données.
- **INV-7 — Rôles de l'équipe :** IF un membre de l'équipe ouvre une fonction hors de son rôle, THEN le back-office shall refuser l'accès.
- **INV-8 — Double vérification :** Le back-office shall demander un code de double vérification à chaque connexion d'un membre de l'équipe.
- **INV-9 — Pas de mécanique LinkedIn :** ConnectLène shall proposer zéro demande de connexion et zéro suggestion de membres à rencontrer.
- **INV-10 — Recommandations privées :** ConnectLène shall montrer une recommandation seulement aux deux membres concernés et à l'équipe.
- **INV-11 — Modération après publication :** IF un contenu reçoit 3 signalements, THEN ConnectLène shall masquer ce contenu jusqu'à la décision de l'équipe. (hypothèse A-4)
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- OKR-1, OKR-2 et OKR-3 atteignent au moins le niveau Passable 3 mois après la bascule.
- OKR-4 atteint au moins 30 membres WhatsApp inscrits à J+30.
- OKR-7 atteint au moins 90 % des signalements traités en moins de 48 h.
- Un contrôle de bout en bout des parcours UJ-1 à UJ-6 du PRD passe sur le web et sur l'application.
- Un contrôle d'accessibilité WCAG 2.1 AA (INV-12) passe sur chaque écran livré.

## Boundaries

- Non-goal: missions rémunérées, « Soumettre un besoin à ConnectLène », formation, co-investissement, vitrine publique des entreprises.
- Non-goal: typage des demandes, événements payants, émargement par QR code, proposition de cercle par un membre.
- Non-goal: demandes de connexion, « membres à rencontrer », recommandations publiques, groupes par ville, commentaires sous les articles.
- Non-goal: mode sombre du site web, wolof et autres langues.
- Touch point: tableau Trello « ConnectLène v1 » — miroir du suivi ; les fichiers de ce dossier restent la référence ; owner: Sofia.

## References

- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- architecture — _bmad-output/initiative-connectlene-v1/arch-spine-connectlene-v1/arch-spine-connectlene-v1.md
- brief — _bmad-output/brief-connectlene/brief-connectlene.md
- design — _bmad-output/ux-connectlene/EXPERIENCE.md
- design — _bmad-output/ux-connectlene/decisions-ux.md
- design — https://www.figma.com/design/j5xCIaR3YXp45pK8fB8M4G
- tracker — https://trello.com/b/igOXTlgd

## Notes

- Open question: OQ-1, OQ-3, OQ-4, OQ-6, OQ-7, OQ-8, OQ-10 à OQ-15 — voir le PRD, section Deferred decisions and risks ; chaque question est tranchée par l'epic ou la personne indiquée.
- Open question: aucun document d'architecture n'existe ; Winston (architecte) est à lancer dans une nouvelle conversation avant le premier build.
- Decision: 2026-12-30 — découpage en epics repris tel quel de l'Epic map du PRD (E01 à E12, même ordre).
- Decision: 2026-12-30 — l'écran « Invitation reçue » (W16, M02) est livré par E08 (parcours UJ-4), car il n'a de sens qu'avec un lien de parrainage réel ; E01 garde le reste de l'accès.
- Decision: 2026-12-30 — l'action « Écrire à [nom] » de E02 attend la messagerie simple de E05 ; la story concernée de E02 portera cette dépendance.
