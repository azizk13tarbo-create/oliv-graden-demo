export interface OpeningHourDay {
  day: string;
  isOpen: boolean;
  openTime: string; // "HH:MM" 24-hour format
  closeTime: string; // "HH:MM" 24-hour format
  note: string;
}

export type OpenStatusState = 'open' | 'closed' | 'unconfigured';

export interface CurrentOpenStatus {
  state: OpenStatusState;
  label: string;
  detail: string;
  todayIndex: number; // 0 = Monday ... 6 = Sunday
}

export const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export function parseTimeToMinutes(hhmm: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(hhmm.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function formatTime12h(hhmm: string): string {
  const mins = parseTimeToMinutes(hhmm);
  if (mins === null) return hhmm || '—';
  const hour24 = Math.floor(mins / 60);
  const minute = mins % 60;
  const suffix = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, '0')} ${suffix}`;
}

export function getMondayBasedDayIndex(date: Date): number {
  const jsDay = date.getDay(); // 0 = Sunday, 1 = Monday ... 6 = Saturday
  return jsDay === 0 ? 6 : jsDay - 1;
}

export function getCurrentOpenStatus(
  hours: OpeningHourDay[],
  hoursConfigured: boolean,
  now: Date = new Date()
): CurrentOpenStatus {
  const todayIndex = getMondayBasedDayIndex(now);

  if (!hoursConfigured) {
    return {
      state: 'unconfigured',
      label: 'Daily Dining Service',
      detail: 'Call +91 7872216829 or WhatsApp to confirm today’s dining timings.',
      todayIndex,
    };
  }

  const todayEntry = hours[todayIndex];
  if (!todayEntry) {
    return {
      state: 'closed',
      label: 'Currently Closed',
      detail: 'Schedule unavailable for today.',
      todayIndex,
    };
  }

  if (!todayEntry.isOpen) {
    return {
      state: 'closed',
      label: 'Closed Today',
      detail: todayEntry.note.trim() || `Closed on ${todayEntry.day}.`,
      todayIndex,
    };
  }

  const openMins = parseTimeToMinutes(todayEntry.openTime);
  const closeMins = parseTimeToMinutes(todayEntry.closeTime);
  if (openMins === null || closeMins === null) {
    return {
      state: 'unconfigured',
      label: 'Check Timings',
      detail: 'Call +91 7872216829 for today’s service hours.',
      todayIndex,
    };
  }

  const currentMins = now.getHours() * 60 + now.getMinutes();

  // Normal same-day window (e.g., 11:00 to 23:00)
  if (closeMins > openMins) {
    if (currentMins >= openMins && currentMins < closeMins) {
      return {
        state: 'open',
        label: 'Currently Open',
        detail: `Open today until ${formatTime12h(todayEntry.closeTime)}`,
        todayIndex,
      };
    }
    if (currentMins < openMins) {
      return {
        state: 'closed',
        label: 'Currently Closed',
        detail: `Opens today at ${formatTime12h(todayEntry.openTime)}`,
        todayIndex,
      };
    }
    return {
      state: 'closed',
      label: 'Currently Closed',
      detail: `Closed for today (${formatTime12h(todayEntry.openTime)} – ${formatTime12h(todayEntry.closeTime)})`,
      todayIndex,
    };
  }

  // Overnight window (e.g., 18:00 to 01:00)
  if (closeMins < openMins) {
    if (currentMins >= openMins || currentMins < closeMins) {
      return {
        state: 'open',
        label: 'Currently Open',
        detail: `Open until ${formatTime12h(todayEntry.closeTime)}`,
        todayIndex,
      };
    }
    return {
      state: 'closed',
      label: 'Currently Closed',
      detail: `Opens today at ${formatTime12h(todayEntry.openTime)}`,
      todayIndex,
    };
  }

  // Open 24 hours if open == close
  return {
    state: 'open',
    label: 'Open 24 Hours',
    detail: 'Serving guests all day.',
    todayIndex,
  };
}
