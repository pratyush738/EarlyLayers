import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Keep publication dates stable. Revisions record when readers were told what changed.
const revisions = z.array(z.object({
  date: z.coerce.date(),
  kind: z.enum(['Update', 'Correction', 'Revision']),
  text: z.string().min(1), // Markdown; rendered on the page and in RSS.
})).default([]);

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z
    .object({
      record: z.number().int().positive(),   // 1, 2, 3 — displayed as "Record 001"
      title: z.string(),
      subject: z.string(),                   // entity or theme under examination
      date: z.coerce.date(),
      revisions,
      status: z.enum(['published', 'drafting', 'research']),
      summary: z.string(),                   // one-paragraph findings summary
      sources: z.number().optional(),        // count of primary sources read
      position: z.string().optional(),       // your thesis. Omit while status is not published.
      position_kind: z.enum(['forecast', 'documentary']).optional(), // existing analytical records default to forecast

      // --- v2 extensions. All optional: existing records validate without them. ---
      gaps: z.array(z.number().int().min(1).max(10)).optional(),   // which of the ten structural gaps; stored, not rendered yet
      entities: z.array(z.string()).optional(),                     // slugs or names, shown in the metadata strip
      position_short: z.string().optional(),                        // one-line verdict for lists
      falsification_date: z.coerce.date().optional(),               // the date the position settles on
      falsification_criteria: z.string().optional(),                // what would prove the position wrong
      position_status: z.enum(['open', 'held', 'revised', 'falsified', 'vindicated']).optional(),
      supersedes: reference('research').nullable().optional(),      // a record this one corrects
      corrected_by: reference('research').nullable().optional(),    // a later record that corrects this one
    })
    .superRefine((d, ctx) => {
      // The house rule: nothing publishes without a signed position.
      if (d.status === 'published' && !d.position?.trim()) {
        ctx.addIssue({
          code: 'custom',
          path: ['position'],
          message: 'A record with status: published must carry a signed position. Add `position:` or set status back to drafting.',
        });
      }
    }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string().optional(),
    revisions,
  }),
});

export const collections = { research, notes };
