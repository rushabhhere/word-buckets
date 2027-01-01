import { defineConfig } from 'astro/config';

export default defineConfig({
  // Where the site lives. The sitemap and link previews need full addresses.
  site: 'https://buckets.rushabhjaveri.com',
  // Fetches a page when its link is hovered or focused, so it is ready by the time of the click.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
