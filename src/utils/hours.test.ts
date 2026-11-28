import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatTime12h,
  getCurrentOpenStatus,
  parseTimeToMinutes,
  type OpeningHourDay,
} from './hours';

const SAMPLE_WEEK: OpeningHourDay[] = [
  { day: 'Monday', isOpen: true, openTime: '11:00', closeTime: '22:30', note: '' },
  { day: 'Tuesday', isOpen: false, openTime: '11:00', closeTime: '22:30', note: 'Weekly holiday' },
  { day: 'Wednesday', isOpen: true, openTime: '11:00', closeTime: '22:30', note: '' },
  { day: 'Thursday', isOpen: true, openTime: '11:00', closeTime: '22:30', note: '' },
  { day: 'Friday', isOpen: true, openTime: '11:00', closeTime: '23:00', note: '' },
  { day: 'Saturday', isOpen: true, openTime: '18:00', closeTime: '01:00', note: 'Late night' },
  { day: 'Sunday', isOpen: true, openTime: '11:00', closeTime: '23:00', note: '' },
];

test('parseTimeToMinutes parses valid 24h strings and rejects invalid inputs', () => {
  assert.equal(parseTimeToMinutes('00:00'), 0);
  assert.equal(parseTimeToMinutes('11:30'), 690);
  assert.equal(parseTimeToMinutes('23:59'), 1439);
  assert.equal(parseTimeToMinutes('24:00'), null);
  assert.equal(parseTimeToMinutes('bad'), null);
});

test('formatTime12h formats morning, noon, and evening times cleanly', () => {
  assert.equal(formatTime12h('00:00'), '12:00 AM');
  assert.equal(formatTime12h('11:00'), '11:00 AM');
  assert.equal(formatTime12h('12:30'), '12:30 PM');
  assert.equal(formatTime12h('22:30'), '10:30 PM');
});

test('getCurrentOpenStatus reports unconfigured honestly when hoursConfigured is false', () => {
  const mondayNoon = new Date(2026, 10, 23, 12, 0); // Monday
  const status = getCurrentOpenStatus(SAMPLE_WEEK, false, mondayNoon);
  assert.equal(status.state, 'unconfigured');
  assert.equal(status.todayIndex, 0);
});

test('getCurrentOpenStatus detects open and closed windows accurately', () => {
  const mondayOpen = new Date(2026, 10, 23, 13, 15); // Monday 1:15 PM
  assert.equal(getCurrentOpenStatus(SAMPLE_WEEK, true, mondayOpen).state, 'open');

  const mondayBeforeOpen = new Date(2026, 10, 23, 9, 30); // Monday 9:30 AM
  const before = getCurrentOpenStatus(SAMPLE_WEEK, true, mondayBeforeOpen);
  assert.equal(before.state, 'closed');
  assert.match(before.detail, /11:00 AM/);

  const tuesdayClosed = new Date(2026, 10, 24, 14, 0); // Tuesday
  const tues = getCurrentOpenStatus(SAMPLE_WEEK, true, tuesdayClosed);
  assert.equal(tues.state, 'closed');
  assert.equal(tues.detail, 'Weekly holiday');
});

test('getCurrentOpenStatus supports overnight opening hours', () => {
  const saturdayLate = new Date(2026, 10, 28, 23, 30); // Saturday 11:30 PM
  assert.equal(getCurrentOpenStatus(SAMPLE_WEEK, true, saturdayLate).state, 'open');

  const saturdayAfternoon = new Date(2026, 10, 28, 15, 0); // Saturday 3:00 PM
  assert.equal(getCurrentOpenStatus(SAMPLE_WEEK, true, saturdayAfternoon).state, 'closed');
});
