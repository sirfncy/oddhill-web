import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const artiklar = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/artiklar' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Ingress. Används även som metabeskrivning, och i artikellistan om excerpt saknas. */
      description: z.string().optional(),
      /** Egen text i artikellistan. */
      excerpt: z.string().optional(),
      date: z.coerce.date(),
      author: z.string().optional(),
      hero: image().optional(),
      /** Bild i artikellistan. */
      teaser: image().optional(),
      /** Säljblock efter artikeln. */
      cta: z
        .object({ title: z.string(), text: z.array(z.string()), label: z.string(), href: z.string() })
        .optional(),
    }),
});

export const collections = { artiklar };
