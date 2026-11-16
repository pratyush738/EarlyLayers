# Fictional correction exercise

**EXERCISE ONLY — NEVER PUBLISH OR EMAIL.** These source fixtures belong outside public content. Record numbers 998/999 and North Harbour Test Market are invented solely to test the existing editorial pipeline; they are not additions to EarlyLayers coverage.

From the `earlylayers` application directory with its existing dependencies installed, run:

```sh
node ops/exercises/correction-2026-11-17/run.mjs /absolute/new/local/output-folder
```

The output folder must be new and outside the production checkout. The runner creates a disposable OS-temporary application copy, uses the existing dependency directory and full build/test/audit pipeline, and retains local stage outputs/logs plus `receipt.json`. It never writes to real `src` or `public`, deploys, creates provider drafts, imports subscribers or sends messages. Do not copy its generated site into production.

Stages: deliberately wrong original → linked dated correction → simulated source-access failure → expected build rejection of public-style links to drafts → corrected unpublished references and verified exclusion. A 37-check final receipt is linked in [the dated exercise report](../../APPLIED-CORRECTION-EXERCISE-2026-11-17.md). The historical build timestamps are observations, not future scheduling instructions.
