# @connectlene/db

Schéma, migrations et politiques RLS (AD-2, AD-3). Les clients lisent leurs propres données ;
seule l'API (`apps/web/app/api/v1`, clé secrète) écrit.

## En local

```sh
pnpm supabase start                        # Docker lancé ; Mailpit sur http://127.0.0.1:54324
pnpm --filter @connectlene/db env:local    # écrit apps/web/.env.local et apps/mobile/.env.local
pnpm supabase db reset                     # rejoue les migrations (efface les données locales)
```

Si une image de service est corrompue, démarrer sans elle : 
`pnpm supabase start -x studio,postgres-meta,realtime,storage-api,imgproxy,edge-runtime,logflare,vector,supavisor`.

## Projet cloud de développement

Pour les essais à la main (web et téléphone). Les tests de bout en bout restent sur la base locale.

```sh
pnpm supabase login                        # une fois, dans un terminal
pnpm supabase link --project-ref <ref>     # une fois
pnpm --filter @connectlene/db env:cloud    # le site et l'app visent le cloud ; env:local pour revenir
pnpm supabase db push                      # envoie les nouvelles migrations
pnpm supabase config push                  # envoie les réglages ([remotes.dev] garde ceux du cloud)
```

Sur l'offre gratuite sans SMTP, Supabase refuse le modèle d'e-mail (`auth.email.template.recovery`), ce qui
bloque tout `config push`, et n'envoie que 2 e-mails par heure, aux membres de l'équipe Supabase. Le mot de
passe oublié attend donc Brevo. Retirer `localhost` et `exp://**` des adresses de retour en production.

## LinkedIn et Google

Actifs. Les clés `SUPABASE_AUTH_EXTERNAL_{LINKEDIN_OIDC,GOOGLE}_{CLIENT_ID,SECRET}` se mettent dans
`supabase/.env.local` (ignoré par Git), lu par `pnpm supabase start`. Déclarer
`<url Supabase>/auth/v1/callback` chez le fournisseur (en local : `http://127.0.0.1:54321/auth/v1/callback`).
Ajouter aussi `<site>/auth/callback**` et `connectlene://auth/callback**` aux adresses de retour en production :
l'adresse envoyée porte des paramètres (`?next=…`), qu'une adresse exacte refuserait.
