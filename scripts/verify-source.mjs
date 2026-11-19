// Dependency-free, conservative source verification; not a substitute for an Astro build.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const business = JSON.parse(readFileSync('src/data/business.json', 'utf8'));
const services = JSON.parse(readFileSync('src/data/services.json', 'utf8'));
const errors = [];
const routes = new Set(['/','/about/','/contact/','/privacy/','/service-areas/','/services/','/404/', ...services.map(s => `/services/${s.slug}/`)]);
const images = [];
const pages = [];
function walk(dir) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const full = join(dir,entry.name);
    if (entry.isDirectory()) walk(full);
    else if (full.endsWith('.astro')) pages.push(full);
  }
}
walk('src/pages');
for (const page of pages) {
  const text = readFileSync(page, 'utf8');
  if (!page.endsWith('404.astro') && !page.endsWith('[slug].astro') && !page.endsWith('robots.txt.ts')) {
    const headings = [...text.matchAll(/<h1(?:\s|>)/g)];
    if (headings.length !== 1) errors.push(`${page}: expected exactly one h1, found ${headings.length}`);
  }
  for (const [, href] of text.matchAll(/href="(\/[^"#?]*)"/g)) {
    if (!routes.has(href) && !href.startsWith('/images/') && !href.startsWith('/favicon')) errors.push(`${page}: unknown internal route ${href}`);
  }
  for (const [, img] of text.matchAll(/src="(\/images\/[^"]+)"/g)) images.push([page,img]);
}
for (const item of services) {
  if (item.image) images.push(['src/data/services.json',item.image]);
  if (item.approved && (!item.excerpt || item.questions.length < 1)) errors.push(`Incomplete approved service: ${item.slug}`);
}
for (const [file,img] of images) if (!existsSync('public'+img)) errors.push(`${file}: missing ${img}`);
if (new Set(services.map(s=>s.seoTitle)).size!==services.length) errors.push('Duplicate service SEO titles');
if (new Set(services.map(s=>s.slug)).size!==services.length) errors.push('Duplicate service URLs');
if (!business.mapsUrl.startsWith('https://maps.app.goo.gl/')) errors.push('Google Maps URL unexpectedly changed');
if (!/^\+966[0-9]{9}$/.test(business.phone.e164)) errors.push('Unexpected Saudi E164 phone');
if (business.brandAuthorizationConfirmed === false && /معتمد|وكيل كينوود/.test(services.map(s=>s.metaDescription).join(' '))) errors.push('Unverified authorization claim');
const astroFiles = pages.filter(p=>!p.endsWith('404.astro'));
if (astroFiles.length < 6) errors.push('Unexpectedly few pages');
if (errors.length) { console.error('Source verification FAILED:\n'+errors.map(e=>' - '+e).join('\n')); process.exit(1); }
console.log(`Source verification PASSED: ${services.length} services, ${astroFiles.length} page templates, ${images.length} image refs, ${routes.size} declared routes.`);
console.log('LIMITATIONS: rendering, browser behavior, external URLs, installed packages, and deployment remain untested.');

