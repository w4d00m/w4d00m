import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(),
    ctf: z.string(),
    category: z.enum(['Web', 'Crypto', 'Reverse', 'Pwn', 'Misc']),
    difficulty: z.string().optional(),
    date: z.coerce.date(),
  }),
});

export const collections = { writeups };
