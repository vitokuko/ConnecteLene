---
name: ConnectLène
status: final
scope: back-office (compléments OQ-5), espace membre web (A01, A03, A04, A05), Événements et Blog mobiles
sources:
  - ../brief-connectlene/brief-connectlene.md
  - ../../connectlene-bmad/connectlene-handoff-bmad.md
  - ./decisions-ux.md
  - https://www.figma.com/design/j5xCIaR3YXp45pK8fB8M4G
updated: 2026-12-30
---

# ConnectLène — Experience Spine (compléments avant PRD)

> Complète le fichier Figma, qui reste la source de vérité visuelle (design system « Teranga », page Design system 11-2, Composants 7-2). Ce document fixe le comportement, les états et les règles des écrans ajoutés ou modifiés pendant la revue du 30 décembre 2026. En cas de conflit sur un comportement, ce document l'emporte ; sur le visuel, Figma l'emporte. Décisions numérotées : `decisions-ux.md`.

## Foundation

Trois surfaces : site web (public et espace membre, 1440 px, responsive jusqu'à 390 px), application mobile (390 × 844), back-office web (1440 × 1024, bureau uniquement sauf la vue « Mode jour J »). Français par défaut, anglais en seconde langue ; aucun texte en dur, chaque libellé passe par une clé du glossaire. Règles transverses du dossier (§ 8) : une seule action principale par écran, icône + mot, sens jamais porté par la couleur seule, texte ≥ 16 px, zones tactiles ≥ 56 px, WCAG AA.

## Information Architecture

### Espace membre

| Surface | Web (en-tête) | App (barre) |
|---|---|---|
| Fil / Accueil | Fil | Accueil |
| Cercles | Cercles | Cercles |
| Annuaire | Annuaire | Recherche de l'Accueil |
| Événements | Événements | Événements (À venir · Mes inscriptions) |
| Messages | Messages | Messages |
| Notifications | Cloche, à droite | Cloche de l'Accueil |
| Profil, réglages, inviter | Avatar, à droite | Profil |
| Blog | Lien du pied de page et carte de l'Accueil | Carte « Derniers articles » de l'Accueil, lien dans Profil |

Accès réservé (W05b, W05c, M05) : « Rejoindre ConnectLène » (principal) et « Se connecter » (secondaire). Plus de « Demander mon accès ».

### Back-office (menu latéral)

| Groupe | Entrées | Rôles |
|---|---|---|
| Pilotage | Tableau de bord (B01), Journal (B12) | Tous |
| Communauté | Vérifications (B02–B03), Signalements (B04–B05), Membres (B06–B07), Cercles (B20–B21), Invitations (B22) | Tous |
| Contenus | Événements (B13–B15), Blog (B16–B17), Lettre d'information (B18–B19) | Administrateur |
| Entreprises | Entreprises (B08), Opportunités (B09) | Tous |
| Administration | Équipe et rôles (B23) | Administrateur |

Une entrée inaccessible au rôle n'apparaît pas dans le menu ; une URL ouverte directement mène à l'état « Droits insuffisants » (B24). Les compteurs du menu = éléments en attente d'une action.

## Voice and Tone

| Faire | Éviter |
|---|---|
| « Envoyer à 312 abonnés ? » | « Êtes-vous sûr de vouloir continuer ? » |
| « Prévenir les 23 inscrits ? » | « Les modifications seront enregistrées. » |
| « Aucun événement à venir. Créez le premier ou attendez les propositions des cercles. » | « Aucune donnée. » |
| « Ce lien n'est plus valable. Vous pouvez quand même rejoindre ConnectLène. » | « Erreur : lien invalide. » |
| « Vous avez utilisé vos 5 invitations ce mois-ci. Prochaines invitations le 1er février. » | « Limite atteinte. » |
| « Demande », jamais « besoin » | « Soumettre un besoin » |

Vouvoiement, phrases courtes, accords selon le profil, typographie française du dossier (§ 8).

## Component Patterns

Composants existants réutilisés (page Composants) ; nouveaux composants marqués ★.

| Composant | Où | Règles de comportement |
|---|---|---|
| Menu latéral BO ★ (groupes) | Back-office | Libellé de groupe en petites capitales (« Libellé espace »), entrée active marquée par fond + trait (pas la couleur seule), compteur = mot accessible (« 12 en attente »). |
| Tableau BO | Listes B06, B13, B16, B18, B20, B22 | Ligne entière cliquable vers le détail ; filtres au-dessus ; pagination 25 lignes ; tri par colonne ; export journalisé. |
| Volet de décision | B05, B09, rencontres à valider (B13), animateurs (B21) | Volet droit fixe ; points de contrôle en cases ; une action principale, une secondaire, un lien « Refuser/Retirer » ; motif obligatoire si refus. |
| Formulaire par blocs ★ | B14, B17, B19 | Blocs numérotés, aperçu à droite fixe ; enregistrement automatique du brouillon (« Enregistré il y a 1 min ») ; « Publier »/« Envoyer » désactivé tant qu'un champ obligatoire manque, avec liste des manques au survol et au focus. |
| Onglets de langue FR \| EN ★ | B14, B17, B19, B20 | FR obligatoire ; EN facultatif, pastille « À traduire » quand vide ; jamais de blocage de publication pour l'EN. |
| Dialogue de confirmation | Actions destructrices ou de masse | Titre = la question avec le nombre (« Annuler l'événement et prévenir 23 inscrits ? ») ; bouton Danger pour les suppressions. |
| Fenêtre « Nouvelle publication » ★ | A04 (web) | Contenu identique à l'écran 28 ; 640 px ; fermeture avec brouillon = confirmation « Abandonner votre publication ? ». |
| Action principale contextuelle ★ | A03 | Voir Key Flows, flux 1. |
| Bandeau de contexte de demande | A05, écran 39c | « Demande de [nom] : [titre] · [qui] vous a mentionné » ; pour l'auteur, bouton « Ma demande est résolue ». |
| Carte événement (mobile / web) | M06, W17, B13 aperçu | Affiche séances, places restantes, état Complet (mot + icône). |

## State Patterns

| État | Surface | Traitement |
|---|---|---|
| Liste vide | Toutes les listes BO | Composant « État vide » : une phrase utile + une action principale (ex. « Écrire un article »). |
| Chargement | BO et membre | « Squelette de carte » / lignes squelettes calées sur la mise en page. |
| Erreur d'enregistrement | Formulaires par blocs | Message bref en haut du formulaire, brouillon local conservé, bouton « Réessayer ». |
| Droits insuffisants | BO (B24) | « Cette page est réservée aux administrateurs. » + retour au tableau de bord. |
| Modification avec inscrits | B14 | Dialogue « Prévenir les N inscrits ? » (oui par défaut) dès que date, séance ou lieu change. |
| Événement complet | W18, M07 | Bouton « Rejoindre la liste d'attente » ; promotion automatique quand une place se libère, message WhatsApp à la personne. |
| Événement annulé | W18, M07, Mes inscriptions | Bandeau « Événement annulé » + message de l'équipe ; inscription impossible. |
| Lien d'invitation expiré / révoqué | W16, M02 | « Ce lien n'est plus valable. Vous pouvez quand même rejoindre ConnectLène. » |
| Limite d'invitations | A16, écran 67 | Bouton désactivé + phrase avec la date de renouvellement. |
| Lettre sans article | B19 | Bloc masqué, indication « Aucun article ce mois-ci ». |
| Article dépublié présent dans une lettre envoyée | B17 | Avertissement avant dépublication (« Le lien de la lettre de décembre sera cassé »). |
| Cercle silencieux | B20 | Étiquette « Silencieux » (icône + mot) si 0 publication en 30 jours. |
| Archivage de cercle impossible | B21 | Bouton désactivé : « Annulez d'abord les 2 rencontres à venir. » |
| Fichier trop lourd | A05, 39e | « Ce fichier dépasse 25 Mo. » ; l'envoi des autres pièces continue. |
| Message supprimé / modifié | A05 | « Message supprimé » en italique ; mention « modifié » après l'heure ; actions disponibles 24 h. |

## Interaction Primitives

- Back-office : `Échap` ferme volet et dialogue ; `Entrée` valide le dialogue de confirmation seulement si l'action n'est pas destructive.
- Recherche globale BO (en-tête) : membres, entreprises, événements, articles.
- Messagerie web : `Entrée` envoie, `Maj+Entrée` va à la ligne ; glisser-déposer pour joindre ; survol d'un message = barre d'actions (réagir, répondre, copier, modifier, supprimer, signaler), aussi accessible au clavier via le bouton « Plus d'actions ».
- Mentions : `@` ouvre l'autocomplétion des membres ; 3 mentions max par réponse, la 4e est refusée avec une phrase.

## Accessibility Floor

WCAG AA dans les deux thèmes (mobile) et en clair (web). Texte alternatif obligatoire sur les images de couverture d'article et d'événement (champ requis dans B14/B17). Statuts toujours mot + icône. Tableaux BO avec en-têtes de colonnes réels et tri annoncé. Transcription des messages vocaux disponible pour tous. Vue « Mode jour J » : cases de présence ≥ 56 px.

## Responsive & Platform

- Back-office : bureau ≥ 1280 px. Seule la vue « Mode jour J » (B15) est conçue pour téléphone.
- Événements et Blog : mêmes écrans pour le site mobile et l'app (M06–M13) ; l'app ajoute « Mes inscriptions » et le préremplissage ; le site mobile garde l'en-tête du site et le menu M04.
- Membre connecté dans l'app : inscription à un événement en une feuille « Confirmer mon inscription » (séances à cocher).

## Inspiration & Anti-patterns

- Anti-pattern : « membres à rencontrer », « contacts en commun », demandes de connexion — retirés le 6 décembre (pas LinkedIn).
- Anti-pattern : assistant en plusieurs étapes pour publier une demande (typage des demandes = v2).
- Anti-pattern : faire sortir les échanges vers WhatsApp par défaut (le bouton n'apparaît que si l'autre membre partage son numéro).

## Écrans

### Back-office — nouveaux écrans

| N° | Écran | Contenu et règles |
|---|---|---|
| B01 (modifié) | Tableau de bord | Bloc « Bouche-à-oreille » : % de demandes mentionnées en 48 h, % résolues, membres qui aident ce mois ; part des membres arrivés par parrainage. Tâches prioritaires : + rencontres à valider, événement complet, lettre du mois à préparer (à partir du 25). |
| B12 | Journal des décisions | Filtres membre d'équipe, type, date ; chaque export de données y est inscrit ; export. |
| B13 | Événements · liste | Onglets À venir · Rencontres à valider · Brouillons · Passés. Colonnes : titre, date, lieu, origine, inscrits/places, statut. Volet de validation des rencontres : Valider pour la page publique · Garder dans le cercle · Retirer (motif). |
| B14 | Événement · créer / modifier | Blocs : Présentation (FR/EN, image + alt, partenaire) · Dates (séances) · Lieu (sur place / en ligne / hybride, lien visio réservé aux inscrits) · Public (tous / membres / cercle) · Inscription (places, liste d'attente, date limite, champs fixes prénom-nom-WhatsApp, champs facultatifs e-mail-ville-activité, 3 questions libres, conditions propres) · Rappels (veille et 2 h avant, WhatsApp + e-mail). Publier / Planifier. |
| B15 | Événement · inscriptions | Compteurs inscrits / attente / présents ; tableau (nom, Membre ou Visiteur, téléphone masqué, séances, date, statut) ; écrire aux inscrits ; promouvoir ; annuler ; export journalisé ; « Mode jour J ». |
| B16 | Blog · articles | Colonnes titre, langues, catégorie, signature, date, statut ; un article à la une. |
| B17 | Article · éditeur | Onglets FR \| EN ; titre, chapô, corps (intertitres, gras, listes, liens, citation, image, vidéo) ; couverture + alt ; catégorie, signature, adresse, description SEO, « Inclure dans la prochaine lettre » ; aperçu web/mobile ; Publier / Planifier. |
| B18 | Lettre · envois et abonnés | Envois (objet, date, destinataires, clics, désabonnements) ; Abonnés (e-mail, langue, origine, statut, date) ; export journalisé ; pas d'ajout manuel. |
| B19 | Lettre · préparer | Objet + aperçu, mot de l'équipe, articles du mois, prochains événements, chiffre du mois ; blocs déplaçables ; FR et EN ; aperçu, envoi test, Planifier / Envoyer avec confirmation chiffrée. |
| B20 | Cercles · liste | Nom, membres, publications 30 j, demandes résolues 30 j, animateurs, rencontres, statut (Silencieux) ; créer / modifier en volet. |
| B21 | Cercle · détail | Onglets Aperçu · Membres · Animateurs (vérifiés, 3 max, invitation acceptée par le membre) · Rencontres · Signalements ; archiver (lecture seule, garde-fou rencontres). |
| B22 | Invitations · suivi | En-tête % arrivés par parrainage ; « Créer des invitations d'équipe » (option badge vérifié d'office, administrateur) ; onglet Invitations (statuts Active, Utilisée, Expirée, Révoquée ; révoquer) ; onglet Parrains (x/5 ce mois, x/3 filleuls actifs, filleuls sanctionnés, droit d'inviter ; suspendre, relever la limite ; signal « Parrain à surveiller » ≥ 2). |
| B23 | Équipe et rôles | Inviter un membre d'équipe, rôle modérateur / administrateur, désactiver ; double vérification obligatoire. |
| B24 | États communs | Vide, chargement, erreur, droits insuffisants, dialogue de confirmation. |

### Espace membre web

| N° | Écran | Règles |
|---|---|---|
| A01 (modifié) | Fil | En-tête : Fil, Cercles, Annuaire, Événements, Messages. Colonne droite : « Demandes sans réponse dans vos cercles » (3 demandes < 48 h sans mention, bouton « Mentionner quelqu'un ») au lieu de « À rencontrer ». |
| A03 (converti) | Détail de la demande | Calqué sur l'écran 14. Centre : demande, statut Ouverte/Résolue, cible, réponses avec @mentions. Droite : personnes mentionnées. Action principale contextuelle (flux 1). |
| A04 (remplacé) | Nouvelle publication | Fenêtre unique = écran 28 ; après publication, équivalent web de l'écran 30. L'ancien assistant est rangé en page « v2 ». |
| A05 (enrichi) | Messagerie | Fonctions des écrans 39a–41b ; filtre Archivées ; bandeau de demande avec « Ma demande est résolue » ; bouton WhatsApp conditionnel. |
| A08, écran 20 | Cercle | Badge « Animateur », publication épinglée, message de bienvenue. |

### Mobile (site mobile et app)

| N° | Écran |
|---|---|
| M06 | Événements (app : À venir · Mes inscriptions, filtre cercle) |
| M07 | Détail d'un événement |
| M08 | Inscription (visiteur : formulaire ; membre app : feuille de confirmation) |
| M09 | Inscription confirmée |
| M10 | Mes inscriptions (app) |
| M11 | Blog |
| M12 | Article |
| M13 | Abonnement confirmé / désabonné |

Site public web : W23 « Abonnement confirmé », W24 « Vous êtes désabonné ».

## Key Flows

### Flux 1 — Une demande aboutit (Moussa, développeur à Dakar, et Awa, cheffe de produit à Paris)

1. Moussa ouvre « Qui peut vous aider aujourd'hui ? » sur le fil web (A01) → fenêtre « Nouvelle publication » (A04) → Tout le réseau + Cercle Finance → Publier.
2. Écran « Demande publiée » : action principale « Partager la demande » (WhatsApp).
3. Awa voit la demande dans « Demandes sans réponse dans vos cercles » → A03 → « Mentionner quelqu'un » → @Kader.
4. Moussa revient sur A03 : l'action principale devient « Écrire à Kader » → A05, bandeau « Demande de Moussa ».
5. Après l'échange, le bandeau propose « Ma demande est résolue » → merci privé à Kader et à Awa (écran 18).

### Flux 2 — Une rencontre de cercle arrive sur la page publique

1. L'animatrice du cercle Finance crée une rencontre (A12 / écran 21) → visible tout de suite dans le cercle.
2. B01 affiche « 1 rencontre à valider » → B13, onglet Rencontres à valider → volet : points de contrôle → « Valider pour la page publique ».
3. La rencontre apparaît sur W17 / M06 ; un visiteur s'inscrit (M08, deux consentements) → M09 → rappels WhatsApp la veille et 2 h avant.
4. Le jour J, l'animatrice ou l'équipe ouvre « Mode jour J » (B15) sur téléphone et coche les présents.

### Flux 3 — La lettre du mois (administratrice, 28 janvier)

1. B01 : « Lettre de janvier à préparer » → B19 prérempli (articles cochés, événements validés, chiffre du mois).
2. Écrit le mot de l'équipe (FR, puis EN si le temps le permet) → envoi test → « Planifier » le 3 février à 10 h → « Envoyer à 312 abonnés ? » → oui.
3. B18 montre ensuite clics et désabonnements.

### Flux 4 — Bascule des membres WhatsApp

1. L'administratrice ouvre B22 → « Créer des invitations d'équipe » → 48 invitations nominatives, option « Accorder le badge vérifié à l'inscription » pour les membres fondateurs retenus (OQ-3).
2. Partage des liens sur WhatsApp → W16 / M02 → inscription → badge vérifié d'office, décision inscrite au journal.
3. Ces membres vérifiés peuvent ensuite recommander les suivants : le circuit du badge démarre.
