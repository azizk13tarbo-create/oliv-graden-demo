import test from 'node:test';
import assert from 'node:assert/strict';
import { filterAndSortMenuItems, type FilterableDish } from './menuFilter';

const DISHES: FilterableDish[] = [
  {
    id: '1',
    categoryId: 'starters',
    name: 'Demo Starter Crisp',
    description: 'Crispy appetizer with mint chutney',
    priceLabel: '₹ 180',
    numericPrice: 180,
    portionNote: 'Full plate',
    available: true,
    isVegetarian: true,
    isFeatured: false,
    sortOrder: 2,
  },
  {
    id: '2',
    categoryId: 'chinese',
    name: 'Demo Wok Noodles',
    description: 'Wok tossed hakka preparation',
    priceLabel: '₹ 240',
    numericPrice: 240,
    portionNote: 'Regular bowl',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: '3',
    categoryId: 'starters',
    name: 'Demo Grill Skewers',
    description: 'Chargrilled starter platter',
    priceLabel: '₹ 320',
    numericPrice: 320,
    portionNote: '6 pieces',
    available: false,
    isVegetarian: false,
    isFeatured: true,
    sortOrder: 3,
  },
];

test('filterAndSortMenuItems filters by query, category, vegetarian, and availability', () => {
  const byQuery = filterAndSortMenuItems(DISHES, {
    query: 'chutney',
    categoryId: 'all',
    vegOnly: false,
    availableOnly: false,
    sortBy: 'default',
  });
  assert.deepEqual(
    byQuery.map((d) => d.id),
    ['1']
  );

  const vegAndAvailable = filterAndSortMenuItems(DISHES, {
    query: '',
    categoryId: 'starters',
    vegOnly: true,
    availableOnly: true,
    sortBy: 'default',
  });
  assert.deepEqual(
    vegAndAvailable.map((d) => d.id),
    ['1']
  );
});

test('filterAndSortMenuItems sorts by featured, name, price ascending and descending', () => {
  const byFeatured = filterAndSortMenuItems(DISHES, {
    query: '',
    categoryId: 'all',
    vegOnly: false,
    availableOnly: false,
    sortBy: 'featured',
  });
  assert.deepEqual(
    byFeatured.map((d) => d.id),
    ['2', '3', '1']
  );

  const byPriceDesc = filterAndSortMenuItems(DISHES, {
    query: '',
    categoryId: 'all',
    vegOnly: false,
    availableOnly: false,
    sortBy: 'price-desc',
  });
  assert.deepEqual(
    byPriceDesc.map((d) => d.id),
    ['3', '2', '1']
  );

  const byName = filterAndSortMenuItems(DISHES, {
    query: '',
    categoryId: 'all',
    vegOnly: false,
    availableOnly: false,
    sortBy: 'name-asc',
  });
  assert.deepEqual(
    byName.map((d) => d.id),
    ['3', '1', '2']
  );
});
