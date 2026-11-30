import { access, readFile, stat } from 'node:fs/promises';
import { createServer as createHttpServer } from 'node:http';
import { extname, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { loadEnv } from 'vite';
import { allPages, getPageByPath, routePairs } from '../src/config/routes.js';
import {
  absoluteUrl,
  CONTACT_EMAIL,
  formatMeetingHours,
  MAP_EMBED_URL,
  OFFICE_ADDRESS,
  OFFICE_PHONE,
  MOBILE_PHONE,
  MEETING_HOURS,
  resolveSiteUrl,
} from '../src/config/site.js';
import { verifiedBusinessFacts } from '../src/config/verifiedBusinessFacts.js';

const failures = [];
const checks = [];
const distDir = resolve('dist');
const env = loadEnv('production', process.cwd(), '');
const SITE_ORIGIN = resolveSiteUrl(env, { production: true });
const usesProjectPages = SITE_ORIGIN.includes('ristohajdukovic.github.io/minoconsult');
const deploymentBase = usesProjectPages ? '/minoconsult' : '';
const confirmedServicePaths = new Set([
  '/buchhaltung-wien',
  '/hr/knjigovodstvo-bec',
  '/steuerberatung-wien',
  '/hr/porezni-savjetnik-bec',
]);

function check(condition, message) {
  checks.push(message);
  if (!condition) failures.push(message);
}

function normalizeText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

function routeFile(path) {
  return path === '/'
    ? resolve(distDir, 'index.html')
    : resolve(distDir, path.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
}

function expectedHref(path) {
  if (path === '/') return `${deploymentBase}/` || '/';
  return `${deploymentBase}${path}`;
}

function faqItemsFor(page) {
  return page.faq?.items ?? page.faq ?? [];
}

function expectedBodyText(page) {
  return page.intro ?? page.hero?.body ?? page.metaDescription;
}

function typeNames(node) {
  return Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
}

function findBrowser() {
  return Promise.all([
    process.env.PLAYWRIGHT_EXECUTABLE_PATH,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ].filter(Boolean).map(async (candidate) => {
    try {
      await access(candidate);
      return candidate;
    } catch {
      return null;
    }
  })).then((candidates) => {
    const executablePath = candidates.find(Boolean);
    if (!executablePath) throw new Error('No Chromium browser found. Set PLAYWRIGHT_EXECUTABLE_PATH and rerun.');
    return executablePath;
  });
}

function collectIdsAndReferences(value, ids, references = []) {
  if (!value || typeof value !== 'object') return references;
  if (typeof value['@id'] === 'string') references.push(value['@id']);
  if (Array.isArray(value)) value.forEach((child) => collectIdsAndReferences(child, ids, references));
  else Object.values(value).forEach((child) => collectIdsAndReferences(child, ids, references));
  return references;
}

const openHoursExpected = MEETING_HOURS.map((entry) => ({
  dayOfWeek: entry.days.map((day) => `https://schema.org/${day}`),
  opens: entry.opens,
  closes: entry.closes,
}));

for (const page of allPages) {
  const html = await readFile(routeFile(page.path), 'utf8');
  const size = (await stat(routeFile(page.path))).size;
  const lang = page.language === 'de' ? 'de-AT' : 'hr';
  const canonical = absoluteUrl(SITE_ORIGIN, page.path);

  check((html.match(/<h1\b/gi) ?? []).length === 1, `${page.path} has exactly one prerendered H1`);
  check(!/<div id="root"[^>]*><\/div>/i.test(html), `${page.path} has rendered content inside #root`);
  check(new RegExp(`<html\\s+lang="${lang}"`, 'i').test(html), `${page.path} has html lang=${lang}`);
  check(!html.includes('TODO_CLIENT'), `${page.path} contains no TODO_CLIENT output`);
  check(!html.includes(MAP_EMBED_URL), `${page.path} contains no consent-gated Google Maps embed URL`);
  check(!/<iframe\b[^>]*src=["'][^"']*google\.[^"']*\/maps/i.test(html), `${page.path} has no Google Maps iframe before consent`);

  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"\s*\/>/i)?.[1];
  check(title === page.title, `${page.path} title still matches the route content source`);
  check(description === page.metaDescription, `${page.path} description still matches the route content source`);
  check((html.match(/<link\s+rel="canonical"/gi) ?? []).length === 1 && html.includes(`href="${canonical}"`), `${page.path} canonical matches SITE_ORIGIN and the route`);
  check(html.includes(`hreflang="de-AT" href="${absoluteUrl(SITE_ORIGIN, page.alternatePaths.de)}"`), `${page.path} has the German alternate`);
  check(html.includes(`hreflang="hr" href="${absoluteUrl(SITE_ORIGIN, page.alternatePaths.hr)}"`), `${page.path} has the Croatian alternate`);

  const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  check(ldBlocks.length === 1, `${page.path} has one JSON-LD script`);
  if (ldBlocks.length === 1) {
    try {
      const ld = JSON.parse(ldBlocks[0][1]);
      const graph = ld['@graph'];
      check(ld['@context'] === 'https://schema.org' && Array.isArray(graph), `${page.path} JSON-LD uses one @graph`);
      if (Array.isArray(graph)) {
        const ids = graph.map((node) => node['@id']);
        const idSet = new Set(ids);
        check(ids.every(Boolean) && idSet.size === ids.length, `${page.path} graph nodes all have unique @id values`);
        const references = collectIdsAndReferences(graph, idSet);
        check(references.every((id) => idSet.has(id)), `${page.path} graph @id references resolve locally`);
        const nodesOfType = (type) => graph.filter((node) => typeNames(node).includes(type));
        const organization = nodesOfType('AccountingService')[0];
        const website = nodesOfType('WebSite')[0];
        const currentPage = nodesOfType('WebPage').find((node) => node['@id'] === `${canonical}#webpage`);
        check(nodesOfType('AccountingService').length === 1 && nodesOfType('Organization').length === 1, `${page.path} has one Organization/AccountingService`);
        check(organization?.['@id'] === `${SITE_ORIGIN}/#organization`, `${page.path} organization uses the stable SITE_ORIGIN id`);
        check(organization?.name === verifiedBusinessFacts.companyName, `${page.path} organization name matches verified facts`);
        check(organization?.telephone === OFFICE_PHONE && organization?.email === CONTACT_EMAIL, `${page.path} organization contact matches config`);
        check(organization?.address?.streetAddress === 'Geblergasse 95/8' && organization?.address?.postalCode === '1170' && organization?.address?.addressLocality === 'Wien', `${page.path} organization address matches config`);
        check(JSON.stringify(organization?.availableLanguage) === JSON.stringify(['de', 'hr']), `${page.path} availableLanguage is [de, hr]`);
        check(JSON.stringify(organization?.openingHoursSpecification?.map(({ dayOfWeek, opens, closes }) => ({ dayOfWeek, opens, closes }))) === JSON.stringify(openHoursExpected), `${page.path} opening hours derive from MEETING_HOURS`);
        check(organization?.areaServed?.name === 'Wien', `${page.path} service area is Wien`);
        check(website?.['@id'] === `${SITE_ORIGIN}/#website` && website?.publisher?.['@id'] === organization?.['@id'], `${page.path} WebSite points to the organization`);
        check(currentPage?.inLanguage === lang && currentPage?.isPartOf?.['@id'] === website?.['@id'] && currentPage?.about?.['@id'] === organization?.['@id'], `${page.path} WebPage is linked to site and organization`);
        const alternatePath = page.language === 'de' ? page.alternatePaths.hr : page.alternatePaths.de;
        const alternatePageId = `${absoluteUrl(SITE_ORIGIN, alternatePath)}#webpage`;
        check(currentPage?.workTranslation?.['@id'] === alternatePageId || currentPage?.translationOfWork?.['@id'] === alternatePageId, `${page.path} WebPage links to its language counterpart`);

        const person = nodesOfType('Person')[0];
        check(nodesOfType('Person').length === 1 && person?.jobTitle === verifiedBusinessFacts.professionalTitle, `${page.path} Person uses the same confirmed adviser title`);
        check(person?.worksFor?.['@id'] === organization?.['@id'] && organization?.employee?.['@id'] === person?.['@id'], `${page.path} organization and adviser are linked`);

        const faqItems = faqItemsFor(page);
        const faqNode = nodesOfType('FAQPage');
        check(faqNode.length === (faqItems.length >= 2 ? 1 : 0), `${page.path} FAQPage appears only for at least two FAQ items`);
        if (faqNode.length === 1) {
          check(faqNode[0].mainEntity.length === faqItems.length && faqItems.every((item, index) => (
            faqNode[0].mainEntity[index]?.name === item.question
            && faqNode[0].mainEntity[index]?.acceptedAnswer?.text === item.answer
          )), `${page.path} FAQPage text matches its rendered questions and answers`);
        }
        const expectedServiceCount = confirmedServicePaths.has(page.path) ? 1 : 0;
        check(nodesOfType('Service').length === expectedServiceCount, `${page.path} Service node matches confirmed service status`);
        check((page.kind === 'service' ? nodesOfType('BreadcrumbList').length === 1 : nodesOfType('BreadcrumbList').length === 0), `${page.path} BreadcrumbList is limited to service pages`);
      }
    } catch (error) {
      check(false, `${page.path} JSON-LD parses (${error.message})`);
    }
  }

  console.log(`HTML_SIZE\t${page.path}\t${size}`);
}

const sitemap = await readFile(resolve(distDir, 'sitemap.xml'), 'utf8');
const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/gi)].map((match) => match[1]);
const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1]);
check(sitemapEntries.length === allPages.length && sitemapLocs.length === allPages.length, 'sitemap lists all 18 routes exactly once');
check(new Set(sitemapLocs).size === allPages.length, 'sitemap contains no duplicate route URLs');
for (const pair of routePairs) {
  const deUrl = absoluteUrl(SITE_ORIGIN, pair.de.path);
  const hrUrl = absoluteUrl(SITE_ORIGIN, pair.hr.path);
  for (const page of [pair.de, pair.hr]) {
    const routeUrl = absoluteUrl(SITE_ORIGIN, page.path);
    const entry = sitemapEntries.find((candidate) => candidate.includes(`<loc>${routeUrl}</loc>`));
    check(Boolean(entry), `${page.path} has a sitemap entry`);
    check(entry?.includes(`hreflang="de-AT" href="${deUrl}"`) && entry?.includes(`hreflang="hr" href="${hrUrl}"`), `${page.path} sitemap entry has reciprocal language links`);
  }
}
const robots = await readFile(resolve(distDir, 'robots.txt'), 'utf8');
check(/User-agent:\s*\*\s*\nAllow:\s*\//i.test(robots), 'robots.txt does not block crawlers');
check(robots.includes(`Sitemap: ${absoluteUrl(SITE_ORIGIN, '/sitemap.xml')}`), 'robots.txt points to the generated sitemap');

const previewServer = createHttpServer(async (request, response) => {
  try {
    const requestPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const routePath = deploymentBase && requestPath.startsWith(`${deploymentBase}/`)
      ? requestPath.slice(deploymentBase.length)
      : (requestPath === deploymentBase ? '/' : requestPath);
    let file = resolve(distDir, routePath.replace(/^\//, ''));
    if (!file.startsWith(`${distDir}\\`) && file !== distDir) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    try {
      if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    } catch {
      if (!extname(file)) file = resolve(file, 'index.html');
    }
    const content = await readFile(file);
    const contentTypes = {
      '.css': 'text/css; charset=utf-8',
      '.html': 'text/html; charset=utf-8',
      '.js': 'text/javascript; charset=utf-8',
      '.svg': 'image/svg+xml',
      '.woff2': 'font/woff2',
      '.xml': 'application/xml; charset=utf-8',
      '.txt': 'text/plain; charset=utf-8',
    };
    response.writeHead(200, { 'content-type': contentTypes[extname(file)] ?? 'application/octet-stream' });
    response.end(content);
  } catch {
    response.writeHead(404).end('Not found');
  }
});
await new Promise((resolveListen) => previewServer.listen(0, '127.0.0.1', resolveListen));
const baseUrl = `http://127.0.0.1:${previewServer.address().port}`;
const browser = await chromium.launch({ executablePath: await findBrowser(), headless: true });
const consoleWarnings = [];
const consoleErrors = [];
const pageErrors = [];
const mapRequests = [];

try {
  const staticContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
  const staticPage = await staticContext.newPage();
  await staticPage.emulateMedia({ reducedMotion: 'reduce' });
  staticPage.on('request', (request) => {
    if (/google\.(?:com|at)\/maps/i.test(request.url())) mapRequests.push(request.url());
  });

  for (const page of allPages) {
    const url = `${baseUrl}${deploymentBase}${page.path}`;
    const response = await staticPage.goto(url, { waitUntil: 'domcontentloaded' });
    check(Boolean(response?.ok()), `${page.path} returns HTML without executing JavaScript`);
    check(await staticPage.locator('.site-header').count() === 1, `${page.path} prerenders the header and navigation`);
    check(await staticPage.locator('main#main-content').count() === 1, `${page.path} prerenders the main landmark`);
    check(await staticPage.locator('main h1').count() === 1, `${page.path} prerenders exactly one main H1`);
    check(await staticPage.locator('.site-footer').count() === 1, `${page.path} prerenders the footer`);
    check(await staticPage.locator('.language-switcher a').count() === 2, `${page.path} prerenders both language links`);
    check(await staticPage.locator('html').getAttribute('lang') === (page.language === 'de' ? 'de-AT' : 'hr'), `${page.path} static document language is correct`);

    const expectedHeading = page.h1 ?? page.hero?.title;
    const actualHeading = normalizeText(await staticPage.locator('main h1').textContent());
    check(actualHeading === normalizeText(expectedHeading), `${page.path} H1 matches the route content`);
    const mainText = normalizeText(await staticPage.locator('main').textContent());
    check(mainText.includes(normalizeText(expectedBodyText(page))), `${page.path} includes its main body copy`);

    const expectedFaq = faqItemsFor(page);
    const faqItems = staticPage.locator('.faq-item');
    check(await faqItems.count() === expectedFaq.length, `${page.path} prerenders the content-source FAQ count`);
    for (let index = 0; index < expectedFaq.length; index++) {
      const item = faqItems.nth(index);
      const summary = item.locator('summary');
      const answer = item.locator('.faq-panel-inner');
      const text = normalizeText(await item.textContent());
      check(await item.evaluate((element) => element.tagName === 'DETAILS' && element.getAttribute('name') === 'faq' && !element.open), `${page.path} FAQ ${index + 1} is a closed native disclosure`);
      check(text.includes(normalizeText(expectedFaq[index].question)), `${page.path} prerenders FAQ question ${index + 1}`);
      check(text.includes(normalizeText(expectedFaq[index].answer)), `${page.path} prerenders collapsed FAQ answer ${index + 1}`);
      await summary.focus();
      await staticPage.keyboard.press('Space');
      check(await item.evaluate((element) => element.open), `${page.path} opens FAQ ${index + 1} without JavaScript`);
      await answer.waitFor({ state: 'visible' });
      check(normalizeText(await answer.textContent()).includes(normalizeText(expectedFaq[index].answer)), `${page.path} reads FAQ answer ${index + 1} without JavaScript`);
      if (index > 0) check(!await faqItems.nth(index - 1).evaluate((element) => element.open), `${page.path} native FAQ disclosures open exclusively`);
    }

    const bodyText = normalizeText(await staticPage.locator('body').textContent());
    for (const [label, value] of [
      ['office phone', OFFICE_PHONE],
      ['mobile phone', MOBILE_PHONE],
      ['email', CONTACT_EMAIL],
      ['address', OFFICE_ADDRESS],
      ['meeting hours', formatMeetingHours(page.language)],
    ]) check(bodyText.includes(normalizeText(value)), `${page.path} prerenders ${label}`);

    const deHref = await staticPage.locator('.language-switcher a[lang="de"]').getAttribute('href');
    const hrHref = await staticPage.locator('.language-switcher a[lang="hr"]').getAttribute('href');
    check(deHref === expectedHref(page.alternatePaths.de), `${page.path} DE language-switch href is correct`);
    check(hrHref === expectedHref(page.alternatePaths.hr), `${page.path} HR language-switch href is correct`);

    const bookingLinks = staticPage.locator('[data-booking-trigger]');
    check(await bookingLinks.count() > 0, `${page.path} has a no-JavaScript booking link`);
    for (const trigger of await bookingLinks.all()) {
      check(await trigger.evaluate((element) => element.tagName === 'A' && element.getAttribute('href') === '#contact'), `${page.path} booking trigger falls back to the contact anchor`);
    }
    check(await staticPage.locator('#contact').count() === 1, `${page.path} has a contact anchor for no-JavaScript booking links`);
  }

  await staticPage.setViewportSize({ width: 390, height: 844 });
  await staticPage.goto(`${baseUrl}${deploymentBase}/`, { waitUntil: 'domcontentloaded' });
  check(!await staticPage.locator('.site-header .hamburger-button').isVisible(), 'No-JavaScript mobile view hides the inactive hamburger button');
  check(await staticPage.locator('.site-header .desktop-nav').isVisible(), 'No-JavaScript mobile view shows the navigation links');
  check(await staticPage.locator('.site-header .desktop-nav').evaluate((element) => getComputedStyle(element).flexWrap === 'wrap'), 'No-JavaScript mobile navigation wraps when needed');
  await staticContext.close();

  const browserContext = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const pageView = await browserContext.newPage();
  pageView.on('console', (message) => {
    if (message.type() === 'warning' || message.type() === 'warn') consoleWarnings.push(message.text());
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  pageView.on('pageerror', (error) => pageErrors.push(error.message));
  pageView.on('request', (request) => {
    if (/google\.(?:com|at)\/maps/i.test(request.url())) mapRequests.push(request.url());
  });

  for (const route of allPages) {
    const response = await pageView.goto(`${baseUrl}${deploymentBase}${route.path}`, { waitUntil: 'networkidle' });
    check(Boolean(response?.ok()), `${route.path} hydrates after a successful route response`);
    check(await pageView.locator('main h1').count() === 1, `${route.path} retains the prerendered H1 after hydration`);
    check(await pageView.locator('iframe').count() === 0, `${route.path} leaves the consent-gated map unloaded`);

    const accordion = pageView.locator('.faq-trigger').first();
    if (await accordion.count()) {
      await accordion.click();
      check(await accordion.evaluate((element) => element.parentElement.open), `${route.path} FAQ disclosure opens after hydration`);
    }

    const bookingTrigger = pageView.locator('.site-header [data-booking-trigger="header"]');
    await bookingTrigger.click();
    await pageView.locator('#booking-title').waitFor();
    await pageView.waitForFunction(() => document.activeElement?.id === 'booking-title');
    check(await pageView.locator('#booking-title').evaluate((element) => document.activeElement === element), `${route.path} booking dialog opens and focuses its title`);
    await pageView.keyboard.press('Escape');
    await pageView.locator('#booking-title').waitFor({ state: 'detached' });

    const counterpartPath = route.language === 'de' ? route.alternatePaths.hr : route.alternatePaths.de;
    const oppositeLanguage = route.language === 'de' ? 'hr' : 'de';
    const switchLink = pageView.locator(`.language-switcher a[lang="${oppositeLanguage}"]`);
    await Promise.all([
      pageView.waitForURL((target) => target.pathname === `${deploymentBase}${counterpartPath}`),
      switchLink.click(),
    ]);
    const counterpart = getPageByPath(counterpartPath);
    check(await pageView.locator('html').getAttribute('lang') === (counterpart.language === 'de' ? 'de-AT' : 'hr'), `${route.path} language switch navigates to the paired route`);
    check(normalizeText(await pageView.locator('main h1').textContent()) === normalizeText(counterpart.h1 ?? counterpart.hero?.title), `${route.path} language switch displays the counterpart content`);
  }

  check(consoleWarnings.length === 0, `Hydration has no browser console warnings${consoleWarnings.length ? `: ${consoleWarnings.join(' | ')}` : ''}`);
  check(consoleErrors.length === 0, `Hydration has no browser console errors${consoleErrors.length ? `: ${consoleErrors.join(' | ')}` : ''}`);
  check(pageErrors.length === 0, `Hydration has no uncaught page errors${pageErrors.length ? `: ${pageErrors.join(' | ')}` : ''}`);
  check(![...consoleWarnings, ...consoleErrors, ...pageErrors].some((message) => /hydration|did not match|server html/i.test(message)), 'No hydration mismatch was reported');
  check(mapRequests.length === 0, `No Google Maps request occurs before consent${mapRequests.length ? `: ${mapRequests.join(' | ')}` : ''}`);
  await browserContext.close();
} finally {
  await browser.close();
  await new Promise((resolveClose, rejectClose) => previewServer.close((error) => (error ? rejectClose(error) : resolveClose())));
}

if (failures.length) {
  console.error(`Prerender checks failed (${failures.length}/${checks.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Passed ${checks.length} prerender, JSON-LD, crawl-file and hydration checks for ${allPages.length} routes.`);
