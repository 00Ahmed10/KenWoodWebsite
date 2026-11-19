import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { readFileSync } from 'node:fs';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const site = env.PUBLIC_SITE_URL || 'https://example.invalid';
const business = JSON.parse(readFileSync(new URL('./src/data/business.json', import.meta.url), 'utf8'));
const live = env.PUBLIC_SITE_LIVE === 'true' && business.businessApproval;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: live ? [sitemap({
    filter: (url) => !url.endsWith('/404/') && (business.addressVerified || !url.endsWith('/service-areas/')),
  })] : [],
  vite: { plugins: [tailwindcss()] },
});
