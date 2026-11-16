// Builds fictional correction states in a disposable project, never in src/public.
// Usage: node ops/exercises/correction-2026-11-17/run.mjs /absolute/local/output
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { Parser } from 'htmlparser2';

const fixtureDir = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(fixtureDir, '../../..');
const out = process.argv[2];
assert.ok(out && path.isAbsolute(out), 'Pass an absolute local output folder');
assert.ok(!path.resolve(out).startsWith(project + path.sep), 'Outputs must remain outside the production checkout');
assert.ok(!existsSync(out), 'Choose a new output folder to preserve earlier evidence');
const startedAt = new Date().toISOString();
const hash = text => createHash('sha256').update(text).digest('hex');
function treeHashes(dir) {
  return Object.fromEntries(readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter(e => e.isFile()).map(e => {
      const full = path.join(e.parentPath, e.name);
      return [path.relative(project, full), hash(readFileSync(full))];
    }).sort(([a], [b]) => a.localeCompare(b)));
}
const before = treeHashes(path.join(project, 'src'));
const sandbox = mkdtempSync(path.join(tmpdir(), 'earlylayers-correction-exercise-'));
for (const name of ['src', 'public', 'scripts', 'tests', 'astro.config.mjs', 'package.json', 'vercel.json']) {
  cpSync(path.join(project, name), path.join(sandbox, name), { recursive: true });
}
symlinkSync(path.join(project, 'node_modules'), path.join(sandbox, 'node_modules'), 'dir');
mkdirSync(out, { recursive: true });
const content = path.join(sandbox, 'src/content/research');
const originalId = '999-exercise-only-original';
const correctionId = '998-exercise-only-correction';
const originalRoute = `/research/${originalId}/`;
const correctionRoute = `/research/${correctionId}/`;
const checks = [], builds = [];
function check(label, condition) { assert.ok(condition, label); checks.push({ label, passed: true }); }
function textOf(html) {
  let text = '';
  new Parser({ ontext(t) { text += t; } }, { decodeEntities: true }).end(html);
  return text.replace(/\s+/g, ' ').trim();
}
function built(stage, id) { return readFileSync(path.join(out, stage, 'research', id, 'index.html'), 'utf8'); }
function rssItem(stage, id) {
  const xml = readFileSync(path.join(out, stage, 'rss.xml'), 'utf8');
  return (xml.match(/<item>[\s\S]*?<\/item>/g) || []).find(item => item.includes(`/research/${id}/`)) || '';
}
function build(stage, expectedFailure = false) {
  rmSync(path.join(sandbox, '.astro'), { recursive: true, force: true });
  const start = new Date();
  const r = spawnSync('npm', ['run', 'build'], { cwd: sandbox, encoding: 'utf8', timeout: 180000 });
  const log = (r.stdout || '') + (r.stderr || '');
  writeFileSync(path.join(out, `${stage}-build.log`), log);
  const testPasses = Number(/(?:# |ℹ )pass\s+(\d+)/.exec(log)?.[1]);
  const testFailures = Number(/(?:# |ℹ )fail\s+(\d+)/.exec(log)?.[1]);
  if (expectedFailure) {
    check('Linked unpublished exercise references fail closed in prebuild', r.status !== 0 && testPasses === 15 && testFailures === 1 && /unresolved internal link \/research\/(998|999)-exercise-only-/.test(log));
    builds.push({ stage, startedAt: start.toISOString(), finishedAt: new Date().toISOString(), elapsedMs: Date.now() - start.valueOf(), outcome: 'expected prebuild rejection; no output accepted', testPasses, testFailures });
    return;
  }
  assert.equal(r.status, 0, `${stage}: build/tests/site audit failed; inspect log`);
  assert.equal(testPasses, 16, `${stage}: expected full 16-test result`);
  assert.equal(testFailures, 0, `${stage}: unexpected test failure`);
  cpSync(path.join(sandbox, 'dist'), path.join(out, stage), { recursive: true });
  builds.push({ stage, startedAt: start.toISOString(), finishedAt: new Date().toISOString(), elapsedMs: Date.now() - start.valueOf(), testPasses, testFailures, auditedPages: Number(/Built-site audit passed: (\d+)/.exec(log)?.[1]), outputDigest: hash(readFileSync(path.join(out, stage, 'rss.xml'))) });
}

writeFileSync(path.join(content, `${originalId}.md`), readFileSync(path.join(fixtureDir, 'original.md')));
build('baseline');
const baseline = built('baseline', originalId);
check('Baseline has the deliberate fictional error', textOf(baseline).includes('Cash and security transfer settle atomically'));
check('Baseline explicitly marked exercise only', textOf(baseline).includes('NEVER PUBLISH OR EMAIL'));
check('Baseline publication metadata is 1 November', baseline.includes('property="article:published_time" content="2026-11-01'));
const baselinePubDate = /<pubDate>(.*?)<\/pubDate>/.exec(rssItem('baseline', originalId))?.[1];
check('Baseline RSS publication date captured', !!baselinePubDate);

const correctedOriginal = readFileSync(path.join(fixtureDir, 'corrected-original.md'), 'utf8');
const correction = readFileSync(path.join(fixtureDir, 'correction.md'), 'utf8');
writeFileSync(path.join(content, `${originalId}.md`), correctedOriginal);
writeFileSync(path.join(content, `${correctionId}.md`), correction);
build('corrected');
const corrected = built('corrected', originalId), replacement = built('corrected', correctionId);
const correctedText = textOf(corrected), replacementText = textOf(replacement);
check('Original publication metadata unchanged', corrected.includes('property="article:published_time" content="2026-11-01'));
check('Separate modified metadata is 17 November', corrected.includes('property="article:modified_time" content="2026-11-17'));
check('Dated correction notice visible', correctedText.includes('Correction, 17 November 2026:'));
check('Original erroneous claim preserved as history', correctedText.includes('Cash and security transfer settle atomically'));
check('Original signed position preserved verbatim', correctedText.includes('deliberately erroneous original position. The fictional market'));
check('Original links to correction', corrected.includes(`href="${correctionRoute}"`));
check('Correction links back to original', replacement.includes(`href="${originalRoute}"`));
check('Corrected conclusion is explicit', replacementText.includes('I withdraw the original atomic-settlement conclusion'));
check('No fabricated execution evidence', replacementText.includes('neither an actual successful settlement nor a failed one'));
check('Notification requires separate exact approval', replacementText.includes('separate approval of the exact finished text and audience'));
check('Original RSS pubDate stable', /<pubDate>(.*?)<\/pubDate>/.exec(rssItem('corrected', originalId))?.[1] === baselinePubDate);
check('Original RSS includes correction context', textOf(rssItem('corrected', originalId)).includes('Correction:'));
check('Original RSS links to correction absolutely', rssItem('corrected', originalId).includes(`https://earlylayers.xyz${correctionRoute}`));
check('Correction RSS preserves new correct summary', textOf(rssItem('corrected', correctionId)).includes('subsequent securities delivery after cash confirmation'));
check('Citation retains original date and separate update', correctedText.includes('Published 1 November 2026. Updated 17 November 2026.'));
const index = readFileSync(path.join(out, 'corrected/research/index.html'), 'utf8');
check('Index exposes both linked records', index.includes(originalRoute) && index.includes(correctionRoute));
check('Index orders correction by its new publication date', index.indexOf(`href="${correctionRoute}"`) < index.indexOf(`href="${originalRoute}"`));
check('Sitemap includes both reviewed fictional routes in isolated build only', readFileSync(path.join(out, 'corrected/sitemap-0.xml'), 'utf8').includes(originalRoute) && readFileSync(path.join(out, 'corrected/sitemap-0.xml'), 'utf8').includes(correctionRoute));

const availabilityNote = 'EXERCISE ONLY: A simulated later source access failure does not establish withdrawal, contradiction or failed settlement. The previously inspected synthetic excerpt is preserved as authored fixture evidence; no newly verified remote access or permission to copy third-party documents is claimed.';
const unavailable = correction.replace('status: published', `revisions:\n  - date: 2026-11-17\n    kind: Update\n    text: ${JSON.stringify(availabilityNote)}\nstatus: published`);
writeFileSync(path.join(content, `${correctionId}.md`), unavailable);
build('source-unavailable');
check('Availability note accurately limits access claim', textOf(built('source-unavailable', correctionId)).includes(availabilityNote));
check('Earlier correction trace remains visible', textOf(built('source-unavailable', originalId)).includes('Correction, 17 November 2026:'));
check('Availability note reaches RSS', textOf(rssItem('source-unavailable', correctionId)).includes('simulated later source access failure'));

for (const [id, source] of [[originalId, correctedOriginal], [correctionId, unavailable]]) {
  writeFileSync(path.join(content, `${id}.md`), source.replace('status: published', 'status: drafting'));
}
build('draft-linked-negative', true);
// Preserve plain draft-to-draft references without pretending they are public URLs.
for (const [id, source] of [[originalId, correctedOriginal], [correctionId, unavailable]]) {
  const draft = source.replace('status: published', 'status: drafting')
    .replace(/\[([^\]]+)\]\(\/research\/(?:998-exercise-only-correction|999-exercise-only-original)\/\)/g, '$1 (unpublished exercise reference)');
  writeFileSync(path.join(content, `${id}.md`), draft);
}
build('draft-exclusion');
for (const id of [originalId, correctionId]) {
  check(`Draft route absent: ${id}`, !existsSync(path.join(out, 'draft-exclusion/research', id, 'index.html')));
  for (const file of ['home/index.html', 'research/index.html', 'rss.xml', 'sitemap-0.xml']) {
    check(`Draft excluded from ${file}: ${id}`, !readFileSync(path.join(out, 'draft-exclusion', file), 'utf8').includes(`/research/${id}/`));
  }
}
check('Real source tree unchanged by all exercise builds', JSON.stringify(treeHashes(path.join(project, 'src'))) === JSON.stringify(before));
const finishedAt = new Date().toISOString();
writeFileSync(path.join(out, 'receipt.json'), JSON.stringify({ exercise: 'EL-EX-20261117-01', startedAt, finishedAt, builds, checks, checkCount: checks.length, unexpectedFailures: 0, expectedNegativeBuilds: 1, sourceTreeBefore: before, sourceTreeAfter: treeHashes(path.join(project, 'src')), sandbox, outputs: out, sourceHash: hash(readFileSync(path.join(fixtureDir, 'source.txt'))), limits: ['Fictional, isolated exercise only; never deployed or emailed', 'Build elapsed times are not incident response or recovery times', 'Owner delegated editorial judgment; no independent owner diagnosis/reviewer sign-off claimed', 'Actual provider recovery and remaining incident exercise gates stay open'] }, null, 2) + '\n');
console.log(JSON.stringify({ exercise: 'EL-EX-20261117-01', builds, checkCount: checks.length, unexpectedFailures: 0, expectedNegativeBuilds: 1, receipt: path.join(out, 'receipt.json') }, null, 2));
