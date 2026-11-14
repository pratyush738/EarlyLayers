import { getCollection, type CollectionEntry } from 'astro:content';

export type ResearchEntry = CollectionEntry<'research'>;

export const recordNo = (n: number) => String(n).padStart(3, '0');
export const recordUrl = (r: ResearchEntry) => `/research/${r.id}/`;
export const isPublished = (r: ResearchEntry) => r.data.status === 'published';

const fmt = (opts: Intl.DateTimeFormatOptions) => (d: Date) => new Date(d).toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' });
export const longDate = fmt({ day: 'numeric', month: 'long', year: 'numeric' });
export const shortDate = fmt({ day: 'numeric', month: 'short', year: 'numeric' });
export const isoDate = (d: Date) => new Date(d).toISOString().slice(0, 10);

export const STATUS = {
  published: { label: 'Published', tone: 'live' },
  drafting: { label: 'Drafting', tone: 'revised' },
  research: { label: 'In research', tone: 'neutral' },
} as const;

export const POSITION_STATUS = {
  open: { label: 'Open', tone: 'neutral' },
  held: { label: 'Held', tone: 'live' },
  revised: { label: 'Revised', tone: 'revised' },
  falsified: { label: 'Falsified', tone: 'missed' },
  vindicated: { label: 'Vindicated', tone: 'live' },
} as const;

// Display names for entity slugs. Unknown slugs fall back to the raw value.
const ENTITY_NAMES: Record<string, string> = {
  'sbi-holdings': 'SBI Holdings',
  startale: 'Startale Group',
  odx: 'ODX',
  ondo: 'Ondo Finance',
  strium: 'Strium',
};
export const entityName = (e: string) => ENTITY_NAMES[e] ?? e;

// The one-line summary for lists: the signed short verdict if there is one,
// otherwise the first sentence of the findings summary.
export const oneLine = (r: ResearchEntry) =>
  r.data.position_short ?? r.data.summary.split(/(?<=[.!?])\s+/)[0];

// Date shown in lists: publication date once live, otherwise the stage.
export const listDate = (r: ResearchEntry) =>
  isPublished(r) ? shortDate(r.data.date) : r.data.status === 'drafting' ? 'In progress' : 'Queued';

/**
 * All records, newest publication date first, with correction links resolved.
 * Record numbers break date ties; they do not determine publication chronology.
 * Fails the build if a correction points at a record that does not exist,
 * or if a correction is wired on one side only — a reader landing on the
 * corrected record must always see the correction.
 */
export async function getRecords() {
  const all = (await getCollection('research')).sort((a, b) =>
    b.data.date.valueOf() - a.data.date.valueOf() || b.data.record - a.data.record
  );
  const byId = new Map(all.map((r) => [r.id, r]));

  for (const r of all) {
    for (const field of ['supersedes', 'corrected_by'] as const) {
      const ref = r.data[field];
      if (ref && !byId.has(ref.id)) {
        throw new Error(`Record ${recordNo(r.data.record)} (${r.id}): ${field} points at "${ref.id}", which is not a record.`);
      }
    }
    const s = r.data.supersedes;
    if (s && byId.get(s.id)!.data.corrected_by?.id !== r.id) {
      throw new Error(`Record ${recordNo(r.data.record)} corrects "${s.id}", but "${s.id}" has no matching corrected_by: ${r.id}.`);
    }
    const c = r.data.corrected_by;
    if (c && byId.get(c.id)!.data.supersedes?.id !== r.id) {
      throw new Error(`Record ${recordNo(r.data.record)} is corrected_by "${c.id}", but "${c.id}" has no matching supersedes: ${r.id}.`);
    }
  }

  const resolve = (ref?: { id: string } | null) => (ref ? byId.get(ref.id) : undefined);
  return all.map((r) => ({ entry: r, corrects: resolve(r.data.supersedes), correctedBy: resolve(r.data.corrected_by) }));
}

export type ResolvedRecord = Awaited<ReturnType<typeof getRecords>>[number];
