import { MEETING_HOURS } from './site.js';
import { isAustrianOfficeClosed } from './austrianClosures.js';

export const BOOKING_TIME_ZONE = 'Europe/Vienna';
export const BOOKING_EARLIEST_DAYS_AHEAD = 1;
export const BOOKING_WINDOW_WEEKS = 8;
export const BOOKING_TIME_STEP_MINUTES = 30;
export const BOOKING_LAST_START_BUFFER_MINUTES = 30;

function dateAtUtcNoon(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T12:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
}

function dateValue(date) {
  return date.toISOString().slice(0, 10);
}

function addCalendarDays(value, days) {
  const date = dateAtUtcNoon(value);
  if (!date) return null;
  date.setUTCDate(date.getUTCDate() + days);
  return dateValue(date);
}

function weekdayForDate(value) {
  const date = dateAtUtcNoon(value);
  return date
    ? new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'UTC' }).format(date)
    : null;
}

function minutesFromClock(value) {
  const match = /^(\d{2}):(\d{2})$/.exec(value ?? '');
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function clockFromMinutes(value) {
  return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
}

export function getCalendarDateInTimeZone(now = new Date(), timeZone = BOOKING_TIME_ZONE) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function getMillisecondsUntilNextCalendarDate(now = new Date(), timeZone = BOOKING_TIME_ZONE) {
  const timestamp = now.getTime();
  const currentDate = getCalendarDateInTimeZone(now, timeZone);
  let lower = timestamp;
  let upper = timestamp + 36 * 60 * 60 * 1000;

  while (getCalendarDateInTimeZone(new Date(upper), timeZone) === currentDate) {
    upper += 12 * 60 * 60 * 1000;
  }

  while (upper - lower > 1) {
    const midpoint = Math.floor((lower + upper) / 2);
    if (getCalendarDateInTimeZone(new Date(midpoint), timeZone) === currentDate) lower = midpoint;
    else upper = midpoint;
  }

  return Math.max(1, upper - timestamp);
}

export function formatBookingDate(value, language, timeZone = BOOKING_TIME_ZONE) {
  const date = dateAtUtcNoon(value);
  if (!date) return '';
  const locale = language === 'hr' ? 'hr' : 'de-AT';
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(date);
}

export function getBookingTimeOptions(date, meetingHours = MEETING_HOURS) {
  const weekday = weekdayForDate(date);
  if (!weekday || !Array.isArray(meetingHours)) return [];

  const options = new Set();
  for (const entry of meetingHours) {
    if (!Array.isArray(entry.days) || !entry.days.includes(weekday)) continue;
    const opens = minutesFromClock(entry.opens);
    const closes = minutesFromClock(entry.closes);
    if (opens === null || closes === null || closes <= opens) continue;
    const lastStart = closes - BOOKING_LAST_START_BUFFER_MINUTES;
    for (let time = opens; time <= lastStart; time += BOOKING_TIME_STEP_MINUTES) {
      options.add(clockFromMinutes(time));
    }
  }

  return [...options].sort((left, right) => minutesFromClock(left) - minutesFromClock(right));
}

export function getBookingDateOptions({
  language = 'de',
  meetingHours = MEETING_HOURS,
  now = new Date(),
  timeZone = BOOKING_TIME_ZONE,
  earliestDaysAhead = BOOKING_EARLIEST_DAYS_AHEAD,
  weeksAhead = BOOKING_WINDOW_WEEKS,
} = {}) {
  if (!Array.isArray(meetingHours) || meetingHours.length === 0) return [];
  const today = getCalendarDateInTimeZone(now, timeZone);
  const firstDate = addCalendarDays(today, earliestDaysAhead);
  const lastDate = addCalendarDays(today, weeksAhead * 7);
  if (!firstDate || !lastDate) return [];

  const options = [];
  for (let value = firstDate; value <= lastDate; value = addCalendarDays(value, 1)) {
    if (isAustrianOfficeClosed(value)) continue;
    if (getBookingTimeOptions(value, meetingHours).length === 0) continue;
    options.push({ value, label: formatBookingDate(value, language, timeZone) });
  }
  return options;
}
