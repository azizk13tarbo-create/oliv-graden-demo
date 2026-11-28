import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildReservationWhatsAppUrl,
  extractPhoneDigits,
  formatDisplayDate,
  validateReservation,
  type ReservationFormInput,
} from './reservation';

const VALID_INPUT: ReservationFormInput = {
  customerName: 'Aarav Sharma',
  phoneNumber: '+91 98765 43210',
  guests: '4',
  preferredDate: '2026-12-05',
  preferredTime: '08:00 PM',
  specialRequests: 'Window booth if available',
};

test('accepts a complete valid reservation request', () => {
  const result = validateReservation(VALID_INPUT, '2026-11-27');
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('rejects empty required fields without silent fallbacks', () => {
  const result = validateReservation(
    {
      customerName: '   ',
      phoneNumber: '',
      guests: '',
      preferredDate: '',
      preferredTime: '',
      specialRequests: '',
    },
    '2026-11-27'
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.customerName);
  assert.ok(result.errors.phoneNumber);
  assert.ok(result.errors.guests);
  assert.ok(result.errors.preferredDate);
  assert.ok(result.errors.preferredTime);
});

test('rejects invalid phone numbers and past dates', () => {
  const result = validateReservation(
    {
      ...VALID_INPUT,
      phoneNumber: '12345',
      preferredDate: '2026-11-20',
      guests: '0',
    },
    '2026-11-27'
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.phoneNumber);
  assert.ok(result.errors.preferredDate);
  assert.ok(result.errors.guests);
});

test('extractPhoneDigits strips formatting safely', () => {
  assert.equal(extractPhoneDigits('+91 78722-16829'), '917872216829');
});

test('formatDisplayDate formats ISO date strings cleanly', () => {
  const formatted = formatDisplayDate('2026-12-05');
  assert.match(formatted, /December/);
  assert.match(formatted, /2026/);
});

test('buildReservationWhatsAppUrl builds encoded wa.me link with guest details and confirmation notice', () => {
  const url = buildReservationWhatsAppUrl(VALID_INPUT, '+91 7872216829');
  assert.ok(url.startsWith('https://wa.me/917872216829?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Aarav Sharma'));
  assert.ok(decoded.includes('+91 98765 43210'));
  assert.ok(decoded.includes('Guests: 4'));
  assert.ok(decoded.includes('08:00 PM'));
  assert.ok(decoded.includes('Window booth if available'));
  assert.ok(decoded.includes('confirmed'));
});
