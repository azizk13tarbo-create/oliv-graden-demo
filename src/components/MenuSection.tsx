import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Leaf,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useRestaurantData } from '../context/RestaurantDataContext';
import {
  DISH_SHOWCASE_META,
  PRINTED_MENU_PAGES,
  type MenuDishRecord,
} from '../data/restaurant';
import {
  filterAndSortMenuItems,
  type MenuSortOption,
} from '../utils/menuFilter';
import type { OrderDishInput } from '../utils/cart';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  onAddToCart: (dish: OrderDishInput) => void;
  onOrderNow: (dish: OrderDishInput) => void;
  cartQuantities: Record<string, number>;
  cartTotalCount: number;
  onOpenCart: () => void;
}

function toOrderInput(dish: MenuDishRecord): OrderDishInput {
  return {
    id: dish.id,
    name: dish.name,
    priceLabel: dish.priceLabel,
    numericPrice: dish.numericPrice,
    imageUrl: dish.imageUrl,
    isVegetarian: dish.isVegetarian,
  };
}

export function MenuSection({
  onAddToCart,
  onOrderNow,
  cartQuantities,
  cartTotalCount,
  onOpenCart,
}: MenuSectionProps) {
  const { categories, menuItems, settings } = useRestaurantData();

  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<MenuSortOption>('default');
  const [printedMenuOpen, setPrintedMenuOpen] = useState(false);
  const [activePrintedPageIndex, setActivePrintedPageIndex] = useState(0);

  const activeCategory = categories.find((c) => c.id === activeCategoryId);

  const filteredDishes = useMemo(
    () =>
      filterAndSortMenuItems(menuItems, {
        query: searchQuery,
        categoryId: activeCategoryId,
        vegOnly,
        availableOnly,
        sortBy,
      }),
    [menuItems, searchQuery, activeCategoryId, vegOnly, availableOnly, sortBy]
  );

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c.label])),
    [categories]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    activeCategoryId !== 'all' ||
    vegOnly ||
    availableOnly ||
    sortBy !== 'default';

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategoryId('all');
    setVegOnly(false);
    setAvailableOnly(false);
    setSortBy('default');
  };

  return (
    <section
      id="menu"
      className="scroll-mt-24 bg-[#F8F5ED] py-20 md:py-28 border-b border-[#E6DEC8]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6A2B]">
                Our Culinary Menu
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#123D32]">
              Crafted Dishes Across Every Course
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#242424]/80">
              Browse starters, hearty main courses, Indian classics, wok-fired Chinese food, warm desserts, and chilled beverages. Add items to your Order Bag to send a takeaway or dine-in pre-order directly to {settings.restaurantName}.
            </p>
          </div>

          {/* Header Actions: Printed Menu Viewer + Live Order Bag */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActivePrintedPageIndex(0);
                setPrintedMenuOpen(true);
              }}
              data-testid="open-printed-menu-btn"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded border border-[#123D32] bg-white px-5 py-3 text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:bg-[#123D32] hover:text-white"
            >
              <BookOpen className="h-4 w-4 text-[#8C6A2B]" aria-hidden="true" />
              <span>Printed Menu</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded bg-[#123D32] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0C2B23]"
            >
              <ShoppingBag className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              <span>View Order Bag</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C6A15B] px-1.5 text-xs font-bold text-[#123D32] tabular-nums">
                {cartTotalCount}
              </span>
            </button>
          </div>
        </div>

        {/* Search, Veg Filter, Availability & Sort Toolbar */}
        <div className="mt-9 rounded border border-[#E6DEC8] bg-white p-4 sm:p-5 space-y-4 shadow-[0_6px_20px_rgba(18,61,50,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
            <div className="relative md:col-span-5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6A2B]"
                aria-hidden="true"
              />
              <label htmlFor="menu-search" className="sr-only">
                Search menu dishes
              </label>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search biryani, paneer, starters, noodles..."
                data-testid="menu-search-input"
                className="w-full min-h-[44px] rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 pl-10 pr-4 py-2 text-sm text-[#242424] placeholder:text-[#242424]/45 focus:border-[#C6A15B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setVegOnly((prev) => !prev)}
                aria-pressed={vegOnly}
                data-testid="menu-veg-toggle"
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  vegOnly
                    ? 'bg-[#123D32] text-white'
                    : 'border border-[#E6DEC8] bg-[#F8F5ED] text-[#123D32] hover:border-[#C6A15B]'
                }`}
              >
                <Leaf
                  className={`h-4 w-4 ${vegOnly ? 'text-[#C6A15B]' : 'text-[#123D32]'}`}
                  aria-hidden="true"
                />
                <span>Veg Only</span>
              </button>

              <button
                type="button"
                onClick={() => setAvailableOnly((prev) => !prev)}
                aria-pressed={availableOnly}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  availableOnly
                    ? 'bg-[#123D32] text-white'
                    : 'border border-[#E6DEC8] bg-[#F8F5ED] text-[#123D32] hover:border-[#C6A15B]'
                }`}
              >
                <span>Available Now</span>
              </button>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <SlidersHorizontal
                className="h-4 w-4 shrink-0 text-[#8C6A2B]"
                aria-hidden="true"
              />
              <label htmlFor="menu-sort" className="sr-only">
                Sort dishes
              </label>
              <select
                id="menu-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as MenuSortOption)}
                className="w-full min-h-[44px] rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 px-3 py-2 text-sm font-medium text-[#123D32] focus:border-[#C6A15B] focus:bg-white focus:outline-none"
              >
                <option value="default">Sort: Recommended</option>
                <option value="featured">Sort: Chef&apos;s Highlights</option>
                <option value="name-asc">Sort: Name (A–Z)</option>
                <option value="price-asc">Sort: Price (Low to High)</option>
                <option value="price-desc">Sort: Price (High to Low)</option>
              </select>
            </div>
          </div>

          {/* 6 Category Tabs */}
          <div
            role="tablist"
            aria-label="Food menu categories"
            className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-[#E6DEC8]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategoryId === 'all'}
              onClick={() => setActiveCategoryId('all')}
              className={`min-h-[42px] shrink-0 rounded px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                activeCategoryId === 'all'
                  ? 'bg-[#123D32] text-white'
                  : 'bg-[#F8F5ED] text-[#242424] border border-[#E6DEC8] hover:border-[#C6A15B] hover:text-[#123D32]'
              }`}
            >
              All Dishes ({menuItems.length})
            </button>

            {categories.map((cat) => {
              const selected = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`min-h-[42px] shrink-0 rounded px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-[#123D32] text-white'
                      : 'bg-[#F8F5ED] text-[#242424] border border-[#E6DEC8] hover:border-[#C6A15B] hover:text-[#123D32]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Intro Strip */}
        {activeCategory && activeCategory.intro && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded border border-[#E6DEC8] bg-white px-5 py-4">
            <p className="text-sm text-[#242424]/85">
              <strong className="font-serif text-base font-semibold text-[#123D32]">
                {activeCategory.label}:
              </strong>{' '}
              {activeCategory.intro}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C6A2B] hover:text-[#123D32] shrink-0"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        )}

        {/* Food Card Grid */}
        {filteredDishes.length === 0 ? (
          <div className="mt-10 rounded border border-[#E6DEC8] bg-white p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-[#123D32]">
              No matching dishes found
            </p>
            <p className="mt-2 text-sm text-[#242424]/75">
              Try a different search keyword or reset the dietary and category filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded bg-[#123D32] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0C2B23]"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div
            data-testid="menu-results-grid"
            className="mt-9 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 animate-tab-in"
          >
            {filteredDishes.map((dish) => {
              const qty = cartQuantities[dish.id] ?? 0;
              const offerBadge = DISH_SHOWCASE_META[dish.id]?.offerBadge;
              const categoryName = categoryMap.get(dish.categoryId) ?? 'Menu';

              return (
                <article
                  key={dish.id}
                  data-testid={`menu-card-${dish.id}`}
                  className="group flex flex-col justify-between gap-4 rounded border border-[#E6DEC8] bg-white p-4 sm:p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B] hover:shadow-[0_14px_34px_rgba(18,61,50,0.08)]"
                >
                  <div className="flex flex-row gap-4 sm:gap-5">
                    {/* Crisp Framed Square Dish Photograph (3.5x+ Retina Pixel Density) */}
                    <div className="relative h-26 w-26 sm:h-36 sm:w-36 shrink-0 self-start rounded border border-[#E6DEC8] bg-[#F8F5ED] p-1 shadow-[0_2px_8px_rgba(18,61,50,0.05)]">
                      <div className="h-full w-full overflow-hidden rounded-[2px] bg-[#EFE9DA]">
                        <ResilientImage
                          src={dish.imageUrl}
                          alt={dish.name}
                          fallbackTitle={dish.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6A2B]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span>{categoryName}</span>
                          {offerBadge && (
                            <span className="rounded bg-[#123D32] px-2 py-0.5 text-[10px] tracking-[0.1em] text-[#E8D2A3]">
                              {offerBadge}
                            </span>
                          )}
                        </div>
                        {dish.isVegetarian && (
                          <span className="inline-flex items-center gap-1 text-[#123D32]">
                            <Leaf className="h-3 w-3" aria-hidden="true" />
                            <span>Veg</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug text-[#123D32]">
                          {dish.name}
                        </h3>
                        <span className="shrink-0 text-sm font-bold text-[#123D32] tabular-nums whitespace-nowrap pt-0.5">
                          {dish.priceLabel}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#242424]/78">
                        {dish.description}
                      </p>

                      {!dish.available && (
                        <p className="mt-2 text-xs font-semibold text-[#8C6A2B]">
                          Currently Unavailable
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-3.5 border-t border-[#E6DEC8] flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={!dish.available}
                      data-testid={`add-to-cart-${dish.id}`}
                      onClick={() => onAddToCart(toOrderInput(dish))}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded border border-[#123D32] bg-[#F8F5ED] px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:bg-[#123D32] hover:text-white disabled:opacity-45"
                    >
                      {qty > 0 ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8C6A2B]" aria-hidden="true" />
                          <span>Added ({qty})</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={!dish.available}
                      data-testid={`order-now-${dish.id}`}
                      onClick={() => onOrderNow(toOrderInput(dish))}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded bg-[#123D32] px-3 py-1.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0C2B23] disabled:opacity-45"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                      <span>Order Now</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Official Printed Menu Card Lightbox Modal */}
      {printedMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Printed Menu Cards"
          data-testid="printed-menu-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2B23]/80 p-4 sm:p-6 backdrop-blur-xs"
          onClick={() => setPrintedMenuOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded border border-[#C6A15B]/50 bg-[#F8F5ED] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6DEC8] bg-[#123D32] px-5 py-4 text-white">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8D2A3]">
                  Official Restaurant Rate Cards
                </p>
                <h3 className="mt-0.5 font-serif text-lg sm:text-xl font-semibold text-white">
                  {PRINTED_MENU_PAGES[activePrintedPageIndex].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPrintedMenuOpen(false)}
                aria-label="Close printed menu viewer"
                data-testid="close-printed-menu-btn"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/25 text-white transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DEC8] bg-white px-5 py-3">
              <div className="flex flex-wrap items-center gap-2">
                {PRINTED_MENU_PAGES.map((page, idx) => {
                  const isActive = idx === activePrintedPageIndex;
                  return (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => setActivePrintedPageIndex(idx)}
                      className={`min-h-[38px] rounded px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#123D32] text-white'
                          : 'border border-[#E6DEC8] bg-[#F8F5ED] text-[#123D32] hover:border-[#C6A15B]'
                      }`}
                    >
                      {idx === 0 ? 'Page 04 · Chinese & Rice' : 'Page 07 · Breads, Desserts & Lassi'}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs font-medium text-[#8C6A2B]">
                {PRINTED_MENU_PAGES[activePrintedPageIndex].subtitle}
              </p>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#EFE9DA] p-4 sm:p-6 flex items-center justify-center">
              <ResilientImage
                src={PRINTED_MENU_PAGES[activePrintedPageIndex].imageUrl}
                alt={PRINTED_MENU_PAGES[activePrintedPageIndex].title}
                fallbackTitle={PRINTED_MENU_PAGES[activePrintedPageIndex].title}
                className="max-h-[68vh] w-auto rounded border border-[#E6DEC8] bg-white object-contain shadow-md"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
