import test from 'node:test';
import assert from 'node:assert/strict';
import { inspect, audit, ORIGIN, unpublishedResearch } from '../scripts/audit-site.mjs';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
const html = (extra = '') => `<html><head><title>Test</title><link rel="canonical" href="${ORIGIN}/"><meta property="og:title" content="Test"><meta property="og:description" content="Test"><meta property="og:url" content="${ORIGIN}/"><meta property="og:image" content="${ORIGIN}/og.png"></head><body><main id="main"><h1>Test</h1>${extra}</main></body></html>`;
const unfinished = ['002-strium-primer', '003-tokenized-securities-stack'].map(id => ({ id, status: 'research' }));
const check = (extra, xml = '') => audit(new Map([['/', inspect(html(extra))]]), new Set(), xml, unfinished);
test('built HTML audit resolves decoded fragments and catches missing ones', () => {
  assert.deepEqual(check('<a href="#main">Skip</a>'), []);
  assert.match(check('<a href="#absent">Broken</a>').join(), /missing fragment/);
  assert.deepEqual(check('<span id="a&b"></span><a href="#a%26b">Anchor</a>'), []);
});
test('built HTML audit rejects missing routes and duplicate IDs', () => {
  assert.match(check('<a href="/absent/">Broken</a>').join(), /missing target/);
  assert.match(check('<div id="main"></div>').join(), /duplicate IDs/);
});
test('built HTML audit blocks unfinished research in feeds as well as routes', () => {
  assert.match(check('', '/research/002-strium-primer/').join(), /unpublished research/);
  assert.match(check('', '/research/003-tokenized-securities-stack/').join(), /unpublished research/);
  assert.match(check('<a href="/research/003-tokenized-securities-stack/">Draft</a>').join(), /unpublished research/);
  const draftPages = new Map([['/research/003-tokenized-securities-stack/', inspect(html())]]);
  assert.match(audit(draftPages, new Set(), '', unfinished).join(), /unpublished research/);
  assert.ok(!audit(draftPages, new Set(), '', []).some(e => e.includes('unpublished research')));
});
test('published research must generate its route while drafts remain excluded', () => {
  const state = [{ id: 'approved-record', status: 'published' }, { id: 'unfinished-record', status: 'drafting' }];
  assert.match(audit(new Map(), new Set(), '', state).join(), /published research missing route/);
  const pages = new Map([['/research/approved-record/', inspect(html())]]);
  assert.ok(!audit(pages, new Set(), '', state).some(e => /published research missing route|unpublished research/.test(e)));
  assert.match(audit(pages, new Set(), '/research/unfinished-record/', state).join(), /unpublished research/);
});
test('research exclusion follows source status and fails closed on invalid metadata', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'el-publication-audit-'));
  try {
    writeFileSync(path.join(dir, 'draft.md'), '---\nstatus: drafting\n---\nDraft');
    writeFileSync(path.join(dir, 'research.md'), '---\nstatus: research\n---\nResearch');
    writeFileSync(path.join(dir, 'live.md'), '---\nstatus: published\n---\nLive');
    assert.deepEqual(unpublishedResearch(dir).sort(), ['draft', 'research']);
    writeFileSync(path.join(dir, 'broken.md'), '---\nstatus: unknown\n---\nBroken');
    assert.throws(() => unpublishedResearch(dir), /unsupported research status/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('built HTML audit checks accessible structure, metadata and unsafe links', () => {
  assert.match(check('<h1>Extra</h1><img src="x"><a href="javascript:alert(1)">Bad</a>').join(), /expected one h1/);
  assert.match(check('<img src="x">').join(), /missing alt/);
  assert.match(check('<a href="javascript:alert(1)">Bad</a>').join(), /unsafe link/);
  const page = inspect(html().replace('rel="canonical"', 'rel="other"'));
  assert.match(audit(new Map([['/', page]]), new Set(), '', []).join(), /wrong canonical/);
});
