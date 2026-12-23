// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The address of the site on GitHub Pages. With a domain of its own, set site to it and base to '/'.
  site: process.env.SITE_URL || 'https://sushyant.github.io',
  base: process.env.SITE_BASE || '/ancient-iranian-scripts',
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en-GB', pe: 'fa' } } })],
  vite: { build: { target: 'es2018', cssTarget: ['safari15', 'chrome90', 'firefox90'] } },
});
