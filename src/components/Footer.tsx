import {
  Clock,
  Facebook,
  Instagram,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { useRestaurantData } from '../context/RestaurantDataContext';
import { sanitizeExternalUrl } from '../utils/location';
import { formatTime12h } from '../utils/hours';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: "Chef's Specials", href: '#specials' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservation', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const { settings } = useRestaurantData();
  const year = new Date().getFullYear();

  const instagram = sanitizeExternalUrl(settings.instagramUrl);
  const facebook = sanitizeExternalUrl(settings.facebookUrl);
  const youtube = sanitizeExternalUrl(settings.youtubeUrl);

  const weekdayHours = settings.openingHours[0];
  const weekendHours = settings.openingHours[5];

  return (
    <footer className="bg-[#123D32] text-[#F8F5ED] border-t-2 border-[#C6A15B]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={RESTAURANT_INFO.logoUrl}
                alt="Olive Garden Restaurant emblem"
                className="h-12 w-12 rounded-full object-cover border-2 border-[#C6A15B]"
              />
              <span className="flex flex-col">
                <span className="font-script text-2xl leading-[1.35] text-white">
                  Olive Garden
                </span>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] leading-none text-[#E8D2A3]">
                  Restaurant
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F8F5ED]/80">
              An independent neighborhood dining destination celebrated for freshly prepared Indian &amp; Chinese cuisine, inviting garden arrival, and warm family hospitality.
            </p>

            {/* Social Media Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={settings.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Olive Garden Restaurant on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#C6A15B]/45 bg-[#0C2B23] text-[#E8D2A3] transition-colors hover:bg-[#C6A15B] hover:text-[#123D32]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>

              {instagram ? (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Olive Garden Restaurant on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#C6A15B]/45 bg-[#0C2B23] text-[#E8D2A3] transition-colors hover:bg-[#C6A15B] hover:text-[#123D32]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  aria-label="Instagram link configurable in Admin"
                  title="Connect Instagram URL in Admin Settings"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-white/5 text-[#F8F5ED]/45"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </span>
              )}

              {facebook ? (
                <a
                  href={facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Olive Garden Restaurant on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#C6A15B]/45 bg-[#0C2B23] text-[#E8D2A3] transition-colors hover:bg-[#C6A15B] hover:text-[#123D32]"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  aria-label="Facebook link configurable in Admin"
                  title="Connect Facebook URL in Admin Settings"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-white/5 text-[#F8F5ED]/45"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </span>
              )}

              {youtube ? (
                <a
                  href={youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Olive Garden Restaurant on YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#C6A15B]/45 bg-[#0C2B23] text-[#E8D2A3] transition-colors hover:bg-[#C6A15B] hover:text-[#123D32]"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  aria-label="YouTube link configurable in Admin"
                  title="Connect YouTube URL in Admin Settings"
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-white/5 text-[#F8F5ED]/45"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-[#E8D2A3]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#F8F5ED]/80 transition-colors hover:text-[#C6A15B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Opening Hours Summary */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-[#E8D2A3]">
              Opening Hours
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#F8F5ED]/80">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Mon – Thu</p>
                  <p className="text-xs tabular-nums text-[#F8F5ED]/75">
                    {weekdayHours?.isOpen
                      ? `${formatTime12h(weekdayHours.openTime)} – ${formatTime12h(
                          weekdayHours.closeTime
                        )}`
                      : 'Confirm by Call'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Fri – Sun</p>
                  <p className="text-xs tabular-nums text-[#F8F5ED]/75">
                    {weekendHours?.isOpen
                      ? `${formatTime12h(weekendHours.openTime)} – ${formatTime12h(
                          weekendHours.closeTime
                        )}`
                      : 'Confirm by Call'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-[#E8D2A3]">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#F8F5ED]/85">
              <li>
                <a
                  href={`tel:+${settings.phoneDigits}`}
                  className="inline-flex items-center gap-2.5 font-semibold text-white tabular-nums transition-colors hover:text-[#C6A15B]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                  <span>{settings.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-[#F8F5ED]/85 transition-colors hover:text-[#C6A15B] break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <span className="text-xs leading-relaxed text-[#F8F5ED]/75">
                  {settings.addressLabel}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Discreet Admin Access */}
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F5ED]/70">
          <p>
            © {year} {settings.restaurantName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p>Independent Local Family Restaurant · India</p>
            <button
              type="button"
              onClick={onOpenAdmin}
              data-testid="footer-admin-btn"
              className="inline-flex items-center gap-1.5 rounded border border-[#C6A15B]/45 bg-[#0C2B23] px-3 py-1.5 text-xs font-semibold text-[#E8D2A3] transition-colors hover:bg-[#C6A15B] hover:text-[#123D32]"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
