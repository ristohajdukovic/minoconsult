import { allPages, routePairs, homeContentByLanguage } from './routes.js';
import { services } from './services.js';
import {
  absoluteRouteUrl,
  CONTACT_EMAIL,
  CONSULTATION_LANGUAGE_PHRASES,
  formatMeetingHours,
  MOBILE_PHONE,
  OFFICE_CITY,
  OFFICE_DISTRICT,
  OFFICE_POSTAL_CODE,
  OFFICE_STREET,
  OFFICE_PHONE,
  SITE_NAME,
  WHATSAPP_URL,
} from './site.js';
import { verifiedBusinessFacts } from './verifiedBusinessFacts.js';
import { PROFESSION } from './profession.js';

function lowercaseFirst(value) {
  return value ? `${value.charAt(0).toLocaleLowerCase()}${value.slice(1)}` : value;
}

function normalizedBaseUrl(siteBaseUrl) {
  return `${siteBaseUrl.replace(/\/+$/, '')}/`;
}

export function markdownPathForRoute(routePath) {
  const route = routePath.replace(/^\/+|\/+$/g, '');
  return route ? `${route}/index.md` : 'index.md';
}

export function markdownUrlForPage(page, siteBaseUrl) {
  return `${normalizedBaseUrl(siteBaseUrl)}${markdownPathForRoute(page.path)}`;
}

export function htmlFileForPage(page, distDir) {
  const route = page.path.replace(/^\/+|\/+$/g, '');
  return route ? `${distDir}/${route}/index.html` : `${distDir}/index.html`;
}

function pageHeading(page) {
  return page.h1 ?? page.hero?.title ?? page.title;
}

function pageDescription(page) {
  if (page.kind !== 'service') return page.metaDescription ?? page.intro ?? page.hero?.body ?? '';
  const registryEntry = services.find((service) => service.id === page.serviceId);
  if (!registryEntry?.scopeConfirmed) return page.intro;
  const scope = page.included?.length ? ` ${page.includedTitle}: ${page.included.join('; ')}.` : '';
  const limitations = page.limitations?.length
    ? ` ${page.limitationsTitle ?? homeContentByLanguage[page.language].servicePageUi.limits}: ${page.limitations.join('; ')}`
    : '';
  return `${page.intro}${scope}${limitations}`;
}

function pageIntroduction(page) {
  return page.intro ?? page.hero?.body ?? '';
}

function markdownList(items = []) {
  return items.map((item) => `- ${item}`).join('\n');
}

function renderFaq(items = [], title) {
  if (!items.length) return '';
  return [
    `## ${title}`,
    ...items.flatMap(({ question, answer }) => [`### ${question}`, '', answer, '']),
  ].join('\n').trimEnd();
}

function renderHomeMarkdown(page, siteBaseUrl) {
  const language = page.language;
  const contactRoute = language === 'hr' ? '/hr/' : '/';
  const contactUrl = `${absoluteRouteUrl(siteBaseUrl, contactRoute)}#contact`;
  const services = page.services.map((service) => `- **${service.title}:** ${service.body}`).join('\n');
  const consultationFormats = verifiedBusinessFacts.consultationFormats
    .map((format) => lowercaseFirst(page.booking.modeLabels[format]))
    .join(language === 'de' ? ' oder ' : ' ili ');
  const hours = formatMeetingHours(language);
  const acceptingClients = verifiedBusinessFacts.acceptsNewClients
    ? language === 'de' ? 'MINO Consulting KG nimmt neue Klientinnen und Klienten an.' : 'MINO Consulting KG prima nove klijente.'
    : '';
  const changingOffice = verifiedBusinessFacts.acceptsClientsChangingOffice
    ? language === 'de'
      ? 'MINO Consulting KG übernimmt Klientinnen und Klienten, die ihre bisherige Kanzlei wechseln.'
      : 'MINO Consulting KG preuzima klijente koji mijenjaju dosadašnji računovodstveni ured.'
    : '';
  const bookingSummary = language === 'de'
    ? 'Das Formular reserviert keinen Termin. Es bereitet eine E-Mail-Anfrage vor, die Sie prüfen und selbst senden.'
    : 'Obrazac ne rezervira termin. Priprema upit e-poštom koji sami provjeravate i šaljete.';
  const lines = [
    `# ${pageHeading(page)}`,
    '',
    pageIntroduction(page),
    '',
    language === 'de'
      ? `**Unternehmen:** ${SITE_NAME}, ${verifiedBusinessFacts.legalForm}.`
      : `**Društvo:** ${SITE_NAME}, ${verifiedBusinessFacts.legalForm}.`,
    language === 'de'
      ? `**Geschäftsführer:** ${verifiedBusinessFacts.principalName}, ${verifiedBusinessFacts.professionalTitle}.`
      : `**Direktor društva:** ${verifiedBusinessFacts.principalName} (${verifiedBusinessFacts.professionalTitle}).`,
    language === 'de'
      ? `**Berechtigung der Gesellschaft:** ${PROFESSION.imprint.de.authorization}.`
      : `**Ovlast društva:** ${PROFESSION.imprint.hr.authorization}.`,
    `**${language === 'de' ? 'Adresse' : 'Adresa'}:** ${OFFICE_STREET}, ${OFFICE_DISTRICT}, ${OFFICE_POSTAL_CODE} ${OFFICE_CITY}, ${language === 'de' ? 'Österreich' : 'Austrija'}.`,
    `**${language === 'de' ? 'Telefon' : 'Telefon'}:** ${OFFICE_PHONE}; ${MOBILE_PHONE}.`,
    `**E-Mail:** [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}).`,
    `**WhatsApp Business:** [${WHATSAPP_URL}](${WHATSAPP_URL}).`,
    language === 'de'
      ? `**Sprachen:** Beratung auf ${CONSULTATION_LANGUAGE_PHRASES.de}.`
      : `**Jezici:** Savjetovanje je na ${CONSULTATION_LANGUAGE_PHRASES.hr}.`,
    language === 'de'
      ? `**Beratung:** Das Erstgespräch ist ${verifiedBusinessFacts.freeInitialConsultation ? 'kostenlos' : 'entgeltlich'} und dauert ${verifiedBusinessFacts.initialConsultationDurationMinutes.minimum} bis ${verifiedBusinessFacts.initialConsultationDurationMinutes.maximum} Minuten. Gespräche finden ${consultationFormats} statt. Sprechzeiten: ${hours}.`
      : `**Razgovor:** Prvi je razgovor ${verifiedBusinessFacts.freeInitialConsultation ? 'besplatan' : 'uz naknadu'} i traje od ${verifiedBusinessFacts.initialConsultationDurationMinutes.minimum} do ${verifiedBusinessFacts.initialConsultationDurationMinutes.maximum} minuta. Razgovori se održavaju ${consultationFormats}. Vrijeme za sastanke: ${hours}.`,
    acceptingClients,
    changingOffice,
    bookingSummary,
    '',
    `## ${page.servicesIntro.title}`,
    '',
    services,
    '',
    `## ${language === 'de' ? 'Über MINO Consulting KG' : 'O društvu MINO Consulting KG'}`,
    '',
    page.about.summary,
    '',
    `## ${page.faq.title}`,
    '',
    ...page.faq.items.flatMap(({ question, answer }) => [`### ${question}`, '', answer, '']),
    `## ${language === 'de' ? 'Kontakt' : 'Kontakt'}`,
    '',
    `[${language === 'de' ? 'Kontakt aufnehmen' : 'Kontaktirajte nas'}](${contactUrl})`,
    '',
  ];
  return lines.filter((line) => line !== '').join('\n').replace(/\n{3,}/g, '\n\n');
}

function renderServiceMarkdown(page) {
  const lines = [
    `# ${pageHeading(page)}`,
    '',
    pageIntroduction(page),
    '',
  ];
  const groups = [
    [page.whoForTitle, page.whoFor],
    [page.includedTitle, page.included],
    [page.clientProvidesTitle ?? homeContentByLanguage[page.language].servicePageUi.provides, page.clientProvides],
    [page.limitationsTitle ?? homeContentByLanguage[page.language].servicePageUi.limits, page.limitations],
  ];
  for (const [title, items] of groups) {
    if (!title || !items?.length) continue;
    lines.push(`## ${title}`, '', markdownList(items), '');
  }
  if (page.process?.length) {
    lines.push(`## ${page.processTitle}`, '');
    page.process.forEach((step, index) => {
      lines.push(`${index + 1}. **${step.title}:** ${step.body}`);
    });
    lines.push('');
  }
  if (page.faq?.length) lines.push(renderFaq(page.faq, homeContentByLanguage[page.language].servicePageUi.faq), '');
  if (page.ctaTitle || page.ctaBody) {
    lines.push(`## ${page.ctaTitle}`, '', page.ctaBody, '');
  }
  return lines.join('\n').trimEnd();
}

function renderLegalMarkdown(page) {
  const lines = [`# ${pageHeading(page)}`, '', page.intro, ''];
  for (const section of page.sections) {
    lines.push(`## ${section.title}`, '');
    if (section.paragraphs) {
      for (const paragraph of section.paragraphs) lines.push(paragraph, '');
    }
    if (section.items) lines.push(markdownList(section.items), '');
  }
  return lines.join('\n').trimEnd();
}

export function renderPageMarkdown(page, siteBaseUrl) {
  const body = page.kind === 'home'
    ? renderHomeMarkdown(page, siteBaseUrl)
    : page.kind === 'service'
      ? renderServiceMarkdown(page)
      : renderLegalMarkdown(page);
  const language = page.language === 'de' ? 'de-AT' : 'hr';
  const contactPath = page.language === 'hr' ? '/hr/' : '/';
  const contactUrl = `${absoluteRouteUrl(siteBaseUrl, contactPath)}#contact`;
  const canonicalUrl = absoluteRouteUrl(siteBaseUrl, page.path);
  return [
    '---',
    `lang: ${language}`,
    '---',
    '',
    body,
    '',
    `**${page.language === 'de' ? 'Kontakt' : 'Kontakt'}:** [${page.language === 'de' ? 'Kontaktseite' : 'Kontaktna stranica'}](${contactUrl})`,
    `**${page.language === 'de' ? 'Kanonische HTML-Seite' : 'Kanonska HTML stranica'}:** [${canonicalUrl}](${canonicalUrl})`,
    '',
  ].join('\n');
}

function pageLinksForLanguage(language, siteBaseUrl) {
  const pages = allPages.filter((page) => page.language === language);
  const homePage = pages.find((page) => page.kind === 'home');
  const legalPages = pages.filter((page) => page.kind === 'legal');
  const contentLabel = language === 'de' ? 'Deutsche Inhalte' : 'Sadržaj na hrvatskom';
  const categories = [
    [language === 'de' ? 'Startseite' : 'Početna stranica', [homePage]],
    [language === 'de' ? 'Leistungen' : 'Usluge', routePairs.map((pair) => pair[language]).filter((page) => page.kind === 'service')],
    [language === 'de' ? 'Kontakt und Rechtliches' : 'Kontakt i pravne informacije', legalPages],
  ];
  const output = [`## ${contentLabel}`, ''];
  for (const [heading, categoryPages] of categories) {
    if (!categoryPages.length) continue;
    output.push(`### ${heading}`, '');
    for (const page of categoryPages) {
      const description = pageDescription(page);
      output.push(`- [${pageHeading(page)}](${markdownUrlForPage(page, siteBaseUrl)}): ${description}`);
    }
    output.push('');
  }
  return output.join('\n').trimEnd();
}

function renderLocalizedBusinessFacts(language) {
  const home = homeContentByLanguage[language];
  const formats = verifiedBusinessFacts.consultationFormats.map((format) => lowercaseFirst(home.booking.modeLabels[format]));
  const localizedFormats = formats.join(language === 'de' ? ' oder ' : ' ili ');
  const hours = formatMeetingHours(language);
  const acceptingClients = verifiedBusinessFacts.acceptsNewClients
    ? language === 'de' ? 'MINO Consulting KG nimmt neue Klientinnen und Klienten an.' : 'MINO Consulting KG prima nove klijente.'
    : '';
  const changingOffice = verifiedBusinessFacts.acceptsClientsChangingOffice
    ? language === 'de'
      ? 'MINO Consulting KG übernimmt Klientinnen und Klienten, die ihre bisherige Kanzlei wechseln.'
      : 'MINO Consulting KG preuzima klijente koji mijenjaju dosadašnji računovodstveni ured.'
    : '';
  const consultation = language === 'de'
    ? `Das Erstgespräch ist ${verifiedBusinessFacts.freeInitialConsultation ? 'kostenlos' : 'entgeltlich'} und dauert ${verifiedBusinessFacts.initialConsultationDurationMinutes.minimum} bis ${verifiedBusinessFacts.initialConsultationDurationMinutes.maximum} Minuten. Gespräche finden ${localizedFormats} statt. Sprechzeiten: ${hours}.`
    : `Prvi je razgovor ${verifiedBusinessFacts.freeInitialConsultation ? 'besplatan' : 'uz naknadu'} i traje od ${verifiedBusinessFacts.initialConsultationDurationMinutes.minimum} do ${verifiedBusinessFacts.initialConsultationDurationMinutes.maximum} minuta. Razgovori se održavaju ${localizedFormats}. Vrijeme za sastanke: ${hours}.`;
  const request = language === 'de'
    ? 'Das Formular reserviert keinen Termin. Es bereitet eine E-Mail-Anfrage vor, die Sie prüfen und selbst senden.'
    : 'Obrazac ne rezervira termin. Priprema upit e-poštom koji sami provjeravate i šaljete.';
  return [
    language === 'de' ? `**Unternehmen:** ${SITE_NAME}, ${verifiedBusinessFacts.legalForm}.` : `**Društvo:** ${SITE_NAME}, ${verifiedBusinessFacts.legalForm}.`,
    language === 'de' ? `**Geschäftsführer:** ${verifiedBusinessFacts.principalName}, ${verifiedBusinessFacts.professionalTitle}.` : `**Direktor društva:** ${verifiedBusinessFacts.principalName} (${verifiedBusinessFacts.professionalTitle}).`,
    language === 'de' ? `**Berechtigung der Gesellschaft:** ${PROFESSION.imprint.de.authorization}.` : `**Ovlast društva:** ${PROFESSION.imprint.hr.authorization}.`,
    `**${language === 'de' ? 'Adresse' : 'Adresa'}:** ${OFFICE_STREET}, ${OFFICE_DISTRICT}, ${OFFICE_POSTAL_CODE} ${OFFICE_CITY}, ${language === 'de' ? 'Österreich' : 'Austrija'}.`,
    `**Telefon:** ${OFFICE_PHONE}; ${MOBILE_PHONE}.`,
    `**E-Mail:** [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}).`,
    `**WhatsApp Business:** [${WHATSAPP_URL}](${WHATSAPP_URL}).`,
    language === 'de'
      ? `**Sprachen:** Beratung auf ${CONSULTATION_LANGUAGE_PHRASES.de}.`
      : `**Jezici:** Savjetovanje je na ${CONSULTATION_LANGUAGE_PHRASES.hr}.`,
    `**${language === 'de' ? 'Beratung' : 'Razgovor'}:** ${consultation}`,
    acceptingClients,
    changingOffice,
    request,
    home.hero.body,
  ].filter(Boolean).join('\n\n');
}

export function renderLlmsTxt(siteBaseUrl) {
  const baseUrl = normalizedBaseUrl(siteBaseUrl);
  return [
    `# ${SITE_NAME}`,
    '',
    `> ${homeContentByLanguage.de.metaDescription}`,
    `> ${homeContentByLanguage.hr.metaDescription}`,
    '',
    `Base URL: ${baseUrl}`,
    '',
    renderLocalizedBusinessFacts('de'),
    '',
    pageLinksForLanguage('de', baseUrl),
    '',
    renderLocalizedBusinessFacts('hr'),
    '',
    pageLinksForLanguage('hr', baseUrl),
    '',
  ].join('\n');
}

export function renderLlmsFullTxt(siteBaseUrl) {
  const sections = ['# MINO Consulting KG – vollständige öffentliche Inhalte', ''];
  for (const language of ['de', 'hr']) {
    sections.push(language === 'de' ? '## Deutsch' : '## Hrvatski', '');
    for (const page of allPages.filter((entry) => entry.language === language)) {
      sections.push(renderPageMarkdown(page, siteBaseUrl), '');
    }
  }
  return `${sections.join('\n').trimEnd()}\n`;
}

export function renderPageOutputs(siteBaseUrl) {
  return Object.fromEntries(allPages.map((page) => [markdownPathForRoute(page.path), renderPageMarkdown(page, siteBaseUrl)]));
}

export function discoveryLinksForPage(page) {
  const depth = page.path.split('/').filter(Boolean).length;
  return {
    describedby: `${'../'.repeat(depth)}llms.txt`,
    markdown: 'index.md',
  };
}
