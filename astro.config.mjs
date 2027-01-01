import { defineConfig } from 'astro/config';

export default defineConfig({
  // Fetches a page when its link is hovered or focused, so it is ready by the time of the click.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
