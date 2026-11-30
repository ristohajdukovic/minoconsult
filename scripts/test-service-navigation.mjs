import { access } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { allPages, servicePagesByLanguage } from '../src/config/routes.js';
import { services, filterPublishedServices } from '../src/config/services.js';

const deploymentBase = '/minoconsult';
const failures = [];
const checks = [];

function check(condition, message) {
  checks.push(message);
  if (!condition) failures.push(message);
}

async function findBrowser() {
  for (const candidate of [
    process.env.PLAYWRIGHT_EXECUTABLE_PATH,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ].filter(Boolean)) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Try the next installed browser.
    }
  }
  throw new Error('No Chromium browser found. Set PLAYWRIGHT_EXECUTABLE_PATH and rerun.');
}

function stripDeploymentBase(pathname) {
  const withoutBase = pathname === deploymentBase
    ? '/'
    : pathname.startsWith(`${deploymentBase}/`) ? pathname.slice(deploymentBase.length) : pathname;
  return withoutBase === '/' ? '/' : withoutBase.replace(/\/$/, '');
}

const server = await preview({
  root: process.cwd(),
  preview: { host: '127.0.0.1', port: 0, strictPort: false },
  logLevel: 'error',
});
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({ executablePath: await findBrowser(), headless: true });
const routeCases = ['de', 'hr'].flatMap((language) => [
  allPages.find((page) => page.kind === 'home' && page.language === language),
  allPages.find((page) => page.kind === 'service' && page.language === language),
  allPages.find((page) => page.kind === 'legal' && page.language === language),
]);
const unpublishedPaths = services.filter((service) => !service.published)
  .flatMap((service) => [service.de.route, service.hr.route]);

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage();

  for (const route of routeCases) {
    const routeDirectory = route.path === '/' ? '/' : `${route.path.replace(/\/+$/, '')}/`;
    const routeUrl = `${origin}${deploymentBase}${routeDirectory}`;
    const response = await page.goto(routeUrl, { waitUntil: 'domcontentloaded' });
    await page.locator('main h1').first().waitFor();
    check(Boolean(response?.ok()), `${route.path} loads at 1440px`);

    const expectedServicePaths = servicePagesByLanguage[route.language].map((service) => service.path);
    const desktopSummary = page.locator('.site-header .desktop-service-menu > summary');
    await desktopSummary.click();
    await page.keyboard.press('Tab');
    check(await page.locator('.site-header .desktop-service-menu-panel a').first().evaluate((element) => document.activeElement === element
      && getComputedStyle(element).outlineStyle !== 'none'
      && Number.parseFloat(getComputedStyle(element).outlineWidth) >= 2), `${route.path} desktop service links have a visible keyboard focus style`);
    const desktopLinks = await page.locator('.site-header .desktop-service-menu-panel a').evaluateAll((links) => links.map((link) => ({
      label: link.textContent.trim(),
      href: link.href,
      current: link.getAttribute('aria-current'),
    })));
    const desktopPaths = desktopLinks.map((link) => stripDeploymentBase(new URL(link.href).pathname));
    check(JSON.stringify(desktopPaths) === JSON.stringify(expectedServicePaths), `${route.path} desktop service menu matches the published localized service routes in order`);
    check(desktopLinks.every((link) => new URL(link.href).pathname.endsWith('/')), `${route.path} desktop service menu links use trailing slashes`);
    for (const unpublishedPath of unpublishedPaths) {
      check(!desktopPaths.includes(unpublishedPath), `${route.path} desktop service menu omits unpublished route ${unpublishedPath}`);
    }

    const expectedCurrentCount = route.kind === 'service' ? 1 : 0;
    const expectedCurrentPath = route.kind === 'service' ? route.path : null;
    check(desktopLinks.filter((link) => link.current === 'page').length === expectedCurrentCount
      && (!expectedCurrentPath || desktopPaths[desktopLinks.findIndex((link) => link.current === 'page')] === expectedCurrentPath), `${route.path} desktop menu marks only its current service route`);

    const footerServices = await page.locator('.site-footer nav').first().locator('a').evaluateAll((links) => links.map((link) => ({
      label: link.textContent.trim(),
      href: link.href,
      current: link.getAttribute('aria-current'),
    })));
    check(footerServices.length === expectedServicePaths.length, `${route.path} footer lists every published service`);
    check(JSON.stringify(footerServices.map((link) => stripDeploymentBase(new URL(link.href).pathname))) === JSON.stringify(expectedServicePaths), `${route.path} footer service destinations match the localized registry`);
    check(footerServices.every((link) => new URL(link.href).pathname.endsWith('/')), `${route.path} footer service links use trailing slashes`);
    check(footerServices.filter((link) => link.current === 'page').length === expectedCurrentCount, `${route.path} footer marks the current service when applicable`);
    const expectedFooterLabels = filterPublishedServices(services).map((service) => service[route.language].footerLabel);
    check(JSON.stringify(footerServices.map((link) => link.label)) === JSON.stringify(expectedFooterLabels), `${route.path} footer labels match the localized service registry`);
    const expectedLegalCurrentCount = route.kind === 'legal' ? 1 : 0;
    check(await page.locator('.footer-bottom-links a[aria-current="page"]').count() === expectedLegalCurrentCount, `${route.path} footer marks the current legal page when applicable`);
    check((await page.locator('.site-header .brand-logo').getAttribute('aria-current')) === (route.kind === 'home' ? 'page' : null), `${route.path} brand link marks the home route when applicable`);

    const headerServiceHrefs = await page.locator('.site-header a, .site-footer a').evaluateAll((links) => links
      .map((link) => link.href)
      .filter((href) => href.startsWith(location.origin)));
    check(headerServiceHrefs.every((href) => {
      const path = stripDeploymentBase(new URL(href).pathname);
      return !unpublishedPaths.includes(path);
    }), `${route.path} header and footer contain no links to unpublished service routes`);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('.site-header .hamburger-button').click();
    const mobileLinks = await page.locator('#primary-mobile-menu .mobile-service-links a').evaluateAll((links) => links.map((link) => ({
      href: link.href,
      current: link.getAttribute('aria-current'),
    })));
    const mobilePaths = mobileLinks.map((link) => stripDeploymentBase(new URL(link.href).pathname));
    check(JSON.stringify(mobilePaths) === JSON.stringify(expectedServicePaths), `${route.path} mobile menu matches the published localized service routes in order`);
    check(mobileLinks.every((link) => new URL(link.href).pathname.endsWith('/')), `${route.path} mobile service links use trailing slashes`);
    check(mobileLinks.filter((link) => link.current === 'page').length === expectedCurrentCount, `${route.path} mobile menu marks the current service when applicable`);
    check(await page.locator('.site-footer').isVisible(), `${route.path} footer remains present at 390px`);
    await page.setViewportSize({ width: 1440, height: 900 });
  }

  await context.close();
} finally {
  await browser.close();
  await server.close();
}

if (failures.length) {
  console.error(`Service navigation checks failed (${failures.length}/${checks.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Passed ${checks.length} published-service navigation, active-page, and responsive checks.`);
