import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), 'PUBLIC_');
const configuredSiteUrl = (process.env.PUBLIC_SITE_URL || env.PUBLIC_SITE_URL || '').trim();
const isProductionBuild = process.argv.some((arg) => arg === 'build');

if (isProductionBuild && !configuredSiteUrl) {
  throw new Error(
    '[seo] Set PUBLIC_SITE_URL to the final HTTPS website domain before building for deployment.',
  );
}

const siteUrl = (configuredSiteUrl || 'http://localhost:4321').replace(/\/+$/, '');
let parsedSiteUrl;
try {
  parsedSiteUrl = new URL(siteUrl);
} catch {
  throw new Error(`[seo] PUBLIC_SITE_URL is not a valid absolute URL: ${siteUrl}`);
}

if (
  isProductionBuild &&
  (parsedSiteUrl.protocol !== 'https:' ||
    parsedSiteUrl.pathname !== '/' ||
    parsedSiteUrl.search !== '' ||
    parsedSiteUrl.hash !== '' ||
    parsedSiteUrl.hostname === 'example.com' ||
    parsedSiteUrl.hostname.endsWith('.example.com'))
) {
  throw new Error(
    '[seo] Set PUBLIC_SITE_URL to the final HTTPS website origin (scheme + host only); example.com is not a deployable site URL.',
  );
}

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
