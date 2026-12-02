import { describe, expect, it } from 'vitest';
import { DEMO_USERS, hasRole, signSessionToken, verifySessionToken } from '@/lib/auth/session';

describe('RBAC & Signature de Session HMAC', () => {
  it('signe et vérifie un jeton de session valide', () => {
    const admin = DEMO_USERS['admin@ehslynx.com'].profile;
    const token = signSessionToken(admin);
    const verified = verifySessionToken(token);
    expect(verified?.email).toBe('admin@ehslynx.com');
    expect(verified?.role).toBe('admin');
  });

  it('rejette un jeton falsifié', () => {
    const token = signSessionToken(DEMO_USERS['client@ehslynx.com'].profile);
    const tampered = token.slice(0, -4) + 'XXXX';
    expect(verifySessionToken(tampered)).toBeNull();
  });

  it('applique strictement les permissions RBAC des 6 rôles', () => {
    expect(hasRole(DEMO_USERS['admin@ehslynx.com'].profile, ['admin', 'sales'])).toBe(true);
    expect(hasRole(DEMO_USERS['commercial@ehslynx.com'].profile, ['admin', 'sales'])).toBe(true);
    expect(hasRole(DEMO_USERS['apprenant@ehslynx.com'].profile, ['admin', 'sales'])).toBe(false);
    expect(hasRole(DEMO_USERS['client@ehslynx.com'].profile, ['admin'])).toBe(false);
    expect(hasRole(null, ['admin', 'client'])).toBe(false);
  });
});
