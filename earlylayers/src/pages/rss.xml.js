import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getRecords, isPublished, recordNo, recordUrl } from '../lib/records';
import { publicationHtml, publicationText, revisionMarkdown } from '../lib/publication.js';

export async function GET(context) {
  const records = (await getRecords()).filter(r => isPublished(r.entry));
  const notes = await getCollection('notes');

  const items = [
    ...records.map(({ entry, correctedBy }) => {
      const link = recordUrl(entry);
      const correction = correctedBy && isPublished(correctedBy)
        ? `**Correction:** This record is corrected by [Record ${recordNo(correctedBy.data.record)}](${recordUrl(correctedBy)}). The original summary follows.\n\n`
        : '';
      const source = correction + revisionMarkdown(entry.data.revisions) + '\n\n' + entry.data.summary;
      return {
        title: entry.data.title, link, pubDate: entry.data.date,
        description: publicationText(source),
        content: publicationHtml(source, new URL(link, context.site)),
      };
    }),
    ...notes.map(entry => {
      const link = `/notes/${entry.id}/`;
      // Updated/corrected context precedes the preserved original in feed readers too.
      const source = revisionMarkdown(entry.data.revisions) + '\n\n' + entry.body;
      return {
        title: entry.data.title ?? 'Note', link, pubDate: entry.data.date,
        description: publicationText(source),
        content: publicationHtml(source, new URL(link, context.site)),
      };
    }),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'EarlyLayers',
    description: 'EarlyLayers — independent research on Asian onchain capital markets. ELRM research records and notes.',
    site: context.site,
    items,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<language>en</language><atom:link href="${new URL('/rss.xml', context.site)}" rel="self" type="application/rss+xml" />`,
  });
}
