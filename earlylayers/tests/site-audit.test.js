import test from 'node:test';
import assert from 'node:assert/strict';
import { inspect, audit, ORIGIN } from '../scripts/audit-site.mjs';
const html = (extra = '') => `<html><head><title>Test</title><link rel="canonical" href="${ORIGIN}/"><meta property="og:title" content="Test"><meta property="og:description" content="Test"><meta property="og:url" content="${ORIGIN}/"><meta property="og:image" content="${ORIGIN}/og.png"></head><body><main id="main"><h1>Test</h1>${extra}</main></body></html>`;
const check = (extra, xml = '') => audit(new Map([['/', inspect(html(extra))]]), new Set(), xml);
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
});
test('built HTML audit checks accessible structure, metadata and unsafe links', () => {
  assert.match(check('<h1>Extra</h1><img src="x"><a href="javascript:alert(1)">Bad</a>').join(), /expected one h1/);
  assert.match(check('<img src="x">').join(), /missing alt/);
  assert.match(check('<a href="javascript:alert(1)">Bad</a>').join(), /unsafe link/);
  const page = inspect(html().replace('rel="canonical"', 'rel="other"'));
  assert.match(audit(new Map([['/', page]]), new Set()).join(), /wrong canonical/);
});
