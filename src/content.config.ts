import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import clients from './content/kunder.json';
import { categories, type Category } from './data/categories';

// strictObject gör att ett felstavat fält stoppar bygget.

/** Säljblock sist på en sida. */
const cta = z.strictObject({ title: z.string(), text: z.array(z.string()), label: z.string(), href: z.string() });
/** Beskriver hero-bilden för den som inte ser den. Utelämnas när bilden bara är stämning. */
const heroAlt = z.string().default('');
/** Lista i JSON. Ordningen i filen är ordningen på sajten. */
const list = (path: string) =>
  file(path, { parser: (text) => JSON.parse(text).map((item: object, order: number) => ({ ...item, order })) });

const artiklar = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/artiklar' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      /** Ingress. Används även som metabeskrivning, och i artikellistan om excerpt saknas. */
      description: z.string().optional(),
      /** Egen text i artikellistan. */
      excerpt: z.string().optional(),
      date: z.coerce.date(),
      categories: z.array(z.enum(Object.keys(categories) as Category[])).default([]),
      author: z.string().optional(),
      hero: image().optional(),
      heroAlt,
      /** Bild i artikellistan. */
      teaser: image().optional(),
      cta: cta.optional(),
    }),
});

const kund = defineCollection({
  loader: list('src/content/kunder.json'),
  schema: z.strictObject({
    id: z.string(),
    name: z.string(),
    description: z.string().optional(),
    industry: z.string().optional(),
    /** Året samarbetet började. */
    since: z.number().optional(),
    order: z.number(),
  }),
});

const team = defineCollection({
  loader: list('src/content/team.json'),
  schema: ({ image }) =>
    z.strictObject({ id: z.string(), name: z.string(), role: z.string(), email: z.email().optional(), image: image(), order: z.number() }),
});

const kompetens = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/kompetens' }),
  schema: z.strictObject({ title: z.string(), description: z.string() }),
});

const cases = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/case' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      /** Ingress. Används även i listor, och som metabeskrivning om metaDescription saknas. */
      description: z.string(),
      metaDescription: z.string().optional(),
      client: reference('kund'),
      /** Den som berättar. */
      author: reference('team'),
      year: z.number(),
      /** Löpnummer. Högst visas först i caselistan. */
      order: z.number(),
      hero: image(),
      heroAlt,
      /** Bild i listor, om det inte ska vara hero-bilden. */
      teaser: image().optional(),
      skills: z.array(reference('kompetens')).default([]),
      /** Punkterna under "Vad det ledde till". */
      results: z.array(z.string()),
      cta: cta.optional(),
    }),
});

const oldCases = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/old-cases' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      client: z.string(),
      /** Id i kunder.json. Caset visas på den kundens sida. */
      clientPage: z.enum(clients.map(({ id }) => id)).optional(),
      /** Visas under ”Tidigare arbeten” på /cases och under ”Relaterade case”. */
      listed: z.boolean().default(true),
      description: z.string(),
      year: z.number(),
      hero: image(),
      heroAlt,
    }),
});

const tjanster = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/tjanster' }),
  schema: z.strictObject({
    title: z.string(),
    /** Kort namn i brödsmulor, i sidtiteln och på kortet på /tjanster. */
    name: z.string(),
    /** Plats bland korten på /tjanster. Lägst visas först. */
    order: z.number(),
    description: z.string(),
    cta,
    articles: z.array(reference('artiklar')).default([]),
    skills: z.array(reference('kompetens')).default([]),
  }),
});

export const collections = { artiklar, case: cases, kompetens, kund, 'old-cases': oldCases, team, tjanster };
