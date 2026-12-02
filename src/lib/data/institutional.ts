import type { InstitutionalService, NewsArticle } from '@/types/domain';

export const SITE_INFO = {
  companyName: 'EHS LYNX AFRIK SARL',
  parentCompany: 'EHS LYNX LLC (USA)',
  tagline: 'Hygiène Industrielle, Métrologie & Santé Environnementale',
  addressPhysical: 'Rue Bito, Ouaga 2000, Secteur 15, Ouagadougou, Burkina Faso',
  addressPostal: '02 BP 5922 Ouagadougou 02, Burkina Faso',
  email: 'info@ehslynx.com',
  phoneBf: '+226 05 18 18 81',
  phoneInt: '+1 646 269 8937',
  whatsappBf: '22605181881',
  whatsappInt: '16462698937',
  countriesCovered: [
    'Burkina Faso',
    "Côte d'Ivoire",
    'Sénégal',
    'Mali',
    'Guinée',
    'Niger',
    'Bénin',
    'Togo',
  ],
  vision:
    "Devenir un pôle d'excellence en hygiène industrielle et en recherche en santé publique environnementale sur le continent africain.",
  mission:
    "Accompagner les entreprises et organisations dans leurs démarches de prévention des maladies professionnelles, de promotion du bien-être des travailleurs et de leurs communautés, ainsi que de protection de l'environnement, grâce à des méthodes et technologies innovantes pour l'évaluation des risques d'expositions professionnelles.",
  presentationText:
    'EHS LYNX AFRIK (EHS LYNX AFRIK SARL) est la branche africaine du cabinet international d’études et d’expertises EHS LYNX LLC, agréé en hygiène industrielle (hygiène du travail) et en hygiène environnementale aux États-Unis d’Amérique. Pionnier et leader en Afrique, nous sommes spécialisés dans l’évaluation des risques d’exposition en milieu de travail et dans l’environnement communautaire, la formation en hygiène du travail, ainsi que la distribution d’instruments de métrologie pour les expositions professionnelles et communautaires. Notre mission est d’assister les entreprises et organisations locales dans leur démarche de prévention des risques professionnels en conformité aux exigences légales et réglementaires, tout en améliorant leur compétitivité à l’échelle internationale.',
};

export const CLIENT_SECTORS = [
  {
    name: 'Mines & BTP',
    description: 'Mines à ciel ouvert, souterraines, carrières et grands chantiers',
    icon: 'HardHat',
  },
  {
    name: 'Industrie Générale',
    description: 'Manufacture, cimenteries, énergie, pétrole & gaz',
    icon: 'Factory',
  },
  {
    name: 'Institutions gouvernementales & ONG',
    description: 'Ministères, agences de régulation et organisations internationales',
    icon: 'Landmark',
  },
  {
    name: 'Banque, Finance & Commerce',
    description: 'Sièges sociaux, tours de bureaux et qualité de l’air intérieur',
    icon: 'Building2',
  },
  {
    name: 'Transports & Logistique',
    description: 'Aéroports, ports, ferroviaire et transport routier',
    icon: 'Truck',
  },
  {
    name: 'Télécoms',
    description: 'Exposition aux champs électromagnétiques et pylônes',
    icon: 'Radio',
  },
  {
    name: 'Services de santé',
    description: 'Hôpitaux, laboratoires P3/P4, gestion des déchets biomédicaux',
    icon: 'Stethoscope',
  },
  {
    name: 'Culture & Loisirs',
    description: 'Établissements recevant du public et confort acoustique/thermique',
    icon: 'Globe',
  },
];

export const INSTITUTIONAL_PARTNERS = [
  {
    name: 'OHTA',
    fullName: 'Occupational Hygiene Training Association (UK)',
    role: 'Organisme d’accréditation iCertOHTA — EHS LYNX AFRIK est le 1er et unique centre agréé en Afrique francophone',
    logo: '/images/logo-ohta.png',
  },
  {
    name: 'Cirrus Research',
    fullName: 'Cirrus Research plc',
    role: 'Solutions acoustiques et métrologie du bruit industriel',
    logo: '',
  },
  {
    name: 'OHC Services',
    fullName: 'Occupational Hygiene Consulting Services',
    role: 'Partenaire d’expertise internationale en santé au travail',
    logo: '',
  },
  {
    name: 'Best Expertise Group',
    fullName: 'Best Expertise Group',
    role: 'Réseau international de développement durable & QHSE',
    logo: '',
  },
  {
    name: 'CISSE / PREVENT / Sanyago',
    fullName: 'Partenaires SST & Prévention',
    role: 'Collaboration régionale en santé et sécurité au travail',
    logo: '',
  },
];

export const INSTITUTIONAL_SERVICES: InstitutionalService[] = [
  {
    id: 'srv-hygiene-industrielle',
    slug: 'hygiene-industrielle',
    title: 'Hygiène industrielle',
    shortTitle: 'Hygiène industrielle',
    tagline: 'Anticipation, reconnaissance, évaluation et maîtrise des risques professionnels',
    summary:
      'Évaluation scientifique des expositions chimiques, physiques et biologiques sur les lieux de travail selon les référentiels AIHA, NIOSH, OSHA et ISO.',
    aihaDefinition:
      "« La science et l'art consacrés à l'anticipation, à la reconnaissance, à l'évaluation, à la maîtrise et à la confirmation de la protection contre les facteurs environnementaux ou stresseurs survenant dans le lieu de travail ou à partir de celui-ci, qui peuvent provoquer des maladies, une altération de la santé et du bien-être, ou un inconfort significatif chez les travailleurs ou parmi les citoyens de la communauté. » (AIHA)",
    fullDescription:
      'Nous concevons et déployons des programmes complets d’hygiène industrielle adaptés aux réalités minières, industrielles et tertiaires en Afrique : cartographie des expositions, campagnes de mesurage de précision, fit-testing quantitatif des masques respiratoires et plans d’action correctifs hiérarchisés.',
    deliverables: [
      'Évaluation des risques chimiques (gaz, vapeurs, poussières, silice cristalline, métaux lourds)',
      'Métrologie des risques physiques (bruit, ambiances thermiques WBGT, vibrations, rayonnements, éclairage)',
      'Stratégies d’échantillonnage et groupes d’exposition homogène (GEH)',
      'Essais d’ajustement quantitatifs (Fit-Testing) des dispositifs de protection respiratoire (DPR)',
      'Élaboration et mise en œuvre opérationnelle de programmes d’hygiène industrielle',
    ],
    standards: ['AIHA', 'OSHA 29 CFR 1910', 'NIOSH', 'ISO 45001', 'EN 689'],
    sectors: ['Mines & Carrières', 'Pétrole & Gaz', 'Industrie manufacturière', 'BTP'],
    iconName: 'ShieldCheck',
  },
  {
    id: 'srv-hygiene-environnementale',
    slug: 'hygiene-environnementale',
    title: 'Hygiène environnementale',
    shortTitle: 'Hygiène environnementale',
    tagline: 'Surveillance des milieux et protection de la santé communautaire',
    summary:
      'Évaluation, correction et contrôle des facteurs physiques, chimiques et biologiques de l’environnement externe affectant les communautés riveraines.',
    fullDescription:
      'Branche essentielle de la santé publique, notre pôle d’hygiène environnementale accompagne les exploitants industriels et les collectivités dans la surveillance des compartiments air, eau, sol et alimentation ainsi que dans la gestion sécurisée des déchets.',
    deliverables: [
      'Suivi et analyse des expositions communautaires (air ambiant, eau, sol, chaîne alimentaire)',
      'Surveillance des polluants atmosphériques et nuisances physiques (bruit environnemental, CEM)',
      'Surveillance de la qualité et de la pollution des eaux de surface et souterraines',
      'Plans de gestion des déchets urbains, industriels dangereux et biomédicaux',
    ],
    standards: ['OMS / WHO', 'US EPA', 'ISO 14001', 'Normes nationales environnementales'],
    sectors: ['Mines', 'Collectivités territoriales', 'Agro-industrie', 'Établissements de santé'],
    iconName: 'Leaf',
  },
  {
    id: 'srv-qei',
    slug: 'qualite-de-lenvironnement-interieur',
    title: "Qualité de l'environnement intérieur (QEI)",
    shortTitle: "Qualité de l'environnement interne",
    tagline: 'Air intérieur, ventilation HVAC et confort des espaces bâtis',
    summary:
      'Diagnostic des bâtiments administratifs, hospitaliers et commerciaux contre le syndrome du bâtiment malsain et optimisation du confort des occupants.',
    fullDescription:
      'Nous réalisons des investigations méthodologiques complètes (enquêtes occupants, inspection des systèmes HVAC, prélèvements et monitoring continu) pour identifier COV, moisissures, bioaérosols, CO/CO2, particules fines et radon.',
    deliverables: [
      'Identification des sources de pollution intérieure (COV, moisissures, CO2, CO, PM2.5, radon)',
      'Investigation du syndrome du bâtiment malsain (Sick Building Syndrome)',
      'Audit et équilibrage des systèmes de ventilation (HVAC)',
      'Contrôle du confort thermique, hygrométrique, acoustique et lumineux',
    ],
    standards: ['ASHRAE 62.1 / 55', 'US EPA IAQ', 'ISO 16000'],
    sectors: ['Banques & Sièges sociaux', 'Hôpitaux & Cliniques', 'Ambassades & ONG', 'Hôtellerie'],
    iconName: 'Building2',
  },
  {
    id: 'srv-recherche-sante-publique',
    slug: 'recherche-en-sante-publique-environnementale',
    title: 'Recherche en santé publique environnementale',
    shortTitle: 'Recherche en santé publique',
    tagline: 'QMRA, QCRA, épidémiologie et contaminants émergents (PFAS)',
    summary:
      'Études scientifiques avancées d’évaluation quantitative des risques microbiens et chimiques et investigations épidémiologiques en Afrique.',
    fullDescription:
      'Nos chercheurs (CPH, CIH, toxicologues) mènent des études rigoureuses d’investigation des expositions professionnelles et communautaires ainsi que l’évaluation des contaminants émergents comme les PFAS et métaux lourds.',
    deliverables: [
      'QMRA — Analyse quantitative des risques microbiens',
      'QCRA — Analyse quantitative des risques chimiques',
      'Études épidémiologiques des expositions environnementales et professionnelles',
      'Évaluation des contaminants émergents (PFAS, perturbateurs endocriniens, métaux)',
    ],
    standards: ['US EPA Risk Assessment', 'OMS QMRA', 'Protocoles épidémiologiques internationaux'],
    sectors: [
      'Organismes internationaux',
      'Ministères de la Santé',
      'Universités',
      'Grands groupes miniers',
    ],
    iconName: 'Microscope',
  },
  {
    id: 'srv-systemes-integres',
    slug: 'management-des-systemes-integres',
    title: 'Management des systèmes intégrés (QHSE)',
    shortTitle: 'Management des systèmes intégrés',
    tagline: 'Audits, conformité réglementaire, ISO 45001, 14001, 9001, RSE & EIES',
    summary:
      'Conseil, accompagnement à la certification, études d’impact environnemental et social (EIES), plans d’urgence et biosécurité.',
    fullDescription:
      'Nous aidons les organisations à structurer leurs systèmes de management intégrés QHSE et ESG en conformité avec les exigences légales nationales, les standards OSHA et les normes ISO internationales.',
    deliverables: [
      'Accompagnement ISO 45001:2018 (SST), ISO 14001:2015 (SME), ISO 9001:2015 (SMQ), ISO 26000 (RSE/ESG)',
      'Audits de conformité légale nationale et OSHA',
      'Évaluations environnementales de site (Phase 1 & Phase 2) et EIES',
      'Plans d’urgence (POI), programmes de biosécurité/biosûreté et enquêtes accidents',
    ],
    standards: ['ISO 45001:2018', 'ISO 14001:2015', 'ISO 9001:2015', 'ISO 26000', 'OSHA'],
    sectors: ['Toutes industries', 'Mines', 'Énergie', 'Institutions financières'],
    iconName: 'Award',
  },
  {
    id: 'srv-distribution-metrologie',
    slug: 'distribution-dequipements-de-metrologie',
    title: "Distribution d'équipements de métrologie",
    shortTitle: 'Distribution de métrologie',
    tagline: 'Vente, location, étalonnage et support technique d’instruments certifiés',
    summary:
      'Fourniture officielle d’instruments de pointe (SVANTEK, Sensidyne, OHD, SlateSafety, TSI, Gasmet, WaveControl, SKC, Bruker) avec accompagnement métrologique.',
    fullDescription:
      'EHS LYNX AFRIK met à disposition des entreprises africaines les meilleures technologies mondiales de métrologie couvrant 11 domaines : bruit, chaleur, vibrations, rayonnements, lumière, gaz/poussières, QEI, fit-testing, analyseurs XRF et accessoires.',
    deliverables: [
      'Vente et livraison clé en main sur l’ensemble de l’Afrique de l’Ouest et centrale',
      'Location d’équipements pour campagnes ponctuelles et arrêts techniques',
      'Vérification, étalonnage et formation à la prise en main sur site',
      'Fourniture de consommables et médias d’échantillonnage (cassettes, tubes réactifs)',
    ],
    standards: ['CEI 61672', 'ISO 8041', 'ISO 13137', 'OSHA 1910.134', 'Traçabilité NIST'],
    sectors: ['Mines', 'BTP', 'Laboratoires', 'Bureaux d’études HSE'],
    iconName: 'Gauge',
  },
  {
    id: 'srv-analyse-toxicologique',
    slug: 'analyse-toxicologique-des-medias-environnementaux',
    title: 'Analyse toxicologique des médias environnementaux',
    shortTitle: 'Analyse toxicologique',
    tagline: 'Réseau de laboratoires accrédités aux USA (AIHA-LAP / ISO 17025)',
    summary:
      'Dosage de précision des composés organiques et inorganiques dans l’air des lieux de travail, l’eau et les sols via nos laboratoires partenaires américains.',
    fullDescription:
      "L'Afrique subsaharienne dispose de très peu de laboratoires accrédités capables de délivrer des analyses toxicologiques normées (NIOSH, OSHA, EPA). Grâce à son réseau de laboratoires accrédités aux États-Unis, EHS LYNX AFRIK gère l'intégralité de la chaîne : médias d'échantillonnage certifiés, logistique d'expédition sécurisée, analyses de laboratoire et interprétation hygiénique.",
    deliverables: [
      'Analyses organiques (COV, hydrocarbures, pesticides, solvants) et inorganiques (métaux lourds, silice, amiante)',
      'Matrices couvertes : air des lieux de travail, eau, sol et matrices biologiques',
      'Fourniture des médias certifiés et logistique chaîne du froid vers les USA',
      'Interprétation réglementaire des résultats par un Hygiéniste Industriel Certifié (CIH)',
    ],
    standards: ['AIHA-LAP', 'ISO/CEI 17025', 'Méthodes NIOSH / OSHA / US EPA'],
    sectors: ['Mines', 'Pétrole & Chimie', 'Agro-industrie', 'Cabinets d’études'],
    iconName: 'FlaskConical',
  },
  {
    id: 'srv-cours-formations',
    slug: 'cours-et-formations',
    title: 'Cours et formations — LYNX Academy',
    shortTitle: 'Cours et formations',
    tagline: 'Premier centre agréé OHTA (iCertOHTA) en Afrique francophone',
    summary:
      'Formations certifiantes OHTA en français, ateliers pratiques de métrologie, webinaires techniques et bibliothèque réglementaire SST accessible 24/7.',
    fullDescription:
      'LYNX Academy forme la nouvelle génération d’hygiénistes industriels et de préventeurs SST en Afrique francophone : cursus officiel iCertOHTA (modules OHTA 201 à 507), formations intra-entreprise et recyclages réglementaires.',
    deliverables: [
      'Cursus officiel iCertOHTA en français (OHTA 201, 501, 502, 503, 504, 505, 506, 507)',
      'Formations sur mesure sur site (intra-entreprise) et Live Online',
      'Webinaires mensuels de veille et recyclage technique',
      'Bibliothèque numérique SST (Code du travail BF, recueils réglementaires)',
    ],
    standards: ['OHTA (UK)', 'iCertOHTA', 'BOHS'],
    sectors: ['Professionnels HSE', 'Médecins du travail', 'Ingénieurs mines & industrie'],
    iconName: 'GraduationCap',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    slug: 'ehs-lynx-afrik-premier-centre-ohta-afrique-francophone',
    title: 'EHS LYNX AFRIK : Premier centre agréé OHTA en Afrique francophone',
    excerpt:
      'Les professionnels HSE d’Afrique de l’Ouest accèdent désormais au cursus international iCertOHTA intégralement en français.',
    content:
      'Reconnu officiellement par l’Occupational Hygiene Training Association (OHTA, Royaume-Uni), EHS LYNX AFRIK déploie les 8 modules fondamentaux et intermédiaires menant à la qualification internationale iCertOHTA au Burkina Faso, en Côte d’Ivoire, au Sénégal, au Mali, en Guinée et en ligne.',
    category: 'LYNX Academy',
    publishedAt: '2026-10-15',
  },
  {
    id: 'news-2',
    slug: 'analyses-toxicologiques-laboratoires-accredises-usa',
    title:
      'Analyses toxicologiques normées : un pont direct vers les laboratoires accrédités aux USA',
    excerpt:
      'Comment lever l’absence de laboratoires accrédités AIHA-LAP en Afrique de l’Ouest pour vos dosages de silice, métaux lourds et COV.',
    content:
      'En s’appuyant sur son cabinet mère EHS LYNX LLC aux États-Unis, EHS LYNX AFRIK assure la fourniture des cassettes et tubes certifiés, le transport sécurisé des échantillons et la restitution de rapports d’analyse conformes aux méthodes NIOSH et OSHA.',
    category: 'Laboratoire & Métrologie',
    publishedAt: '2026-09-28',
  },
  {
    id: 'news-3',
    slug: 'prevention-stress-thermique-mines-sahel',
    title: 'Prévention du stress thermique dans les mines sahéliennes avec SlateSafety BAND V2',
    excerpt:
      'Surveillance physiologique en temps réel de la fréquence cardiaque et de la contrainte thermique sous fortes chaleurs.',
    content:
      'Les chantiers miniers et BTP en Afrique de l’Ouest exposent les travailleurs à des indices WBGT critiques. L’association des stations QUESTemp° et des bracelets connectés SlateSafety BAND V2 permet une alerte précoce avant tout coup de chaleur.',
    category: 'Innovation HSE',
    publishedAt: '2026-09-10',
  },
];
