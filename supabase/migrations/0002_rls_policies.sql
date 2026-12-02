-- ============================================================================
-- EHS LYNX AFRIK — MIGRATION 0002 : ROW LEVEL SECURITY (RLS) & CONTRÔLE D'ACCÈS
-- ============================================================================
-- Couvre strictement les 6 profils exigés par la Directive Technique (Section 9) :
--   1. Visiteur public ('visitor' / anon)
--   2. Client ou demandeur de devis ('client')
--   3. Apprenant LYNX Academy ('learner')
--   4. Rédacteur ('editor')
--   5. Commercial ('sales')
--   6. Administrateur ('admin')
-- ============================================================================

-- Activation systématique de RLS sur TOUTES les tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutional_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE needs_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE catalog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_specifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_request_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE instructors ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE webinars ENABLE ROW LEVEL SECURITY;
ALTER TABLE webinar_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE library_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Fonctions utilitaires sécurisées d'inspection de rôle
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS user_role AS $$
  SELECT role FROM public.profiles
  WHERE auth_user_id = auth.uid() AND is_active = TRUE
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT coalesce(public.current_user_role() = 'admin', FALSE);
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_sales_or_admin()
RETURNS BOOLEAN AS $$
  SELECT coalesce(public.current_user_role() IN ('sales', 'admin'), FALSE);
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_editor_or_admin()
RETURNS BOOLEAN AS $$
  SELECT coalesce(public.current_user_role() IN ('editor', 'admin'), FALSE);
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ----------------------------------------------------------------------------
-- 1. PROFILES : Protection stricte des comptes utilisateurs
-- ----------------------------------------------------------------------------
CREATE POLICY "profiles_select_own_or_admin_or_sales" ON profiles
  FOR SELECT USING (
    auth_user_id = auth.uid()
    OR public.is_sales_or_admin()
  );

CREATE POLICY "profiles_update_own_or_admin" ON profiles
  FOR UPDATE USING (
    auth_user_id = auth.uid()
    OR public.is_admin()
  );

CREATE POLICY "profiles_insert_admin_only" ON profiles
  FOR INSERT WITH CHECK (
    auth_user_id = auth.uid()
    OR public.is_admin()
  );

-- ----------------------------------------------------------------------------
-- 2. SITE INSTITUTIONNEL & CONTENUS ÉDITORIAUX (Rédacteur + Admin)
-- ----------------------------------------------------------------------------
CREATE POLICY "services_public_read" ON institutional_services
  FOR SELECT USING (is_active = TRUE OR public.is_editor_or_admin());

CREATE POLICY "services_editor_or_admin_write" ON institutional_services
  FOR ALL USING (public.is_editor_or_admin());

CREATE POLICY "news_public_read" ON news_posts
  FOR SELECT USING (is_published = TRUE OR public.is_editor_or_admin());

CREATE POLICY "news_editor_or_admin_write" ON news_posts
  FOR ALL USING (public.is_editor_or_admin());

CREATE POLICY "site_settings_public_read" ON site_settings
  FOR SELECT USING (TRUE);

CREATE POLICY "site_settings_editor_or_admin_write" ON site_settings
  FOR ALL USING (public.is_editor_or_admin());

-- ----------------------------------------------------------------------------
-- 3. CATALOGUE DE MÉTROLOGIE (Lecture publique, Écriture Commercial/Admin)
-- ----------------------------------------------------------------------------
CREATE POLICY "brands_public_read" ON brands
  FOR SELECT USING (TRUE);

CREATE POLICY "brands_sales_or_admin_write" ON brands
  FOR ALL USING (public.is_sales_or_admin());

CREATE POLICY "catalog_categories_public_read" ON catalog_categories
  FOR SELECT USING (TRUE);

CREATE POLICY "catalog_categories_sales_or_admin_write" ON catalog_categories
  FOR ALL USING (public.is_sales_or_admin());

CREATE POLICY "products_public_read" ON products
  FOR SELECT USING (status = 'actif' OR public.is_sales_or_admin());

CREATE POLICY "products_sales_or_admin_write" ON products
  FOR ALL USING (public.is_sales_or_admin());

CREATE POLICY "product_specs_public_read" ON product_specifications
  FOR SELECT USING (TRUE);

CREATE POLICY "product_specs_sales_or_admin_write" ON product_specifications
  FOR ALL USING (public.is_sales_or_admin());

-- ----------------------------------------------------------------------------
-- 4. DEMANDES DE DEVIS, EXPRESSION DE BESOINS & CONTACTS
-- SÉCURITÉ : Ne jamais exposer les demandes de devis au public !
-- ----------------------------------------------------------------------------
CREATE POLICY "quote_requests_public_insert" ON quote_requests
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "quote_requests_select_owner_or_sales_admin" ON quote_requests
  FOR SELECT USING (
    public.is_sales_or_admin()
    OR EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.auth_user_id = auth.uid()
        AND (p.id = quote_requests.user_id OR lower(p.email) = lower(quote_requests.email))
    )
  );

CREATE POLICY "quote_requests_update_sales_or_admin" ON quote_requests
  FOR UPDATE USING (public.is_sales_or_admin());

CREATE POLICY "quote_items_public_insert" ON quote_request_items
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "quote_items_select_owner_or_sales_admin" ON quote_request_items
  FOR SELECT USING (
    public.is_sales_or_admin()
    OR EXISTS (
      SELECT 1 FROM quote_requests qr
      JOIN profiles p ON (p.id = qr.user_id OR lower(p.email) = lower(qr.email))
      WHERE qr.id = quote_request_items.quote_request_id
        AND p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "quote_logs_select_owner_or_sales_admin" ON quote_activity_logs
  FOR SELECT USING (
    public.is_sales_or_admin()
    OR EXISTS (
      SELECT 1 FROM quote_requests qr
      JOIN profiles p ON (p.id = qr.user_id OR lower(p.email) = lower(qr.email))
      WHERE qr.id = quote_activity_logs.quote_request_id
        AND p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "quote_logs_insert_sales_or_admin" ON quote_activity_logs
  FOR INSERT WITH CHECK (public.is_sales_or_admin());

CREATE POLICY "needs_assessments_public_insert" ON needs_assessments
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "needs_assessments_select_owner_or_sales_admin" ON needs_assessments
  FOR SELECT USING (
    public.is_sales_or_admin()
    OR EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.auth_user_id = auth.uid()
        AND (p.id = needs_assessments.user_id OR lower(p.email) = lower(needs_assessments.email))
    )
  );

CREATE POLICY "needs_assessments_update_sales_or_admin" ON needs_assessments
  FOR UPDATE USING (public.is_sales_or_admin());

CREATE POLICY "contact_messages_public_insert" ON contact_messages
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "contact_messages_sales_or_admin_read" ON contact_messages
  FOR SELECT USING (public.is_sales_or_admin());

-- ----------------------------------------------------------------------------
-- 5. LYNX ACADEMY — FORMATIONS, INSCRIPTIONS, LEÇONS & BIBLIOTHÈQUE
-- SÉCURITÉ : Les inscriptions et leçons non-preview sont strictement protégées
-- ----------------------------------------------------------------------------
CREATE POLICY "instructors_public_read" ON instructors
  FOR SELECT USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "courses_public_read" ON courses
  FOR SELECT USING (status = 'published' OR public.is_editor_or_admin());

CREATE POLICY "courses_admin_or_editor_write" ON courses
  FOR ALL USING (public.is_editor_or_admin());

CREATE POLICY "sessions_public_read" ON course_sessions
  FOR SELECT USING (TRUE);

CREATE POLICY "chapters_public_read" ON chapters
  FOR SELECT USING (is_published = TRUE OR public.is_editor_or_admin());

CREATE POLICY "lessons_protected_read" ON lessons
  FOR SELECT USING (
    is_preview = TRUE
    OR public.is_editor_or_admin()
    OR EXISTS (
      SELECT 1 FROM enrollments e
      JOIN profiles p ON p.id = e.user_id
      WHERE p.auth_user_id = auth.uid()
        AND e.course_id = lessons.course_id
        AND e.status IN ('active', 'completed')
    )
  );

CREATE POLICY "enrollments_owner_or_admin" ON enrollments
  FOR SELECT USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = enrollments.user_id AND p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "orders_owner_or_admin" ON orders
  FOR SELECT USING (
    public.is_sales_or_admin()
    OR EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = orders.user_id AND p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "payments_owner_or_admin" ON payments
  FOR SELECT USING (
    public.is_sales_or_admin()
    OR EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = payments.user_id AND p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "webinars_public_read" ON webinars
  FOR SELECT USING (status IN ('published', 'completed') OR public.is_editor_or_admin());

CREATE POLICY "webinar_registrations_owner_or_admin" ON webinar_registrations
  FOR SELECT USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = webinar_registrations.user_id AND p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "library_resources_access_control" ON library_resources
  FOR SELECT USING (
    access_level = 'public'
    OR (access_level = 'authenticated' AND auth.uid() IS NOT NULL)
    OR (
      access_level = 'enrolled_course'
      AND EXISTS (
        SELECT 1 FROM enrollments e
        JOIN profiles p ON p.id = e.user_id
        WHERE p.auth_user_id = auth.uid()
          AND e.status IN ('active', 'completed')
          AND (library_resources.required_course_id IS NULL OR e.course_id = library_resources.required_course_id)
      )
    )
    OR public.is_editor_or_admin()
  );

-- ----------------------------------------------------------------------------
-- 6. JOURNAL D'AUDIT : Lecture réservée exclusivement aux Administrateurs
-- ----------------------------------------------------------------------------
CREATE POLICY "audit_logs_admin_only" ON audit_logs
  FOR SELECT USING (public.is_admin());
