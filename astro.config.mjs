import { defineConfig } from 'astro/config';
import rehypeRows from './src/rehype-rows.mjs';

export default defineConfig({
  site: 'https://dansully7.com',
  // Set automatically while previewing at username.github.io/Repo-Name; empty once on dansully7.com
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  markdown: { rehypePlugins: [rehypeRows] },
  image: { layout: 'constrained', responsiveStyles: true },
});
