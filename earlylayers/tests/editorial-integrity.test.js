import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (p) => readFileSync(path.join(root, p), 'utf8');
const files = (dir) => readdirSync(path.join(root, dir)).filter((n) => n.endsWith('.md'));
const header = (source) => {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  assert.ok(match, 'Missing YAML frontmatter');
  return match[1];
};
const field = (head, key) => {
  const match = new RegExp('^' + key + ':\\s*(.*)$', 'm').exec(head);
  return match?.[1]?.replace(/^"|"$/g, '');
};
const noteNames = files('src/content/notes');
const recordNames = files('src/content/research');
const records = recordNames.map(name => ({
  name,
  source: load('src/content/research/' + name),
  head: header(load('src/content/research/' + name)),
}));
const published = records.filter(r => field(r.head, 'status') === 'published');

test('every note has a stable real publication date matching its filename', () => {
  for (const name of noteNames) {
    const date = field(header(load('src/content/notes/' + name)), 'date');
    assert.equal(date, name.replace(/\.md$/, ''), name);
    assert.ok(!Number.isNaN(Date.parse(date)), name);
  }
});

test('record IDs, numbers, and states are unique and well formed', () => {
  assert.equal(new Set(recordNames).size, recordNames.length);
  const seen = new Set();
  for (const r of records) {
    const num = Number(field(r.head, 'record'));
    assert.ok(Number.isInteger(num) && num > 0, r.name);
    assert.ok(!seen.has(num), 'Repeated research record ' + num);
    seen.add(num);
    assert.ok(['published', 'research', 'drafting'].includes(field(r.head, 'status')), r.name);
    assert.ok(field(r.head, 'title'), r.name + ': missing title');
    assert.ok(field(r.head, 'date'), r.name + ': missing date metadata');
  }
});

test('published records contain positions and sources; forecasts also require falsifiers and dates', () => {
  for (const r of published) {
    assert.match(r.head, /^position:\s*\|/m, r.name + ': missing signed position');
    const num = Number(field(r.head, 'record'));
    // Record 001 is the founding charter, not a market forecast.
    if (num === 1) continue;
    assert.ok(Number(field(r.head, 'sources')) >= 1, r.name + ': missing primary-source count');
    if (field(r.head, 'position_kind') === 'documentary') {
      continue;
    }
    assert.ok(field(r.head, 'falsification_criteria'), r.name + ': missing testable criteria');
    assert.ok(field(r.head, 'falsification_date'), r.name + ': missing review horizon');
  }
});

test('research routes and feeds filter entries by publication state', () => {
  assert.match(load('src/pages/research/index.astro'), /filter\(r\s*=>\s*isPublished\(r\.entry\)\)/);
  assert.match(load('src/pages/research/\[...id\].astro'), /filter\(\(r\)\s*=>\s*isPublished\(r\.entry\)\)/);
  assert.match(load('src/pages/rss.xml.js'), /filter\(r\s*=>\s*isPublished\(r\.entry\)\)/);
});

test('corrections retain reciprocal record relationships', () => {
  const ids = new Map(records.map(r => [r.name.replace(/\.md$/, ''), r]));
  for (const r of records) {
    const self = r.name.replace(/\.md$/, '');
    const correctedBy = field(r.head, 'corrected_by');
    const supersedes = field(r.head, 'supersedes');
    if (correctedBy) {
      assert.ok(ids.has(correctedBy), r.name + ': correction record missing');
      assert.equal(field(ids.get(correctedBy).head, 'supersedes'), self);
    }
    if (supersedes) {
      assert.ok(ids.has(supersedes), r.name + ': corrected record missing');
      assert.equal(field(ids.get(supersedes).head, 'corrected_by'), self);
    }
  }
});

test('static internal editorial links resolve to a known destination', () => {
  const routes = new Set([
    '/', '/home/', '/notes/', '/research/', '/about/', '/disclosure/', '/subscribe/',
    '/methodology/', '/rss.xml', '/sitemap.xml', '/sitemap-index.xml',
    '/favicon.svg', '/favicon.ico', '/og.png', '/apple-touch-icon.png',
  ]);
  for (const n of noteNames) routes.add('/notes/' + n.replace(/\.md$/, '') + '/');
  for (const r of published) routes.add('/research/' + r.name.replace(/\.md$/, '') + '/');
  const redirectSources = new Set(JSON.parse(load('vercel.json')).redirects.map(r => r.source));
  for (const route of routes) {
    if (route.endsWith('/')) {
      assert.ok(!redirectSources.has(route), route + ': canonical editorial page is hidden by a redirect');
    }
  }
  const sources = [
    ...noteNames.map(n => ['src/content/notes/' + n, load('src/content/notes/' + n)]),
    ...recordNames.map(n => ['src/content/research/' + n, load('src/content/research/' + n)]),
    ...['src/pages/home.astro', 'src/pages/research/index.astro',
      'src/pages/notes/index.astro', 'src/pages/subscribe.astro',
      'src/pages/methodology.astro', 'src/pages/disclosure.astro', 'src/pages/about.astro',
      'src/components/SiteFooter.astro', 'src/components/SiteHeader.astro',
    ].map(p => [p, load(p)]),
  ];
  for (const [name, source] of sources) {
    const matches = [
      ...source.matchAll(/\]\((\/[^)\s]+)\)/g),
      ...source.matchAll(/\bhref=["'](\/[^"'\s]+)["']/g),
    ];
    for (const m of matches) {
      const raw = m[1].split('#')[0].split('?')[0];
      const norm = raw === '/' || /\.[a-z0-9]+$/i.test(raw) ? raw : raw.replace(/\/?$/, '/');
      assert.ok(routes.has(norm), name + ': unresolved internal link ' + m[1]);
    }
  }
});
