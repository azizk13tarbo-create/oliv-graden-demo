import { ArrowRight, Check, MessageCircle, Plus, ShoppingBag } from 'lucide-react';
import {
  DISH_SHOWCASE_META,
  type DishHighlightCollection,
  type MenuDishRecord,
} from '../data/restaurant';
import { useRestaurantData } from '../context/RestaurantDataContext';
import type { OrderDishInput } from '../utils/cart';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

interface SpecialsShowcaseSectionProps {
  onAddToCart: (dish: OrderDishInput) => void;
  onOrderNow: (dish: OrderDishInput) => void;
  cartQuantities: Record<string, number>;
}

const COLLECTION_GROUPS: {
  key: DishHighlightCollection;
  kicker: string;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'chef-special',
    kicker: 'Kitchen Curations',
    title: "Chef's Special",
    subtitle:
      'Slow-cooked signature preparations showcasing the signature spice craft of our kitchen.',
  },
  {
    key: 'best-seller',
    kicker: 'Most Loved',
    title: 'Best Selling Dishes',
    subtitle:
      'Guest favorites ordered table after table for family dinners and friendly evenings.',
  },
  {
    key: 'todays-special',
    kicker: 'Fresh Today',
    title: "Today's Special",
    subtitle:
      'Hot from the tandoor grill and freshly churned chilled house specialties ready today.',
  },
];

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

export function SpecialsShowcaseSection({
  onAddToCart,
  onOrderNow,
  cartQuantities,
}: SpecialsShowcaseSectionProps) {
  const { menuItems, offers, settings } = useRestaurantData();

  const activeOffers = offers.filter((offer) => offer.active);

  const getDishesForGroup = (key: DishHighlightCollection): MenuDishRecord[] => {
    const matched = menuItems.filter(
      (item) =>
        item.available && DISH_SHOWCASE_META[item.id]?.collection === key
    );
    if (matched.length > 0) return matched;
    return menuItems.filter((item) => item.available && item.isFeatured).slice(0, 2);
  };

  return (
    <section
      id="specials"
      className="scroll-mt-24 bg-white py-20 md:py-28 border-b border-[#E6DEC8]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E6DEC8]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6A2B]">
                Curated Highlights
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#123D32]">
              Special Offers &amp; Best Sellers
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#242424]/80">
              Explore our kitchen’s proudest creations — from slow-simmered chef specialties to guest-favorite best sellers and exclusive dining announcements.
            </p>
          </div>

          <a
            href="#menu"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded border border-[#123D32] px-6 py-2.5 text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:bg-[#123D32] hover:text-white"
          >
            <span>View Complete Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Dedicated Sub-Sections: Chef's Special, Best Selling Dishes, Today's Special */}
        <div className="mt-14 space-y-16">
          {COLLECTION_GROUPS.map((group) => {
            const dishes = getDishesForGroup(group.key);
            if (dishes.length === 0) return null;

            return (
              <div
                key={group.key}
                data-testid={`specials-group-${group.key}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6A2B]">
                      {group.kicker}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-[1.85rem] font-semibold text-[#123D32]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="max-w-md text-sm text-[#242424]/75">
                    {group.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {dishes.map((dish, idx) => {
                    const qty = cartQuantities[dish.id] ?? 0;
                    const badge = DISH_SHOWCASE_META[dish.id]?.offerBadge;

                    return (
                      <Reveal
                        key={dish.id}
                        delayMs={idx * 65}
                        className="group flex flex-col justify-between gap-4 rounded border border-[#E6DEC8] bg-[#F8F5ED] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B] hover:shadow-[0_14px_34px_rgba(18,61,50,0.08)]"
                      >
                        <div className="flex flex-row gap-4 sm:gap-5">
                          {/* Crisp Framed Square Dish Portrait (Native Retina Density) */}
                          <div className="relative h-26 w-26 sm:h-36 sm:w-36 shrink-0 self-start rounded border border-[#E6DEC8] bg-white p-1 sm:p-1.5 shadow-[0_2px_10px_rgba(18,61,50,0.06)]">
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

                          <div className="flex flex-1 flex-col min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                {badge && (
                                  <span className="inline-flex items-center rounded bg-[#123D32] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E8D2A3]">
                                    {badge}
                                  </span>
                                )}
                                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8C6A2B]">
                                  {dish.isVegetarian ? 'Vegetarian' : 'House Specialty'}
                                </span>
                              </div>
                              <span className="shrink-0 text-sm font-bold text-[#123D32] tabular-nums whitespace-nowrap">
                                {dish.priceLabel}
                              </span>
                            </div>

                            <h4 className="mt-2 font-serif text-lg sm:text-xl font-semibold leading-snug text-[#123D32]">
                              {dish.name}
                            </h4>

                            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#242424]/80">
                              {dish.description}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3.5 border-t border-[#E6DEC8] flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => onAddToCart(toOrderInput(dish))}
                            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded border border-[#123D32] bg-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:bg-[#123D32] hover:text-white"
                          >
                            {qty > 0 ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#8C6A2B]" aria-hidden="true" />
                                <span>In Bag ({qty})</span>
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
                            onClick={() => onOrderNow(toOrderInput(dish))}
                            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded bg-[#123D32] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0C2B23]"
                          >
                            <ShoppingBag className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                            <span>Order Now</span>
                          </button>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Dedicated Sub-Section 4: Exclusive Offers */}
          {activeOffers.length > 0 && (
            <div
              id="offers"
              data-testid="specials-group-exclusive-offers"
              className="pt-4"
            >
              <div className="rounded border border-[#C6A15B]/45 bg-[#123D32] p-7 sm:p-10 text-white">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/15">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8D2A3]">
                        Dining Privileges
                      </p>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-white">
                      Exclusive Offers
                    </h3>
                  </div>
                  <p className="max-w-md text-sm text-[#F8F5ED]/80">
                    Seasonal celebrations, group dining arrangements, and curated announcements directly from {settings.restaurantName}.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeOffers.map((offer, idx) => (
                    <Reveal
                      key={offer.id}
                      delayMs={idx * 70}
                      className="flex flex-col justify-between rounded border border-[#C6A15B]/35 bg-[#0C2B23]/75 p-6 sm:p-7"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
                            {offer.badgeText || 'Exclusive Offer'}
                          </span>
                          {offer.validUntil && (
                            <span className="text-[#F8F5ED]/75">
                              {offer.validUntil}
                            </span>
                          )}
                        </div>

                        <h4 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-white">
                          {offer.title}
                        </h4>
                        {offer.subtitle && (
                          <p className="mt-1 text-xs font-medium text-[#E8D2A3]">
                            {offer.subtitle}
                          </p>
                        )}
                        <p className="mt-3 text-sm leading-relaxed text-[#F8F5ED]/85">
                          {offer.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-3">
                        <a
                          href="#reservations"
                          className="inline-flex min-h-[42px] items-center justify-center rounded bg-[#C6A15B] px-5 py-2 text-xs sm:text-sm font-semibold text-[#123D32] transition-colors hover:bg-[#E8D2A3]"
                        >
                          Reserve Table
                        </a>
                        <a
                          href={settings.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded border border-white/30 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/10"
                        >
                          <MessageCircle className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                          <span>Enquire on WhatsApp</span>
                        </a>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
