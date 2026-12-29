import type {
  ClientProject,
  ProductCategory,
  ProductItem,
  ProjectCategory,
} from '../models/domain.models';

export function filterProducts(
  products: ProductItem[],
  category: 'todos' | ProductCategory,
  searchQuery: string,
): ProductItem[] {
  const normalized = searchQuery.trim().toLowerCase();

  return products.filter((item) => {
    const matchesCategory = category === 'todos' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;

    const haystack = [
      item.name,
      item.code,
      item.brand,
      item.categoryLabel,
      item.origin,
      item.summary,
      ...item.features,
      ...item.specs.map((s) => `${s.label} ${s.value}`),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function filterProjects(
  projects: ClientProject[],
  category: ProjectCategory,
): ClientProject[] {
  if (category === 'todos') return projects;
  return projects.filter((project) => project.category === category);
}
