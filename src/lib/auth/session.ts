import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { UserProfile, UserRole } from '@/types/domain';

const COOKIE_NAME = 'ehs_lynx_session';

function getSessionSecret(): string {
  return process.env.SESSION_SECRET || 'dev-only-ehs-lynx-afrik-fallback-secret-32chars';
}

export const DEMO_USERS: Record<string, { profile: UserProfile; password: string }> = {
  'admin@ehslynx.com': {
    password: 'AdminLynx@2026',
    profile: {
      id: 'usr-admin-01',
      email: 'admin@ehslynx.com',
      firstName: 'Dionibé',
      lastName: 'Somé',
      phone: '+226 05 18 18 81',
      organization: 'EHS LYNX AFRIK SARL',
      jobTitle: 'Directeur Général & Hygiéniste Industriel Certifié (CIH)',
      country: 'Burkina Faso',
      role: 'admin',
    },
  },
  'commercial@ehslynx.com': {
    password: 'SalesLynx@2026',
    profile: {
      id: 'usr-sales-01',
      email: 'commercial@ehslynx.com',
      firstName: 'Aminata',
      lastName: 'Ouédraogo',
      phone: '+226 05 18 18 81',
      organization: 'EHS LYNX AFRIK SARL',
      jobTitle: 'Responsable Commercial & Métrologie',
      country: 'Burkina Faso',
      role: 'sales',
    },
  },
  'redacteur@ehslynx.com': {
    password: 'EditorLynx@2026',
    profile: {
      id: 'usr-editor-01',
      email: 'redacteur@ehslynx.com',
      firstName: 'Koffi',
      lastName: 'Mensah',
      organization: 'EHS LYNX AFRIK SARL',
      jobTitle: 'Rédacteur Scientifique & Veille Réglementaire',
      country: "Côte d'Ivoire",
      role: 'editor',
    },
  },
  'apprenant@ehslynx.com': {
    password: 'ApprenantLynx@2026',
    profile: {
      id: 'usr-learner-01',
      email: 'apprenant@ehslynx.com',
      firstName: 'Moussa',
      lastName: 'Traoré',
      phone: '+226 70 00 00 00',
      organization: 'IAMGOLD Essakane SA',
      jobTitle: 'Ingénieur Hygiène Industrielle & SST',
      country: 'Burkina Faso',
      role: 'learner',
    },
  },
  'client@ehslynx.com': {
    password: 'ClientLynx@2026',
    profile: {
      id: 'usr-client-01',
      email: 'client@ehslynx.com',
      phone: '+225 07 00 00 00',
      firstName: 'Seydou',
      lastName: 'Koné',
      organization: 'Société des Mines de Côte d’Ivoire',
      jobTitle: 'Directeur HSE',
      country: "Côte d'Ivoire",
      role: 'client',
    },
  },
};

export function signSessionToken(profile: UserProfile): string {
  const payload = Buffer.from(
    JSON.stringify({
      ...profile,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
    }),
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): UserProfile | null {
  try {
    const [payload, sig] = token.split('.');
    if (!payload || !sig) return null;
    const expectedSig = crypto
      .createHmac('sha256', getSessionSecret())
      .update(payload)
      .digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    ) as UserProfile & {
      exp: number;
    };
    if (!decoded.exp || decoded.exp < Date.now()) {
      return null;
    }
    return {
      id: decoded.id,
      email: decoded.email,
      firstName: decoded.firstName,
      lastName: decoded.lastName,
      phone: decoded.phone,
      organization: decoded.organization,
      jobTitle: decoded.jobTitle,
      country: decoded.country,
      role: decoded.role,
    };
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<UserProfile | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_NAME)?.value;
  if (!raw) return null;
  return verifySessionToken(raw);
}

export function hasRole(user: UserProfile | null, allowed: UserRole[]): boolean {
  if (!user) return false;
  return allowed.includes(user.role);
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
