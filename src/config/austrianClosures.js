export const AUSTRIAN_PUBLIC_HOLIDAY_RULES = Object.freeze([
  Object.freeze({ month: 1, day: 1 }),
  Object.freeze({ month: 1, day: 6 }),
  Object.freeze({ easterOffset: 1 }), // Easter Monday
  Object.freeze({ month: 5, day: 1 }),
  Object.freeze({ easterOffset: 39 }), // Ascension Day
  Object.freeze({ easterOffset: 50 }), // Whit Monday
  Object.freeze({ easterOffset: 60 }), // Corpus Christi
  Object.freeze({ month: 8, day: 15 }),
  Object.freeze({ month: 10, day: 26 }),
  Object.freeze({ month: 11, day: 1 }),
  Object.freeze({ month: 12, day: 8 }),
  Object.freeze({ month: 12, day: 25 }),
  Object.freeze({ month: 12, day: 26 }),
]);

// Client answer says the office closes over Christmas; these inclusive dates are an assumption.
export const CHRISTMAS_CLOSED_PERIOD = Object.freeze({ startMonth: 12, startDay: 24, endMonth: 1, endDay: 6 });
export const CLOSED_PERIODS = Object.freeze([CHRISTMAS_CLOSED_PERIOD]);

function isoDate(year, month, day) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function addUtcDays(date, days) {
  const result = new Date(date.getTime());
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

export function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day, 12));
}

export function getAustrianPublicHolidays(year) {
  const easterSunday = getEasterSunday(year);
  return new Set(AUSTRIAN_PUBLIC_HOLIDAY_RULES.map((rule) => {
    if (rule.easterOffset != null) {
      const date = addUtcDays(easterSunday, rule.easterOffset);
      return isoDate(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
    }
    return isoDate(year, rule.month, rule.day);
  }));
}

function monthDay(dateValue) {
  const [, , month, day] = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue) ?? [];
  return month && day ? Number(month) * 100 + Number(day) : null;
}

export function isWithinClosedPeriod(dateValue, periods = CLOSED_PERIODS) {
  const value = monthDay(dateValue);
  if (value == null) return false;
  return periods.some(({ startMonth, startDay, endMonth, endDay }) => {
    const start = startMonth * 100 + startDay;
    const end = endMonth * 100 + endDay;
    return start <= end ? value >= start && value <= end : value >= start || value <= end;
  });
}

export function isAustrianOfficeClosed(dateValue, periods = CLOSED_PERIODS) {
  const match = /^(\d{4})-\d{2}-\d{2}$/.exec(dateValue ?? '');
  if (!match) return false;
  return getAustrianPublicHolidays(Number(match[1])).has(dateValue) || isWithinClosedPeriod(dateValue, periods);
}

export function formatClosureNote(language, periods = CLOSED_PERIODS) {
  const period = periods[0] ?? CHRISTMAS_CLOSED_PERIOD;
  const start = `${period.startDay}.${String(period.startMonth).padStart(2, '0')}.`;
  const end = `${period.endDay}.${period.endMonth}.`;
  return language === 'hr'
    ? `Ured ne radi blagdanima i od ${start} do ${end}.`
    : `An Feiertagen und von ${start} bis ${end} geschlossen.`;
}
