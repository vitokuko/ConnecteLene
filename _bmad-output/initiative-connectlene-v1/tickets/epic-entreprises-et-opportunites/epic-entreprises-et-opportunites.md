---
type: epic
title: "Entreprises et opportunités"
parent: "initiative-connectlene-v1"
covers: ["CAP-9", "E09"]
okrs: ["OKR-5"]
invariants: ["INV-1", "INV-4", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription", "epic-profils-et-verification"]
refined: false
risk: medium
---

# Entreprises et opportunités

## Description

CAP-9. Pages entreprise privées, demandes de gestion, offres vérifiées, « Je suis intéressé » (B08, B09). Contrat parent : [PRD, E09](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

Une entreprise validée publie une offre qu'un membre reçoit.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-5 | **Croissance** — Membres inscrits 6 mois après la bascule | 48 (WhatsApp) | 100 | 150 | 300 | Comptes actifs, chaque mois | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- Une entreprise validée publie une offre qu'un membre reçoit, sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: aucun détail propre à cet epic pour l'instant.
