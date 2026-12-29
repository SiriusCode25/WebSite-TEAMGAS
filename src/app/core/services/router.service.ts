import { APP_ROUTES } from '../../app.routes';
import type { AppRoute, RouteMeta } from '../models/domain.models';

const PATH_TO_ROUTE: Record<string, AppRoute> = {
  '/': 'inicio',
  '/inicio': 'inicio',
  '/nosotros': 'nosotros',
  '/videos': 'nosotros',
  '/servicios': 'servicios',
  '/equipamiento': 'equipamiento',
  '/proyectos': 'proyectos',
  '/contacto': 'contacto',
};

export function parseRoute(pathname: string): AppRoute {
  const normalized =
    pathname.trim().toLowerCase().replace(/^#+/, '').replace(/\/+$/, '') || '/';
  return PATH_TO_ROUTE[normalized] ?? 'inicio';
}

export function getRouteMeta(route: AppRoute): RouteMeta {
  return APP_ROUTES.find((item) => item.id === route) ?? APP_ROUTES[0];
}

export function getRoutePath(route: AppRoute): string {
  return getRouteMeta(route).path;
}
