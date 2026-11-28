export interface ReservationFormInput {
  customerName: string;
  phoneNumber: string;
  guests: string;
  preferredDate: string;
  preferredTime: string;
  specialRequests: string;
}

export type ReservationErrors = Partial<Record<keyof ReservationFormInput, string>>;

export interface ReservationValidationResult {
  valid: boolean;
  errors: ReservationErrors;
}

export const TIME_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
  '01:30 PM',
  '02:00 PM',
  '02:30 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
  '08:30 PM',
  '09:00 PM',
  '09:30 PM',
  '10:00 PM',
] as const;

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function extractPhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function validateReservation(
  input: ReservationFormInput,
  todayIso: string = getTodayIsoDate()
): ReservationValidationResult {
  const errors: ReservationErrors = {};

  const trimmedName = input.customerName.trim();
  if (!trimmedName) {
    errors.customerName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.customerName = 'Name must be at least 2 characters.';
  }

  const digits = extractPhoneDigits(input.phoneNumber);
  if (!input.phoneNumber.trim()) {
    errors.phoneNumber = 'Please enter a valid phone number so we can confirm your table.';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phoneNumber = 'Please enter a valid 10-digit mobile or phone number.';
  }

  const guestCount = Number(input.guests);
  if (!input.guests || Number.isNaN(guestCount) || !Number.isInteger(guestCount)) {
    errors.guests = 'Please select the number of guests.';
  } else if (guestCount < 1 || guestCount > 30) {
    errors.guests = 'Guest count must be between 1 and 30. For larger gatherings, please call or message us directly.';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please choose your preferred date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(input.preferredDate)) {
    errors.preferredDate = 'Please enter a valid date.';
  } else if (input.preferredDate < todayIso) {
    errors.preferredDate = 'Date cannot be in the past.';
  }

  if (!input.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred dining time.';
  }

  if (input.specialRequests.trim().length > 400) {
    errors.specialRequests = 'Special requests must be under 400 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatDisplayDate(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return isoDate;
  }
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function buildReservationWhatsAppUrl(
  input: ReservationFormInput,
  restaurantPhoneDigits: string = '917872216829'
): string {
  const cleanPhone = extractPhoneDigits(restaurantPhoneDigits) || '917872216829';
  const lines = [
    'Hello Olive Garden Restaurant, I would like to request a table reservation:',
    `Name: ${input.customerName.trim()}`,
    `Phone: ${input.phoneNumber.trim()}`,
    `Guests: ${input.guests}`,
    `Date: ${formatDisplayDate(input.preferredDate)}`,
    `Time: ${input.preferredTime}`,
  ];

  const note = input.specialRequests.trim();
  if (note) {
    lines.push(`Special Requests: ${note}`);
  }

  lines.push('Please let me know once my reservation is confirmed.');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
