import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Read LAUNCH_LANGS from environment or default to 'en,es,pt'
const launchLangs = (process.env.LAUNCH_LANGS || 'en,es,pt')
  .split(',')
  .map((l) => l.trim().toLowerCase());

const siteUrl = process.env.SITE_URL || 'https://yearsdays.com';

const excludedPaths = new Set([
  '/404/',
  '/es/404/',
  '/pt/404/',
  '/tools/days-alive/',
  '/es/tools/days-alive/',
  '/pt/tools/days-alive/',
  '/privacy/',
  '/es/privacy/',
  '/pt/privacy/',
  '/terms/',
  '/es/terms/',
  '/pt/terms/',
  '/cookies/',
  '/es/cookies/',
  '/pt/cookies/',
  '/contact/',
  '/es/contact/',
  '/pt/contact/',
  '/updates/',
  '/es/updates/',
  '/pt/updates/',
]);

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    preact(),
    mdx(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !excludedPaths.has(pathname) && !pathname.includes('/404');
      },
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          pt: 'pt',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: launchLangs,
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
});
