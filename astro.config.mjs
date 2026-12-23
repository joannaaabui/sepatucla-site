// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [vue()],

  // Retired routes (docs/information-architecture.md). /about was the case page until 2026-12-23; the case is
  // the homepage scroll now, so the old address lands on its first move.
  redirects: {
    '/about': '/#who',
  },
});
