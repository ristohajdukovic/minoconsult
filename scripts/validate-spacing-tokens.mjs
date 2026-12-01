import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import postcss from 'postcss';

const css = await readFile('src/index.css', 'utf8');
const cssRoot = postcss.parse(css);
const failures = [];
const advisories = [];
const primitiveValues = new Set(['0', '0.25rem', '0.5rem', '0.75rem', '1rem', '1.5rem', '2rem', '3rem', '4rem', '6rem', '8rem', '10rem']);
const spacingProperties = new Set(['margin', 'margin-block', 'margin-block-start', 'margin-block-end', 'margin-inline', 'margin-inline-start', 'margin-inline-end', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding', 'padding-block', 'padding-block-start', 'padding-block-end', 'padding-inline', 'padding-inline-start', 'padding-inline-end', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'gap', 'row-gap', 'column-gap']);
const typeProperties = new Set(['font-size', 'line-height', 'font-weight', 'letter-spacing']);

cssRoot.walkRules((rule) => {
  if (rule.selector === ':root') return;
  rule.walkDecls((declaration) => {
    if (/\d+(?:\.\d+)?(?:rem|px)\b/i.test(declaration.value)) {
      failures.push(`Raw CSS dimension outside :root tokens at line ${declaration.source.start.line}: ${declaration.prop}: ${declaration.value}`);
    }
    if (spacingProperties.has(declaration.prop) && !declaration.value.includes('var(--') && /(?:\d+(?:\.\d+)?(?:rem|px)|clamp\()/i.test(declaration.value)) {
      failures.push(`Raw spacing value outside :root tokens at line ${declaration.source.start.line}: ${declaration.prop}: ${declaration.value}`);
    }
    if (typeProperties.has(declaration.prop) && /\d+(?:\.\d+)?(?:rem|px)/i.test(declaration.value)) {
      failures.push(`Raw type value outside :root tokens at line ${declaration.source.start.line}: ${declaration.prop}: ${declaration.value}`);
    }
  });
});

cssRoot.walkAtRules('apply', (rule) => {
  for (const match of rule.params.matchAll(/[\w:-]+-\[[^\]\r\n]*(?:rem|px)[^\]\r\n]*\]/g)) {
    failures.push(`Raw arbitrary Tailwind value is not allowed: ${match[0]}`);
  }
});

const approvedMediaBreakpoints = new Set(['359px', '639px', '640px', '700px', '767px', '1024px', '1280px']);
cssRoot.walkAtRules('media', (rule) => {
  for (const match of rule.params.matchAll(/\d+(?:\.\d+)?(?:px|rem)\b/gi)) {
    if (!approvedMediaBreakpoints.has(match[0])) failures.push(`Unlisted media-query breakpoint: ${match[0]}`);
  }
});

const fallbackHtml = await readFile('public/404.html', 'utf8');
const fallbackCss = fallbackHtml.split('<style>')[1]?.split('</style>')[0];
if (!fallbackCss) failures.push('public/404.html has no self-contained stylesheet.');
else {
  const fallbackRoot = postcss.parse(fallbackCss);
  fallbackRoot.walkRules((rule) => {
    if (rule.selector === ':root') return;
    rule.walkDecls((declaration) => {
      if (/\d+(?:\.\d+)?(?:rem|px)\b/i.test(declaration.value)) {
        failures.push(`Raw 404 CSS dimension outside its token rule: ${declaration.prop}: ${declaration.value}`);
      }
    });
  });
  fallbackRoot.walkAtRules('media', (rule) => {
    for (const match of rule.params.matchAll(/\d+(?:\.\d+)?(?:px|rem)\b/gi)) {
      if (!approvedMediaBreakpoints.has(match[0])) failures.push(`Unlisted 404 media-query breakpoint: ${match[0]}`);
    }
  });
}

async function sourceFilesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await sourceFilesUnder(path));
    else files.push(path);
  }
  return files;
}

for (const path of await sourceFilesUnder(resolve('src'))) {
  if (!/\.(?:js|jsx|ts|tsx)$/i.test(path)) continue;
  const source = await readFile(path, 'utf8');
  for (const match of source.matchAll(/[\w:-]+-\[[^\]\r\n]*(?:rem|px)[^\]\r\n]*\]/g)) {
    failures.push(`${path}: raw arbitrary class or dimension value is not allowed: ${match[0]}`);
  }
}

const tailwindConfig = await readFile('tailwind.config.js', 'utf8');
if (/\d+(?:\.\d+)?(?:rem|px)\b/i.test(tailwindConfig)) {
  failures.push('tailwind.config.js contains a raw physical dimension instead of a shared CSS token.');
}

const spacingVariables = [...css.matchAll(/(--(?:space|page-gutter|section-space|content-gap|column-gap|prose-gap|heading-gap|action-gap|footer-space)[\w-]*)\s*:/g)]
  .map((match) => match[1]);
for (const variable of new Set(spacingVariables)) {
  const count = spacingVariables.filter((candidate) => candidate === variable).length;
  if (count > 1) failures.push(`${variable} is declared ${count} times; spacing variables must have one source of truth.`);
}

for (const required of [
  '--space-1', '--space-2', '--space-3', '--space-4', '--space-5', '--space-6', '--space-7', '--space-8', '--space-9', '--space-10', '--space-11',
  '--page-gutter-inline', '--section-space-compact', '--section-space-default', '--section-space-generous',
  '--column-gap-default', '--column-gap-wide', '--container-wide', '--container-default', '--container-prose', '--container-narrow',
  '--type-h1-size', '--type-h2-size', '--type-h3-size', '--type-lead-size', '--type-body-size', '--type-small-size', '--type-label-size',
  '--hero-min-block-size', '--measure-hero-copy', '--measure-hero-copy-wide', '--map-block-size-mobile', '--map-block-size-tablet', '--map-block-size-desktop',
  '--card-padding', '--button-height', '--button-height-large', '--input-height', '--icon-size', '--radius-control', '--radius-panel',
  '--border-width-thin', '--focus-outline-width', '--focus-outline-offset',
]) {
  if (!css.includes(`${required}:`)) failures.push(`Required layout token is missing: ${required}`);
}

if (!/--page-gutter-inline:\s*clamp\(1\.25rem,/.test(css)) failures.push('The page gutter does not retain the 20px mobile minimum.');
if (!/\.section-shell\s*\{[^}]*padding-inline:\s*var\(--page-gutter-inline\)/s.test(css)) failures.push('.section-shell does not use the shared page gutter.');

for (const match of css.matchAll(/margin(?:-[\w-]+)?\s*:\s*(-(?:\d*\.)?\d+)(rem|px)/gi)) {
  const numeric = Math.abs(Number(match[1]));
  if ((match[2] === 'rem' && numeric >= 1) || (match[2] === 'px' && numeric >= 16)) {
    failures.push(`Large negative margin is not allowed: ${match[0]}`);
  }
}

for (const block of css.matchAll(/([^{}]+)\{([^{}]+)\}/g)) {
  const selector = block[1].trim();
  const declarations = block[2];
  if (/(?:^|[\s,.>])(p|h[1-6]|li|\.faq-panel-inner|\.legal-section)(?:$|[\s,:.>])/i.test(selector)
    && /(?:^|;)\s*height\s*:\s*(?!auto)[^;]+/i.test(declarations)) {
    failures.push(`${selector} applies a fixed height to a text-bearing container.`);
  }
}

const valueCounts = new Map();
for (const match of css.matchAll(/(?:margin|padding|gap)(?:-[\w-]+)?\s*:\s*(-?(?:\d*\.)?\d+(?:rem|px))/gi)) {
  const value = match[1];
  valueCounts.set(value, (valueCounts.get(value) ?? 0) + 1);
}
for (const [value, count] of valueCounts) {
  if (count < 3 || primitiveValues.has(value)) continue;
  advisories.push(`${value} appears in ${count} spacing declarations; keep only when covered by docs/internal/SPACING_TOKEN_EXCEPTIONS.md.`);
}

for (const obsolete of ['--section-padding', '--page-padding', '--content-max-width', '--mobile-gutter']) {
  if (css.includes(obsolete)) failures.push(`Obsolete spacing variable remains: ${obsolete}`);
}

if (advisories.length) console.log(`Spacing advisories (${advisories.length}):\n- ${advisories.join('\n- ')}`);
if (failures.length) {
  console.error(`Spacing-token validation failed (${failures.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Spacing-token validation passed with ${new Set(spacingVariables).size} centralized spacing variables and no high-risk layout exceptions.`);
