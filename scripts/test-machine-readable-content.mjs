import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { resolve, relative, sep } from 'node:path';
import { loadEnv } from 'vite';

const distDir = resolve('dist');
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
for (const key of ['VITE_SITE_URL', 'VITE_HOSTING_PROVIDER']) {
  if (env[key]) process.env[key] = env[key];
}
const [routes, serviceConfig, siteConfig, { verifiedBusinessFacts }, professionConfig, machineReadableContent] = await Promise.all([
  import('../src/config/routes.js'),
  import('../src/config/services.js'),
  import('../src/config/site.js'),
  import('../src/config/verifiedBusinessFacts.js'),
  import('../src/config/profession.js'),
  import('../src/config/machineReadableContent.js'),
]);
const { allPages, routePairs } = routes;
const { services, publishedServices, filterPublishedServices } = serviceConfig;
const {
  absoluteRouteUrl,
  CONTACT_EMAIL,
  CONSULTATION_LANGUAGE_PHRASES,
  formatMeetingHours,
  MOBILE_PHONE,
  OFFICE_CITY,
  OFFICE_DISTRICT,
  OFFICE_PHONE,
  OFFICE_POSTAL_CODE,
  OFFICE_STREET,
  resolveSiteUrl,
  SITE_HOSTING_PROVIDER,
  SUPPORTED_LANGUAGES,
  WHATSAPP_URL,
} = siteConfig;
const { findForbiddenProfessionTerm, PROFESSION } = professionConfig;
const {
  discoveryLinksForPage,
  htmlFileForPage,
  markdownPathForRoute,
  markdownUrlForPage,
  renderLlmsFullTxt,
  renderLlmsTxt,
  renderPageMarkdown,
  renderPageOutputs,
} = machineReadableContent;
const siteBaseUrl = resolveSiteUrl(env, { production: true });
const baseUrl = `${siteBaseUrl.replace(/\/+$/, '')}/`;
const isPreview = process.env.MINO_PROJECT_PREVIEW_BUILD === '1' || process.argv.includes('--preview');
let checks = 0;

function check(condition, message) {
  checks += 1;
  assert.ok(condition, message);
}

async function readUtf8(file) {
  const bytes = await readFile(file);
  const value = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  checks += 1;
  return value;
}

async function listMarkdownFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true, recursive: true })) {
    if (entry.isFile() && entry.name.endsWith('.md')) {
      const path = relative(directory, resolve(entry.parentPath, entry.name)).split(sep).join('/');
      files.push(path);
    }
  }
  return files.sort();
}

const llms = await readUtf8(resolve(distDir, 'llms.txt'));
const full = await readUtf8(resolve(distDir, 'llms-full.txt'));
const bookingCaveats = ['de', 'hr'].map((language) => allPages.find((page) => page.kind === 'home' && page.language === language).booking.disclaimer);
check((llms.match(/^# /gm) ?? []).length === 1, 'llms.txt must have exactly one H1.');
check(llms.startsWith('# MINO Consulting KG\n'), 'llms.txt H1 must contain the company name.');
check(/^> .+$/m.test(llms), 'llms.txt must contain a blockquote summary.');
check(llms.includes(`Base URL: ${baseUrl}`), 'llms.txt Base URL must match the configured canonical base.');
check(full.includes(SITE_HOSTING_PROVIDER) && full.includes(absoluteRouteUrl(siteBaseUrl, '/')),
  'Generated Markdown uses the configured hosting provider and current site origin in the privacy text.');
check(llms.includes('## Deutsche Inhalte') && llms.includes('## Sadržaj na hrvatskom'), 'llms.txt must contain German and Croatian sections.');
const publicCopySelfReference = /\b(?:website|webseite)\s+(?:ist|bietet|zeigt|beschreibt)\b|\b(?:diese|auf dieser) seite\b|\bweb stranica\b|\bova stranica\b|\bna (?:ovoj|web) stranici\b/i;
check(!publicCopySelfReference.test(llms), 'llms.txt must not describe the website or page itself.');
check(full.startsWith('# MINO Consulting KG'), 'llms-full.txt must identify the company.');
check(full.includes('## Deutsch') && full.includes('## Hrvatski'), 'llms-full.txt must cover both languages.');
check(llms.includes(PROFESSION.imprint.de.authorization) && llms.includes(PROFESSION.imprint.hr.authorization), 'Company authorization must be stated separately in both languages.');
check(llms.includes(`${verifiedBusinessFacts.principalName}, ${verifiedBusinessFacts.professionalTitle}`), 'The person must be identified by the configured Geschäftsführer role.');
for (const value of [CONTACT_EMAIL, OFFICE_PHONE, MOBILE_PHONE, OFFICE_STREET, OFFICE_DISTRICT, OFFICE_POSTAL_CODE, OFFICE_CITY, WHATSAPP_URL]) {
  check(llms.includes(value), `llms.txt must include configured public contact data: ${value}`);
}
for (const language of SUPPORTED_LANGUAGES) {
  check(llms.includes(CONSULTATION_LANGUAGE_PHRASES[language]), `llms.txt must include configured consultation languages for ${language}.`);
  check(llms.includes(formatMeetingHours(language)), `llms.txt must include configured consultation hours for ${language}.`);
}
check(llms.includes('30 bis 60 Minuten') && llms.includes('30 do 60 minuta'), 'Consultation duration must match the configured range in both languages.');
check(llms.includes('telefonisch oder persönlich im Büro') && llms.includes('telefonom ili osobno u uredu'), 'Only configured phone and in-person consultation formats may appear.');
check(llms.includes('MINO Consulting KG übernimmt Klientinnen und Klienten') && llms.includes('MINO Consulting KG preuzima klijente'), 'The confirmed client-transition availability must appear in both languages.');
check(llms.includes('Arbeitnehmerveranlagung') && llms.includes('Privatnim osobama pomažemo'), 'The approved private-individual service must be represented in both languages.');
check(llms.includes('Das Formular reserviert keinen Termin') && llms.includes('Obrazac ne rezervira termin'), 'The email request flow must be distinguished from reserving an appointment.');
check(bookingCaveats.every((caveat) => !llms.includes(caveat) && !full.includes(caveat)), 'The booking confirmation caveat must remain confined to the booking dialog.');
check(!/online|video poziv|videoberatung/i.test(llms), 'Unconfirmed online consultation must not be listed.');
if (verifiedBusinessFacts.uidNumber === null) check(!llms.includes('ATU10543606') && !full.includes('ATU10543606'), 'The UID with the unresolved VIES conflict must not be emitted.');
for (const output of [llms, full]) {
  check(!/TODO_CLIENT|office@mino-consulting\.at|ATU10543606|docs\/client-facts|docs\/internal|VIES|questionnaire/i.test(output), 'Internal, withdrawn or unresolved data reached an index file.');
  check(!findForbiddenProfessionTerm(output), 'A withdrawn professional title reached an index file.');
}

const expectedPaths = allPages.map((page) => markdownPathForRoute(page.path)).sort();
check(expectedPaths.length === allPages.length, 'Each published HTML route must map to one Markdown route.');
const generatedPaths = await listMarkdownFiles(distDir);
check(JSON.stringify(generatedPaths) === JSON.stringify(expectedPaths), 'Markdown output must contain exactly the published route files.');

const expectedPageOutputs = renderPageOutputs(siteBaseUrl);
const repeatedPageOutputs = renderPageOutputs(siteBaseUrl);
check(JSON.stringify(expectedPageOutputs) === JSON.stringify(repeatedPageOutputs), 'Markdown route output must be deterministic.');
check(llms === renderLlmsTxt(siteBaseUrl), 'llms.txt must match deterministic output from the current content model.');
check(full === renderLlmsFullTxt(siteBaseUrl), 'llms-full.txt must match deterministic output from the current content model.');

for (const page of allPages) {
  const markdownPath = markdownPathForRoute(page.path);
  const markdown = await readUtf8(resolve(distDir, ...markdownPath.split('/')));
  if (page.kind === 'home') {
    const body = markdown.split('\n**Kontakt:**')[0];
    check(!publicCopySelfReference.test(body), `${page.path}: home Markdown copy must not describe the website or page itself.`);
  }
  const expectedMarkdown = renderPageMarkdown(page, siteBaseUrl);
  check(markdown === expectedMarkdown, `${page.path}: Markdown must match the current filtered content model.`);
  check((markdown.match(/^# /gm) ?? []).length === 1, `${page.path}: Markdown must have exactly one H1.`);
  check(markdown.startsWith(`---\nlang: ${page.language === 'de' ? 'de-AT' : 'hr'}\n---`), `${page.path}: Markdown language metadata must match its route language.`);
  check(markdown.includes(`# ${page.h1 ?? page.hero?.title ?? page.title}`), `${page.path}: Markdown must include the visible page heading.`);
  check(markdown.includes(page.intro ?? page.hero?.body ?? ''), `${page.path}: Markdown must include the visible introduction.`);
  check(markdown.includes(`[${absoluteRouteUrl(siteBaseUrl, page.path)}](${absoluteRouteUrl(siteBaseUrl, page.path)})`), `${page.path}: Markdown must link to its canonical HTML page.`);
  check(!/TODO_CLIENT|office@mino-consulting\.at|ATU10543606|docs\/client-facts|docs\/internal|VIES|questionnaire/i.test(markdown), `${page.path}: internal, withdrawn or unresolved data reached Markdown.`);
  check(!findForbiddenProfessionTerm(markdown), `${page.path}: a withdrawn professional title reached Markdown.`);

  if (page.kind === 'service') {
    for (const value of [page.whoForTitle, ...(page.whoFor ?? []), page.includedTitle, ...(page.included ?? []), ...(page.clientProvides ?? []), ...(page.limitations ?? []), page.processTitle, ...(page.process ?? []).flatMap((step) => [step.title, step.body]), ...(page.faq ?? []).flatMap((item) => [item.question, item.answer])]) {
      if (value) check(markdown.includes(value), `${page.path}: visible service text was omitted from Markdown: ${value}`);
    }
  } else if (page.kind === 'legal') {
    for (const section of page.sections) {
      check(markdown.includes(section.title), `${page.path}: legal section title was omitted.`);
      for (const value of [...(section.paragraphs ?? []), ...(section.items ?? [])]) {
        check(markdown.includes(value), `${page.path}: legal wording was changed or omitted: ${value}`);
      }
    }
  } else {
    for (const service of page.services) check(markdown.includes(service.body), `${page.path}: a home service description was omitted.`);
    for (const item of page.faq.items) check(markdown.includes(item.question) && markdown.includes(item.answer), `${page.path}: a visible FAQ was omitted.`);
  }

  const html = await readUtf8(htmlFileForPage(page, distDir));
  const discovery = discoveryLinksForPage(page);
  const describedby = `rel="describedby" href="${discovery.describedby}"`;
  const alternate = `rel="alternate" type="text/markdown" href="${discovery.markdown}"`;
  check(html.includes(describedby), `${page.path}: HTML must discover llms.txt with rel=describedby.`);
  check(html.includes(alternate), `${page.path}: HTML must discover its Markdown with rel=alternate.`);
  check(new URL(discovery.describedby, absoluteRouteUrl(siteBaseUrl, page.path)).href === `${baseUrl}llms.txt`, `${page.path}: relative llms.txt discovery must resolve under the configured base path.`);
  check(new URL(discovery.markdown, absoluteRouteUrl(siteBaseUrl, page.path)).href === markdownUrlForPage(page, siteBaseUrl), `${page.path}: relative Markdown discovery must resolve to the generated file.`);
  check(html.includes(`hreflang="de-AT" href="${absoluteRouteUrl(siteBaseUrl, page.alternatePaths.de)}"`), `${page.path}: the DE hreflang alternate must remain intact.`);
  check(html.includes(`hreflang="hr" href="${absoluteRouteUrl(siteBaseUrl, page.alternatePaths.hr)}"`), `${page.path}: the HR hreflang alternate must remain intact.`);
  if (isPreview) check(/<meta name="robots" content="noindex, nofollow"\s*\/?\s*>/i.test(html), `${page.path}: preview HTML must stay noindex.`);
  check(llms.includes(`[${page.h1 ?? page.hero?.title ?? page.title}](${markdownUrlForPage(page, siteBaseUrl)})`), `${page.path}: llms.txt must link to its published Markdown page.`);
}

for (const page of allPages.filter((entry) => entry.kind === 'service')) {
  const registryEntry = services.find((service) => service.id === page.serviceId);
  const indexLine = llms.split('\n').find((line) => line.includes(`](${markdownUrlForPage(page, siteBaseUrl)})`));
  check(Boolean(indexLine), `${page.path}: service must have a link description in llms.txt.`);
  if (registryEntry?.scopeConfirmed) {
    for (const scopeItem of [...(page.included ?? []), ...(page.limitations ?? [])]) {
      check(indexLine.includes(scopeItem), `${page.path}: confirmed service scope/limitations must be summarized in llms.txt: ${scopeItem}`);
    }
  } else {
    for (const scopeItem of page.included ?? []) {
      check(!indexLine.includes(scopeItem), `${page.path}: unconfirmed service scope must not be added to the llms.txt summary.`);
    }
  }
}

const serviceRoutesInModel = new Set(allPages.filter((page) => page.kind === 'service').map((page) => page.path));
const registeredRoutes = new Set(filterPublishedServices(publishedServices).flatMap((service) => [service.de.route, service.hr.route]));
check(serviceRoutesInModel.size === registeredRoutes.size, 'Published service route count must match the service registry.');
check([...registeredRoutes].every((route) => serviceRoutesInModel.has(route)), 'Machine-readable output must not invent or omit published service routes.');
const allRoutePaths = new Set(allPages.map((page) => page.path));
check(routePairs.every((pair) => allRoutePaths.has(pair.de.path) && allRoutePaths.has(pair.hr.path)), 'All DE/HR route pairs must be represented.');

if (isPreview) {
  const robots = await readUtf8(resolve(distDir, 'robots.txt'));
  check(robots.includes('Disallow: /'), 'Preview robots.txt must remain disallowed from indexing.');
}

console.log(`Validated ${checks} machine-readable content checks across ${allPages.length} published routes${isPreview ? ' (project preview, noindex)' : ''}.`);
