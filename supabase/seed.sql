-- ============================================================================
-- EHS LYNX AFRIK — SEED INITIAL (SUPABASE POSTGRESQL)
-- ============================================================================

INSERT INTO site_settings (
  id,
  company_name,
  us_parent_company,
  hero_title,
  hero_subtitle,
  address_physical,
  address_postal,
  contact_email,
  contact_phone_bf,
  contact_phone_int,
  social_links
) VALUES (
  'global',
  'EHS LYNX AFRIK SARL',
  'EHS LYNX LLC (USA)',
  'L''Excellence Internationale en Hygiène Industrielle, Métrologie & Santé Environnementale en Afrique',
  'Branche africaine du cabinet américain EHS LYNX LLC • Premier et unique centre de formation agréé OHTA (iCertOHTA) en Afrique francophone • Distributeur officiel d''équipements de métrologie et réseau de laboratoires accrédités aux USA.',
  'Rue Bito, Ouaga 2000, Secteur 15, Ouagadougou, Burkina Faso',
  '02 BP 5922 Ouagadougou 02, Burkina Faso',
  'info@ehslynx.com',
  '+226 05 18 18 81',
  '+1 646 269 8937',
  '{"facebook":"https://facebook.com/ehslynxafrik","linkedin":"https://linkedin.com/company/ehs-lynx-afrik","twitter":"https://x.com/ehslynxafrik","youtube":"https://youtube.com/@ehslynxafrik"}'::jsonb
) ON CONFLICT (id) DO NOTHING;

INSERT INTO catalog_categories (name, slug, legacy_wp_slug, description, icon_name, display_order) VALUES
  ('Bruit & Acoustique', 'bruit', 'bruit', 'Sonomètres de classe 1 & 2, dosimètres acoustiques individuels sans fil, stations outdoor et calibrateurs.', 'Volume2', 1),
  ('Ambiances thermiques', 'ambiances-thermiques', 'ambiances-thermiques', 'Stations de stress thermique WBGT, moniteurs QUESTemp et bracelets biométriques connectés SlateSafety.', 'ThermometerSun', 2),
  ('Vibrations', 'vibrations', 'vibrations', 'Analyseurs de vibrations corporelles (corps entier et main-bras ISO 2631 / ISO 5349) et surveillance sismique.', 'Activity', 3),
  ('Rayonnements non ionisants', 'rayonnements-non-ionisant', 'rayonnements-non-ionisant', 'Exposimètres individuels WaveMon et stations de surveillance continue des champs électromagnétiques MonitEM.', 'Radio', 4),
  ('Rayonnements ionisants', 'rayonnements-ionisant', 'rayonnements-ionisant', 'Radiamètres alpha/bêta/gamma/X palmRAD, identificateurs d''isotopes SAMpack et moniteurs continus de Radon.', 'Radiation', 5),
  ('Luminance & Éclairage', 'luminance', 'luminance', 'Luxmètres de précision, chromamètres LED et radiomètres UV multi-bandes (UVA, UVB, UVC).', 'Sun', 6),
  ('Polluants dans l''air', 'polluants-dans-lair', 'polluants-dans-lair', 'Pompes de prélèvement GilAir/SKC, détecteurs multigaz et PID COV, analyseurs FTIR Gasmet et compteurs de particules.', 'Wind', 7),
  ('Qualité de l''environnement intérieur (QEI)', 'qualite-environnement-interieur', 'controle-de-la-qualite-et-du-confort-de-lenvironnement-interieur', 'Moniteurs QEI Q-Trak-XP, stations modulaires OmniTrak, anémomètres VelociCalc et tests de ventilation.', 'Building2', 8),
  ('Essais d''ajustement (Fit-Testing DPR)', 'essais-ajustement-fit-testing', 'essais-dajustement-ou-fit-testing-des-dispositifs-de-protection-respiratoire', 'Systèmes quantitatifs CNC PortaCount, PNC sans consommables QuantiFit2 / AeroFit, AccuFIT 9000 PRO et kits qualitatifs.', 'ShieldCheck', 9),
  ('Analyseurs des métaux (XRF)', 'analyseurs-des-metaux', 'analyseurs-des-metaux', 'Spectromètres de fluorescence X (XRF) portables pour le dosage rapide des métaux lourds dans les sols, filtres et alliages.', 'Microscope', 10),
  ('Accessoires & Étalonnage', 'accessoires', 'accessoires', 'Calibrateurs primaires de débit d''air, cassettes de prélèvement certifiées, cyclones, sacs Tedlar et stations de calibration.', 'Wrench', 11)
ON CONFLICT (slug) DO NOTHING;
