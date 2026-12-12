import { HERO_IMAGE } from '../src/config/heroImage.js';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { allPages, homeContentByLanguage } from '../src/config/routes.js';
import { filterTodoClientContent } from '../src/config/content.js';
import { createServiceSchemaNode, filterPublishedServices, getSchemaServices, services } from '../src/config/services.js';
import {
  ADVISER_PORTRAIT_PATH,
  CONSULTATION_LANGUAGE_LABELS,
  CONSULTATION_LANGUAGE_PHRASES,
  CONTACT_EMAIL,
  formatMeetingHours,
  absoluteRouteUrl,
  getSiteBasePath,
  MEETING_HOURS,
  MOBILE_PHONE,
  OFFICE_ADDRESS,
  OFFICE_PHONE,
  PRODUCTION_SITE_BASE_URL,
  resolveSiteUrl,
  robotsDirective,
} from '../src/config/site.js';
import {
  customerContent,
  getApprovedAdviserBiography,
  getApprovedImage,
  getApprovedProfessionalRegistration,
} from '../src/config/customerContent.js';
import { verifiedBusinessFacts } from '../src/config/verifiedBusinessFacts.js';
import { findForbiddenProfessionTerm, PROFESSION } from '../src/config/profession.js';

const checks = [];
const failures = [];

function check(condition, message) {
  checks.push(message);
  if (!condition) failures.push(message);
}

function stringsIn(value) {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(stringsIn);
  if (value && typeof value === 'object') return Object.values(value).flatMap(stringsIn);
  return [];
}

function stringsForKeys(value, keyPattern, matches = []) {
  if (!value || typeof value !== 'object') return matches;
  for (const [key, item] of Object.entries(value)) {
    if (typeof item === 'string' && keyPattern.test(key)) matches.push(item);
    else stringsForKeys(item, keyPattern, matches);
  }
  return matches;
}

function sourceFilesUnder(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? sourceFilesUnder(path) : [path];
  });
}

const contentSource = sourceFilesUnder(resolve('src/content'))
  .filter((path) => /\.(?:js|jsx|ts|tsx)$/i.test(path))
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n');
check(!findForbiddenProfessionTerm(contentSource), 'Unverified or withdrawn profession wording is absent from both language content trees');
const unverifiedProfessionFixture = { bibuVerified: false };
check(findForbiddenProfessionTerm('Bilanzbuchhalter', unverifiedProfessionFixture) === 'Bilanzbuchhalter'
  && findForbiddenProfessionTerm('Bilanzbuchhaltung', unverifiedProfessionFixture) === 'Bilanzbuchhaltung'
  && !findForbiddenProfessionTerm('Bilanzbuchhalter', PROFESSION)
  && !findForbiddenProfessionTerm('Bilanzbuchhaltung', PROFESSION),
'Profession terms are blocked when bibuVerified is false and allowed when it is true');
check(PROFESSION.bibuVerified === true, 'Bilanzbuchhaltung wording is enabled only by the verified profession config switch');

const marketingPages = allPages.filter((page) => page.kind !== 'legal');
const marketingText = marketingPages.flatMap(stringsIn).join('\n');
const allContentText = allPages.flatMap(stringsIn).join('\n');
const prohibitedGenericPhrases = [
  /maßgeschneiderte lösungen/i,
  /individuelle lösungen/i,
  /ganzheitliche beratung/i,
  /ihr verlässlicher partner/i,
  /höchste qualität/i,
  /im vereinbarten umfang/i,
  /maximale sicherheit/i,
  /individualna rješenja/i,
  /(?:u )?dogovorenom opsegu/i,
  /profesionalno knjigovodstvo/i,
  /spremni za sljedeći korak/i,
];

check(!/\b(?:TODO|TBD|Lorem ipsum|PLACEHOLDER)\b/i.test(marketingText), 'Public marketing content has no visible placeholder or TODO text');
check(!/\bTODO_CLIENT\b/.test(allContentText), 'Unconfirmed client content is filtered from all route data');
const copyWithoutExplicitTaxExclusions = marketingText.replace(/Einkommensteuererklärungen erstellen wir nicht|Ne izrađujemo Einkommensteuererklärungen/gi, '');
check(!/(?:Einkommensteuer)?erkl[aä]rung|porezn\w*\s+prijav/i.test(copyWithoutExplicitTaxExclusions), 'Public copy makes no tax-return preparation claims beyond the explicit service exclusion');
check(!/\[(?:ZIELGRUPPE|CILJNA SKUPINA|[A-Z_]{3,})\]/.test(marketingText), 'Public marketing content has no bracketed content variables');
for (const pattern of prohibitedGenericPhrases) {
  check(!pattern.test(marketingText), `Prohibited generic phrase is absent: ${pattern}`);
}

for (const language of ['de', 'hr']) {
  const home = homeContentByLanguage[language];
  const languageCopy = allPages.filter((page) => page.language === language).flatMap(stringsIn).join('\n');
  const selfReferencePatterns = language === 'de'
    ? [/\bwebsite\b/i, /\bwebseite\b/i, /\bdiese\s+seite\b/i, /\bdie\s+übersichten\b/i, /\bdiese\s+beschreibung\b/i]
    : [/\bweb[\s-]?stranica\b/i, /\bstranica\b/i];
  check(selfReferencePatterns.every((pattern) => !pattern.test(languageCopy)), `${language} content has no website or page self-reference`);
  check(home.hero.eyebrow == null && typeof home.hero.title === 'string' && Boolean(home.hero.body) && Boolean(home.hero.note), `${language} hero has a plain H1 and a confirmed first-meeting note`);
  check(Boolean(HERO_IMAGE.alt[language] && HERO_IMAGE.width > 0 && HERO_IMAGE.height > 0), `${language} hero artwork requires localized alt text and intrinsic dimensions`);
  check(home.about.eyebrow == null && Boolean(home.about.principalName && home.about.principalRole && home.about.summary), `${language} About section uses the adviser hierarchy without an eyebrow label`);
  check(home.about.facts == null && home.about.factsLabel == null, `${language} About keeps contact facts in the shared contact card only`);
  check(home.clientFit == null && home.localServices == null, `${language} home has no client-fit cards or secondary services row`);
  check(typeof home.servicesIntro.title === 'string' && typeof home.faq.title === 'string' && typeof home.contact.title === 'string'
    && home.services.every((service) => typeof service.title === 'string'), `${language} headings are plain strings without emphasis parts`);
  check(Boolean(home.contact.hoursLabel && home.contact.languagesLabel), `${language} hero contact card has hours and languages labels`);
  check(home.booking.responseBadge == null, `${language} booking dialog has no badge copy`);
  const expectedHoursAnswerPrefix = language === 'de' ? 'Gesprächstermine finden statt: ' : 'Termini za razgovor: ';
  check(MEETING_HOURS.length > 0
    && home.faq.items.some((item) => item.answer === `${expectedHoursAnswerPrefix}${formatMeetingHours(language)}.`),
  `${language} FAQ hours text matches formatMeetingHours from MEETING_HOURS`);
  const newClientsQuestion = home.faq.items.find((item) => language === 'de'
    ? item.question === 'Nehmen Sie neue Klientinnen und Klienten an?'
    : item.question === 'Primate li nove klijente?');
  const officeSwitchQuestion = home.faq.items.find((item) => language === 'de'
    ? item.question === 'Kann ich von meiner bisherigen Kanzlei wechseln?'
    : item.question === 'Mogu li prijeći iz dosadašnjeg računovodstvenog ureda?');
  check(verifiedBusinessFacts.acceptsNewClients
    ? newClientsQuestion?.answer === (language === 'de' ? 'Ja.' : 'Da.')
    : !newClientsQuestion, `${language} new-client FAQ follows the confirmed acceptance status`);
  check(verifiedBusinessFacts.acceptsClientsChangingOffice
    ? officeSwitchQuestion?.answer === (language === 'de'
      ? 'Ja. Wir übernehmen Klientinnen und Klienten, die ihre Kanzlei wechseln.'
      : 'Da. Preuzimamo klijente koji mijenjaju računovodstveni ured.')
    : !officeSwitchQuestion, `${language} office-switch FAQ follows the confirmed transfer status`);
  check(Boolean(CONSULTATION_LANGUAGE_LABELS[language]), `${language} consultation languages have a localized display label`);
  check(Boolean(CONSULTATION_LANGUAGE_PHRASES[language]), `${language} consultation languages have a localized sentence form`);
  check(!ADVISER_PORTRAIT_PATH || Boolean(getApprovedImage('adviserPortrait', language)?.alt), `${language} approved adviser photography requires localized alt text`);
  check(home.contact.cards.some((item) => item.value === CONTACT_EMAIL), `${language} home reads email from shared configuration`);
  check(home.contact.cards.some((item) => item.value === OFFICE_PHONE), `${language} home reads office phone from shared configuration`);
  check(home.contact.cards.some((item) => item.value === MOBILE_PHONE), `${language} home retains the mobile phone alternative`);
  check(home.contact.cards.some((item) => item.value === OFFICE_ADDRESS), `${language} home reads address from shared configuration`);
  check(home.contact.mapAddress == null && home.contact.mapTitle == null && home.contact.reassurance == null, `${language} contact content has no duplicate map facts or confirmation caveat`);
  check(!/website|web-stranica/i.test(`${home.contact.body} ${home.faq.items.map((item) => item.answer).join(' ')}`), `${language} marketing copy does not refer to the website`);
  check(home.booking.preferenceNote == null && !/bestätig|potvr/i.test(home.booking.successBody), `${language} confirmation caveat appears once in the booking form`);
  check((/unverbindliche Wünsche/i.test(home.booking.disclaimer) && /bestätig/i.test(home.booking.disclaimer))
    || (/neobvezujuće(?: su)? želje/i.test(home.booking.disclaimer) && /potvr/i.test(home.booking.disclaimer)), `${language} appointment dialog states its preference and confirmation caveat once`);
  check(home.faq.items.length >= 4, `${language} home FAQ keeps at least four confirmed answers visible`);
  check(language === 'de'
    ? home.booking.intro === 'Nennen Sie uns kurz Ihr Anliegen. Wir bereiten eine E-Mail vor, die Sie vor dem Senden prüfen können.'
    : home.booking.intro === 'Ukratko nam opišite svoj upit. Pripremit ćemo e-poruku koju možete provjeriti prije slanja.', `${language} appointment dialog uses the approved concise introduction`);
  check(/optional|neobavezno/i.test(home.booking.dateLabel) && /optional|neobavezno/i.test(home.booking.timeLabel), `${language} date and time labels identify optional preferences`);
  check(/Anfrage prüfen|Pregledajte upit/.test(home.booking.submit), `${language} appointment action remains an email review step`);
  check(!/(automatisch gesendet|automatski poslan)/i.test(stringsIn(home.booking).join(' ')), `${language} booking copy never claims automatic transmission`);
  check(!/(Termin jetzt buchen|Jetzt buchen)/i.test(stringsIn(home.cta).join(' ')), `${language} CTA does not imply a confirmed booking`);
  check(home.value == null, `${language} home no longer contains the duplicated intro/value section`);
  const expectedHomeServices = filterPublishedServices(services).filter((service) => service[language].homeCardTextKey);
  check(home.services.length === expectedHomeServices.length
    && new Set(home.services.map((service) => service.path)).size === expectedHomeServices.length
    && home.services.every((card) => expectedHomeServices.some((service) => service[language].route === card.path)), `${language} homepage cards match published registry services`);
  check(home.services[0]?.path === expectedHomeServices[0]?.[language].route, `${language} first homepage card matches the first published registry service with card content`);
  check(home.services.every((service) => service.body.split(/[.!?]+/).filter(Boolean).length === 1), `${language} homepage service descriptions use one sentence each`);
  const bookkeepingService = expectedHomeServices.find((service) => service.id === 'bookkeeping');
  const bookkeepingCard = bookkeepingService
    ? home.services.find((card) => card.path === bookkeepingService[language].route)
    : null;
  const bookkeepingCopy = bookkeepingCard ? stringsIn(bookkeepingCard).join(' ') : '';
  check(language === 'de' ? !/Lohnverrechnung/i.test(bookkeepingCopy) : !/obračun plaća/i.test(bookkeepingCopy), `${language} bookkeeping card does not duplicate payroll`);
}

const filteredFixture = filterTodoClientContent({
  list: ['Freigegeben', 'TODO_CLIENT'],
  legalSections: [
    { title: 'TODO_CLIENT – Berufsangaben', items: ['Unbestätigte Angaben'] },
    { title: 'Kontakt', items: ['office@example.invalid'] },
  ],
  faq: [
    { question: 'Offene Frage?', answer: 'TODO_CLIENT' },
    { question: 'Beantwortete Frage?', answer: 'Freigegebene Antwort' },
  ],
});
check(JSON.stringify(filteredFixture) === JSON.stringify({
  list: ['Freigegeben'],
  legalSections: [{ title: 'Kontakt', items: ['office@example.invalid'] }],
  faq: [{ question: 'Beantwortete Frage?', answer: 'Freigegebene Antwort' }],
}), 'Shared content filter removes unknown list entries, legal sections and FAQ items');

const publishedServiceFixture = filterPublishedServices([
  { id: 'shown', published: true },
  { id: 'hidden', published: false },
]);
check(JSON.stringify(publishedServiceFixture.map((service) => service.id)) === JSON.stringify(['shown']), 'Shared service filter excludes unpublished services');
const unpublishedSchemaServiceFixture = [{
  id: 'unpublished-schema-service',
  published: false,
  schemaService: true,
  de: { route: '/fixture-unpublished-service', shortName: 'Fixture service' },
  hr: { route: '/hr/fixture-unpublished-service', shortName: 'Fixture service' },
}];
const unpublishedSchemaFixture = getSchemaServices(unpublishedSchemaServiceFixture);
const unpublishedServiceNodes = [unpublishedSchemaServiceFixture[0].de.route, unpublishedSchemaServiceFixture[0].hr.route]
  .map((path) => createServiceSchemaNode(
    { kind: 'service', path, intro: 'Fixture page' },
    unpublishedSchemaFixture,
    { serviceId: `${path}#service`, providerId: '#fixture-organization' },
  ))
  .filter(Boolean);
check(Object.keys(unpublishedSchemaFixture).length === 0
  && unpublishedServiceNodes.length === 0,
  'Unpublished schema-service fixture emits no Service node');
const publishedServices = filterPublishedServices(services);
const publishedServiceRoutes = new Set(allPages.filter((page) => page.kind === 'service').map((page) => page.path));
check(publishedServices.every((service) => publishedServiceRoutes.has(service.de.route) && publishedServiceRoutes.has(service.hr.route))
  && services.filter((service) => !service.published).every((service) => !publishedServiceRoutes.has(service.de.route) && !publishedServiceRoutes.has(service.hr.route)), 'Generated service routes match the shared published flags');
check(services.filter((service) => service.scopeConfirmed).every((service) => service.schemaService)
  && services.filter((service) => service.schemaService).every((service) => service.scopeConfirmed), 'Service schema flags agree with confirmed scope');

function htmlFilesUnder(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = resolve(directory, entry.name);
    if (entry.isDirectory()) return htmlFilesUnder(entryPath);
    return entry.isFile() && entry.name.endsWith('.html') ? [entryPath] : [];
  });
}

const builtHtml = htmlFilesUnder(resolve('dist'));
check(builtHtml.length > 0, 'Generated route HTML exists before checking for unconfirmed client content');
check(builtHtml.every((path) => !/\bTODO_CLIENT\b/.test(readFileSync(path, 'utf8'))), 'TODO_CLIENT never reaches generated route HTML');
check(builtHtml.every((path) => !/\bATU10543606\b/.test(readFileSync(path, 'utf8'))), 'UID with a conflicting official check never reaches generated route HTML');

for (const [label, path] of [
  ['hero image', HERO_IMAGE.src],
  ['adviser portrait', ADVISER_PORTRAIT_PATH],
  ['social image', customerContent.media.socialImage.path],
]) {
  check(!path || (path.startsWith('/') && !/placeholder/i.test(path)), `Configured ${label} uses a local non-placeholder path`);
  check(!path || existsSync(resolve('public', path.replace(/^\//, ''))), `Configured ${label} exists in public assets`);
}

const customerControlledText = stringsIn(customerContent).join('\n');
check(!/\b(?:TODO|TBD|Lorem ipsum|PLACEHOLDER)\b/i.test(customerControlledText), 'Customer-controlled configuration contains no unresolved public tokens');
check(!Object.hasOwn(customerContent, 'productionDomain'), 'The active site URL has one source of truth in VITE_SITE_URL, not customer content');
check(PRODUCTION_SITE_BASE_URL === 'https://www.mino.co.at/', 'The reserved production origin remains configured without activating it');
check(getSiteBasePath('https://ristohajdukovic.github.io/minoconsult') === '/minoconsult', 'GitHub Pages canonical base preserves its project path');
check(getSiteBasePath(PRODUCTION_SITE_BASE_URL) === '', 'The reserved production origin uses the site root');
check(absoluteRouteUrl('https://ristohajdukovic.github.io/minoconsult', '/hr/knjigovodstvo-bec') === 'https://ristohajdukovic.github.io/minoconsult/hr/knjigovodstvo-bec/', 'Route URL generation retains a project base and trailing slash');
check(absoluteRouteUrl(PRODUCTION_SITE_BASE_URL, '/hr/knjigovodstvo-bec') === 'https://www.mino.co.at/hr/knjigovodstvo-bec/', 'Route URL generation switches cleanly to the reserved root domain');
check(resolveSiteUrl({ VITE_SITE_URL: 'https://preview.example.test/project/' }, { production: true }) === 'https://preview.example.test/project', 'Configured site URL accepts an origin with a base path and normalizes its trailing slash');
check(robotsDirective(false) === 'index, follow' && robotsDirective(true) === 'noindex, nofollow', 'Production and project-preview indexing policies are distinct and deterministic');
check(customerContent.professionalRegistration.url === null || /^https:\/\//i.test(customerContent.professionalRegistration.url), 'Professional registration URL is either null or HTTPS');
check(!Object.hasOwn(customerContent, 'newMandates'), 'Client acceptance status is held in one verified-business-facts record');
check(!Object.hasOwn(verifiedBusinessFacts, 'websiteLanguages'), 'Supported and consultation languages are not duplicated in verified business facts');
check(customerContent.formBookingDecision === null || typeof customerContent.formBookingDecision === 'string', 'Form and booking decision is null or an explicit approved value');
check(Boolean(getApprovedAdviserBiography('de')) === Boolean(getApprovedAdviserBiography('hr')), 'Approved adviser biography is published only with DE/HR parity');
check(Boolean(getApprovedProfessionalRegistration('de')) === Boolean(getApprovedProfessionalRegistration('hr')), 'Professional registration link is published only with DE/HR labels');
check(JSON.stringify(verifiedBusinessFacts.consultationLanguages) === JSON.stringify(['de', 'hr']), 'Consultation languages are stored as the confirmed language codes');

check(verifiedBusinessFacts.googleRating === null && verifiedBusinessFacts.googleReviewCount === null, 'No fake review rating or count is configured');
check(verifiedBusinessFacts.acceptsNewClients === true, 'Client acceptance status matches the questionnaire');
check(verifiedBusinessFacts.acceptsClientsChangingOffice === true, 'Clients switching from another office are accepted according to the questionnaire');
check(verifiedBusinessFacts.freeInitialConsultation === true && verifiedBusinessFacts.initialConsultationDurationMinutes.minimum === 30 && verifiedBusinessFacts.initialConsultationDurationMinutes.maximum === 60, 'Free first-meeting offer and duration match the questionnaire');
check(!/1997/.test(marketingText) || verifiedBusinessFacts.registeredSince?.startsWith('1997'), 'Any 1997 experience claim in marketing content is backed by the verified commercial register date');
check(!/(Antwort (?:innerhalb|in) \d|odgovor (?:u|unutar) \d)/i.test(marketingText), 'No unverified response time appears in marketing content');
check(!/(poreski savetnik|savetnik|preduzeće|izveštaj)/i.test(marketingPages.filter((page) => page.language === 'hr').flatMap(stringsIn).join(' ')), 'Croatian content contains no prohibited Serbian ekavian forms');

const servicePages = allPages.filter((page) => page.kind === 'service');
const employeeTaxPages = Object.fromEntries(servicePages
  .filter((page) => page.serviceId === 'employee-tax')
  .map((page) => [page.language, page]));
const employeeTaxDeCopy = employeeTaxPages.de ? stringsIn(employeeTaxPages.de).join(' ') : '';
const employeeTaxHrCopy = employeeTaxPages.hr ? stringsIn(employeeTaxPages.hr).join(' ') : '';
check(Boolean(employeeTaxPages.de && employeeTaxPages.hr
  && employeeTaxPages.de.path === '/arbeitnehmerveranlagung-wien'
  && employeeTaxPages.hr.path === '/hr/godisnji-obracun-poreza-zaposleni-bec'), 'Arbeitnehmerveranlagung has the configured German and Croatian service routes');
const employeeTaxService = services.find((service) => service.id === 'employee-tax');
check(employeeTaxService?.published === true && employeeTaxService.scopeConfirmed === true && employeeTaxService.schemaService === true
  && employeeTaxService.de.bookingLabel && employeeTaxService.hr.bookingLabel
  && /za zaposlene/.test(employeeTaxService.hr.shortName) && /za zaposlene/.test(employeeTaxService.hr.footerLabel), 'Arbeitnehmerveranlagung is published, scope-confirmed, schema-enabled, correctly labelled and available as a booking topic');
check(/Arbeitnehmerveranlagung/.test(employeeTaxDeCopy) && /Formular L1/.test(employeeTaxDeCopy)
  && /als Bote/.test(employeeTaxDeCopy) && /Vertretung.*nicht umfasst/.test(employeeTaxDeCopy)
  && /Einkommensteuererklärungen erstellen wir nicht.*Formular E1/.test(employeeTaxDeCopy), 'German employee-tax copy stays within the L1 messenger authorization and excludes E1 and representation');
check(/Arbeitnehmerveranlagung/.test(employeeTaxHrCopy) && /obrascem L1/.test(employeeTaxHrCopy)
  && /uz Vašu punomoć/.test(employeeTaxHrCopy) && /bez zastupanja/.test(employeeTaxHrCopy)
  && /Ne izrađujemo Einkommensteuererklärungen/.test(employeeTaxHrCopy), 'Croatian employee-tax copy explains L1 and excludes E1 and tax-authority representation');
check(/Gutschrift.*nicht garantiert/.test(employeeTaxDeCopy) && /povrat poreza nije zajamčen/i.test(employeeTaxHrCopy)
  && /Nachzahlung/.test(employeeTaxDeCopy) && /doplata/.test(employeeTaxHrCopy), 'Both employee-tax pages describe possible refunds and repayments without promising a refund');
const bookkeepingPages = Object.fromEntries(servicePages
  .filter((page) => page.serviceId === 'bookkeeping')
  .map((page) => [page.language, page]));
const deBookkeepingCopy = bookkeepingPages.de ? stringsIn(bookkeepingPages.de).join(' ') : '';
const hrBookkeepingCopy = bookkeepingPages.hr ? stringsIn(bookkeepingPages.hr).join(' ') : '';
check(verifiedBusinessFacts.uidNumber === null && !/\bATU10543606\b/.test(contentSource), 'UID is withheld from runtime content and config while official verification conflicts with the client-supplied value');
check(Boolean(bookkeepingPages.de?.intro.includes('monatlich oder vierteljährlich')
  && /gesetzlichen Vorgaben/i.test(bookkeepingPages.de.intro)
  && /Vorjahresumsatz/.test(deBookkeepingCopy)
  && /gesetzliche Ausnahmen/.test(deBookkeepingCopy)
  && /in bestimmten Fällen.*monatlicher Zeitraum möglich/.test(deBookkeepingCopy)
  && !/(?:€\s*100\.000|(?<!Vor)Jahresumsatz)/i.test(deBookkeepingCopy)), 'German bookkeeping copy uses prior-year rules and avoids the outdated €100,000 generalization');
check(Boolean(bookkeepingPages.hr?.intro.includes('mjesečno ili tromjesečno')
  && /zakonskim propisima/i.test(bookkeepingPages.hr.intro)
  && /promet u prethodnoj kalendarskoj godini/.test(hrBookkeepingCopy)
  && /zakonske iznimke/.test(hrBookkeepingCopy)
  && /određenim slučajevima možete odabrati mjesečno razdoblje/.test(hrBookkeepingCopy)
  && !/€\s*100\.000|godišnjeg prometa/i.test(hrBookkeepingCopy)), 'Croatian bookkeeping copy uses prior-year rules and avoids the outdated €100,000 generalization');
check(Boolean(bookkeepingPages.de?.limitations.some((item) => item.includes('Mit Ihrer Vollmacht')
  && item.includes('die UVA') && item.includes('Korrespondenz dazu'))
  && bookkeepingPages.hr?.limitations.some((item) => item.includes('Uz Vašu punomoć')
    && item.includes('prijavu UVA-e') && item.includes('o toj prijavi'))), 'Finanzamt correspondence is limited to the authorized UVA filing in both languages');
check(allPages.every((page) => page.kind !== 'service' || page.faq == null || page.faq.length >= 2), 'Service routes omit FAQ data when fewer than two confirmed answers remain');
check(allPages.every((page) => page.metaDescription.length >= 120 && page.metaDescription.length <= 160), 'Every route meta description is 120 to 160 characters');
const normalizedIntros = servicePages.map((page) => page.intro.toLocaleLowerCase(page.language).replace(/\s+/g, ' ').trim());
check(new Set(normalizedIntros).size === normalizedIntros.length, 'No service page duplicates another service introduction');

const headings = allPages.flatMap((page) => stringsForKeys(page, /(?:title|h1)$/i));
check(headings.every((heading) => !/\.$/.test(heading.trim())), 'Headings do not end with full stops');

for (const page of servicePages) {
  check(Boolean(page.h1 && page.ctaTitle && page.ctaBody), `${page.path} has an H1 and contextual primary CTA`);
  check(page.related.length > 0 && page.relatedLinkLabel, `${page.path} has meaningful related-service linking`);
  const hasScopeAppropriateLimitations = page.serviceId === 'business-consulting'
    ? (page.limitations?.length ?? 0) === 0
    : page.limitations?.length > 0;
  check(page.clientProvides?.length > 0 && hasScopeAppropriateLimitations, `${page.path} explains client inputs and shows only confirmed limitations`);
  check(page.related.every((path) => page.language === 'hr' ? path.startsWith('/hr/') : !path.startsWith('/hr/')), `${page.path} related links stay in the same language`);
  for (const key of ['whoFor', 'included', 'clientProvides', 'limitations']) {
    const entries = page[key] ?? [];
    const firstWords = entries.map((entry) => entry.toLocaleLowerCase(page.language).match(/[\p{L}\p{N}]+/u)?.[0]);
    check(firstWords.every((word, index) => index === 0 || word !== firstWords[index - 1]), `${page.path} ${key} avoids repeated list openings`);
  }
}

const pagesByPath = new Map(allPages.map((page) => [page.path, page]));
for (const page of servicePages.filter((entry) => entry.language === 'de')) {
  const counterpart = pagesByPath.get(page.alternatePaths.hr);
  for (const key of ['whoFor', 'included', 'clientProvides', 'process', 'faq']) {
    check((page[key]?.length ?? 0) === (counterpart?.[key]?.length ?? 0), `${page.path} and ${counterpart?.path} keep ${key} list parity`);
  }
}

const legalPages = allPages.filter((page) => page.kind === 'legal');
check(legalPages.every((page) => !page.ctaTitle && !page.related), 'Legal and privacy routes remain non-marketing pages');

if (failures.length) {
  console.error(`Content quality checks failed (${failures.length}/${checks.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Passed ${checks.length} bilingual content, trust, claim and service-structure checks.`);
