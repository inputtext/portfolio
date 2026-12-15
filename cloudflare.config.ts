import { defineConfig } from 'cf/config';

// Deploy the generated static site (no app server). See CLOUDFLARE.md.
export default defineConfig({
  worker: {
    name: 'piyushkanojiyaportfolio',
    compatibilityDate: '2026-12-08',
    assets: {
      notFoundHandling: '404-page',
      htmlHandling: 'auto-trailing-slash',
    },
  },
});
