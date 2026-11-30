import React from 'react';
import { renderToString } from 'react-dom/server';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { allPages } from '../src/config/routes.js';

const distDir = resolve('dist');
const indexFile = resolve(distDir, 'index.html');
const copyrightYear = new Date().getFullYear();
const baseOverride = process.argv.find((argument) => argument.startsWith('--base='))?.slice('--base='.length);
const vite = await createServer({
  root: process.cwd(),
  mode: 'production',
  ...(baseOverride ? { base: baseOverride } : {}),
  appType: 'custom',
  server: { middlewareMode: true },
  logLevel: 'error',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const shell = await readFile(indexFile, 'utf8');
  if (!/<div id="root"><\/div>/i.test(shell)) {
    throw new Error('Built index.html is missing the empty #root prerender target.');
  }

  for (const page of allPages) {
    const appHtml = renderToString(React.createElement(App, {
      initialPath: page.path,
      copyrightYear,
    }));
    if (!/<main\b/i.test(appHtml) || !/<h1\b/i.test(appHtml)) {
      throw new Error(`${page.path}: React did not render the main page content.`);
    }
    if (/TODO_CLIENT/i.test(appHtml)) throw new Error(`${page.path}: TODO_CLIENT reached prerendered output.`);
    if (/<iframe\b[^>]*src=["'][^"']*google\.[^"']*\/maps/i.test(appHtml)) {
      throw new Error(`${page.path}: consent-gated Google Maps iframe appeared during prerender.`);
    }

    const html = shell.replace(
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
