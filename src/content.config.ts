import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Each case study lives in content/projects/<url-name>/index.md
const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number().default(99),
      hidden: z.boolean().default(false),
      method: z.string().optional(),
      industry: z.string().optional(),
      duration: z.string().optional(),
      role: z.string().optional(),
      link: z.string().optional().default(''),
      cover: image(),
      coverAlt: z.string().default(''),
      results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    }),
});

const home = defineCollection({
  loader: glob({ pattern: 'index.md', base: './content/home', generateId: () => 'home' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      avatar: image(),
      portrait: image(),
      heroImage: image().optional(),
      seoTitle: z.string(),
      seoDescription: z.string(),
      headline: z.string(),
      subline: z.string().default(''),
      bookingLink: z.string(),
      bookingLabel: z.string().default("Let's talk"),
      linkedin: z.string().default(''),
      email: z.string().default(''),
      logos: z.array(z.object({ image: image(), name: z.string() })).default([]),
      about: z.array(z.string()).default([]),
      approach: z.array(z.string()).default([]),
      experience: z
        .array(
          z.object({
            title: z.string(),
            company: z.string().default(''),
            logo: image().optional(),
            dates: z.string(),
            description: z.string(),
            tags: z.array(z.string()).default([]),
          }),
        )
        .default([]),
      skills: z.array(z.object({ title: z.string(), description: z.string() })).default([]),
      ctaTitle: z.string(),
      ctaText: z.string().default(''),
    }),
});

export const collections = { projects, home };
