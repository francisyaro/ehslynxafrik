export type UserRole = 'visitor' | 'client' | 'learner' | 'editor' | 'sales' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  whatsapp?: string;
  organization?: string;
  jobTitle?: string;
  country: string;
  role: UserRole;
}

export interface InstitutionalService {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  aihaDefinition?: string;
  fullDescription: string;
  deliverables: string[];
  standards: string[];
  sectors: string[];
  iconName: string;
  image?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  country: string;
  logo?: string;
  description: string;
  isOfficialDistributor: boolean;
}

export interface CatalogCategory {
  id: string;
  name: string;
  slug: string;
  legacyWpSlug: string;
  description: string;
  iconName: string;
  displayOrder: number;
}

export interface ProductSpecGroup {
  group: string;
  items: { key: string; value: string }[];
}

export interface Product {
  id: string;
  brandId: string;
  brandName: string;
  categoryId: string;
  categorySlug: string;
  name: string;
  model: string;
  manufacturerReference: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  applications: string[];
  sectors: string[];
  advantages: string[];
  standardsCertifications: string[];
  images: string[];
  publicDocuments: { name: string; url: string; size: string }[];
  availabilityStatus: 'disponible' | 'sur_commande' | 'location_disponible' | 'bientot';
  isFeatured?: boolean;
  technicalSpecifications: ProductSpecGroup[];
}

export interface QuoteCartItem {
  productId: string;
  productName: string;
  productBrand: string;
  productModel: string;
  quantity: number;
  configuration: string;
  comment: string;
}

export type QuoteStatus =
  | 'brouillon'
  | 'nouvelle'
  | 'en_qualification'
  | 'informations_requises'
  | 'affectee'
  | 'consultation_fournisseur'
  | 'offre_en_preparation'
  | 'devis_transmis'
  | 'relance_en_cours'
  | 'acceptee'
  | 'refusee'
  | 'convertie_en_commande'
  | 'cloturee'
  | 'annulee';

export interface QuoteRequest {
  id: string;
  reference: string;
  contactName: string;
  jobTitle: string;
  phone: string;
  whatsapp?: string;
  email: string;
  companyName: string;
  sector: string;
  country: string;
  city?: string;
  deliveryLocation?: string;
  desiredDeliveryDate?: string;
  preferredContactChannel: 'formulaire' | 'whatsapp' | 'email';
  requestMode: 'achat' | 'location' | 'etalonnage' | 'mixte';
  generalComment?: string;
  status: QuoteStatus;
  assignedTo?: string;
  estimatedValue?: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
  items: QuoteCartItem[];
  activityLogs: { id: string; action: string; comment: string; actor: string; createdAt: string }[];
}

export interface NeedsAssessment {
  id: string;
  reference: string;
  companyName: string;
  sector: string;
  country: string;
  siteLocation: string;
  contactName: string;
  jobTitle: string;
  email: string;
  phone: string;
  whatsapp?: string;
  requestedDomains: string[];
  exposedWorkforceEstimate?: number;
  urgencyLevel: 'normale' | 'prioritaire' | 'urgente';
  description: string;
  status: 'nouvelle' | 'en_analyse' | 'proposition_envoyee' | 'convertie' | 'cloturee';
  createdAt: string;
}

export interface AcademyCourse {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  categoryName: string;
  level: 'Fondamental' | 'Intermédiaire' | 'Avancé';
  modality: 'Présentiel' | 'Distanciel' | 'Hybride';
  durationLabel: string;
  priceXof: number;
  isOhtaModule: boolean;
  ohtaTrackType: 'none' | 'foundation' | 'core_mandatory' | 'intermediate_optional';
  certificationInfo: string;
  learningObjectives: string[];
  targetAudience: string[];
  nextSessionLabel: string;
  nextSessionDate: string;
}

export interface AcademyWebinar {
  id: string;
  slug: string;
  title: string;
  topic: string;
  description: string;
  speakerName: string;
  speakerTitle: string;
  scheduledAt: string;
  durationMinutes: number;
  isFree: boolean;
  priceXof: number;
  status: 'published' | 'completed';
}

export interface LibraryResource {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  resourceType: string;
  authorOrOrganization: string;
  publishedDate: string;
  fileUrl: string;
  fileSizeLabel: string;
  accessLevel: 'public' | 'authenticated' | 'enrolled_course';
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
}
