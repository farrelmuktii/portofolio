// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { rehypeTbd } from './src/lib/rehype-tbd.mjs';

// GitHub Pages project site: https://farrelmuktii.github.io/portofolio/
// If you later move to a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://farrelmuktii.github.io',
  base: '/portofolio',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  markdown: {
    // unified runs rehype plugins; rehypeTbd highlights [placeholders] in case studies.
    processor: unified({ rehypePlugins: [rehypeTbd] }),
  },
});
