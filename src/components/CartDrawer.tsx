import { useEffect, useState } from 'react';
import {
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useRestaurantData } from '../context/RestaurantDataContext';
import {
  buildOrderWhatsAppUrl,
  getCartSummary,
  type CartItem,
} from '../utils/cart';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const { settings } = useRestaurantData();
  const [diningPreference, setDiningPreference] = useState<
    'Takeaway Pickup' | 'Dine-In Pre-Order'
  >('Takeaway Pickup');
  const [orderNote, setOrderNote] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const summary = getCartSummary(items);
  const whatsappOrderUrl = buildOrderWhatsAppUrl(
    items,
    settings.phoneDigits,
    settings.restaurantName,
    orderNote,
    diningPreference
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Bag"
      data-testid="cart-drawer"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[#123D32]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative flex h-full w-full max-w-md flex-col bg-[#F8F5ED] text-[#242424] shadow-2xl border-l border-[#C6A15B]/45 animate-drawer-in">
        {/* Deep Forest Green Header */}
        <div className="flex items-center justify-between bg-[#123D32] px-6 py-5 text-white border-b border-[#C6A15B]/35">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-[#C6A15B]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-xl font-semibold text-white">
                Your Order Bag
              </h2>
              <p className="text-xs text-[#F8F5ED]/75 tabular-nums">
                {summary.totalItems}{' '}
                {summary.totalItems === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Content */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white border border-[#E6DEC8] text-[#123D32]">
              <ShoppingBag className="h-7 w-7 text-[#8C6A2B]" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-[#123D32]">
              Your order bag is empty
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#242424]/75">
              Browse our starters, main courses, Indian &amp; Chinese dishes, desserts, and beverages to build your takeaway or dine-in pre-order.
            </p>
            <a
              href="#menu"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded bg-[#123D32] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0C2B23]"
            >
              Explore Our Menu
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {/* Order Type Toggle */}
              <div className="grid grid-cols-2 gap-2 rounded border border-[#E6DEC8] bg-white p-1.5">
                {(['Takeaway Pickup', 'Dine-In Pre-Order'] as const).map(
                  (mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setDiningPreference(mode)}
                      className={`min-h-[38px] rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                        diningPreference === mode
                          ? 'bg-[#123D32] text-white'
                          : 'text-[#242424]/80 hover:bg-[#F8F5ED]'
                      }`}
                    >
                      {mode}
                    </button>
                  )
                )}
              </div>

              {/* Itemized List */}
              <ul className="space-y-3" data-testid="cart-items-list">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3.5 rounded border border-[#E6DEC8] bg-white p-3.5"
                  >
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded bg-[#F8F5ED]">
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-sm font-semibold text-[#123D32] leading-snug">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#242424]/50 hover:text-[#123D32] p-0.5"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#8C6A2B] tabular-nums">
                          {item.numericPrice > 0
                            ? `₹${(
                                item.numericPrice * item.quantity
                              ).toLocaleString('en-IN')}`
                            : item.priceLabel}
                        </span>

                        <div className="inline-flex items-center rounded border border-[#E6DEC8] bg-[#F8F5ED]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#123D32] hover:bg-[#EFE9DA]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span
                            data-testid={`cart-qty-${item.id}`}
                            className="min-w-[26px] text-center text-xs font-bold text-[#123D32] tabular-nums"
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#123D32] hover:bg-[#EFE9DA]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Preparation Notes */}
              <div>
                <label
                  htmlFor="cart-order-note"
                  className="block text-xs font-semibold text-[#123D32]"
                >
                  Spice Level or Kitchen Notes (Optional)
                </label>
                <textarea
                  id="cart-order-note"
                  rows={2}
                  maxLength={240}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="e.g. Medium spice, less oil, pickup at 8:00 PM..."
                  className="mt-1.5 w-full rounded border border-[#E6DEC8] bg-white px-3.5 py-2.5 text-sm text-[#242424] placeholder:text-[#242424]/45 focus:border-[#C6A15B] focus:outline-none"
                />
              </div>
            </div>

            {/* Footer Totals & WhatsApp Order CTA */}
            <div className="border-t border-[#E6DEC8] bg-white px-6 py-5 space-y-4">
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-[#242424]/75">
                  Estimated Total
                </span>
                <span className="font-serif text-lg font-semibold text-[#123D32] tabular-nums">
                  {summary.pricedSubtotal > 0
                    ? `₹${summary.pricedSubtotal.toLocaleString('en-IN')}${
                        summary.hasUnpricedItems ? ' +' : ''
                      }`
                    : 'Confirmed via Desk'}
                </span>
              </div>
              {summary.hasUnpricedItems && (
                <p className="text-xs leading-relaxed text-[#242424]/65">
                  Current prices and preparation timing will be confirmed directly by {settings.restaurantName} on WhatsApp.
                </p>
              )}

              <div className="flex flex-col gap-2.5">
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="cart-whatsapp-order-btn"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded bg-[#123D32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0C2B23]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Place Order on WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onClearCart}
                  className="inline-flex min-h-[40px] w-full items-center justify-center rounded border border-[#E6DEC8] bg-[#F8F5ED] px-4 py-2 text-xs font-semibold text-[#123D32] hover:bg-[#EFE9DA]"
                >
                  Clear Order Bag
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
