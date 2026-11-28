import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addDishToCart,
  buildOrderWhatsAppUrl,
  getCartSummary,
  removeDishFromCart,
  updateCartQuantity,
  type OrderDishInput,
} from './cart.ts';

const PRICED_DISH: OrderDishInput = {
  id: 'st-1',
  name: 'Garden Crispy Starter Platter',
  priceLabel: '₹ 260',
  numericPrice: 260,
  imageUrl: '/assets/olive/food-starters.jpg',
  isVegetarian: true,
};

const ASK_PRICE_DISH: OrderDishInput = {
  id: 'in-1',
  name: 'Royal Dum Biryani',
  priceLabel: 'Ask for Price',
  numericPrice: 0,
  imageUrl: '/assets/olive/food-indian-biryani.jpg',
  isVegetarian: false,
};

test('addDishToCart adds new items and increments existing items up to cap', () => {
  let cart = addDishToCart([], PRICED_DISH);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addDishToCart(cart, PRICED_DISH);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addDishToCart(cart, ASK_PRICE_DISH);
  assert.equal(cart.length, 2);
  assert.equal(cart[1].quantity, 1);
});

test('updateCartQuantity adjusts counts and removes items at zero', () => {
  let cart = addDishToCart([], PRICED_DISH);
  cart = updateCartQuantity(cart, PRICED_DISH.id, 2);
  assert.equal(cart[0].quantity, 3);

  cart = updateCartQuantity(cart, PRICED_DISH.id, -3);
  assert.equal(cart.length, 0);
});

test('removeDishFromCart removes only targeted dish', () => {
  let cart = addDishToCart([], PRICED_DISH);
  cart = addDishToCart(cart, ASK_PRICE_DISH);
  cart = removeDishFromCart(cart, PRICED_DISH.id);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].id, ASK_PRICE_DISH.id);
});

test('getCartSummary accurately tracks priced totals and unpriced items', () => {
  let cart = addDishToCart([], PRICED_DISH);
  cart = addDishToCart(cart, PRICED_DISH);
  cart = addDishToCart(cart, ASK_PRICE_DISH);

  const summary = getCartSummary(cart);
  assert.equal(summary.totalItems, 3);
  assert.equal(summary.pricedSubtotal, 520);
  assert.equal(summary.hasUnpricedItems, true);
  assert.equal(summary.pricedCount, 2);
});

test('buildOrderWhatsAppUrl creates encoded WhatsApp order link', () => {
  const cart = addDishToCart(addDishToCart([], PRICED_DISH), ASK_PRICE_DISH);
  const url = buildOrderWhatsAppUrl(
    cart,
    '+91 7872216829',
    'Olive Garden Restaurant',
    'Less spicy please',
    'Takeaway Pickup'
  );
  assert.ok(url.startsWith('https://wa.me/917872216829?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Olive Garden Restaurant'));
  assert.ok(decoded.includes('Garden Crispy Starter Platter × 1'));
  assert.ok(decoded.includes('Royal Dum Biryani × 1'));
  assert.ok(decoded.includes('Less spicy please'));
});
