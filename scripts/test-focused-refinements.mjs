import { access } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { MAP_EXTERNAL_URL, MEETING_HOURS, OFFICE_ADDRESS, OFFICE_PHONE_HREF, WHATSAPP_URL, formatMeetingHours } from '../src/config/site.js';
import { filterPublishedServices, services } from '../src/config/services.js';
import { homeContentByLanguage, servicePagesByLanguage } from '../src/config/routes.js';

const deploymentBase = '/minoconsult';
const failures = [];
const checks = [];
const requiredViewports = [
  [320, 568], [360, 800], [375, 812], [390, 844], [430, 932],
  [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080],
];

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

const server = await preview({
  root: process.cwd(),
  preview: { host: '127.0.0.1', port: 0, strictPort: false },
  logLevel: 'error',
});
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({ executablePath: await findBrowser(), headless: true });
const pageUrl = (path) => `${origin}${deploymentBase}${path}`;

async function openPage(page, path) {
  const response = await page.goto(pageUrl(path), { waitUntil: 'domcontentloaded' });
  await page.locator('main h1').first().waitFor();
  check(Boolean(response?.ok()), `${path} responds successfully`);
}

async function hasHorizontalOverflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
}

try {
  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const mobilePage = await mobileContext.newPage();

  for (const language of [
    {
      path: '/',
      language: 'de',
      heroTitle: 'Bilanzbuchhaltung in Wien',
      heroBody: homeContentByLanguage.de.hero.body,
      role: 'Geschäftsführer',
      aboutSummary: 'Er ist Geschäftsführer der MINO Consulting KG.',
      legalPath: '/minoconsult/impressum/',
      hours: formatMeetingHours('de'),
      languages: 'Deutsch und Kroatisch (BKS)',
    },
    {
      path: '/hr/',
      language: 'hr',
      heroTitle: 'Računovodstvo u Beču',
      heroBody: homeContentByLanguage.hr.hero.body,
      role: 'direktor (Geschäftsführer)',
      aboutSummary: 'Direktor je društva MINO Consulting KG.',
      legalPath: '/minoconsult/hr/impressum/',
      hours: formatMeetingHours('hr'),
      languages: 'njemački i hrvatski (BKS)',
    },
  ]) {
    await openPage(mobilePage, language.path);
    const hero = mobilePage.locator('#top');
    check(await hero.locator('.hero-eyebrow, .section-eyebrow').count() === 0, `${language.path} hero has no eyebrow label`);
    check(await hero.locator('.hero-note').textContent() === homeContentByLanguage[language.language].hero.note
      && !/erst nach einer best[aä]tigung|tek nakon potvrde/i.test(await hero.locator('.hero-note').textContent()), `${language.path} hero shows the first-meeting note without the booking confirmation caveat`);
    check(await hero.getByRole('heading', { name: language.heroTitle }).count() === 1, `${language.path} hero uses the localized factual H1`);
    check(await hero.getByText(language.heroBody, { exact: true }).count() === 1, `${language.path} hero uses the approved supporting copy`);
    check(await hero.getByRole('link', { name: language.path === '/' ? 'Erstgespräch anfragen' : 'Zatražite prvi razgovor' }).count() === 1, `${language.path} hero retains its primary inquiry CTA`);
    check((await hero.locator('.hero-actions a[href^="tel:"]').getAttribute('href')) === OFFICE_PHONE_HREF, `${language.path} hero call CTA retains the office phone link`);
    check(await hero.locator('picture img').count() === 1 && await hero.locator('picture img').evaluate((image) => image.complete && image.naturalWidth > 0), `${language.path} hero renders a loaded image rather than an empty frame`);
    check(await hero.locator('img[src*="mino-office-consultation-placeholder"]').count() === 0, `${language.path} hero renders no consultation placeholder`);
    check(await hero.locator('.hero-contact-card').count() === 0, `${language.path} home hero removes its contact card`);
    check(await hero.locator('.hero-copy').evaluate((copy) => Boolean(copy.compareDocumentPosition(document.querySelector('.hero-visual')) & Node.DOCUMENT_POSITION_FOLLOWING)), `${language.path} mobile order keeps copy and CTAs before the image`);
    const stacked = await mobilePage.evaluate(() => document.querySelector('.hero-visual').getBoundingClientRect().top >= document.querySelector('.hero-copy').getBoundingClientRect().bottom - 1);
    check(stacked, `${language.path} hero image stacks below the text at 390px`);

    const servicesSection = mobilePage.locator('#services');
    const expectedServiceCardCount = filterPublishedServices(services).filter((service) => service[language.language].homeCardTextKey).length;
    check(await servicesSection.locator('.service-row').count() === expectedServiceCardCount, `${language.path} renders registry-published primary service rows`);
    check(await servicesSection.locator('.service-number-rail, .service-editorial-mobile-number').count() === 0, `${language.path} renders no giant service numbers`);
    check(await servicesSection.locator('.service-secondary-nav').count() === 0, `${language.path} has no extra secondary services row`);
    check(await servicesSection.locator('.service-row h3').evaluateAll((labels) => labels.every((label) => {
      const style = getComputedStyle(label);
      return style.textTransform === 'none' && (style.letterSpacing === 'normal' || Number.parseFloat(style.letterSpacing) === 0);
    })), `${language.path} service labels are sentence case without letter-spacing`);

    check(await mobilePage.locator('.credential-band, .credential-marquee').count() === 0, `${language.path} renders no credential marquee`);
    check(await mobilePage.locator('.specialization-grid, .specialization-card').count() === 0, `${language.path} renders no client-fit card grid`);

    const about = mobilePage.locator('#about');
    check(await about.locator('.about-eyebrow').count() === 0, `${language.path} About has no eyebrow label`);
    check(await about.locator('h2').filter({ hasText: /^Tomislav Siketic$/ }).count() === 1, `${language.path} About heading uses the client's name`);
    check(await about.locator('.principal-role').filter({ hasText: new RegExp(`^${language.role.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).count() === 1, `${language.path} About role is correctly localized`);
    check(await about.getByText(language.aboutSummary, { exact: true }).count() === 1, `${language.path} About uses the concise verified service summary`);
    check(await about.locator('.about-facts').count() === 0, `${language.path} About contains no duplicated address or language facts`);
    check((await about.locator('.about-legal-link').getAttribute('href')) === language.legalPath, `${language.path} About retains the localized Impressum link`);
    check(await about.locator('.image-slot, .image-slot-placeholder').count() === 0, `${language.path} missing portrait renders no image frame`);
    check(await about.locator('img[src*="/images/team/"]').count() === 0, `${language.path} About makes no team-image request while portrait configuration is empty`);
    check(await about.locator('.founder-placeholder, .tag-pill').count() === 0, `${language.path} About removes placeholder and badge decoration wrappers`);
    await openPage(mobilePage, servicePagesByLanguage[language.language][0].path);
    const card = mobilePage.locator('#top .hero-contact-card');
    check(await card.count() === 1, `${language.path} service hero keeps its contact card`);
    check(await card.evaluate((element) => element.tagName === 'ASIDE'
      && Boolean(element.getAttribute('aria-label'))
      && element.querySelector('dl')?.querySelectorAll('dt').length > 0
      && element.querySelectorAll('dl > div').length === element.querySelectorAll('dt').length
      && element.querySelectorAll('dl dd').length === element.querySelectorAll('dt').length), `${language.path} contact card keeps its labelled description-list semantics`);
    check((await card.locator('a[href^="tel:"]').getAttribute('href')) === OFFICE_PHONE_HREF, `${language.path} contact card links the office phone`);
    check((await card.locator('a[href^="mailto:"]').getAttribute('href')) === 'mailto:office@mino.co.at', `${language.path} contact card links the email`);
    check(await card.getByText(OFFICE_ADDRESS, { exact: true }).count() === 1, `${language.path} contact card shows the address`);
    check(await card.getByText(language.hours, { exact: true }).count() === 1, `${language.path} contact card shows the localized meeting hours`);
    check(await card.getByText(language.languages, { exact: true }).count() === 1, `${language.path} contact card shows the localized languages`);

  }
  await mobileContext.close();

  const desktopContext = await browser.newContext({ viewport: { width: 1024, height: 768 }, reducedMotion: 'reduce' });
  const desktopPage = await desktopContext.newPage();
  await openPage(desktopPage, '/');
  const heroSplit = await desktopPage.evaluate(() => {
    const copy = document.querySelector('.hero-copy').getBoundingClientRect();
    const card = document.querySelector('.hero-visual').getBoundingClientRect();
    return card.left >= copy.right - 1 && card.top < copy.bottom;
  });
  check(heroSplit, 'Desktop hero places text left and the image right');
  const accentStyles = await desktopPage.evaluate(() => ({
    accentToken: getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim().toLowerCase(),
    hoverAccentToken: getComputedStyle(document.documentElement).getPropertyValue('--color-hover-accent').trim().toLowerCase(),
    onAccentToken: getComputedStyle(document.documentElement).getPropertyValue('--color-on-accent').trim().toLowerCase(),
    primary: getComputedStyle(document.querySelector('.button-primary')).backgroundColor,
    primaryText: getComputedStyle(document.querySelector('.button-primary')).color,
    language: getComputedStyle(document.querySelector('.language-switcher .is-active')).backgroundColor,
    languageText: getComputedStyle(document.querySelector('.language-switcher .is-active')).color,
    navRule: getComputedStyle(document.querySelector('.nav-link'), '::after').backgroundColor,
    contactCta: getComputedStyle(document.querySelector('#contact .button-primary')).backgroundColor,
    contactCtaText: getComputedStyle(document.querySelector('#contact .button-primary')).color,
  }));
  check(accentStyles.accentToken === '#0a1c1a', 'The persistent accent token is forest #0A1C1A');
  check(accentStyles.hoverAccentToken === '#b86a64', 'The hover accent token remains #B86A64');
  check(accentStyles.onAccentToken === '#f4f0e7', 'The centralized on-accent token is the bright cream-white #F4F0E7');
  check([accentStyles.primary, accentStyles.language, accentStyles.contactCta].every((value) => value === 'rgb(10, 28, 26)'), 'Primary buttons, active language and contact CTA use forest');
  check(accentStyles.navRule === 'rgb(184, 106, 100)', 'Navigation hover rule retains the rose hover accent');
  check([accentStyles.primaryText, accentStyles.languageText, accentStyles.contactCtaText].every((value) => value === 'rgb(244, 240, 231)'), 'Text on forest backgrounds uses the bright cream-white color');
  const secondaryButton = desktopPage.locator('.button-secondary').first();
  check(await secondaryButton.evaluate((button) => {
    const style = getComputedStyle(button);
    return style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.color === 'rgb(10, 28, 26)' && style.borderTopColor === 'rgb(10, 28, 26)';
  }), 'Secondary button is a forest outline');
  await secondaryButton.hover();
  check(await secondaryButton.evaluate((button) => {
    const style = getComputedStyle(button);
    return style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.color === 'rgb(10, 28, 26)' && style.borderTopColor === 'rgb(184, 106, 100)';
  }), 'Secondary button hover limits rose to the border');
  const primaryButton = desktopPage.locator('.hero-actions .button-primary');
  await primaryButton.hover();
  check(await primaryButton.evaluate((button) => getComputedStyle(button).backgroundColor === 'rgb(10, 28, 26)'), 'Primary button keeps its forest background on hover');
  const headerLogo = desktopPage.locator('.brand-logo svg').first();
  check(await headerLogo.getAttribute('fill') === 'currentColor'
    && (await headerLogo.locator('use').getAttribute('href'))?.endsWith('/images/mino-logo-optimized.svg#mino-logo'), 'Header uses the optimized currentColor logo');
  await desktopPage.waitForFunction(() => {
    const logoUse = document.querySelector('.brand-logo svg use');
    return Boolean(logoUse && logoUse.getBBox().width > 0);
  });
  const refinementStyles = await desktopPage.evaluate(() => ({
    heroSurface: getComputedStyle(document.querySelector('.hero-section')).backgroundColor,
    bodySurface: getComputedStyle(document.body).backgroundColor,
    servicesSurface: getComputedStyle(document.querySelector('#services')).backgroundColor,
    sectionSurfaces: [...document.querySelectorAll('main > section')].map((section) => getComputedStyle(section).backgroundColor),
    controlShadow: getComputedStyle(document.querySelector('.button-primary')).boxShadow,
    controlShadowToken: getComputedStyle(document.documentElement).getPropertyValue('--shadow-control').trim(),
    panelShadowToken: getComputedStyle(document.documentElement).getPropertyValue('--shadow-panel').trim(),
    sectionRule: getComputedStyle(document.querySelector('.section-spacious'), '::before').content,
    sectionBracket: getComputedStyle(document.querySelector('.section-spacious > .section-shell'), '::after').content,
  }));
  check(refinementStyles.bodySurface === 'rgb(255, 255, 255)', 'The page background is white');
  check(refinementStyles.heroSurface === 'rgb(216, 230, 219)', 'Hero uses the owner-approved mint surface token');
  check(refinementStyles.servicesSurface === 'rgb(255, 255, 255)', 'Services use the white section background');
  const distinctSurfaces = new Set(refinementStyles.sectionSurfaces.map((value) => (value === 'rgba(0, 0, 0, 0)' ? 'rgb(255, 255, 255)' : value)));
  check(distinctSurfaces.size === 2 && distinctSurfaces.has('rgb(255, 255, 255)') && distinctSurfaces.has('rgb(216, 230, 219)'), 'Homepage uses exactly white and owner-approved mint section backgrounds');
  check(Boolean(refinementStyles.controlShadowToken && refinementStyles.panelShadowToken) && !refinementStyles.controlShadow.includes('4px 4px'), 'Controls and panels use consolidated subtle shadow tokens');
  check([refinementStyles.sectionRule, refinementStyles.sectionBracket].every((content) => content === 'none'), 'Section boundaries draw no decorative hairlines or brackets');
  check(await desktopPage.locator('.architect-grid, .tag-pill, .footer-accent-line, .map-placeholder-mark').count() === 0, 'Template grid, filled pills, accent stroke and pseudo-map drawing are absent');
  check(await desktopPage.locator('.section-eyebrow').count() === 0, 'Homepage renders no eyebrow labels');
  check(await desktopPage.locator('h1 em, h2 em, h3 em').count() === 0, 'Headings contain no italic emphasis');
  check(await desktopPage.locator('h1, h2').evaluateAll((headings) => headings.every((heading) => getComputedStyle(heading).fontFamily.includes('Source Serif 4'))), 'H1 and H2 use Source Serif 4');
  check(await desktopPage.locator('h3').evaluateAll((headings) => headings.every((heading) => getComputedStyle(heading).fontFamily.includes('Figtree'))), 'H3 headings use Figtree');
  check(await desktopPage.locator('.reveal').count() === 0, 'No scroll-reveal classes remain');
  await desktopPage.locator('[data-booking-trigger="home-hero"]').click();
  const bookingDialog = desktopPage.getByRole('dialog');
  await bookingDialog.waitFor();
  check(await bookingDialog.locator('.section-eyebrow, .tag-pill, .booking-response-pill').count() === 0 && await bookingDialog.locator('#booking-title').count() === 1, 'Booking modal opens with the direct title and no eyebrow or pill badge');
  await desktopPage.keyboard.press('Escape');
  await bookingDialog.waitFor({ state: 'detached' });

  check(await desktopPage.locator('.negative-footer__wordmark, .negative-footer__wordmark-stage').count() === 0, 'Footer renders no oversized wordmark');
  check(await desktopPage.locator('.site-footer .footer-logo').getAttribute('fill') === 'currentColor', 'Footer uses the optimized currentColor logo');
  check(await desktopPage.locator('.site-footer .footer-logo').evaluate((logo) => logo.getBoundingClientRect().width <= 160 && logo.getAttribute('aria-label') === 'MINO Consulting KG'), 'Footer logo stays compact and accessible');
  check(await desktopPage.locator('.site-footer nav').nth(0).locator('a').count() === filterPublishedServices(services).length, 'Footer services are populated from all published service routes');
  check(MEETING_HOURS.length > 0 && await desktopPage.locator('.site-footer').getByText(formatMeetingHours('de'), { exact: true }).count() === 1, 'Footer shows meeting hours formatted from MEETING_HOURS');
  check(await desktopPage.locator('.site-footer .footer-privacy-settings').count() === 1, 'Footer keeps the privacy-settings button');
  check(await desktopPage.locator('.site-footer .footer-contact-list a[href^="tel:"]').count() === 2 && await desktopPage.locator('.site-footer .footer-contact-list a[href^="mailto:"]').count() === 1, 'Footer lists both phones and the email');
  const whatsappLayout = await desktopPage.locator('#contact .whatsapp-link').evaluate((link) => {
    const icon = link.querySelector('svg');
    const bounds = icon?.getBoundingClientRect();
    return {
      display: getComputedStyle(link).display,
      href: link.href,
      label: link.textContent.trim(),
      decorativeIcon: icon?.getAttribute('aria-hidden') === 'true' && bounds?.width === 18 && bounds?.height === 18,
    };
  });
  check(whatsappLayout.display === 'inline-flex'
    && whatsappLayout.href === WHATSAPP_URL
    && whatsappLayout.label === homeContentByLanguage.de.contact.whatsappLabel
    && whatsappLayout.decorativeIcon, 'Contact CTA WhatsApp link keeps its inline decorative icon and configured label');

  const footerStructure = await desktopPage.locator('.site-footer').evaluate((footer) => {
    const main = footer.querySelector('.footer-main');
    const bottom = footer.querySelector('.footer-bottom-bar');
    const border = getComputedStyle(bottom).borderTopWidth;
    const rect = bottom.getBoundingClientRect();
    return {
      mainExists: Boolean(main),
      bottomExists: Boolean(bottom),
      bottomIsFinalChild: footer.lastElementChild === bottom,
      hasDivider: Number.parseFloat(border) > 0,
      isFullWidth: Math.abs(rect.width - document.documentElement.clientWidth) <= 1,
      position: getComputedStyle(footer).position,
      background: getComputedStyle(footer).backgroundColor,
      registerOnlyInBottom: footer.querySelector('.footer-main').textContent.includes('FN 157894y') === false && bottom.textContent.includes('FN 157894y'),
    };
  });
  check(footerStructure.mainExists && footerStructure.bottomExists, 'Footer has separate main and bottom tiers');
  check(footerStructure.bottomIsFinalChild, 'Footer bottom tier is the final footer child');
  check(footerStructure.hasDivider && footerStructure.isFullWidth, 'Footer bottom tier has a full-width structural divider');
  check(!['fixed', 'absolute'].includes(footerStructure.position), 'Footer remains in normal document flow');
  check(footerStructure.background === 'rgb(10, 28, 26)', 'Footer is dark forest');
  check(footerStructure.registerOnlyInBottom, 'Register data appears in the footer bottom bar only');
  check(await desktopPage.locator('main').getByText('FN 157894y').count() === 0, 'Homepage main content carries no register data');

  const contactCta = desktopPage.locator('#contact');
  check(await contactCta.evaluate((element) => element.tagName === 'SECTION' && element.parentElement.tagName === 'MAIN'), 'Contact CTA is its own section inside main, above the footer');
  check(await contactCta.locator('a[data-booking-trigger="contact-cta"][href="#contact"]').count() === 1, 'Contact CTA booking link falls back to its contact anchor');
  check(await contactCta.locator('.contact-map-meta a').count() === 1
    && await contactCta.locator('.contact-map-meta a').isVisible()
    && await contactCta.locator('.contact-map-meta a').getAttribute('href') === MAP_EXTERNAL_URL, 'Google Maps link has its configured URL and is visible before consent');
  check(await contactCta.locator('iframe').count() === 0, 'Map iframe stays unloaded before consent');
  check(await contactCta.locator('.map-consent-placeholder button.button-primary').getByText('Google Maps laden', { exact: true }).count() === 1, 'Map consent action uses the forest primary button');
  check(await contactCta.locator('.map-panel').evaluate((panel) => {
    const outerBorder = Number.parseFloat(getComputedStyle(panel).borderWidth);
    const placeholder = panel.querySelector('.map-consent-placeholder');
    return outerBorder > 0 && Number.parseFloat(getComputedStyle(placeholder).borderWidth) === 0;
  }), 'Map consent content is flat inside one bordered panel');
  check(await desktopPage.locator('.map-consent-placeholder').evaluate((element) => element.getBoundingClientRect().height < 280), 'Unloaded consent-gated map remains compact');

  const shellRules = await desktopPage.locator('.site-shell').evaluate((shell) => {
    const main = shell.querySelector(':scope > main');
    const footer = shell.querySelector(':scope > footer');
    return {
      display: getComputedStyle(shell).display,
      minHeight: Number.parseFloat(getComputedStyle(shell).minHeight),
      flexGrow: Number.parseFloat(getComputedStyle(main).flexGrow),
      footerLast: shell.lastElementChild === footer,
    };
  });
  check(shellRules.display === 'flex' && shellRules.minHeight >= 768 && shellRules.flexGrow === 1 && shellRules.footerLast, 'Page shell keeps the final footer at the viewport bottom on short pages');
  await desktopContext.close();

  const servicePageContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const servicePage = await servicePageContext.newPage();
  await openPage(servicePage, servicePagesByLanguage.de[0].path);
  check(await servicePage.locator('.section-eyebrow, .reveal, .seo-cta-panel').count() === 0, 'Service page has no eyebrow, reveal or separate CTA panel');
  check(await servicePage.locator('.seo-hero-layout, .seo-hero-note').count() === 0, 'Service page uses the shared home hero layout without a focus card');
  check(await servicePage.locator('#top .hero-copy').count() === 1 && await servicePage.locator('#top .hero-contact-card').count() === 1, 'Service hero reuses the home copy and contact-card layout');
  check(await servicePage.locator('#top .hero-contact-card').evaluate((element) => element.tagName === 'ASIDE'
    && Boolean(element.getAttribute('aria-label'))
    && Boolean(element.querySelector('dl dt') && element.querySelector('dl dd'))), 'Service hero contact card retains labelled description-list semantics');
  check(await servicePage.locator('#contact a[data-booking-trigger="service-cta"][href="#contact"]').count() === 1, 'Service page booking link lives in the shared contact section');
  check(await servicePage.locator('.seo-process-intro > small, .faq-intro > small').count() === 0, 'Service process and FAQ headings have no eyebrow labels');
  check(await servicePage.locator('.seo-related-heading').evaluate((heading) => heading.tagName === 'H3'
    && getComputedStyle(heading).fontFamily.includes('Figtree')), 'Related services heading is an H3 in the body font');
  check(await servicePage.locator('.seo-info-heading').evaluateAll((headings) => headings.length > 0 && headings.every((heading) => {
    const style = getComputedStyle(heading);
    return heading.tagName === 'H2' && style.fontFamily.includes('Figtree')
      && Number.parseFloat(style.fontSize) === 14 && Number.parseFloat(style.fontWeight) >= 600;
  })), 'Service information labels are body-font H2s at 14px and weight 600');
  check(await servicePage.locator('.seo-related-grid').evaluate((grid) => {
    const firstLink = grid.querySelector('.seo-related-link');
    return getComputedStyle(grid).gridTemplateColumns.split(' ').length === 2
      && firstLink && Number.parseFloat(getComputedStyle(firstLink).borderBottomWidth) > 0
      && getComputedStyle(firstLink).borderTopWidth === '0px'
      && getComputedStyle(firstLink).borderLeftWidth === '0px'
      && getComputedStyle(firstLink).borderRightWidth === '0px';
  }), 'Related service links use a two-column list with hairline row separators and no boxes');
  await servicePage.setViewportSize({ width: 390, height: 844 });
  check(await servicePage.locator('.seo-related-grid').evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length === 1), 'Related service links use one column on mobile');
  await servicePage.setViewportSize({ width: 1440, height: 900 });
  check(await servicePage.locator('.seo-process-list').evaluate((list) => list.tagName === 'OL'), 'Service process steps remain an ordered list');
  const processLayout = await servicePage.locator('.seo-process-item').evaluateAll((items) => {
    const lefts = new Set(items.map((item) => Math.round(item.getBoundingClientRect().left)));
    return { count: items.length, singleColumn: lefts.size === 1, unboxed: items.every((item) => getComputedStyle(item).borderTopWidth === '0px') };
  });
  check(processLayout.count === 3 && processLayout.singleColumn && processLayout.unboxed, 'Service process renders as a numbered list, not three equal cards');
  const serviceSurfaces = await servicePage.locator('main > section').evaluateAll((sections) => new Set(sections.map((section) => {
    const value = getComputedStyle(section).backgroundColor;
    return value === 'rgba(0, 0, 0, 0)' ? 'rgb(255, 255, 255)' : value;
  })).size);
  check(serviceSurfaces <= 2, 'Service page uses at most two section backgrounds');
  await servicePageContext.close();

  const legalContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const legalPage = await legalContext.newPage();
  await openPage(legalPage, '/impressum');
  check(await legalPage.locator('.section-eyebrow').count() === 0, 'Legal page has no eyebrow label');
  await legalContext.close();

  for (const language of [
    { path: '/', imprint: '/minoconsult/impressum/', privacy: '/minoconsult/datenschutzerklaerung/' },
    { path: '/hr/', imprint: '/minoconsult/hr/impressum/', privacy: '/minoconsult/hr/pravila-privatnosti/' },
  ]) {
    const context = await browser.newContext({ viewport: { width: 768, height: 1024 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await openPage(page, language.path);
    const hrefs = await page.locator('.site-footer a').evaluateAll((links) => links.map((link) => new URL(link.href).pathname));
    check(hrefs.includes(language.imprint) && hrefs.includes(language.privacy), `${language.path} footer retains the correct localized legal links`);
    const metadata = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      alternates: document.querySelectorAll('link[rel="alternate"][hreflang]').length,
    }));
    check(Boolean(metadata.title && metadata.description && metadata.canonical && metadata.alternates >= 3), `${language.path} SEO metadata and language alternates remain populated`);
    await context.close();
  }

  for (const [width, height] of requiredViewports) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    for (const path of ['/', '/hr/']) {
      await openPage(page, path);
      check(!(await hasHorizontalOverflow(page)), `${path} has no horizontal overflow at ${width}x${height}`);
      check(await page.locator('.credential-band').count() === 0, `${path} renders no credential band at ${width}px`);
      if (width >= 1024) {
        const firstViewportFits = await page.evaluate(() => {
          const headerHeight = document.querySelector('.site-header').getBoundingClientRect().height;
          const heroHeight = document.querySelector('#top').getBoundingClientRect().height;
          return headerHeight + heroHeight <= window.innerHeight + 1;
        });
        check(firstViewportFits, `${path} desktop hero fits within the first viewport at ${width}x${height}`);
      }
      const footerCompact = await page.locator('.site-footer').evaluate((footer) => footer.getBoundingClientRect().height);
      if (width >= 1024) check(footerCompact <= 520, `${path} footer stays compact at ${width}px (${Math.round(footerCompact)}px)`);
    }
    if (width === 320) {
      const bottomFits = await page.locator('.footer-bottom-bar').evaluate((element) => element.scrollWidth <= element.clientWidth + 1);
      check(bottomFits, 'Footer bottom content wraps without overflow at 320px');
    }
    await context.close();
  }

  const zoomContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const zoomPage = await zoomContext.newPage();
  await openPage(zoomPage, '/impressum');
  await zoomPage.evaluate(() => { document.documentElement.style.zoom = '2'; });
  const zoomResult = await zoomPage.locator('.footer-bottom-bar').evaluate((element) => ({
    fits: element.scrollWidth <= element.clientWidth + 1 && document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    readable: Number.parseFloat(getComputedStyle(element.querySelector('p')).fontSize) >= 14,
  }));
  check(zoomResult.fits && zoomResult.readable, 'Footer bottom remains readable and reflows without overflow at 200% zoom');
  await zoomContext.close();
} finally {
  await browser.close();
  await server.close();
}

if (failures.length) {
  console.error(`Focused refinement checks failed (${failures.length}/${checks.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Passed ${checks.length} hero, contact card, About, footer, service-page, language, metadata and responsive checks.`);
