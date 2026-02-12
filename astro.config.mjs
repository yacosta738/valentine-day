// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages configuration
  site: 'https://yacosta738.github.io',
  base: '/valentine-day',
  vite: {
    plugins: [tailwindcss()]
  }
});