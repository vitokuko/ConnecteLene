---
type: epic
title: "Parrainage"
parent: "initiative-connectlene-v1"
covers: ["CAP-8", "E08"]
okrs: ["OKR-5", "OKR-6"]
invariants: ["INV-1", "INV-4", "INV-6", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription"]
refined: false
risk: medium
---

# Parrainage

## Description

CAP-8. Inviter un proche, partage, « Mes invitations », limites, invitations d'équipe, suivi (B22). Contrat parent : [PRD, E08](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

UJ-4 de bout en bout.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-5 | **Croissance** — Membres inscrits 6 mois après la bascule | 48 (WhatsApp) | 100 | 150 | 300 | Comptes actifs, chaque mois | à attribuer au découpage |
| OKR-6 | **Croissance par parrainage** — Part des nouveaux membres arrivés par une invitation | — | 30 % | 50 % | 65 % | Inscriptions avec parrain, chaque mois (B22) | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-6 — Journal des décisions :** Le back-office shall inscrire au journal chaque décision de modération, de badge, de rôle et d'export de données.
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- UJ-4 de bout en bout, sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: « Filleul actif » = pas encore vérifié (D-19) ; « Parrain à surveiller » dès 2 filleuls sanctionnés (D-21).
- Parked: B22 — sans maquette, à spécifier.
