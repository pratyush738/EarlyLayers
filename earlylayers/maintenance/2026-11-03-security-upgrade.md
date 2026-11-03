# Security maintenance — 3 November 2026

Base inspected against GitHub main and Vercel production: `b586ed79171165695c526611c6f90e2e7ed36543`.

The existing lockfile reports 10 affected packages (1 critical, 7 high, 1 moderate, 1 low): Astro, devalue, esbuild, js-yaml, sharp, smol-toml, svgo, Vite, Zod and zod-to-ts. Static hosting reduces runtime exposure; it does not remove build/development risks.

## Compatibility decision

Pin Astro 7.4.5 and sitemap 3.7.4, regenerate the lockfile without forced overrides, and require Node 24.x to match the configured Vercel runtime. Official migration guidance reviewed: [v6](https://docs.astro.build/en/guides/upgrade-to/v6/) and [v7](https://docs.astro.build/en/guides/upgrade-to/v7/). Review covered Vite changes, Zod 4, content loaders, compiler, Markdown and whitespace defaults. No server adapter, legacy content collection, custom Markdown plugin, database or removed transition helper is used. Import Zod from `astro/zod`, use the custom issue code directly and preserve previous inline spacing with `compressHTML: true`.

## Local verification

- Clean `npm ci`, audit and build using Node 24.22.1: zero reported vulnerabilities; 14 tests passed, zero failed; 21 pages; built-site audit passed.
- Compared all 21 HTML files with the baseline: same normalized block text, heading IDs/text, link destinations/text, table cells and metadata. Markdown source and signed positions unchanged.
- Real Astro build with Record 002 temporarily set to published without a signed position: fails with the expected publication guard. Original file restored; clean build passes. Drafts remain excluded from generated routes/RSS/sitemap.
- Production HTTP baseline: 27 expected responses, zero errors. External GET audit: 27/28 reachable; The Block returns a 403 challenge. Reachability is not claim verification.
- npm 11 emits an allowScripts advisory for optional macOS fsevents; no scripts were blindly approved. Clean install/build succeeded. Recheck platform-specific installation in Vercel preview.

## Release gates

Do not infer browser compatibility from a build. Inspect exact-head Vercel preview build logs, visual layout, keyboard focus, zoom and reduced motion; recheck GitHub main/head and checks before merging. Verify production after merge. Rollback: revert this maintenance commit through a reviewed PR; do not deploy the vulnerable baseline merely to clear an unrelated content problem.

No research publication, historical correction, subscription send, X schedule change, billing or analytics instrumentation is part of this change. Research/editorial, delivery and audience gates remain in issue #11.
