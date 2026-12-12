import { access, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer, preview } from 'vite';
import { allPages, homeContentByLanguage, servicePagesByLanguage } from '../src/config/routes.js';
import { filterPublishedServices } from '../src/config/services.js';
import { services } from '../src/config/services.js';
import { HERO_IMAGE, heroImageBuildNotice, heroImagePath } from '../src/config/heroImage.js';
import { getPublishedReviews, reviewDate, reviewRatingText, reviews } from '../src/config/reviews.js';
import deHome from '../src/content/de/home.js';
import hrHome from '../src/content/hr/home.js';
import { formatMeetingHours, OFFICE_PHONE_HREF } from '../src/config/site.js';

const failures = [];
let checks = 0;
function check(condition, message) { checks++; if (!condition) failures.push(message); }
const capture = process.argv.includes('--screenshots');
const out = resolve('artifacts/p6');
if (capture) await mkdir(out, { recursive: true });
const metrics = [];

// Test-only, explicitly synthetic records; never copied to production config.
const fixture = { enabled: true, source: 'google', profileUrl: 'https://www.google.com/maps', rating: 4.5, count: 4, updatedAt: '2026-11-30',
  items: Array.from({ length: 4 }, (_, i) => ({ firstName: `Test ${i}`, date: '2026-11-01', text: `Synthetic test quote ${i}`, rating: 4 })) };
const ssr = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] }, logLevel: 'error' });
const rendered = {};
try {
  const { default: Reviews } = await ssr.ssrLoadModule('/src/components/Reviews.jsx');
  const { HeroTrust } = await ssr.ssrLoadModule('/src/App.jsx');
  for (const language of ['de', 'hr']) {
    const t = homeContentByLanguage[language];
    check(renderToStaticMarkup(React.createElement(Reviews, { t })) === '', `${language}: disabled reviews produce no markup`);
    check(renderToStaticMarkup(React.createElement(Reviews, { t, data: { ...fixture, items: [] } })) === '', `${language}: empty enabled reviews produce no markup`);
    const html = renderToStaticMarkup(React.createElement(Reviews, { t, data: fixture }));
    rendered[language] = html;
    check(html.includes(reviewRatingText(fixture, t.reviews)), `${language}: fixture renders configured rating and total count`);
    check((html.match(/<blockquote>/g) ?? []).length === 3 && !html.includes('Synthetic test quote 3'), `${language}: fixture renders at most three quotes`);
    check(html.includes(t.reviews.source.replace('{updatedAt}', reviewDate(fixture.updatedAt, language))), `${language}: fixture source line has localized update date`);
    check(html.includes(fixture.profileUrl) && html.includes(t.reviews.all), `${language}: fixture links to its source`);
    check(html.includes('target="_blank"') && html.includes('rel="noopener noreferrer"') && html.includes(t.meta.newWindow), `${language}: review source link announces its new window safely`);
    const trust = renderToStaticMarkup(React.createElement(HeroTrust, { t, reviewData: fixture }));
    check((trust.match(/<li>/g) ?? []).length === 3 && trust.indexOf('4,5') < trust.indexOf('Tomislav Siketic'), `${language}: enabled rating precedes the principal in the three-item trust row`);
  }
} finally { await ssr.close(); }
check(getPublishedReviews(reviews) === null && getPublishedReviews({ ...fixture, enabled: false }) === null, 'Disabled records cannot leak into either component');
check(new Set(services.map((service) => service.icon)).size === services.length, 'Every registered service has its own icon');
check(getPublishedReviews({ ...fixture, rating: null }) === null && getPublishedReviews({ ...fixture, profileUrl: null }) === null, 'Incomplete reviews are withheld');
check(!HERO_IMAGE.isPlaceholder || heroImageBuildNotice()?.startsWith('Notice:'), 'Placeholder emits a non-failing build notice');
const buildResult = spawnSync('npm run build', { shell: true, encoding: 'utf8', cwd: process.cwd(), env: { ...process.env, NODE_ENV: 'production' }, timeout: 180_000 });
check(buildResult.status === 0 && `${buildResult.stdout}${buildResult.stderr}`.includes(heroImageBuildNotice()), `A successful build prints the placeholder notice (exit ${buildResult.status}; ${String(buildResult.stderr).slice(-180)})`);
for (const path of [HERO_IMAGE.src, ...HERO_IMAGE.widths.flatMap((width) => ['webp', 'jpg'].map((format) => heroImagePath(width, format)))]) {
  check((await stat(resolve('public', path.slice(1)))).size < 120_000, `${path} stays below 120 KB`);
}
for (const route of allPages) {
  const html = await readFile(resolve('dist', route.path.replace(/^\//, ''), 'index.html'), 'utf8');
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  check(schema.length > 0 && !/aggregateRating|"@type":"Review"/.test(JSON.stringify(schema)), `${route.path}: no self-serving review schema`);
  // React also preloads the existing brand logos; this rule concerns the hero.
  const imagePreloads = [...html.matchAll(/<link[^>]+rel="preload"[^>]+as="image"[^>]*>/g)]
    .map((match) => match[0]).filter((tag) => tag.includes(HERO_IMAGE.src.replace(/\.jpg$/, '-')));
  check(route.kind === 'home'
    ? imagePreloads.length === 1 && imagePreloads[0].includes('media="(min-width: 1024px)"') && imagePreloads[0].includes('imagesrcset=')
    : imagePreloads.length === 0, `${route.path}: responsive image preload is limited to the desktop home LCP`);
}

let executablePath;
for (const path of [process.env.PLAYWRIGHT_EXECUTABLE_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean)) {
  try { await access(path); executablePath = path; break; } catch { /* next installed browser */ }
}
if (!executablePath) throw new Error('Set PLAYWRIGHT_EXECUTABLE_PATH to an installed Chromium browser.');
const server = await preview({ preview: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
const url = (path) => `${origin}/minoconsult${path === '/' ? '/' : `${path.replace(/\/$/, '')}/`}`;
const browser = await chromium.launch({ executablePath, headless: true });
try {
  for (const language of ['de', 'hr']) {
    const t = homeContentByLanguage[language];
    for (const width of [390, 1024, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.addInitScript(() => {
        new PerformanceObserver((list) => {
          const entry = list.getEntries().at(-1);
          window.__lcp = { tag: entry.element?.tagName, className: entry.element?.className, size: entry.size, time: entry.startTime };
        }).observe({ type: 'largest-contentful-paint', buffered: true });
      });
      await page.goto(url(language === 'de' ? '/' : '/hr/'), { waitUntil: 'networkidle' });
      check(await page.locator('.hero-lead').innerText() === (language === 'de' ? deHome.hero.body : hrHome.hero.body), `${language}/${width}: rendered hero subline matches localized content source`);
      await page.evaluate(() => document.fonts.ready);
      metrics.push({ language, width, ...await page.evaluate(() => window.__lcp) });
      const headingLines = await page.locator('.home-hero h1').evaluate((heading) => Math.round(heading.getBoundingClientRect().height / parseFloat(getComputedStyle(heading).lineHeight)));
      metrics.at(-1).headingLines = headingLines;
      if (width === 1440 && language === 'de') check(headingLines === 2, 'German H1 occupies two lines at 1440px');
      const image = page.locator('.hero-visual img');
      check(await image.evaluate((img) => img.complete && img.naturalWidth > 0 && Number(img.getAttribute('width')) > 0 && Number(img.getAttribute('height')) > 0 && Boolean(img.alt) && img.loading !== 'lazy' && img.fetchPriority === 'high'), `${language}/${width}: eager hero image has dimensions, alt and high priority`);
      check(await page.locator('.hero-visual source[type="image/webp"]').count() === 1 && (await image.getAttribute('srcset')).split(',').length === HERO_IMAGE.widths.length, `${language}/${width}: picture supplies responsive WebP and JPEG`);
      check(await page.locator('.hero-schedule').textContent().then((text) => text.includes(formatMeetingHours(language))), `${language}/${width}: hero meeting note comes from config`);
      check(await page.locator('#reviews').count() === 0 && !/\d[,.]\d (?:auf Google|na Googleu)/.test(await page.locator('body').innerText()), `${language}/${width}: no review heading or rating while disabled`);
      if (width === 390) check(await page.locator('.home-hero h1, .hero-lead, .hero-actions a').evaluateAll((nodes) => nodes.every((node) => node.getBoundingClientRect().top >= 0 && node.getBoundingClientRect().bottom <= innerHeight)), `${language}: H1, subline and both CTAs fit the first 390×844 viewport`);
      const expected = filterPublishedServices().filter((service) => service[language].homeCardTextKey);
      const cards = page.locator('.service-row');
      check(await cards.count() === expected.length, `${language}/${width}: card count matches registry`);
      check(await cards.evaluateAll((nodes) => nodes.every((node) => node.querySelectorAll('a').length === 1)), `${language}/${width}: each box has exactly one stretched link`);
      for (let index = 0; index < expected.length; index++) {
        const clickPage = await context.newPage();
        await clickPage.goto(url(language === 'de' ? '/' : '/hr/'), { waitUntil: 'domcontentloaded' });
        if (process.env.DISABLE_STRETCHED_LINK === '1') await clickPage.addStyleTag({ content: '.service-row a::after{display:none!important}' });
        const card = clickPage.locator('.service-row').nth(index);
        await card.scrollIntoViewIfNeeded();
        const bounds = await card.boundingBox();
        await clickPage.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
        await clickPage.waitForURL(`**/minoconsult${expected[index][language].route}/`, { timeout: process.env.DISABLE_STRETCHED_LINK === '1' ? 100 : 2000 }).catch(() => {});
        check(new URL(clickPage.url()).pathname === `/minoconsult${expected[index][language].route}/`, `${language}/${width}: clicking the centre of box ${index + 1} opens its service`);
        await clickPage.close();
      }
      check(await cards.evaluateAll((nodes) => nodes.every((node) => {
        const icon = node.querySelector(':scope > svg');
        return icon?.getAttribute('width') === '24' && icon.getAttribute('stroke-width') === '1.5' && icon.getAttribute('stroke') === 'currentColor' && icon.getAttribute('aria-hidden') === 'true';
      })), `${language}/${width}: service icons share size, stroke and decorative semantics`);
      check(JSON.stringify((await cards.locator('a').allTextContents()).map((value) => value.replace(/\u00ad/g, ''))) === JSON.stringify(expected.map((service) => service[language].shortName)), `${language}/${width}: card names and order match registry`);
      check(JSON.stringify(await cards.locator('a').evaluateAll((links) => links.map((link) => new URL(link.href).pathname))) === JSON.stringify(expected.map((service) => `/minoconsult${service[language].route}/`)), `${language}/${width}: every card links to its published route`);
      if (width >= 1024) {
        const rowCounts = await cards.evaluateAll((nodes) => {
          const rows = [...new Set(nodes.map((node) => Math.round(node.getBoundingClientRect().top)))].sort((a, b) => a - b);
          return rows.map((top) => nodes.filter((node) => Math.round(node.getBoundingClientRect().top) === top).length);
        });
        const expectedRowCounts = Array.from({ length: Math.ceil(expected.length / 3) }, (_, row) => Math.min(3, expected.length - row * 3));
        check(JSON.stringify(rowCounts) === JSON.stringify(expectedRowCounts), `${language}/${width}: desktop service cards follow the three-column registry layout`);
        if (expected.length % 3 === 2) check(await cards.nth(expected.length - 2).evaluate((card) => getComputedStyle(card).gridColumnStart === '2'), `${language}/${width}: a final pair of service cards is centered`);
      }
      if (capture) {
        await page.screenshot({ path: resolve(out, `hero-${language}-${width}.png`) });
        await page.screenshot({ path: resolve(out, `home-${language}-${width}.png`), fullPage: true });
        await page.locator('.site-footer').screenshot({ path: resolve(out, `footer-${language}-${width}.png`), style: '.site-header,.delayed-sticky-header,.skip-link,.mobile-action-bar{visibility:hidden!important}' });
      }
      await cards.locator('a').first().focus();
      await page.keyboard.press('Tab');
      await page.keyboard.press('Shift+Tab');
      check(await cards.locator('a').first().evaluate((link) => document.activeElement === link && link.matches(':focus-visible') && parseFloat(getComputedStyle(link.closest('.service-row')).outlineWidth) >= 2), `${language}/${width}: keyboard focus outlines the service box`);
      const footerLinks = await page.locator('.site-footer a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      for (const href of footerLinks.filter((href) => href.startsWith('/'))) check(href.endsWith('/') && (await page.request.get(`${origin}${href}`)).ok(), `${language}/${width}: footer ${href} resolves with a final slash`);
      check(await page.locator('.site-footer a, .footer-privacy-settings').evaluateAll((nodes) => nodes.every((node) => node.getBoundingClientRect().height >= 44 && node.getBoundingClientRect().width >= 44)), `${language}/${width}: footer tap targets are at least 44×44`);
      await context.close();
    }
  }

  for (const width of [320, 390, 1280]) {
    for (const language of ['de', 'hr']) {
      for (const path of [language === 'de' ? '/' : '/hr/', servicePagesByLanguage[language][0].path, language === 'de' ? '/impressum' : '/hr/impressum']) {
        const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
        await page.goto(url(path), { waitUntil: 'networkidle' });
        check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path}/${width}: no horizontal overflow`);
        check(!await page.locator('.mobile-action-bar').isVisible(), `${path}/${width}: action bar starts hidden`);
        await page.evaluate(() => {
          const hero = document.querySelector('.legal-page > div:first-child') ?? document.querySelector('#top');
          window.scrollBy(0, hero.getBoundingClientRect().bottom + 20);
        });
        const bar = page.locator('.mobile-action-bar');
        if (width === 1280) {
          check(!await bar.isVisible(), `${path}: bar remains hidden on desktop`);
        } else {
          await bar.waitFor({ state: 'visible' });
          check(await bar.locator('a').evaluateAll((links) => links.every((link) => link.getBoundingClientRect().height >= 44 && link.getBoundingClientRect().width >= 44)), `${path}/${width}: visible bar controls meet 44×44 target size`);
          check(await bar.locator('a[href^="tel:"]').getAttribute('href') === OFFICE_PHONE_HREF, `${path}/${width}: bar calls the configured phone`);
          const opener = bar.locator('[data-booking-trigger]');
          check(await opener.getAttribute('href') === '#contact' && await page.locator('#contact').count() === 1, `${path}/${width}: booking retains its contact fallback`);
          await opener.click();
          await page.getByRole('dialog').waitFor();
          check(!await bar.isVisible(), `${path}/${width}: bar hides while booking is open`);
          await page.keyboard.press('Escape');
          await page.waitForFunction(() => document.activeElement?.dataset.bookingTrigger === 'mobile-action');
          check(await opener.evaluate((element) => element === document.activeElement), `${path}/${width}: close restores focus to action trigger`);
          const privacyButton = page.locator('.footer-privacy-settings');
          await privacyButton.focus();
          await page.waitForFunction(() => document.querySelector('.footer-privacy-settings').getBoundingClientRect().bottom < document.querySelector('.mobile-action-bar').getBoundingClientRect().top);
          check(await privacyButton.evaluate((element) => element.getBoundingClientRect().bottom < document.querySelector('.mobile-action-bar').getBoundingClientRect().top), `${path}/${width}: focused footer action is not covered`);
        }
        await page.close();
      }
    }
  }
  for (const language of ['de', 'hr']) {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    for (const path of [language === 'de' ? '/' : '/hr/', servicePagesByLanguage[language][0].path, language === 'de' ? '/impressum' : '/hr/impressum']) {
      await page.goto(url(path));
      check(await page.locator('.mobile-action-bar').count() === 0, `${path}: no action bar is rendered without JavaScript`);
    }
    await page.close();
    const fixturePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await fixturePage.goto(url(language === 'de' ? '/' : '/hr/'));
    await fixturePage.evaluate((html) => document.querySelector('main').insertAdjacentHTML('beforeend', html), rendered[language]);
    check(await fixturePage.locator('#reviews').isVisible() && await fixturePage.locator('#reviews blockquote').count() === 3, `${language}: enabled fixture is visible in a browser`);
    check(await fixturePage.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${language}: review fixture fits at 390px`);
    if (capture) await fixturePage.locator('#reviews').screenshot({ path: resolve(out, `reviews-fixture-${language}-390.png`) });
    await fixturePage.close();
  }
  if (capture) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(url(servicePagesByLanguage.de[0].path), { waitUntil: 'networkidle' });
    await page.screenshot({ path: resolve(out, 'service-de-1440.png'), fullPage: true });
    await page.close();
  }
} finally { await browser.close(); await server.close(); }
if (capture) await writeFile(resolve(out, 'lcp.json'), JSON.stringify(metrics, null, 2));
console.log(`LCP observations: ${JSON.stringify(metrics)}`);
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
else console.log(`Passed ${checks} home layout, image, reviews, footer and mobile action checks.`);
