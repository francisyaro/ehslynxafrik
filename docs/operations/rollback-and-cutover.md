# Procédure de Rollback, Restauration & Bascule `ehslynxafrik.com`

## 1. Rollback Applicatif Vercel

En cas d'anomalie critique après mise en production :
1. Identifier le déploiement sain précédent dans Vercel (`vercel ls --scope ehs-lynx-afrik`) ou dans l'historique GitHub Actions.
2. Promouvoir instantanément l'ancien déploiement via :
   ```bash
   vercel promote <deployment-url> --scope ehs-lynx-afrik
   ```
   *(Note : selon le plan Vercel, Instant Rollback permet de rebasculer le trafic en quelques secondes sans rebuild).*

## 2. Séparation Impérative : Code Vercel vs Base PostgreSQL Supabase

> **Attention :** Restaurer une version précédente du code Vercel **ne restaure pas** la base de données PostgreSQL Supabase.

- **Règle de compatibilité ascendante :** Toute migration dans `supabase/migrations/` doit être rétrocompatible avec la version N-1 en ligne (ajout de colonnes nullables ou nouvelles tables d'abord, suppression différée).
- **Restauration des données :** En cas d'incident de données, utiliser le Point-in-Time Recovery (PITR) ou les sauvegardes quotidiennes Supabase avant d'appliquer une migration corrective versionnée.

## 3. Plan de Bascule du Domaine `ehslynxafrik.com`

1. Valider la version complète sur l'URL Vercel temporaire / staging (`develop`).
2. Vérifier tous les formulaires critiques (`/api/quotes`, `/api/needs-assessments`, `/api/contact`, `/api/academy/enrollments`, `/api/health`).
3. Vérifier la sauvegarde complète de l'ancien site WordPress et des médias.
4. Configurer les enregistrements DNS `A` (`76.76.21.21`) et `CNAME` (`www` -> `cname.vercel-dns.com`) **sans modifier aucun enregistrement `MX`, `SPF`, `DKIM` ou `DMARC`** afin de préserver les messageries `@ehslynxafrik.com` / `@ehslynx.com`.
5. Vérifier le certificat TLS/HTTPS émis par Vercel et exécuter les tests de fumée post-bascule.
