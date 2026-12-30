---
type: epic
title: "Cercles"
parent: "initiative-connectlene-v1"
covers: ["CAP-4", "E04"]
okrs: ["OKR-1", "OKR-3"]
invariants: ["INV-1", "INV-4", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription", "epic-demandes"]
refined: false
risk: medium
---

# Cercles

## Description

CAP-4. Cercles, adhésion libre, animateurs, publication épinglée, « Cap sur… », gestion des cercles (B20, B21). Contrat parent : [PRD, E04](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

L'équipe nomme une animatrice qui épingle une publication.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | **Demandes mentionnées** — % des demandes avec au moins une mention en 48 h | inconnu (WhatsApp) | 50 % | 70 % | 85 % | Événements « demande publiée » et « mention », chaque semaine | à attribuer au découpage |
| OKR-3 | **Membres qui aident** — Membres différents qui mentionnent quelqu'un dans le mois | inconnu | 8 | 15 | 30 | Auteurs distincts de mentions, chaque mois | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- L'équipe nomme une animatrice qui épingle une publication, sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: Animateurs : vérifiés, 3 au plus, nommés par l'équipe, sans droit de modération (D-10) ; adhésion illimitée (D-22).
- Parked: B20, B21 : signal « Cercle silencieux », archivage avec garde-fou — sans maquette, à spécifier.
