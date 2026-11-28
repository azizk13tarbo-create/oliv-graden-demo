import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MessageSquarePlus,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useRestaurantData } from '../context/RestaurantDataContext';
import {
  buildGoogleMapsSearchUrl,
  sanitizeExternalUrl,
} from '../utils/location';
import { Reveal } from './Reveal';

interface GoogleReviewItem {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  publishTime: string;
  text: string;
}

interface GoogleReviewsResponse {
  configured: boolean;
  reason?: string;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string | null;
  reviews: GoogleReviewItem[];
}

const REVIEW_PREVIEW_SLOTS = [
  {
    id: 'slot-1',
    slotLabel: 'Verified Review Slot 01',
    occasion: 'Family Dinner Experience',
    prompt:
      'Verified guest testimonials from Google Reviews will appear here once connected in the Admin Dashboard — we never publish fabricated reviews.',
  },
  {
    id: 'slot-2',
    slotLabel: 'Verified Review Slot 02',
    occasion: 'Signature Dishes & Service',
    prompt:
      'Have you dined at Olive Garden Restaurant? Share your honest experience on Google or leave a guest note using our website feedback form below.',
  },
  {
    id: 'slot-3',
    slotLabel: 'Verified Review Slot 03',
    occasion: 'Celebrations & Ambience',
    prompt:
      'Connect your Google Place ID in Admin Settings to automatically display verified Google star ratings and real guest reviews here.',
  },
];

function StarRow({ rating, muted = false }: { rating: number; muted?: boolean }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={muted ? 'Awaiting verified rating' : `${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-4 w-4 ${
            muted
              ? 'text-[#C6A15B]/45'
              : n <= Math.round(rating)
              ? 'text-[#C6A15B] fill-[#C6A15B]'
              : 'text-[#E6DEC8]'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const { settings, publicFeedback, submitWebsiteFeedback } = useRestaurantData();

  const [googleData, setGoogleData] = useState<GoogleReviewsResponse | null>(
    null
  );
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  // Website Feedback Form state
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [visitType, setVisitType] = useState('Family Dinner');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);

  useEffect(() => {
    let active = true;
    const placeId = settings.googlePlaceId.trim();
    if (!placeId) {
      setGoogleData({
        configured: false,
        reason: 'missing_place_id',
        rating: null,
        userRatingCount: null,
        googleMapsUri: null,
        reviews: [],
      });
      return;
    }

    setLoadingGoogle(true);
    fetch(`/api/google-reviews?placeId=${encodeURIComponent(placeId)}`)
      .then((res) => res.json() as Promise<GoogleReviewsResponse>)
      .then((data) => {
        if (active) setGoogleData(data);
      })
      .catch(() => {
        if (active) {
          setGoogleData({
            configured: false,
            reason: 'network_error',
            rating: null,
            userRatingCount: null,
            googleMapsUri: null,
            reviews: [],
          });
        }
      })
      .finally(() => {
        if (active) setLoadingGoogle(false);
      });

    return () => {
      active = false;
    };
  }, [settings.googlePlaceId]);

  const configuredReviewUrl = sanitizeExternalUrl(settings.googleReviewUrl);
  const fallbackGoogleUrl =
    googleData?.googleMapsUri ||
    buildGoogleMapsSearchUrl(settings.mapDestination);
  const writeGoogleReviewUrl = configuredReviewUrl || fallbackGoogleUrl;

  const handleFeedbackSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');
    setSubmittedOk(false);

    if (authorName.trim().length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (comment.trim().length < 5) {
      setFormError(
        'Please share a short message about your experience (at least 5 characters).'
      );
      return;
    }

    setSubmitting(true);
    try {
      await submitWebsiteFeedback({
        authorName,
        rating,
        comment,
        visitType,
      });
      setAuthorName('');
      setRating(5);
      setComment('');
      setSubmittedOk(true);
    } catch {
      setFormError('Unable to submit feedback right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-24 bg-white py-20 md:py-28 border-b border-[#E6DEC8]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6A2B]">
                Customer Reviews
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#123D32]">
              Authentic Voices from Our Guests
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#242424]/80">
              Read verified Google Reviews when linked, share your own experience directly on Google, or leave a personal guest note below.
            </p>
          </div>

          <a
            href={writeGoogleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="write-google-review-btn"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded bg-[#123D32] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0C2B23]"
          >
            <span>Write a Google Review</span>
            <ExternalLink className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
          </a>
        </div>

        {/* Part 1: Verified Google Reviews / Honest Placeholder Review Cards */}
        <Reveal className="mt-10 rounded border border-[#E6DEC8] bg-[#F8F5ED] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6DEC8] pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-serif text-2xl font-semibold text-[#123D32]">
                  Google Reviews
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C6A2B]">
                  <ShieldCheck className="h-4 w-4 text-[#123D32]" aria-hidden="true" />
                  <span>Verified Integration</span>
                </span>
              </div>

              {loadingGoogle ? (
                <p className="mt-1.5 text-sm text-[#242424]/70">
                  Loading verified Google reviews…
                </p>
              ) : googleData?.configured && googleData.rating !== null ? (
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="font-serif text-3xl font-semibold text-[#123D32] tabular-nums">
                    {googleData.rating.toFixed(1)}
                  </span>
                  <StarRow rating={googleData.rating} />
                  <span className="text-sm font-medium text-[#242424]/75 tabular-nums">
                    Based on {googleData.userRatingCount ?? 0} verified Google{' '}
                    {googleData.userRatingCount === 1 ? 'review' : 'reviews'}
                  </span>
                </div>
              ) : (
                <p className="mt-1.5 text-sm text-[#242424]/75">
                  {configuredReviewUrl
                    ? 'Our Google Review page is connected. Click "Write a Google Review" to share or read reviews on Google.'
                    : 'Verified Google ratings and live customer testimonials appear automatically once your Google Place ID is added in Admin Settings.'}
                </p>
              )}
            </div>
          </div>

          {/* Live Google Reviews OR Clearly Labelled Unfabricated Placeholder Review Cards */}
          {googleData?.configured && googleData.reviews.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {googleData.reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded border border-[#E6DEC8] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <StarRow rating={rev.rating} />
                      <span className="text-xs font-medium text-[#242424]/60">
                        {rev.relativeTime}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#242424]/85">
                      “{rev.text || 'Rated on Google Maps.'}”
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EFE9DA] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#123D32]">
                      {rev.authorName}
                    </span>
                    <span className="font-semibold text-[#8C6A2B]">
                      Google Review
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {REVIEW_PREVIEW_SLOTS.map((slot) => (
                <article
                  key={slot.id}
                  className="flex flex-col justify-between rounded border border-dashed border-[#C6A15B]/60 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <StarRow rating={0} muted />
                      <Quote
                        className="h-4 w-4 text-[#C6A15B]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#242424]/75">
                      {slot.prompt}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EFE9DA] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#123D32]">
                      {slot.slotLabel}
                    </span>
                    <span className="text-[#8C6A2B] font-medium">
                      {slot.occasion}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Reveal>

        {/* Part 2: Website Guest Feedback Form + Live Guest Notes */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-5 rounded border border-[#E6DEC8] bg-[#F8F5ED] p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <MessageSquarePlus
                className="h-5 w-5 text-[#8C6A2B]"
                aria-hidden="true"
              />
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#123D32]">
                Share Guest Feedback
              </h3>
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#242424]/75">
              Leave a direct note about your dining experience at {settings.restaurantName} (shown separately from verified Google Reviews).
            </p>

            <form
              onSubmit={handleFeedbackSubmit}
              noValidate
              className="mt-5 space-y-4"
            >
              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded border border-[#123D32]/30 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#123D32]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A2B]"
                    aria-hidden="true"
                  />
                  <span>{formError}</span>
                </div>
              )}

              {submittedOk && (
                <div
                  role="status"
                  data-testid="feedback-submitted-banner"
                  className="flex items-start gap-2.5 rounded border border-[#123D32]/25 bg-[#123D32] px-3.5 py-3 text-xs font-semibold text-white"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]"
                    aria-hidden="true"
                  />
                  <span>
                    Thank you! Your guest feedback has been shared with Olive Garden Restaurant.
                  </span>
                </div>
              )}

              <div>
                <label
                  htmlFor="fb-name"
                  className="block text-xs font-semibold text-[#123D32]"
                >
                  Your Name *
                </label>
                <input
                  id="fb-name"
                  type="text"
                  maxLength={80}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1 w-full min-h-[44px] rounded border border-[#E6DEC8] bg-white px-3.5 py-2 text-sm text-[#242424] focus:border-[#C6A15B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-semibold text-[#123D32]">
                    Your Rating *
                  </span>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        aria-label={`Rate ${starVal} ${
                          starVal === 1 ? 'star' : 'stars'
                        }`}
                        aria-pressed={rating === starVal}
                        className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#E6DEC8] bg-white transition-colors hover:border-[#C6A15B]"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            starVal <= rating
                              ? 'text-[#C6A15B] fill-[#C6A15B]'
                              : 'text-[#E6DEC8]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="fb-visit"
                    className="block text-xs font-semibold text-[#123D32]"
                  >
                    Dining Occasion
                  </label>
                  <select
                    id="fb-visit"
                    value={visitType}
                    onChange={(e) => setVisitType(e.target.value)}
                    className="mt-1 w-full min-h-[44px] rounded border border-[#E6DEC8] bg-white px-3 py-2 text-sm text-[#242424] focus:border-[#C6A15B] focus:outline-none"
                  >
                    <option value="Family Dinner">Family Dinner</option>
                    <option value="Lunch with Friends">Lunch with Friends</option>
                    <option value="Special Celebration">Special Celebration</option>
                    <option value="Casual Visit">Casual Visit</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="fb-comment"
                  className="block text-xs font-semibold text-[#123D32]"
                >
                  Your Feedback *
                </label>
                <textarea
                  id="fb-comment"
                  rows={3}
                  maxLength={500}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us what you enjoyed about our dishes, ambience, or hospitality..."
                  className="mt-1 w-full rounded border border-[#E6DEC8] bg-white px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#C6A15B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded bg-[#123D32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C2B23] disabled:opacity-60"
              >
                {submitting ? 'Submitting Feedback…' : 'Submit Guest Feedback'}
              </button>
            </form>
          </Reveal>

          {/* Right: Published Website Guest Notes */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6DEC8]">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#123D32]">
                  Recent Guestbook Notes
                </h3>
                <p className="text-xs font-medium text-[#8C6A2B]">
                  Website-submitted notes · Distinct from verified Google Reviews
                </p>
              </div>
              <span className="text-xs font-semibold text-[#123D32] tabular-nums">
                {publicFeedback.length}{' '}
                {publicFeedback.length === 1 ? 'Note' : 'Notes'}
              </span>
            </div>

            {publicFeedback.length === 0 ? (
              <div className="mt-5 rounded border border-[#E6DEC8] bg-[#F8F5ED] p-9 text-center">
                <p className="font-serif text-xl font-semibold text-[#123D32]">
                  Be the first to sign our guestbook
                </p>
                <p className="mt-2 text-sm text-[#242424]/75">
                  Authentic feedback shared by our guests appears here immediately after submission.
                </p>
              </div>
            ) : (
              <div
                data-testid="website-feedback-list"
                className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {publicFeedback.slice(0, 6).map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded border border-[#E6DEC8] bg-[#F8F5ED] p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <StarRow rating={item.rating} />
                        <span className="text-[11px] font-semibold text-[#8C6A2B]">
                          Guestbook
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#242424]/85">
                        “{item.comment}”
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E6DEC8] flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#123D32]">
                        {item.authorName}
                      </span>
                      <span className="text-[#242424]/65 font-medium">
                        {item.visitType}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
