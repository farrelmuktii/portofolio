import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    /** Block 1: the title states the finding, not the topic. */
    title: z.string(),
    /** Short name for cards, breadcrumbs and "next case study". */
    shortTitle: z.string(),
    /** One sentence for cards: feature, function, benefit. */
    summary: z.string(),
    question: z.string(),
    category: z.enum(['Valuation', 'Data & Policy', 'Strategy']),
    tags: z.array(z.string()).default([]),
    /** Block 2: three points (question, answer, confidence + key assumption). */
    tldr: z.array(z.string()).length(3),
    /** Block 3: metadata row. */
    role: z.string(),
    context: z.string(),
    duration: z.string(),
    tools: z.array(z.string()),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Block 4: 3 to 5 key-number tiles. */
    keyNumbers: z
      .array(z.object({ label: z.string(), value: z.string(), note: z.string().optional(), pen: z.string().optional() }))
      .min(3)
      .max(5),
    /** Block 12: files with type, size and date. */
    files: z
      .array(
        z.object({
          label: z.string(),
          type: z.enum(['XLSX', 'PDF', 'PPTX', 'Link']),
          size: z.string().optional(),
          date: z.string().optional(),
          href: z.string(),
        }),
      )
      .default([]),
    /** Block 13: credits. */
    credits: z.array(z.object({ name: z.string(), role: z.string() })).default([]),
    /** Shown instead of the file list when files cannot be shared. */
    filesNote: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    isValuation: z.boolean().default(false),
  }),
});

const awards = defineCollection({
  loader: file('./src/content/awards.json'),
  schema: z.object({
    title: z.string(),
    organizer: z.string(),
    rank: z.string(),
    category: z.enum(['Competition', 'Academic', 'Scholarship', 'Leadership']),
    level: z.enum(['International', 'National', 'Campus']),
    year: z.number(),
    whatItTook: z.string().optional(),
    certificate: z.string().optional(),
    pinned: z.boolean().default(false),
  }),
});

const regions = defineCollection({
  loader: file('./src/content/regions.json'),
  schema: z.object({
    name: z.string(),
    province: z.string(),
    /** Marker position on the map, in degrees. */
    lon: z.number().optional(),
    lat: z.number().optional(),
    role: z.string(),
    dates: z.string().optional(),
    reached: z.string().optional(),
    did: z.string(),
    outcome: z.string().optional(),
    /** Path inside /public, e.g. /images/raja-ampat-papua.webp */
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { work, awards, regions };
