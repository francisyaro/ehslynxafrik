# Architecture Technique — EHS LYNX AFRIK

## Monolithe Modulaire Next.js (App Router) + Supabase PostgreSQL

L'application unifie l'ensemble des activités d'**EHS LYNX AFRIK SARL** (branche africaine d'**EHS LYNX LLC, USA**) :

1. **Site Institutionnel (`src/app/page.tsx`, `/a-propos`, `/services`, `/info-contact`)** :
   - Présentation du cabinet, des 8 pôles d'expertise (Hygiène industrielle, Hygiène environnementale, QEI, Recherche en santé publique, Systèmes intégrés QHSE, Distribution métrologie, Analyses toxicologiques aux USA, LYNX Academy) et des secteurs clients.
2. **Catalogue de Métrologie (`src/app/produits`, `src/lib/data/catalog.ts`)** :
   - 11 catégories officielles (Bruit, Ambiances thermiques, Vibrations, Rayonnements non ionisants, Rayonnements ionisants, Luminance, Polluants dans l'air, QEI, Fit-Testing DPR, Analyseurs des métaux XRF, Accessoires).
   - Panier de cotation persistant (`QuoteCartContext`).
3. **Demandes Commerciales (`src/app/demande-de-devis`, `/api/quotes`, `/api/needs-assessments`)** :
   - Validation stricte via **Zod** (`src/lib/validation/schemas.ts`).
   - Génération séquentielle des références `RFQ-YYYY-NNNNNN` et `BES-YYYY-NNNNNN`.
4. **LYNX Academy (`src/app/lynx-academy`, `/api/academy/enrollments`)** :
   - Cursus officiel **iCertOHTA** en français (8 modules OHTA 201, 501, 502, 503, 504, 505, 506, 507), webinaires et bibliothèque réglementaire SST.
5. **Authentification & Administration (`src/app/connexion`, `src/app/admin`, `src/lib/auth/session.ts`)** :
   - Sessions signées HMAC-SHA256 et contrôle d'accès RBAC à 6 rôles (`visitor`, `client`, `learner`, `editor`, `sales`, `admin`).
   - Politiques **Row Level Security (RLS)** versionnées dans `supabase/migrations/0002_rls_policies.sql`.
