import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { FAQ_ITEMS, RESTAURANT_INFO } from '../data/restaurant';
import { useRestaurantData } from '../context/RestaurantDataContext';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
} from '../utils/location';
import { formatTime12h } from '../utils/hours';

export function ContactSection() {
  const { settings, submitContactMessage } = useRestaurantData();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQ_ITEMS[0]?.id ?? null
  );

  const embedUrl = buildGoogleMapsEmbedUrl(settings.mapDestination);
  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    settings.mapDestination
  )}`;
  const mapsViewUrl = buildGoogleMapsSearchUrl(settings.mapDestination);

  const mondayHours = settings.openingHours[0];
  const hoursSummary = mondayHours?.isOpen
    ? `Daily ${formatTime12h(mondayHours.openTime)} – ${formatTime12h(
        mondayHours.closeTime
      )} (Weekend Extended Hours)`
    : 'Call desk to confirm today’s dining timings';

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');
    setSubmittedOk(false);

    if (name.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (subject.trim().length < 2) {
      setFormError('Please enter a subject for your inquiry.');
      return;
    }
    if (message.trim().length < 5) {
      setFormError('Please enter a short message so our team can assist you.');
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage({
        name,
        phone,
        email,
        subject,
        message,
      });
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
      setSubmittedOk(true);
    } catch {
      setFormError(
        `Could not send your message right now. Please call ${settings.phoneDisplay} or message us on WhatsApp.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-[#F8F5ED] py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Top Row: Contact Information + Interactive Google Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6A2B]">
                  Contact &amp; Location
                </p>
              </div>

              <h2 className="mt-3.5 font-serif text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold leading-[1.12] tracking-tight text-[#123D32]">
                Visit {settings.restaurantName}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#242424]/80">
                Reach out by phone, email, or WhatsApp for table bookings, group celebrations, takeaway orders, or turn-by-turn directions.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#E6DEC8] pt-7">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#123D32] text-[#C6A15B]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6A2B]">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:+${settings.phoneDigits}`}
                      className="mt-1 inline-block font-serif text-xl font-semibold text-[#123D32] tabular-nums transition-colors hover:text-[#8C6A2B]"
                    >
                      {settings.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#123D32] text-[#C6A15B]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6A2B]">
                      Email Desk
                    </p>
                    <a
                      href={`mailto:${RESTAURANT_INFO.email}`}
                      className="mt-1 block truncate text-sm sm:text-base font-medium text-[#123D32] transition-colors hover:text-[#8C6A2B]"
                    >
                      {RESTAURANT_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Opening Hours Summary */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#123D32] text-[#C6A15B]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6A2B]">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#242424]">
                      {hoursSummary}
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#123D32] text-[#C6A15B]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6A2B]">
                      Restaurant Address
                    </p>
                    <p
                      data-testid="contact-location-display"
                      className="mt-1 text-sm leading-relaxed text-[#242424]/85"
                    >
                      {settings.addressLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:+${settings.phoneDigits}`}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded bg-[#123D32] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0C2B23]"
              >
                <Phone className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <span>Call Restaurant</span>
              </a>
              <a
                href={settings.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded bg-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:bg-[#E8D2A3]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Interactive Google Maps Embed */}
          <Reveal
            delayMs={80}
            className="lg:col-span-7 flex flex-col overflow-hidden rounded border border-[#E6DEC8] bg-white shadow-[0_12px_30px_rgba(18,61,50,0.06)]"
          >
            <div className="relative min-h-[340px] sm:min-h-[420px] flex-1 bg-[#EFE9DA]">
              <iframe
                title={`Google Map for ${settings.mapDestination}`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] sm:min-h-[420px] w-full border-0"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E6DEC8] bg-white px-5 py-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6A2B]">
                  Google Maps Location
                </p>
                <p className="truncate text-sm font-medium text-[#123D32]">
                  {settings.mapDestination}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded bg-[#123D32] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0C2B23]"
                >
                  <Navigation className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={mapsViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded border border-[#E6DEC8] bg-[#F8F5ED] px-4 py-2 text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:border-[#C6A15B]"
                >
                  <span>Open Map</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Row: Contact Inquiry Form & FAQ Accordion */}
        <div className="mt-16 pt-14 border-t border-[#E6DEC8] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Inquiry Form */}
          <Reveal className="lg:col-span-6 rounded border border-[#E6DEC8] bg-white p-6 sm:p-8 shadow-[0_8px_24px_rgba(18,61,50,0.04)]">
            <div className="flex items-center gap-2.5">
              <Send className="h-5 w-5 text-[#8C6A2B]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[#123D32]">
                Send an Inquiry
              </h3>
            </div>
            <p className="mt-2 text-sm text-[#242424]/75">
              Planning a private celebration, group booking, or have a menu question? Write directly to our hospitality desk.
            </p>

            <form
              onSubmit={handleContactSubmit}
              noValidate
              className="mt-5 space-y-4"
            >
              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded border border-[#C6A15B] bg-[#F8F5ED] px-4 py-3 text-xs font-semibold text-[#123D32]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A2B]" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              {submittedOk && (
                <div
                  role="status"
                  data-testid="contact-submitted-banner"
                  className="flex items-start gap-2.5 rounded bg-[#123D32] px-4 py-3 text-xs font-semibold text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                  <span>
                    Message received! Our team will review your inquiry and get back to you promptly.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#123D32]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 w-full min-h-[44px] rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 px-3.5 py-2 text-sm text-[#242424] focus:border-[#C6A15B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-[#123D32]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    maxLength={24}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1 w-full min-h-[44px] rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 px-3.5 py-2 text-sm text-[#242424] tabular-nums focus:border-[#C6A15B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#123D32]"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full min-h-[44px] rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 px-3.5 py-2 text-sm text-[#242424] focus:border-[#C6A15B] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#123D32]"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={120}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Family celebration inquiry"
                    className="mt-1 w-full min-h-[44px] rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 px-3.5 py-2 text-sm text-[#242424] focus:border-[#C6A15B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#123D32]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={800}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question or request here..."
                  className="mt-1 w-full rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#C6A15B] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0C2B23] disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <span>
                  {submitting ? 'Sending Message…' : 'Send Contact Inquiry'}
                </span>
              </button>
            </form>
          </Reveal>

          {/* Frequently Asked Questions */}
          <Reveal delayMs={80} className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="h-5 w-5 text-[#8C6A2B]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[#123D32]">
                Frequently Asked Questions
              </h3>
            </div>
            <p className="mt-2 text-sm text-[#242424]/75">
              Helpful details about reservations, ordering, and dining with us at {settings.restaurantName}.
            </p>

            <div className="mt-5 divide-y divide-[#E6DEC8] rounded border border-[#E6DEC8] bg-white overflow-hidden">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F8F5ED]"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#123D32]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#8C6A2B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${faq.id}`}
                        className="border-t border-[#EFE9DA] bg-[#F8F5ED] px-5 py-4 text-sm leading-relaxed text-[#242424]/85"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
