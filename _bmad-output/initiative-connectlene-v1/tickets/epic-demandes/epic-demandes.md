---
type: epic
title: "Demandes et bouche-à-oreille"
parent: "initiative-connectlene-v1"
covers: ["CAP-2", "E02"]
okrs: ["OKR-1", "OKR-2", "OKR-3"]
invariants: ["INV-1", "INV-4", "INV-9", "INV-11", "INV-12", "INV-13"]
sources: ["_bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md"]
companions: ["_bmad-output/ux-connectlene/EXPERIENCE.md"]
after: ["epic-acces-et-inscription"]
refined: false
risk: medium
---

# Demandes et bouche-à-oreille

## Description

CAP-2. Publier une demande (réseau, cercles), répondre, mentionner (3 au plus), écrire, marquer résolue, merci privé, fil. Contrat parent : [PRD, E02](../../prd-connectlene-v1/prd-connectlene-v1.md#epic-map).

## Outcome

UJ-1 de bout en bout sur web et app.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | **Demandes mentionnées** — % des demandes avec au moins une mention en 48 h | inconnu (WhatsApp) | 50 % | 70 % | 85 % | Événements « demande publiée » et « mention », chaque semaine | à attribuer au découpage |
| OKR-2 | **Demandes résolues** — % des demandes marquées « résolues » | inconnu | 25 % | 40 % | 60 % | Statut des demandes de plus de 30 jours, chaque mois | à attribuer au découpage |
| OKR-3 | **Membres qui aident** — Membres différents qui mentionnent quelqu'un dans le mois | inconnu | 8 | 15 | 30 | Auteurs distincts de mentions, chaque mois | à attribuer au découpage |

## Invariants

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-9 — Pas de mécanique LinkedIn :** ConnectLène shall proposer zéro demande de connexion et zéro suggestion de membres à rencontrer.
- **INV-11 — Modération après publication :** IF un contenu reçoit 3 signalements, THEN ConnectLène shall masquer ce contenu jusqu'à la décision de l'équipe. (hypothèse A-4)
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Done when

- UJ-1 de bout en bout sur web et app, sur le web et sur l'application.
- Les invariants listés passent sur chaque écran livré par cet epic.

## Boundaries

- Non-goal: tout ce que le PRD place hors v1 pour ce domaine.

## References

- parent — _bmad-output/initiative-connectlene-v1/initiative-connectlene-v1.md, section Capabilities
- prd — _bmad-output/initiative-connectlene-v1/prd-connectlene-v1/prd-connectlene-v1.md, section Epic map
- design — _bmad-output/ux-connectlene/EXPERIENCE.md

## Notes

- Parked: A04 = fenêtre unique identique à l'écran 28, sans assistant ni catégories (D-24) — sans maquette, à spécifier.
- Parked: A03 « Détail de la demande » : action principale selon qui regarde et l'état (D-25) — sans maquette, à spécifier.
- Parked: A01 : bloc « Demandes sans réponse dans vos cercles » à la place de « À rencontrer » (D-23) — sans maquette, à spécifier.
