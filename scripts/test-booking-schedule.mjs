import { access } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { MEETING_HOURS } from '../src/config/site.js';
import { getAustrianPublicHolidays, isAustrianOfficeClosed, isWithinClosedPeriod } from '../src/config/austrianClosures.js';
import {
  BOOKING_EARLIEST_DAYS_AHEAD,
  BOOKING_TIME_STEP_MINUTES,
  BOOKING_TIME_ZONE,
  BOOKING_WINDOW_WEEKS,
  formatBookingDate,
  getBookingDateOptions,
  getMillisecondsUntilNextCalendarDate,
  getBookingTimeOptions,
  getCalendarDateInTimeZone,
} from '../src/config/bookingSchedule.js';

const failures = [];
const checks = [];
const deploymentBase = '/minoconsult';
const fixedNow = new Date('2026-12-01T23:30:00.000Z');

function check(condition, message) {
  checks.push(message);
  if (!condition) failures.push(message);
}

function utcNoon(value) {
  return new Date(`${value}T12:00:00.000Z`);
}

function calendarDayDistance(from, to) {
  return Math.round((utcNoon(to).getTime() - utcNoon(from).getTime()) / 86_400_000);
}

function weekdayFor(value) {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'UTC' }).format(utcNoon(value));
}

function clockMinutes(value) {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

function clockLabel(totalMinutes) {
  return `${String(Math.floor(totalMinutes / 60)).padStart(2, '0')}:${String(totalMinutes % 60).padStart(2, '0')}`;
}

function findTimeOutsideConfiguredHours(date) {
  const weekday = weekdayFor(date);
  const ranges = MEETING_HOURS.filter((entry) => entry.days.includes(weekday));
  const slotsPerDay = 24 * 60 / BOOKING_TIME_STEP_MINUTES;
  return Array.from({ length: slotsPerDay }, (_, index) => clockLabel(index * BOOKING_TIME_STEP_MINUTES))
    .find((time) => ranges.every(({ opens, closes }) => {
      const minutes = clockMinutes(time);
      return minutes < clockMinutes(opens) || minutes >= clockMinutes(closes);
    }));
}

const todayInVienna = getCalendarDateInTimeZone(fixedNow, BOOKING_TIME_ZONE);
const deDateOptions = getBookingDateOptions({ language: 'de', meetingHours: MEETING_HOURS, now: fixedNow });
const hrDateOptions = getBookingDateOptions({ language: 'hr', meetingHours: MEETING_HOURS, now: fixedNow });
const configuredDateValues = deDateOptions.map((option) => option.value);

check(todayInVienna === '2026-12-02', 'Booking date calculations use the Europe/Vienna calendar date');
check(deDateOptions.length > 0 && JSON.stringify(configuredDateValues) === JSON.stringify(hrDateOptions.map((option) => option.value)), 'DE and HR receive the same scheduled calendar dates');
check(deDateOptions[0]?.value > todayInVienna
  && calendarDayDistance(todayInVienna, deDateOptions[0]?.value) >= BOOKING_EARLIEST_DAYS_AHEAD, 'The first offered date is after today');
check(deDateOptions.every(({ value }) => {
  const weekday = weekdayFor(value);
  return calendarDayDistance(todayInVienna, value) >= BOOKING_EARLIEST_DAYS_AHEAD
    && calendarDayDistance(todayInVienna, value) <= BOOKING_WINDOW_WEEKS * 7
    && MEETING_HOURS.some((entry) => entry.days.includes(weekday));
}), 'Every date is future, within the eight-week window, and listed in MEETING_HOURS');
check(calendarDayDistance(todayInVienna, deDateOptions.at(-1)?.value) >= (BOOKING_WINDOW_WEEKS - 1) * 7, 'The date list spans about eight weeks');
check(deDateOptions[0]?.label === 'Donnerstag, 3. Dezember 2026'
  && hrDateOptions[0]?.label === 'četvrtak, 3. prosinca 2026.', 'DE and HR labels use localized full weekday and date formats');
check(formatBookingDate('2026-12-03', 'de') === deDateOptions[0]?.label
  && formatBookingDate('2026-12-03', 'hr') === hrDateOptions[0]?.label, 'Date labels use the requested page locale and Vienna time zone');
const holidays2026 = getAustrianPublicHolidays(2026);
const holidays2027 = getAustrianPublicHolidays(2027);
check(['2026-04-06', '2026-05-14', '2026-05-25', '2026-06-04'].every((date) => holidays2026.has(date)), '2026 Easter-dependent Austrian holidays match the calendar');
check(['2027-03-29', '2027-05-06', '2027-05-17', '2027-05-27'].every((date) => holidays2027.has(date)), '2027 Easter-dependent Austrian holidays match the calendar');
check(['2026-12-24', '2026-12-31', '2027-01-01', '2027-01-06'].every((date) => isWithinClosedPeriod(date)), 'Christmas closure spans 24 December through 6 January across the year boundary');
check(!isWithinClosedPeriod('2026-12-03') && !isWithinClosedPeriod('2027-01-07'), 'Dates immediately outside the Christmas closure remain open');
check(!holidays2026.has('2026-04-03'), 'Good Friday is not treated as an Austrian statutory public holiday');
check(deDateOptions.every(({ value }) => !getAustrianPublicHolidays(Number(value.slice(0, 4))).has(value)), 'Offered dates exclude configured statutory holidays');
check(deDateOptions.every(({ value }) => !isAustrianOfficeClosed(value)), 'Offered dates exclude all public holidays and closed periods');
check(getMillisecondsUntilNextCalendarDate(new Date('2027-03-28T21:59:00.000Z')) === 60_000
  && getMillisecondsUntilNextCalendarDate(new Date('2026-10-25T22:59:00.000Z')) === 60_000,
'Next-date refresh delay follows Vienna midnight on both DST transition days');

for (const date of deDateOptions) {
  const weekday = weekdayFor(date.value);
  const applicableRanges = MEETING_HOURS.filter((entry) => entry.days.includes(weekday));
  const times = getBookingTimeOptions(date.value, MEETING_HOURS);
  const minutes = times.map(clockMinutes);
  check(times.length > 0 && minutes.every((time) => applicableRanges.some((entry) => {
    const opens = clockMinutes(entry.opens);
    const closes = clockMinutes(entry.closes);
    return time >= opens
      && time + 30 <= closes
      && (time - opens) % BOOKING_TIME_STEP_MINUTES === 0;
  })), `${date.value} offered times stay within the configured meeting hours`);
  if (applicableRanges.length === 1 && times.length > 0) {
    check(minutes[0] === clockMinutes(applicableRanges[0].opens)
      && minutes.at(-1) === clockMinutes(applicableRanges[0].closes) - 30, `${date.value} starts at opening and ends 30 minutes before closing`);
  }
}

const fixtureHours = [
  { days: ['Tuesday'], opens: '10:00', closes: '12:00' },
  { days: ['Thursday'], opens: '13:00', closes: '15:00' },
];
const fixtureDateOptions = getBookingDateOptions({ language: 'de', meetingHours: fixtureHours, now: fixedNow });
const fixtureFirstDate = fixtureDateOptions[0]?.value;
const fixtureTimes = getBookingTimeOptions(fixtureFirstDate, fixtureHours);
check(fixtureDateOptions.length > 0
  && fixtureDateOptions.every((option) => ['Tuesday', 'Thursday'].includes(weekdayFor(option.value)))
  && JSON.stringify(fixtureDateOptions.map((option) => option.value)) !== JSON.stringify(configuredDateValues), 'Fixture meeting days change the offered date options');
check(JSON.stringify(fixtureTimes) === JSON.stringify(['13:00', '13:30', '14:00', '14:30']), 'Fixture opening hours change the offered time options');

const browserCandidates = [
  process.env.PLAYWRIGHT_EXECUTABLE_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].filter(Boolean);
let executablePath;
for (const candidate of browserCandidates) {
  try {
    await access(candidate);
    executablePath = candidate;
    break;
  } catch {
    // Try the next browser.
  }
}
if (!executablePath) throw new Error('No Chromium browser found. Set PLAYWRIGHT_EXECUTABLE_PATH and rerun.');

const server = await preview({
  root: process.cwd(),
  preview: { host: '127.0.0.1', port: 0, strictPort: false },
  logLevel: 'error',
});
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({ executablePath, headless: true });

async function openBooking(page, language) {
  const route = language === 'hr' ? '/hr/' : '/';
  await page.goto(`${origin}${deploymentBase}${route}`, { waitUntil: 'domcontentloaded' });
  await page.locator('[data-booking-trigger="home-hero"]').click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('#booking-date').waitFor();
  return dialog;
}

async function fillRequiredFields(dialog, suffix) {
  await dialog.locator('#booking-name').fill(`Schedule Test ${suffix}`);
  await dialog.locator('#booking-email').fill(`schedule-${suffix}@example.invalid`);
}

try {
  for (const timezoneId of ['Pacific/Auckland', 'America/Los_Angeles']) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId });
    const page = await context.newPage();
    await page.clock.install({ time: fixedNow });

    for (const language of ['de', 'hr']) {
      const dialog = await openBooking(page, language);
      const dateSelect = dialog.locator('#booking-date');
      const dateOptions = await dateSelect.locator('option').evaluateAll((options) => options
        .filter((option) => option.value)
        .map((option) => ({ value: option.value, label: option.textContent.trim() })));
      const expectedDates = getBookingDateOptions({ language, meetingHours: MEETING_HOURS, now: fixedNow });
      check(await dateSelect.evaluate((select) => select.tagName === 'SELECT'), `${language} picker is a native select in ${timezoneId}`);
      check(JSON.stringify(dateOptions) === JSON.stringify(expectedDates), `${language} options are stable in ${timezoneId}`);
      check(await dialog.locator('#booking-time').isDisabled(), `${language} time options wait until a date is selected`);

      const chosenDate = expectedDates[0];
      await dateSelect.selectOption(chosenDate.value);
      const timeOptions = await dialog.locator('#booking-time option').evaluateAll((options) => options
        .map((option) => option.value)
        .filter(Boolean));
      const expectedTimes = getBookingTimeOptions(chosenDate.value, MEETING_HOURS);
      check(JSON.stringify(timeOptions) === JSON.stringify(expectedTimes), `${language} times follow the configured hours in ${timezoneId}`);

      await dialog.locator('#booking-time').selectOption(expectedTimes[0]);
      const dateLabel = await dateSelect.evaluate((select) => select.labels[0]?.querySelector('span')?.textContent.trim());
      const timeLabel = await dialog.locator('#booking-time').evaluate((select) => select.closest('fieldset').querySelector('legend').textContent.trim());
      await fillRequiredFields(dialog, `${language}-${timezoneId.replace(/[^A-Za-z]/g, '')}`);
      await dialog.locator('button[type="submit"]').click();
      const bookingLabels = await dialog.locator('dl > div').evaluateAll((items) => Object.fromEntries(items.map((item) => [
        item.querySelector('dt')?.textContent.trim(),
        item.querySelector('dd')?.textContent.trim(),
      ])));
      check(bookingLabels[dateLabel] === chosenDate.label, `${language} summary uses the localized selected date in ${timezoneId}`);
      const emailHref = await dialog.locator('.booking-summary-actions a[href^="mailto:"]').getAttribute('href');
      const emailBody = decodeURIComponent(emailHref ?? '');
      check(emailBody.includes(`${dateLabel}: ${chosenDate.label}`)
        && emailBody.includes(`${timeLabel}: ${expectedTimes[0]}`), `${language} email uses the same localized date and selected time in ${timezoneId}`);

      if (timezoneId === 'America/Los_Angeles') {
        await page.keyboard.press('Escape');
        const tamperedDateDialog = await openBooking(page, language);
        const invalidDate = addDays(expectedDates.at(-1).value, 1);
        await tamperedDateDialog.locator('#booking-date').evaluate((select, value) => {
          select.add(new Option('Tampered date', value));
        }, invalidDate);
        await tamperedDateDialog.locator('#booking-date').selectOption(invalidDate);
        await fillRequiredFields(tamperedDateDialog, `tampered-date-${language}`);
        await tamperedDateDialog.locator('button[type="submit"]').click();
        const expectedInvalidDate = language === 'hr' ? 'Odaberite ponuđeni datum.' : 'Wählen Sie einen angebotenen Tag.';
        check(await tamperedDateDialog.locator('#booking-date-error').textContent() === expectedInvalidDate
          && await tamperedDateDialog.locator('.booking-summary-actions a[href^="mailto:"]').count() === 0,
        `${language} tampered invalid date shows its validation message and produces no email`);

        await page.keyboard.press('Escape');
        const tamperedTimeDialog = await openBooking(page, language);
        await tamperedTimeDialog.locator('#booking-date').selectOption(expectedDates[0].value);
        const invalidTime = findTimeOutsideConfiguredHours(expectedDates[0].value);
        await tamperedTimeDialog.locator('#booking-time').evaluate((select, value) => {
          select.add(new Option('Tampered time', value));
        }, invalidTime);
        await tamperedTimeDialog.locator('#booking-time').selectOption(invalidTime);
        await fillRequiredFields(tamperedTimeDialog, `tampered-time-${language}`);
        await tamperedTimeDialog.locator('button[type="submit"]').click();
        const expectedInvalidTime = language === 'hr' ? 'Odaberite ponuđeno vrijeme.' : 'Wählen Sie eine angebotene Uhrzeit.';
        check(await tamperedTimeDialog.locator('#booking-time-error').textContent() === expectedInvalidTime
          && await tamperedTimeDialog.locator('.booking-summary-actions a[href^="mailto:"]').count() === 0,
        `${language} tampered out-of-hours time shows its validation message and produces no email`);
      } else {
        await page.keyboard.press('Escape');
      }
    }

    await context.close();
  }

  for (const scenario of [
    {
      label: 'expires at midnight',
      timezoneId: 'Pacific/Auckland',
      now: '2026-12-06T22:59:00.000Z',
      selectedDate: '2026-12-07',
      shouldExpire: true,
    },
    {
      label: 'remains valid at midnight',
      timezoneId: 'America/Los_Angeles',
      now: '2026-12-07T22:59:00.000Z',
      selectedDate: '2026-12-09',
      shouldExpire: false,
    },
  ]) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: scenario.timezoneId });
    const page = await context.newPage();
    await page.goto(`${origin}${deploymentBase}/`, { waitUntil: 'domcontentloaded' });
    await page.clock.install({ time: new Date(scenario.now) });
    await page.locator('[data-booking-trigger="home-hero"]').click();
    const dialog = page.getByRole('dialog');
    await dialog.locator('#booking-date').waitFor();
    const dateSelect = dialog.locator('#booking-date');
    const selectedOption = await dateSelect.locator(`option[value="${scenario.selectedDate}"]`).textContent();
    check(Boolean(selectedOption), `${scenario.label}: selected date is initially offered in Vienna time`);
    await dateSelect.selectOption(scenario.selectedDate);
    const timeOptions = getBookingTimeOptions(scenario.selectedDate, MEETING_HOURS);
    await dialog.locator('#booking-time').selectOption(timeOptions[0]);
    await fillRequiredFields(dialog, scenario.label.replaceAll(' ', '-'));

    await page.clock.runFor(120_000);

    const refreshedOptions = await dateSelect.locator('option').evaluateAll((options) => options
      .filter((option) => option.value)
      .map((option) => option.value));
    const expectedRefreshedOptions = getBookingDateOptions({
      language: 'de',
      meetingHours: MEETING_HOURS,
      now: new Date(Date.parse(scenario.now) + 120_000),
    }).map((option) => option.value);
    const selectedValue = await dateSelect.inputValue();
    check(JSON.stringify(refreshedOptions) === JSON.stringify(expectedRefreshedOptions)
      && (scenario.shouldExpire
        ? !refreshedOptions.includes(scenario.selectedDate) && selectedValue === ''
        : refreshedOptions.includes(scenario.selectedDate) && selectedValue === scenario.selectedDate),
    `${scenario.label}: options refresh and selection ${scenario.shouldExpire ? 'clears' : 'stays'}`);

    if (scenario.shouldExpire) {
      check(await dialog.locator('#booking-date-error').textContent() === 'Wählen Sie einen angebotenen Tag.',
        'Expired date shows the existing date validation message');
      await dialog.locator('button[type="submit"]').click();
      check(await dialog.locator('#booking-date-error').textContent() === 'Wählen Sie einen angebotenen Tag.'
        && await dialog.locator('.booking-summary-actions a[href^="mailto:"]').count() === 0,
      'Submitting after the selected date expires retains the error and creates no email');
    } else {
      check(await dialog.locator('#booking-date-error').count() === 0, 'Still-valid date has no expiry error');
      await dialog.locator('button[type="submit"]').click();
      await dialog.getByRole('heading', { name: 'Ihr Anfrageentwurf ist bereit' }).waitFor();
      const emailHref = await dialog.locator('.booking-summary-actions a[href^="mailto:"]').getAttribute('href');
      check(Boolean(emailHref) && decodeURIComponent(emailHref).includes(selectedOption.trim()),
        'Submitting after midnight succeeds with the still-valid selected date in the email');
    }

    await context.close();
  }

  const submitContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'America/Los_Angeles' });
  const submitPage = await submitContext.newPage();
  await submitPage.goto(`${origin}${deploymentBase}/`, { waitUntil: 'domcontentloaded' });
  await submitPage.clock.install({ time: new Date('2026-12-06T22:59:00.000Z') });
  await submitPage.locator('[data-booking-trigger="home-hero"]').click();
  const submitDialog = submitPage.getByRole('dialog');
  const submitDateSelect = submitDialog.locator('#booking-date');
  await submitDateSelect.waitFor();
  const submitDate = '2026-12-07';
  await submitDateSelect.selectOption(submitDate);
  await submitDialog.locator('#booking-time').selectOption(getBookingTimeOptions(submitDate, MEETING_HOURS)[0]);
  await fillRequiredFields(submitDialog, 'submit-after-midnight');
  await submitPage.clock.setFixedTime(new Date('2026-12-06T23:01:00.000Z'));
  check(await submitDateSelect.locator('option[value="2026-12-07"]').count() === 1,
    'Submit-time check starts with the pre-midnight list before its timer fires');
  await submitDialog.locator('button[type="submit"]').click();
  check(await submitDialog.locator('#booking-date').inputValue() === ''
    && await submitDialog.locator('#booking-date-error').textContent() === 'Wählen Sie einen angebotenen Tag.'
    && await submitDialog.locator('.booking-summary-actions a[href^="mailto:"]').count() === 0,
  'Fresh submit-time validation rejects a newly past date before the midnight timer fires');
  await submitContext.close();
} finally {
  await browser.close();
  await server.close();
}

if (failures.length) {
  console.error(`Booking schedule checks failed (${failures.length}/${checks.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Passed ${checks.length} booking schedule, localization, fixture, timezone and tamper checks.`);

function addDays(date, days) {
  const result = utcNoon(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}
