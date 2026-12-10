import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      category: z.enum(['Website', 'Product', 'Branding']),
      order: z.number().default(99),
      status: z.string().optional(),
      client: z.string(),
      industry: z.string().optional(),
      location: z.string().optional(),
      year: z.number(),
      services: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      website: z.string().optional(),
      appStore: z.string().optional(),
      googlePlay: z.string().optional(),
      cover: image(),
      coverVideo: z.string().optional(),
      results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      overview: z.string().optional(),
      challenge: z.string().optional(),
      approach: z.string().optional(),
      outcome: z.string().optional(),
      quote: z.object({ text: z.string(), author: z.string(), role: z.string() }).optional(),
      gallery: z
        .array(
          z.object({
            title: z.string().optional(),
            text: z.string().optional(),
            columns: z.number().optional(),
            items: z.array(z.object({ image: image(), video: z.string().optional(), alt: z.string().optional(), wide: z.boolean().optional() })),
          }),
        )
        .default([]),
      desktop: z.array(image()).default([]),
      mobile: z.array(image()).default([]),
      // Optional branded stage behind the phones: a CSS background and up to two line illustrations (bottom-left, top-right).
      mobileBg: z.string().optional(),
      mobileArt: z.array(image()).max(2).default([]),
    }),
});

export const collections = { projects };
