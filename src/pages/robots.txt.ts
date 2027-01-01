import type { APIRoute } from 'astro';

/** Lets search engines read everything, and tells them where the sitemap is. */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', site)}
`);
