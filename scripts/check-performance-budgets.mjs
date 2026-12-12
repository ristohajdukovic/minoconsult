import { readdir, readFile, stat } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { loadEnv } from 'vite';
import budgets from './performance-budgets.config.mjs';
import { ADVISER_PORTRAIT_PATH, getDeploymentBasePath, resolveSiteUrl } from '../src/config/site.js';
import { HERO_IMAGE, heroImagePath } from '../src/config/heroImage.js';

const distDir = resolve('dist');
const failures = [];
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
const siteBasePath = getDeploymentBasePath(resolveSiteUrl(env, { production: true }), {
  projectPreview: process.env.MINO_PROJECT_PREVIEW_BUILD === '1',
});

function outputPathToDist(path) {
  const pathWithoutBase = siteBasePath && path.startsWith(`${siteBasePath}/`)
    ? path.slice(siteBasePath.length)
    : path;
  return resolve(distDir, pathWithoutBase.replace(/^\//, ''));
}

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectFiles(path));
    else files.push(path);
  }
  return files;
}

function withinBudget(actual, budget, label) {
  if (actual > budget) failures.push(`${label}: ${actual} bytes exceeds ${budget} bytes`);
}

const files = await collectFiles(distDir);
const fileSizes = new Map(await Promise.all(files.map(async (file) => [file, (await stat(file)).size])));
let largestHtmlGzip = { bytes: 0, path: '' };
const rootHtml = await readFile(resolve(distDir, 'index.html'), 'utf8');
const mainScriptPath = rootHtml.match(/<script[^>]+src="([^"]+\.js)"/i)?.[1];
const expectedAssetPrefix = siteBasePath + '/assets/';
if (mainScriptPath && !mainScriptPath.startsWith(expectedAssetPrefix)) failures.push('Initial JavaScript must use the configured asset base ' + expectedAssetPrefix);
if (!mainScriptPath) failures.push('Unable to identify the initial JavaScript entry.');
else withinBudget(fileSizes.get(outputPathToDist(mainScriptPath)) ?? Infinity, budgets.mainJavaScriptBytes, 'Initial JavaScript');

const jsFiles = files.filter((file) => file.endsWith('.js'));
const cssFiles = files.filter((file) => file.endsWith('.css'));
const fontFiles = files.filter((file) => /\.(?:woff2?|ttf|otf)$/i.test(file));
withinBudget(jsFiles.reduce((sum, file) => sum + fileSizes.get(file), 0), budgets.totalJavaScriptBytes, 'Total JavaScript');
withinBudget(cssFiles.reduce((sum, file) => sum + fileSizes.get(file), 0), budgets.totalCssBytes, 'Total CSS');
for (const file of fontFiles) withinBudget(fileSizes.get(file), budgets.individualFontBytes, `Font ${basename(file)}`);

const preloadedFonts = [...rootHtml.matchAll(/<link\s+rel="preload"\s+href="([^"]+)"\s+as="font"/gi)]
  .map((match) => outputPathToDist(match[1]));
withinBudget(preloadedFonts.reduce((sum, file) => sum + (fileSizes.get(file) ?? 0), 0), budgets.criticalPreloadedFontBytes, 'Critical preloaded fonts');

const adviserVisual = outputPathToDist(ADVISER_PORTRAIT_PATH || '/images/mino-logo-optimized.svg');
for (const path of [HERO_IMAGE.src, ...HERO_IMAGE.widths.flatMap((width) => ['webp', 'jpg'].map((format) => heroImagePath(width, format)))]) {
  withinBudget(fileSizes.get(outputPathToDist(path)) ?? Infinity, budgets.heroImageBytes, `Hero visual ${path}`);
}
withinBudget(fileSizes.get(adviserVisual) ?? Infinity, budgets.belowFoldImageBytes, 'Below-the-fold adviser visual');

for (const file of files.filter((candidate) => candidate.endsWith('.html'))) {
  const label = file.replace(`${distDir}\\`, '');
  const html = await readFile(file);
  withinBudget(fileSizes.get(file), budgets.generatedHtmlBytesPerPage, `HTML ${label}`);
  const gzipBytes = gzipSync(html).byteLength;
  withinBudget(gzipBytes, budgets.generatedHtmlGzipBytesPerPage, `Gzipped HTML ${label}`);
  if (gzipBytes > largestHtmlGzip.bytes) largestHtmlGzip = { bytes: gzipBytes, path: label };
}

for (const file of files.filter((candidate) => /\.(?:html|css|js|xml|txt)$/i.test(candidate))) {
  const content = await readFile(file, 'utf8');
  for (const domain of budgets.prohibitedDomains) {
    if (content.toLowerCase().includes(domain)) failures.push(`${file.replace(`${distDir}\\`, '')}: contains prohibited domain ${domain}`);
  }
}

if (failures.length) {
  console.error(`Performance budgets failed:\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Performance budgets passed: ${jsFiles.length} JavaScript chunks, ${cssFiles.length} stylesheet, ${fontFiles.length} fonts, ${files.filter((file) => file.endsWith('.html')).length} HTML files. Largest gzipped HTML: ${largestHtmlGzip.bytes} bytes (${largestHtmlGzip.path}).`);
