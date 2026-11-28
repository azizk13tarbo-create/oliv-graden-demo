import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { useRestaurantData } from '../context/RestaurantDataContext';
import {
  TIME_SLOTS,
  buildReservationWhatsAppUrl,
  formatDisplayDate,
  getTodayIsoDate,
  validateReservation,
  type ReservationErrors,
  type ReservationFormInput,
} from '../utils/reservation';

const INITIAL_FORM: ReservationFormInput = {
  customerName: '',
  phoneNumber: '',
  guests: '2',
  preferredDate: '',
  preferredTime: '',
  specialRequests: '',
};

export function ReservationSection() {
  const { settings, submitReservation } = useRestaurantData();
  const [form, setForm] = useState<ReservationFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] =
    useState<ReservationFormInput | null>(null);
  const [reservationRefId, setReservationRefId] = useState<string | null>(null);
  const [saveWarning, setSaveWarning] = useState('');

  const todayIso = getTodayIsoDate();

  const updateField = (field: keyof ReservationFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateReservation(form, todayIso);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSaveWarning('');
    setSubmitting(true);

    try {
      const refId = await submitReservation({
        customerName: form.customerName,
        phoneNumber: form.phoneNumber,
        guests: Number(form.guests),
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        specialRequests: form.specialRequests,
      });
      setReservationRefId(refId);
      setSubmittedRequest({ ...form });
    } catch {
      setReservationRefId(null);
      setSaveWarning(
        'Your request could not be saved online right now, so please tap "Send Request on WhatsApp" below to reach our desk directly.'
      );
      setSubmittedRequest({ ...form });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditOrReset = () => {
    setSubmittedRequest(null);
    setReservationRefId(null);
    setSaveWarning('');
    setErrors({});
  };

  const fieldClass = (hasError: boolean) =>
    `mt-1.5 w-full min-h-[46px] rounded border bg-white px-3.5 py-2.5 text-sm text-[#242424] placeholder:text-[#242424]/45 transition-colors focus:border-[#C6A15B] focus:outline-none ${
      hasError ? 'border-[#8C6A2B] bg-[#F8F5ED]' : 'border-[#E6DEC8]'
    }`;

  const whatsappUrl = submittedRequest
    ? buildReservationWhatsAppUrl(submittedRequest, settings.phoneDigits)
    : settings.whatsappUrl;

  return (
    <section
      id="reservations"
      className="scroll-mt-24 bg-[#123D32] py-20 md:py-28 text-white"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8D2A3]">
                Table Reservation
              </p>
            </div>

            <h2 className="mt-3.5 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-white">
              Reserve Your Table at Olive Garden
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#F8F5ED]/85">
              Plan an intimate dinner, weekend family lunch, or celebration gathering. Submit your details to log your booking request and confirm directly with our hospitality desk.
            </p>

            {/* Restaurant Confirmation Notice */}
            <div className="mt-7 rounded border border-[#C6A15B]/40 bg-[#0C2B23] p-5">
              <div className="h-[2px] w-9 bg-[#C6A15B]" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-[#E8D2A3]">
                Desk Confirmation Policy
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F8F5ED]/80">
                Your table reservation is logged immediately and becomes confirmed once our staff at {settings.restaurantName} verifies seating availability via WhatsApp or phone call.
              </p>
            </div>

            {/* Direct Assistance */}
            <div className="mt-7 space-y-3 pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D2A3]">
                Direct Reservation Desk · {settings.phoneDisplay}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={settings.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded bg-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#123D32] whitespace-nowrap transition-colors hover:bg-[#E8D2A3]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={`tel:+${settings.phoneDigits}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded border border-white/35 bg-white/5 px-5 py-3 text-sm font-semibold text-white tabular-nums whitespace-nowrap transition-colors hover:bg-white/15"
                >
                  <Phone className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>{settings.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Warm Cream / White Luxury Form */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="rounded bg-[#F8F5ED] p-6 sm:p-9 text-[#242424] border border-[#C6A15B]/45 shadow-2xl">
              {submittedRequest ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="reservation-confirmation-pending"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#123D32] text-[#C6A15B]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A2B]">
                        Reservation Request Received · Awaiting Confirmation
                      </p>
                      <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#123D32]">
                        Thank You, {submittedRequest.customerName}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#242424]/80">
                        Your booking request has been logged for our team. Tap below to send your details directly on WhatsApp so {settings.restaurantName} can confirm your table promptly.
                      </p>
                      {reservationRefId && (
                        <p className="mt-2 text-xs font-semibold text-[#8C6A2B] tabular-nums">
                          Reference ID: {reservationRefId}
                        </p>
                      )}
                    </div>
                  </div>

                  {saveWarning && (
                    <div className="rounded border border-[#C6A15B] bg-white px-4 py-3 text-xs font-medium text-[#123D32]">
                      {saveWarning}
                    </div>
                  )}

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded border border-[#E6DEC8] bg-white p-5 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-[#8C6A2B]">
                        Customer Name
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#123D32]">
                        {submittedRequest.customerName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#8C6A2B]">
                        Phone Number
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#123D32] tabular-nums">
                        {submittedRequest.phoneNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#8C6A2B]">
                        Booking Date
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#123D32]">
                        {formatDisplayDate(submittedRequest.preferredDate)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#8C6A2B]">
                        Time &amp; Guests
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#123D32] tabular-nums">
                        {submittedRequest.preferredTime} ·{' '}
                        {submittedRequest.guests}{' '}
                        {Number(submittedRequest.guests) === 1
                          ? 'Guest'
                          : 'Guests'}
                      </dd>
                    </div>
                    {submittedRequest.specialRequests.trim() && (
                      <div className="sm:col-span-2 pt-2 border-t border-[#EFE9DA]">
                        <dt className="text-xs font-semibold text-[#8C6A2B]">
                          Special Requests
                        </dt>
                        <dd className="mt-0.5 text-[#242424]">
                          {submittedRequest.specialRequests.trim()}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="whatsapp-reservation-link"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0C2B23]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                      <span>Send Request on WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={`tel:+${settings.phoneDigits}`}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-[#123D32] bg-white px-5 py-3 text-sm font-semibold text-[#123D32] transition-colors hover:bg-[#123D32] hover:text-white"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call Desk</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleEditOrReset}
                      className="inline-flex min-h-[48px] items-center justify-center rounded border border-[#E6DEC8] bg-white px-4 py-3 text-sm font-semibold text-[#242424] transition-colors hover:border-[#C6A15B]"
                    >
                      New Booking
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#E6DEC8] pb-4">
                    <h3 className="font-serif text-2xl font-semibold text-[#123D32]">
                      Book a Table
                    </h3>
                    <p className="mt-1 text-sm text-[#242424]/75">
                      Complete your reservation details below to request seating at {settings.restaurantName}.
                    </p>
                  </div>

                  {Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded border border-[#C6A15B] bg-white px-4 py-3 text-sm text-[#123D32]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A2B]"
                        aria-hidden="true"
                      />
                      <span>
                        Please review the required fields highlighted below before submitting your reservation.
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-sm font-semibold text-[#123D32]"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="res-name"
                        name="customerName"
                        type="text"
                        maxLength={100}
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={form.customerName}
                        onChange={(e) =>
                          updateField('customerName', e.target.value)
                        }
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={
                          errors.customerName ? 'err-name' : undefined
                        }
                        className={fieldClass(Boolean(errors.customerName))}
                      />
                      {errors.customerName && (
                        <p
                          id="err-name"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#8C6A2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-sm font-semibold text-[#123D32]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        name="phoneNumber"
                        type="tel"
                        maxLength={24}
                        autoComplete="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={form.phoneNumber}
                        onChange={(e) =>
                          updateField('phoneNumber', e.target.value)
                        }
                        aria-invalid={Boolean(errors.phoneNumber)}
                        aria-describedby={
                          errors.phoneNumber ? 'err-phone' : undefined
                        }
                        className={`${fieldClass(
                          Boolean(errors.phoneNumber)
                        )} tabular-nums`}
                      />
                      {errors.phoneNumber && (
                        <p
                          id="err-phone"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#8C6A2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phoneNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="flex items-center gap-1.5 text-sm font-semibold text-[#123D32]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#8C6A2B]" aria-hidden="true" />
                        <span>Booking Date *</span>
                      </label>
                      <input
                        id="res-date"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) =>
                          updateField('preferredDate', e.target.value)
                        }
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={
                          errors.preferredDate ? 'err-date' : undefined
                        }
                        className={`${fieldClass(
                          Boolean(errors.preferredDate)
                        )} tabular-nums`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="err-date"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#8C6A2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="flex items-center gap-1.5 text-sm font-semibold text-[#123D32]"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#8C6A2B]" aria-hidden="true" />
                        <span>Booking Time *</span>
                      </label>
                      <select
                        id="res-time"
                        name="preferredTime"
                        value={form.preferredTime}
                        onChange={(e) =>
                          updateField('preferredTime', e.target.value)
                        }
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={
                          errors.preferredTime ? 'err-time' : undefined
                        }
                        className={`${fieldClass(
                          Boolean(errors.preferredTime)
                        )} tabular-nums`}
                      >
                        <option value="">Select time</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p
                          id="err-time"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#8C6A2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredTime}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="flex items-center gap-1.5 text-sm font-semibold text-[#123D32]"
                      >
                        <Users className="h-3.5 w-3.5 text-[#8C6A2B]" aria-hidden="true" />
                        <span>Number of Guests *</span>
                      </label>
                      <select
                        id="res-guests"
                        name="guests"
                        value={form.guests}
                        onChange={(e) => updateField('guests', e.target.value)}
                        aria-invalid={Boolean(errors.guests)}
                        aria-describedby={
                          errors.guests ? 'err-guests' : undefined
                        }
                        className={`${fieldClass(
                          Boolean(errors.guests)
                        )} tabular-nums`}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((num) => (
                          <option key={num} value={String(num)}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                      {errors.guests && (
                        <p
                          id="err-guests"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#8C6A2B]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.guests}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-requests"
                      className="block text-sm font-semibold text-[#123D32]"
                    >
                      Special Requests
                    </label>
                    <textarea
                      id="res-requests"
                      name="specialRequests"
                      rows={3}
                      maxLength={300}
                      placeholder="Booth preference, birthday arrangement, or dietary notes (optional)"
                      value={form.specialRequests}
                      onChange={(e) =>
                        updateField('specialRequests', e.target.value)
                      }
                      aria-invalid={Boolean(errors.specialRequests)}
                      aria-describedby={
                        errors.specialRequests ? 'err-requests' : undefined
                      }
                      className={fieldClass(Boolean(errors.specialRequests))}
                    />
                    {errors.specialRequests && (
                      <p
                        id="err-requests"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#8C6A2B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.specialRequests}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded bg-[#123D32] px-7 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-[#0C2B23] active:scale-[0.99] disabled:opacity-60"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                      <span>
                        {submitting
                          ? 'Submitting Reservation…'
                          : 'Confirm Reservation Request'}
                      </span>
                    </button>
                    <p className="mt-3 text-center text-xs text-[#242424]/70">
                      Reservations are finalized once confirmed by {settings.restaurantName}.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
