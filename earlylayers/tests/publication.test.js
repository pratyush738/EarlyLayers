import test from 'node:test';
import assert from 'node:assert/strict';
import { publicationHtml, publicationText, revisionMarkdown, lastUpdated } from '../src/lib/publication.js';

test('feed links retain their destination outside the website', () => {
  const html = publicationHtml('[Record](/research/005/#correction) [Section](#sources) [Sibling](../2026-08-04/)', 'https://earlylayers.xyz/notes/2026-10-29/');
  assert.ok(html.includes('href="https://earlylayers.xyz/research/005/#correction"'));
  assert.ok(html.includes('href="https://earlylayers.xyz/notes/2026-10-29/#sources"'));
  assert.ok(html.includes('href="https://earlylayers.xyz/notes/2026-08-04/"'));
});

test('rendered content cannot introduce executable markup or unsafe links', () => {
  const html = publicationHtml('<script>alert(1)</script> [bad](javascript:alert(1)) ![x](x "onerror=alert(1)")', 'https://earlylayers.xyz/');
  assert.doesNotMatch(html, /<script|<img|href="javascript:|\sonerror=/i);
  assert.match(publicationHtml('**Correction:** [Read](/notes/)'), /<strong>Correction:<\/strong>/);
});

test('plain descriptions keep readable words without Markdown or entity escapes', () => {
  assert.equal(publicationText('**Correction:** [SBI &amp; Startale](/source) uses `JPYSC`.\n\nNext paragraph.'), 'Correction: SBI & Startale uses JPYSC. Next paragraph.');
});

test('revision dates do not replace the publication date', () => {
  const entry = { data: { date: new Date('2026-08-04'), revisions: [
    { date: new Date('2026-10-29'), kind: 'Revision', text: 'History clarified.' },
    { date: new Date('2026-09-26'), kind: 'Correction', text: 'Notice added.' },
  ] } };
  assert.equal(lastUpdated(entry).toISOString().slice(0, 10), '2026-10-29');
  assert.equal(entry.data.date.toISOString().slice(0, 10), '2026-08-04');
  assert.ok(revisionMarkdown(entry.data.revisions).startsWith('**Revision, 29 October 2026:**'));
  assert.equal(lastUpdated({ data: {} }), undefined);
});
