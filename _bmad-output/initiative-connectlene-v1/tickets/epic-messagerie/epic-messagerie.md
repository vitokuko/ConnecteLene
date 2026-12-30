---
type: epic
title: "Messagerie"
parent: "initiative-connectlene-v1"
covers: ["CAP-5", "E05"]
okrs: ["OKR-2"]
invariants: ["INV-1", "INV-4", "INV-5", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription"]
refined: false
risk: medium
---

# Messagerie

## Description

CAP-5. Conversations privées web et app, pièces jointes, réactions, recherche, archivage, signalement et blocage, confidentialité. Contrat parent : [PRD, E05](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

Deux membres échangent depuis une demande, avec le bandeau de la demande.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-2 | **Demandes résolues** — % des demandes marquées « résolues » | inconnu | 25 % | 40 % | 60 % | Statut des demandes de plus de 30 jours, chaque mois | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-5 — Consentement des messages :** ConnectLène shall envoyer un message non transactionnel (WhatsApp ou e-mail) seulement à une personne qui a donné un consentement révocable.
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- Deux membres échangent depuis une demande, avec le bandeau de la demande, sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: A05 web : fonctions des écrans 39a à 41b ; bandeau « Demande de… » avec « Ma demande est résolue » ; bouton WhatsApp seulement si l'autre membre partage son numéro (D-26) — sans maquette, à spécifier.
- Parked: Vocal et transcription, GIF, fichiers de 25 Mo : candidats à la v1.1 (OQ-6).
