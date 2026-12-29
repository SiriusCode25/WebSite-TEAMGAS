export type AppRoute =
  | 'inicio'
  | 'nosotros'
  | 'servicios'
  | 'equipamiento'
  | 'proyectos'
  | 'contacto';

export interface RouteMeta {
  id: AppRoute;
  path: string;
  label: string;
  documentTitle: string;
  eyebrow: string;
}

export type ProductCategory = 'dispensadores' | 'monitoreo_bombeo';

export type ProjectCategory =
  | 'todos'
  | 'infraestructura'
  | 'mantenimiento'
  | 'suministro';

export interface CompanyPillar {
  id: string;
  label: string;
  detail: string;
  targetRoute: AppRoute;
}

export interface Differentiator {
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface InstitutionalValue {
  id: string;
  title: string;
  description: string;
}

export interface ServiceDivision {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  outcomeLabel: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  brand: string;
  category: ProductCategory;
  categoryLabel: string;
  origin: string;
  summary: string;
  image: string;
  imageAlt: string;
  features: string[];
  specs: ProductSpec[];
  certifications?: string[];
}

export interface ClientProject {
  id: string;
  index: string;
  name: string;
  scope: string;
  category: Exclude<ProjectCategory, 'todos'>;
  categoryLabel: string;
  featured: boolean;
  description: string;
}

export interface RegulatoryBody {
  id: string;
  name: string;
  fullName: string;
  logo: string;
  role: string;
}

export interface VideoReel {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  src: string;
  poster: string;
  caption: string;
}

export interface ContactArea {
  id: 'proyectos' | 'gerencia' | 'administracion';
  label: string;
  email: string;
  description: string;
}

export interface QuoteFormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  area: ContactArea['id'];
  serviceInterest: string;
  message: string;
}

export interface QuoteFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}
