---
title: "ConnectLène — Product Brief"
template: brief
version: 1.5.0
status: final
created: "2026-12-09"
updated: "2026-12-30"
sources:
  - ../../connectlene-bmad/connectlene-handoff-bmad.md
  - ../ux-connectlene/decisions-ux.md
  - ../ux-connectlene/EXPERIENCE.md
  - ../../connectlene-bmad/fr.json
  - ../../connectlene-bmad/en.json
  - /Users/ilocalhost/Downloads/ConnectLéne_Presentation.pdf
---

# ConnectLène — Product Brief

## Executive summary

ConnectLène est un réseau professionnel communautaire pour les talents africains du monde entier, sur le web et en application mobile, en français et en anglais. Il part d'un constat simple : ces talents sont dispersés, peu visibles à l'international, et trouver la bonne personne dépend du réseau que l'on a déjà. Une communauté WhatsApp de 48 membres sénégalais, installés au Sénégal, en France, en Irlande et ailleurs, montre que le besoin existe ; WhatsApp ne permet pourtant ni de retrouver une compétence, ni de bâtir la confiance.

Le cœur du produit est le **bouche-à-oreille organisé** : un membre publie une demande, la communauté mentionne la personne qui peut aider, l'auteur lui écrit, la demande est résolue. L'accès est ouvert ; la confiance vient du badge « Membre vérifié », du parrainage et de la modération. C'est ce geste, et non le nombre de profils, qui distingue ConnectLène des nombreux « LinkedIn africains » tentés depuis 2008 et des plateformes de cooptation limitées à l'emploi.

La v1 est une refonte totale qui remplace le site actuel : site public, espace membre, application mobile et back-office, tels que dessinés dans Figma. Elle réussit si les 48 membres basculent et si les demandes trouvent réellement preneur : 70 % mentionnées en 48 h, 40 % résolues, au moins 15 membres qui aident chaque mois.

## Problem

Les talents africains, sur le continent comme dans la diaspora, sont dispersés et peu visibles les uns pour les autres. Aucun espace ne leur permet de se trouver, de se recommander et de s'entraider, quel que soit le pays où ils vivent. Trois conséquences :

- **Peu de visibilité** : ces talents sont peu mis en avant à l'international.
- **Un accès inégal** : trouver la bonne personne dépend du réseau que l'on a déjà.
- **Peu de passerelles** : les talents basés en Afrique accèdent difficilement aux projets internationaux.

À ce stade, la priorité est une **communauté solide** plutôt qu'une croissance à tout prix : des échanges de qualité et une confiance qui se construit, sans fermer l'accès. Le réseau doit grandir petit à petit.

**Premier signal** : une communauté WhatsApp ConnectLène de 48 membres existe déjà. Le besoin de se connecter et de s'entraider est réel, mais WhatsApp ne permet ni de maîtriser qui entre, ni de retrouver une compétence, ni de mettre les profils en valeur.

[ASSUMPTION: les limites de WhatsApp sont déduites ; l'activité réelle du groupe reste à mesurer.]

## Solution

ConnectLène est un réseau professionnel communautaire, disponible sur le web (site public et espace membre) et en application mobile, en français et en anglais. Un back-office permet à l'équipe de vérifier les membres et de modérer.

**Entrer : ouvert d'abord, la confiance ensuite.** Chacun peut s'inscrire et accéder tout de suite à l'espace membre. La solidité de la communauté ne vient pas d'une porte fermée mais de trois mécanismes :

- le badge « Membre vérifié », accordé après des recommandations de membres vérifiés et un contrôle de l'équipe. Au lancement, aucun membre n'est vérifié : l'équipe amorce le circuit en accordant le badge d'office à des membres fondateurs, via des invitations d'équipe (décision D-20, liée à OQ-3) ;
- le parrainage : un membre invite un proche avec un lien personnel et devient son garant ;
- la modération après publication, avec signalements et masquage automatique.

**Le geste central : le bouche-à-oreille.**

```mermaid
flowchart LR
  A[Un membre publie une demande<br/>tout le réseau ou un cercle] --> B[La communauté mentionne<br/>@la personne qui peut aider]
  B --> C[L'auteur lui écrit<br/>en privé]
  C --> D[Demande résolue<br/>et merci privé]
```

**Autour de ce geste** : des cercles par métier, sans frontières géographiques ; un annuaire et des profils ; des événements ; un blog ; des pages entreprise qui publient des opportunités réservées aux membres ; une messagerie complète ; « Cap sur… » pour annoncer une installation dans une ville.

**Visiteur ou membre.** L'accueil, À propos, Événements (inscription possible sans compte) et Blog sont publics. Le fil, l'annuaire, les profils, les cercles, les entreprises et les opportunités sont réservés aux membres. Un visiteur qui ouvre une page réservée se voit proposer « Rejoindre ConnectLène » ou « Se connecter », sans demande d'accès (D-01).

**Navigation membre.** Sur le web : Fil, Cercles, Annuaire, Événements, Messages. Dans l'application : Accueil, Cercles, Événements, Messages, Profil (D-02, D-03).

## What makes it different

Avec 48 membres, l'avantage de ConnectLène ne peut pas être la taille du réseau. Il repose sur trois angles qui se renforcent :

1. **Le bouche-à-oreille organisé.** Une demande ne se perd pas dans le flux : la communauté mentionne la bonne personne, l'auteur lui écrit, la demande est marquée résolue. Sur WhatsApp, les messages se perdent et une compétence est introuvable. LinkedIn met en avant l'annonce et l'autopromotion, pas l'entraide.
2. **Une communauté de confiance.** Badge vérifié, parrainage avec garant et modération : on sait à qui l'on parle, sans fermer la porte.
3. **Une identité africaine assumée.** Un espace pensé pour les talents africains du monde entier, avec des cercles par métier, sans frontières, et des passerelles vers les projets internationaux.

**Alternatives réalistes.** Le groupe WhatsApp actuel et LinkedIn d'abord. Ensuite, plusieurs plateformes pour les talents africains et la diaspora existent ou ont existé :

| Type | Exemples | Ce qu'elles font | Écart avec ConnectLène |
|---|---|---|---|
| « LinkedIn africain » généraliste | [ADN-Pro](https://www.afrik.com/adn-pro-met-en-reseau-les-professionnels-de-la-diaspora-africaine) (2008), [Afrinection](https://african.business/2016/11/finance-services/new-online-ecosystem-afrinection-connects-african-entrepreneurs-job-seekers-professionals-with-employers-investors-partners) (2016), GoAfrica | Profils, contacts, offres | Même promesse que ConnectLène sur le papier ; aucune ne semble s'être imposée |
| Recrutement par cooptation | [Talent2Africa](https://www.african-markets.com/fr/actualite/afrique/lancement-officiel-de-talent2africa-la-premie-re-plateforme-de-recrutement-par-cooptation-en-afrique), [Pariti](https://talentpariti.substack.com/p/welcome-to-the-pariti-community), [AskNetwork247](https://www.bellanaija.com/2025/11/tobi-akinpelu-asknetwork247/) | La recommandation, mais seulement pour un emploi | ConnectLène applique la recommandation à toute demande, pas seulement à l'emploi |
| Mise en relation diaspora et investissement | [Bantaba](https://www.wearetech.africa/fr/fils/tech-stars/avec-bantaba-lamin-darboe-mobilise-la-diaspora-pour-les-start-up-africaines), Omek | Startups, investisseurs, talents | Proche du pilier « Projets et investissement », hors v1 |
| Communautés privées | [Kujenga Network](https://dream-vc.notion.site/Kujenga-Network-Beta-b6a9b061717b4156952f5df95af2e955), [Zuri Society](https://zurisociety-website.pages.dev/sitemap.xml) | Sur invitation ou candidature, niche (fondateurs, région du Golfe) | ConnectLène reste ouvert à l'entrée |

**Leçon.** Le positionnement « LinkedIn pour les Africains » a été tenté plusieurs fois depuis 2008 sans gagnant clair. L'angle 1, le bouche-à-oreille organisé, est donc ce qui distingue vraiment ConnectLène : c'est lui qui doit porter le message.

[ASSUMPTION: l'activité actuelle et la taille de ces plateformes n'ont pas été vérifiées ; la recherche repose sur des articles de presse, parfois anciens.]

## Who it serves

**Le noyau de départ : la communauté sénégalaise dispersée dans le monde.** Les 48 membres actuels sont tous sénégalais et vivent au Sénégal, en France, en Irlande et ailleurs. La v1 s'adresse donc d'abord à eux. L'ambition de s'ouvrir à tous les talents africains vient ensuite.

**Les membres, tous domaines confondus.** ConnectLène ne vise pas un métier ni un profil prioritaire. Un même membre joue tour à tour deux rôles :

- **Celui qui demande.** Par exemple, une ingénieure à Paris qui cherche un contact fiable à Dakar pour un projet, ou un développeur à Dakar qui veut être repéré pour une mission à l'international. Pour lui, un bon résultat, c'est une demande résolue grâce à quelqu'un qu'il n'aurait pas trouvé seul.
- **Celui qui aide.** Par exemple, un cadre expérimenté en Irlande qui connaît la bonne personne et la mentionne. Pour lui, un bon résultat, c'est d'être reconnu : des mercis, un badge vérifié, un rôle de parrain.

**Profils secondaires :** les gestionnaires de pages entreprise qui publient des opportunités ; les visiteurs non membres qui s'inscrivent aux événements ; l'équipe de modération qui utilise le back-office.

**Ce que cela implique pour la v1 :**

- Le français en langue principale est le bon choix ; l'anglais sert les membres installés dans des pays anglophones, comme l'Irlande.
- WhatsApp reste le canal naturel de ces membres : partage des liens de parrainage, rappels d'événements.
- Les exemples, les cercles et les contenus de lancement doivent parler à ce noyau sans fermer la porte aux autres pays.

[ASSUMPTION: la motivation de ceux qui aident n'est pas encore connue ; le bouche-à-oreille démarre de zéro. C'est le principal risque du produit, à mesurer dès le lancement.]

## Success criteria

Le risque principal est que les demandes restent sans réponse. Les critères mesurent donc d'abord le bouche-à-oreille, puis la croissance. Tous se comptent à partir de la bascule vers le nouveau site.

| # | Ce qu'on mesure | Cible |
|---|---|---|
| SC-1 | **Bascule depuis WhatsApp** | 40 des 48 membres inscrits dans le mois qui suit la bascule |
| SC-2 | **Les demandes trouvent preneur** | 70 % des demandes reçoivent au moins une mention en 48 h |
| SC-3 | **Les demandes aboutissent** | 40 % des demandes sont marquées « résolues » |
| SC-4 | **Des gens aident** | Au moins 15 membres différents mentionnent quelqu'un chaque mois |
| SC-5 | **Le réseau grandit par la confiance** | 150 membres à 6 mois, dont la moitié arrivés par parrainage |
| SC-6 | **La communauté reste saine** | Chaque signalement est traité en moins de 48 h |

## Scope

**Nature du projet : une refonte totale.** Un site ConnectLène, construit par un autre prestataire, est en service aujourd'hui. Le nouveau produit le remplace entièrement : une fois prêt, on bascule. La refonte part des maquettes Figma, qui sont la référence ; l'ancienne présentation du club ne l'est plus.

**La v1 livre les écrans du design :**

- **Site public** : accueil, À propos, événements (avec inscription sans compte et liste d'attente), blog, abonnement à la lettre d'information (confirmation et désabonnement), adhésion, invitation reçue, charte, pages légales, page 404, pages « accès réservé ».
- **Espace membre web** : fil et demandes, mentions, annuaire, profils, cercles, entreprises et opportunités, messagerie, notifications, réglages, « Inviter un proche ».
- **Application mobile** : les mêmes fonctions membre, avec l'inscription et l'accueil, « Cap sur… », le badge vérifié, un onglet Événements (dont « Mes inscriptions »), l'accès au blog depuis l'accueil, le mode sombre et les états d'erreur.
- **Back-office** : vérification des badges, modération, membres, entreprises et offres (écrans B01 à B11), complétés par le journal des décisions, la gestion des événements et de leurs inscriptions, du blog, de la lettre d'information, des cercles et de leurs animateurs, des invitations, et de l'équipe (écrans B12 à B24, spécifiés dans `EXPERIENCE.md`). Deux rôles : modérateur et administrateur.
- **Transverse** : français et anglais dès le départ, accessibilité WCAG AA, aucune donnée de membre visible par un visiteur.
- **Bascule** depuis le site actuel ; le transfert des données reste à décider (OQ-4).

**Hors v1 :**

- les missions rémunérées (freelance) et « Soumettre un besoin à ConnectLène » ;
- les piliers « Apprentissage et formation » (webinaires, masterclass, podcasts) et « Projets et investissement » (pitch, co-investissement) de l'ancienne présentation ;
- une vitrine publique des entreprises ;
- le typage des demandes (expert, associé, financement, clients), avec filtres et suggestions de personnes à mentionner : en v1, une publication simple (D-24) ;
- les événements payants (un prix peut être affiché à titre d'information), l'émargement par QR code, la proposition d'un nouveau cercle par un membre ;
- le mode sombre du site web, le wolof et les autres langues.

**Reste à finir côté design avant le développement :** les comportements sont spécifiés dans `EXPERIENCE.md` (revue UX du 30 décembre 2026) ; il reste à les dessiner dans Figma : le nouveau menu du back-office et les écrans B12 à B24 ; A01 (« Demandes sans réponse dans vos cercles » à la place de « À rencontrer »), A03, A04 et A05 ; les pages Événements et Blog en mobile (M06 à M13) ; la mise à jour du mode sombre et de la version anglaise.

[ASSUMPTION: la messagerie complète (vocal avec transcription, fichiers de 25 Mo, GIF, modification et suppression) reste en v1 parce que la cliente l'a demandée ; c'est le poste le plus coûteux et le premier candidat si le calendrier serre (OQ-6).]

## Vision

À terme, ConnectLène veut devenir le réseau de référence des talents africains du monde entier, et transformer la force de sa communauté en opportunités, collaborations et projets. Le chemin se dessine en trois étapes :

1. **Consolider le noyau sénégalais** et prouver que le bouche-à-oreille fonctionne (v1).
2. **S'ouvrir aux autres pays africains et à leurs diasporas**, avec de nouveaux cercles et le wolof puis d'autres langues.
3. **Faire travailler les talents d'Afrique sur des projets internationaux**, en réactivant les piliers laissés hors v1 : formation (webinaires, masterclass), projets et co-investissement, vitrine des entreprises et missions rémunérées.

Tout au long de ce chemin, les valeurs du club restent : connexion, partage, entraide, collaboration, ouverture.

## Open questions

- **OQ-1 — Chiffres affichés sur le site :** les chiffres des maquettes (« 3 200 membres, 24 pays ») sont fictifs, posés pour le design. Au lancement, le site affichera les vrais chiffres ou n'en affichera pas. Responsable : la cliente.
- **OQ-2 — Bouton « Demander mon accès » (tranchée) :** supprimé. Les écrans d'accès réservé proposent « Rejoindre ConnectLène » et « Se connecter » (D-01).
- **OQ-3 — Arrivée des membres WhatsApp :** les 48 membres sont-ils les premiers invités, et le groupe WhatsApp continue-t-il d'exister à côté de la plateforme ? Proposition UX : des invitations d'équipe nominatives, avec badge vérifié d'office pour les membres fondateurs retenus (D-20). À confirmer par la cliente.
- **OQ-4 — Reprise du site actuel :** la décision de transférer ou non les données du site actuel (comptes, événements, articles) sera prise plus tard. Si un transfert est retenu, il faudra savoir qui a accès au site et à l'hébergement actuels. À trancher avant l'architecture.
- **OQ-5 — Back-office à compléter avant le PRD (tranchée) :** le back-office est complété par les écrans B12 à B24 (journal, événements et inscriptions, blog, lettre d'information, cercles, invitations, équipe), spécifiés dans `EXPERIENCE.md` ; décisions D-04 à D-22. Les maquettes Figma restent à dessiner.
- **OQ-6 — Périmètre de la messagerie :** garder toutes les fonctions en v1 ou en reporter une partie (vocal et transcription, GIF, gros fichiers) ? À trancher dans le PRD selon le calendrier.
- **OQ-7 — Questions client ouvertes :** 35 questions du fichier Figma attendent la validation de la cliente (seuils de vérification, limites d'invitations, règles de modération, textes légaux…).
- **OQ-8 — Données des non-membres :** l'inscription aux événements sans compte collecte un téléphone WhatsApp et envoie des rappels WhatsApp. Il faut un cadre de consentement (RGPD et loi sénégalaise) et un choix de canal technique.
- **OQ-9 — Cercles web et mobile (tranchée) :** Cercles et Événements figurent dans le menu web et dans la barre de l'application (D-02, D-03).
- **OQ-10 — Date de bascule :** aucune date n'est fixée ; elle sert de point de départ aux critères de succès.
