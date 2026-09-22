import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const research = await getCollection('research', e => e.data.status === 'published');
  const notes = await getCollection('notes');

  const items = [
    ...research.map(entry => ({
      title: entry.data.title,
      link: `/research/${entry.id}/`,
      pubDate: entry.data.date,
      description: entry.data.summary,
    })),
    ...notes.map(entry => ({
      title: entry.data.title ?? 'Note',
      link: `/notes/${entry.id}/`,
      pubDate: entry.data.date,
      description: entry.body,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'EarlyLayers',
    description: 'EarlyLayers — independent research on Asian onchain capital markets. ELRM research records and daily notes.',
    site: context.site,
    items,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<atom:link href="${new URL('/rss.xml', context.site)}" rel="self" type="application/rss+xml" />`,
  });
}
