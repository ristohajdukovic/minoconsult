import { realpathSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { getViteBasePath } from './src/config/siteUrl.js';

export default defineConfig(({ mode }) => {
  const projectRoot = process.platform === 'win32'
    ? realpathSync.native(process.cwd())
    : process.cwd();
  const env = loadEnv(mode, projectRoot, '');
  const siteUrl = process.env.VITE_SITE_URL || env.VITE_SITE_URL;
  const isProjectPreview = process.env.MINO_PROJECT_PREVIEW_BUILD === '1';

  return {
    root: projectRoot,
    plugins: [react()],
    base: siteUrl ? getViteBasePath(siteUrl, { projectPreview: isProjectPreview }) : '/',
    define: {
      __MINO_PROJECT_PREVIEW__: JSON.stringify(isProjectPreview),
    },
  };
});
