import { describe, expect, it } from 'vitest';
import {
  contactMessageSchema,
  needsAssessmentSchema,
  quoteRequestSchema,
} from '@/lib/validation/schemas';
import { CATALOG_CATEGORIES, PRODUCTS } from '@/lib/data/catalog';
import { ACADEMY_COURSES } from '@/lib/data/academy';
import { INSTITUTIONAL_SERVICES } from '@/lib/data/institutional';

describe('EHS LYNX AFRIK — Règles Métier & Validation Zod', () => {
  it('couvre exactement les 8 services institutionnels et les 11 catégories de métrologie', () => {
    expect(INSTITUTIONAL_SERVICES).toHaveLength(8);
    expect(CATALOG_CATEGORIES).toHaveLength(11);
    expect(PRODUCTS.length).toBeGreaterThanOrEqual(15);
    expect(ACADEMY_COURSES.filter((c) => c.isOhtaModule)).toHaveLength(8);
  });

  it('rejette une demande de devis sans équipements', () => {
    const res = quoteRequestSchema.safeParse({
      contactName: 'Amadou Diallo',
      jobTitle: 'Responsable HSE',
      phone: '+226 70 00 00 00',
      email: 'a.diallo@mine.bf',
      companyName: 'Mine Test',
      sector: 'Mines',
      country: 'Burkina Faso',
      items: [],
    });
    expect(res.success).toBe(false);
  });

  it('valide une demande de devis conforme', () => {
    const res = quoteRequestSchema.safeParse({
      contactName: 'Amadou Diallo',
      jobTitle: 'Responsable HSE',
      phone: '+226 70 00 00 00',
      email: 'a.diallo@mine.bf',
      companyName: 'Mine Test',
      sector: 'Mines',
      country: 'Burkina Faso',
      items: [
        {
          productId: 'prod-sv-973a',
          productName: 'Sonomètre SV 973A',
          productBrand: 'SVANTEK',
          productModel: 'SV 973A',
          quantity: 2,
          configuration: 'Kit complet',
          comment: '',
        },
      ],
    });
    expect(res.success).toBe(true);
  });

  it('valide une fiche d’expression de besoins', () => {
    const res = needsAssessmentSchema.safeParse({
      companyName: 'Cimenterie Test',
      sector: 'Industrie',
      country: 'Burkina Faso',
      siteLocation: 'Ouagadougou',
      contactName: 'Koffi Mensah',
      jobTitle: 'Directeur QHSE',
      email: 'k.mensah@cimenterie.bf',
      phone: '+226 05 18 18 81',
      requestedDomains: ['Hygiène industrielle'],
      description: 'Évaluation complète des expositions silice et bruit.',
    });
    expect(res.success).toBe(true);
  });

  it('valide le formulaire de contact', () => {
    const res = contactMessageSchema.safeParse({
      fullName: 'Fatou Ndiaye',
      email: 'fatou@entreprise.sn',
      phone: '+221 77 000 00 00',
      subject: 'Demande de partenariat',
      message: 'Nous souhaitons organiser une session OHTA 201 à Dakar.',
    });
    expect(res.success).toBe(true);
  });
});
