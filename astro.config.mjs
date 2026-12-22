// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { localContact } from './scripts/kontakt-lokalt.mjs';

// Sätts bara när sajten byggs till en undermapp, som förhandsvisningen på GitHub Pages.
const base = process.env.BASE_PATH?.replace(/\/$/, '') || undefined;

/**
 * Länkar skrivs som "/artiklar/foo" i koden och i Markdown. Under en bas-sökväg får de sitt prefix efter bygget.
 * @type {import('astro').AstroIntegration}
 */
const prefixLinks = {
  name: 'prefix-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const link = new RegExp(`(<a [^>]*?href="|<link [^>]*?href="|<video [^>]*?src="|<meta http-equiv="refresh"[^>]*?url=)(?=/(?!/))(?!${base}(?:/|"))`, 'g');
      for (const file of await readdir(dir, { recursive: true })) {
        if (!file.endsWith('.html')) continue;
        const html = await readFile(new URL(file, dir), 'utf8');
        await writeFile(new URL(file, dir), html.replace(link, `$1${base}`));
      }
    },
  },
};

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://oddhill.se',
  base,
  // Samma adresser som idag: /artiklar/foo utan avslutande snedstreck.
  trailingSlash: 'never',
  build: { format: 'file' },
  image: { layout: 'constrained' },
  // Behåll citattecken som de är skrivna. Automatiken ger engelska “citattecken”.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-bricolage',
      weights: ['300 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
  integrations: [
    localContact,
    // Sidor med noindex ska inte stå i sajtkartan.
    base ? prefixLinks : sitemap({ filter: (page) => !/\/(kompetens(er|\/.+)|page-coming)$/.test(page) }),
  ],
  vite: { plugins: [tailwindcss()] },
});
