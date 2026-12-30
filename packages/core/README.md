# @connectlene/core

Règles métier et validation des entrées de ConnectLène, écrites une seule fois et importées
par `apps/web` (pages et `/api/v1`) et `apps/mobile` (INV-13, AD-1). Ce module ne dépend
d'aucune application.

## Contenu

| Module | Règles |
| --- | --- |
| `next.ts` | `safeNext(value)` : chemin interne seulement (commence par un seul `/`), sinon `MEMBER_HOME` (INV-3). `nextPath(value)` : le même chemin sans préfixe de langue. |
| `auth.ts` | Schémas d'inscription, connexion, code à 6 chiffres (10 min, nouveau code après 60 s), règles du mot de passe, méthode d'inscription (`email`, `google`, `linkedin`). |
| `onboarding.ts` | Schémas des 4 étapes d'accueil, champs obligatoires, `missingFields()` (E01-REQ-21), au moins un cercle (E01-REQ-29), `startChecklist()` (E01-REQ-26). |
| `errors.ts` | Enveloppe d'erreur de l'API. |
| `api.ts` | Chemins et types des réponses de `/api/v1`. |

## Conventions de `/api/v1`

- Toute écriture métier passe par `/api/v1` (AD-2) ; les politiques RLS de `packages/db`
  refusent l'écriture directe d'un client.
- Authentification : cookie de session Supabase (web) ou `Authorization: Bearer <access_token>` (app).
- Corps JSON validés par les schémas de ce module ; une entrée invalide renvoie `400 invalid_input`.
- Erreur : toujours la même enveloppe, avec une clé de `packages/i18n` que le client traduit.

```json
{ "error": { "code": "unauthenticated", "messageKey": "errors.unauthenticated" } }
```

| Code | Statut | Clé |
| --- | --- | --- |
| `unauthenticated` | 401 | `errors.unauthenticated` |
| `invalid_input` | 400 | `errors.invalidInput` |
| `onboarding_step_locked` | 409 | `errors.stepLocked` |
| `unknown_circle` | 400 | `errors.unknownCircle` |
| `unknown_provider` | 400 | `errors.generic` |
| `server_error` | 500 | `errors.generic` |

## Points d'entrée

| Méthode | Chemin | Rôle |
| --- | --- | --- |
| `GET` | `/api/v1/me` | Profil d'accueil du membre connecté et étape en cours. |
| `GET` | `/api/v1/circles` | Cercles proposés à l'étape 4. |
| `POST` | `/api/v1/onboarding` | Enregistre une étape `{ step, values }` ; renvoie l'étape suivante (`null` = terminé). |
| `POST` | `/api/v1/signup-event` | Mesure l'inscription (`product_event` `signup`) une seule fois par compte ; idempotent. |

## Tests

`pnpm --filter @connectlene/core test`
