import type {
  CompanyPillar,
  ContactArea,
  Differentiator,
  InstitutionalValue,
  RegulatoryBody,
  VideoReel,
} from '../models/domain.models';

export const COMPANY_CONFIG = {
  brandName: 'teamGAS',
  legalName: 'TEAMGAS S.A.C.',
  ruc: '20604956499',
  tagline: 'Proyectamos, construimos, instalamos y mantenemos su energía',
  subtitle: 'Soluciones integrales para el sector hidrocarburos.',
  yearsExperience: 15,
  aboutLead:
    'Somos TEAMGAS S.A.C., una empresa peruana con más de 15 años en el sector de hidrocarburos.',
  aboutBody:
    'Especialistas en consultoría, ingeniería, construcción, implementación y mantenimiento de grifos, estaciones de servicio, gasocentros GLP y GNV, y plantas envasadoras.',
  whyLead:
    'Somos el único aliado que cubre todo el ciclo del proyecto, desde la consultoría inicial hasta el mantenimiento posterior, con soluciones integrales, seguras y sostenibles.',
  whySummary:
    'Fabricación de tanques, techos metálicos, instalaciones eléctricas y tableros, limpieza, purgado, recertificación de tanques y pruebas de presión.',
  cultureLead:
    'Personas, experiencia y compromiso al servicio de proyectos seguros, eficientes y de calidad.',
  complianceLead:
    'Gestionamos nuestros servicios bajo la normativa vigente, asegurando proyectos seguros y sostenibles.',
  address: 'Jr. Coronel Guerra 152, Chupaca, Junín, Perú',
  phones: ['+51 981 127 935', '+51 924 636 616'],
  whatsappNumber: '51986460981',
  whatsappDisplay: '+51 986 460 981',
  whatsappDefaultMessage:
    '¡Hola TEAMGAS! Estuve visitando su página web y me gustaría recibir más información sobre sus servicios, proyectos o equipamiento para hidrocarburos.',
  brochureCorpUrl: '/assets/aistudio/TEAMGAS_BROCHURE_2026_a0380d6b.pdf',
  brochureProductsUrl: '/assets/aistudio/TEAMGAS_BROCHURE_PRODUCTOS__1__df977ffc.pdf',
  heroPoster: '/assets/teamgas/photos/hero_station.jpg',
  heroVideo: '/assets/teamgas/video/hero_reel.mp4',
  stationMono: '/assets/teamgas/photos/hero_station_mono.jpg',
} as const;

export const HERO_PILLARS: CompanyPillar[] = [
  {
    id: 'consultoria',
    label: 'Consultoría',
    detail: 'Expedientes técnicos, licencias y gestión ante OSINERGMIN',
    targetRoute: 'servicios',
  },
  {
    id: 'ingenieria',
    label: 'Ingeniería',
    detail: 'Obras civiles, tanques, tableros y techos metálicos',
    targetRoute: 'servicios',
  },
  {
    id: 'instalaciones',
    label: 'Instalaciones',
    detail: 'Redes mecánicas, eléctricas y soporte técnico 24 horas',
    targetRoute: 'servicios',
  },
  {
    id: 'equipos',
    label: 'Equipos',
    detail: 'Dispensadores Mithra, telemedición, sondas y electrobombas',
    targetRoute: 'equipamiento',
  },
];

export const INSTITUTIONAL_VALUES: InstitutionalValue[] = [
  {
    id: 'equipo',
    title: 'Equipo profesional calificado',
    description:
      'Ingenieros y técnicos especializados con experiencia comprobada en proyectos de combustibles líquidos, GLP y GNV.',
  },
  {
    id: 'tecnologia',
    title: 'Tecnología y soluciones integrales',
    description:
      'Equipamiento certificado de procedencia europea y asiática integrado a obras llave en mano.',
  },
  {
    id: 'calidad',
    title: 'Calidad, seguridad y responsabilidad ambiental',
    description:
      'Ejecución bajo estándares estrictos del sector energético y normativa de fiscalización ambiental vigente.',
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    index: '01',
    title: 'Un solo aliado para todo el proyecto',
    description:
      'Desde la consultoría inicial hasta el mantenimiento posterior, con un equipo profesional altamente calificado y tecnología de punta.',
    image: '/assets/teamgas/photos/team_plant_sunset.jpg',
    imageAlt:
      'Equipo de ingenieros TEAMGAS frente a planta industrial de hidrocarburos al atardecer',
  },
  {
    index: '02',
    title: 'Gestión de trámites y permisos',
    description:
      'Nos encargamos de todos los trámites ante OSINERGMIN, Municipalidades y la DREM, agilizando tiempos y evitando contratiempos.',
    image: '/assets/teamgas/photos/engineers_laptop.jpg',
    imageAlt: 'Ingenieros de TEAMGAS revisando expedientes técnicos y planos en campo',
  },
  {
    index: '03',
    title: 'Fabricación e instalaciones',
    description:
      'Ejecutamos fabricación de tanques, techos metálicos, instalaciones eléctricas y mecánicas, y tableros eléctricos a medida.',
    image: '/assets/teamgas/photos/tank_crane_install.jpg',
    imageAlt:
      'Personal de TEAMGAS realizando izaje e instalación de tanque de GLP con grúa',
  },
  {
    index: '04',
    title: 'Mantenimiento 24 horas',
    description:
      'Soporte en mantenimiento predictivo, preventivo y correctivo, incluyendo limpieza, purgado, recertificación de tanques y pruebas de presión.',
    image: '/assets/teamgas/photos/maintenance_pump_night.jpg',
    imageAlt:
      'Técnico de TEAMGAS ejecutando mantenimiento nocturno en sistema de bombeo de GLP',
  },
];

export const CULTURE_PILLARS: InstitutionalValue[] = [
  {
    id: 'capacitacion',
    title: 'Capacitación y seguridad primero',
    description:
      'Invertimos en la capacitación constante de nuestro equipo para que cada proyecto se ejecute de forma segura y nuestros trabajadores regresen sanos a casa.',
  },
  {
    id: 'compromiso',
    title: 'Compromiso real',
    description:
      'Somos el aliado que se pone la camiseta de su proyecto. Estamos preparados para afrontar imprevistos y brindar soluciones oportunas.',
  },
];

export const CULTURE_GALLERY = [
  {
    src: '/assets/teamgas/photos/engineers_smiling.jpg',
    alt: 'Ingenieros de TEAMGAS dialogando en planta industrial al atardecer',
    caption: 'Supervisión en planta',
  },
  {
    src: '/assets/teamgas/photos/aerial_blueprints.jpg',
    alt: 'Vista aérea de tres ingenieros de TEAMGAS revisando planos en obra',
    caption: 'Planificación técnica en campo',
  },
  {
    src: '/assets/teamgas/photos/helmet_sunset.jpg',
    alt: 'Casco de seguridad oficial de TEAMGAS sobre planos de ingeniería',
    caption: 'Cultura de seguridad',
  },
  {
    src: '/assets/teamgas/photos/executive_handshake.jpg',
    alt: 'Apretón de manos entre directivos y equipo de ingeniería en planta',
    caption: 'Alianzas de largo plazo',
  },
];

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'montaje',
    title: 'Operaciones y montaje GLP',
    subtitle: 'Instalación de tanques, redes mecánicas y soporte en campo',
    duration: '0:18',
    src: '/assets/teamgas/video/hero_reel.mp4',
    poster: '/assets/teamgas/photos/team_plant_sunset.jpg',
    caption:
      'Registro visual referencial de cuadrillas TEAMGAS en maniobras de izaje de tanques, revisión de planos y mantenimiento de sistemas de bombeo.',
  },
  {
    id: 'ingenieria',
    title: 'Ingeniería, control y seguridad',
    subtitle: 'Monitoreo ambiental, supervisión técnica y cultura preventiva',
    duration: '0:18',
    src: '/assets/teamgas/video/operaciones_reel.mp4',
    poster: '/assets/teamgas/photos/environmental_monitoring.jpg',
    caption:
      'Secuencia referencial de supervisión en obra, mediciones de ruido ambiental con equipos calibrados y trabajo colaborativo con nuestros clientes.',
  },
];

export const REGULATORY_BODIES: RegulatoryBody[] = [
  {
    id: 'osinergmin',
    name: 'OSINERGMIN',
    fullName: 'Organismo Supervisor de la Inversión en Energía y Minería',
    logo: '/assets/teamgas/logos/osinergmin.jpg',
    role: 'Inscripción, ITF, permisos y levantamiento de observaciones',
  },
  {
    id: 'minem',
    name: 'MINEM',
    fullName: 'Ministerio de Energía y Minas del Perú',
    logo: '/assets/teamgas/logos/minem.jpg',
    role: 'Cumplimiento de normativa técnica del sector hidrocarburos',
  },
  {
    id: 'oefa',
    name: 'OEFA',
    fullName: 'Organismo de Evaluación y Fiscalización Ambiental',
    logo: '/assets/teamgas/logos/oefa.png',
    role: 'Monitoreo de calidad de aire, ruido e informes ambientales',
  },
];

export const CONTACT_AREAS: ContactArea[] = [
  {
    id: 'proyectos',
    label: 'Proyectos',
    email: 'proyectos@teamgas.pe',
    description: 'Cotizaciones de obra, expedientes, equipos y licitaciones',
  },
  {
    id: 'gerencia',
    label: 'Gerencia',
    email: 'gerencia@teamgas.pe',
    description: 'Alianzas estratégicas y contratos corporativos',
  },
  {
    id: 'administracion',
    label: 'Administración',
    email: 'administracion@teamgas.pe',
    description: 'Facturación, proveedores y gestión documental',
  },
];
