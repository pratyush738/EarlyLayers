import { Parser } from 'htmlparser2';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const ORIGIN = 'https://earlylayers.xyz';
export function inspect(html) {
  const data = { ids: [], links: [], images: [], titles: 0, h1: 0, main: 0, canonical: [], og: {}, noindex: false };
  new Parser({ onopentag(name, a) {
    if (a.id) data.ids.push(a.id);
    if (name === 'title') data.titles++;
    if (name === 'h1') data.h1++;
    if (name === 'main') data.main++;
    if (name === 'img') data.images.push(a);
    if (name === 'a' && a.href) data.links.push(a.href);
    if (name === 'link' && a.href && /^(canonical|alternate|sitemap|icon|apple-touch-icon)$/.test(a.rel)) data.links.push(a.href);
    if (name === 'link' && a.rel === 'canonical') data.canonical.push(a.href);
    if (name === 'meta' && a.property?.startsWith('og:')) data.og[a.property] = a.content;
    if (name === 'meta' && a.name === 'robots' && /noindex/.test(a.content)) data.noindex = true;
  } }, { decodeEntities: true }).end(html);
  return data;
}

export function researchStates(dir = new URL('../src/content/research/', import.meta.url)) {
  return readdirSync(dir).filter(name => name.endsWith('.md')).map(name => {
    const source = readFileSync(new URL(name, typeof dir === 'string' ? pathToFileURL(path.resolve(dir) + path.sep) : dir), 'utf8');
    const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)?.[1];
    const status = /^status:\s*(published|drafting|research)\s*$/m.exec(header ?? '')?.[1];
    if (!status) throw new Error(`${name}: missing or unsupported research status`);
    return { id: name.replace(/\.md$/, ''), status };
  });
}

export function unpublishedResearch(dir) {
  return researchStates(dir).filter(r => r.status !== 'published').map(r => r.id);
}

export function audit(pages, assets, xml = '', research = researchStates()) {
  const errors = [];
  for (const [route, page] of pages) {
    const fail = message => errors.push(`${route}: ${message}`);
    for (const key of ['titles', 'h1', 'main']) if (page[key] !== 1) fail(`expected one ${key}, found ${page[key]}`);
    if (new Set(page.ids).size !== page.ids.length) fail('duplicate IDs');
    if (page.images.some(a => !Object.hasOwn(a, 'alt'))) fail('image missing alt');
    if (!page.noindex && (page.canonical.length !== 1 || page.canonical[0] !== ORIGIN + route)) fail('wrong canonical');
    if (!page.og['og:title'] || !page.og['og:description'] || (!page.noindex && page.og['og:url'] !== ORIGIN + route) || !page.og['og:image']) fail('missing/wrong OG metadata');
    for (const raw of page.links) {
      let url;
      try { url = new URL(raw, ORIGIN + route); } catch { fail(`invalid URL ${raw}`); continue; }
      if (!['https:', 'http:', 'mailto:'].includes(url.protocol)) { fail(`unsafe link ${raw}`); continue; }
      if (url.origin !== ORIGIN) continue;
      const target = url.pathname === '/sitemap.xml' ? '/sitemap-index.xml' : url.pathname;
      if (!pages.has(target) && !assets.has(target)) { fail(`missing target ${raw}`); continue; }
      // Text fragments do not refer to an element ID.
      const fragment = url.hash.slice(1).split(':~:text=')[0];
      if (fragment && pages.has(target)) {
        try { if (!pages.get(target).ids.includes(decodeURIComponent(fragment))) fail(`missing fragment ${raw}`); }
        catch { fail(`invalid fragment ${raw}`); }
      }
    }
  }
  const exposed = [...pages.keys()].join('\n') + xml + [...pages.values()].flatMap(p => p.links).join('\n');
  for (const { id, status } of research) {
    if (status === 'published') {
      if (!pages.has(`/research/${id}/`)) errors.push(`published research missing route: ${id}`);
    } else if (exposed.includes('/research/' + id)) {
      errors.push(`unpublished research exposed in routes, links, sitemap or RSS: ${id}`);
    }
  }
  return errors;
}

export function inventory(dir = 'dist') {
  if (!existsSync(dir)) throw new Error('Build first: dist is missing');
  const files = readdirSync(dir, { recursive: true }).filter(f => !f.endsWith(path.sep));
  const pages = new Map(); const assets = new Set(); let xml = '';
  for (const file of files) {
    const full = path.join(dir, file);
    if (!/\.[a-z0-9]+$/i.test(file)) continue;
    const route = '/' + file.split(path.sep).join('/').replace(/index\.html$/, '');
    if (file.endsWith('.html')) pages.set(route, inspect(readFileSync(full, 'utf8')));
    else assets.add(route);
    if (file.endsWith('.xml')) xml += readFileSync(full, 'utf8');
  }
  return { pages, assets, xml };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { pages, assets, xml } = inventory(process.argv[2]);
  const errors = audit(pages, assets, xml);
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
  else console.log(`Built-site audit passed: ${pages.size} HTML pages; internal targets/fragments, IDs, headings, canonical/OG, alt attributes, unpublished-route exclusion.`);
}
