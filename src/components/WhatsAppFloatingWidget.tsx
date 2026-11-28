import { MessageCircle } from 'lucide-react';
import { useRestaurantData } from '../context/RestaurantDataContext';

export function WhatsAppFloatingWidget() {
  const { settings } = useRestaurantData();

  return (
    <a
      href={settings.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${settings.restaurantName} on WhatsApp`}
      data-testid="whatsapp-floating-btn"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 sm:h-12 items-center gap-2.5 rounded-full bg-[#123D32] px-4 sm:px-5 text-white border border-[#C6A15B]/70 shadow-[0_10px_28px_rgba(18,61,50,0.32)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#0C2B23] active:scale-95"
    >
      <MessageCircle className="h-5 w-5 shrink-0 text-[#C6A15B]" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
