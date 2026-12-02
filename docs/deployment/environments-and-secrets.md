# Environnements, Secrets & CI/CD

## 1. Séparation des 3 Environnements

| Environnement | Branche Git | Hébergement | Base de données |
| :--- | :--- | :--- | :--- |
| **Développement** | `feature/*`, `fix/*` | Local (`localhost:3000`) | Supabase CLI locale ou store `.data/` |
| **Préproduction (Staging)** | `develop` | Vercel Preview (`staging.ehslynxafrik.com`) | Projet Supabase Staging dédié |
| **Production** | `main` | Vercel Production (`ehslynxafrik.com`) | Projet Supabase Production dédié |

## 2. Orchestration Unique Production

- `vercel.json` désactive le déploiement automatique natif Vercel sur `main` (`"main": false`).
- **GitHub Actions** (`.github/workflows/deploy-production.yml`) est l'orchestrateur unique : il exécute `npm run ci:validate`, applique les migrations Supabase compatibilité ascendante, déploie sur Vercel via CLI, puis exécute un smoke test sur `/api/health`.

## 3. Secrets GitHub Actions & Vercel requis

- `VERCEL_TOKEN` : Jeton d'accès Vercel rattaché au scope `ehs-lynx-afrik`.
- `VERCEL_ORG_ID` : ID de l'organisation/équipe Vercel `ehs-lynx-afrik`.
- `VERCEL_PROJECT_ID` : ID du projet Vercel.
- `SUPABASE_ACCESS_TOKEN` & `SUPABASE_PROJECT_REF_PROD` / `SUPABASE_DB_PASSWORD_PROD` : Réservés à l'environnement GitHub `production` avec approbation humaine obligatoire.
- `SUPABASE_SERVICE_ROLE_KEY` : Strictement côté serveur (jamais en `NEXT_PUBLIC_*`).
