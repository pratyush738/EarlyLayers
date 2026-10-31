// GET only. Reachability is not source verification; review final document titles and claims separately.
import { inventory, ORIGIN } from './audit-site.mjs';
import { writeFileSync } from 'node:fs';
const { pages } = inventory();
const urls = [...new Set([...pages.values()].flatMap(p => p.links).filter(raw => /^https?:/.test(raw) && new URL(raw).origin !== ORIGIN))].sort();
const results = [];
async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { 'user-agent': 'EarlyLayers-LinkAudit/1.0' } });
    const contentType = response.headers.get('content-type') || '';
    // Limit response bytes; do not download arbitrary large documents for an HTTP audit.
    const reader = response.body?.getReader(); let text = ''; let size = 0;
    if (reader) { while (size < 262144) { const part = await reader.read(); if (part.done) break; size += part.value.length; if (/html|text/.test(contentType)) text += new TextDecoder().decode(part.value); } await reader.cancel(); }
    const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(text)?.[1]?.replace(/\s+/g, ' ').trim();
    const challenge = /just a moment|access denied|captcha|request rejected/i.test(title || '');
    return { url, finalUrl: response.url, status: response.status, contentType, title, result: challenge || [401,403,429].includes(response.status) ? 'blocked' : response.ok ? 'reachable-unreviewed' : 'http-error' };
  } catch (error) { return { url, result: 'unresolved', error: error.message }; }
  finally { clearTimeout(timer); }
}
for (let offset = 0; offset < urls.length; offset += 4) results.push(...await Promise.all(urls.slice(offset, offset + 4).map(check)));
const report = { inspectedAt: new Date().toISOString(), scope: 'External links in generated public HTML; GET reachability only, not claim verification', results };
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
if (results.some(r => r.result !== 'reachable-unreviewed')) process.exitCode = 2;
