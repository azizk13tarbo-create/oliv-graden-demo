import { useEffect, useState } from 'react';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { useRestaurantData } from '../context/RestaurantDataContext';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'reservations', label: 'Reservation', href: '#reservations' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  hasAnnouncementBanner?: boolean;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  hasAnnouncementBanner = false,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const { settings } = useRestaurantData();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-300 ${
          hasAnnouncementBanner && !scrolled ? 'top-[40px] sm:top-[38px]' : 'top-0'
        } ${
          scrolled
            ? 'border-b border-[#E6DEC8] shadow-[0_6px_24px_rgba(18,61,50,0.08)]'
            : 'border-b border-[#E6DEC8]/80'
        }`}
      >
        <div className="h-[3px] w-full bg-gradient-to-r from-[#123D32] via-[#C6A15B] to-[#123D32]" aria-hidden="true" />

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 py-3"
        >
          {/* Left: Olive Garden Storefront Script Brand Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-3 min-w-0 shrink-0"
            aria-label={`${settings.restaurantName} Home`}
          >
            <span className="relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C6A15B]/70 bg-[#123D32] p-0.5 shadow-sm">
              <img
                src={RESTAURANT_INFO.logoUrl}
                alt="Olive Garden Restaurant emblem"
                className="h-full w-full rounded-full object-cover"
              />
            </span>
            <span className="flex flex-col">
              <span className="font-script text-[1.4rem] sm:text-[1.55rem] leading-[1.35] text-[#123D32] tracking-normal whitespace-nowrap transition-colors group-hover:text-[#0C2B23]">
                Olive Garden
              </span>
              <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] leading-none text-[#8C6A2B]">
                Restaurant
              </span>
            </span>
          </a>

          {/* Center: 6 Single-Line Luxury Nav Links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? 'text-[#123D32] font-semibold'
                        : 'text-[#242424]/80 hover:text-[#123D32]'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C6A15B] transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Order Bag Trigger + Primary Book a Table CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              data-testid="navbar-cart-btn"
              aria-label={`Open order bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
              className="relative inline-flex h-11 items-center gap-2 rounded border border-[#E6DEC8] bg-[#F8F5ED] px-3.5 text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:border-[#C6A15B] hover:bg-white"
            >
              <ShoppingBag className="h-4 w-4 text-[#8C6A2B]" aria-hidden="true" />
              <span>Order</span>
              {cartCount > 0 && (
                <span
                  data-testid="navbar-cart-count"
                  className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#123D32] px-1.5 text-[11px] font-bold text-[#F8F5ED] tabular-nums"
                >
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href="#reservations"
              className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#123D32] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#0C2B23] border border-[#123D32]"
            >
              Book a Table
            </a>
          </div>

          {/* Mobile Actions: Compact Bag + Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open order bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded border border-[#E6DEC8] bg-[#F8F5ED] text-[#123D32]"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C6A15B] px-1 text-[11px] font-bold text-[#123D32] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            {!mobileOpen && (
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={false}
                aria-controls="mobile-nav-drawer"
                className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#E6DEC8] bg-[#F8F5ED] text-[#123D32] transition-colors hover:bg-[#EFE9DA]"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            className="fixed inset-0 bg-[#123D32]/50 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-[#F8F5ED] border-l border-[#C6A15B]/45 p-6 shadow-2xl animate-drawer-in">
            <div className="flex items-center justify-between pb-5 border-b border-[#E6DEC8]">
              <div className="flex items-center gap-2.5">
                <img
                  src={RESTAURANT_INFO.logoUrl}
                  alt="Olive Garden Restaurant emblem"
                  className="h-9 w-9 rounded-full object-cover border border-[#C6A15B]"
                />
                <div className="flex flex-col">
                  <span className="font-script text-xl leading-[1.35] text-[#123D32]">
                    Olive Garden
                  </span>
                  <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] leading-none text-[#8C6A2B]">
                    Restaurant
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#E6DEC8] bg-white text-[#123D32] hover:bg-[#EFE9DA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[46px] items-center justify-between rounded px-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#123D32] text-white font-semibold'
                          : 'text-[#242424] hover:bg-white hover:text-[#123D32]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          className="h-2 w-2 rounded-full bg-[#C6A15B]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto space-y-3 pt-6 border-t border-[#E6DEC8]">
              <a
                href="#reservations"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded bg-[#123D32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0C2B23]"
              >
                Book a Table
              </a>
              <a
                href={`tel:+${settings.phoneDigits}`}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded border border-[#C6A15B] bg-white px-4 py-2.5 text-sm font-semibold text-[#123D32] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#8C6A2B]" aria-hidden="true" />
                <span>{settings.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
