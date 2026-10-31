// Read-only public HTTP smoke test. Protected previews should use authenticated Vercel access.
import { inventory, inspect, audit, ORIGIN } from './audit-site.mjs';
import { writeFileSync } from 'node:fs';
const base = new URL(process.argv[2] || ORIGIN);
if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash || base.pathname !== '/') throw new Error('Pass a bare HTTPS origin');
const { pages, assets } = inventory(); const results = []; const actual = new Map();
async function get(route, expected = 200) {
  try {
    const r = await fetch(new URL(route, base), { signal: AbortSignal.timeout(20000) });
    const text = await r.text();
    results.push({ route, status: r.status, expected, finalUrl: r.url });
    if (pages.has(route) && expected === 200 && r.ok) actual.set(route, inspect(text));
    return text;
  } catch (error) { results.push({ route, expected, error: error.message }); return ''; }
}
const routes = [...pages.keys()].filter(p => p !== '/404.html');
for (let i = 0; i < routes.length; i += 4) await Promise.all(routes.slice(i, i + 4).map(p => get(p)));
let xml = '';
for (const p of ['/rss.xml','/sitemap-index.xml','/sitemap-0.xml']) xml += await get(p);
await get('/og.png');
await get('/elforge-intentionally-missing/', 404);
await get('/research/002-strium-primer/', 404);
await get('/research/003-tokenized-securities-stack/', 404);
const errors = [...results.filter(r => r.status !== r.expected).map(r => `${r.route}: ${r.error || r.status}, expected ${r.expected}`), ...audit(actual, assets, xml)];
const report = { inspectedAt: new Date().toISOString(), origin: base.origin, results, errors };
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exitCode = 1;
