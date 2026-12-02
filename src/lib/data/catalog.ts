import type { Brand, CatalogCategory, Product } from '@/types/domain';

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: 'cat-bruit',
    name: 'Bruit & Acoustique',
    slug: 'bruit',
    legacyWpSlug: 'bruit',
    description:
      'Sonomètres de classe 1 & 2, dosimètres individuels sans fil, stations outdoor et calibrateurs.',
    iconName: 'Volume2',
    displayOrder: 1,
  },
  {
    id: 'cat-ambiances-thermiques',
    name: 'Ambiances thermiques',
    slug: 'ambiances-thermiques',
    legacyWpSlug: 'ambiances-thermiques',
    description:
      'Stations WBGT Heat Shield, systèmes QUESTemp° et bracelets biométriques SlateSafety.',
    iconName: 'ThermometerSun',
    displayOrder: 2,
  },
  {
    id: 'cat-vibrations',
    name: 'Vibrations',
    slug: 'vibrations',
    legacyWpSlug: 'vibrations',
    description:
      'Analyseurs de vibrations corps entier et main-bras (ISO 2631 / ISO 5349), terminaux de chantier.',
    iconName: 'Activity',
    displayOrder: 3,
  },
  {
    id: 'cat-rayonnements-non-ionisant',
    name: 'Rayonnements non ionisants',
    slug: 'rayonnements-non-ionisant',
    legacyWpSlug: 'rayonnements-non-ionisant',
    description: 'Exposimètres individuels WaveMon et stations autonomes MonitEM (LF & RF).',
    iconName: 'Radio',
    displayOrder: 4,
  },
  {
    id: 'cat-rayonnements-ionisant',
    name: 'Rayonnements ionisants',
    slug: 'rayonnements-ionisant',
    legacyWpSlug: 'rayonnements-ionisant',
    description:
      'Radiamètres alpha/bêta/gamma/X palmRAD, détecteurs d’isotopes SAMpack et moniteurs Radon.',
    iconName: 'Radiation',
    displayOrder: 5,
  },
  {
    id: 'cat-luminance',
    name: 'Luminance & Éclairage',
    slug: 'luminance',
    legacyWpSlug: 'luminance',
    description:
      'Luxmètres de précision, chromamètres LED et radiomètres UV multi-bandes (UVA, UVB, UVC).',
    iconName: 'Sun',
    displayOrder: 6,
  },
  {
    id: 'cat-polluants-air',
    name: "Polluants dans l'air",
    slug: 'polluants-dans-lair',
    legacyWpSlug: 'polluants-dans-lair',
    description:
      'Pompes GilAir, détecteurs multigaz MSA/RKI, PID Tiger XT, FTIR Gasmet GT5000, compteurs de particules.',
    iconName: 'Wind',
    displayOrder: 7,
  },
  {
    id: 'cat-qei',
    name: "Qualité de l'environnement intérieur (QEI)",
    slug: 'qualite-environnement-interieur',
    legacyWpSlug: 'controle-de-la-qualite-et-du-confort-de-lenvironnement-interieur',
    description:
      'Moniteurs QEI Q-Trak-XP, stations modulaires OmniTrak, anémomètres VelociCalc et tests de ventilation.',
    iconName: 'Building2',
    displayOrder: 8,
  },
  {
    id: 'cat-fit-testing',
    name: "Essais d'ajustement (Fit-Testing DPR)",
    slug: 'essais-ajustement-fit-testing',
    legacyWpSlug: 'essais-dajustement-ou-fit-testing-des-dispositifs-de-protection-respiratoire',
    description:
      'Systèmes quantitatifs CNC PortaCount, PNC QuantiFit2 / AeroFit, AccuFIT 9000 PRO et kits qualitatifs.',
    iconName: 'ShieldCheck',
    displayOrder: 9,
  },
  {
    id: 'cat-analyseurs-metaux',
    name: 'Analyseurs des métaux (XRF)',
    slug: 'analyseurs-des-metaux',
    legacyWpSlug: 'analyseurs-des-metaux',
    description:
      'Spectromètres de fluorescence X (XRF) portables Bruker & SciAps pour métaux lourds et poussières.',
    iconName: 'Microscope',
    displayOrder: 10,
  },
  {
    id: 'cat-accessoires',
    name: 'Accessoires & Étalonnage',
    slug: 'accessoires',
    legacyWpSlug: 'accessoires',
    description:
      'Calibrateurs primaires de débit d’air, cassettes de prélèvement SKC, cyclones et stations de calibration.',
    iconName: 'Wrench',
    displayOrder: 11,
  },
];

export const BRANDS: Brand[] = [
  {
    id: 'brand-svantek',
    name: 'SVANTEK',
    slug: 'svantek',
    country: 'Pologne / Europe',
    logo: '/brands/svantek-logo.png',
    description:
      'Leader mondial de la mesure acoustique et vibratoire de précision. EHS LYNX AFRIK est distributeur officiel.',
    isOfficialDistributor: true,
  },
  {
    id: 'brand-sensidyne',
    name: 'SENSIDYNE / GASTEC',
    slug: 'sensidyne',
    country: 'États-Unis',
    logo: '/brands/sensidyne-logo.png',
    description:
      'Référence mondiale des pompes de prélèvement d’air individuelles GilAir et tubes colorimétriques.',
    isOfficialDistributor: true,
  },
  {
    id: 'brand-ohd',
    name: 'OHD',
    slug: 'ohd',
    country: 'États-Unis',
    logo: '/brands/ohd-logo.jpg',
    description:
      'Inventeur de la technologie de Fit-Testing quantitatif par Pression Négative Contrôlée (QuantiFit2).',
    isOfficialDistributor: true,
  },
  {
    id: 'brand-slatesafety',
    name: 'SLATESAFETY',
    slug: 'slatesafety',
    country: 'États-Unis',
    logo: '/brands/slatesafety-logo.png',
    description:
      'Solutions de biosurveillance connectées en temps réel contre le stress thermique en zones extrêmes.',
    isOfficialDistributor: true,
  },
  {
    id: 'brand-tsi',
    name: 'TSI / QUEST',
    slug: 'tsi-quest',
    country: 'États-Unis',
    description:
      'Instrumentation de référence pour le Fit-Testing (PortaCount), la QEI (Q-Trak, VelociCalc) et le WBGT (QUESTemp).',
    isOfficialDistributor: true,
  },
  {
    id: 'brand-wavecontrol',
    name: 'WAVECONTROL',
    slug: 'wavecontrol',
    country: 'Espagne / Europe',
    description:
      'Spécialiste européen de la mesure des champs électromagnétiques (MonitEM, WaveMon).',
    isOfficialDistributor: true,
  },
  {
    id: 'brand-msa',
    name: 'MSA / RKI / GASMET',
    slug: 'msa-rki-gasmet',
    country: 'USA / Finlande',
    description: 'Détecteurs multigaz ALTAIR, GX-6000 et analyseurs FTIR multi-gaz GT5000 Terra.',
    isOfficialDistributor: true,
  },
  {
    id: 'brand-skc',
    name: 'SKC / BRUKER / ILT',
    slug: 'skc-bruker-ilt',
    country: 'USA / Allemagne',
    description:
      'Médias d’échantillonnage certifiés, analyseurs XRF des métaux et radiomètres/luxmètres de recherche.',
    isOfficialDistributor: true,
  },
];

export const PRODUCTS: Product[] = [
  // 1. BRUIT
  {
    id: 'prod-sv-973a',
    brandId: 'brand-svantek',
    brandName: 'SVANTEK',
    categoryId: 'cat-bruit',
    categorySlug: 'bruit',
    name: 'Sonomètre de classe 2 multifonction',
    model: 'SV 973A',
    manufacturerReference: 'SV973A-STD',
    slug: 'sonometre-sv-973a',
    shortDescription:
      'Sonomètre intégrateur de classe 2 avec microphone MEMS robuste pour la mesure du bruit au travail et environnemental.',
    longDescription:
      'Le SV 973A est un sonomètre intégrateur de classe 2 conçu pour les évaluations quotidiennes du bruit en milieu industriel et minier. Doté d’un microphone MEMS ultra-résistant garanti à vie et d’une interface Bluetooth BLE, il permet l’analyse en bandes d’octave 1/1 et 1/3.',
    applications: [
      'Évaluation du bruit au poste de travail',
      'Contrôle du bruit environnemental',
      'Vérification des protections auditives',
    ],
    sectors: ['Mines & Carrières', 'Industrie', 'BTP'],
    advantages: [
      'Microphone MEMS incassable',
      'Analyse 1/1 et 1/3 d’octave en option',
      'Connexion mobile Assistant Bluetooth',
    ],
    standardsCertifications: ['CEI 61672-1 (Classe 2)', 'ISO 9612'],
    images: ['/products/sv-971.jpg'],
    publicDocuments: [
      { name: 'Fiche technique SV 973A.pdf', url: '/documents/sv-973a.pdf', size: '1.8 MB' },
    ],
    availabilityStatus: 'disponible',
    isFeatured: true,
    technicalSpecifications: [
      {
        group: 'Acoustique',
        items: [
          { key: 'Classe', value: 'Classe 2 (CEI 61672-1)' },
          { key: 'Plage dynamique', value: '25 dBA à 140 dBA Peak' },
        ],
      },
      {
        group: 'Autonomie',
        items: [
          { key: 'Alimentation', value: '4x AAA ou USB-C' },
          { key: 'Durée', value: 'Jusqu’à 24 heures' },
        ],
      },
    ],
  },
  {
    id: 'prod-sv-104a',
    brandId: 'brand-svantek',
    brandName: 'SVANTEK',
    categoryId: 'cat-bruit',
    categorySlug: 'bruit',
    name: 'Dosimètre de bruit individuel sans fil',
    model: 'SV 104A',
    manufacturerReference: 'SV104A-DOS',
    slug: 'dosimetre-bruit-sv-104a',
    shortDescription:
      'Dosimètre de bruit sans fil compact avec écran couleur OLED et microphone MEMS antichoc pour exposition personnelle.',
    longDescription:
      'Le SV 104A se fixe directement à l’épaule de l’opérateur sans câble susceptible de gêner le travail. Il enregistre l’exposition acoustique sur toute la durée du poste (LEX,8h), détecte les chocs parasites et permet l’enregistrement audio des dépassements.',
    applications: [
      'Dosimétrie individuelle du bruit',
      'Cartographie des groupes d’exposition homogène (GEH)',
    ],
    sectors: ['Mines', 'Industrie lourde', 'Aéroports'],
    advantages: [
      'Sans fil, ultra-léger (115 g)',
      'Écran couleur OLED haute visibilité',
      'Enregistrement audio intégré',
    ],
    standardsCertifications: ['CEI 61252', 'ANSI S1.25'],
    images: ['/products/sv-104.jpg'],
    publicDocuments: [
      { name: 'Fiche technique SV 104A.pdf', url: '/documents/sv-104a.pdf', size: '1.6 MB' },
    ],
    availabilityStatus: 'disponible',
    isFeatured: true,
    technicalSpecifications: [
      {
        group: 'Mesure',
        items: [
          { key: 'Plage', value: '53 dBA à 140 dBC Peak' },
          { key: 'Microphone', value: 'MEMS 1/2 pouce' },
        ],
      },
      {
        group: 'Autonomie',
        items: [
          { key: 'Batterie', value: 'Li-Ion rechargeable' },
          { key: 'Autonomie', value: '> 30 heures' },
        ],
      },
    ],
  },
  {
    id: 'prod-sv-34b',
    brandId: 'brand-svantek',
    brandName: 'SVANTEK',
    categoryId: 'cat-bruit',
    categorySlug: 'bruit',
    name: 'Calibrateur acoustique de classe 2',
    model: 'SV 34B',
    manufacturerReference: 'SV34B-CAL',
    slug: 'calibrateur-acoustique-sv-34b',
    shortDescription:
      'Calibrateur acoustique portable 114 dB à 1 kHz avec compensation barométrique pour sonomètres et dosimètres.',
    longDescription:
      'Le SV 34B assure la vérification réglementaire avant et après chaque campagne de mesure acoustique. Compatible avec les microphones 1/2 pouce et les dosimètres MEMS.',
    applications: ['Étalonnage sur site avant/après mesure', 'Assurance qualité métrologique'],
    sectors: ['Cabinets HSE', 'Mines', 'Laboratoires'],
    advantages: ['Niveau stable 114 dB à 1 kHz', 'Correction automatique pression/température'],
    standardsCertifications: ['CEI 60942:2017 (Classe 2)'],
    images: ['/products/sv-36.jpg'],
    publicDocuments: [
      { name: 'Fiche technique SV 34B.pdf', url: '/documents/sv-34b.pdf', size: '1.2 MB' },
    ],
    availabilityStatus: 'disponible',
    technicalSpecifications: [
      {
        group: 'Signal',
        items: [
          { key: 'Niveau', value: '114 dB ± 0.4 dB' },
          { key: 'Fréquence', value: '1000 Hz' },
        ],
      },
    ],
  },
  {
    id: 'prod-sv-307',
    brandId: 'brand-svantek',
    brandName: 'SVANTEK',
    categoryId: 'cat-bruit',
    categorySlug: 'bruit',
    name: 'Station de surveillance du bruit extérieur',
    model: 'SV 307',
    manufacturerReference: 'SV307-OUTDOOR',
    slug: 'station-bruit-sv-307',
    shortDescription:
      'Station acoustique tout-en-un IP65 avec modem 4G intégré et autocalibrage à distance.',
    longDescription:
      'Conçue pour les sites miniers et chantiers BTP, la station SV 307 transmet en continu les niveaux sonores environnementaux vers le cloud avec alertes automatiques de dépassement.',
    applications: ['Surveillance périmétrique mines & chantiers', 'Mesure bruit communautaire'],
    sectors: ['Mines & Carrières', 'BTP', 'Ports & Aéroports'],
    advantages: ['Étanchéité IP65', 'Modem 4G + GPS', 'Autocalibrage breveté à distance'],
    standardsCertifications: ['CEI 61672-1 (Classe 1)', 'IP65'],
    images: ['/products/sv-307.jpg'],
    publicDocuments: [
      { name: 'Brochure SV 307.pdf', url: '/documents/sv-307.pdf', size: '3.5 MB' },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Mesure',
        items: [
          { key: 'Plage', value: '30 à 120 dBA' },
          { key: 'Connectivité', value: '4G LTE / GPS' },
        ],
      },
    ],
  },

  // 2. AMBIANCES THERMIQUES
  {
    id: 'prod-band-v2',
    brandId: 'brand-slatesafety',
    brandName: 'SLATESAFETY',
    categoryId: 'cat-ambiances-thermiques',
    categorySlug: 'ambiances-thermiques',
    name: 'Bracelet connecté de biosurveillance thermique',
    model: 'BAND V2',
    manufacturerReference: 'SS-BAND-V2',
    slug: 'bracelet-biosurveillance-band-v2',
    shortDescription:
      'Brassard biométrique connecté mesurant en temps réel la fréquence cardiaque et la température interne estimée.',
    longDescription:
      'Conçu pour les mines à ciel ouvert, fonderies et chantiers sous climat sahélien, le BAND V2 prévient les coups de chaleur par alertes vibrantes locales et remontée temps réel vers la console HSE.',
    applications: ['Prévention du stress thermique', 'Surveillance équipes d’urgence'],
    sectors: ['Mines', 'BTP', 'Métallurgie'],
    advantages: [
      'Alertes vibrantes au poignet',
      'Étanchéité IP68',
      'Connectivité LTE-M / Bluetooth',
    ],
    standardsCertifications: ['IP68', 'FCC / CE'],
    images: ['/products/band-v2.jpg'],
    publicDocuments: [
      { name: 'Fiche SlateSafety BAND V2.pdf', url: '/documents/band-v2.pdf', size: '1.5 MB' },
    ],
    availabilityStatus: 'disponible',
    isFeatured: true,
    technicalSpecifications: [
      {
        group: 'Capteurs',
        items: [
          { key: 'Fréquence cardiaque', value: '30 - 220 bpm' },
          { key: 'Température estimée', value: '± 0.3 °C' },
        ],
      },
    ],
  },
  {
    id: 'prod-questemp-34',
    brandId: 'brand-tsi',
    brandName: 'TSI / QUEST',
    categoryId: 'cat-ambiances-thermiques',
    categorySlug: 'ambiances-thermiques',
    name: 'Moniteur de stress thermique WBGT',
    model: 'QUESTemp° 32 / 34 / 36',
    manufacturerReference: 'TSI-QT34',
    slug: 'questemp-34-wbgt',
    shortDescription:
      'Système de référence pour la mesure et l’enregistrement de l’indice WBGT (bulbe humide, sec et globe noir).',
    longDescription:
      'Les séries QUESTemp° calculent directement l’indice WBGT intérieur/extérieur et recommandent les cycles travail/repos selon les seuils ACGIH et ISO 7243.',
    applications: ['Évaluation réglementaire WBGT', 'Définition des régimes travail/repos'],
    sectors: ['Mines', 'Industrie lourde', 'Agro-industrie'],
    advantages: [
      'Calcul temps réel WBGT',
      'Enregistrement des données',
      'Robuste en milieu poussiéreux',
    ],
    standardsCertifications: ['ISO 7243', 'ACGIH TLV'],
    images: ['/products/starter-kit-v2.jpg'],
    publicDocuments: [
      { name: 'Brochure QUESTemp 34-36.pdf', url: '/documents/questemp.pdf', size: '2.1 MB' },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Capteurs',
        items: [
          { key: 'Paramètres', value: 'Ta, Tw, Tg, HR%, WBGTin, WBGTout' },
          { key: 'Précision', value: '± 0.5 °C' },
        ],
      },
    ],
  },

  // 3. VIBRATIONS
  {
    id: 'prod-sv-958',
    brandId: 'brand-svantek',
    brandName: 'SVANTEK',
    categoryId: 'cat-vibrations',
    categorySlug: 'vibrations',
    name: 'Analyseur de vibrations et bruit 4 canaux',
    model: 'SV 958A',
    manufacturerReference: 'SV958A-STD',
    slug: 'analyseur-vibrations-sv-958a',
    shortDescription:
      'Analyseur triaxial classe 1 pour vibrations mains-bras, corps entier et acoustique simultanée.',
    longDescription:
      'Le SV 958A mesure simultanément 4 canaux avec analyse spectrale FFT, filtres 1/1 et 1/3 octave, conforme aux directives vibrations au travail.',
    applications: [
      'Vibrations corps entier (engins miniers)',
      'Vibrations mains-bras (outils portatifs)',
    ],
    sectors: ['Mines & Carrières', 'BTP', 'Transports'],
    advantages: ['4 canaux simultanés', 'Bande passante 0.5 Hz à 20 kHz', 'Conformité ISO 8041-1'],
    standardsCertifications: ['ISO 8041-1:2017', 'ISO 2631', 'ISO 5349'],
    images: ['/products/sv-958.jpg'],
    publicDocuments: [
      { name: 'Brochure SV 958A.pdf', url: '/documents/sv-958a.pdf', size: '2.8 MB' },
    ],
    availabilityStatus: 'disponible',
    isFeatured: true,
    technicalSpecifications: [
      {
        group: 'Mesure',
        items: [
          { key: 'Canaux', value: '4 canaux indépendants' },
          { key: 'Autonomie', value: '15 heures' },
        ],
      },
    ],
  },
  {
    id: 'prod-hvm200',
    brandId: 'brand-svantek',
    brandName: 'LARSON DAVIS / CASELLA',
    categoryId: 'cat-vibrations',
    categorySlug: 'vibrations',
    name: 'Analyseur de vibrations corporelles & HAVex',
    model: 'HVM200 / Casella HAVex',
    manufacturerReference: 'LD-HVM200',
    slug: 'analyseur-vibrations-hvm200',
    shortDescription:
      'Système portable Wi-Fi pour la mesure des vibrations mains-bras, corps entier et générales.',
    longDescription:
      'Le HVM200 (Larson Davis) et le kit Casella HAVex offrent une évaluation rapide des vibrations transmises aux opérateurs d’engins lourds et d’outils vibrants.',
    applications: ['Prévention du syndrome main-bras', 'Audit vibrations engins de chantier'],
    sectors: ['Mines', 'BTP', 'Industrie'],
    advantages: [
      'Connexion Wi-Fi et application mobile',
      'Compact et léger',
      'Conformité ISO 2631 & 5349',
    ],
    standardsCertifications: ['ISO 8041', 'ISO 2631', 'ISO 5349'],
    images: ['/products/sv-103.jpg'],
    publicDocuments: [
      { name: 'Fiche technique HVM200.pdf', url: '/documents/hvm200.pdf', size: '1.9 MB' },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Vibrations',
        items: [
          { key: 'Axes', value: 'Triaxial X, Y, Z' },
          { key: 'Connectivité', value: 'Wi-Fi / USB' },
        ],
      },
    ],
  },

  // 4. RAYONNEMENTS NON IONISANTS
  {
    id: 'prod-wavemon',
    brandId: 'brand-wavecontrol',
    brandName: 'WAVECONTROL',
    categoryId: 'cat-rayonnements-non-ionisant',
    categorySlug: 'rayonnements-non-ionisant',
    name: 'Exposimètre personnel champs électromagnétiques',
    model: 'WaveMon (LF-400 / RF-8 / RF-60)',
    manufacturerReference: 'WC-WAVEMON',
    slug: 'exposimetre-cem-wavemon',
    shortDescription:
      'Moniteur individuel d’exposition aux champs électromagnétiques basses fréquences et radiofréquences.',
    longDescription:
      'Porté au harnais ou au poignet par les techniciens télécoms et électriciens haute tension, le WaveMon alerte en temps réel en cas de dépassement des valeurs limites ICNIRP.',
    applications: [
      'Maintenance pylônes télécoms',
      'Postes électriques haute tension',
      'Soudage industriel',
    ],
    sectors: ['Télécoms', 'Énergie', 'Industrie'],
    advantages: [
      'Alarmes sonores, visuelles et vibrantes',
      'Sondes isotropiques RMS',
      'GPS et altimètre intégrés',
    ],
    standardsCertifications: ['ICNIRP', 'Directive 2013/35/UE', 'FCC'],
    images: ['/products/sv-803.jpg'],
    publicDocuments: [
      { name: 'Brochure WaveMon.pdf', url: '/documents/wavemon.pdf', size: '2.0 MB' },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Spectre',
        items: [{ key: 'Versions', value: 'LF-400 (1 Hz-400 kHz), RF-8 (100 kHz-8 GHz), RF-60' }],
      },
    ],
  },
  {
    id: 'prod-monitem',
    brandId: 'brand-wavecontrol',
    brandName: 'WAVECONTROL',
    categoryId: 'cat-rayonnements-non-ionisant',
    categorySlug: 'rayonnements-non-ionisant',
    name: 'Station autonome de surveillance CEM',
    model: 'MonitEM',
    manufacturerReference: 'WC-MONITEM',
    slug: 'station-cem-monitem',
    shortDescription:
      'Station de monitoring continu 24/7 des champs électromagnétiques ambiants avec panneau solaire et modem 4G.',
    longDescription:
      'Déployée en zone urbaine ou à proximité d’antennes relais et lignes THT, la station MonitEM mesure en continu les rayonnements non ionisants et publie les rapports de conformité.',
    applications: [
      'Surveillance environnementale CEM',
      'Conformité réglementaire opérateurs télécoms',
    ],
    sectors: ['Télécoms', 'Régulateurs publics', 'Énergie'],
    advantages: ['Autonomie solaire', 'Étanchéité IP66', 'Transmission 4G automatique'],
    standardsCertifications: ['UIT-T K.83', 'ICNIRP'],
    images: ['/products/sv-258.jpg'],
    publicDocuments: [
      { name: 'Fiche technique MonitEM.pdf', url: '/documents/monitem.pdf', size: '2.4 MB' },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Station',
        items: [
          { key: 'Protection', value: 'IP66 extérieur' },
          { key: 'Alimentation', value: 'Panneau solaire + batterie' },
        ],
      },
    ],
  },

  // 5. RAYONNEMENTS IONISANTS
  {
    id: 'prod-palmrad-907',
    brandId: 'brand-skc',
    brandName: 'BERKELEY NUCLEONICS / RAD',
    categoryId: 'cat-rayonnements-ionisant',
    categorySlug: 'rayonnements-ionisant',
    name: 'Moniteur portable de rayonnements ionisants',
    model: 'palmRAD 907',
    manufacturerReference: 'BN-PALMRAD-907',
    slug: 'moniteur-rayonnements-palmrad-907',
    shortDescription:
      'Radiamètre de poche haute sensibilité détectant les rayonnements alpha, bêta, gamma et rayons X.',
    longDescription:
      'Le palmRAD 907 combine un tube Geiger-Müller à fenêtre mica et des alarmes programmables pour la radioprotection industrielle, médicale et minière.',
    applications: [
      'Contrôle radioprotection',
      'Détection de sources orphelines',
      'Hôpitaux & mines',
    ],
    sectors: ['Santé', 'Mines', 'Douanes & Sécurité'],
    advantages: ['Détection Alpha, Bêta, Gamma, X', 'Écran rétroéclairé', 'Format poche robuste'],
    standardsCertifications: ['CE', 'ANSI N42.17'],
    images: ['/products/beacon-v2.jpg'],
    publicDocuments: [
      {
        name: 'Fiche technique palmRAD 907.pdf',
        url: '/documents/palmrad-907.pdf',
        size: '1.4 MB',
      },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Détection',
        items: [
          { key: 'Rayonnements', value: 'Alpha, Bêta, Gamma, X' },
          { key: 'Unités', value: 'µSv/h, mR/h, CPM, CPS' },
        ],
      },
    ],
  },

  // 6. LUMINANCE
  {
    id: 'prod-ilt2400',
    brandId: 'brand-skc',
    brandName: 'ILT (International Light)',
    categoryId: 'cat-luminance',
    categorySlug: 'luminance',
    name: 'Photomètre / Radiomètre de recherche UV & Visible',
    model: 'ILT2400',
    manufacturerReference: 'ILT-2400',
    slug: 'radiometre-luxmetre-ilt2400',
    shortDescription:
      'Appareil de référence pour la mesure de l’éclairement (lux), luminance et rayonnements UVA/UVB/UVC.',
    longDescription:
      'L’ILT2400 accepte plus de 40 capteurs étalonnés NIST pour auditer l’éclairage des postes de travail, le photovieillissement et les lampes germicides UV-C.',
    applications: [
      'Audit d’éclairage industriel et tertiaire',
      'Évaluation des risques photobiologiques UV',
    ],
    sectors: ['Industrie', 'Hôpitaux', 'Bureaux & Banques'],
    advantages: [
      'Écran tactile haute dynamique',
      'Traçabilité NIST',
      'Compatible capteurs UVA/UVB/UVC',
    ],
    standardsCertifications: ['ISO 17025 / NIST', 'CIE'],
    images: ['/products/gocal-pro.png'],
    publicDocuments: [
      { name: 'Brochure ILT2400.pdf', url: '/documents/ilt2400.pdf', size: '1.7 MB' },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Optique',
        items: [
          { key: 'Plage dynamique', value: '8 décades auto-range' },
          { key: 'Étalonnage', value: 'Traçable NIST' },
        ],
      },
    ],
  },

  // 7. POLLUANTS DANS L'AIR
  {
    id: 'prod-gilair-plus',
    brandId: 'brand-sensidyne',
    brandName: 'SENSIDYNE',
    categoryId: 'cat-polluants-air',
    categorySlug: 'polluants-dans-lair',
    name: "Pompe d'échantillonnage d'air individuelle",
    model: 'GilAir Plus',
    manufacturerReference: '901201-STD',
    slug: 'pompe-echantillonnage-gilair-plus',
    shortDescription:
      'Pompe d’échantillonnage QuadMode de 20 à 5000 mL/min pour poussières, silice, amiante, métaux et gaz.',
    longDescription:
      'La GilAir Plus est la référence mondiale des pompes individuelles d’hygiène industrielle. Sa technologie QuadMode couvre bas et haut débits sans adaptateur externe avec compensation automatique température/pression (STP).',
    applications: [
      'Prélèvement silice cristalline & poussières inhalables',
      'Échantillonnage vapeurs organiques & métaux',
    ],
    sectors: ['Mines & Carrières', 'Pétrole & Chimie', 'Cabinets HSE'],
    advantages: [
      'Plage 20 à 5000 mL/min',
      'Compensation STP automatique',
      'Certification ATEX intrinsèquement sûre',
    ],
    standardsCertifications: ['ISO 13137:2013', 'ATEX II 1 G Ex ia IIC T4 Ga'],
    images: ['/products/gilair-plus.png'],
    publicDocuments: [
      { name: 'Brochure GilAir Plus.pdf', url: '/documents/gilair-plus.pdf', size: '3.2 MB' },
    ],
    availabilityStatus: 'disponible',
    isFeatured: true,
    technicalSpecifications: [
      {
        group: 'Débits',
        items: [
          { key: 'Plage', value: '20 à 5000 mL/min' },
          { key: 'Précision', value: '± 5% du point de consigne' },
        ],
      },
    ],
  },
  {
    id: 'prod-tiger-xt',
    brandId: 'brand-ohd',
    brandName: 'ION SCIENCE / OHD',
    categoryId: 'cat-polluants-air',
    categorySlug: 'polluants-dans-lair',
    name: 'Détecteur de COV portable (PID) en kit',
    model: 'Tiger XT',
    manufacturerReference: 'ION-TIGER-XT',
    slug: 'detecteur-cov-pid-tiger-xt',
    shortDescription:
      'Détecteur PID haute sensibilité (1 ppb à 20 000 ppm) résistant à l’humidité pour composés organiques volatils.',
    longDescription:
      'Doté d’une électrode anti-humidité brevetée idéale pour les climats tropicaux, le Tiger XT détecte instantanément des centaines de COV et gaz toxiques avec un temps de réponse inférieur à 2 secondes.',
    applications: [
      'Détection de COV et solvants',
      'Contrôle d’espaces confinés',
      'Réponse d’urgence chimique',
    ],
    sectors: ['Pétrole & Gaz', 'Mines', 'Industrie chimique'],
    advantages: [
      'Technologie PID anti-humidité',
      'Plage 1 ppb – 20 000 ppm',
      'Certifié ATEX Zone 1',
    ],
    standardsCertifications: ['ATEX / IECEx Zone 1', 'IP65'],
    images: ['/products/tiger-xt.png'],
    publicDocuments: [
      { name: 'Fiche technique Tiger XT.pdf', url: '/documents/tiger-xt.pdf', size: '2.5 MB' },
    ],
    availabilityStatus: 'disponible',
    isFeatured: true,
    technicalSpecifications: [
      {
        group: 'Détection',
        items: [
          { key: 'Lampe', value: 'Krypton 10.6 eV' },
          { key: 'Temps de réponse T90', value: '< 2 secondes' },
        ],
      },
    ],
  },
  {
    id: 'prod-gasmet-gt5000',
    brandId: 'brand-msa',
    brandName: 'GASMET',
    categoryId: 'cat-polluants-air',
    categorySlug: 'polluants-dans-lair',
    name: 'Analyseur FTIR portable multi-gaz',
    model: 'GT5000 Terra',
    manufacturerReference: 'GASMET-GT5000',
    slug: 'analyseur-ftir-gasmet-gt5000-terra',
    shortDescription:
      'Spectromètre infrarouge FTIR portable identifiant jusqu’à 50 gaz et vapeurs simultanément sur site.',
    longDescription:
      'Le Gasmet GT5000 Terra est l’outil ultime des hygiénistes industriels et équipes HAZMAT : identification immédiate de gaz inconnus, gaz anesthésiques, COV et gaz de combustion sans calibration complexe.',
    applications: [
      'Identification multi-gaz en temps réel',
      'Enquêtes accidents chimiques',
      'Contrôle gaz anesthésiques hôpitaux',
    ],
    sectors: ['Mines & Chimie', 'Sécurité civile', 'Hôpitaux', 'Recherche'],
    advantages: [
      'Jusqu’à 50 gaz simultanés',
      'Bibliothèque spectrale Calcmet',
      'Autonomie batterie + Wi-Fi',
    ],
    standardsCertifications: ['IP54', 'CE'],
    images: ['/products/dustlight.png'],
    publicDocuments: [
      { name: 'Brochure Gasmet GT5000 Terra.pdf', url: '/documents/gt5000.pdf', size: '3.0 MB' },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Spectrométrie',
        items: [
          { key: 'Technologie', value: 'FTIR (Infrarouge à Transformée de Fourier)' },
          { key: 'Poids', value: '9.4 kg' },
        ],
      },
    ],
  },
  {
    id: 'prod-ap-20s',
    brandId: 'brand-sensidyne',
    brandName: 'SENSIDYNE / GASTEC',
    categoryId: 'cat-polluants-air',
    categorySlug: 'polluants-dans-lair',
    name: 'Pompe à piston & tubes colorimétriques',
    model: 'AP-20S',
    manufacturerReference: 'AP-20S-KIT',
    slug: 'pompe-tubes-colorimetriques-ap-20s',
    shortDescription:
      'Système manuel d’aspiration à piston pour la quantification directe de plus de 300 gaz toxiques.',
    longDescription:
      'Totalement autonome sans batterie, la pompe AP-20S permet des vérifications ponctuelles rapides en espace confiné ou lors de fuites industrielles.',
    applications: ['Détection rapide gaz toxiques', 'Contrôle avant entrée espace confiné'],
    sectors: ['Pétrole & Gaz', 'Assainissement', 'Industrie'],
    advantages: [
      'Aucune alimentation requise',
      'Coupe-tube intégré',
      'Plus de 300 tubes disponibles',
    ],
    standardsCertifications: ['EN 1231', 'ATEX mécanique'],
    images: ['/products/ap-20s.jpg'],
    publicDocuments: [
      { name: 'Guide tubes réactifs AP-20S.pdf', url: '/documents/ap-20s.pdf', size: '4.8 MB' },
    ],
    availabilityStatus: 'disponible',
    technicalSpecifications: [
      {
        group: 'Prélèvement',
        items: [
          { key: 'Volume', value: '50 mL ou 100 mL' },
          { key: 'Poids', value: '280 g' },
        ],
      },
    ],
  },

  // 8. QUALITÉ DE L'ENVIRONNEMENT INTÉRIEUR (QEI)
  {
    id: 'prod-qtrak-xp',
    brandId: 'brand-tsi',
    brandName: 'TSI',
    categoryId: 'cat-qei',
    categorySlug: 'qualite-environnement-interieur',
    name: 'Moniteur de qualité de l’air intérieur multi-paramètres',
    model: 'Q-Trak-XP / OmniTrak',
    manufacturerReference: 'TSI-QTRAK-XP',
    slug: 'moniteur-qei-qtrak-xp',
    shortDescription:
      'Plateforme modulaire QEI mesurant CO2, CO, COV, particules PM, température, humidité et pression différentielle.',
    longDescription:
      'Les moniteurs TSI Q-Trak-XP et OmniTrak Smart Station permettent des audits complets de qualité de l’air intérieur dans les bureaux, banques, hôpitaux et écoles.',
    applications: ['Audit syndrome du bâtiment malsain', 'Contrôle CO2 et ventilation HVAC'],
    sectors: ['Banques & Bureaux', 'Hôpitaux', 'Institutions'],
    advantages: [
      'Sondes intelligentes interchangeables',
      'Enregistrement longue durée',
      'Écran tactile couleur',
    ],
    standardsCertifications: ['ASHRAE 62.1', 'CE'],
    images: ['/products/dustlight.png'],
    publicDocuments: [
      { name: 'Fiche technique Q-Trak-XP.pdf', url: '/documents/qtrak-xp.pdf', size: '2.2 MB' },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Paramètres',
        items: [{ key: 'Gaz & Air', value: 'CO2, CO, COV, Temp, HR%, PM2.5/PM10' }],
      },
    ],
  },
  {
    id: 'prod-velocicalc-9565',
    brandId: 'brand-tsi',
    brandName: 'TSI',
    categoryId: 'cat-qei',
    categorySlug: 'qualite-environnement-interieur',
    name: 'Anémomètre multifonction de ventilation',
    model: 'VelociCalc 9565',
    manufacturerReference: 'TSI-9565',
    slug: 'anemometre-velocicalc-9565',
    shortDescription:
      'Anémomètre thermo-électrique de haute précision pour le contrôle des hottes chimiques, sorbonnes et gaines HVAC.',
    longDescription:
      'Le VelociCalc 9565 mesure la vitesse d’air, le débit volumique, la pression différentielle, la température et l’humidité dans les conduits et hottes de laboratoire.',
    applications: ['Équilibrage HVAC', 'Contrôle de vitesse frontale des hottes de laboratoire'],
    sectors: ['Laboratoires', 'Hôpitaux', 'Tertiaire & Industrie'],
    advantages: ['Tube de Pitot compatible', 'Calcul automatique de débit', 'Menu guidé intuitif'],
    standardsCertifications: ['ASHRAE 110', 'NIST'],
    images: ['/products/gocal-pro.png'],
    publicDocuments: [
      {
        name: 'Brochure VelociCalc 9565.pdf',
        url: '/documents/velocicalc-9565.pdf',
        size: '2.1 MB',
      },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Débit & Vitesse',
        items: [
          { key: 'Plage vitesse', value: '0 à 50 m/s' },
          { key: 'Précision', value: '± 3% de la lecture' },
        ],
      },
    ],
  },

  // 9. FIT-TESTING
  {
    id: 'prod-quantifit2',
    brandId: 'brand-ohd',
    brandName: 'OHD',
    categoryId: 'cat-fit-testing',
    categorySlug: 'essais-ajustement-fit-testing',
    name: "Système d'essai d'ajustement quantitatif PNC",
    model: 'QuantiFit2',
    manufacturerReference: 'OHD-QF2',
    slug: 'fit-test-quantifit2',
    shortDescription:
      'Appareil de Fit-Testing quantitatif en moins de 2 minutes par pression négative contrôlée (PNC), sans consommables.',
    longDescription:
      'Le QuantiFit2 vérifie scientifiquement l’étanchéité des masques respiratoires (demi-masques, masques complets, ARI) en utilisant uniquement l’air ambiant, même en extérieur sur site minier.',
    applications: [
      'Fit-testing réglementaire annuel OSHA/HSE',
      'Validation du port du masque en milieu minier',
    ],
    sectors: ['Mines & Cimenteries', 'Hôpitaux & Labos P3/P4', 'Pompiers'],
    advantages: [
      'Test complet < 2 minutes',
      'Zéro consommable (pas d’aérosol salin)',
      'Fonctionne sur batterie en extérieur',
    ],
    standardsCertifications: ['OSHA 29 CFR 1910.134', 'ISO 16975-3'],
    images: ['/products/quantifit2.png'],
    publicDocuments: [
      { name: 'Brochure QuantiFit2.pdf', url: '/documents/quantifit2.pdf', size: '4.5 MB' },
    ],
    availabilityStatus: 'sur_commande',
    isFeatured: true,
    technicalSpecifications: [
      {
        group: 'Technologie',
        items: [
          { key: 'Méthode', value: 'Pression Négative Contrôlée (PNC)' },
          { key: 'Facteur de fit', value: '1 à 10 000+' },
        ],
      },
    ],
  },
  {
    id: 'prod-portacount-8048',
    brandId: 'brand-tsi',
    brandName: 'TSI',
    categoryId: 'cat-fit-testing',
    categorySlug: 'essais-ajustement-fit-testing',
    name: 'Testeur quantitatif CNC tous masques (FFP2/N95)',
    model: 'PortaCount™ 8048',
    manufacturerReference: 'TSI-8048',
    slug: 'fit-test-portacount-8048',
    shortDescription:
      'Système quantitatif par comptage de noyaux de condensation compatible avec tous les masques, y compris jetables N95/FFP2.',
    longDescription:
      'Le PortaCount 8048 de TSI permet le test d’ajustement quantitatif de tous les types d’appareils de protection respiratoire, des demi-masques filtrants jetables aux masques complets.',
    applications: ['Fit-test masques N95/FFP2/FFP3 en milieu médical et minier'],
    sectors: ['Santé', 'Mines', 'Industrie'],
    advantages: [
      'Compatible masques jetables N95/FFP2',
      'Animations de guidage en temps réel',
      'Logiciel FitPro Ultra',
    ],
    standardsCertifications: ['OSHA 29 CFR 1910.134', 'HSE INDG 479', 'ISO 16975-3'],
    images: ['/products/aerofit.jpg'],
    publicDocuments: [
      {
        name: 'Fiche technique PortaCount 8048.pdf',
        url: '/documents/portacount-8048.pdf',
        size: '2.7 MB',
      },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Technologie',
        items: [{ key: 'Méthode', value: 'Comptage de noyaux de condensation (CNC)' }],
      },
    ],
  },

  // 10. ANALYSEURS DES MÉTAUX
  {
    id: 'prod-xrf-metals',
    brandId: 'brand-skc',
    brandName: 'BRUKER / SCIAPS',
    categoryId: 'cat-analyseurs-metaux',
    categorySlug: 'analyseurs-des-metaux',
    name: 'Analyseur portable de métaux par fluorescence X (XRF)',
    model: 'Spectromètre XRF Terrain',
    manufacturerReference: 'XRF-METALS-PRO',
    slug: 'analyseur-metaux-xrf',
    shortDescription:
      'Analyse élémentaire non destructive des métaux lourds (Pb, As, Cd, Hg, Cr) dans les sols, poussières sur filtres et alliages.',
    longDescription:
      'Indispensable pour le dépistage rapide des contaminations au plomb, arsenic ou mercure sur sites miniers, chantiers de dépollution et filtres d’échantillonnage d’air.',
    applications: [
      'Dosage métaux lourds sur filtres NIOSH 7702',
      'Dépistage pollution des sols miniers',
      'Contrôle peintures au plomb',
    ],
    sectors: ['Mines & Géologie', 'Environnement & Dépollution', 'Hygiène industrielle'],
    advantages: [
      'Résultats quantitatifs en quelques secondes',
      'Analyse non destructive',
      'Base de calibration sols/filtres/alliages',
    ],
    standardsCertifications: ['US EPA Method 6200', 'NIOSH 7702'],
    images: ['/products/gocal-pro.png'],
    publicDocuments: [
      {
        name: 'Fiche technique Analyseur XRF.pdf',
        url: '/documents/xrf-metaux.pdf',
        size: '2.3 MB',
      },
    ],
    availabilityStatus: 'sur_commande',
    technicalSpecifications: [
      {
        group: 'Spectrométrie',
        items: [{ key: 'Éléments analysés', value: 'Mg à U (Pb, As, Hg, Cd, Cr, Cu, Zn...)' }],
      },
    ],
  },

  // 11. ACCESSOIRES
  {
    id: 'prod-gilibrator-2',
    brandId: 'brand-sensidyne',
    brandName: 'SENSIDYNE / SKC',
    categoryId: 'cat-accessoires',
    categorySlug: 'accessoires',
    name: "Calibrateur primaire de débit d'air & Kit Cassettes SKC",
    model: 'Gilibrator 2 / SKC Chek-Mate / Cassettes',
    manufacturerReference: 'GILIBRATOR-2-SKC',
    slug: 'calibrateur-debit-et-cassettes-skc',
    shortDescription:
      'Étalons primaires de débit d’air (1 cc/min à 30 L/min), cassettes pré-chargées MCEF/PVC et cyclones d’échantillonnage.',
    longDescription:
      'Ensemble complet d’accessoires métrologiques certifiés pour garantir la validité des campagnes de prélèvement d’air avant envoi vers nos laboratoires accrédités aux USA.',
    applications: [
      'Étalonnage primaire de pompes d’échantillonnage',
      'Fourniture de médias de prélèvement certifiés',
    ],
    sectors: ['Cabinets HSE', 'Mines', 'Laboratoires'],
    advantages: [
      'Traçabilité primaire NIST',
      'Cassettes pré-pesées prêtes à l’emploi',
      'Cyclones respirables normalisés',
    ],
    standardsCertifications: ['NIST', 'ISO 17025', 'NIOSH / OSHA'],
    images: ['/products/gilibrator-2.jpg'],
    publicDocuments: [
      {
        name: 'Catalogue Accessoires SKC & Sensidyne.pdf',
        url: '/documents/accessoires-skc.pdf',
        size: '3.1 MB',
      },
    ],
    availabilityStatus: 'disponible',
    technicalSpecifications: [
      {
        group: 'Plages',
        items: [
          {
            key: 'Cellules de débit',
            value: 'Bas (1-250 cc/min), Standard (20 cc/min-6 LPM), Haut (2-30 LPM)',
          },
        ],
      },
    ],
  },
];
