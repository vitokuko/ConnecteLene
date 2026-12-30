---
type: epic
title: "Profils et vérification"
parent: "initiative-connectlene-v1"
covers: ["CAP-3", "E03"]
okrs: ["OKR-4", "OKR-6"]
invariants: ["INV-1", "INV-4", "INV-10", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription"]
refined: false
risk: medium
---

# Profils et vérification

## Description

CAP-3. Profils, annuaire et recherche, import du parcours, recommandations privées, badge vérifié. Contrat parent : [PRD, E03](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

Un membre obtient le badge après 2 recommandations et le contrôle de l'équipe (B02, B03).

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-4 | **Bascule** — Membres WhatsApp inscrits 1 mois après la bascule | 0 / 48 | 30 | 40 | 46 | Inscriptions par invitation d'équipe, à J+30 | à attribuer au découpage |
| OKR-6 | **Croissance par parrainage** — Part des nouveaux membres arrivés par une invitation | — | 30 % | 50 % | 65 % | Inscriptions avec parrain, chaque mois (B22) | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-10 — Recommandations privées :** ConnectLène shall montrer une recommandation seulement aux deux membres concernés et à l'équipe.
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- Un membre obtient le badge après 2 recommandations et le contrôle de l'équipe (B02, B03), sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: Badge d'office pour les membres fondateurs via invitation d'équipe (D-20).
