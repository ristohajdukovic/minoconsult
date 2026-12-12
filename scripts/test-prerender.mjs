import { access, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { realpathSync } from 'node:fs';
import { createServer as createHttpServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { chromium } from 'playwright-core';
import { allPages, getPageByPath, routePairs } from '../src/config/routes.js';
import {
  absoluteRouteUrl,
  absoluteUrl,
  CONTACT_EMAIL,
  getDeploymentBasePath,
  getSiteBasePath,
  formatMeetingHours,
  MAP_EMBED_URL,
  OFFICE_ADDRESS,
  OFFICE_CITY,
  OFFICE_DISTRICT,
  OFFICE_PHONE,
  OFFICE_POSTAL_CODE,
  OFFICE_STREET,
  MOBILE_PHONE,
  MEETING_HOURS,
  resolveSiteUrl,
  robotsDirective,
} from '../src/config/site.js';
import { verifiedBusinessFacts } from '../src/config/verifiedBusinessFacts.js';
import { schemaServices } from '../src/config/services.js';
import { PROFESSION } from '../src/config/profession.js';

process.env.NODE_ENV = 'development';
const { build, loadEnv } = await import('vite');

const failures = [];
const checks = [];
const distDir = resolve('dist');
const projectRoot = process.platform === 'win32' ? realpathSync.native(process.cwd()) : process.cwd();
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
const SITE_BASE_URL = resolveSiteUrl(env, { production: true });
let deploymentBase = getSiteBasePath(SITE_BASE_URL);
const HYDRATION_WARNING = /hydration|did not match|server html|server-rendered|server rendered|mismatch/i;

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
  return `${deploymentBase}${path.replace(/\/+$/, '')}/`;
}

function routeRequestPath(path, trailingSlash = true) {
  if (path === '/') return '/';
  const withoutTrailingSlash = path.replace(/\/+$/, '');
  return trailingSlash ? `${withoutTrailingSlash}/` : withoutTrailingSlash;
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

function createStaticServer(rootDirectory, { fallbackDirectory, injectHydrationMismatch = false, use404Fallback = false } = {}) {
  const root = resolve(rootDirectory);
  const fallback = fallbackDirectory ? resolve(fallbackDirectory) : null;
  const resolveFile = async (directory, routePath) => {
    let file = resolve(directory, routePath.replace(/^\//, ''));
    if (file !== directory && !file.startsWith(`${directory}${sep}`)) return null;
    try {
      if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
      await stat(file);
      return file;
    } catch {
      if (!extname(file)) {
        file = resolve(file, 'index.html');
        try {
          await stat(file);
          return file;
        } catch {
          return null;
        }
      }
      return null;
    }
  };

  return createHttpServer(async (request, response) => {
    try {
      const requestUrl = new URL(request.url, 'http://localhost');
      const requestPath = decodeURIComponent(requestUrl.pathname);
      const routePath = deploymentBase && requestPath.startsWith(`${deploymentBase}/`)
        ? requestPath.slice(deploymentBase.length)
        : (requestPath === deploymentBase ? '/' : requestPath);
      let file = await resolveFile(root, routePath);
      if (!file && fallback) file = await resolveFile(fallback, routePath);
      let statusCode = 200;
      if (!file && use404Fallback) {
        file = await resolveFile(fallback ?? root, '/404.html');
        statusCode = 404;
      }
      if (!file) {
        response.writeHead(404).end('Not found');
        return;
      }

      let content = await readFile(file);
      if (injectHydrationMismatch && requestUrl.searchParams.get('hydration-mismatch') === '1' && extname(file) === '.html') {
        const html = content.toString('utf8');
        const mutatedHtml = html.replace('<a class="skip-link"', '<a class="skip-link" data-hydration-negative-control="server"');
        if (mutatedHtml === html) throw new Error('Could not inject the hydration negative-control attribute.');
        content = Buffer.from(mutatedHtml, 'utf8');
      }

      const contentTypes = {
        '.css': 'text/css; charset=utf-8',
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.woff2': 'font/woff2',
        '.xml': 'application/xml; charset=utf-8',
        '.txt': 'text/plain; charset=utf-8',
      };
      response.writeHead(statusCode, { 'content-type': contentTypes[extname(file)] ?? 'application/octet-stream' });
      response.end(content);
    } catch {
      response.writeHead(404).end('Not found');
    }
  });
}

async function createDevelopmentHydrationFixture() {
  const fixtureDirectory = await mkdtemp(join(tmpdir(), 'mino-hydration-dev-'));
  try {
    const base = deploymentBase ? `${deploymentBase}/` : '/';
    // The fixture uses a development React bundle to expose hydration warnings,
    // but its HTML comes from the active deployment build. Keep content that
    // includes the canonical host identical on both sides of hydration.
    const previousSiteUrl = process.env.VITE_SITE_URL;
    process.env.VITE_SITE_URL = SITE_BASE_URL;
    try {
      await build({
        root: projectRoot,
        mode: 'development',
        base,
        logLevel: 'error',
        build: { outDir: fixtureDirectory, emptyOutDir: true, minify: false },
      });
    } finally {
      if (previousSiteUrl === undefined) delete process.env.VITE_SITE_URL;
      else process.env.VITE_SITE_URL = previousSiteUrl;
    }

    const devIndex = await readFile(resolve(fixtureDirectory, 'index.html'), 'utf8');
    const scriptTag = devIndex.match(/<script\s+type="module"[^>]*><\/script>/i)?.[0];
    const stylesheetTag = devIndex.match(/<link\s+rel="stylesheet"[^>]*>/i)?.[0];
    if (!scriptTag || !stylesheetTag) throw new Error('Development hydration build did not emit its entry script and stylesheet.');
    const assetDirectory = resolve(fixtureDirectory, 'assets');
    const developmentScripts = await Promise.all((await readdir(assetDirectory)).filter((name) => name.endsWith('.js'))
      .map((name) => readFile(resolve(assetDirectory, name), 'utf8')));
    if (!developmentScripts.some((source) => /A tree hydrated|server-rendered HTML|server rendered HTML/i.test(source))) {
      throw new Error('Hydration fixture does not contain the development React diagnostics.');
    }

    for (const page of allPages) {
      const html = await readFile(routeFile(page.path), 'utf8');
      const fixtureHtml = html
        .replace(/<script\s+type="module"[^>]*><\/script>/i, scriptTag)
        .replace(/<link\s+rel="stylesheet"[^>]*>/i, stylesheetTag);
      const routeFilePath = page.path === '/'
        ? resolve(fixtureDirectory, 'index.html')
        : resolve(fixtureDirectory, page.path.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
      await mkdir(resolve(routeFilePath, '..'), { recursive: true });
      await writeFile(routeFilePath, fixtureHtml);
    }

    const negativeControlPath = resolve(fixtureDirectory, '__hydration-negative-control', 'index.html');
    await mkdir(resolve(negativeControlPath, '..'), { recursive: true });
    const homeHtml = await readFile(routeFile('/'), 'utf8');
    await writeFile(negativeControlPath, homeHtml
      .replace(/<script\s+type="module"[^>]*><\/script>/i, scriptTag)
      .replace(/<link\s+rel="stylesheet"[^>]*>/i, stylesheetTag));
    return fixtureDirectory;
  } catch (error) {
    await rm(fixtureDirectory, { recursive: true, force: true });
    throw error;
  }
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
  const canonical = absoluteRouteUrl(SITE_BASE_URL, page.path);
  const openGraphUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"\s*\/>/i)?.[1];

  check((html.match(/<h1\b/gi) ?? []).length === 1, `${page.path} has exactly one prerendered H1`);
  check(!/<div id="root"[^>]*><\/div>/i.test(html), `${page.path} has rendered content inside #root`);
  check(new RegExp(`<html\\s+lang="${lang}"`, 'i').test(html), `${page.path} has html lang=${lang}`);
  check(!html.includes('TODO_CLIENT'), `${page.path} contains no TODO_CLIENT output`);
  check(!html.includes(MAP_EMBED_URL), `${page.path} contains no consent-gated Google Maps embed URL`);
  check(!/<iframe\b[^>]*src=["'][^"']*google\.[^"']*\/maps/i.test(html), `${page.path} has no Google Maps iframe before consent`);
  if (page.kind === 'home') {
    check(html.includes(OFFICE_DISTRICT) && html.includes(OFFICE_POSTAL_CODE), `${page.path} shows the configured office district and postal code`);
  }
  if (page.path === '/impressum' || page.path === '/hr/impressum') {
    check(html.includes('Tomislav Siketic') && html.includes('Rulas GmbH') && html.includes('Laura Bolehradski'), `${page.path} displays the confirmed legal representatives and professional manager`);
    check(html.includes('BiBuG 2014') && html.includes('Bilanzbuchhaltungsbehörde'), `${page.path} displays confirmed Bilanzbuchhaltung details`);
    check(html.includes('href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&amp;Gesetzesnummer=20008571"'), `${page.path} links BiBuG 2014 to the official RIS text`);
  }

  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"\s*\/>/i)?.[1];
  check(title === page.title, `${page.path} title still matches the route content source`);
  check(description === page.metaDescription, `${page.path} description still matches the route content source`);
  check(description?.length >= 120 && description.length <= 160, `${page.path} meta description is 120–160 characters`);
  check((html.match(/<link\s+rel="canonical"/gi) ?? []).length === 1 && html.includes(`href="${canonical}"`), `${page.path} canonical matches SITE_BASE_URL and the route`);
  check(openGraphUrl === canonical, `${page.path} og:url matches its trailing-slash canonical`);
  check(html.includes(`hreflang="de-AT" href="${absoluteRouteUrl(SITE_BASE_URL, page.alternatePaths.de)}"`), `${page.path} has the German alternate`);
  check(html.includes(`hreflang="hr" href="${absoluteRouteUrl(SITE_BASE_URL, page.alternatePaths.hr)}"`), `${page.path} has the Croatian alternate`);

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
        const routeNodes = graph.filter((node) => ['WebPage', 'Service', 'FAQPage', 'BreadcrumbList'].some((type) => typeNames(node).includes(type)));
        check(routeNodes.every((node) => node['@id'].split('#')[0].endsWith('/') && (!node.url || node.url.endsWith('/'))), `${page.path} route JSON-LD IDs and URLs keep trailing slashes`);
        const organization = nodesOfType('AccountingService')[0];
        const website = nodesOfType('WebSite')[0];
        const currentPage = nodesOfType('WebPage').find((node) => node['@id'] === `${canonical}#webpage`);
        check(currentPage?.url === canonical, `${page.path} WebPage URL matches its trailing-slash canonical`);
        check(nodesOfType('AccountingService').length === 1 && nodesOfType('Organization').length === 1, `${page.path} has one Organization/AccountingService`);
        check(organization?.['@id'] === `${SITE_BASE_URL}/#organization`, `${page.path} organization uses the stable SITE_BASE_URL id`);
        check(organization?.name === verifiedBusinessFacts.companyName, `${page.path} organization name matches verified facts`);
        check(organization?.description === (PROFESSION.bibuVerified ? PROFESSION.organizationDescription[page.language] : undefined), `${page.path} Organization description follows verified profession config`);
        check(!JSON.stringify(graph).includes(PROFESSION.professionalManager), `${page.path} JSON-LD does not include the professional manager`);
        check(organization?.telephone === OFFICE_PHONE && organization?.email === CONTACT_EMAIL, `${page.path} organization contact matches config`);
        check(organization?.address?.streetAddress === OFFICE_STREET && organization?.address?.postalCode === OFFICE_POSTAL_CODE && organization?.address?.addressLocality === OFFICE_CITY, `${page.path} organization address matches config`);
        check(organization?.availableLanguage === undefined && organization?.openingHoursSpecification === undefined, `${page.path} Organization does not claim contact languages or walk-in hours`);
        check(organization?.logo === absoluteUrl(SITE_BASE_URL, '/images/mino-logo-optimized.svg'), `${page.path} organization logo uses the deployed brand asset`);
        check(organization?.contactPoint?.['@id'] === `${SITE_BASE_URL}/#consultation-contact`, `${page.path} organization points to the stable consultation contact`);
        check(organization?.hasCredential?.['@type'] === 'EducationalOccupationalCredential'
          && organization?.hasCredential?.name === PROFESSION.organizationCredentialName[page.language]
          && organization?.hasCredential?.credentialCategory === PROFESSION.organizationCredentialCategory[page.language]
          && organization?.hasCredential?.recognizedBy?.name === PROFESSION.credentialRecognizedBy,
        `${page.path} Organization records the confirmed company authorization`);
        const consultationContact = nodesOfType('ContactPoint')[0];
        check(nodesOfType('ContactPoint').length === 1
          && consultationContact?.['@id'] === `${SITE_BASE_URL}/#consultation-contact`
          && consultationContact?.email === CONTACT_EMAIL
          && JSON.stringify(consultationContact?.telephone) === JSON.stringify([OFFICE_PHONE, MOBILE_PHONE]),
        `${page.path} ContactPoint uses configured contact details`);
        check(JSON.stringify(consultationContact?.availableLanguage) === JSON.stringify(verifiedBusinessFacts.consultationLanguages), `${page.path} ContactPoint languages match confirmed consultation languages`);
        check(JSON.stringify(consultationContact?.hoursAvailable?.map(({ dayOfWeek, opens, closes }) => ({ dayOfWeek, opens, closes }))) === JSON.stringify(openHoursExpected), `${page.path} ContactPoint hours derive from MEETING_HOURS`);
        check(!Object.hasOwn(organization ?? {}, 'areaServed'), `${page.path} does not claim an unconfirmed service area`);
        check(website?.['@id'] === `${SITE_BASE_URL}/#website` && website?.publisher?.['@id'] === organization?.['@id'], `${page.path} WebSite points to the organization`);
        check(currentPage?.inLanguage === lang && currentPage?.isPartOf?.['@id'] === website?.['@id'] && currentPage?.about?.['@id'] === organization?.['@id'], `${page.path} WebPage is linked to site and organization`);
        check(currentPage?.description === page.metaDescription, `${page.path} WebPage description matches its route metadata`);
        const alternatePath = page.language === 'de' ? page.alternatePaths.hr : page.alternatePaths.de;
        const alternatePageId = `${absoluteRouteUrl(SITE_BASE_URL, alternatePath)}#webpage`;
        check(currentPage?.workTranslation?.['@id'] === alternatePageId || currentPage?.translationOfWork?.['@id'] === alternatePageId, `${page.path} WebPage links to its language counterpart`);

        const person = nodesOfType('Person')[0];
        check(nodesOfType('Person').length === 1
          && person?.name === verifiedBusinessFacts.principalName
          && person?.jobTitle === verifiedBusinessFacts.professionalTitle,
        `${page.path} Person uses the configured name and job title`);
        check(JSON.stringify(person?.knowsLanguage) === JSON.stringify(verifiedBusinessFacts.consultationLanguages), `${page.path} Person knows the configured consultation languages`);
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
        const expectedServiceCount = page.kind === 'service' && schemaServices[page.path] ? 1 : 0;
        check(nodesOfType('Service').length === expectedServiceCount, `${page.path} Service node matches confirmed service status`);
        const serviceNode = nodesOfType('Service')[0];
        if (serviceNode) {
          check(serviceNode.name === schemaServices[page.path].name && serviceNode.serviceType === schemaServices[page.path].name, `${page.path} Service uses its configured short name`);
          check(serviceNode.url === canonical
            && serviceNode.mainEntityOfPage?.['@id'] === currentPage?.['@id']
            && serviceNode.provider?.['@id'] === organization?.['@id']
            && !Object.hasOwn(serviceNode, 'areaServed')
            && serviceNode.description === page.intro,
          `${page.path} Service links to its canonical WebPage, configured provider and visible scope without claiming an unconfirmed service area`);
        }
        check((page.kind === 'service' ? nodesOfType('BreadcrumbList').length === 1 : nodesOfType('BreadcrumbList').length === 0), `${page.path} BreadcrumbList is limited to service pages`);
        if (page.kind === 'service') {
          const breadcrumb = nodesOfType('BreadcrumbList')[0];
          const currentUrl = absoluteRouteUrl(SITE_BASE_URL, page.path);
          const homeUrl = absoluteRouteUrl(SITE_BASE_URL, page.language === 'hr' ? '/hr/' : '/');
          check(currentPage?.breadcrumb?.['@id'] === breadcrumb?.['@id'] && breadcrumb?.isPartOf?.['@id'] === currentPage?.['@id'], `${page.path} WebPage and BreadcrumbList link to each other`);
          check(JSON.stringify(breadcrumb?.itemListElement?.map((item) => item.item)) === JSON.stringify([homeUrl, currentUrl]), `${page.path} breadcrumb items use plain route URLs`);
        }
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
  const deUrl = absoluteRouteUrl(SITE_BASE_URL, pair.de.path);
  const hrUrl = absoluteRouteUrl(SITE_BASE_URL, pair.hr.path);
  for (const page of [pair.de, pair.hr]) {
    const routeUrl = absoluteRouteUrl(SITE_BASE_URL, page.path);
    const entry = sitemapEntries.find((candidate) => candidate.includes(`<loc>${routeUrl}</loc>`));
    check(Boolean(entry), `${page.path} has a sitemap entry`);
    check(entry?.includes(`hreflang="de-AT" href="${deUrl}"`) && entry?.includes(`hreflang="hr" href="${hrUrl}"`), `${page.path} sitemap entry has reciprocal language links`);
  }
}
const robots = await readFile(resolve(distDir, 'robots.txt'), 'utf8');
const rootHtml = await readFile(routeFile('/'), 'utf8');
const staticRobotsDirective = rootHtml.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1];
const isPreviewBuild = staticRobotsDirective === robotsDirective(true);
deploymentBase = getDeploymentBasePath(SITE_BASE_URL, { projectPreview: isPreviewBuild });
const expectedRobotsDirective = robotsDirective(isPreviewBuild);
check(staticRobotsDirective === expectedRobotsDirective, 'root HTML has a recognized production or project-preview robots policy');
if (isPreviewBuild) {
  check(/User-agent:\s*\*\s*\nDisallow:\s*\//i.test(robots), 'project-preview robots.txt blocks crawling');
  check(!/^Sitemap:/mi.test(robots), 'project-preview robots.txt does not advertise a sitemap');
} else {
  check(/User-agent:\s*\*\s*\nAllow:\s*\//i.test(robots), 'production robots.txt allows crawling');
  check(robots.includes(`Sitemap: ${absoluteUrl(SITE_BASE_URL, '/sitemap.xml')}`), 'production robots.txt points to the generated sitemap');
}

const previewServer = createStaticServer(distDir, { use404Fallback: true });
await new Promise((resolveListen) => previewServer.listen(0, '127.0.0.1', resolveListen));
const baseUrl = `http://127.0.0.1:${previewServer.address().port}`;
const browser = await chromium.launch({ executablePath: await findBrowser(), headless: true });
const consoleWarnings = [];
const consoleErrors = [];
const pageErrors = [];
const mapRequests = [];
let hydrationFixtureDirectory;
let hydrationServer;

try {
  const staticContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
  const staticPage = await staticContext.newPage();
  await staticPage.emulateMedia({ reducedMotion: 'reduce' });
  staticPage.on('request', (request) => {
    if (/google\.(?:com|at)\/maps/i.test(request.url())) mapRequests.push(request.url());
  });

  for (const page of allPages) {
    const url = `${baseUrl}${deploymentBase}${routeRequestPath(page.path)}`;
    const response = await staticPage.goto(url, { waitUntil: 'domcontentloaded' });
    check(Boolean(response?.ok()), `${page.path} returns HTML without executing JavaScript`);
    check(await staticPage.locator('.site-header').count() === 1, `${page.path} prerenders the header and navigation`);
    check(await staticPage.locator('main#main-content').count() === 1, `${page.path} prerenders the main landmark`);
    check(await staticPage.locator('main h1').count() === 1, `${page.path} prerenders exactly one main H1`);
    check(await staticPage.locator('.site-footer').count() === 1, `${page.path} prerenders the footer`);
    check(await staticPage.locator('.site-header .language-switcher a').count() === 2 && await staticPage.locator('.delayed-sticky-header .language-switcher a').count() === 2, `${page.path} prerenders both language links in each header`);
    check(await staticPage.locator('html').getAttribute('lang') === (page.language === 'de' ? 'de-AT' : 'hr'), `${page.path} static document language is correct`);
    check(await staticPage.locator('meta[name="robots"]').getAttribute('content') === expectedRobotsDirective, `${page.path} static HTML keeps the deployment robots policy before hydration`);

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

    const deHrefs = await staticPage.locator('.language-switcher a[lang="de"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    const hrHrefs = await staticPage.locator('.language-switcher a[lang="hr"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    check(deHrefs.length === 2 && deHrefs.every((href) => href === expectedHref(page.alternatePaths.de)), `${page.path} both DE language-switch links are correct`);
    check(hrHrefs.length === 2 && hrHrefs.every((href) => href === expectedHref(page.alternatePaths.hr)), `${page.path} both HR language-switch links are correct`);

    const bookingLinks = staticPage.locator('[data-booking-trigger]');
    check(await bookingLinks.count() > 0, `${page.path} has a no-JavaScript booking link`);
    for (const trigger of await bookingLinks.all()) {
      check(await trigger.evaluate((element) => element.tagName === 'A' && element.getAttribute('href') === '#contact'), `${page.path} booking trigger falls back to the contact anchor`);
    }
    check(await staticPage.locator('#contact').count() === 1, `${page.path} has a contact anchor for no-JavaScript booking links`);
  }

  for (const missingPath of ['/no-such-route', '/no-such-route/']) {
    const response = await staticPage.goto(`${baseUrl}${deploymentBase}${missingPath}`, { waitUntil: 'domcontentloaded' });
    check(response?.status() === 404, `${missingPath} uses the static 404 fallback`);
    check(await staticPage.locator('h1').textContent() === 'Seite nicht gefunden', `${missingPath} keeps the 404 recovery heading`);
    check(await staticPage.getByRole('link', { name: 'Deutsche Startseite' }).getAttribute('href') === expectedHref('/'), `${missingPath} recovery links to the German home route`);
    check(await staticPage.getByRole('link', { name: 'Hrvatska početna stranica' }).getAttribute('href') === expectedHref('/hr/'), `${missingPath} recovery links to the Croatian home route`);
  }

  await staticPage.setViewportSize({ width: 390, height: 844 });
  await staticPage.goto(`${baseUrl}${deploymentBase}/`, { waitUntil: 'domcontentloaded' });
  check(!await staticPage.locator('.site-header .hamburger-button').isVisible(), 'No-JavaScript mobile view hides the inactive hamburger button');
  check(await staticPage.locator('.site-header .desktop-nav').isVisible(), 'No-JavaScript mobile view shows the navigation links');
  check(await staticPage.locator('.site-header .desktop-nav').evaluate((element) => getComputedStyle(element).flexWrap === 'wrap'), 'No-JavaScript mobile navigation wraps when needed');
  await staticContext.close();

  hydrationFixtureDirectory = await createDevelopmentHydrationFixture();
  hydrationServer = createStaticServer(hydrationFixtureDirectory, { fallbackDirectory: distDir, injectHydrationMismatch: true, use404Fallback: true });
  await new Promise((resolveListen) => hydrationServer.listen(0, '127.0.0.1', resolveListen));
  const hydrationBaseUrl = `http://127.0.0.1:${hydrationServer.address().port}`;
  const hydrationSetups = [
    { label: 'fresh-1280', viewport: { width: 1280, height: 900 }, storedConsent: false },
    { label: 'stored-consent-1280', viewport: { width: 1280, height: 900 }, storedConsent: true },
    { label: 'stored-consent-390', viewport: { width: 390, height: 844 }, storedConsent: true },
  ];
  const hydrationErrors = [];
  const hydrationWarnings = [];
  const hydrationPageErrors = [];

  for (const setup of hydrationSetups) {
    const context = await browser.newContext({ viewport: setup.viewport });
    if (setup.storedConsent) {
      await context.addInitScript(() => localStorage.setItem('mino_privacy_preferences_v1', '{"googleMaps":true}'));
    }
    const hydrationPage = await context.newPage();
    const mapsOnThisPage = [];
    await hydrationPage.route(/google\.(?:com|at)\/maps/i, (route) => route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<!doctype html><title>Map test stub</title>',
    }));
    hydrationPage.on('console', (message) => {
      if (message.type() === 'error') hydrationErrors.push(`${setup.label}: ${message.text()}`);
      if (message.type() === 'warning' || message.type() === 'warn') hydrationWarnings.push(`${setup.label}: ${message.text()}`);
    });
    hydrationPage.on('pageerror', (error) => hydrationPageErrors.push(`${setup.label}: ${error.message}`));
    hydrationPage.on('request', (request) => {
      if (/google\.(?:com|at)\/maps/i.test(request.url())) mapsOnThisPage.push(request.url());
    });

    for (const route of allPages) {
      const response = await hydrationPage.goto(`${hydrationBaseUrl}${deploymentBase}${routeRequestPath(route.path)}`, { waitUntil: 'networkidle' });
      check(Boolean(response?.ok()), `${setup.label} ${route.path} loads the development React bundle`);
      if (setup.storedConsent) {
        check(await hydrationPage.locator('iframe').count() === 1, `${setup.label} ${route.path} restores stored map consent after hydration`);
      } else {
        check(await hydrationPage.locator('iframe').count() === 0, `${setup.label} ${route.path} keeps the map unloaded for a new visitor`);
        check(mapsOnThisPage.length === 0, `${setup.label} ${route.path} makes no Maps request before consent`);
      }
    }
    await context.close();
  }

  const hydrationIsClean = (errors, warnings, pageErrorsForTest) => (
    errors.length === 0
    && ![...warnings, ...errors, ...pageErrorsForTest].some((message) => HYDRATION_WARNING.test(message))
    && pageErrorsForTest.length === 0
  );
  check(hydrationIsClean(hydrationErrors, hydrationWarnings, hydrationPageErrors), `Development React hydration has no console errors, hydration warnings, or page errors${[...hydrationErrors, ...hydrationWarnings, ...hydrationPageErrors].length ? `: ${[...hydrationErrors, ...hydrationWarnings, ...hydrationPageErrors].join(' | ')}` : ''}`);

  const negativeContext = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const negativePage = await negativeContext.newPage();
  const negativeMessages = [];
  negativePage.on('console', (message) => {
    if (message.type() === 'warning' || message.type() === 'warn' || message.type() === 'error') negativeMessages.push(message.text());
  });
  negativePage.on('pageerror', (error) => negativeMessages.push(error.message));
  await negativePage.goto(`${hydrationBaseUrl}${deploymentBase}/?hydration-mismatch=1`, { waitUntil: 'networkidle' });
  const detectedNegativeMismatch = negativeMessages.some((message) => HYDRATION_WARNING.test(message));
  check(detectedNegativeMismatch && !hydrationIsClean([], negativeMessages, []), 'Hydration mismatch detector rejects the deliberate server-attribute negative control');
  await negativeContext.close();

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
    const response = await pageView.goto(`${baseUrl}${deploymentBase}${routeRequestPath(route.path)}`, { waitUntil: 'networkidle' });
    check(Boolean(response?.ok()), `${route.path} hydrates after a successful route response`);
    check(await pageView.locator('main h1').count() === 1, `${route.path} retains the prerendered H1 after hydration`);
    const expectedCanonical = absoluteRouteUrl(SITE_BASE_URL, route.path);
    check(await pageView.locator('meta[name="robots"]').getAttribute('content') === expectedRobotsDirective, `${route.path} hydrated metadata keeps the deployment robots policy`);
    check(await pageView.locator('link[rel="canonical"]').getAttribute('href') === expectedCanonical, `${route.path} hydrated canonical matches static deployment metadata`);
    check(await pageView.locator('meta[property="og:url"]').getAttribute('content') === expectedCanonical, `${route.path} hydrated Open Graph URL matches its canonical`);
    check(await pageView.locator('iframe').count() === 0, `${route.path} leaves the consent-gated map unloaded`);
    const currentLanguage = route.language === 'de' ? 'de' : 'hr';
    const oppositeLanguage = route.language === 'de' ? 'hr' : 'de';
    const activeLanguageStates = await pageView.locator(`.language-switcher a[lang="${currentLanguage}"]`).evaluateAll((links) => links.map((link) => link.getAttribute('aria-current')));
    const alternateLanguageStates = await pageView.locator(`.language-switcher a[lang="${oppositeLanguage}"]`).evaluateAll((links) => links.map((link) => link.getAttribute('aria-current')));
    check(activeLanguageStates.length === 2 && activeLanguageStates.every((state) => state === 'page'), `${route.path} both headers mark the active language after path normalization`);
    check(alternateLanguageStates.length === 2 && alternateLanguageStates.every((state) => state === null), `${route.path} both headers leave the alternate language inactive`);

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
    const switchLink = pageView.locator(`.site-header .language-switcher a[lang="${oppositeLanguage}"]`);
    await Promise.all([
      pageView.waitForURL((target) => target.pathname === `${deploymentBase}${routeRequestPath(counterpartPath)}`),
      switchLink.click(),
    ]);
    const counterpart = getPageByPath(counterpartPath);
    check(await pageView.locator('html').getAttribute('lang') === (counterpart.language === 'de' ? 'de-AT' : 'hr'), `${route.path} language switch navigates to the paired route`);
    check(normalizeText(await pageView.locator('main h1').textContent()) === normalizeText(counterpart.h1 ?? counterpart.hero?.title), `${route.path} language switch displays the counterpart content`);
    check(await pageView.locator('meta[name="robots"]').getAttribute('content') === expectedRobotsDirective, `${counterpartPath} language switch keeps the deployment robots policy`);
    check(await pageView.locator('link[rel="canonical"]').getAttribute('href') === absoluteRouteUrl(SITE_BASE_URL, counterpartPath), `${counterpartPath} language switch updates canonical to the paired route`);
    const switchedLanguageStates = await pageView.locator(`.language-switcher a[lang="${oppositeLanguage}"]`).evaluateAll((links) => links.map((link) => link.getAttribute('aria-current')));
    check(switchedLanguageStates.length === 2 && switchedLanguageStates.every((state) => state === 'page'), `${route.path} language switch updates both active language links`);

    const nonTrailingPath = routeRequestPath(route.path, false);
    if (nonTrailingPath !== routeRequestPath(route.path)) {
      const noSlashResponse = await pageView.goto(`${baseUrl}${deploymentBase}${nonTrailingPath}`, { waitUntil: 'networkidle' });
      check(Boolean(noSlashResponse?.ok()), `${nonTrailingPath} still serves its folder index`);
      check(normalizeText(await pageView.locator('main h1').textContent()) === normalizeText(route.h1 ?? route.hero?.title), `${nonTrailingPath} normalizes to the same route content`);
      check(await pageView.locator('html').getAttribute('lang') === (route.language === 'de' ? 'de-AT' : 'hr'), `${nonTrailingPath} keeps its route language`);
      check(await pageView.locator('meta[name="robots"]').getAttribute('content') === expectedRobotsDirective, `${nonTrailingPath} keeps the deployment robots policy`);
      check(await pageView.locator('link[rel="canonical"]').getAttribute('href') === absoluteRouteUrl(SITE_BASE_URL, route.path), `${nonTrailingPath} canonical stays slash-normalized`);
      const normalizedLanguageStates = await pageView.locator(`.language-switcher a[lang="${currentLanguage}"]`).evaluateAll((links) => links.map((link) => link.getAttribute('aria-current')));
      check(normalizedLanguageStates.length === 2 && normalizedLanguageStates.every((state) => state === 'page'), `${nonTrailingPath} keeps the correct active language in both headers`);
    }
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
  if (hydrationServer) await new Promise((resolveClose, rejectClose) => hydrationServer.close((error) => (error ? rejectClose(error) : resolveClose())));
  if (hydrationFixtureDirectory) await rm(hydrationFixtureDirectory, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`Prerender checks failed (${failures.length}/${checks.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Passed ${checks.length} prerender, JSON-LD, crawl-file and hydration checks for ${allPages.length} routes.`);
