// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';
import { localContact } from './scripts/kontakt-lokalt.mjs';

// Sätts bara när sajten byggs till en undermapp, som förhandsvisningen på GitHub Pages.
const base = process.env.BASE_PATH?.replace(/\/$/, '') || undefined;

// Formulärens mottagare kan ligga på en annan server, och då måste säkerhetspolicyn släppa fram den.
const { PUBLIC_CONTACT_ENDPOINT } = loadEnv(process.env.NODE_ENV ?? '', process.cwd(), 'PUBLIC_');
const contactOrigin = PUBLIC_CONTACT_ENDPOINT?.startsWith('http') ? new URL(PUBLIC_CONTACT_ENDPOINT).origin : '';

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
  /**
   * Säkerhetspolicy (CSP) i varje sida: bara egna skript, bilder och typsnitt får laddas, och Google och LinkedIn för mätningen.
   * En ny tjänst, till exempel en inbäddad film eller karta, måste läggas till här. Gäller i det färdiga bygget, inte i dev.
   */
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "object-src 'none'",
        "form-action 'self'",
        "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com https://*.linkedin.com",
        `connect-src 'self' ${contactOrigin} https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.linkedin.com https://*.licdn.com`,
      ],
      scriptDirective: { resources: ["'self'", 'https://www.googletagmanager.com/gtag/', 'https://snap.licdn.com/li.lms-analytics/'] },
    },
  },
  image: {
    layout: 'constrained',
    // Bredderna som bilderna görs i. Upp till dubbla den visade bredden, för skarpa skärmar.
    breakpoints: [320, 400, 520, 640, 750, 828, 1080, 1280, 1668, 2048, 2560],
    service: { entrypoint: './scripts/bilder.mjs' },
  },
  // Sidan bakom en länk hämtas när man pekar på den, så att den visas direkt vid klicket.
  prefetch: { prefetchAll: true },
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
    base ? prefixLinks : sitemap({ filter: (page) => !/\/(kompetens(er|\/.+)|page-coming|webbanalys|kampanj---flerval)$/.test(page) }),
  ],
  vite: { plugins: [tailwindcss()] },
});
