import { absoluteRouteUrl, absoluteUrl, getSiteBasePath } from './siteUrl.js';
import { customerContent } from './customerContent.js';

export { absoluteRouteUrl, absoluteUrl, getDeploymentBasePath, getSiteBasePath, getViteBasePath, robotsDirective } from './siteUrl.js';

export const SITE_NAME = 'MINO Consulting KG';
export const BUSINESS_DOMAIN = 'www.mino.co.at';
export const DEFAULT_LANGUAGE = 'de';
export const DEVELOPMENT_SITE_URL = 'http://localhost:5173';
export const CONTACT_EMAIL = 'office@mino.co.at';
export const OFFICE_PHONE = '+43 1 90 680 200';
export const OFFICE_PHONE_HREF = 'tel:+43190680200';
export const MOBILE_PHONE = '+43 660 21 99 444';
export const MOBILE_PHONE_HREF = 'tel:+436602199444';
export const WHATSAPP_URL = 'https://wa.me/436602199444';
export const OFFICE_ADDRESS = 'Geblergasse 95/8, 1170 Wien';
export const OFFICE_STREET = 'Geblergasse 95/8';
export const OFFICE_POSTAL_CODE = '1170';
export const OFFICE_CITY = 'Wien';
// District is verified from the official Statistics Austria directory; see docs/client-facts.md.
export const OFFICE_DISTRICT = 'Hernals';
export const OFFICE_COUNTRY = 'AT';
export const SUPPORTED_LANGUAGES = Object.freeze(['de', 'hr']);
export const LEGAL_VERSION_DATE = Object.freeze({ year: 2026, month: 11 });

export function formatLegalVersion(language) {
  const monthNames = {
    de: { 11: 'November' },
    hr: { 11: 'Studeni' },
  };
  const month = monthNames[language]?.[LEGAL_VERSION_DATE.month] ?? monthNames.de[LEGAL_VERSION_DATE.month];
  return `${month} ${LEGAL_VERSION_DATE.year}`;
}
// Consultation availability confirmed by the client (docs/client-facts.md, 2 Dec 2026).
// These are not general walk-in business hours. Entries map to
// ContactPoint.hoursAvailable; formatMeetingHours localizes the day names.
export const MEETING_HOURS = Object.freeze([
  Object.freeze({
    days: Object.freeze(['Monday', 'Tuesday', 'Wednesday', 'Thursday']),
    opens: '09:00',
    closes: '18:00',
  }),
  Object.freeze({
    days: Object.freeze(['Friday']),
    opens: '09:00',
    closes: '15:00',
  }),
]);

// Static day names keep the output identical in Node (build scripts, later
// prerendering) and in the browser; Intl output depends on the ICU build.
const MEETING_DAY_NAMES = Object.freeze({
  de: Object.freeze({ Monday: 'Montag', Tuesday: 'Dienstag', Wednesday: 'Mittwoch', Thursday: 'Donnerstag', Friday: 'Freitag', Saturday: 'Samstag', Sunday: 'Sonntag' }),
  hr: Object.freeze({ Monday: 'ponedjeljak', Tuesday: 'utorak', Wednesday: 'srijeda', Thursday: 'četvrtak', Friday: 'petak', Saturday: 'subota', Sunday: 'nedjelja' }),
});
const MEETING_LIST_JOINER = Object.freeze({ de: 'und', hr: 'i' });
const MEETING_TIME_SUFFIX = Object.freeze({ de: '\u00a0Uhr', hr: '' });
const WEEKDAY_ORDER = Object.freeze(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);

function formatMeetingDays(days, language) {
  const first = days[0];
  const last = days.at(-1);
  const isConsecutive = days.every((day, index) => WEEKDAY_ORDER.indexOf(day) === WEEKDAY_ORDER.indexOf(first) + index);
  if (days.length > 1 && isConsecutive) {
    const joiner = language === 'de' ? ' bis ' : '–';
    return `${MEETING_DAY_NAMES[language][first]}${joiner}${MEETING_DAY_NAMES[language][last]}`;
  }
  return joinList(days.map((day) => MEETING_DAY_NAMES[language][day]), MEETING_LIST_JOINER[language]);
}

function joinList(items, joiner) {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} ${joiner} ${items[items.length - 1]}`;
}

export function formatMeetingHours(language) {
  const lang = MEETING_DAY_NAMES[language] ? language : DEFAULT_LANGUAGE;
  return MEETING_HOURS.map((entry) => {
    const days = formatMeetingDays(entry.days, lang);
    return `${days} ${entry.opens}–${entry.closes}${MEETING_TIME_SUFFIX[lang]}`;
  }).join(', ');
}

// Display labels for verifiedBusinessFacts.consultationLanguages (language codes).
export const CONSULTATION_LANGUAGE_LABELS = Object.freeze({
  de: 'Deutsch und Kroatisch (BKS)',
  hr: 'njemački i hrvatski (BKS)',
});
export const CONSULTATION_LANGUAGE_PHRASES = Object.freeze({
  de: CONSULTATION_LANGUAGE_LABELS.de,
  hr: 'njemačkom i hrvatskom (BKS)',
});
export const MAP_EXTERNAL_URL = 'https://www.google.com/maps/search/?api=1&query=Geblergasse%2095%2F8%2C%201170%20Wien';
export const MAP_EMBED_URL = 'https://www.google.com/maps?q=Geblergasse%2095%2F8%2C%201170%20Wien&output=embed';
// Paths remain null until the complete, publication-approved records in
// customerContent.js are available. Rendering also requires both DE/HR alts.
export const ADVISER_PORTRAIT_PATH = customerContent.media.adviserPortrait.path;
export const SOCIAL_IMAGE_PATH = customerContent.media.socialImage.path;

export function resolveSiteUrl(env = {}, { production = Boolean(env?.PROD) } = {}) {
  const configuredUrl = env.VITE_SITE_URL?.trim();
  if (!configuredUrl && production) {
    throw new Error(
      'Missing VITE_SITE_URL. Set it to the public production origin before building (for example https://example.com).',
    );
  }

  const resolvedUrl = configuredUrl || DEVELOPMENT_SITE_URL;
  let parsedUrl;
  try {
    parsedUrl = new URL(resolvedUrl);
  } catch {
    throw new Error('VITE_SITE_URL must be an absolute URL.');
  }
  if (!['http:', 'https:'].includes(parsedUrl.protocol) || (production && parsedUrl.protocol !== 'https:')) {
    throw new Error('VITE_SITE_URL must use HTTPS in production.');
  }
  if (parsedUrl.search || parsedUrl.hash) throw new Error('VITE_SITE_URL cannot contain a query or fragment.');

  const basePath = getSiteBasePath(parsedUrl.href);
  return `${parsedUrl.origin}${basePath}`;
}

const siteEnvironment = import.meta.env ?? globalThis.process?.env ?? {};
export const SITE_BASE_URL = resolveSiteUrl(siteEnvironment);
export const SITE_BASE_PATH = getSiteBasePath(SITE_BASE_URL);
export const SITE_HOSTING_PROVIDER = siteEnvironment.VITE_HOSTING_PROVIDER?.trim() || 'GitHub Pages';
// Set VITE_SITE_URL in .env.production to this URL after the production host, DNS and HTTPS are ready.
export const PRODUCTION_SITE_BASE_URL = `https://${BUSINESS_DOMAIN}/`;
