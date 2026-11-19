import type { APIRoute } from 'astro';
import { business } from '../data/business';

export const GET: APIRoute = ({ site }) => {
  const isLive = import.meta.env.PUBLIC_SITE_LIVE === 'true' && business.businessApproval;
  const base = site ?? new URL('https://example.invalid');
  // Allow crawling even on public previews so Google can observe the page-level noindex.
  // robots.txt is not an access-control or privacy mechanism.
  const content = isLive
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap-index.xml', base).toString()}\n`
    : 'User-agent: *\nAllow: /\n';
  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
