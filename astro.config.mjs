// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.maxsumme.com',
  trailingSlash: 'always',
  redirects: { '/contact-me/': '/about/' },
});
