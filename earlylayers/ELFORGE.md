# ELFORGE — institutional improvement tracker

Updated 31 October 2026. Treat `done` as verified work only; all other items retain their open status. This file is a working task register, **not** a certification that the whole website has been audited.

| Area | Work item | Status | Verification needed |
| --- | --- | --- | --- |
| Infrastructure | Clear stale Astro content cache before builds | In review | Changed-document rebuild reproduced warning: Astro 5 uses node_modules/.astro/data-store.json as well as .astro. Targeted cleanup passes two local builds; verify preview and production |
| Infrastructure | Attach www redirect to canonical domain | Verified | Vercel 308 + verified; actual browser followed www HTTPS note URL to same apex path on 31 Oct |
| Editorial | Public methodology and format distinctions | Done | PR #10; production 79f8ae5, READY |
| Editorial | Automated metadata/correction/internal-link checks | Done / extending | Original 10 pass; review branch adds 4 tests and generated-HTML route, fragment, metadata and draft-exclusion audit |
| Research | Preserve historical signed positions and correction trail | Guardrail | Ongoing |
| Research | Hong Kong note primary-source quality | In review | Exact HKEX 2026102301619.pdf read; 23 Oct manager signature verified; dated additive revision preserves original. Await preview and production |
| Research | Complete Strium Record 002 | Open | Technical, JV structure, legal permissions, product terms, primary-source browser audit, signed position; keep drafting |
| Research | Build Record 003 comparison | Open | Japan/Korea/Singapore primary-source register; keep research |
| Website | Verify public links, redirects, mobile, accessibility, SEO and performance | Partial | 40 browser route/viewport checks pass; keyboard focus visible. HTTP citations: 27 reachable, The Block 403; reachability is not claim verification. Physical devices, full screen-reader and performance audits open |
| Distribution | Newsletter subscription/delivery and research@ email | Open | Authorized account-level delivery tests; no test emails to unrelated recipients |
| Distribution | Approved EarlyLayers X Manager queue | Read-only verified | Six approved posts 31 Oct–5 Nov at 18:30 IST; ledger and code checked, one attempt/day and $2.50 monthly reserve cap. No queue changes; execution receipts still need future verification |
| Measurement | Qualified readership and institutional demand | Open | Vercel returned 0 tracked visitors/views for its normalized 30 Sep–31 Oct UTC window; instrumentation not established, so no audience-size conclusion |
| Governance | Conflict/holding declaration before each issue | Open | Editor check against public disclosure log |
| Operations | Repeatable release checklist and ongoing status review | In review | Run in a real release and document results |
| Maintenance | Dependency advisories | Open | npm audit reports 10 affected packages (1 critical, 7 high, 1 moderate, 1 low); static output limits runtime exposure but does not resolve build/development risks. Framework major-version migration requires separate validation |

## 31 October evidence and remaining limits

Research source registers for Records 002 and 003 are local internal working documents, outside public content and this public repository. Their publication gates remain open. Neither record's content or status was changed.

Newsletter: live form points to Buttondown's earlylayers endpoint and has a labelled required email input. Connected mailbox has September confirmation/welcome receipts, not current edition-delivery proof. No signup or email was sent. Public mail DNS has Google MX and SPF; no DMARC answer was returned. DKIM selector/signing and current bidirectional delivery remain unverified. Billing remains owner-deferred.

Use `npm run build` for unit tests plus generated-site audit. Run `node scripts/audit-live.mjs https://earlylayers.xyz report.json` for public HTTP QA and `npm run audit:external -- report.json` for GET-only citation reachability. External audits exit 2 if blocked/unresolved; a 200 is explicitly labelled reachable-unreviewed. Review redirect destinations and actual source content separately. Do not publish reports containing private account data.

## Decision rules

- Evidence quality before output volume.
- No changes to published factual content without an appropriate dated revision or correction.
- No release of unfinished research.
- No assumptions about legal registration, newsletter delivery, email receipt or institutional readership.
- Website articles and X posts can cover different subjects; a new article gets its own deliberate X slot within scheduler limits.
- Future items marked `Open` are not presented as completed work.
