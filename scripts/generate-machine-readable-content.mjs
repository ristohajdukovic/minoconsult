import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';

const distDir = resolve('dist');
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
for (const key of ['VITE_SITE_URL', 'VITE_HOSTING_PROVIDER']) {
  if (env[key]) process.env[key] = env[key];
}
const [{ allPages }, { resolveSiteUrl }, machineReadableContent] = await Promise.all([
  import('../src/config/routes.js'),
  import('../src/config/site.js'),
  import('../src/config/machineReadableContent.js'),
]);
const {
  discoveryLinksForPage,
  htmlFileForPage,
  renderLlmsFullTxt,
  renderLlmsTxt,
  renderPageOutputs,
} = machineReadableContent;
const siteBaseUrl = resolveSiteUrl(env, { production: true });
const baseUrl = `${siteBaseUrl.replace(/\/+$/, '')}/`;

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

function makeLink(rel, href, type = null) {
  const typeAttribute = type ? ` type="${escapeAttribute(type)}"` : '';
  return `<link rel="${rel}"${typeAttribute} href="${escapeAttribute(href)}" />`;
}

function upsertHeadLink(html, rel, href, type = null) {
  const typeSelector = type ? `(?=[^>]*\\btype=["']${type}["'])` : '';
  const existingLinkPattern = new RegExp(`<link\\b(?=[^>]*\\brel=["']${rel}["'])${typeSelector}[^>]*>`, 'i');
  const link = makeLink(rel, href, type);
  if (existingLinkPattern.test(html)) return html.replace(existingLinkPattern, link);
  if (!/<\/head>/i.test(html)) throw new Error('Generated HTML has no </head> insertion point.');
  return html.replace(/<\/head>/i, `  ${link}\n</head>`);
}

for (const [relativePath, markdown] of Object.entries(renderPageOutputs(siteBaseUrl))) {
  const outputFile = resolve(distDir, ...relativePath.split('/'));
  await mkdir(resolve(outputFile, '..'), { recursive: true });
  await writeFile(outputFile, markdown, 'utf8');
}

await writeFile(resolve(distDir, 'llms.txt'), renderLlmsTxt(siteBaseUrl), 'utf8');
await writeFile(resolve(distDir, 'llms-full.txt'), renderLlmsFullTxt(siteBaseUrl), 'utf8');

for (const page of allPages) {
  const htmlFile = htmlFileForPage(page, distDir);
  let html = await readFile(htmlFile, 'utf8');
  const discoveryLinks = discoveryLinksForPage(page);
  html = upsertHeadLink(html, 'describedby', discoveryLinks.describedby);
  html = upsertHeadLink(html, 'alternate', discoveryLinks.markdown, 'text/markdown');
  await writeFile(htmlFile, html, 'utf8');
}

console.log(`Generated llms.txt, llms-full.txt, and ${allPages.length} route Markdown files from published content using ${baseUrl}.`);
