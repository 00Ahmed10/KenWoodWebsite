import { readFileSync, existsSync } from 'node:fs';

const services = JSON.parse(readFileSync(new URL('../src/data/services.json', import.meta.url), 'utf8'));
const business = JSON.parse(readFileSync(new URL('../src/data/business.json', import.meta.url), 'utf8'));
const issues = [];
const requiredFiles = [
  'astro.config.mjs','src/layouts/MainLayout.astro','src/components/SEOHead.astro',
  'src/pages/index.astro','src/pages/services/index.astro','src/pages/services/[slug].astro',
  'src/pages/about.astro','src/pages/contact.astro','src/pages/service-areas.astro',
  'src/pages/privacy.astro','src/pages/404.astro','src/pages/robots.txt.ts',
  'public/images/og-cover.png','public/favicon.svg','public/_headers',
];
for (const path of requiredFiles) if (!existsSync(path)) issues.push(`Missing file: ${path}`);
const slugs = new Set();
const titles = new Set();
for (const [index, item] of services.entries()) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug ?? '')) issues.push(`Bad slug at ${index}`);
  if (slugs.has(item.slug)) issues.push(`Duplicate slug: ${item.slug}`);
  if (titles.has(item.seoTitle)) issues.push(`Duplicate SEO title: ${item.seoTitle}`);
  slugs.add(item.slug); titles.add(item.seoTitle);
  for (const field of ['title','shortTitle','intro','excerpt','seoTitle','metaDescription']) {
    if (!String(item[field] ?? '').trim()) issues.push(`Empty ${field}: ${item.slug}`);
  }
  if (!Array.isArray(item.symptoms) || item.symptoms.length < 2) issues.push(`Incomplete symptoms: ${item.slug}`);
  if (!Array.isArray(item.questions) || item.questions.length < 1) issues.push(`Missing FAQ: ${item.slug}`);
}
if (!business.mapsUrl.startsWith('https://')) issues.push('Maps URL must use HTTPS');
if (issues.length) {
  console.error('Content audit failed:\n' + issues.map((item)=>` - ${item}`).join('\n'));
  process.exit(1);
}
console.log(`Content audit passed: ${services.length} service pages. Drafts: ${services.filter((service) => !service.approved).length}.`);
