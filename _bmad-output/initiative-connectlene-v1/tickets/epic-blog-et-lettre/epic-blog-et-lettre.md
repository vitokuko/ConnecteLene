---
type: epic
title: "Blog et lettre d'information"
parent: "initiative-connectlene-v1"
covers: ["CAP-7", "E07"]
okrs: ["OKR-5"]
invariants: ["INV-1", "INV-4", "INV-5", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription"]
refined: false
risk: medium
---

# Blog et lettre d'information

## Description

CAP-7. Blog public FR/EN, article à la une, abonnement avec double opt-in, désabonnement, rédaction et envoi de la lettre (B16 à B19). Contrat parent : [PRD, E07](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

UJ-6 de bout en bout.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-5 | **Croissance** — Membres inscrits 6 mois après la bascule | 48 (WhatsApp) | 100 | 150 | 300 | Comptes actifs, chaque mois | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-5 — Consentement des messages :** ConnectLène shall envoyer un message non transactionnel (WhatsApp ou e-mail) seulement à une personne qui a donné un consentement révocable.
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- UJ-6 de bout en bout, sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: M11 à M13, W23, W24, B16 à B19 — sans maquette, à spécifier (D-09, D-15 à D-18, D-28).
