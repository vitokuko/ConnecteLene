---
id: 1
type: story
title: "Un visiteur parcourt le site public en français ou en anglais"
parent: epic-acces-et-inscription
covers: [E01-REQ-32, E01-REQ-01, E01-REQ-02, E01-REQ-03, E01-REQ-04, E01-REQ-05, E01-REQ-06, E01-REQ-07, E01-REQ-08, E01-REQ-09, E01-REQ-10, E01-REQ-11]
invariants: [INV-1, INV-4, INV-12]
context: [_bmad-output/ux-connectlene/EXPERIENCE.md, connectlene-bmad/connectlene-handoff-bmad.md, connectlene-bmad/fr.json, connectlene-bmad/en.json]
after: []
refined: true
hitl: false
risk: medium
---

# Un visiteur parcourt le site public en français ou en anglais

## Description

Un visiteur lit les pages publiques de ConnectLène sur le web (1440 px) et sur le site mobile (390 px), dans la langue de son choix, et décide des cookies. La story pose le socle du site public et de la traduction que tous les epics réutilisent.

## Requirements

- **E01-REQ-01 — Pages publiques :** ConnectLène shall montrer à un visiteur l'Accueil, À propos, Comment ça marche, la Charte, Confidentialité, Conditions d'utilisation et la page 404.
- **E01-REQ-02 — Accueil sans membres :** L'Accueil shall montrer les témoignages avec des images floutées fixes, sans charger le nom des membres.
- **E01-REQ-03 — Sections de l'Accueil :** L'Accueil shall montrer les sections « Prochains événements » et « Derniers articles ».
- **E01-REQ-04 — Section vide :** IF aucun événement à venir ou aucun article publié n'existe, THEN l'Accueil shall masquer la section concernée.
- **E01-REQ-05 — Chiffres :** L'Accueil shall montrer uniquement des chiffres confirmés par la cliente (OQ-1).
- **E01-REQ-06 — Bandeau cookies :** WHEN un visiteur ouvre le site pour la première fois, le site shall montrer le bandeau cookies (W01b).
- **E01-REQ-07 — Refus des cookies :** IF le visiteur choisit « Tout refuser », THEN le site shall déposer zéro cookie non essentiel.
- **E01-REQ-08 — Choix de la langue :** WHEN une personne choisit FR ou EN dans la bascule de langue, ConnectLène shall afficher chaque libellé dans cette langue.
- **E01-REQ-09 — Langue mémorisée :** ConnectLène shall garder la langue choisie pour la visite suivante sur le même appareil.
- **E01-REQ-10 — Langue par défaut :** ConnectLène shall utiliser le français quand aucune langue n'a été choisie.
- **E01-REQ-11 — Adresse inconnue :** IF une personne ouvre une adresse inconnue, THEN le site shall montrer la page 404 (W14) avec un lien vers l'Accueil.
- **E01-REQ-32 — Pied de page aligné :** Le pied de page public shall reprendre les entrées du menu public validé, sans lien « Communauté » (D-32).
- **Menu public :** L'en-tête public shall montrer Accueil, À propos, Annuaire, Événements, Blog, la bascule FR | EN, « Se connecter » et « Rejoindre ConnectLène » (décision client n° 1).
- **Menu mobile :** WHEN un visiteur touche « Menu » sur le site mobile, le site shall ouvrir le menu M04 avec les mêmes entrées.

**Écrans (Figma, node-id) :** W01 Accueil 131:2 · W01b cookies 220:8764 · W06 Comment ça marche 159:5024 · W11 À propos 169:6068 · W12 Charte 170:6223 · W13 Confidentialité 170:6511 · W13b Conditions 220:8530 · W14 404 170:6793 · M01 Accueil mobile 218:8131 · M04 Menu ouvert 219:8548.

**Clés de traduction :** `nav.home`, `nav.about`, `nav.howItWorks`, `nav.directory`, `nav.events`, `nav.blog`, `nav.guidelines`, `nav.privacy`, `nav.terms`, `nav.menu`, `auth.login`, `auth.join`, `cookies.title`, `cookies.reject`, `cookies.accept`, `cookies.customize`, `common.back`, `common.close`. Toute clé manquante (textes de l'Accueil, de la 404) est ajoutée d'abord au glossaire FR/EN.

## Invariants & Boundaries

- Binding invariants: `INV-1` (Rien pour les visiteurs), `INV-4` (Aucun texte en dur), `INV-12` (Accessibilité)
- Must not change: le mode sombre reste absent du site web (hors v1).
- Les sections « Prochains événements » et « Derniers articles » lisent ce que publient epic-evenements et epic-blog-et-lettre ; tant qu'elles n'existent pas, E01-REQ-04 masque les sections.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E01-REQ-01 | Visiteur ouvre chaque page publique | Chaque page s'affiche sans connexion | Test de bout en bout |
| E01-REQ-02 | Accueil, inspection réseau | Aucun nom ni identifiant de membre dans les réponses | Contrôle réseau |
| E01-REQ-04 | Aucun événement ni article publié | Les deux sections sont absentes | Test de bout en bout |
| E01-REQ-06 / 07 | Première visite, « Tout refuser » | Bandeau fermé, aucun cookie non essentiel déposé | Inspection des cookies |
| E01-REQ-08 / 09 | Choisir EN, recharger, revenir le lendemain | Tous les libellés en anglais à chaque fois | Test de bout en bout |
| E01-REQ-10 | Nouvel appareil sans choix | Libellés en français | Test de bout en bout |
| E01-REQ-11 | Adresse `/nexiste-pas` | Page 404 avec lien vers l'Accueil | Test de bout en bout |
| E01-REQ-32 | Pied de page, web et mobile | Mêmes entrées que le menu public, aucun lien « Communauté » | Test de bout en bout |
| INV-4 | Recherche de texte en dur dans l'interface | Zéro libellé hors glossaire | Contrôle automatique |
| INV-12 | Chaque page, web et mobile | Zéro erreur WCAG 2.1 AA | Audit d'accessibilité |

Verify: Sur le site déployé, un visiteur refuse les cookies, passe en anglais, parcourt chaque page publique puis tombe sur la 404 : tout s'affiche en anglais, sans cookie non essentiel ni donnée de membre.

## References

- parent — _bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/epic-acces-et-inscription.md, section Requirements
- design — _bmad-output/ux-connectlene/EXPERIENCE.md#information-architecture
- design — connectlene-bmad/connectlene-handoff-bmad.md, section 6.1 Site public web
- design — https://www.figma.com/design/j5xCIaR3YXp45pK8fB8M4G?node-id=131-3
- tracker — https://trello.com/c/njm4bjo9 (miroir Trello)

## Notes

- Decision: 2026-12-30 — lien « Communauté » retiré du pied de page public (D-32).
- Open question: OQ-1 — vrais chiffres ou aucun chiffre sur l'Accueil ; owner: la cliente.
