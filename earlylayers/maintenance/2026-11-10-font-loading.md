# Font loading — 10 November 2026

Scope: fix the font-loading path behind finding **22-F1**, without changing research text, signed positions, dates, links or typeface choices. Baseline: main `1b8ae756647753fdcb2ba1d20153a3504bfa5bd3`; the dated [performance baseline](../ops/PERFORMANCE-BASELINE-2026-11-10.md) records article desktop CLS **0.126, 0.126, 0**, with PageSpeed identifying a paragraph and web-font resources.

## Change

Serve the same 34 WOFF2 assets from the site, retaining all 52 face descriptors, weights/styles and language subsets supplied for the existing four families. Font bytes are unmodified; source URLs, hashes and licence provenance are in [FONT-ASSETS.json](../ops/FONT-ASSETS.json). Four upstream OFL notices and copyright statements are included under `/font-licenses/`. This is scoped font-source/licence evidence, not legal clearance for all research or providers.

Definitions are part of the initial local CSS instead of a delayed Google Fonts stylesheet. Four shared Latin faces are preloaded (115,156 bytes total). `font-display: optional` bounds loading: if a face is not ready in time, the browser can retain the existing readable fallback for that navigation. A later/cache-warm navigation can use the custom face. Preserve this tradeoff in review; do not promise identical font selection on every cold/slow connection.

Remove the Google Fonts stylesheet/preconnect/onload path. Font delivery no longer requires requests to the Google Fonts CSS/font hosts from this layout; other external links, subscriber providers and platform logging are separate. Retain all existing local fallback adjustments. Content-hashed WOFF2 filenames use a dedicated `/fonts/` cache rule; existing security headers and redirects remain unchanged. Licence text lives outside that immutable-cache path.

## Review gates

- [x] All 34 downloaded font-byte hashes checked; all 52 source face declarations preserved except their local URL replacement. Original families, weights, styles and unicode ranges retained.
- [x] Upstream notices state SIL OFL 1.1; notices included with unmodified font assets. No standalone font sale, modification or endorsement assertion.
- [x] Clean install; 16 existing tests passed, 22-page built-site audit passed. All 22 pages retain body text, anchors, headings, image attributes, metadata and canonical/alternate links; all 34 built font hashes match provenance. 69 generated public files.
- [ ] Exact-head protected-preview responsive/keyboard/visual audit and local font-resource/header checks. Preserve draft Record 002 exclusion.
- [ ] Controlled release verification and repeated public PageSpeed observations: article desktop at least three comparable runs, plus home/subscription and mobile coverage. Keep all results and field-data limits.

A successful build or plausible font policy is not proof of reduced CLS. Current release/benchmark status and any rollback receipts belong in [issue #11](https://github.com/pratyush738/EarlyLayers/issues/11); this file records the proposed change and pre-release gates without inventing later outcomes. Original baseline reports remain dated history. No field-CWV, real-device, OS reduced-motion, full accessibility or privacy-compliance certification is made.

## Sources and rollback

[Google web-font guidance](https://web.dev/learn/performance/optimize-web-fonts) describes early discovery, careful preloading and self-hosting. [Chrome optional-font guidance](https://web.dev/articles/preload-optional-fonts) describes preloaded optional-font behaviour; actual browser/release observations still govern this change.

Rollback is a reviewed revert of this isolated font delivery/cache change. Do not delete the old release or rewrite signed research. Keep the prior baseline and new results, verify the exact intended production commit and affected pages, and record the outcome. No domain, paid plan, account, newsletter or X-schedule action is authorized by this change.
