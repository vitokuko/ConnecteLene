---
type: epic
title: "Modération et pilotage"
parent: "initiative-connectlene-v1"
covers: ["CAP-10", "E10"]
okrs: ["OKR-7"]
invariants: ["INV-1", "INV-4", "INV-6", "INV-7", "INV-8", "INV-11", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription"]
refined: false
risk: medium
---

# Modération et pilotage

## Description

CAP-10. Signalements et décisions, masquage automatique, membres, tableau de bord, journal, équipe et rôles, double vérification, menu groupé, états communs (B01, B04 à B07, B10 à B12, B23, B24). Contrat parent : [PRD, E10](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

UJ-5 dans le délai de 48 h.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-7 | **Délai de modération** — Signalements traités en moins de 48 h | — | 90 % | 100 % | 100 % en moins de 24 h | Journal des décisions (B12), chaque semaine | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-6 — Journal des décisions :** Le back-office shall inscrire au journal chaque décision de modération, de badge, de rôle et d'export de données.
- **INV-7 — Rôles de l'équipe :** IF un membre de l'équipe ouvre une fonction hors de son rôle, THEN le back-office shall refuser l'accès.
- **INV-8 — Double vérification :** Le back-office shall demander un code de double vérification à chaque connexion d'un membre de l'équipe.
- **INV-11 — Modération après publication :** IF un contenu reçoit 3 signalements, THEN ConnectLène shall masquer ce contenu jusqu'à la décision de l'équipe. (hypothèse A-4)
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- UJ-5 dans le délai de 48 h, sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: Menu latéral groupé (D-04) ; B01 « Bouche-à-oreille » ; « Besoin » devient « Demande » (D-06).
- Parked: B12, B23, B24 — sans maquette, à spécifier.
