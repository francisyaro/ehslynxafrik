-- ============================================================================
-- EHS LYNX AFRIK — MIGRATION 0001 : SCHÉMA UNIFIÉ POSTGRESQL (SUPABASE)
-- ============================================================================
-- Architecture : Monolithe modulaire Next.js + Supabase PostgreSQL
-- Couvre :
--   1. Comptes utilisateurs & RBAC (6 rôles : visitor, client, learner, editor, sales, admin)
--   2. Site institutionnel, Expertises/Services, Fiches d'expression de besoins & Contacts
--   3. Catalogue de métrologie (11 catégories officielles, marques, produits, specs, docs)
--   4. Demandes commerciales & Devis (RFQ-YYYY-NNNNNN, lignes de devis, historique 14 statuts)
--   5. LYNX Academy (8 modules OHTA / iCertOHTA, sessions, chapitres/leçons, webinaires, bibliothèque)
--   6. Commandes, Paiements Mobile Money (Orange Money BF), Quiz, Certificats & Audit Logs
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ----------------------------------------------------------------------------
-- 1. IDENTITÉS, PROFILS & RÔLES (RBAC)
-- ----------------------------------------------------------------------------
CREATE TYPE user_role AS ENUM (
  'visitor',
  'client',
  'learner',
  'editor',
  'sales',
  'admin'
);

CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  auth_user_id UUID UNIQUE,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT,
  whatsapp TEXT,
  organization TEXT,
  job_title TEXT,
  sector TEXT,
  country TEXT NOT NULL DEFAULT 'Burkina Faso',
  city TEXT,
  role user_role NOT NULL DEFAULT 'client',
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  consent_privacy_policy BOOLEAN NOT NULL DEFAULT TRUE,
  consent_accepted_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role ON profiles(role);

-- ----------------------------------------------------------------------------
-- 2. SITE INSTITUTIONNEL : SERVICES, EXPRESSION DE BESOINS, CONTACTS, ACTUALITÉS
-- ----------------------------------------------------------------------------
CREATE TABLE institutional_services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_title TEXT NOT NULL,
  tagline TEXT NOT NULL,
  summary TEXT NOT NULL,
  aiha_or_normative_definition TEXT,
  full_description TEXT NOT NULL,
  deliverables TEXT[] NOT NULL DEFAULT '{}',
  standards_referenced TEXT[] NOT NULL DEFAULT '{}',
  target_sectors TEXT[] NOT NULL DEFAULT '{}',
  icon_name TEXT NOT NULL DEFAULT 'ShieldCheck',
  display_order INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE needs_assessments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  company_name TEXT NOT NULL,
  sector TEXT NOT NULL,
  country TEXT NOT NULL,
  site_location TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  job_title TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  requested_domains TEXT[] NOT NULL DEFAULT '{}',
  exposed_workforce_estimate INTEGER,
  urgency_level TEXT NOT NULL DEFAULT 'normale' CHECK (urgency_level IN ('normale', 'prioritaire', 'urgente')),
  description TEXT NOT NULL,
  free_preliminary_evaluation BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'nouvelle' CHECK (status IN ('nouvelle', 'en_analyse', 'proposition_envoyee', 'convertie', 'cloturee')),
  assigned_to TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_needs_assessments_email ON needs_assessments(email);
CREATE INDEX idx_needs_assessments_status ON needs_assessments(status);

CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  organization TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'nouveau' CHECK (status IN ('nouveau', 'lu', 'traite', 'archive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. CATALOGUE DE MÉTROLOGIE (FABRICANTS, 11 CATÉGORIES, PRODUITS, SPECS)
-- ----------------------------------------------------------------------------
CREATE TABLE brands (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  slug VARCHAR(255) NOT NULL UNIQUE,
  country VARCHAR(100),
  logo TEXT,
  description TEXT,
  is_official_distributor BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE catalog_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL UNIQUE,
  slug VARCHAR(255) NOT NULL UNIQUE,
  legacy_wp_slug VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  icon_name VARCHAR(100) NOT NULL DEFAULT 'Gauge',
  display_order INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  brand_id UUID REFERENCES brands(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES catalog_categories(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  model VARCHAR(100) NOT NULL,
  manufacturer_reference VARCHAR(100) UNIQUE NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  long_description TEXT NOT NULL,
  applications TEXT[] NOT NULL DEFAULT '{}',
  sectors TEXT[] NOT NULL DEFAULT '{}',
  advantages TEXT[] NOT NULL DEFAULT '{}',
  standards_certifications TEXT[] NOT NULL DEFAULT '{}',
  images TEXT[] NOT NULL DEFAULT '{}',
  public_documents JSONB NOT NULL DEFAULT '[]'::jsonb,
  status VARCHAR(50) NOT NULL DEFAULT 'actif' CHECK (status IN ('actif', 'inactif')),
  availability_status VARCHAR(50) NOT NULL DEFAULT 'disponible' CHECK (availability_status IN ('disponible', 'sur_commande', 'location_disponible', 'bientot')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_brand ON products(brand_id);

CREATE TABLE product_specifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  group_name VARCHAR(255) NOT NULL,
  spec_key VARCHAR(255) NOT NULL,
  spec_value VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. DEMANDES COMMERCIALES & COTATIONS (PANIER DE DEVIS RFQ)
-- ----------------------------------------------------------------------------
CREATE SEQUENCE rfq_number_seq START 1;

CREATE TABLE quote_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference VARCHAR(50) NOT NULL UNIQUE,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  contact_name VARCHAR(255) NOT NULL,
  job_title VARCHAR(255),
  phone VARCHAR(50) NOT NULL,
  whatsapp VARCHAR(50),
  email VARCHAR(255) NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  sector VARCHAR(255),
  country VARCHAR(100) NOT NULL,
  city VARCHAR(100),
  delivery_location TEXT,
  desired_delivery_date DATE,
  preferred_contact_channel VARCHAR(50) NOT NULL DEFAULT 'whatsapp' CHECK (preferred_contact_channel IN ('formulaire', 'whatsapp', 'email')),
  request_mode VARCHAR(50) NOT NULL DEFAULT 'achat' CHECK (request_mode IN ('achat', 'location', 'etalonnage', 'mixte')),
  general_comment TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'nouvelle' CHECK (status IN (
    'brouillon', 'nouvelle', 'en_qualification', 'informations_requises',
    'affectee', 'consultation_fournisseur', 'offre_en_preparation',
    'devis_transmis', 'relance_en_cours', 'acceptee', 'refusee',
    'convertie_en_commande', 'cloturee', 'annulee'
  )),
  assigned_to VARCHAR(255),
  estimated_value DECIMAL(14,2),
  currency VARCHAR(10) NOT NULL DEFAULT 'XOF',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_quote_requests_email ON quote_requests(email);
CREATE INDEX idx_quote_requests_reference ON quote_requests(reference);
CREATE INDEX idx_quote_requests_status ON quote_requests(status);

CREATE TABLE quote_request_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quote_request_id UUID REFERENCES quote_requests(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name VARCHAR(255) NOT NULL,
  product_brand VARCHAR(100) NOT NULL,
  product_model VARCHAR(100) NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  configuration VARCHAR(255) NOT NULL,
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE quote_activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quote_request_id UUID REFERENCES quote_requests(id) ON DELETE CASCADE NOT NULL,
  action VARCHAR(100) NOT NULL,
  comment TEXT NOT NULL,
  actor VARCHAR(255) NOT NULL DEFAULT 'Système',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION generate_rfq_reference()
RETURNS TRIGGER AS $$
DECLARE
  current_year INTEGER;
  next_seq INTEGER;
  formatted_ref VARCHAR(50);
BEGIN
  current_year := EXTRACT(YEAR FROM CURRENT_TIMESTAMP)::INTEGER;
  SELECT nextval('rfq_number_seq') INTO next_seq;
  formatted_ref := 'RFQ-' || current_year || '-' || LTRIM(TO_CHAR(next_seq, '000000'));
  NEW.reference := formatted_ref;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tr_generate_rfq_reference
BEFORE INSERT ON quote_requests
FOR EACH ROW
WHEN (NEW.reference IS NULL OR NEW.reference = '')
EXECUTE FUNCTION generate_rfq_reference();

-- ----------------------------------------------------------------------------
-- 5. LYNX ACADEMY — FORMATEURS, FORMATIONS OHTA, SESSIONS, CHAPITRES, LEÇONS
-- ----------------------------------------------------------------------------
CREATE TYPE course_level AS ENUM ('Fondamental', 'Intermédiaire', 'Avancé');
CREATE TYPE course_modality AS ENUM ('Présentiel', 'Distanciel', 'Hybride');
CREATE TYPE course_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE ohta_category AS ENUM ('none', 'foundation', 'core_mandatory', 'intermediate_optional');

CREATE TABLE instructors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  title TEXT NOT NULL,
  qualifications TEXT NOT NULL,
  short_bio TEXT NOT NULL,
  full_bio TEXT NOT NULL,
  expertise_areas TEXT[] NOT NULL DEFAULT '{}',
  photo_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  category_name TEXT NOT NULL,
  level course_level NOT NULL DEFAULT 'Intermédiaire',
  language TEXT NOT NULL DEFAULT 'Français',
  modality course_modality NOT NULL DEFAULT 'Hybride',
  duration_label TEXT NOT NULL DEFAULT '5 jours (40h)',
  price_xof INTEGER NOT NULL DEFAULT 150000 CHECK (price_xof >= 0),
  currency TEXT NOT NULL DEFAULT 'XOF',
  is_free BOOLEAN NOT NULL DEFAULT FALSE,
  is_ohta_module BOOLEAN NOT NULL DEFAULT FALSE,
  ohta_track_type ohta_category NOT NULL DEFAULT 'none',
  instructor_id UUID REFERENCES instructors(id) ON DELETE SET NULL,
  cover_image_url TEXT,
  target_audience TEXT[] NOT NULL DEFAULT '{}',
  prerequisites TEXT[] NOT NULL DEFAULT '{}',
  learning_objectives TEXT[] NOT NULL DEFAULT '{}',
  evaluation_modalities JSONB NOT NULL DEFAULT '{}'::jsonb,
  certification_info TEXT NOT NULL,
  financing_info TEXT,
  faq JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  status course_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_courses_slug ON courses(slug);
CREATE INDEX idx_courses_code ON courses(code);

CREATE TYPE session_status AS ENUM ('scheduled', 'open', 'full', 'closed', 'completed', 'cancelled');

CREATE TABLE course_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  instructor_id UUID REFERENCES instructors(id) ON DELETE SET NULL,
  label TEXT NOT NULL,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  timezone TEXT NOT NULL DEFAULT 'Africa/Ouagadougou',
  modality course_modality NOT NULL DEFAULT 'Hybride',
  location_or_link TEXT,
  max_seats INTEGER CHECK (max_seats IS NULL OR max_seats > 0),
  seats_taken INTEGER NOT NULL DEFAULT 0 CHECK (seats_taken >= 0),
  status session_status NOT NULL DEFAULT 'open',
  practical_info TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE chapters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  objectives TEXT[] NOT NULL DEFAULT '{}',
  estimated_duration TEXT,
  position INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  summary TEXT,
  content_markdown TEXT NOT NULL,
  video_url TEXT,
  resources JSONB NOT NULL DEFAULT '[]'::jsonb,
  exercise_instructions TEXT,
  duration_minutes INTEGER DEFAULT 30,
  position INTEGER NOT NULL DEFAULT 1,
  is_preview BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. INSCRIPTIONS ACADEMY, COMMANDES, PAIEMENTS, WEBINAIRES & BIBLIOTHÈQUE
-- ----------------------------------------------------------------------------
CREATE TYPE order_status AS ENUM ('pending', 'paid', 'failed', 'cancelled', 'refunded');
CREATE TYPE payment_status AS ENUM ('pending', 'processing', 'succeeded', 'failed', 'cancelled', 'expired', 'refunded');
CREATE TYPE enrollment_status AS ENUM ('pending_payment', 'active', 'completed', 'cancelled');
CREATE TYPE ohta_exam_status AS ENUM ('not_registered', 'registered', 'passed', 'failed');

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference TEXT UNIQUE NOT NULL,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  item_type TEXT NOT NULL CHECK (item_type IN ('course', 'webinar')),
  course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  session_id UUID REFERENCES course_sessions(id) ON DELETE SET NULL,
  webinar_id UUID,
  amount_xof INTEGER NOT NULL CHECK (amount_xof >= 0),
  currency TEXT NOT NULL DEFAULT 'XOF',
  status order_status NOT NULL DEFAULT 'pending',
  customer_phone TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  provider TEXT NOT NULL DEFAULT 'orange_money_bf',
  provider_mode TEXT NOT NULL DEFAULT 'sandbox' CHECK (provider_mode IN ('sandbox', 'production')),
  transaction_ref TEXT UNIQUE NOT NULL,
  provider_tx_id TEXT UNIQUE,
  amount_xof INTEGER NOT NULL CHECK (amount_xof >= 0),
  currency TEXT NOT NULL DEFAULT 'XOF',
  payer_phone TEXT,
  status payment_status NOT NULL DEFAULT 'pending',
  receipt_number TEXT UNIQUE,
  confirmed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
  session_id UUID REFERENCES course_sessions(id) ON DELETE SET NULL,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  status enrollment_status NOT NULL DEFAULT 'pending_payment',
  progress_percent INTEGER NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  completed_lesson_ids UUID[] NOT NULL DEFAULT '{}',
  ohta_exam_status ohta_exam_status NOT NULL DEFAULT 'not_registered',
  ohta_official_cert_ref TEXT,
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  activated_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, course_id)
);

CREATE TABLE webinars (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  topic TEXT NOT NULL,
  speaker_name TEXT NOT NULL,
  speaker_title TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  timezone TEXT NOT NULL DEFAULT 'Africa/Ouagadougou',
  duration_minutes INTEGER NOT NULL DEFAULT 90,
  max_capacity INTEGER,
  seats_taken INTEGER NOT NULL DEFAULT 0,
  is_free BOOLEAN NOT NULL DEFAULT TRUE,
  price_xof INTEGER NOT NULL DEFAULT 0 CHECK (price_xof >= 0),
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'completed', 'cancelled')),
  meeting_url TEXT NOT NULL,
  replay_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE webinar_registrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  webinar_id UUID NOT NULL REFERENCES webinars(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('pending_payment', 'confirmed', 'cancelled')),
  attended BOOLEAN NOT NULL DEFAULT FALSE,
  registered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(webinar_id, user_id)
);

CREATE TYPE resource_access_level AS ENUM (
  'public',
  'authenticated',
  'enrolled_course',
  'paid_resource',
  'admin_or_instructor'
);

CREATE TABLE library_resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  author_or_organization TEXT NOT NULL,
  published_date TEXT,
  keywords TEXT[] NOT NULL DEFAULT '{}',
  language TEXT NOT NULL DEFAULT 'Français',
  file_or_link_url TEXT NOT NULL,
  file_size_label TEXT DEFAULT 'PDF',
  access_level resource_access_level NOT NULL DEFAULT 'public',
  required_course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  download_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7. CONTENUS ÉDITORIAUX, CONFIGURATION GLOBALE & JOURNAL D'AUDIT
-- ----------------------------------------------------------------------------
CREATE TABLE news_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Hygiène Industrielle',
  author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  cover_image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE site_settings (
  id TEXT PRIMARY KEY DEFAULT 'global',
  company_name TEXT NOT NULL DEFAULT 'EHS LYNX AFRIK SARL',
  us_parent_company TEXT NOT NULL DEFAULT 'EHS LYNX LLC (USA)',
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  address_physical TEXT NOT NULL DEFAULT 'Rue Bito, Ouaga 2000, Secteur 15, Ouagadougou, Burkina Faso',
  address_postal TEXT NOT NULL DEFAULT '02 BP 5922 Ouagadougou 02, Burkina Faso',
  contact_email TEXT NOT NULL DEFAULT 'info@ehslynx.com',
  contact_phone_bf TEXT NOT NULL DEFAULT '+226 05 18 18 81',
  contact_phone_int TEXT NOT NULL DEFAULT '+1 646 269 8937',
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  actor_email TEXT,
  actor_role TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
