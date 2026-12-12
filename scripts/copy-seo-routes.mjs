import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';
import { allPages, getPageByPath, routePairs } from '../src/config/routes.js';
import {
  absoluteRouteUrl,
  absoluteUrl,
  CONTACT_EMAIL,
  getDeploymentBasePath,
  getSiteBasePath,
  MEETING_HOURS,
  MOBILE_PHONE,
  OFFICE_ADDRESS,
  OFFICE_CITY,
  OFFICE_COUNTRY,
  OFFICE_PHONE,
  OFFICE_POSTAL_CODE,
  OFFICE_STREET,
  resolveSiteUrl,
  robotsDirective,
  SOCIAL_IMAGE_PATH,
  SITE_NAME,
} from '../src/config/site.js';
import { verifiedBusinessFacts } from '../src/config/verifiedBusinessFacts.js';
import { createServiceSchemaNode, schemaServices } from '../src/config/services.js';
import { PROFESSION } from '../src/config/profession.js';

const distDir = resolve('dist');
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
const SITE_BASE_URL = resolveSiteUrl(env, { production: true });
const isPreviewBuild = process.env.MINO_PROJECT_PREVIEW_BUILD === '1' || process.argv.includes('--preview');
const siteBasePath = getSiteBasePath(SITE_BASE_URL);
const hostingProvider = env.VITE_HOSTING_PROVIDER?.trim() || 'GitHub Pages';
const outputBasePath = getDeploymentBasePath(SITE_BASE_URL, { projectPreview: isPreviewBuild });
const organizationId = `${SITE_BASE_URL}/#organization`;
const websiteId = `${SITE_BASE_URL}/#website`;
const personId = `${SITE_BASE_URL}/#person-tomislav-siketic`;

function routeFile(path) {
  return path === '/'
    ? resolve(distDir, 'index.html')
    : resolve(distDir, path.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character],
  );
}

function escapeXml(value) {
  return escapeHtml(value);
}

function upsertMeta(html, attribute, key, content) {
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"[\\s\\S]*?>`, 'i');
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

function removeMeta(html, attribute, key) {
  const pattern = new RegExp(`\\s*<meta\\s+${attribute}="${key}"[\\s\\S]*?>`, 'gi');
  return html.replace(pattern, '');
}

function upsertCanonical(html, href) {
  const tag = `<link rel="canonical" href="${escapeHtml(href)}" />`;
  const pattern = /<link\s+rel="canonical"[\s\S]*?>/i;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

function webPageNode(page) {
  const canonical = absoluteRouteUrl(SITE_BASE_URL, page.path);
  const alternatePath = page.language === 'de' ? page.alternatePaths.hr : page.alternatePaths.de;
  const alternateId = `${absoluteRouteUrl(SITE_BASE_URL, alternatePath)}#webpage`;
  const localizedRelation = page.language === 'de' ? 'workTranslation' : 'translationOfWork';

  return {
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    name: page.title ?? page.pageTitle,
    description: page.metaDescription,
    url: canonical,
    inLanguage: page.language === 'de' ? 'de-AT' : 'hr',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    [localizedRelation]: { '@id': alternateId },
  };
}

function linkedPageNode(page) {
  const url = absoluteRouteUrl(SITE_BASE_URL, page.path);
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    inLanguage: page.language === 'de' ? 'de-AT' : 'hr',
  };
}

function openingHoursSpecification() {
  return MEETING_HOURS.map((entry) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: entry.days.map((day) => `https://schema.org/${day}`),
    opens: entry.opens,
    closes: entry.closes,
  }));
}

function structuredDataForPage(page) {
  const canonical = absoluteRouteUrl(SITE_BASE_URL, page.path);
  const alternatePath = page.language === 'de' ? page.alternatePaths.hr : page.alternatePaths.de;
  const homePath = page.language === 'hr' ? '/hr/' : '/';
  const currentWebPageId = `${canonical}#webpage`;
  const alternatePage = getPageByPath(alternatePath);
  const homePage = getPageByPath(homePath);
  const faqItems = page.faq?.items ?? page.faq ?? [];
  const serviceId = `${canonical}#service`;
  const serviceNode = createServiceSchemaNode(page, schemaServices, {
    serviceId,
    providerId: organizationId,
    canonicalUrl: canonical,
    webpageId: currentWebPageId,
  });
  const hasConfirmedService = Boolean(serviceNode);
  const faqId = `${canonical}#faq`;
  const breadcrumbId = `${canonical}#breadcrumb`;
  const organization = {
    '@type': ['Organization', 'AccountingService'],
    '@id': organizationId,
    name: SITE_NAME,
    url: absoluteUrl(SITE_BASE_URL, '/'),
    telephone: OFFICE_PHONE,
    email: CONTACT_EMAIL,
    logo: absoluteUrl(SITE_BASE_URL, '/images/mino-logo-optimized.svg'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: OFFICE_STREET,
      postalCode: OFFICE_POSTAL_CODE,
      addressLocality: OFFICE_CITY,
      addressCountry: OFFICE_COUNTRY,
    },
    contactPoint: { '@id': `${SITE_BASE_URL}/#consultation-contact` },
    ...(PROFESSION.bibuVerified ? { description: PROFESSION.organizationDescription[page.language] } : {}),
    ...(PROFESSION.bibuVerified ? {
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: PROFESSION.organizationCredentialName[page.language],
        credentialCategory: PROFESSION.organizationCredentialCategory[page.language],
        recognizedBy: { '@type': 'Organization', name: PROFESSION.credentialRecognizedBy },
      },
    } : {}),
    ...(verifiedBusinessFacts.professionalTitle ? { employee: { '@id': personId } } : {}),
  };
  const consultationContact = {
    '@type': 'ContactPoint',
    '@id': `${SITE_BASE_URL}/#consultation-contact`,
    telephone: [OFFICE_PHONE, MOBILE_PHONE],
    email: CONTACT_EMAIL,
    availableLanguage: [...verifiedBusinessFacts.consultationLanguages],
    hoursAvailable: openingHoursSpecification(),
  };
  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: SITE_NAME,
    url: absoluteUrl(SITE_BASE_URL, '/'),
    inLanguage: ['de-AT', 'hr'],
    publisher: { '@id': organizationId },
  };
  const person = verifiedBusinessFacts.professionalTitle ? {
    '@type': 'Person',
    '@id': personId,
    name: verifiedBusinessFacts.principalName,
    jobTitle: verifiedBusinessFacts.professionalTitle,
    knowsLanguage: [...verifiedBusinessFacts.consultationLanguages],
    worksFor: { '@id': organizationId },
  } : null;

  const pageNodes = [
    webPageNode(page),
    ...(alternatePage ? [linkedPageNode(alternatePage)] : []),
    ...(page.kind === 'service' && homePage ? [linkedPageNode(homePage)] : []),
  ];
  const currentPageNode = pageNodes.find((node) => node['@id'] === currentWebPageId);
  if (hasConfirmedService) currentPageNode.mainEntity = { '@id': serviceId };
  if (faqItems.length >= 2) currentPageNode.hasPart = { '@id': faqId };
  if (page.kind === 'service') currentPageNode.breadcrumb = { '@id': breadcrumbId };

  const graph = [organization, consultationContact, website, ...(person ? [person] : []), ...pageNodes];

  if (serviceNode) graph.push(serviceNode);

  if (faqItems.length >= 2) {
    graph.push({
      '@type': 'FAQPage',
      '@id': faqId,
      inLanguage: page.language === 'de' ? 'de-AT' : 'hr',
      isPartOf: { '@id': currentWebPageId },
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  if (page.kind === 'service') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      isPartOf: { '@id': currentWebPageId },
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: verifiedBusinessFacts.companyName,
          item: absoluteRouteUrl(SITE_BASE_URL, homePath),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.h1,
          item: canonical,
        },
      ],
    });
    if (!homePage) throw new Error(`Missing ${page.language} homepage for ${page.path} breadcrumb`);
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function applyPageMetadata(baseHtml, page, copyrightYear) {
  const canonical = absoluteRouteUrl(SITE_BASE_URL, page.path);
  const deUrl = absoluteRouteUrl(SITE_BASE_URL, page.alternatePaths.de);
  const hrUrl = absoluteRouteUrl(SITE_BASE_URL, page.alternatePaths.hr);
  const locale = page.language === 'de' ? 'de_AT' : 'hr_HR';
  const alternateLocale = page.language === 'de' ? 'hr_HR' : 'de_AT';
  let html = baseHtml
    .replace(/<html\s+lang="[^"]*"/i, `<html lang="${page.language === 'de' ? 'de-AT' : 'hr'}"`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title ?? page.pageTitle)}</title>`)
    .replace(/\s*<link\s+rel="alternate"[\s\S]*?>/gi, '')
    .replace(/\s*<script\s+type="application\/ld\+json"[\s\S]*?<\/script>/gi, '');

  html = html.replace(/<div id="root"(?: data-copyright-year="\d+")?>/i, `<div id="root" data-copyright-year="${copyrightYear}">`);
  html = upsertMeta(html, 'name', 'description', page.metaDescription);
  html = upsertMeta(html, 'name', 'robots', robotsDirective(isPreviewBuild));
  html = upsertMeta(html, 'property', 'og:title', page.title ?? page.pageTitle);
  html = upsertMeta(html, 'property', 'og:description', page.metaDescription);
  html = upsertMeta(html, 'property', 'og:type', 'website');
  html = upsertMeta(html, 'property', 'og:url', canonical);
  html = upsertMeta(html, 'property', 'og:site_name', SITE_NAME);
  html = upsertMeta(html, 'property', 'og:locale', locale);
  html = upsertMeta(html, 'property', 'og:locale:alternate', alternateLocale);
  if (SOCIAL_IMAGE_PATH) {
    const socialImageUrl = absoluteUrl(SITE_BASE_URL, SOCIAL_IMAGE_PATH);
    html = upsertMeta(html, 'property', 'og:image', socialImageUrl);
    html = upsertMeta(html, 'name', 'twitter:image', socialImageUrl);
    html = upsertMeta(html, 'name', 'twitter:card', 'summary_large_image');
  } else {
    html = removeMeta(html, 'property', 'og:image');
    html = removeMeta(html, 'name', 'twitter:image');
    html = upsertMeta(html, 'name', 'twitter:card', 'summary');
  }
  html = upsertMeta(html, 'name', 'twitter:title', page.title ?? page.pageTitle);
  html = upsertMeta(html, 'name', 'twitter:description', page.metaDescription);
  html = upsertCanonical(html, canonical);

  const alternates = [
    `<link rel="alternate" hreflang="de-AT" href="${escapeHtml(deUrl)}" />`,
    `<link rel="alternate" hreflang="hr" href="${escapeHtml(hrUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(deUrl)}" />`,
  ].join('\n    ');
  const graph = structuredDataForPage(page);
  const schema = `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`;
  html = html.replace(/<\/head>/i, `    ${alternates}\n    ${schema}\n  </head>`);
  const note = page.language === 'de'
    ? 'Für Terminanfragen und das Laden der Karte ist JavaScript erforderlich.'
    : 'Za slanje upita za termin i učitavanje karte potreban je JavaScript.';
  const htmlWithNoscript = html.replace(/<\/body>/i, `    <noscript><p lang="${page.language === 'de' ? 'de-AT' : 'hr'}">${note}</p></noscript>\n  </body>`);
  return htmlWithNoscript.replace(/<head>([\s\S]*?)<\/head>/i, (_match, head) => `<head>${head.replace(/>\r?\n[ \t]+</g, '><')}</head>`);
}

function sitemapXml() {
  const entries = routePairs.flatMap((pair) => [pair.de, pair.hr].map((page) => {
    const deUrl = absoluteRouteUrl(SITE_BASE_URL, pair.de.path);
    const hrUrl = absoluteRouteUrl(SITE_BASE_URL, pair.hr.path);
    return [
      '  <url>',
      `    <loc>${escapeXml(absoluteRouteUrl(SITE_BASE_URL, page.path))}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="de-AT" href="${escapeXml(deUrl)}" />`,
      `    <xhtml:link rel="alternate" hreflang="hr" href="${escapeXml(hrUrl)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(deUrl)}" />`,
      '  </url>',
    ].join('\n');
  }));

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

for (const page of allPages) {
  const file = routeFile(page.path);
  const prerenderedHtml = await readFile(file, 'utf8').catch(() => {
    throw new Error(`Prerendered HTML is missing for ${page.path}. Run scripts/prerender-pages.mjs before this script.`);
  });
  const copyrightYear = Number(prerenderedHtml.match(/<div id="root" data-copyright-year="(\d+)"/i)?.[1]);
  if (!copyrightYear) throw new Error(`${page.path}: prerendered root has no copyright-year hydration value.`);
  await writeFile(file, applyPageMetadata(prerenderedHtml, page, copyrightYear));
}

await writeFile(resolve(distDir, 'sitemap.xml'), sitemapXml());
const rootPrefix = outputBasePath ? `${outputBasePath}/` : '/';
const notFoundFile = resolve(distDir, '404.html');
const notFoundHtml = await readFile(notFoundFile, 'utf8');
await writeFile(notFoundFile, notFoundHtml.replace(/(href|src)="\.\/([^"]*)"/g, (_match, attribute, path) => `${attribute}="${rootPrefix}${path}"`));
await writeFile(
  resolve(distDir, 'robots.txt'),
  isPreviewBuild
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(SITE_BASE_URL, '/sitemap.xml')}\n`,
);

if (isPreviewBuild || siteBasePath || hostingProvider !== 'GitHub Pages') {
  await rm(resolve(distDir, 'CNAME'), { force: true });
} else {
  await writeFile(resolve(distDir, 'CNAME'), `${new URL(SITE_BASE_URL).hostname}\n`);
}
