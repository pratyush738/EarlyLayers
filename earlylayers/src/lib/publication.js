import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';

const markdown = new MarkdownIt({ html: false, linkify: true });
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

export const lastUpdated = (entry) => entry.data.revisions?.length
  ? new Date(Math.max(...entry.data.revisions.map(r => new Date(r.date).valueOf())))
  : undefined;

export const revisionMarkdown = (revisions = []) => [...revisions]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .map(r => `**${r.kind}, ${dateFormat.format(new Date(r.date))}:** ${r.text}`)
  .join('\n\n');

// The base is the article URL, so root-relative links and fragment links work in readers.
export function publicationHtml(source, base) {
  return sanitizeHtml(markdown.render(source ?? ''), {
    allowedTags: sanitizeHtml.defaults.allowedTags,
    allowedSchemes: ['https', 'http', 'mailto'],
    transformTags: {
      a(tagName, attribs) {
        if (attribs.href && base) {
          try { attribs.href = new URL(attribs.href, base).href; }
          catch { delete attribs.href; }
        }
        return { tagName, attribs };
      },
    },
  });
}

// Markdown tokens give a plain-text excerpt without leaking link syntax or HTML.
export function publicationText(source) {
  const read = tokens => tokens.map(token => {
    if (token.children) return read(token.children);
    if (['text', 'code_inline', 'code_block', 'fence'].includes(token.type)) return token.content;
    if (token.type === 'image') return token.content;
    return token.block || token.type.endsWith('break') ? ' ' : '';
  }).join('');
  return read(markdown.parse(source ?? '', {})).replace(/\s+/g, ' ').trim();
}
