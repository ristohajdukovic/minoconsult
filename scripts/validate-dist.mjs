import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';
import { allPages, homeContentByLanguage } from '../src/config/routes.js';
import { absoluteRouteUrl, absoluteUrl, OFFICE_PHONE, resolveSiteUrl, SOCIAL_IMAGE_PATH } from '../src/config/site.js';
import { verifiedBusinessFacts } from '../src/config/verifiedBusinessFacts.js';
import { schemaServices } from '../src/config/services.js';

const distDir = resolve('dist');
const env = loadEnv('production', process.cwd(), '');
const SITE_BASE_URL = resolveSiteUrl(env, { production: true });
const usesProjectPages = SITE_BASE_URL.includes('ristohajdukovic.github.io/minoconsult');
const failures = [];
const titles = new Set();
const descriptions = new Set();
const restrictedCopy = [
  ['Steuer', 'berater'].join(''),
  ['Steuer', 'beratung'].join(''),
  ['Steuer', 'beratungs', '-'].join(''),
  ['porezni', ' ', 'savjetnik'].join(''),
  ['porezno', ' ', 'savjetovanje'].join(''),
  ['Mag', '.'].join(''),
];
const restrictedCopyPatterns = restrictedCopy.map((phrase) => new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
function routeFile(path) {
  return path === '/'
    ? resolve(distDir, 'index.html')
    : resolve(distDir, path.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
}

function matches(html, pattern) {
  return [...html.matchAll(pattern)];
}

async function collectTextFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const entryPath = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectTextFiles(entryPath));
    else if (/\.(?:html|css|js|xml|txt)$/i.test(entry.name)) files.push(entryPath);
  }
  return files;
}

for (const page of allPages) {
  let html;
  try {
    html = await readFile(routeFile(page.path), 'utf8');
  } catch {
    failures.push(`${page.path}: generated index.html is missing`);
    continue;
  }

  const titleMatches = matches(html, /<title>([\s\S]*?)<\/title>/gi);
  const canonicalMatches = matches(html, /<link\s+rel="canonical"\s+href="([^"]+)"\s*\/>/gi);
  const openGraphUrlMatches = matches(html, /<meta\s+property="og:url"\s+content="([^"]+)"\s*\/>/gi);
  const descriptionMatches = matches(html, /<meta\s+name="description"\s+content="([^"]+)"\s*\/>/gi);
  const expectedCanonical = absoluteRouteUrl(SITE_BASE_URL, page.path);

  const expectedHtmlLanguage = page.language === 'de' ? 'de-AT' : 'hr';
  if (!new RegExp(`<html\\s+lang="${expectedHtmlLanguage}"`, 'i').test(html)) failures.push(`${page.path}: incorrect html lang`);
  if (titleMatches.length !== 1 || titleMatches[0]?.[1] !== page.title) failures.push(`${page.path}: incorrect or duplicate title`);
  if (canonicalMatches.length !== 1 || canonicalMatches[0]?.[1] !== expectedCanonical) failures.push(`${page.path}: incorrect or duplicate canonical`);
  if (openGraphUrlMatches.length !== 1 || openGraphUrlMatches[0]?.[1] !== expectedCanonical) failures.push(`${page.path}: og:url must match the trailing-slash canonical`);
  if (descriptionMatches.length !== 1) failures.push(`${page.path}: incorrect or duplicate meta description`);
  if (titles.has(page.title)) failures.push(`${page.path}: title is not unique`);
  if (descriptions.has(page.metaDescription)) failures.push(`${page.path}: meta description is not unique`);
  titles.add(page.title);
  descriptions.add(page.metaDescription);

  const expectedAlternates = {
    'de-AT': absoluteRouteUrl(SITE_BASE_URL, page.alternatePaths.de),
    hr: absoluteRouteUrl(SITE_BASE_URL, page.alternatePaths.hr),
    'x-default': absoluteRouteUrl(SITE_BASE_URL, page.alternatePaths.de),
  };
  for (const [hreflang, href] of Object.entries(expectedAlternates)) {
    const escapedLang = hreflang.replace('-', '\\-');
    const alternate = matches(html, new RegExp(`<link\\s+rel="alternate"\\s+hreflang="${escapedLang}"\\s+href="([^"]+)"\\s*\\/>`, 'gi'));
    if (alternate.length !== 1 || alternate[0]?.[1] !== href) failures.push(`${page.path}: invalid ${hreflang} alternate`);
  }

  for (const requiredMeta of ['og:title', 'og:description', 'og:type', 'og:url', 'og:site_name', 'og:locale']) {
    if (!new RegExp(`<meta\\s+property="${requiredMeta}"`, 'i').test(html)) failures.push(`${page.path}: missing ${requiredMeta}`);
  }
  const expectedTwitterCard = SOCIAL_IMAGE_PATH ? 'summary_large_image' : 'summary';
  if (!new RegExp(`<meta\\s+name="twitter:card"\\s+content="${expectedTwitterCard}"`, 'i').test(html)) failures.push(`${page.path}: incorrect twitter card type`);
  const expectedSocialImage = SOCIAL_IMAGE_PATH ? absoluteUrl(SITE_BASE_URL, SOCIAL_IMAGE_PATH) : null;
  const openGraphImageMatches = matches(html, /<meta\s+property="og:image"\s+content="([^"]+)"\s*\/>/gi);
  const twitterImageMatches = matches(html, /<meta\s+name="twitter:image"\s+content="([^"]+)"\s*\/>/gi);
  if (expectedSocialImage) {
    if (openGraphImageMatches.length !== 1 || openGraphImageMatches[0]?.[1] !== expectedSocialImage) failures.push(`${page.path}: incorrect Open Graph image`);
    if (twitterImageMatches.length !== 1 || twitterImageMatches[0]?.[1] !== expectedSocialImage) failures.push(`${page.path}: incorrect Twitter image`);
  } else if (openGraphImageMatches.length > 0 || twitterImageMatches.length > 0) {
    failures.push(`${page.path}: unresolved social image metadata must be omitted`);
  }

  const schemaMatches = matches(html, /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
  if (schemaMatches.length !== 1) failures.push(`${page.path}: expected one linked JSON-LD graph`);
  if (schemaMatches.length === 1) {
    try {
      const schema = JSON.parse(schemaMatches[0][1]);
      const graph = schema['@graph'];
      if (schema['@context'] !== 'https://schema.org' || !Array.isArray(graph)) {
        failures.push(`${page.path}: structured data is not a schema.org graph`);
      } else {
        const typesFor = (node) => Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
        const nodesByType = (type) => graph.filter((node) => typesFor(node).includes(type));
        const ids = graph.map((node) => node['@id']).filter(Boolean);
        const idSet = new Set(ids);
        if (ids.length !== graph.length) failures.push(`${page.path}: every graph node must have an @id`);
        if (idSet.size !== ids.length) failures.push(`${page.path}: JSON-LD graph has duplicate @id values`);
        const routeNodes = graph.filter((node) => ['WebPage', 'Service', 'FAQPage', 'BreadcrumbList'].some((type) => (Array.isArray(node['@type']) ? node['@type'] : [node['@type']]).includes(type)));
        if (routeNodes.some((node) => !node['@id']?.split('#')[0].endsWith('/') || (node.url && !node.url.endsWith('/')))) failures.push(`${page.path}: route JSON-LD IDs and URLs must keep trailing slashes`);
        const inspectRefs = (value) => {
          if (!value || typeof value !== 'object') return;
          if (typeof value['@id'] === 'string' && !idSet.has(value['@id'])) {
            failures.push(`${page.path}: unresolved JSON-LD @id reference ${value['@id']}`);
          }
          for (const child of Object.values(value)) {
            if (Array.isArray(child)) child.forEach(inspectRefs);
            else inspectRefs(child);
          }
        };
        graph.forEach(inspectRefs);
        if (nodesByType('AccountingService').length !== 1 || nodesByType('Organization').length !== 1) failures.push(`${page.path}: expected one Organization/AccountingService node`);
        if (nodesByType('WebSite').length !== 1 || nodesByType('WebPage').filter((node) => node['@id'] === `${expectedCanonical}#webpage`).length !== 1) {
          failures.push(`${page.path}: expected one WebSite and a WebPage node for the current route`);
        }
        const organization = nodesByType('AccountingService')[0];
        if (organization?.['@id'] !== `${SITE_BASE_URL}/#organization`) failures.push(`${page.path}: organization structured data has an inconsistent @id`);
        if (JSON.stringify(organization?.availableLanguage) !== JSON.stringify(['de', 'hr'])) failures.push(`${page.path}: availableLanguage must be [de, hr]`);
        if (organization?.telephone !== OFFICE_PHONE) failures.push(`${page.path}: organization telephone is incorrect`);
        const website = nodesByType('WebSite')[0];
        if (website?.['@id'] !== `${SITE_BASE_URL}/#website`) failures.push(`${page.path}: website structured data has an inconsistent @id`);
        const currentPage = nodesByType('WebPage').find((node) => node['@id'] === `${expectedCanonical}#webpage`);
        if (currentPage?.inLanguage !== expectedHtmlLanguage) failures.push(`${page.path}: current WebPage has incorrect inLanguage`);
        if (currentPage?.url !== expectedCanonical) failures.push(`${page.path}: current WebPage URL does not match its trailing-slash canonical`);
        if (page.kind === 'service') {
          const breadcrumb = nodesByType('BreadcrumbList')[0];
          const expectedHome = absoluteRouteUrl(SITE_BASE_URL, page.language === 'hr' ? '/hr/' : '/');
          const breadcrumbItems = breadcrumb?.itemListElement?.map((item) => item.item) ?? [];
          if (currentPage?.breadcrumb?.['@id'] !== breadcrumb?.['@id'] || breadcrumb?.isPartOf?.['@id'] !== currentPage?.['@id']) {
            failures.push(`${page.path}: WebPage and BreadcrumbList must link to each other`);
          }
          if (JSON.stringify(breadcrumbItems) !== JSON.stringify([expectedHome, expectedCanonical])) {
            failures.push(`${page.path}: BreadcrumbList items must use plain route URLs`);
          }
        }

        const visibleFaq = page.faq?.items ?? page.faq ?? [];
        const faqNodes = nodesByType('FAQPage');
        if (faqNodes.length !== (visibleFaq.length >= 2 ? 1 : 0)) failures.push(`${page.path}: FAQPage presence does not match the visible FAQ section`);
        if (faqNodes.length === 1) {
          const schemaFaq = faqNodes[0].mainEntity ?? [];
          const faqMatches = visibleFaq.length === schemaFaq.length && visibleFaq.every((item, index) => (
            schemaFaq[index]?.name === item.question && schemaFaq[index]?.acceptedAnswer?.text === item.answer
          ));
          if (!faqMatches) failures.push(`${page.path}: FAQ structured data does not match visible FAQ content`);
        }

        const expectedServiceCount = page.kind === 'service' && schemaServices[page.path] ? 1 : 0;
        if (nodesByType('Service').length !== expectedServiceCount) failures.push(`${page.path}: Service node does not match confirmed-service status`);
        const serviceNode = nodesByType('Service')[0];
        if (serviceNode && (serviceNode.name !== schemaServices[page.path].name || serviceNode.serviceType !== schemaServices[page.path].name)) {
          failures.push(`${page.path}: Service name does not match its configured short name`);
        }
        if (page.kind === 'service' && nodesByType('BreadcrumbList').length !== 1) failures.push(`${page.path}: service route is missing its BreadcrumbList`);
        if (page.kind !== 'service' && nodesByType('BreadcrumbList').length !== 0) failures.push(`${page.path}: non-service route has a BreadcrumbList`);
        const principal = nodesByType('Person')[0];
        if (verifiedBusinessFacts.professionalTitle && (nodesByType('Person').length !== 1
          || principal?.name !== verifiedBusinessFacts.principalName
          || principal?.jobTitle !== verifiedBusinessFacts.professionalTitle)) {
          failures.push(`${page.path}: configured principal Person is missing or incorrect`);
        }
      }
    } catch {
      failures.push(`${page.path}: structured data is not valid JSON`);
    }
  }

  for (const requiredMeta of ['twitter:title', 'twitter:description']) {
    if (!new RegExp(`<meta\\s+name="${requiredMeta}"`, 'i').test(html)) failures.push(`${page.path}: missing ${requiredMeta}`);
  }
  if (!/<meta\s+name="robots"\s+content="index, follow"/i.test(html)) failures.push(`${page.path}: missing production robots directive`);
  const noscriptHtml = html.match(/<noscript>([\s\S]*?)<\/noscript>/i)?.[1] ?? '';
  if (!noscriptHtml.trim() || /<main\b|<h1\b/i.test(noscriptHtml)) failures.push(`${page.path}: noscript must only contain the short interaction note`);
  if ((html.match(/<main\b[\s\S]*?<h1\b/gi) ?? []).length !== 1) failures.push(`${page.path}: prerendered page is missing its single main H1`);
  if (!html.includes('mailto:') || !html.includes('tel:')) failures.push(`${page.path}: prerendered page is missing core contact links`);

  if (!usesProjectPages && /ristohajdukovic\.github\.io/i.test(html)) failures.push(`${page.path}: preview URL leaked into HTML`);
  if (/\[TODO\]|\bTODO\b/i.test(html)) failures.push(`${page.path}: TODO text leaked into HTML`);
  if (/<iframe\b[^>]*(?:google\.com\/maps|google\.at\/maps)/i.test(html)) failures.push(`${page.path}: Google Maps iframe exists in initial HTML`);
  if (!usesProjectPages && /\/minoconsult\//i.test(html)) failures.push(`${page.path}: project preview base leaked into production HTML`);
  if (page.language === 'hr' && canonicalMatches[0]?.[1] === absoluteRouteUrl(SITE_BASE_URL, page.alternatePaths.de)) {
    failures.push(`${page.path}: Croatian page canonicalizes to German`);
  }
}

const sitemap = await readFile(resolve(distDir, 'sitemap.xml'), 'utf8');
const sitemapLocs = matches(sitemap, /<loc>([^<]+)<\/loc>/g).map((match) => match[1]);
const sitemapUrls = new Set(sitemapLocs);
const expectedUrls = new Set(allPages.map((page) => absoluteRouteUrl(SITE_BASE_URL, page.path)));
if (sitemapLocs.length !== allPages.length || sitemapUrls.size !== expectedUrls.size || [...expectedUrls].some((url) => !sitemapUrls.has(url))) {
  failures.push('sitemap.xml URLs do not match generated routes');
}
if (!/xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/.test(sitemap)) failures.push('sitemap.xml is missing the XHTML namespace');
if (!usesProjectPages && /ristohajdukovic\.github\.io/i.test(sitemap)) failures.push('preview URL leaked into sitemap.xml');

const robots = await readFile(resolve(distDir, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${absoluteUrl(SITE_BASE_URL, '/sitemap.xml')}`)) failures.push('robots.txt references the wrong sitemap');

try {
  const notFoundHtml = await readFile(resolve(distDir, '404.html'), 'utf8');
  if (!/<meta\s+name="robots"\s+content="noindex, follow"/i.test(notFoundHtml)) failures.push('404.html is missing noindex, follow');
  if ((notFoundHtml.match(/<h1\b/gi) ?? []).length !== 1) failures.push('404.html must contain exactly one H1');
  if (!notFoundHtml.includes('Seite nicht gefunden') || !notFoundHtml.includes('Stranica nije pronađena')) failures.push('404.html is missing bilingual recovery headings');
} catch {
  failures.push('404.html is missing');
}

for (const privacyPath of ['/datenschutzerklaerung', '/hr/pravila-privatnosti']) {
  if (!allPages.some((page) => page.path === privacyPath)) failures.push(`${privacyPath}: privacy route is missing from route configuration`);
}

for (const language of ['de', 'hr']) {
  const content = homeContentByLanguage[language];
  if (!content?.privacySettings?.button) failures.push(`${language}: footer privacy-settings label is missing`);
  if (!content?.mapConsent?.load) failures.push(`${language}: contextual Google Maps consent label is missing`);
  if (!content?.booking?.disclaimer) failures.push(`${language}: appointment-request disclaimer is missing`);
  if (!content?.booking?.datePlaceholder || !content?.booking?.timePlaceholder
    || !content?.booking?.invalidDate || !content?.booking?.invalidTime) failures.push(`${language}: booking schedule labels or validation messages are incomplete`);
  if (language === 'de' && content?.cta?.book !== 'Erstgespräch anfragen') failures.push('German CTA does not use request terminology');
  if (language === 'hr' && content?.cta?.book !== 'Zatražite prvi razgovor') failures.push('Croatian CTA does not use request terminology');
}

if (usesProjectPages) {
  for (const cnamePath of [resolve('public', 'CNAME'), resolve(distDir, 'CNAME')]) {
    try {
      await readFile(cnamePath, 'utf8');
      failures.push(`${cnamePath}: CNAME must be absent for the project Pages deployment`);
    } catch {
      // Expected while the custom domain is deferred.
    }
  }
} else {
  try {
    const distCname = (await readFile(resolve(distDir, 'CNAME'), 'utf8')).trim();
    const expectedCname = new URL(SITE_BASE_URL).hostname;
    if (distCname !== expectedCname) failures.push(`dist/CNAME does not contain ${expectedCname}`);
  } catch {
    failures.push('dist/CNAME is missing or the configured production domain is invalid');
  }
}

const prohibitedPatterns = [
  ['Google Fonts stylesheet domain', /fonts\.googleapis\.com/i],
  ['Google Fonts asset domain', /fonts\.gstatic\.com/i],
  ['Unsplash production image domain', /images\.unsplash\.com/i],
  ...(!usesProjectPages ? [['GitHub Pages preview domain', /ristohajdukovic\.github\.io/i]] : []),
];
for (const file of await collectTextFiles(distDir)) {
  const contents = await readFile(file, 'utf8');
  for (const [label, pattern] of prohibitedPatterns) {
    if (pattern.test(contents)) failures.push(`${file.replace(`${distDir}\\`, '')}: contains prohibited ${label}`);
  }
  for (const pattern of restrictedCopyPatterns) {
    if (pattern.test(contents)) failures.push(`${file.replace(`${distDir}\\`, '')}: contains withdrawn professional wording`);
  }
  if (/\[TODO\]/i.test(contents)) failures.push(`${file.replace(`${distDir}\\`, '')}: contains visible [TODO] text`);
}

if (failures.length > 0) {
  console.error(`Generated-site validation failed:\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Validated ${allPages.length} generated routes, metadata groups, hreflang pairs, JSON-LD blocks, sitemap URLs, and robots.txt.`);
