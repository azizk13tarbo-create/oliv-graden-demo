export interface OrderDishInput {
  id: string;
  name: string;
  priceLabel: string;
  numericPrice: number;
  imageUrl: string;
  isVegetarian: boolean;
}

export interface CartItem extends OrderDishInput {
  quantity: number;
}

export interface CartSummary {
  totalItems: number;
  pricedSubtotal: number;
  hasUnpricedItems: boolean;
  pricedCount: number;
}

export function addDishToCart(
  cart: CartItem[],
  dish: OrderDishInput
): CartItem[] {
  const existing = cart.find((item) => item.id === dish.id);
  if (existing) {
    return cart.map((item) =>
      item.id === dish.id
        ? { ...item, quantity: Math.min(20, item.quantity + 1) }
        : item
    );
  }
  return [...cart, { ...dish, quantity: 1 }];
}

export function updateCartQuantity(
  cart: CartItem[],
  dishId: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) =>
      item.id === dishId
        ? { ...item, quantity: Math.min(20, item.quantity + delta) }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeDishFromCart(
  cart: CartItem[],
  dishId: string
): CartItem[] {
  return cart.filter((item) => item.id !== dishId);
}

export function getCartSummary(cart: CartItem[]): CartSummary {
  let totalItems = 0;
  let pricedSubtotal = 0;
  let hasUnpricedItems = false;
  let pricedCount = 0;

  for (const item of cart) {
    totalItems += item.quantity;
    if (item.numericPrice > 0) {
      pricedSubtotal += item.numericPrice * item.quantity;
      pricedCount += item.quantity;
    } else {
      hasUnpricedItems = true;
    }
  }

  return {
    totalItems,
    pricedSubtotal,
    hasUnpricedItems,
    pricedCount,
  };
}

export function buildOrderWhatsAppUrl(
  cart: CartItem[],
  phoneDigits: string,
  restaurantName: string,
  customerNote = '',
  diningPreference: 'Dine-In Pre-Order' | 'Takeaway Pickup' = 'Takeaway Pickup'
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '') || '917872216829';
  const summary = getCartSummary(cart);

  const lines: string[] = [
    `Hello ${restaurantName},`,
    `I would like to place a ${diningPreference} order:`,
    '',
  ];

  for (const item of cart) {
    const rateText =
      item.numericPrice > 0
        ? `₹${(item.numericPrice * item.quantity).toLocaleString('en-IN')}`
        : item.priceLabel || 'Ask for Price';
    lines.push(`• ${item.name} × ${item.quantity} (${rateText})`);
  }

  lines.push('');
  lines.push(`Total Items: ${summary.totalItems}`);

  if (summary.pricedSubtotal > 0) {
    lines.push(
      summary.hasUnpricedItems
        ? `Estimated Total (priced items): ₹${summary.pricedSubtotal.toLocaleString('en-IN')} + remaining items at current restaurant rate`
        : `Estimated Total: ₹${summary.pricedSubtotal.toLocaleString('en-IN')}`
    );
  } else {
    lines.push('Please confirm current prices and preparation time.');
  }

  if (customerNote.trim()) {
    lines.push(`Notes: ${customerNote.trim()}`);
  }

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
