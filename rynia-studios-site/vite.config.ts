import { defineConfig, type Plugin } from 'vite';
import { renderBody, renderHead } from './src/render.ts';

// Fills the TR and EN shells with static HTML at build time.
const staticPages = (): Plugin => ({
  name: 'rynia-static-pages',
  transformIndexHtml: {
    order: 'pre',
    handler(html, { path }) {
      const lang = path.startsWith('/en/') ? 'en' : 'tr';
      return html
        .replace('<!--rynia:head-->', () => renderHead(lang))
        .replace('<!--rynia:body-->', () => renderBody(lang));
    },
  },
});

export default defineConfig({
  base: '/',
  appType: 'mpa',
  plugins: [staticPages()],
  build: {
    outDir: 'dist',
    // Hashed files get their own folder so long-lived caching never hits public/ files.
    assetsDir: '_app',
    rollupOptions: { input: { tr: 'index.html', en: 'en/index.html' } },
  },
  server: { port: 3000, open: false },
});
