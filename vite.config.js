import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Link previews need absolute URLs. Vercel supplies the production host at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.VITE_SITE_URL || (host ? `https://${host}` : '');

const siteUrlPlugin = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
};

export default defineConfig({
  plugins: [react(), siteUrlPlugin],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
