# ConnectLène — Dossier de passation pour l'agent BMAD

> Version du 9 décembre 2026. Ce dossier rassemble tout le travail de conception (besoin, parcours, design, retours client) avec les liens vers les sources. Il sert d'entrée aux agents BMAD (Analyste, PM, UX, Architecte, Scrum Master, Dev).
> Langue du produit : français par défaut, anglais en seconde langue.

---

## 1. Liens de référence

| Ressource | Lien | Contenu |
|---|---|---|
| Fichier Figma (source de vérité du design) | https://www.figma.com/design/j5xCIaR3YXp45pK8fB8M4G/ConnectL%C3%A8ne-%E2%80%93-Design | Toutes les maquettes, le design system, les questions client, le guide développeur |
| Schémas des parcours (FigJam, mis à jour le 6 déc.) | https://www.figma.com/board/dRio6CVAL1unQHOyT38ISO | 5 schémas : accès, publier dans le fil, événements, messagerie, parrainage et cercles |
| Glossaire FR / EN (tableur) | https://claude.ai/artifact/YTCBdGXmYoEtiTjiMF69PJ | 227 libellés avec clé technique, domaine et note, plus les règles de rédaction |
| Fichiers de traduction | `fr.json`, `en.json` (fournis avec ce dossier) | 227 clés, mêmes clés dans les deux langues, format ICU |
| Site actuel | https://connectlene.com/ | Référence pour la navigation, le contenu réel (événements, articles) |

### Pages du fichier Figma

Lien d'une page ou d'un écran : ajouter `?node-id=<id avec un tiret>` à l'URL du fichier. Exemple : `…/ConnectL%C3%A8ne-%E2%80%93-Design?node-id=129-1358`.

| Page | node-id | Rôle |
|---|---|---|
| Sommaire | (première page) | Couverture et plan du fichier |
| Directions visuelles | 0-1 | Directions proposées ; retenue : « Teranga » sur fond blanc |
| Composants | 7-2 | Tous les composants et variantes |
| Design system | 11-2 | Couleurs, typographie, espacements |
| Écrans mobile | 33-2 | Application mobile membre (parcours 1 à 10, mode sombre, test anglais) |
| Site public | 129-1358 | Site web public, espace membre web, site mobile, événements et blog |
| Back-office | 199-2 | Écrans d'administration B01 à B11 (inchangés) |
| Questions client | 223-2 | 40 questions (35 à valider), tableau « Réponses aux commentaires » |
| Guide développeur | 89-3342 | Règles de lecture des maquettes (défilement, éléments fixes, i18n, accès) |

---

## 2. Le produit en bref

- **ConnectLène** : « le réseau sélectif des talents africains du monde entier ». Réseau professionnel privé où l'on trouve la bonne personne par recommandation, pas par annonce.
- **Positionnement** : « le talent africain du monde entier ». Ne jamais opposer Afrique et diaspora. Pas de groupes par ville (risque de silos).
- **Valeur centrale** : le bouche-à-oreille. Un membre publie une demande dans le fil, la communauté mentionne (@nom) la personne qui peut aider, puis l'auteur lui écrit.
- **Ce n'est pas LinkedIn** : pas de demandes de connexion individuelles, pas de « membres à rencontrer », pas de recommandations publiques.
- **Inscription** : accès immédiat, badge « Membre vérifié » après contrôle de l'équipe (proposition : 2 recommandations de membres vérifiés).
- **Cercles** : groupes par domaine d'activité (Finance, Tech, Entrepreneuriat, Santé, Droit, RH), sans frontières géographiques.
- **Parrainage** : un membre invite un non-membre avec un lien personnel ; il devient son garant.
- **Entreprises** : pages entreprise qui publient des opportunités réservées aux membres.
- **Hors périmètre v1** : missions rémunérées (freelance), « Soumettre un besoin à ConnectLène » (envisagé plus tard), mode sombre du site web (v2), autres langues que FR/EN (wolof plus tard).

---

## 3. Décisions client du 6 décembre 2026 (retours en commentaires Figma)

Toutes appliquées dans les maquettes. Détail : tableau « Réponses aux commentaires », page Questions client.

1. **Navigation publique** : Accueil, À propos, Annuaire, Événements, Blog, puis choix de langue FR | EN (bouton double), réglage d'apparence, « Se connecter », « Rejoindre ConnectLène ». La rubrique « Communauté / Publications » a été retirée du menu public : le fil n'est visible qu'aux membres (proposition, question n° 31).
2. **Pages publiques** : Accueil, À propos, Événements, Blog. **Réservées aux membres** : Annuaire, Publications (fil), profils, entreprises, opportunités.
3. **Visiteur sur l'Annuaire** : proposer « Demander mon accès », « S'inscrire » ou « Se connecter ».
4. **Accueil** : conservé. Témoignages gardés avec noms et photos floutés. Les sections qui montraient des membres et des entreprises sont remplacées par « Prochains événements » et « Derniers articles ».
5. **Événements** : visibles par tous ; « S'inscrire à l'événement » mène au formulaire d'inscription. Les événements des cercles sont publiés sur cette page.
6. **Blog** : public.
7. **« Soumettre un besoin » est remplacé par « Publier dans le fil »** : le membre publie dans un cercle, dans tout le réseau, ou les deux. Les écrans de détail, réponses et conversation suivent la publication.
8. **Parrainage et cercles séparés** : écrans « Trouver un parrain » (22 à 25) supprimés. Partage du lien de parrainage sur WhatsApp, LinkedIn, Facebook, autres réseaux, SMS, e-mail.
9. **Profil** : section publique « Recommandations » et commentaires publics retirés. Une recommandation reste privée entre les personnes concernées.
10. **Messagerie** : fonctions complètes (voir § 6.4).
11. **Onboarding** : écran « Membres à rencontrer » et sections associées supprimés.
12. **Back-office** : conservé tel quel. **Mobile** : les changements du site s'appliquent au site mobile et à l'application.
13. Validés sans changement : profil public (W02), page entreprise (W03), adhésion (W04), annuaire (W05), recherche et entreprises (P7), réglages (P8).

---

## 4. Architecture de l'information et accès

### Routes publiques
Accueil · À propos · Événements (liste, détail, inscription sans compte, confirmation) · Blog (liste, article) · Adhésion · Invitation reçue · Charte · Conditions et confidentialité · Page 404.

### Routes réservées aux membres
Publications (fil) · Annuaire · Profils · Pages entreprise · Cercles · Opportunités · Messagerie · Notifications · Réglages · Inviter un proche.

### Règles d'accès
- Visiteur sur une page réservée → page « Accès réservé aux membres » : **W05b** (Annuaire), **W05c** (lien d'une publication partagée), **M05** (mobile).
- Après connexion, retour sur la page demandée.
- Aucune donnée de membre envoyée au navigateur d'un visiteur : les aperçus floutés sont des images fixes, les noms des témoignages ne sont pas chargés.
- Menu membre (web) : Publications, Annuaire, Événements, Messages, Notifications, puis profil.
- Barre de navigation de l'application : Accueil, Cercles, Messages, Profil.

---

## 5. Parcours utilisateurs

Schémas : https://www.figma.com/board/dRio6CVAL1unQHOyT38ISO

1. **Accès au site** : visiteur → pages publiques ; page réservée → accès réservé → demander l'accès / se connecter / s'inscrire avec un lien.
2. **Publier dans le fil et échanger** : Accueil → « Publier dans le fil » → nouvelle publication (choix : tout le réseau, un ou plusieurs cercles, les deux) → demande publiée → détail → un membre mentionne quelqu'un → réponses → conversation → demande résolue → merci privé.
3. **S'inscrire à un événement** : liste → détail → formulaire (prérempli si membre connecté) → conditions → confirmation + rappel WhatsApp → ajouter à l'agenda.
4. **Messagerie** : liste → recherche / conversation → actions sur un message ou une conversation → pièces jointes → signalement → réglages de confidentialité.
5. **Parrainage** : inviter un proche → message proposé → partage (WhatsApp, LinkedIn, Facebook, SMS, e-mail, autres) → invitation reçue → inscription avec le parrain comme garant → suivi « Mes invitations ».
6. **Cercles** : liste → cercle → publier dans le cercle / rencontre du cercle (publiée aussi sur la page Événements).
7. Autres parcours (app) : inscription et accueil, « Cap sur… » (annoncer une installation dans une ville), profil et badge vérifié, recherche et entreprises, réglages, états d'erreur et sécurité, suppression de compte.

---

## 6. Inventaire des écrans (node-id Figma)

Format : `Écran — node-id`. Remplacer `:` par `-` dans les liens.

### 6.1 Site public web (page Site public, 1440 px de large)

Section « Site public · Pages » (131:3) :
- W01 Accueil — 131:2 · W01b Accueil, première visite (cookies) — 220:8764 · W01 mode sombre — 225:9252
- W02 Profil d'un membre (réservé) — 136:1272
- W03 Page entreprise (réservée) — 136:1862
- W04 Adhésion — 138:1390
- W05 Annuaire des membres (réservé) — 138:1897
- W05b Annuaire, visiteur non connecté — 321:5552
- W05c Publication ouverte par un visiteur (lien partagé) — 323:6074
- W06 Comment ça marche — 159:5024
- W07 Cercles (réservé) — 159:5244
- W08 Entreprises (réservé) — 159:5528
- W09 Opportunités (réservé) — 159:5806
- W10 — 160:5951 · W15 — 191:6844 (écrans complémentaires de la section)
- W11 À propos — 169:6068
- W12 Charte de la communauté — 170:6223
- W13 Confidentialité et conditions — 170:6511 · W13b Conditions d'utilisation — 220:8530
- W14 Page introuvable (404) — 170:6793
- W16 Invitation reçue — 211:7347

Section « Site public · Événements et Blog » (327:13200) :
- W17 Événements — 327:13201
- W18 Détail d'un événement — 327:13259
- W19 Inscription à un événement — 327:13317
- W20 Inscription confirmée — 327:13375
- W21 Blog — 327:13433
- W22 Article du blog — 327:13491

### 6.2 Espace membre web (section « Site connecté · Membres », 141:2910)
- A01 Fil d'accueil — 141:2911 (+ mode sombre 225:9377)
- A02 Publication et commentaires — 143:2365
- A03 Détail d'un besoin — 143:2665 ⚠ à convertir en « Détail de la demande »
- A04 Soumettre un besoin — 144:2953 ⚠ à remplacer par « Nouvelle publication » (comme l'écran mobile 28)
- A05 Messagerie — 144:3129 ⚠ à enrichir avec les fonctions des écrans mobiles 39a à 41b
- A06 Notifications — 155:3713
- A07 Mon profil — 155:3953
- A08 Cercle Finance — 157:4610
- A09 Réglages — 157:4960 (+ mode sombre 225:9458)
- A10 Signaler une publication — 191:7001
- A11 Réglages, supprimer mon compte — 191:7174
- A12 Rencontre du cercle — 213:13662
- A13 Recherche de membres — 213:14043
- A14 Opportunité — 213:14325
- A15 Cap sur… — 213:14588
- A16 Inviter un proche — 211:7451

### 6.3 Site mobile (section « Site public · Mobile », 218:8118, 390 px)
- M01 Accueil — 218:8131 (+ mode sombre 236:17655)
- M02 Invitation reçue — 218:8450
- M03 Profil d'un membre (réservé) — 219:8432
- M04 Menu ouvert — 219:8548
- M05 Annuaire, visiteur non connecté — 343:14691

### 6.4 Application mobile (page Écrans mobile, 390 × 844)

| Section | node-id | Écrans |
|---|---|---|
| Parcours 1 · Inscription et accueil | 33:3 | 01 Lancement 33:4 · 02 Bienvenue 33:92 · 03 Créer un compte 33:202 · 04–07 Étapes 33:243, 33:289, 35:294, 35:364 · 09 Accueil 35:857 |
| Parcours 2 · Publier dans le fil et échanger | 44:1138 | 28 Nouvelle publication 68:2370 · 30 Demande publiée 68:2525 · 14 Détail de la demande 44:1426 · 15 Mentionner 46:1377 · 16 Réponses 46:1455 · 17 Conversation 46:1543 · 18 Demande résolue 46:1606 |
| Parcours 3 · Cercles et « Cap sur… » | 59:1595 | 19 Cercles 59:1596 · 20 Cercle Finance 59:1722 · 21 Rencontre du cercle 59:1905 · 26 Cap sur… 61:2228 · 27 Bienvenue à Dakar 61:2285 |
| Parcours 4 · Commentaires et signalement | 68:2262 | 29 Publication et commentaires 68:2450 |
| Parcours 5 · Profil | 78:2476 | 31 à 38 : mon profil, modifier, profil d'un membre, recommander (privé), badge vérifié, demande envoyée, importer et vérifier le parcours |
| Parcours 6 · Messages et notifications | 105:3419 | 39 Messages 105:3420 · 39a Recherche 337:83 · 39b Actions sur une conversation 337:237 · 39c Conversation, toutes les fonctions 338:83 · 39d Actions sur un message 339:114 · 39e Joindre 339:225 · 39f Signaler la conversation 339:333 · 40 Notifications 105:3608 · 41 Réglages des notifications 105:3750 · 41b Confidentialité des messages 340:181 |
| Parcours 7 · Recherche et entreprises | 117:3750 | Recherche, page entreprise, opportunité |
| Parcours 8 · Réglages | 120:4516 | Réglages, langue, apparence, visibilité |
| Parcours 9 · États, sécurité et compte | 184:4549 | 51–66 : accueil nouveau membre, chargement, hors connexion, erreurs, mot de passe oublié, suppression de compte, export, message bref |
| Parcours 10 · Inviter et faire grandir le réseau | 210:6151 | 67 Inviter un proche 210:6152 · 68 Mes invitations 210:6253 |
| Mode sombre · Mobile | 236:7498 | Accueil, profil en mode sombre |
| Test · Version anglaise | 216:15114 | Accueil en français et en anglais (contrôle des longueurs) |

Fonctions de messagerie demandées par la cliente (écrans 39a à 41b) : envoyer, modifier, supprimer après envoi (24 h) ; partager liens, photos, vidéos, GIF, documents, fichiers (25 Mo) ; réactions émoji ; messages vocaux avec transcription ; recherche d'un membre, d'une conversation ou d'un mot ; marquer lu / non lu, archiver, sourdine, supprimer de sa boîte ; indicateurs d'envoi, de lecture et de saisie, réglables (réciproques) ; notifications de nouveaux messages ; signaler une conversation (avec option de bloquer).

### 6.5 Back-office (page Back-office, section 199:3, 1440 × 1024)
B01 à B11 : connexion équipe et double vérification, tableau de bord, vérifications de badge, signalements et décisions de modération, membres, entreprises et offres, journal des décisions. **Conservé tel quel** à la demande de la cliente.

---

## 7. Design system

- **Direction visuelle** : « Teranga » sur fond blanc pur, couleurs de la palette dans les cadres et cartes. Signature graphique : frise « manjak » (bandes colorées), libellés en petites capitales, titres en Fraunces.
- **Typographies** : Fraunces (titres, chiffres) et Manrope (texte, interface).
- **Styles de texte** : Titre/Display 40, T1 32, T2 24, T3 20 ; Texte/Grand 18, Corps 16, Corps fort 16, Libellé 16, Bouton 18 ; Texte/Petit 14 et Petit fort 14 (métadonnées uniquement) ; Chiffres/Grand 28, Corps 16 ; Web/Display 64, T1 44, T2 32, Grand 20.
- **Variables de couleur** (collection « Couleurs », modes Clair et Sombre) : fond/page, fond/surface, fond/sable, fond/nuit, fond/or, fond/or-doux, fond/avatar ; texte/principal, secondaire, sur-action, sur-nuit, sur-nuit-secondaire, sur-or, désactivé ; action/principale, principale-pressée, désactivée ; bordure/douce, forte, focus ; retour/succès, retour/erreur. Toujours utiliser les variables, jamais les valeurs en dur.
- **Composants principaux** (page Composants) : Bouton (Principal, Secondaire, Texte, Danger × états × Grand/Moyen), Bouton icône (libellé accessible obligatoire), Champ, Zone de texte, Case à cocher, Interrupteur, Puce de sélection, Onglet, Étiquette, Avatar, Badge vérifié, Pastille de statut, Carte publication, Carte besoin (ancienne carte de demande), Carte cercle, Carte membre, Carte entreprise, Carte opportunité, Carte événement (mobile) et Carte événement · web, Carte article, Bulle de message, Ligne de conversation, Ligne de notification, Ligne de réglage, Action de feuille (Neutre / Danger), Poignée de feuille, Dialogue de confirmation, Message bref, Bandeau hors connexion, État vide, Squelette de carte, Bandeau cookies, En-tête du site (web, mobile), En-tête connecté, Pied de page (web, mobile), Lien du site, Bascule de langue FR | EN, Barre de navigation flottante, Barre d'état, Frise manjak.
- **Icônes** : jeu maison 24 px (plus de 50 icônes, dont réseaux sociaux, messagerie, partage, lieu, e-mail, copier).

---

## 8. Règles d'accessibilité et de rédaction

- Une seule action principale par écran.
- Icône et mot ensemble ; icône seule autorisée pour les actions universelles (envoyer, vocal…), avec libellé accessible.
- Le sens n'est jamais porté par la couleur seule (mot + icône + couleur).
- Texte ≥ 16 px ; 14 px seulement pour les métadonnées.
- Zones tactiles ≥ 56 px (64 px pour l'action principale) ; 44 px pour les petites actions en ligne.
- Contraste WCAG AA dans les deux thèmes.
- Typographie française : apostrophe ’ ; espace fine insécable (U+202F) avant ? ! : ; et à l'intérieur des « » ; espace insécable (U+00A0) entre nombre et unité (14 h, 5 min, 80 %) ; jamais de césure en fin de ligne.
- Ton : vouvoiement, chaleureux, phrases courtes. Accords selon le profil (vérifié / vérifiée).

---

## 9. Lire les maquettes (règles pour les développeurs)

- Mobile : 390 px de large, zone visible 844 px. Web et back-office : 1440 px (back-office 1440 × 1024).
- Un écran plus haut que 844 px défile : le calque « Contenu défilant » est la zone qui défile.
- Les calques nommés « · fixe en haut », « · fixe en bas » ou « · fixe » restent en place au défilement (en-têtes, barres d'action, feuilles du bas, voiles).
- Annotations en mode Dev : Défilement, Élément fixe, Accessibilité, Thème. Elles précisent comportements, rôles ARIA et règles métier écran par écran.
- Le prototype Figma relie les principaux parcours (accueil, publication, événements, blog, messagerie, cercles).
- Détail complet : page « Guide développeur » (règles 1 à 11).

---

## 10. Traductions (i18n)

- Aucun texte en dur : chaque libellé passe par une clé (`post.create`, `event.register`, `access.request`…).
- `fr.json` et `en.json` : 227 clés, variables entre accolades (`{name}`, `{city}`, `{percent}`, `{minutes}`), pluriels et accords au format ICU (`post.counts`, `profile.verified`).
- Source de vérité : le tableur « Glossaire FR / EN ». Toute nouvelle clé y est ajoutée d'abord.
- Changements du 6 décembre : `need.*` devient `post.*` (« besoin » devient « demande »), `mentor.*` devient `invite.sponsor`.

---

## 11. Contenu réel repris du site actuel

- **Événements** : « Banlieue Smart Days 2026 – Formation gratuite en commerce digital », Jour 1 (samedi 12 décembre 2026, 14 h) et Jour 2 (dimanche 13 décembre 2026, 11 h), Thiaroye Gare, département de Pikine, Sénégal. Gratuit, pour les jeunes femmes de 18 à 35 ans en activité, avec FORCE-N (WhatsApp Business, relation client, vente sur smartphone, mobile money, arnaques).
- **Articles** (catégorie « Articles généraux ») : « 5 façons de tirer le maximum de ConnectLène dès aujourd'hui » (26 octobre 2026) ; « Qu'avez-vous à gagner en rejoignant ConnectLène ? » (15 octobre 2026) ; « ConnectLène vient de se lancer : un réseau professionnel pour les talents africains du monde entier » (2 octobre 2026).
- **Contact** : contact@connectlene.com. Réseaux : LinkedIn, Facebook, Instagram, TikTok.
- Les textes complets des articles et le programme détaillé des événements sont des exemples dans la maquette (questions n° 39 et 40).

---

## 12. Questions client encore ouvertes (35)

La proposition est déjà appliquée dans les maquettes ; elle reste à confirmer par la cliente.

| N° | Thème | Question | Proposition appliquée |
|---|---|---|---|
| 1 | Inscription | Combien de recommandations pour le badge « Membre vérifié » ? | 2 recommandations de membres vérifiés, puis contrôle de l'équipe |
| 2 | Inscription | Source principale d'import du parcours ? | LinkedIn, CV en alternative |
| 3 | Données | Garder une copie du CV importé ? | Non, supprimé après l'import |
| 4 | Invitations | Limite d'invitations par membre ? | 5 par mois ; un lien expire après 30 jours |
| 5 | Communauté | Nombre maximum de mentions par commentaire ? | 3 |
| 6 | Communauté | Limite de parrainages actifs par parrain ? | 3 filleuls actifs à la fois |
| 7 | Communauté | Visibilité du statut « Cap sur… » ? | Si le membre l'active, visible par les membres de la ville visée |
| 8 | Communauté | Cercle transversal « tous métiers » ? | Non en v1 : une publication peut viser tout le réseau |
| 9 | Messages | Archivage des conversations ? | Manuel, pas de suppression automatique |
| 10 | Modération | Modérer avant ou après publication ? | Après, avec signalements et masquage automatique |
| 11 | Modération | Masquer automatiquement un contenu signalé ? | Oui, à partir de 3 signalements, en attendant la décision |
| 12 | Modération | Délai de réponse aux signalements ? | 48 h maximum |
| 13 | Modération | Durée de conservation des contenus retirés ? | 1 an |
| 14 | Modération | Qui valide une exclusion définitive ? | Un administrateur en plus du modérateur |
| 15 | Équipe | Rôles du back-office ? | Modérateur et administrateur |
| 16 | Entreprises | Qui peut publier des opportunités ? | Les gestionnaires d'une page entreprise validée |
| 17 | Entreprises | Vérifier les offres avant mise en ligne ? | Oui : stages rémunérés, aucun frais pour le candidat, lieu précisé |
| 18 | Entreprises | « Je suis intéressé » : envoi direct ou lien externe ? | Envoi direct du profil |
| 19 | Compte | Délai avant suppression définitive d'un compte ? | 30 jours ; une reconnexion annule |
| 20 | Compte | Format de l'export des données ? | PDF lisible et JSON |
| 21 | Juridique | Validation des textes légaux ? | À faire relire par un juriste (RGPD et loi sénégalaise) |
| 22 | Contenu | Chiffres affichés sur le site ? | 3 200 membres, 24 pays, 6 cercles : à confirmer |
| 23 | Contenu | Dates du parcours « À propos » ? | 2024, 2025, 2026 : à confirmer |
| 24 | Contenu | Cercles au lancement ? | Finance, Tech, Entrepreneuriat, Santé, Droit, Ressources humaines |
| 25 | Marque | Logo définitif ? | La cliente remplace le composant Logo dans Figma |
| 26 | Langues | Autres langues que FR et EN ? | FR et EN au lancement ; wolof plus tard |
| 27 | Thème | Mode sombre sur le site web ? | Mobile d'abord ; web en v2 |
| 31 | Navigation | Lien « Communauté / Publications » dans le menu public ? | Retiré : il ne mène qu'à une page fermée ; le fil reste dans l'espace membre |
| 33 | Accès | Différence entre « Demander mon accès » et « S'inscrire » ? | Demande d'adhésion d'un côté, création de compte avec un lien de parrainage de l'autre |
| 35 | Entreprises | La page entreprise doit-elle rester privée ? | Oui ; plus tard, une vitrine publique sans offres ni salariés |
| 36 | Navigation membre | Où trouver les cercles sans onglet dédié ? | Filtre du fil et page profil |
| 37 | Blog | Lettre d'information mensuelle ? | Oui, un e-mail par mois, inscription depuis la page Blog |
| 38 | Événements | Informations demandées à l'inscription ? | Prénom, nom, téléphone WhatsApp obligatoires ; e-mail, ville, activité facultatifs ; conditions propres à chaque événement |
| 39 | Événements | Horaires détaillés des Banlieue Smart Days ? | Programme indicatif en attendant celui de FORCE-N |
| 40 | Contenu | Textes complets des articles ? | Textes d'exemple ; le contenu réel du site sera repris |

Décidées : n° 28 (bouton double FR | EN dans l'en-tête), 29 (missions rémunérées reportées), 30 (mention @nom sous la publication, sans présentation à trois), 32 (ce qui reste visible aux visiteurs), 34 (accueil sans données de membres).

---

## 13. Points restant à faire côté design

- Espace membre web : convertir A03 et A04 au nouveau parcours « Publier dans le fil » (comme les écrans mobiles 28, 30, 14), et ajouter à A05 les fonctions de messagerie des écrans mobiles 39a à 41b.
- Versions mobiles des pages Événements et Blog (le site mobile n'a que l'accueil, le menu et l'accès réservé).
- Mettre à jour les écrans en mode sombre et la section « Test · Version anglaise » avec les nouveaux contenus.
- Faire valider par la cliente les 35 questions ouvertes.

---

## 14. Utilisation suggérée dans BMAD

- **Analyste / PM** : sections 2, 3, 4, 5 et 12 pour le brief et le PRD (epics : accès et adhésion, fil et demandes, cercles, événements, blog, messagerie, profil et vérification, parrainage, entreprises et opportunités, réglages et compte, back-office et modération).
- **UX** : sections 6 à 9 et le fichier Figma pour la spécification front-end.
- **Architecte** : section 4 (règles d'accès), 6.4 (messagerie), 10 (i18n) ; aucune technologie n'a été choisie à ce stade.
- **Scrum Master / Dev** : chaque story renvoie à ses écrans par node-id Figma et à ses clés de traduction.
