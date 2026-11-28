import { useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Eye,
  EyeOff,
  Mail,
  MessageCircle,
  Phone,
  Star,
  Trash2,
} from 'lucide-react';
import { useRestaurantData } from '../../context/RestaurantDataContext';
import { formatDisplayDate } from '../../utils/reservation';
import type { OpeningHourDay } from '../../utils/hours';

const INPUT_CLASS =
  'mt-1 w-full min-h-[42px] rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 px-3 py-2 text-sm text-[#242424] focus:border-[#C6A15B] focus:bg-white focus:outline-none';

export function AdminReservationsPanel() {
  const { reservations, updateReservationStatus, deleteReservation } =
    useRestaurantData();

  return (
    <div className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#123D32]">
            Table Reservation Requests ({reservations.length})
          </h3>
          <p className="text-xs text-[#242424]/75">
            Review incoming requests, contact guests via phone or WhatsApp, and update status to Pending, Confirmed, or Cancelled.
          </p>
        </div>
      </div>

      {reservations.length === 0 ? (
        <div className="mt-6 rounded border border-[#E6DEC8] bg-[#F8F5ED] p-8 text-center text-sm text-[#242424]/75">
          No reservation requests recorded yet. New bookings submitted on the website will appear here automatically.
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {reservations.map((res) => {
            const digits = res.phoneNumber.replace(/\D/g, '');
            const replyWa = digits
              ? `https://wa.me/${digits}?text=${encodeURIComponent(
                  `Hello ${res.customerName}, regarding your table reservation request at Olive Garden Restaurant for ${res.guests} guest(s) on ${res.preferredDate} at ${res.preferredTime}: `
                )}`
              : null;

            return (
              <div
                key={res.id}
                className="rounded border border-[#E6DEC8] bg-[#F8F5ED] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-lg font-semibold text-[#123D32]">
                      {res.customerName}
                    </span>
                    <span
                      className={`rounded px-2.5 py-0.5 text-xs font-bold uppercase ${
                        res.status === 'confirmed'
                          ? 'bg-[#123D32] text-[#E8D2A3]'
                          : res.status === 'cancelled'
                          ? 'bg-[#EFE9DA] text-[#242424]'
                          : 'bg-[#C6A15B] text-[#123D32]'
                      }`}
                    >
                      {res.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#242424] tabular-nums">
                    {formatDisplayDate(res.preferredDate)} · {res.preferredTime}{' '}
                    · {res.guests} {res.guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                  <p className="text-xs font-semibold text-[#8C6A2B] tabular-nums">
                    Phone: {res.phoneNumber}
                  </p>
                  {res.specialRequests && (
                    <p className="text-xs text-[#242424]/80">
                      Notes: {res.specialRequests}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      void updateReservationStatus(res.id, 'confirmed')
                    }
                    className="inline-flex min-h-[38px] items-center rounded bg-[#123D32] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0C2B23]"
                  >
                    Mark Confirmed
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void updateReservationStatus(res.id, 'pending')
                    }
                    className="inline-flex min-h-[38px] items-center rounded border border-[#E6DEC8] bg-white px-3 py-1.5 text-xs font-semibold text-[#123D32] hover:border-[#C6A15B]"
                  >
                    Pending
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void updateReservationStatus(res.id, 'cancelled')
                    }
                    className="inline-flex min-h-[38px] items-center rounded border border-[#E6DEC8] bg-white px-3 py-1.5 text-xs font-semibold text-[#242424] hover:border-[#C6A15B]"
                  >
                    Cancel
                  </button>
                  {replyWa && (
                    <a
                      href={replyWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded bg-[#C6A15B] px-3 py-1.5 text-xs font-semibold text-[#123D32] hover:bg-[#E8D2A3]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Guest</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => void deleteReservation(res.id)}
                    aria-label={`Delete reservation for ${res.customerName}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E6DEC8] bg-white text-[#123D32]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function AdminOpeningHoursPanel() {
  const { settings, saveSettings } = useRestaurantData();
  const [hoursConfigured, setHoursConfigured] = useState(
    settings.hoursConfigured
  );
  const [hours, setHours] = useState<OpeningHourDay[]>(settings.openingHours);
  const [saved, setSaved] = useState(false);

  const updateDay = (idx: number, patch: Partial<OpeningHourDay>) => {
    setHours((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, ...patch } : item))
    );
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    await saveSettings({
      ...settings,
      hoursConfigured,
      openingHours: hours,
    });
    setSaved(true);
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6 space-y-5"
    >
      <div className="flex items-center gap-2">
        <Clock className="h-5 w-5 text-[#8C6A2B]" />
        <h3 className="font-serif text-xl font-semibold text-[#123D32]">
          Opening Hours Schedule
        </h3>
      </div>

      {saved && (
        <div className="rounded bg-[#123D32] px-4 py-2.5 text-xs font-semibold text-white">
          Opening hours saved and live Open/Closed indicator updated.
        </div>
      )}

      <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#123D32]">
        <input
          type="checkbox"
          checked={hoursConfigured}
          onChange={(e) => setHoursConfigured(e.target.checked)}
          className="h-4 w-4 accent-[#123D32]"
        />
        <span>
          Mark these timings as verified business hours (enables live Currently Open / Closed status)
        </span>
      </label>

      <div className="space-y-3">
        {hours.map((entry, idx) => (
          <div
            key={entry.day}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center rounded border border-[#E6DEC8] bg-[#F8F5ED] p-3.5"
          >
            <div className="sm:col-span-3 flex items-center justify-between sm:justify-start gap-3">
              <span className="font-semibold text-sm text-[#123D32]">
                {entry.day}
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6A2B]">
                <input
                  type="checkbox"
                  checked={entry.isOpen}
                  onChange={(e) =>
                    updateDay(idx, { isOpen: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#123D32]"
                />
                <span>Open</span>
              </label>
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-[#8C6A2B]">
                Opens
              </label>
              <input
                type="time"
                disabled={!entry.isOpen}
                value={entry.openTime}
                onChange={(e) => updateDay(idx, { openTime: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-[#8C6A2B]">
                Closes
              </label>
              <input
                type="time"
                disabled={!entry.isOpen}
                value={entry.closeTime}
                onChange={(e) => updateDay(idx, { closeTime: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-[#8C6A2B]">
                Note
              </label>
              <input
                type="text"
                maxLength={80}
                value={entry.note}
                onChange={(e) => updateDay(idx, { note: e.target.value })}
                placeholder="Optional note"
                className={INPUT_CLASS}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#123D32] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0C2B23]"
      >
        <Check className="h-4 w-4 text-[#C6A15B]" />
        <span>Save Opening Hours</span>
      </button>
    </form>
  );
}

export function AdminReviewsAndFeedbackPanel() {
  const {
    settings,
    saveSettings,
    allFeedback,
    setFeedbackApproved,
    deleteFeedback,
  } = useRestaurantData();

  const [googleReviewUrl, setGoogleReviewUrl] = useState(
    settings.googleReviewUrl
  );
  const [googlePlaceId, setGooglePlaceId] = useState(settings.googlePlaceId);
  const [saved, setSaved] = useState(false);

  const handleSaveGoogle = async (e: FormEvent) => {
    e.preventDefault();
    await saveSettings({
      ...settings,
      googleReviewUrl,
      googlePlaceId,
    });
    setSaved(true);
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSaveGoogle}
        className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6 space-y-4"
      >
        <h3 className="font-serif text-xl font-semibold text-[#123D32]">
          Google Reviews Configuration
        </h3>
        <p className="text-xs text-[#242424]/75">
          Set your official Google Review submission URL (from Google Business Profile) and optional Google Place ID. When GOOGLE_PLACES_API_KEY is configured on the server, verified ratings and reviews load automatically.
        </p>

        {saved && (
          <div className="rounded bg-[#123D32] px-4 py-2.5 text-xs font-semibold text-white">
            Google Reviews settings saved.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Google Review Submission URL
            </label>
            <input
              type="url"
              maxLength={500}
              value={googleReviewUrl}
              onChange={(e) => setGoogleReviewUrl(e.target.value)}
              placeholder="https://g.page/r/your-review-link/review"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Google Place ID (Optional for Live Places API)
            </label>
            <input
              type="text"
              maxLength={150}
              value={googlePlaceId}
              onChange={(e) => setGooglePlaceId(e.target.value)}
              placeholder="e.g. ChIJ..."
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded bg-[#123D32] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0C2B23]"
        >
          <Check className="h-4 w-4 text-[#C6A15B]" />
          <span>Save Google Reviews Settings</span>
        </button>
      </form>

      <div className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6">
        <h3 className="font-serif text-xl font-semibold text-[#123D32]">
          Guestbook Feedback Moderation ({allFeedback.length})
        </h3>
        {allFeedback.length === 0 ? (
          <p className="mt-4 text-sm text-[#242424]/75">
            No website feedback submitted yet.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#EFE9DA]">
            {allFeedback.map((fb) => (
              <div
                key={fb.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[#123D32]">
                      {fb.authorName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8C6A2B]">
                      <Star className="h-3.5 w-3.5 fill-[#C6A15B] text-[#C6A15B]" />
                      {fb.rating}/5
                    </span>
                    <span className="text-xs text-[#242424]/65">
                      {fb.approved ? 'Visible' : 'Hidden'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#242424]/80">{fb.comment}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      void setFeedbackApproved(fb.id, !fb.approved)
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-[#E6DEC8] bg-[#F8F5ED] px-3 py-1.5 text-xs font-semibold text-[#123D32]"
                  >
                    {fb.approved ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Show</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteFeedback(fb.id)}
                    aria-label={`Delete feedback from ${fb.authorName}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E6DEC8] text-[#123D32]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminInfoAndSocialsPanel() {
  const { settings, saveSettings } = useRestaurantData();

  const [restaurantName, setRestaurantName] = useState(settings.restaurantName);
  const [phoneDisplay, setPhoneDisplay] = useState(settings.phoneDisplay);
  const [phoneDigits, setPhoneDigits] = useState(settings.phoneDigits);
  const [addressLabel, setAddressLabel] = useState(settings.addressLabel);
  const [mapDestination, setMapDestination] = useState(settings.mapDestination);
  const [instagramUrl, setInstagramUrl] = useState(settings.instagramUrl);
  const [facebookUrl, setFacebookUrl] = useState(settings.facebookUrl);
  const [youtubeUrl, setYoutubeUrl] = useState(settings.youtubeUrl);
  const [whatsappUrl, setWhatsappUrl] = useState(settings.whatsappUrl);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    await saveSettings({
      ...settings,
      restaurantName,
      phoneDisplay,
      phoneDigits,
      addressLabel,
      mapDestination,
      instagramUrl,
      facebookUrl,
      youtubeUrl,
      whatsappUrl,
    });
    setSaved(true);
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6 space-y-5"
    >
      <h3 className="font-serif text-xl font-semibold text-[#123D32]">
        Restaurant Details, Google Maps &amp; Social Media Links
      </h3>

      {saved && (
        <div className="rounded bg-[#123D32] px-4 py-2.5 text-xs font-semibold text-white">
          Restaurant information and social links updated.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Restaurant Name
          </label>
          <input
            type="text"
            maxLength={100}
            value={restaurantName}
            onChange={(e) => setRestaurantName(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Phone Display
          </label>
          <input
            type="text"
            maxLength={30}
            value={phoneDisplay}
            onChange={(e) => setPhoneDisplay(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Phone Digits (For tel &amp; WhatsApp)
          </label>
          <input
            type="text"
            maxLength={20}
            value={phoneDigits}
            onChange={(e) => setPhoneDigits(e.target.value.replace(/\D/g, ''))}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Display Street Address
          </label>
          <textarea
            rows={2}
            maxLength={260}
            value={addressLabel}
            onChange={(e) => setAddressLabel(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Google Maps Location Query / Address
          </label>
          <textarea
            rows={2}
            maxLength={200}
            value={mapDestination}
            onChange={(e) => setMapDestination(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EFE9DA]">
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Instagram URL
          </label>
          <input
            type="url"
            maxLength={300}
            value={instagramUrl}
            onChange={(e) => setInstagramUrl(e.target.value)}
            placeholder="https://instagram.com/..."
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Facebook URL
          </label>
          <input
            type="url"
            maxLength={300}
            value={facebookUrl}
            onChange={(e) => setFacebookUrl(e.target.value)}
            placeholder="https://facebook.com/..."
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            YouTube Channel URL
          </label>
          <input
            type="url"
            maxLength={300}
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            placeholder="https://youtube.com/@..."
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            WhatsApp URL
          </label>
          <input
            type="url"
            maxLength={300}
            value={whatsappUrl}
            onChange={(e) => setWhatsappUrl(e.target.value)}
            placeholder="https://wa.me/917872216829"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#123D32] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0C2B23]"
      >
        <Check className="h-4 w-4 text-[#C6A15B]" />
        <span>Save Restaurant Settings</span>
      </button>
    </form>
  );
}

export function AdminInquiriesPanel() {
  const { contactMessages, updateContactStatus, deleteContactMessage } =
    useRestaurantData();

  return (
    <div className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6">
      <h3 className="font-serif text-xl font-semibold text-[#123D32]">
        Customer Contact Inquiries ({contactMessages.length})
      </h3>

      {contactMessages.length === 0 ? (
        <p className="mt-4 text-sm text-[#242424]/75">
          No customer inquiries yet. Messages submitted through the Contact Form will appear here.
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          {contactMessages.map((msg) => (
            <div
              key={msg.id}
              className="rounded border border-[#E6DEC8] bg-[#F8F5ED] p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sm text-[#123D32]">
                    {msg.subject}
                  </span>
                  <span className="rounded bg-[#123D32] px-2 py-0.5 text-[11px] font-bold text-[#E8D2A3] uppercase">
                    {msg.status}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#8C6A2B] flex flex-wrap items-center gap-3">
                  <span>{msg.name}</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Phone className="h-3 w-3" /> {msg.phone}
                  </span>
                  {msg.email && (
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3 w-3" /> {msg.email}
                    </span>
                  )}
                </p>
                <p className="text-sm text-[#242424]/85">{msg.message}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void updateContactStatus(msg.id, 'resolved')}
                  className="inline-flex min-h-[36px] items-center rounded bg-[#123D32] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0C2B23]"
                >
                  Resolve
                </button>
                <button
                  type="button"
                  onClick={() => void deleteContactMessage(msg.id)}
                  aria-label={`Delete inquiry from ${msg.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E6DEC8] bg-white text-[#123D32]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
