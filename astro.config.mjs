import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Tailwind runs through PostCSS (see postcss.config.cjs).
export default defineConfig({
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      theme: 'github-light-high-contrast',
    },
  },
});
