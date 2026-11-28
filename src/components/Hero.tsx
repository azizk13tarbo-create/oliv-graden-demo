import { ArrowRight, CalendarCheck, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { useRestaurantData } from '../context/RestaurantDataContext';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const { settings } = useRestaurantData();

  return (
    <section
      id="home"
      className="relative min-h-[90vh] sm:min-h-[92vh] w-full overflow-hidden flex items-end lg:items-center pt-28 pb-16 sm:pb-20 bg-[#123D32]"
    >
      {/* Full-Bleed Real Exterior Photograph with Glowing Olive Garden Signage & Lawn */}
      <div className="absolute inset-0">
        <ResilientImage
          src={RESTAURANT_INFO.heroImageUrl}
          alt="Olive Garden Restaurant exterior storefront featuring manicured garden lawn, stone pathway, and glowing Olive Garden signage"
          fetchPriority="high"
          className="h-full w-full object-cover object-[58%_45%] sm:object-center"
        />
        {/* Measured Deep Forest Green Editorial Scrim — keeps right signage & lawn crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#123D32]/92 via-[#123D32]/72 to-[#123D32]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#123D32]/85 via-transparent to-[#123D32]/35"
        />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-[660px]">
          {/* Signature Signage Script Kicker + Luxury Gold Rule */}
          <div className="animate-fade-up flex items-center gap-3.5">
            <span className="h-[2px] w-12 bg-[#C6A15B]" aria-hidden="true" />
            <p className="font-script text-xl sm:text-2xl text-[#E8D2A3] tracking-normal">
              Olive Garden Restaurant
            </p>
          </div>

          <h1
            className="animate-fade-up mt-4 font-serif text-[2.45rem] sm:text-5xl lg:text-[3.85rem] font-semibold leading-[1.08] tracking-[-0.015em] text-white"
            style={{ animationDelay: '70ms' }}
          >
            Where Fine Flavors Meet Warm Hospitality
          </h1>

          <p
            className="animate-fade-up mt-5 max-w-[540px] text-base sm:text-lg leading-relaxed text-[#F8F5ED]/92"
            style={{ animationDelay: '130ms' }}
          >
            Step along our garden walkway into an inviting sanctuary of authentic Indian &amp; Indo-Chinese cuisine, freshly prepared starters, and unhurried family dining.
          </p>

          {/* Primary Luxury CTAs */}
          <div
            className="animate-fade-up mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            style={{ animationDelay: '190ms' }}
          >
            <a
              href="#menu"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded bg-[#C6A15B] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#123D32] whitespace-nowrap transition-colors duration-200 hover:bg-[#E8D2A3] active:scale-[0.99]"
            >
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#reservations"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded border border-[#F8F5ED]/75 bg-[#123D32]/70 backdrop-blur-sm px-7 py-3.5 text-sm sm:text-base font-semibold text-white whitespace-nowrap transition-colors duration-200 hover:bg-white hover:text-[#123D32] active:scale-[0.99]"
            >
              <CalendarCheck className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              <span>Book a Table</span>
            </a>
          </div>

          {/* Subtle Unboxed Contact Line */}
          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#C6A15B]/35 pt-5 text-sm text-[#F8F5ED]/90"
            style={{ animationDelay: '250ms' }}
          >
            <a
              href={`tel:+${settings.phoneDigits}`}
              className="inline-flex items-center gap-2 font-semibold text-white tabular-nums transition-colors hover:text-[#E8D2A3]"
            >
              <Phone className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
              <span>{settings.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-[#C6A15B]">
              ·
            </span>
            <span className="text-[#F8F5ED]/85">
              Indian &amp; Chinese Cuisine · Family Dining &amp; Celebrations
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
