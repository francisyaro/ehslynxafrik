# EHS LYNX AFRIK — Plateforme Digitale Unifiée (Next.js + Supabase + GitHub Actions + Vercel)

Application officielle d'**EHS LYNX AFRIK SARL** (branche africaine d'**EHS LYNX LLC, USA**), intégrant :
- **Site institutionnel** (8 pôles d'expertise EHS, secteurs clients, partenaires, actualités)
- **Catalogue de métrologie** (11 catégories officielles, fiches techniques, panier de cotation `RFQ-YYYY-NNNNNN`)
- **Demandes commerciales & Expression de besoins** (`BES-YYYY-NNNNNN`, évaluation préliminaire gratuite)
- **LYNX Academy** (Cursus officiel iCertOHTA en français, webinaires, bibliothèque SST)
- **Portail RBAC & Administration** (6 profils : visiteur, client, apprenant, rédacteur, commercial, administrateur)

## Démarrage rapide en local

```bash
cp .env.example .env.local
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Contrôles Qualité & CI

```bash
npm run ci:validate
```
Exécute successivement : `typecheck`, `lint`, `format:check`, `check:secrets`, `test` (Vitest unit/integration), `test:migrations` (contrôle schéma & RLS Supabase) et `build` (Next.js production).

## Documentation

- [Architecture Technique](docs/architecture/overview.md)
- [Environnements, Secrets & CI/CD](docs/deployment/environments-and-secrets.md)
- [Rollback & Bascule Domaine](docs/operations/rollback-and-cutover.md)
