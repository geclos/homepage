import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import rehypePencil from './src/plugins/rehype-pencil.mjs';

// Tailwind runs through PostCSS (see postcss.config.cjs).
export default defineConfig({
  site: 'https://gerardclos.com',
  integrations: [mdx()],
  markdown: {
    // The unified processor, so posts can run the rehype plugin.
    processor: unified({
      rehypePlugins: [rehypePencil],
      remarkRehype: { footnoteLabel: 'Notes', footnoteLabelProperties: { className: ['label'] } },
    }),
    shikiConfig: {
      theme: 'github-light-high-contrast',
    },
  },
});
