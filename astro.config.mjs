import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dansully7.com',
  trailingSlash: 'ignore',
  image: { layout: 'constrained', responsiveStyles: true },
});
