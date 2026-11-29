import { customerContent } from './customerContent.js';

export const SITE_NAME = 'MINO Consulting KG';
export const DEFAULT_LANGUAGE = 'de';
export const DEVELOPMENT_SITE_URL = 'http://localhost:5173';
export const CONTACT_EMAIL = 'office@mino-consulting.at';
export const OFFICE_PHONE = '+43 1 90 680 200';
export const OFFICE_PHONE_HREF = 'tel:+43190680200';
export const MOBILE_PHONE = '+43 660 21 99 444';
export const MOBILE_PHONE_HREF = 'tel:+436602199444';
export const OFFICE_ADDRESS = 'Geblergasse 95/8, 1170 Wien';
export const OFFICE_STREET = 'Geblergasse 95/8';
export const OFFICE_POSTAL_CODE = '1170';
export const OFFICE_CITY = 'Wien';
export const OFFICE_COUNTRY = 'AT';
export const SUPPORTED_LANGUAGES = Object.freeze(['de', 'hr']);
// Meeting hours confirmed by the client (docs/client-facts.md, 29 Nov 2026).
// Days are schema.org DayOfWeek names, so each entry maps directly to an
// openingHoursSpecification; display code localizes the day names. Not rendered yet.
export const MEETING_HOURS = Object.freeze([
  Object.freeze({
    days: Object.freeze(['Monday', 'Wednesday', 'Friday']),
    opens: '09:00',
    closes: '18:00',
  }),
]);
export const MAP_EXTERNAL_URL = 'https://www.google.com/maps/search/?api=1&query=Geblergasse%2095%2F8%2C%201170%20Wien';
export const MAP_EMBED_URL = 'https://www.google.com/maps?q=Geblergasse%2095%2F8%2C%201170%20Wien&output=embed';
// Paths remain null until the complete, publication-approved records in
// customerContent.js are available. Rendering also requires both DE/HR alts.
export const HERO_IMAGE_PATH = customerContent.media.heroImage.path;
export const ADVISER_PORTRAIT_PATH = customerContent.media.adviserPortrait.path;
export const SOCIAL_IMAGE_PATH = customerContent.media.socialImage.path;

export function resolveSiteUrl(env = {}, { production = Boolean(env.PROD) } = {}) {
  const configuredUrl = env.VITE_SITE_URL?.trim();
  const approvedCustomerDomain = customerContent.productionDomain?.trim();
  if (approvedCustomerDomain) {
    const customerUrl = new URL(approvedCustomerDomain);
    if (customerUrl.protocol !== 'https:' || customerUrl.pathname !== '/' || customerUrl.search || customerUrl.hash) {
      throw new Error('customerContent.productionDomain must be an HTTPS origin without a path, query or fragment.');
    }
  }
  const resolvedUrl = approvedCustomerDomain || configuredUrl;

  if (!resolvedUrl && production) {
    throw new Error(
      'Missing VITE_SITE_URL. Set it to the public production origin before building (for example https://example.com).',
    );
  }

  return (resolvedUrl || DEVELOPMENT_SITE_URL).replace(/\/+$/, '');
}

export function absoluteUrl(siteUrl, path) {
  return `${siteUrl}${path === '/' ? '/' : path}`;
}

export const SITE_URL = resolveSiteUrl(import.meta.env);
