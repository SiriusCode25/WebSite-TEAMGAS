import type { ServiceDivision } from '../../../core/models/domain.models';

export const SERVICES_DATA: ServiceDivision[] = [
  {
    id: 'consultoria',
    index: '01',
    title: 'Consultoría Integral',
    shortTitle: 'Consultoría',
    tagline: 'Viabilidad técnica, licencias y cumplimiento normativo sin contratiempos.',
    description:
      'Brindamos asesoría integral en el diseño, negociación y construcción de grifos, estaciones de servicio, gasocentros GLP/GNV y plantas envasadoras de GLP.',
    image: '/assets/teamgas/photos/engineers_tank_review.jpg',
    imageAlt: 'Ingenieros de TEAMGAS revisando planos junto a tanque industrial de hidrocarburos',
    deliverables: [
      'Asesoría para grifos, estaciones de servicio, gasocentros GLP y GNV y plantas envasadoras.',
      'Elaboración de expedientes técnicos y licencias municipales.',
      'Trámites y permisos ante OSINERGMIN, municipalidades y DREM.',
      'Levantamiento integral de observaciones técnicas.',
    ],
    outcomeLabel: 'Gestión normativa de extremo a extremo',
  },
  {
    id: 'ingenieria',
    index: '02',
    title: 'Ingeniería y Construcción',
    shortTitle: 'Ingeniería',
    tagline: 'Infraestructura energética diseñada para durar y operar con máxima seguridad.',
    description:
      'Brindamos servicios de ingeniería de alta calidad, con innovación, creatividad y liderazgo para responder a los desafíos de la industria de hidrocarburos.',
    image: '/assets/teamgas/photos/engineer_blueprint_sky.jpg',
    imageAlt: 'Ingeniero de TEAMGAS analizando planos frente a estructura metálica y tanques industriales',
    deliverables: [
      'Ejecución de obras civiles especializadas.',
      'Fabricación de tanques para combustibles líquidos y GLP.',
      'Instalaciones eléctricas y mecánicas certificadas.',
      'Fabricación de tableros eléctricos a medida.',
      'Fabricación y montaje de techos metálicos.',
    ],
    outcomeLabel: 'Obras llave en mano bajo estándares del sector',
  },
  {
    id: 'mantenimiento',
    index: '03',
    title: 'Mantenimiento e Instalaciones',
    shortTitle: 'Mantenimiento 24h',
    tagline: 'Continuidad operativa respaldada por atención técnica permanente.',
    description:
      'Especialistas en mantener sus instalaciones en óptimas condiciones, con soporte técnico las 24 horas para evitar paradas no programadas.',
    image: '/assets/teamgas/photos/maintenance_pump_night.jpg',
    imageAlt: 'Técnico de TEAMGAS realizando inspección en red de tuberías y electrobomba de GLP',
    deliverables: [
      'Mantenimiento predictivo, preventivo y correctivo 24 horas.',
      'Limpieza, pruebas de presión y recertificación de tanques GLP.',
      'Mantenimiento de tuberías, redes, bombas y surtidores.',
      'Purgado y mantenimiento de líneas de venteo.',
    ],
    outcomeLabel: 'Soporte técnico predictivo, preventivo y correctivo',
  },
  {
    id: 'monitoreo',
    index: '04',
    title: 'Monitoreo Ambiental',
    shortTitle: 'Monitoreo Ambiental',
    tagline: 'Evaluación rigurosa en campo para una operación responsable y sostenible.',
    description:
      'Realizamos servicios de monitoreo ambiental para evaluar las condiciones del entorno y asegurar el cumplimiento de la normativa vigente.',
    image: '/assets/teamgas/photos/environmental_monitoring.jpg',
    imageAlt: 'Especialista de TEAMGAS midiendo ruido ambiental con sonómetro calibrado BSWA 308',
    deliverables: [
      'Monitoreo de calidad de aire en estaciones y plantas.',
      'Medición de ruido ambiental con equipos calibrados.',
      'Mediciones técnicas en campo.',
      'Elaboración de informes técnicos de monitoreo ambiental.',
    ],
    outcomeLabel: 'Cumplimiento alineado a OEFA y MINEM',
  },
];
