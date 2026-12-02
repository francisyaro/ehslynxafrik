import { z } from 'zod';

export const quoteCartItemSchema = z.object({
  productId: z.string().min(1),
  productName: z.string().min(1),
  productBrand: z.string().min(1),
  productModel: z.string().min(1),
  quantity: z.number().int().min(1).max(500),
  configuration: z.string().min(1).max(255),
  comment: z.string().max(1000).optional().default(''),
});

export const quoteRequestSchema = z.object({
  contactName: z.string().trim().min(2, 'Le nom complet est requis').max(150),
  jobTitle: z.string().trim().min(2, 'La fonction est requise').max(150),
  phone: z.string().trim().min(6, 'Le numéro de téléphone est requis').max(40),
  whatsapp: z.string().trim().max(40).optional().default(''),
  email: z.string().trim().email('Adresse e-mail professionnelle invalide').max(200),
  companyName: z.string().trim().min(2, "Le nom de l'entreprise est requis").max(200),
  sector: z.string().trim().min(2, "Le secteur d'activité est requis").max(150),
  country: z.string().trim().min(2, 'Le pays est requis').max(100),
  city: z.string().trim().max(100).optional().default(''),
  deliveryLocation: z.string().trim().max(300).optional().default(''),
  desiredDeliveryDate: z.string().trim().max(40).optional().default(''),
  preferredContactChannel: z.enum(['formulaire', 'whatsapp', 'email']).default('whatsapp'),
  requestMode: z.enum(['achat', 'location', 'etalonnage', 'mixte']).default('achat'),
  generalComment: z.string().trim().max(2000).optional().default(''),
  items: z.array(quoteCartItemSchema).min(1, 'Ajoutez au moins un équipement à votre demande'),
});

export const needsAssessmentSchema = z.object({
  companyName: z.string().trim().min(2, "Raison sociale de l'organisation requise").max(200),
  sector: z.string().trim().min(2, "Secteur d'activité requis").max(150),
  country: z.string().trim().min(2, 'Pays requis').max(100),
  siteLocation: z.string().trim().min(2, 'Localisation du site requise').max(200),
  contactName: z.string().trim().min(2, 'Nom et prénom du répondant requis').max(150),
  jobTitle: z.string().trim().min(2, 'Fonction requise').max(150),
  email: z.string().trim().email('Adresse e-mail invalide').max(200),
  phone: z.string().trim().min(6, 'Téléphone requis').max(40),
  whatsapp: z.string().trim().max(40).optional().default(''),
  requestedDomains: z
    .array(z.string().min(1))
    .min(1, "Sélectionnez au moins un domaine d'intervention"),
  exposedWorkforceEstimate: z.number().int().min(1).max(100000).optional(),
  urgencyLevel: z.enum(['normale', 'prioritaire', 'urgente']).default('normale'),
  description: z.string().trim().min(10, 'Décrivez votre besoin (min. 10 caractères)').max(4000),
});

export const contactMessageSchema = z.object({
  fullName: z.string().trim().min(2, 'Nom complet requis').max(150),
  email: z.string().trim().email('Adresse e-mail invalide').max(200),
  phone: z.string().trim().min(6, 'Téléphone requis').max(40),
  organization: z.string().trim().max(200).optional().default(''),
  subject: z.string().trim().min(3, 'Objet requis').max(200),
  message: z.string().trim().min(10, 'Message requis (min. 10 caractères)').max(4000),
});

export const academyEnrollmentSchema = z.object({
  courseId: z.string().min(1),
  firstName: z.string().trim().min(2, 'Prénom requis').max(100),
  lastName: z.string().trim().min(2, 'Nom requis').max(100),
  email: z.string().trim().email('E-mail invalide').max(200),
  phone: z.string().trim().min(6, 'Téléphone requis').max(40),
  organization: z.string().trim().max(200).optional().default(''),
  country: z.string().trim().min(2).max(100).default('Burkina Faso'),
  modalityPreference: z.enum(['Présentiel', 'Distanciel', 'Hybride']).default('Hybride'),
});

export const loginSchema = z.object({
  email: z.string().trim().email('E-mail invalide'),
  password: z.string().min(6, 'Mot de passe requis (min. 6 caractères)'),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type NeedsAssessmentInput = z.infer<typeof needsAssessmentSchema>;
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
export type AcademyEnrollmentInput = z.infer<typeof academyEnrollmentSchema>;
