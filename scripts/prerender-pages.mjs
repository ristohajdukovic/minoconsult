process.env.NODE_ENV = 'production';

const { mkdir, readFile, writeFile } = await import('node:fs/promises');
const { resolve } = await import('node:path');
const { createServer } = await import('vite');
const { allPages } = await import('../src/config/routes.js');
const { publishedServices } = await import('../src/config/services.js');
const { HERO_IMAGE, heroImageBuildNotice, heroImagePath, heroImageSrcSet } = await import('../src/config/heroImage.js');

const distDir = resolve('dist');
const indexFile = resolve(distDir, 'index.html');
const copyrightYear = new Date().getFullYear();
const baseOverride = process.argv.find((argument) => argument.startsWith('--base='))?.slice('--base='.length)
  ?? (process.env.MINO_PROJECT_PREVIEW_BUILD === '1' ? '/minoconsult/' : undefined);
const vite = await createServer({
  root: process.cwd(),
  mode: 'production',
  ...(baseOverride ? { base: baseOverride } : {}),
  appType: 'custom',
  server: { middlewareMode: true },
  logLevel: 'error',
});

try {
  const { renderPage } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const shell = await readFile(indexFile, 'utf8');
  if (!/<div id="root"><\/div>/i.test(shell)) {
    throw new Error('Built index.html is missing the empty #root prerender target.');
  }

  for (const page of allPages) {
    const appHtml = renderPage({ path: page.path, copyrightYear });
    if (!/<main\b/i.test(appHtml) || !/<h1\b/i.test(appHtml)) {
      throw new Error(`${page.path}: React did not render the main page content.`);
    }
    if (/TODO_CLIENT/i.test(appHtml)) throw new Error(`${page.path}: TODO_CLIENT reached prerendered output.`);
    if (/<iframe\b[^>]*src=["'][^"']*google\.[^"']*\/maps/i.test(appHtml)) {
      throw new Error(`${page.path}: consent-gated Google Maps iframe appeared during prerender.`);
    }

    // Measured desktop LCP is the hero picture. Limit the responsive preload
    // to home pages and the two-column viewport; mobile discovers it normally.
    const assetBase = vite.config.base;
    const pageShell = page.kind === 'home'
      ? shell.replace('</head>', `<link rel="preload" as="image" type="image/webp" media="(min-width: 1024px)" href="${assetBase}${heroImagePath(HERO_IMAGE.width, 'webp').slice(1)}" imagesrcset="${heroImageSrcSet(assetBase, 'webp')}" imagesizes="${HERO_IMAGE.sizes}" fetchpriority="high" /></head>`)
      : shell;
    const html = pageShell.replace(
      /<div id="root"><\/div>/i,
      `<div id="root" data-copyright-year="${copyrightYear}">${appHtml}</div>`,
    );
    const file = page.path === '/'
      ? indexFile
      : resolve(distDir, page.path.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
    if (page.path !== '/') await mkdir(resolve(file, '..'), { recursive: true });
    await writeFile(file, html);
  }
} finally {
  await vite.close();
}

console.log(`Prerendered ${allPages.length} routes with React DOM Server.`);
if (heroImageBuildNotice()) console.info(heroImageBuildNotice());
const servicesAwaitingScopeConfirmation = publishedServices.filter((service) => !service.scopeConfirmed);
if (servicesAwaitingScopeConfirmation.length > 0) {
  console.info(`Notice: published services with scope awaiting confirmation: ${servicesAwaitingScopeConfirmation.map((service) => `${service.de.shortName} (${service.de.route}, ${service.hr.route})`).join('; ')}`);
}
