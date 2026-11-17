import { readFileSync } from 'node:fs';
import { loadPublicEnv } from './load-public-env.mjs';

loadPublicEnv();
const business = JSON.parse(readFileSync(new URL('../src/data/business.json', import.meta.url), 'utf8'));
const services = JSON.parse(readFileSync(new URL('../src/data/services.json', import.meta.url), 'utf8'));
const siteURL = process.env.PUBLIC_SITE_URL || '';
const errors = [];

if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}\/?$/i.test(siteURL) || siteURL.includes('example.')) {
  errors.push('Set PUBLIC_SITE_URL to the real production HTTPS domain.');
}
for (const flag of ['nameVerified', 'addressVerified', 'mapVerified', 'businessApproval', 'serviceAreasVerified']) {
  if (!business[flag]) errors.push(`Owner verification missing: ${flag}`);
}
if (!business.phone.verified && !business.whatsapp.verified) {
  errors.push('No verified phone or WhatsApp contact method found.');
}
if (business.phone.verified && !/^\+[1-9]\d{6,14}$/.test(business.phone.e164)) {
  errors.push('Phone must be in valid international E.164 format.');
}
if (business.whatsapp.verified && !/^[1-9]\d{6,14}$/.test(business.whatsapp.digits)) {
  errors.push('WhatsApp must be international digits without +.');
}
if (!Array.isArray(services) || services.length === 0 || services.some((item) => !item.approved || !item.title || !item.metaDescription)) {
  errors.push('One or more service pages are drafts or missing required content.');
}
if (process.env.PUBLIC_SITE_LIVE !== 'true') errors.push('PUBLIC_SITE_LIVE must be true for public launch.');

if (errors.length) {
  console.error('\nLaunch blocked:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log('Static launch gate passed. Human content, legal and browser QA still required.');
