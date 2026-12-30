---
type: epic
title: "Bascule"
parent: "initiative-connectlene-v1"
covers: ["CAP-11", "E12"]
okrs: ["OKR-4"]
invariants: ["INV-1", "INV-4", "INV-6", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription", "epic-parrainage", "epic-moderation-et-pilotage"]
refined: false
risk: medium
---

# Bascule

## Description

CAP-11. Arrivée des membres WhatsApp, reprise éventuelle des données du site actuel, redirections, mise en service. Contrat parent : [PRD, E12](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

OKR-4 lu à J+30.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-4 | **Bascule** — Membres WhatsApp inscrits 1 mois après la bascule | 0 / 48 | 30 | 40 | 46 | Inscriptions par invitation d'équipe, à J+30 | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-6 — Journal des décisions :** Le back-office shall inscrire au journal chaque décision de modération, de badge, de rôle et d'export de données.
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- OKR-4 lu à J+30, sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: aucun détail propre à cet epic pour l'instant.
