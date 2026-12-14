import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      category: z.enum(['Website', 'Product', 'Branding']),
      // more kinds of work in the same project, e.g. a product that also had its website redesigned
      alsoIn: z.array(z.enum(['Website', 'Product', 'Branding'])).default([]),
      order: z.number().default(99),
      hidden: z.boolean().default(false), // kept in the repo, left off the site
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
      // a full-page screenshot of the live site (in /public), scrolled inside the card on the home page
      scrollShot: z.string().optional(),
      // optional: a recording of the live site scrolling, with its own animations; plays instead of scrollShot
      scrollVideo: z.string().optional(),
      // before/after: the old homepage from the Wayback Machine, and when the new site went live
      compare: z
        .object({
          before: z.string().optional(), // a website's old first screen
          after: z.string().optional(), // a website's new first screen, if not the hero still
          beforeScreens: z.array(z.string()).optional(), // an app's old store screens
          afterScreens: z.array(z.string()).optional(),
          beforeDate: z.string(),
          beforeUrl: z.string().optional(),
          afterDate: z.string().optional(),
          siteDate: z.string().optional(), // when a project has both: dates for the website pair
          siteUrl: z.string().optional(),
          launched: z.string().optional(),
          buildTime: z.string().optional(),
        })
        .optional(),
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
            items: z.array(
              z.object({
                image: image(),
                video: z.string().optional(),
                alt: z.string().optional(),
                wide: z.boolean().optional(),
                // captions under a side-by-side before/after image: left half, right half
                before: z.string().optional(),
                beforeUrl: z.string().optional(),
                after: z.string().optional(),
              }),
            ),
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
