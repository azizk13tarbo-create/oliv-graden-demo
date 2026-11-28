import { Calendar, Megaphone, Sparkles, X } from 'lucide-react';
import { useRestaurantData } from '../context/RestaurantDataContext';

interface AnnouncementBannerProps {
  dismissed: boolean;
  onDismiss: () => void;
}

export function AnnouncementBanner({
  dismissed,
  onDismiss,
}: AnnouncementBannerProps) {
  const { settings } = useRestaurantData();

  if (
    dismissed ||
    !settings.announcementActive ||
    !settings.announcementText.trim()
  ) {
    return null;
  }

  const isOffer =
    settings.announcementType === 'offer' ||
    settings.announcementType === 'event';

  return (
    <div
      role="region"
      aria-label="Restaurant announcement"
      data-testid="announcement-banner"
      className="relative z-50 bg-[#123D32] text-[#F8F5ED] border-b border-[#C6A15B]/35"
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-8 py-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          {isOffer ? (
            <Sparkles
              className="h-4 w-4 shrink-0 text-[#C6A15B]"
              aria-hidden="true"
            />
          ) : settings.announcementType === 'holiday' ? (
            <Calendar
              className="h-4 w-4 shrink-0 text-[#C6A15B]"
              aria-hidden="true"
            />
          ) : (
            <Megaphone
              className="h-4 w-4 shrink-0 text-[#C6A15B]"
              aria-hidden="true"
            />
          )}
          <p className="truncate sm:whitespace-normal font-medium leading-snug text-[#F8F5ED]">
            {settings.announcementText}
          </p>
          {settings.announcementLinkText.trim() &&
            settings.announcementLinkHref.trim() && (
              <a
                href={settings.announcementLinkHref}
                className="shrink-0 font-semibold text-[#C6A15B] underline decoration-[#C6A15B]/60 underline-offset-4 hover:text-white whitespace-nowrap"
              >
                {settings.announcementLinkText}
              </a>
            )}
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss announcement"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#F8F5ED]/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
