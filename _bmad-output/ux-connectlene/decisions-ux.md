---
title: "ConnectLène — Journal des décisions UX (revue Sally)"
status: final
created: "2026-12-30"
sources:
  - ../brief-connectlene/brief-connectlene.md
  - ../../connectlene-bmad/connectlene-handoff-bmad.md
  - https://www.figma.com/design/j5xCIaR3YXp45pK8fB8M4G
---

# Journal des décisions UX — 30 décembre 2026

Décisions prises avec le porteur du projet pendant la revue du design, avant le PRD. Chaque ligne est à reporter dans le PRD ; celles marquées **[client]** restent à confirmer par la cliente (questions Figma).

## Étape 1 — Accès et navigation

| # | Décision | Remplace | Impact |
|---|---|---|---|
| D-01 | **OQ-2 tranchée** : le bouton « Demander mon accès » est supprimé. Écrans d'accès réservé (W05b, W05c, M05) : action principale « Rejoindre ConnectLène », secondaire « Se connecter », retour sur la page demandée après inscription. | Question n° 33 | Clé `access.request` retirée ; schéma FigJam « Accès » à mettre à jour ; W04 Adhésion = page d'inscription |
| D-02 | **OQ-9 tranchée** : menu membre web = Fil, Cercles, Annuaire, Événements, Messages (notifications et profil à droite dans l'en-tête). | Menu web actuel, question n° 36 | En-tête connecté à modifier sur tous les écrans A |
| D-03 | Barre de l'app = Accueil, Cercles, Événements, Messages, Profil (5 onglets). Annuaire via la recherche de l'Accueil, notifications via la cloche. | Barre à 4 onglets | Barre de navigation flottante à 5 entrées |

## Étape 2 — Structure du back-office

| # | Décision |
|---|---|
| D-04 | Menu latéral en 5 groupes : Pilotage (Tableau de bord, Journal) · Communauté (Vérifications, Signalements, Membres, Cercles, Invitations) · Contenus (Événements, Blog, Lettre d'information) · Entreprises (Entreprises, Opportunités) · Administration (Équipe et rôles, administrateurs seulement). |
| D-05 | Nouveaux écrans B12 à B24 (voir `EXPERIENCE.md`). |
| D-06 | Corrections B01–B11 : « Besoins » → « Demandes » (B01, B04) ; bloc « Bouche-à-oreille » sur B01 (SC-2, SC-3, SC-4) ; journal des décisions dessiné (B12) ; « Parrainé par » sur B06/B07/B05 ; vrais chiffres (OQ-1). |
| D-07 | Rôles : modérateur (communauté) et administrateur (tout, contenus et équipe compris). Rôle « Éditeur » seulement si des bénévoles gèrent les contenus plus tard. **[client — n° 15]** |
| D-08 | Rencontres de cercle : visibles tout de suite dans le cercle, **validées par l'équipe avant la page publique Événements**. |
| D-09 | Lettre d'information rédigée dans le back-office, brouillon prérempli automatiquement. |
| D-10 | Animateurs de cercle : membres vérifiés, 3 max par cercle, nommés par l'équipe ; ils épinglent, proposent des rencontres, éditent le message de bienvenue ; ils ne modèrent pas. |

## Étape 3 — Modules du back-office

| # | Décision |
|---|---|
| D-11 | Événements sur plusieurs jours : séances ; l'inscrit coche ses séances. |
| D-12 | Émargement : vue mobile « Mode jour J » ; QR code en v2. |
| D-13 | Données des visiteurs inscrits aux événements anonymisées 6 mois après l'événement ; deux consentements séparés (conditions / rappels WhatsApp non coché). **[juriste — n° 21, OQ-8]** |
| D-14 | Pas d'événement payant en v1 ; un prix peut être affiché à titre d'information. |
| D-15 | Pas de commentaires sous les articles du blog. |
| D-16 | Lettre : statistiques de clics et de désabonnements agrégées, sans pixel d'ouverture ni suivi individuel. Double opt-in. Pas d'ajout manuel d'abonnés. |
| D-17 | Membres : case d'abonnement à la lettre non cochée à l'inscription ; rappel discret dans le fil après un mois. |
| D-18 | Abonnés du site actuel repris seulement avec consentement prouvé, sinon campagne de réabonnement à la bascule (lié à OQ-4). |
| D-19 | « Filleul actif » = filleul pas encore vérifié ; il libère la place du parrain une fois vérifié. **[client — n° 6]** |
| D-20 | Invitations de l'équipe, avec option « Accorder le badge vérifié à l'inscription » (administrateurs, journalisée) pour amorcer la vérification et basculer les membres WhatsApp. **[client — OQ-3]** |
| D-21 | Garant : pas de sanction automatique ; signal « Parrain à surveiller » dès 2 filleuls sanctionnés ; l'équipe peut suspendre le droit d'inviter. |
| D-22 | Un membre rejoint autant de cercles qu'il veut ; proposer un nouveau cercle = hors v1 (contact@). |

## Étape 4 — Écrans à finir

| # | Décision |
|---|---|
| D-23 | A01 : « À rencontrer » (contraire aux décisions du 6 décembre) remplacé par « Demandes sans réponse dans vos cercles ». |
| D-24 | A04 : fenêtre unique « Nouvelle publication », identique à l'écran mobile 28. **L'assistant structuré (expert, associé, financement, clients) passe en v2** ; ses maquettes sont rangées sur une page « v2 » du Figma. |
| D-25 | A03 « Détail de la demande » : action principale contextuelle (Mentionner quelqu'un / Partager / Écrire à… / Marquer comme résolue). |
| D-26 | A05 : messagerie complète (écrans 39a–41b) ; bandeau « Demande de… » avec « Ma demande est résolue » pour l'auteur ; bouton WhatsApp seulement si l'autre membre partage son numéro, en secondaire. |
| D-27 | Événements et Blog mobiles : mêmes écrans pour le site mobile et l'app (M06–M13). App : onglets « À venir · Mes inscriptions ». |
| D-28 | Blog dans l'app : pas d'onglet ; carte « Derniers articles » sur l'Accueil et lien dans le Profil. |

## Étape 5 — Textes des écrans d'inscription (découpage de E01, 30 décembre)

| # | Décision |
|---|---|
| D-29 | Écran 07 : le membre choisit au moins un cercle, sans nombre imposé ; titre « Choisissez vos cercles ». |
| D-30 | Écran 03 : « Badge « Membre vérifié » accordé après contrôle de l'équipe » remplace « Profil vérifié par l'équipe ConnectLène ». |
| D-31 | Écran 05 : sous-titre « Votre ville est visible de la communauté. » ; plus de promesse de présenter des membres. |
| D-32 | Pied de page public : mêmes entrées que le menu public validé, lien « Communauté » supprimé. |

## Mises à jour du brief à faire

- OQ-2, OQ-5 et OQ-9 : passer en « tranchées » avec renvoi à D-01, D-04/D-05, D-02/D-03.
- Hors v1 : ajouter « Typage des demandes (expert, associé, financement, clients), filtres et suggestions de personnes à mentionner » (D-24), QR code d'émargement (D-12), événements payants (D-14), proposition de cercle par les membres (D-22).
- Périmètre site public : ajouter W23 « Abonnement confirmé » et W24 « Désabonné ».
- Nouveau point d'attention : l'amorçage du badge vérifié (D-20).
