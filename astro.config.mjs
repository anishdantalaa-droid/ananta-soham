import { defineConfig } from 'astro/config';
import { SITE } from './src/data/site.ts';

export default defineConfig({
  site: SITE.domain || undefined,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', assets: process.env.PREVIEW === '1' ? 'assets' : '_astro' },
  image: { responsiveStyles: false },
});
