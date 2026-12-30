# Travail reporté

- source_plan: `_bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/tickets/story-un-visiteur-parcourt-le-site-public-en-francais-ou-en-anglai-plan.md`
  summary: Ajouter un workflow CI qui lance `pnpm check` (i18n, texte en dur, types) et les tests e2e à chaque PR.
  evidence: INV-4 parle d'« un script CI » ; les scripts existent et `build` dépend désormais d'eux, mais aucun fichier CI n'existe (hôte Git non choisi).
- source_plan: `_bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/tickets/story-un-visiteur-parcourt-le-site-public-en-francais-ou-en-anglai-plan.md`
  summary: Relire les textes des pages contre Figma (W01b, W06, W11–W14, M01, M04), remplacer icônes et logo provisoires, et mettre les éventuels chiffres d'À propos derrière SHOW_FIGURES.
  evidence: Figma n'a pas pu être lu pendant le build (quota MCP atteint) ; les textes ont été rédigés depuis le brief et le PRD.
- source_plan: `_bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/tickets/story-un-visiteur-parcourt-le-site-public-en-francais-ou-en-anglai-plan.md`
  summary: Définir `metadataBase` avec le domaine de production pour que canonical et hreflang soient absolus.
  evidence: maybe-false — `lib/metadata.ts` renvoie des chemins relatifs et aucun `metadataBase` n'existe ; à vérifier sur le HTML de production une fois le domaine choisi.
- source_plan: `_bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/tickets/story-un-visiteur-parcourt-le-site-public-en-francais-ou-en-anglai-plan.md`
  summary: Trancher la taille des cibles tactiles : 44 px (intention du plan) ou 56/64 px (dossier §8).
  evidence: maybe-false — le header « Rejoindre » fait 48 px ; le dossier §8 demande 64 px pour l'action principale.
- source_plan: `_bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/tickets/story-un-visiteur-bloque-par-une-page-reservee-cree-son-compte-et-plan.md`
  summary: Transmettre l'adresse IP du visiteur à Supabase Auth, ou limiter les essais côté web, avant la mise en ligne.
  evidence: les appels d'authentification partent du serveur web ; les limites par adresse IP de Supabase (connexions, essais de code) comptent donc tous les visiteurs ensemble.
- source_plan: `_bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/tickets/story-un-visiteur-bloque-par-une-page-reservee-cree-son-compte-et-plan.md`
  summary: Décider comment protéger un compte e-mail non confirmé quand la même adresse se connecte ensuite avec Google ou LinkedIn.
  evidence: E01-REQ-19 supprime la confirmation d'e-mail ; quelqu'un peut créer un compte avec l'adresse d'une autre personne, et Supabase peut y rattacher ensuite la connexion Google de cette personne.
- source_plan: `_bmad-output/initiative-connectlene-v1/tickets/epic-acces-et-inscription/tickets/story-un-visiteur-bloque-par-une-page-reservee-cree-son-compte-et-plan.md`
  summary: Au lancement, poser `SITE_INDEXABLE=1` sur Vercel, séparer la base de production de la base de test et passer Vercel sur une offre commerciale.
  evidence: depuis le 2026-12-31 un site de test est en ligne pour la cliente, caché des moteurs de recherche (`next.config.ts`), relié au projet Supabase de développement, sur l'offre Hobby.
