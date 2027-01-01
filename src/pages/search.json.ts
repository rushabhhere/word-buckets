import { buckets, slugify } from '../lib/buckets';

export const GET = () =>
  Response.json(
    buckets.map(({ name, icon, slug, words }) => ({
      name,
      icon,
      url: `/${slug}/`,
      words: [...new Set(words)].map((text) => ({ text, url: `/${slug}/#${slugify(text)}` })),
    })),
  );
