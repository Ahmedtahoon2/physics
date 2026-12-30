import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lectures = defineCollection({
  loader: glob({ pattern: 'lecture-*.md', base: './src/content/lectures' }),
  schema: z.object({
    lectureNumber: z.number().int().min(1).max(10),
    sectionNumber: z.number().int().min(3).max(12),
    slug: z.string().min(1),
    titleAr: z.string().min(1),
    titleEn: z.string().min(1),
    overview: z.string().min(1),
    pdfStartPage: z.number().int().min(1).max(90),
    pdfEndPage: z.number().int().min(1).max(90),
    figuresCount: z.number().int().min(0),
    examplesCount: z.number().int().min(0),
    assignmentsCount: z.number().int().min(0),
    summary: z.array(z.string().min(1)).min(1),
    toc: z.array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        code: z.string(),
      })
    ),
  }),
});

export const collections = { lectures };
