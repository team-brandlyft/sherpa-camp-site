// @ts-check
import { defineConfig } from 'astro/config';

// Fully static build. The Worker in /worker serves dist/ through
// Workers Static Assets and handles the guest subdomain, the guest code,
// noindex headers and old-URL redirects.
export default defineConfig({
  site: 'https://sherpacampellijay.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
