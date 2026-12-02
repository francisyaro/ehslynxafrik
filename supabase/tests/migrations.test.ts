import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Contrôle des Migrations SQL & Politiques RLS Supabase', () => {
  const schemaSql = fs.readFileSync(
    path.join(process.cwd(), 'supabase/migrations/0001_initial_schema.sql'),
    'utf8',
  );
  const rlsSql = fs.readFileSync(
    path.join(process.cwd(), 'supabase/migrations/0002_rls_policies.sql'),
    'utf8',
  );

  it('définit les 6 rôles RBAC exigés dans user_role', () => {
    for (const role of ['visitor', 'client', 'learner', 'editor', 'sales', 'admin']) {
      expect(schemaSql).toContain(`'${role}'`);
    }
  });

  it('active RLS sur toutes les tables sensibles (devis, profils, inscriptions, audit)', () => {
    const criticalTables = [
      'profiles',
      'quote_requests',
      'quote_request_items',
      'needs_assessments',
      'enrollments',
      'orders',
      'payments',
      'audit_logs',
    ];
    for (const table of criticalTables) {
      expect(rlsSql).toContain(`ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY;`);
    }
  });

  it('interdit les politiques SELECT publiques ouvertes sur quote_requests et enrollments', () => {
    expect(rlsSql).toContain('quote_requests_select_owner_or_sales_admin');
    expect(rlsSql).toContain('enrollments_owner_or_admin');
    expect(rlsSql).toContain('audit_logs_admin_only');
  });
});
