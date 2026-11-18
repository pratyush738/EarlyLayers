# Dependency and external-gate review - 18 November 2026

Owner: Pratyush Ranjan. Repository baseline: `5a0f703d497d6e51add88301d80677dc5ae580f5`. This is an internal review receipt, not a remediation or a production release. [Security follow-up #38](https://github.com/pratyush738/EarlyLayers/issues/38) remains open; programme step 15 remains Partial.

## New dependency finding

Fresh `npm audit --json` reports **10 high / 0 critical** affected package entries. They trace to one advisory: [GHSA-fc5q-39xc-vjpf / CVE-2026-112366](https://github.com/advisories/GHSA-fc5q-39xc-vjpf), repeated-extglob ReDoS in picomatch. This replaces the 15 November zero-finding result for current status, while preserving that dated historical observation.

The installed tree contains picomatch 4.0.7 through Astro/Vite/tinyglobby/fdir/internal-helpers and 2.3.2 through unstorage/anymatch. The reviewed advisory, updated 17 November, lists affected versions <=4.0.7 and no patched release. npm registry inspection returns latest picomatch 4.0.7; an explicit 4.0.8 query returns E404. Astro latest is 7.4.12, matching the application; Node 24.19.0 satisfies its >=22.23.4 engine.

npm suggests Astro 5.3.0 as a major change. That suggestion has not been demonstrated to cure the vulnerability or preserve compatibility; it was not applied. No dependency override, fork, downgrade or arbitrary upstream branch was installed. The advisory-linked [upstream PR #194](https://github.com/micromatch/picomatch/pull/194) is open and explicitly disclaims being a security fix; its existence is not a patched-release receipt.

## Bounded exposure review

- The current local build explicitly reports `output: static`; the application config has no adapter.
- Both content-loader globs are fixed repository literals in `src/content.config.ts`.
- Scoped application-source review found no user-supplied glob HTTP endpoint. This is not a whole-provider or third-party-tooling reachability audit.
- The inspected `dist` contains no `.js`, `.mjs` or `.cjs` files. Static HTML can still contain inline client scripts; this finding does not claim otherwise.
- This bounds the apparent public-serving path for this local build. It does not remove the vulnerable build dependency, prove the complete deployed configuration, or establish the safety of dev/preview servers and future code or configuration.

**Actual checks:** 16 tests pass, zero fail; full build and 23-page site audit pass. Audit still reports 10 high findings. Tests passing is not evidence that the advisory has been remediated. No exploit test or traffic was run against production.

## Operating decision and exit gates

Keep the finding visible; do not force a downgrade merely to change the audit count. Keep build inputs and glob configuration within reviewed repository control; reassess immediately if externally supplied patterns or server execution are introduced. Owner/editor handling review remains open, rather than silently accepting the risk.

At the next dependency/release review, check the official registry and advisory for an actual patch or corrected scope. This is a recorded watch item, not a background monitor or reminder. When a valid fix exists: isolate a review PR, fresh install and audit, inspect the dependency paths, run full tests/build, then inspect the exact Vercel preview and browser/live-link behaviour before any production merge. Close #38 only with an evidenced resolution and release receipt. A safe tested mitigation may require a separate review if no release becomes available.

## External replies checked, no additional mail sent

The Gmail connector returned reauthentication required. An existing browser session verified the research@earlylayers.xyz account. An all-folder search after 14 November, excluding mail from research@ and restricted to Spice Route Legal's domain, the exact reviewer address and Vercel's domain returned no matching incoming results. Private screenshot and DOM receipts are retained locally. This does not prove recipient delivery or rule out replies from other sender addresses. No resend, follow-up, account change or connection permission change was made.

The 17 November two-message approval is exhausted. [Actual send receipt](https://github.com/pratyush738/EarlyLayers/issues/11#issuecomment-6956487338). Candidate scope, assignment conflicts, fees, appointment, written counsel assessment and independent review remain open.

## Research follow-through

[Record 002 source review](research/record-002-followup-2026-11-18.md) records a changed recruiting-page presentation and continued evidence limits. PR #15 remains draft/unmerged at `fa781cd7debedc7de581ae7f0ab6a59aa5676aac`. That review does not establish a deployment or publication clearance.

Public site source, dependencies and signed research remain unchanged. LinkedIn is deferred at the owner's request. No newsletter, X queue/schedule, domain/DNS, licence, payment or production change. Counts remain **7 Verified / 2 Documented / 22 Partial / 24 Open / 5 Conditional = 60**.
