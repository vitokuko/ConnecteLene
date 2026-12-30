---
title: "ConnectLène v1 — PRD"
template: prd
version: 1.0.0
status: final
created: "2026-12-30"
updated: "2026-12-30"
sources:
  - ../../brief-connectlene/brief-connectlene.md
  - ../../ux-connectlene/EXPERIENCE.md
  - ../../ux-connectlene/decisions-ux.md
  - ../../../connectlene-bmad/connectlene-handoff-bmad.md
  - ../../../connectlene-bmad/fr.json
  - ../../../connectlene-bmad/en.json
  - https://www.figma.com/design/j5xCIaR3YXp45pK8fB8M4G
---

# ConnectLène v1 — PRD

## Table of Contents

- [Problem and users](#problem-and-users) — constat, membres, rôles
- [OKRs](#okrs) — bouche-à-oreille, bascule, santé de la communauté
- [Scope and non-goals](#scope-and-non-goals) — v1, plus tard, jamais ; refonte du site actuel
- [Invariants](#invariants) — règles communes à tous les epics
- [Shared nouns and seams](#shared-nouns-and-seams) — vocabulaire commun, systèmes externes
- [Journeys](#journeys) — six parcours de bout en bout
- [Capabilities Matrix](#capabilities-matrix) — capacités, epics, OKR
- [Epic map](#epic-map) — E01 à E12, premier epic
- [Deferred decisions and risks](#deferred-decisions-and-risks) — questions ouvertes, risques
- [Assumptions](#assumptions) — hypothèses A-1 à A-8

## Problem and users
**Lecteurs et sources.** L'équipe produit, l'architecte, les développeurs et leurs agents. Ce PRD s'appuie sur le [product brief v1.5.0](../../brief-connectlene/brief-connectlene.md), le [contrat UX](../../ux-connectlene/EXPERIENCE.md), le [journal des décisions UX](../../ux-connectlene/decisions-ux.md) (D-01 à D-28), le [dossier de passation](../../../connectlene-bmad/connectlene-handoff-bmad.md) et le fichier Figma (source de vérité des écrans existants).

**Le problème.** Les talents africains, sur le continent et dans la diaspora, sont dispersés et peu visibles les uns pour les autres. Trouver la bonne personne dépend du réseau que l'on a déjà. La communauté WhatsApp actuelle (48 membres sénégalais, au Sénégal, en France, en Irlande et ailleurs) prouve le besoin, mais les messages s'y perdent et une compétence y est introuvable.

**Le produit.** ConnectLène v1 est une refonte totale qui remplace le site actuel : site public, espace membre web, application mobile et back-office, en français et en anglais. Le cœur est le **bouche-à-oreille organisé** : un membre publie une demande, la communauté mentionne la personne qui peut aider, l'auteur lui écrit, la demande est résolue. L'accès est ouvert ; la confiance vient du badge vérifié, du parrainage et de la modération.

**Pour qui.**
- **Membres** : chaque membre demande et aide tour à tour. Celui qui demande veut une demande résolue ; celui qui aide veut être reconnu (mercis, badge, rôle de parrain ou d'animateur).
- **Visiteurs** : ils lisent les pages publiques et s'inscrivent aux événements sans compte.
- **Gestionnaires de page entreprise** : ils publient des opportunités réservées aux membres.
- **Équipe ConnectLène** : modérateurs et administrateurs, dans le back-office.

**Le problème le plus coûteux** : une demande qui reste sans réponse. C'est le risque principal du produit.

## OKRs
Toutes les mesures partent de la date de bascule (OQ-10) et se lisent dans le tableau de bord du back-office (B01). (hypothèse A-1)

**Objectif 1 — Le bouche-à-oreille fonctionne : les demandes trouvent preneur et aboutissent.**

| ID | Mesure | Aujourd'hui | Passable | Good | Excellent | Mesure en production, lecture | Epics |
|---|---|---|---|---|---|---|---|
| OKR-1 **Demandes mentionnées** | % des demandes avec au moins une mention en 48 h | inconnu (WhatsApp) | 50 % | 70 % | 85 % | Événements « demande publiée » et « mention », chaque semaine | E02, E04 |
| OKR-2 **Demandes résolues** | % des demandes marquées « résolues » | inconnu | 25 % | 40 % | 60 % | Statut des demandes de plus de 30 jours, chaque mois | E02, E05 |
| OKR-3 **Membres qui aident** | Membres différents qui mentionnent quelqu'un dans le mois | inconnu | 8 | 15 | 30 | Auteurs distincts de mentions, chaque mois | E02, E04 |

**Objectif 2 — La communauté bascule depuis WhatsApp et grandit par la confiance.**

| ID | Mesure | Aujourd'hui | Passable | Good | Excellent | Mesure en production, lecture | Epics |
|---|---|---|---|---|---|---|---|
| OKR-4 **Bascule** | Membres WhatsApp inscrits 1 mois après la bascule | 0 / 48 | 30 | 40 | 46 | Inscriptions par invitation d'équipe, à J+30 | E12, E01, E08 |
| OKR-5 **Croissance** | Membres inscrits 6 mois après la bascule | 48 (WhatsApp) | 100 | 150 | 300 | Comptes actifs, chaque mois | E01, E08 |
| OKR-6 **Croissance par parrainage** | Part des nouveaux membres arrivés par une invitation | — | 30 % | 50 % | 65 % | Inscriptions avec parrain, chaque mois (B22) | E08 |

**Objectif 3 — La communauté reste saine.**

| ID | Mesure | Aujourd'hui | Passable | Good | Excellent | Mesure en production, lecture | Epics |
|---|---|---|---|---|---|---|---|
| OKR-7 **Délai de modération** | Signalements traités en moins de 48 h | — | 90 % | 100 % | 100 % en moins de 24 h | Journal des décisions (B12), chaque semaine | E10 |

**Contre-mesures.**
- **Mentions de complaisance** (garde OKR-1 et OKR-3) : part des demandes dont toutes les mentions viennent de l'auteur ou d'un seul membre.
- **Résolutions sans échange** (garde OKR-2) : part des demandes résolues sans aucune conversation avec une personne mentionnée.
- **Parrainage forcé** (garde OKR-6) : part des filleuls sanctionnés dans les 90 jours.
- **Masquage abusif** (garde OKR-7) : part des contenus masqués automatiquement puis rétablis par l'équipe.

## Scope and non-goals
**En v1** (le périmètre du brief, complété par la revue UX) :
- site public : accueil, À propos, événements avec inscription sans compte et liste d'attente, blog, abonnement à la lettre d'information, adhésion, invitation reçue, charte, pages légales, 404, accès réservé ;
- espace membre web et application mobile : fil et demandes, mentions, annuaire, profils et badge vérifié, cercles, événements et « Mes inscriptions », entreprises et opportunités, messagerie, notifications, réglages, « Inviter un proche », « Cap sur… » ;
- back-office B01 à B24 : vérification, modération, membres, entreprises et offres, journal, événements et inscriptions, blog, lettre d'information, cercles et animateurs, invitations, équipe et rôles ;
- français et anglais, WCAG AA, bascule depuis le site actuel.

**Plus tard**, avec ce qui le ferait entrer :
- typage des demandes (expert, associé, financement, clients) et suggestions de personnes à mentionner : quand le volume de demandes rend le fil difficile à trier ;
- missions rémunérées, « Soumettre un besoin à ConnectLène » : après la preuve du bouche-à-oreille (OKR-1, OKR-2 au niveau Good) ;
- formation, projets et co-investissement, vitrine publique des entreprises : étape 3 de la vision ;
- événements payants, émargement par QR code, proposition de cercle par un membre : à la demande des animateurs ;
- mode sombre du site web, wolof et autres langues : à l'ouverture aux autres pays.

**Jamais** : demandes de connexion, suggestions « membres à rencontrer », recommandations ou commentaires publics sur les profils, groupes par ville, commentaires sous les articles du blog.

**Ce qui change par rapport au site actuel.**

| Élément | Décision |
|---|---|
| Site actuel (autre prestataire) | Remplacé entièrement à la bascule |
| Comptes, événements, articles existants | Reprise à décider (OQ-4) |
| Abonnés existants à une lettre | Repris seulement avec un consentement prouvé (D-18) |
| Nom de domaine et adresses de pages publiques | (hypothèse A-2) |

**⚠ Ambition.** 12 epics, deux plateformes (web et app), une messagerie complète et un back-office de 24 écrans, sans équipe ni date connues (OQ-11, OQ-10). Les candidats pour une v1.1 : la messagerie avancée (vocal et transcription, GIF, fichiers de 25 Mo, OQ-6), la lettre d'information (E07, sauf l'abonnement), « Cap sur… », les entreprises et opportunités (E09). Le noyau à livrer et à gagner d'abord : E01, E02, E03, E04, E08, E10, E12, avec une messagerie simple. **À trancher par vous (OQ-12).**

## Invariants
(hypothèse A-3)

- **INV-1 — Rien pour les visiteurs :** Le serveur ConnectLène shall envoyer zéro donnée de membre à un navigateur non connecté.
- **INV-2 — Accès réservé ouvert :** IF un visiteur ouvre une page réservée, THEN ConnectLène shall proposer « Rejoindre ConnectLène » et « Se connecter ».
- **INV-3 — Retour à la page demandée :** WHEN un visiteur se connecte ou s'inscrit depuis une page réservée, ConnectLène shall ouvrir la page demandée.
- **INV-4 — Aucun texte en dur :** Chaque libellé de l'interface shall venir d'une clé du glossaire FR/EN.
- **INV-5 — Consentement des messages :** ConnectLène shall envoyer un message non transactionnel (WhatsApp ou e-mail) seulement à une personne qui a donné un consentement révocable.
- **INV-6 — Journal des décisions :** Le back-office shall inscrire au journal chaque décision de modération, de badge, de rôle et d'export de données.
- **INV-7 — Rôles de l'équipe :** IF un membre de l'équipe ouvre une fonction hors de son rôle, THEN le back-office shall refuser l'accès.
- **INV-8 — Double vérification :** Le back-office shall demander un code de double vérification à chaque connexion d'un membre de l'équipe.
- **INV-9 — Pas de mécanique LinkedIn :** ConnectLène shall proposer zéro demande de connexion et zéro suggestion de membres à rencontrer.
- **INV-10 — Recommandations privées :** ConnectLène shall montrer une recommandation seulement aux deux membres concernés et à l'équipe.
- **INV-11 — Modération après publication :** IF un contenu reçoit 3 signalements, THEN ConnectLène shall masquer ce contenu jusqu'à la décision de l'équipe. (hypothèse A-4)
- **INV-12 — Accessibilité :** Chaque écran du web, de l'app et du back-office shall respecter WCAG 2.1 niveau AA.
- **INV-13 — Mêmes règles partout :** Le web et l'application shall appliquer les mêmes règles métier, limites et droits.

## Shared nouns and seams
| Nom | Ce que c'est | États principaux | Dossier tenu par |
|---|---|---|---|
| **Membre** | Personne inscrite | inscrit, vérifié, suspendu, suppression programmée (30 jours), supprimé | ConnectLène |
| **Visiteur inscrit** | Non-membre inscrit à un événement | actif, anonymisé (6 mois après l'événement) | ConnectLène |
| **Équipe** | Compte du back-office | modérateur, administrateur ; actif, désactivé | ConnectLène |
| **Demande** | Publication du fil qui cherche de l'aide (« demande », jamais « besoin ») | ouverte, résolue, masquée, retirée | ConnectLène |
| **Mention** | @nom d'un membre dans une réponse | — | ConnectLène |
| **Cercle** | Groupe par domaine d'activité, sans frontière | actif, silencieux, archivé | ConnectLène |
| **Animateur** | Membre vérifié qui anime un cercle | invité, actif, retiré | ConnectLène |
| **Événement** | Événement de l'équipe ou rencontre de cercle, en une ou plusieurs séances | brouillon, planifié, publié, complet, annulé, terminé ; rencontre : proposée, validée, gardée dans le cercle, retirée | ConnectLène |
| **Inscription** | Place d'un membre ou d'un visiteur à un événement | confirmée, en attente, annulée, présente | ConnectLène |
| **Invitation** | Lien de parrainage ou invitation d'équipe | active, utilisée, expirée, révoquée | ConnectLène |
| **Signalement** | Alerte d'un membre sur un contenu ou une conversation | ouvert, masqué automatiquement, traité | ConnectLène |
| **Décision** | Entrée du journal | — | ConnectLène |
| **Conversation** | Échange privé entre membres, parfois lié à une demande | active, archivée, en sourdine, signalée | ConnectLène |
| **Article** | Billet du blog, FR et EN | brouillon, planifié, publié, dépublié | ConnectLène |
| **Abonné** | Destinataire de la lettre d'information | en attente de confirmation, confirmé, désabonné | ConnectLène |

```mermaid
erDiagram
  MEMBRE ||--o{ DEMANDE : publie
  DEMANDE ||--o{ MENTION : recoit
  MEMBRE ||--o{ MENTION : "est mentionné"
  CERCLE ||--o{ DEMANDE : cible
  MEMBRE }o--o{ CERCLE : rejoint
  CERCLE ||--o{ EVENEMENT : propose
  EVENEMENT ||--o{ INSCRIPTION : recoit
  MEMBRE ||--o{ INVITATION : "parraine"
  INVITATION |o--o| MEMBRE : "crée le filleul"
  DEMANDE |o--o{ CONVERSATION : "ouvre"
```

**Coutures avec l'extérieur.** (hypothèse A-5)

| Système | Ce qui passe | Qui tient l'autre côté |
|---|---|---|
| WhatsApp (API d'envoi) | Rappels d'événements, messages aux inscrits | Fournisseur à choisir (OQ-8) |
| Service d'e-mail | Confirmations, lettre d'information, double opt-in | Fournisseur à choisir |
| LinkedIn | Import du parcours à l'inscription | LinkedIn |
| Stores Apple et Google | Publication de l'application | Compte de la cliente (hypothèse A-8) |
| Transcription vocale | Texte des messages vocaux | Fournisseur à choisir (OQ-6) |
| Site actuel | Données reprises à la bascule | Ancien prestataire (OQ-4) |
| Agendas | Fichier d'agenda d'un événement | Standard iCalendar |

```mermaid
flowchart LR
  CL[ConnectLène\nweb, app, back-office]
  CL -->|rappels, messages| WA[WhatsApp]
  CL -->|confirmations, lettre| EM[Service d'e-mail]
  LI[LinkedIn] -->|parcours importé| CL
  CL -->|audio| TR[Transcription]
  TR -->|texte| CL
  OLD[Site actuel] -->|comptes, événements, articles| CL
  CL -->|fichier .ics| AG[Agendas]
```

## Journeys
**UJ-1 — Une demande aboutit.** Moussa, développeur à Dakar, cherche un expert en levée de fonds.

```mermaid
flowchart LR
  A[Moussa publie une demande\nréseau + cercle Finance · E02] --> B[Il la partage sur WhatsApp · E02]
  B --> C[Awa voit la demande sans réponse\ndans son cercle · E02, E04]
  C --> D[Awa mentionne Kader · E02]
  D --> E[Moussa écrit à Kader · E05]
  E --> F[Moussa marque la demande résolue\net remercie en privé · E02]
```

**UJ-2 — Un visiteur s'inscrit à un événement.** Fatou, 24 ans, à Pikine, sans compte, voit les Banlieue Smart Days sur la page Événements (E06). Elle choisit ses séances, donne prénom, nom et téléphone WhatsApp, accepte les conditions et, à part, les rappels (E06). Elle reçoit la confirmation et les rappels WhatsApp (E06). Le jour J, l'équipe la coche présente (E06). Plus tard, elle rejoint ConnectLène depuis l'invitation discrète de la confirmation (E01).

**UJ-3 — Un membre fondateur bascule depuis WhatsApp.** L'administratrice crée 48 invitations d'équipe (E08, E12), dont certaines avec badge vérifié d'office. Aminata reçoit son lien sur WhatsApp, s'inscrit (E01) et devient vérifiée (E03). Elle peut ensuite recommander de nouveaux membres pour le badge (E03).

**UJ-4 — Un membre invite un proche.** Kader invite un ami avec son lien personnel (E08). L'ami s'inscrit avec Kader comme garant (E01, E08). Kader suit l'invitation dans « Mes invitations » ; la place se libère quand le filleul est vérifié (E08, E03).

**UJ-5 — Un contenu est signalé.** Trois membres signalent une publication de démarchage (E10). ConnectLène la masque automatiquement (E10). Une modératrice décide dans le délai de 48 h (E10). La décision entre au journal ; l'auteur est averti (E10). Le parrain de l'auteur apparaît dans la décision (E08).

**UJ-6 — La lettre du mois part.** Le 25, le tableau de bord rappelle la lettre (E10). L'administratrice ouvre le brouillon prérempli avec les articles et les événements du mois (E07, E06), écrit le mot de l'équipe, s'envoie un test et planifie l'envoi aux abonnés confirmés (E07).

## Capabilities Matrix
| ID | Capability | Owning Epics | OKRs Moved |
|---|---|---|---|
| CAP-1 | **Accès et compte** | E01, E11 | OKR-4, OKR-5 |
| CAP-2 | **Bouche-à-oreille** | E02 | OKR-1, OKR-2, OKR-3 |
| CAP-3 | **Confiance et vérification** | E03, E08 | OKR-4, OKR-6 |
| CAP-4 | **Cercles** | E04 | OKR-1, OKR-3 |
| CAP-5 | **Messagerie** | E05 | OKR-2 |
| CAP-6 | **Événements** | E06 | OKR-5 |
| CAP-7 | **Contenus éditoriaux** | E07 | OKR-5 |
| CAP-8 | **Parrainage** | E08 | OKR-5, OKR-6 |
| CAP-9 | **Entreprises et opportunités** | E09 | OKR-5 |
| CAP-10 | **Modération et pilotage** | E10 | OKR-7 |
| CAP-11 | **Bascule** | E12 | OKR-4 |

## Epic map
Chaque epic livre le web, l'application et sa partie du back-office. (hypothèse A-6) Les écrans ajoutés par la revue UX **n'ont pas de maquette** : le PRD de chaque epic concerné les spécifie (écrans, champs, règles, états, rôles, critères d'acceptation) à partir de [EXPERIENCE.md](../../ux-connectlene/EXPERIENCE.md).

### E01: Accès et inscription
CAP-1. Site public, inscription, connexion, accès réservé, invitation reçue, accueil des nouveaux membres, bascule FR/EN. Vérifiable : un visiteur s'inscrit depuis une page réservée et revient sur cette page. Moves OKR-4, OKR-5. Ne dépend d'aucun epic.
Saved for this epic:
- Plus de « Demander mon accès » ; « Rejoindre ConnectLène » et « Se connecter » sur W05b, W05c, M05 (D-01).
- Navigation membre web : Fil, Cercles, Annuaire, Événements, Messages ; app : Accueil, Cercles, Événements, Messages, Profil (D-02, D-03).
- W16 et M02 : état « lien expiré ou révoqué » qui laisse s'inscrire quand même.

### E02: Demandes et bouche-à-oreille
CAP-2. Publier une demande (réseau, cercles), répondre, mentionner (3 au plus), écrire, marquer résolue, merci privé, fil. Vérifiable : UJ-1 de bout en bout sur web et app. Moves OKR-1, OKR-2, OKR-3. A besoin de E01 ; de E05 pour « écrire ».
Saved for this epic:
- A04 = fenêtre unique identique à l'écran 28, sans assistant ni catégories (D-24) — sans maquette, à spécifier.
- A03 « Détail de la demande » : action principale selon qui regarde et l'état (D-25) — sans maquette, à spécifier.
- A01 : bloc « Demandes sans réponse dans vos cercles » à la place de « À rencontrer » (D-23) — sans maquette, à spécifier.

### E03: Profils et vérification
CAP-3. Profils, annuaire et recherche, import du parcours, recommandations privées, badge vérifié. Vérifiable : un membre obtient le badge après 2 recommandations et le contrôle de l'équipe (B02, B03). Moves OKR-4, OKR-6. A besoin de E01.
Saved for this epic:
- Badge d'office pour les membres fondateurs via invitation d'équipe (D-20).

### E04: Cercles
CAP-4. Cercles, adhésion libre, animateurs, publication épinglée, « Cap sur… », gestion des cercles (B20, B21). Vérifiable : l'équipe nomme une animatrice qui épingle une publication. Moves OKR-1, OKR-3. A besoin de E01, E02.
Saved for this epic:
- Animateurs : vérifiés, 3 au plus, nommés par l'équipe, sans droit de modération (D-10) ; adhésion illimitée (D-22).
- B20, B21 : signal « Cercle silencieux », archivage avec garde-fou — sans maquette, à spécifier.

### E05: Messagerie
CAP-5. Conversations privées web et app, pièces jointes, réactions, recherche, archivage, signalement et blocage, confidentialité. Vérifiable : deux membres échangent depuis une demande, avec le bandeau de la demande. Moves OKR-2. A besoin de E01.
Saved for this epic:
- A05 web : fonctions des écrans 39a à 41b ; bandeau « Demande de… » avec « Ma demande est résolue » ; bouton WhatsApp seulement si l'autre membre partage son numéro (D-26) — sans maquette, à spécifier.
- Vocal et transcription, GIF, fichiers de 25 Mo : candidats à la v1.1 (OQ-6).

### E06: Événements
CAP-6. Page publique, détail, inscription avec ou sans compte, séances, liste d'attente, rappels, « Mes inscriptions », rencontres de cercle validées, back-office B13 à B15. Vérifiable : UJ-2 de bout en bout. Moves OKR-5. A besoin de E01 ; de E04 pour les rencontres de cercle.
Saved for this epic:
- Écrans mobiles M06 à M10 et back-office B13 à B15 — sans maquette, à spécifier (D-08, D-11 à D-14, D-27).
- Données des visiteurs anonymisées 6 mois après l'événement ; deux consentements séparés (D-13, juriste).

### E07: Blog et lettre d'information
CAP-7. Blog public FR/EN, article à la une, abonnement avec double opt-in, désabonnement, rédaction et envoi de la lettre (B16 à B19). Vérifiable : UJ-6 de bout en bout. Moves OKR-5. A besoin de E01 ; de E06 pour le bloc événements de la lettre.
Saved for this epic:
- M11 à M13, W23, W24, B16 à B19 — sans maquette, à spécifier (D-09, D-15 à D-18, D-28).

### E08: Parrainage
CAP-8. Inviter un proche, partage, « Mes invitations », limites, invitations d'équipe, suivi (B22). Vérifiable : UJ-4 de bout en bout. Moves OKR-5, OKR-6. A besoin de E01.
Saved for this epic:
- « Filleul actif » = pas encore vérifié (D-19) ; « Parrain à surveiller » dès 2 filleuls sanctionnés (D-21).
- B22 — sans maquette, à spécifier.

### E09: Entreprises et opportunités
CAP-9. Pages entreprise privées, demandes de gestion, offres vérifiées, « Je suis intéressé » (B08, B09). Vérifiable : une entreprise validée publie une offre qu'un membre reçoit. Moves OKR-5. A besoin de E01, E03.

### E10: Modération et pilotage
CAP-10. Signalements et décisions, masquage automatique, membres, tableau de bord, journal, équipe et rôles, double vérification, menu groupé, états communs (B01, B04 à B07, B10 à B12, B23, B24). Vérifiable : UJ-5 dans le délai de 48 h. Moves OKR-7. A besoin de E01.
Saved for this epic:
- Menu latéral groupé (D-04) ; B01 « Bouche-à-oreille » ; « Besoin » devient « Demande » (D-06).
- B12, B23, B24 — sans maquette, à spécifier.

### E11: Compte et réglages
CAP-1. Réglages, langue, apparence, notifications, confidentialité, suppression de compte en 30 jours, export PDF et JSON. Vérifiable : un membre exporte ses données puis supprime son compte. Moves OKR-5. A besoin de E01.

### E12: Bascule
CAP-11. Arrivée des membres WhatsApp, reprise éventuelle des données du site actuel, redirections, mise en service. Vérifiable : OKR-4 lu à J+30. Moves OKR-4. A besoin de E01, E08, E10.

**Premier epic : E01**, car tous les autres en dépendent. **E02 suit tout de suite** : c'est l'epic le plus risqué (le bouche-à-oreille), à tester au plus tôt avec de vrais membres. (hypothèse A-7)

## Deferred decisions and risks
| ID | Décision ou question | Qui tranche | Quand |
|---|---|---|---|
| OQ-1 **Chiffres du site** | Vrais chiffres ou aucun chiffre sur l'accueil | La cliente | Avant E01 |
| OQ-3 **Membres fondateurs** | Qui reçoit une invitation d'équipe avec badge d'office ; le groupe WhatsApp continue-t-il ? | La cliente | Avant E12 |
| OQ-4 **Reprise du site actuel** | Transférer ou non comptes, événements, articles ; accès à l'hébergement actuel | La cliente, puis l'architecte | Avant l'architecture |
| OQ-6 **Messagerie complète** | Vocal, GIF, gros fichiers en v1 ou v1.1 | Vous, selon OQ-11 | Avant E05 |
| OQ-7 **Questions client** | 35 questions Figma : seuils de vérification, limites d'invitation, modération, rôles, textes légaux | La cliente | Avant chaque epic concerné |
| OQ-8 **Données des non-membres** | Cadre de consentement (RGPD, loi sénégalaise), canal WhatsApp technique, délai d'anonymisation de 6 mois (D-13) | Juriste et architecte | Avant E06 |
| OQ-10 **Date de bascule** | Date qui sert de point de départ aux OKR | Vous et la cliente | Avant E12 |
| OQ-11 **Équipe et budget** | Qui développe, combien de personnes, budget | Vous | Avant de figer le périmètre |
| OQ-12 **Noyau v1 ou tout v1** | Garder les 12 epics ou livrer un noyau et reporter E07, E09, la messagerie avancée, « Cap sur… » | Vous | Avant l'architecture |
| OQ-13 **Maquettes manquantes** | Accès en écriture au fichier Figma, ou spécifications seules dans les PRD d'epic | Vous | Avant E02 |
| OQ-14 **Web et app ensemble** | Chaque epic livre-t-il le web et l'app ensemble, ou le web d'abord ? | Vous | Avant l'architecture |
| OQ-15 **Décisions UX à confirmer** | Rôles (D-07), filleul actif (D-19), badge d'office (D-20), seuil de masquage (INV-11) | La cliente | Avant E03, E08, E10 |

**Risques.**
- **Demandes sans réponse** (OKR-1) : bloc « Demandes sans réponse dans vos cercles », partage WhatsApp, animateurs de cercle, suivi hebdomadaire dans B01.
- **Ambition trop large pour l'équipe** : proposition de noyau (OQ-12).
- **Écrans sans maquette** : spécification détaillée dans chaque PRD d'epic à partir d'EXPERIENCE.md (OQ-13).
- **Messages WhatsApp** : coût et validation des modèles de message par WhatsApp ; prévoir l'e-mail en secours (OQ-8).
- **Amorçage de la vérification** : sans badges d'office, personne ne peut être vérifié (OQ-3, D-20).

## Assumptions

Hypothèses acceptées en bloc par le porteur du projet le 30 décembre 2026 (« je vous fais confiance ») ; chacune se tranche au fil des epics.

- **A-1** (OKRs) : les bandes Passable et Excellent sont des propositions de John ; seules les cibles « Good » viennent du brief.
- **A-2** (Scope and non-goals) : le domaine connectlene.com est conservé ; les anciennes adresses d'articles et d'événements redirigent vers les nouvelles.
- **A-3** (Invariants) : invariants proposés par John à partir du brief, du dossier et des décisions UX ; à confirmer.
- **A-4** (Invariants) : seuil de 3, question client n° 11.
- **A-5** (Shared nouns and seams) : aucun fournisseur n'est choisi ; l'architecte tranche.
- **A-6** (Epic map) : livraison web et app ensemble ; à confirmer, OQ-14.
- **A-7** (Epic map) : ordre proposé par John.
- **A-8** (Shared nouns and seams) : l'application est publiée sous le compte développeur de la cliente sur les stores Apple et Google.
