import fs from 'node:fs';
import path from 'node:path';
import type { NeedsAssessment, QuoteRequest } from '@/types/domain';

interface LocalDatabaseState {
  quoteRequests: QuoteRequest[];
  needsAssessments: NeedsAssessment[];
  contactMessages: Array<{
    id: string;
    fullName: string;
    email: string;
    phone: string;
    organization: string;
    subject: string;
    message: string;
    status: string;
    createdAt: string;
  }>;
  academyEnrollments: Array<{
    id: string;
    reference: string;
    courseId: string;
    courseCode: string;
    courseTitle: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    organization: string;
    country: string;
    modalityPreference: string;
    amountXof: number;
    status: 'pending_payment' | 'active';
    createdAt: string;
  }>;
}

const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'ehs-lynx-db.json');

const SEED_STATE: LocalDatabaseState = {
  quoteRequests: [
    {
      id: 'qr-seed-001',
      reference: 'RFQ-2026-000001',
      contactName: 'Seydou Koné',
      jobTitle: 'Directeur HSE',
      phone: '+225 07 00 00 00',
      whatsapp: '+225 07 00 00 00',
      email: 'client@ehslynx.com',
      companyName: 'Société des Mines de Côte d’Ivoire',
      sector: 'Mines & Carrières',
      country: "Côte d'Ivoire",
      city: 'Abidjan / Site minier',
      preferredContactChannel: 'whatsapp',
      requestMode: 'achat',
      generalComment: 'Besoin urgent pour campagne de métrologie bruit et poussières Q1.',
      status: 'devis_transmis',
      assignedTo: 'Aminata Ouédraogo',
      estimatedValue: 8450000,
      currency: 'XOF',
      createdAt: '2026-11-02T09:30:00Z',
      updatedAt: '2026-11-04T14:15:00Z',
      items: [
        {
          productId: 'prod-sv-104a',
          productName: 'Dosimètre de bruit individuel sans fil',
          productBrand: 'SVANTEK',
          productModel: 'SV 104A',
          quantity: 4,
          configuration: 'Kit complet avec calibrateur SV 34B et valise 5 unités',
          comment: 'Certificat d’étalonnage usine requis',
        },
        {
          productId: 'prod-gilair-plus',
          productName: "Pompe d'échantillonnage d'air individuelle",
          productBrand: 'SENSIDYNE',
          productModel: 'GilAir Plus',
          quantity: 3,
          configuration: 'Version ATEX avec station de charge intelligente',
          comment: '',
        },
      ],
      activityLogs: [
        {
          id: 'log-1',
          action: 'CREATION',
          comment: 'Demande de cotation soumise depuis le portail web.',
          actor: 'Seydou Koné',
          createdAt: '2026-11-02T09:30:00Z',
        },
        {
          id: 'log-2',
          action: 'DEVIS_TRANSMIS',
          comment: 'Offre financière et technique transmise avec délais de livraison DHL.',
          actor: 'Aminata Ouédraogo',
          createdAt: '2026-11-04T14:15:00Z',
        },
      ],
    },
  ],
  needsAssessments: [
    {
      id: 'na-seed-001',
      reference: 'BES-2026-000001',
      companyName: 'Cimenterie du Faso',
      sector: 'Industrie Générale',
      country: 'Burkina Faso',
      siteLocation: 'Zone industrielle de Kossodo, Ouagadougou',
      contactName: 'Issaka Sawadogo',
      jobTitle: 'Responsable QHSE',
      email: 'i.sawadogo@cimenterie-demo.bf',
      phone: '+226 70 11 22 33',
      requestedDomains: [
        'Hygiène industrielle',
        'Analyse toxicologique des médias environnementaux',
        'Fit-testing DPR',
      ],
      exposedWorkforceEstimate: 145,
      urgencyLevel: 'prioritaire',
      description:
        'Évaluation complète de l’exposition à la silice cristalline et essais d’ajustement pour 145 opérateurs.',
      status: 'en_analyse',
      createdAt: '2026-11-05T11:00:00Z',
    },
  ],
  contactMessages: [],
  academyEnrollments: [
    {
      id: 'enr-seed-001',
      reference: 'LYNX-2026-0001',
      courseId: 'ohta-201',
      courseCode: 'OHTA 201',
      courseTitle: 'Principes de base en hygiène du travail',
      firstName: 'Moussa',
      lastName: 'Traoré',
      email: 'apprenant@ehslynx.com',
      phone: '+226 70 00 00 00',
      organization: 'IAMGOLD Essakane SA',
      country: 'Burkina Faso',
      modalityPreference: 'Hybride',
      amountXof: 150000,
      status: 'active',
      createdAt: '2026-10-20T08:00:00Z',
    },
  ],
};

let memoryStore: LocalDatabaseState = structuredClone(SEED_STATE);

function readDb(): LocalDatabaseState {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      return JSON.parse(raw) as LocalDatabaseState;
    }
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(SEED_STATE, null, 2), 'utf8');
    return structuredClone(SEED_STATE);
  } catch {
    return memoryStore;
  }
}

function writeDb(next: LocalDatabaseState): void {
  memoryStore = next;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(next, null, 2), 'utf8');
  } catch {
    // Serverless / read-only FS fallback safely uses memoryStore
  }
}

export function listQuoteRequests(): QuoteRequest[] {
  return readDb().quoteRequests;
}

export function listQuoteRequestsByEmail(email: string): QuoteRequest[] {
  const normalized = email.trim().toLowerCase();
  return readDb().quoteRequests.filter((q) => q.email.toLowerCase() === normalized);
}

export function createQuoteRequest(
  input: Omit<
    QuoteRequest,
    'id' | 'reference' | 'status' | 'currency' | 'createdAt' | 'updatedAt' | 'activityLogs'
  >,
): QuoteRequest {
  const db = readDb();
  const year = new Date().getFullYear();
  const seq = String(db.quoteRequests.length + 1).padStart(6, '0');
  const now = new Date().toISOString();
  const created: QuoteRequest = {
    ...input,
    id: `qr-${Date.now()}`,
    reference: `RFQ-${year}-${seq}`,
    status: 'nouvelle',
    currency: 'XOF',
    createdAt: now,
    updatedAt: now,
    activityLogs: [
      {
        id: `log-${Date.now()}`,
        action: 'CREATION',
        comment: 'Demande de cotation enregistrée sur la plateforme EHS LYNX AFRIK.',
        actor: input.contactName,
        createdAt: now,
      },
    ],
  };
  db.quoteRequests.unshift(created);
  writeDb(db);
  return created;
}

export function updateQuoteRequestStatus(
  id: string,
  status: QuoteRequest['status'],
  actor: string,
  comment: string,
  assignedTo?: string,
): QuoteRequest | null {
  const db = readDb();
  const idx = db.quoteRequests.findIndex((q) => q.id === id);
  if (idx === -1) return null;
  const now = new Date().toISOString();
  const target = db.quoteRequests[idx];
  target.status = status;
  target.updatedAt = now;
  if (assignedTo !== undefined) target.assignedTo = assignedTo;
  target.activityLogs.unshift({
    id: `log-${Date.now()}`,
    action: `STATUT_${status.toUpperCase()}`,
    comment: comment || `Statut mis à jour vers ${status}`,
    actor,
    createdAt: now,
  });
  writeDb(db);
  return target;
}

export function listNeedsAssessments(): NeedsAssessment[] {
  return readDb().needsAssessments;
}

export function createNeedsAssessment(
  input: Omit<NeedsAssessment, 'id' | 'reference' | 'status' | 'createdAt'>,
): NeedsAssessment {
  const db = readDb();
  const year = new Date().getFullYear();
  const seq = String(db.needsAssessments.length + 1).padStart(6, '0');
  const created: NeedsAssessment = {
    ...input,
    id: `na-${Date.now()}`,
    reference: `BES-${year}-${seq}`,
    status: 'nouvelle',
    createdAt: new Date().toISOString(),
  };
  db.needsAssessments.unshift(created);
  writeDb(db);
  return created;
}

export function createContactMessage(input: {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  subject: string;
  message: string;
}) {
  const db = readDb();
  const record = {
    ...input,
    id: `msg-${Date.now()}`,
    status: 'nouveau',
    createdAt: new Date().toISOString(),
  };
  db.contactMessages.unshift(record);
  writeDb(db);
  return record;
}

export function listContactMessages() {
  return readDb().contactMessages;
}

export function listAcademyEnrollments() {
  return readDb().academyEnrollments;
}

export function listAcademyEnrollmentsByEmail(email: string) {
  const normalized = email.trim().toLowerCase();
  return readDb().academyEnrollments.filter((e) => e.email.toLowerCase() === normalized);
}

export function createAcademyEnrollment(input: {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  organization: string;
  country: string;
  modalityPreference: string;
  amountXof: number;
}) {
  const db = readDb();
  const year = new Date().getFullYear();
  const seq = String(db.academyEnrollments.length + 1).padStart(4, '0');
  const created = {
    ...input,
    id: `enr-${Date.now()}`,
    reference: `LYNX-${year}-${seq}`,
    status: 'pending_payment' as const,
    createdAt: new Date().toISOString(),
  };
  db.academyEnrollments.unshift(created);
  writeDb(db);
  return created;
}
