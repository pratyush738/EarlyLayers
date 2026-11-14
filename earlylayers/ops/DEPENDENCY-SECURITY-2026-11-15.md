# Dependency security review — 15 November 2026

Baseline: main `5e5979a24e560f157ed4aa0f91ba759a40c0e41a` (PR #28). This is a scoped dependency patch; publication text, dates, draft states and hosting configuration are unchanged.

## Findings and scope

The fresh npm audit returned **2 affected packages: 1 moderate, 1 low; 0 high/critical**. This supersedes the earlier zero-advisory snapshot without changing that historical receipt.

- **Astro 7.4.5 → 7.4.12.** [Maintainer advisory GHSA-r3h5-4585-7x3w](https://github.com/withastro/astro/security/advisories/GHSA-r3h5-4585-7x3w) fixes the image-path check in 7.4.7. Its stated prerequisites include on-demand rendering with `@astrojs/node`. Our configuration builds static pages, has no adapter, and the dependency graph has no `@astrojs/node`; the described production endpoint is absent. npm/GitHub Reviewed classify the finding moderate, while the maintainer page labels it low. We retain npm's moderate classification for this audit rather than silently reconciling the discrepancy. This review does not establish exploitation or a universal security guarantee.
- **fast-xml-parser 5.10.1 → 5.12.1**, through `@astrojs/rss` 4.0.19's existing `^5.5.7` range; no override or new direct dependency. [Maintainer advisory GHSA-474x-hrwr-fgx4](https://github.com/NaturalIntelligence/fast-xml-parser/security/advisories/GHSA-474x-hrwr-fgx4) identifies a low-severity CPU issue with non-default `stopNodes`, fixed in 5.12.0. The installed RSS implementation does not set that option and generates the static feed during build. We did not benchmark or claim a reproduced exploit.

## Compatibility and validation

[Astro 7.4.12 release](https://github.com/withastro/astro/releases/tag/astro%407.4.12) is a patch release. Its registry engine requirement is Node `>=22.23.4`; this project uses Node 24.x (local 24.19.0, npm 11.17.0). The lockfile includes Astro's required transitive graph changes, including p-queue 10 and updated Vite/Markdown components. These are inspected graph changes, not a claim that every transitive version stayed at the same major.

- Clean `npm ci` completed from the committed lockfile candidate; npm audit returned **0 vulnerabilities**. npm reported the existing optional `fsevents` install script as unapproved; the static build succeeded without approving it.
- `npm run build` ran all **16 tests: 16 passed, 0 failed**, built **23 HTML pages**, and passed the built-site audit (internal targets/fragments, IDs, headings, canonical/Open Graph, alt attributes and unpublished-route exclusion).
- Source changes are limited to the package manifest, lockfile and this receipt. No newsletter action, DNS change, domain renewal or public correction is part of this patch.

## Release gates

The exact PR head must receive a READY Vercel preview and browser review before merge. Record preview/build/status receipts and the resulting production SHA in PR discussion and issue #11. Verify public response parity and the unpublished Record 002 route after release. This document records local validation only; it does not pre-claim those later outcomes.

Step 15 remains **Partial**: a dated clean dependency audit is one control, not completion of every technical/operational security requirement. Programme totals remain **5 Verified / 2 Documented / 24 Partial / 24 Open / 5 Conditional = 60**.
