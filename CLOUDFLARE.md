# Cloudflare Workers: portfolio and custom 404

The maintained page is `portfolio.html`. The build script copies it to `dist/index.html` so the root URL works without duplicating source code. It also copies `404.html`, its interactive runner game, and all locally referenced scripts/assets.

## Verify

```sh
npm test
```

## Publish to the EXISTING Worker

The existing Worker name is `piyushkanojiyaportfolio`. The new `cloudflare.config.ts` configures Workers Static Assets with `notFoundHandling: '404-page'`; unknown URLs should return the custom page with an HTTP **404** status, not a homepage fallback. The dedicated `/404.html` URL shows the game as an ordinary asset.

```sh
npm run build:cloudflare
cf deploy ./dist
```

Authenticate `cf` with your authorized Cloudflare account before the deploy. **Do not deploy an assets-only version without confirming that the existing Worker has no required server-side request handlers.** The GitHub branch/PR does not itself deploy Cloudflare. Run the deployment only after validating the preview or local result and checking that `/portfolio.html`, `/resume.html`, `/architecture.js`, `/mochi.js` and `/devcollective-architecture.pdf` remain accessible.

After deployment verify responses:

```sh
curl -I https://piyushkanojiyaportfolio.raat131221.workers.dev/
curl -I https://piyushkanojiyaportfolio.raat131221.workers.dev/404.html
curl -I https://piyushkanojiyaportfolio.raat131221.workers.dev/unlisted-route
```

Expected: root `200`; direct `404.html` `200`; unlisted route `404` with the custom runner page. Cloudflare Worker configuration and live routing must be verified after deployment; a committed HTML file alone does not activate a custom 404.
