import type { RouteMeta } from './core/models/domain.models';

export const APP_ROUTES: RouteMeta[] = [
  {
    id: 'inicio',
    path: '/',
    label: 'Inicio',
    documentTitle: 'TEAMGAS S.A.C. — Ingeniería para hidrocarburos en el Perú',
    eyebrow: 'Inicio',
  },
  {
    id: 'nosotros',
    path: '/nosotros',
    label: 'Nosotros',
    documentTitle: 'Nosotros — TEAMGAS S.A.C.',
    eyebrow: 'Quiénes somos',
  },
  {
    id: 'servicios',
    path: '/servicios',
    label: 'Servicios',
    documentTitle: 'Servicios de Ingeniería — TEAMGAS S.A.C.',
    eyebrow: 'Nuestros servicios',
  },
  {
    id: 'equipamiento',
    path: '/equipamiento',
    label: 'Equipamiento',
    documentTitle: 'Equipamiento Certificado — TEAMGAS S.A.C.',
    eyebrow: 'Catálogo de equipos',
  },
  {
    id: 'proyectos',
    path: '/proyectos',
    label: 'Proyectos',
    documentTitle: 'Clientes y Proyectos — TEAMGAS S.A.C.',
    eyebrow: 'Trayectoria',
  },
  {
    id: 'contacto',
    path: '/contacto',
    label: 'Contacto',
    documentTitle: 'Contacto y Ubicación — TEAMGAS S.A.C.',
    eyebrow: 'Contacto',
  },
];
