export type MenuSortOption =
  | 'default'
  | 'featured'
  | 'name-asc'
  | 'price-asc'
  | 'price-desc';

export interface FilterableDish {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  priceLabel: string;
  numericPrice: number;
  portionNote: string;
  available: boolean;
  isVegetarian: boolean;
  isFeatured: boolean;
  sortOrder: number;
}

export interface MenuFilterCriteria {
  query: string;
  categoryId: string; // 'all' or specific categoryId
  vegOnly: boolean;
  availableOnly: boolean;
  sortBy: MenuSortOption;
}

export function filterAndSortMenuItems<T extends FilterableDish>(
  items: T[],
  criteria: MenuFilterCriteria
): T[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (criteria.categoryId !== 'all' && item.categoryId !== criteria.categoryId) {
      return false;
    }
    if (criteria.vegOnly && !item.isVegetarian) {
      return false;
    }
    if (criteria.availableOnly && !item.available) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${item.name} ${item.description} ${item.portionNote}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];

  switch (criteria.sortBy) {
    case 'featured':
      sorted.sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return a.sortOrder - b.sortOrder;
      });
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'price-asc':
      sorted.sort((a, b) => {
        if (a.numericPrice !== b.numericPrice) return a.numericPrice - b.numericPrice;
        return a.name.localeCompare(b.name);
      });
      break;
    case 'price-desc':
      sorted.sort((a, b) => {
        if (a.numericPrice !== b.numericPrice) return b.numericPrice - a.numericPrice;
        return a.name.localeCompare(b.name);
      });
      break;
    case 'default':
    default:
      sorted.sort((a, b) => a.sortOrder - b.sortOrder);
      break;
  }

  return sorted;
}
