import { realpathSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const projectRoot = process.platform === 'win32'
    ? realpathSync.native(process.cwd())
    : process.cwd();
  const env = loadEnv(mode, projectRoot, '');
  const usesProjectPages = env.VITE_SITE_URL?.includes('ristohajdukovic.github.io/minoconsult');

  return {
    root: projectRoot,
    plugins: [react()],
    base: usesProjectPages ? '/minoconsult/' : '/',
  };
});
