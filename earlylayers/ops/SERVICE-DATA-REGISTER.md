# ELFORGE service, cost, data and recovery register

**Prepared 9 November 2026 · Owner: Pratyush Ranjan · Partial verification.** This internal register records observed configuration and dated evidence. It is not a completed privacy, access, legal or disaster-recovery audit. Raw invoices, subscriber lists, private email bodies/headers, reply tokens, authentication state and credentials do not belong here.

## 13 November continuation — Workspace and contract gates

Owner completed Google identity verification. Admin root Gmail Compliance shows **Do not delete email and chat messages automatically**; Comprehensive mail storage OFF. No retention setting changed. Other product retention, Vault/holds, individual filters/forwarding and all copies remain outside this check.

Legal and compliance shows CDPA explicit opt-in **Not accepted** and a separate European-law indication not accepted. Google's [guidance](https://knowledge.workspace.google.com/admin/compliance/privacy-compliance-and-records-for-google-workspace-and-cloud-identity) explains that the main agreement can already incorporate the CDPA, so the badge alone does not prove no DPA applies. The Admin-linked main terms incorporate CDPA; exact customer acceptance/renewal history remains unverified. The exact explicit-opt-in document linked by Admin is dated 20 September 2022, distinct from the current public CDPA URL. The final acceptance dialog was inspected and cancelled without accepting. No European-law certification or DPO/representative details entered.

Vercel's DPA names Pro/Enterprise processor customers, while EarlyLayers is on Hobby. General terms incorporate DPA/privacy as applicable. Hobby contract/role and intended commercial-use eligibility need clarification; no automatic DPA coverage, upgrade or provider answer is claimed. The owner's API-purpose answer is **I don't remember**; preserve the separate tunnel/DNS until dependencies are established.

See [concrete decisions and primary-source review](PRIVACY-REVIEW-GATES-2026-11-13.md) for the exact Google action, bounded workflow proposals, Vercel questions and India commencement/corrigendum trace. No legal opinion, adopted retention period, send, deletion, provider-setting change or public notice resulted from this checkpoint. Steps 8/9/10/18 remain Partial.

**Later approved completion:** the owner expressly approved Google's displayed CDPA and the internal operating targets. Explicit acceptance saved successfully; Admin displays Accepted by research@earlylayers.xyz on Nov12,2026, observed at **13 Nov00:37:47 IST** (12 Nov19:07:47 UTC). The separate European-law indication remains Not accepted. Two-business-day acknowledgement and 90-day review targets are adopted; a restricted empty local case log exists outside Git (0700 directory / 0600 files, zero live cases). No automatic deletion, cloud sync, reminders, public SLA or off-device log restore was configured. A review cadence is not a retention/deletion period. These completions supersede only the pending opt-in/target statements above; wider contract, rights, recovery and privacy gates remain open.

## 13 November initial account-setting checks — steps 9, 10, 18 and 37

Source/main remains `72011aeb91ca52340102c5be2878aa6236c4fcec`; issue #11 read fresh. All checks here were read-only. Sanitised evidence is in `privacy-settings-2026-11-13.json`; no subscriber rows, personal tokens, message bodies or credentials are retained.

| Surface | Observed | Scope / remaining gate |
| --- | --- | --- |
| Buttondown identity/access | Existing EarlyLayers newsletter, username `earlylayers`, account email research@earlylayers.xyz. Security page lists Google as the sign-in method. Team page says No team members. | Does not independently establish a Buttondown-native second factor or a full authentication/recovery audit. Existing Google 2-step evidence remains dated. No member invited or verifier added. |
| Buttondown Email settings | Email clicks OFF; Email opens OFF; UTM information ON. | Do not claim zero technical processing. The preview contains a canary link; [provider documentation](https://docs.buttondown.com/canary-links) describes scanner/side-effect protection distinct from engagement measurement. No canary or personal management link was opened. |
| Buttondown Subscribing | Public subscriptions, 24-hour reminders, subscriber cleanup and welcome email all ON. No custom subscribe fields shown; redirects empty. | Welcome is configured after confirmation, not after an unverified form entry. [Double-opt-in documentation](https://docs.buttondown.com/double-opt-in) describes a default requirement with exceptions/hidden overrides. This check does not establish the absence of an override or a new live delivery result. |
| Buttondown Web/integrations | Public archive; archive Web analytics OFF; social embeds and crawler allowances ON. Integrations page presents a Basic upgrade screen. | Archive visibility can be overridden per edition; no inference that every draft is public. An upgrade screen is not a complete grants/token inventory. No plan or setting changed. |
| Vercel provider reads | Correct Astro project and team; production READY on current main. Project-filtered drain list returned empty; project-view integration configuration list returned empty. | Project-view integrations exclude authorisation-flow configurations per tool contract. These results do not prove there are no team/account credentials, provider logging or other external dependencies. No environment-variable values read. |
| Vercel Analytics and Speed Insights | Both show Get Started/package-install instructions. Analytics shows no data for the selected period (5 Nov23:30–13 Nov00:29 displayed); Speed Insights shows no events and no field metrics. Source has neither package nor instrumentation. | Audience and field-performance baselines remain unavailable. Dashboard placeholders of 0 do not establish zero readership or a measured zero performance score. No instrumentation, upgrade or auto-implementation activated. |
| Cloudflare | Owner completed sign-in. All 8 zone records displayed. Main/www CNAME records show DNS only to Vercel; separate `api` Tunnel record and `_domainconnect` CNAME show Proxied. Tunnel `earlylayers-api` overview shows Down, 0 active replicas and 0 routes. | This resolves the observed main-site DNS/HTTP-proxy distinction, not every subdomain's purpose or historical processing. API dependency, history, data/access and retirement decision remain open. No token was revealed/copied/rotated, connector installed, endpoint probed, DNS changed or renewal action taken. |
| Workspace terms/retention | No fresh Admin terms/forwarding/delegation or retention-setting read this run. | Accepted versions and actual settings remain open; 9–11 Nov mailbox/alias evidence stays dated. No new message or account action. |

The source still directly POSTs email plus `embed=1` to Buttondown and uses local font assets. Entry transition storage uses the session key `elWipe`. No new script, cookie, tracking package or public route was added by this review. The private [notice draft](PRIVACY-NOTICE-DRAFT-2026-11-13.md) and [request procedure](DATA-REQUEST-PROCEDURE-2026-11-13.md) are proposed documents, not adopted/public controls. Steps 9, 10, 18 and 37 remain Partial.

**D11 — separate API/tunnel dependency:** `api.earlylayers.xyz` has an existing proxied tunnel record. No reference to the API hostname, tunnel name or cloudflared was found in the reviewed `earlylayers/src` or `earlylayers/ops` source on current main; no `.github` directory is present in this checkout. This scoped absence does not prove the endpoint was never used elsewhere. The Down/0-replica/0-route dashboard state is not a functional endpoint test, an access-control audit or proof of no historical data. Investigate owner purpose, other ventures/tools and retained configuration before proposing any removal; no removal is approved here.

### Subscriber cleanup clarification

The [cleanup documentation](https://docs.buttondown.com/subscriber-cleanup) describes seven days for blocked/unsubscribed and thirty for unactivated/undeliverable/complained, followed by default soft deletion for suppression. The [deletion/recovery documentation](https://docs.buttondown.com/deleting-and-recovering-data) describes a distinct permanent API deletion and up to two days in provider backups. These are published defaults, not an exercised erase, an audited account override, or a retention promise covering all copies. No support request, API deletion or subscriber export was performed.

## 12 November provider-policy review — steps 9 and 18

Finalized just after midnight IST on 13 November; [tracker receipt](https://github.com/pratyush738/EarlyLayers/issues/11#issuecomment-6832391981).

**Classification:** the following are statements in published provider documents read on 12 November, not a fresh inspection of EarlyLayers account settings, evidence of accepted contract versions, or a legal adequacy assessment. Earlier dated observations remain dated. No accounts, retention settings, DNS, subscriptions or subscriber records changed during this review.

| Flow / provider | Published evidence | Operational implication and remaining gate |
| --- | --- | --- |
| D05 — Buttondown | Its [DPA, Annex A](https://buttondown.com/legal/data-processing-agreement) lists email, IP, referrer and subscription timestamp data; engagement analytics and paid billing data depend on features. The [subprocessor list](https://buttondown.com/legal/subprocessors) places subscriber storage in AWS Oregon, US, and identifies delivery/support providers. | The website's email-only form does not establish that the provider processes only email. Recheck actual tracking/confirmation settings, consent receipts, access, accepted terms and export/deletion/suppression behaviour. The list alone does not establish which subprocessors receive a particular subscriber's data. |
| D05 — Buttondown retention | Its [privacy policy, section 5](https://buttondown.com/legal/privacy) describes purpose-based retention and isolated backups pending deletion, without one universal numeric period. | Agree a justified desk retention schedule and verify implementation. Do not promise that unsubscribing immediately erases provider records or suppression history. |
| D01/D03 — Vercel logs | [Runtime documentation](https://vercel.com/docs/logs/runtime) gives Hobby a one-hour runtime-log observability window. Its [limits page](https://vercel.com/docs/limits#logs) says build logs are stored indefinitely per deployment. | Runtime UI availability is not a universal request-data deletion guarantee. Review actual log fields, drains, access, build contents and deployment deletion behaviour; prevent private personal data and credentials entering build output. |
| D01/D03 — Vercel responsibility | The [privacy notice's applicability section](https://vercel.com/legal/privacy-notice) excludes processing performed as the customer's processor under its DPA. | The provider's own notice does not replace EarlyLayers' notice. Accepted terms, customer-data scope, transfers and account-specific settings remain to be checked. The previously verified training opt-out is a separate, prospective control. |
| DNS / possible edge traffic — Cloudflare | Its [privacy policy, sections 2 and 6](https://www.cloudflare.com/privacypolicy/) distinguishes dashboard Customer Logs, transit content and derived Network Data, with different processing roles. | Read actual zone proxy/service configuration before mapping HTTP visitor traffic to Cloudflare. A DNS zone alone does not establish HTTP proxy use. Do not apply the public 1.1.1.1 resolver's promises to the authoritative zone or other products. |
| D06 — Google Workspace | The [Cloud Data Processing Addendum, section 6](https://cloud.google.com/terms/data-processing-addendum/) describes customer deletion instructions; qualifying unrecoverable in-term deletions have a maximum 180-day processing period, subject to legal-storage exceptions. | This is not instant mailbox erasure, a selected mailbox-retention policy, or proof of contract acceptance. Check applicable service/terms, actual retention and remaining forwarding/delegation dependencies. Preserve the approved archives before any separately reviewed account retirement. |

**Notice and reuse gates:** research@earlylayers.xyz is the published contact, and Pratyush Ranjan is the named operator. A guaranteed response time is not established. Prepare a request log with only necessary metadata, verify the requester before releasing private data, scope the provider lookup, and preserve suppression when implementing a valid deletion request. Applicable law, deadlines and exceptions need qualified review rather than a guessed promise. No request or deletion was executed here.

For source reuse, keep claim verification distinct from reproduction permission: a public source link does not itself license figures, logos, tables or full text. The self-hosted fonts have a dated licence/asset receipt; broader research-source permissions and any future data redistribution remain open. Do not publish a general redistribution permission until the item-level rights inventory supports it.

**Next order:** (1) read current provider settings and accepted terms without changing them; (2) complete fields/purpose/access/location/retention/deletion and suppression evidence per flow; (3) obtain owner decisions and appropriate legal review; (4) review a factual notice and request procedure; (5) release through the normal preview/production checks. Step 9 remains Partial; step 18 moves Open → Partial for this scoped source review. Neither is complete.

## 11 November changes to the data and cost inventory

| Flow | Verified change | Still open |
| --- | --- | --- |
| D03 — reader requests and fonts | PR #23 serves the published font assets from EarlyLayers. The production release receipt verified the font files and licence responses. | Provider request-log fields, transfers, retention and deletion remain unverified. |
| D06 — mail | Business Base was active on 10 November. The first legacy address now routes to the research mailbox. One owner-only external test reached the Inbox on 11 November. | Observation, per-user forwarding/filters and third-party sign-in or recovery dependencies remain open. |
| D07 — DMARC | First actual Google aggregate report covered 8 November UTC. One message aligned on SPF and DKIM. | Broader representative coverage is needed. |
| D09 — billing | Workspace shows an estimated ₹360/month across three seats. The October usage and GST receipt recorded ₹424.80 in charges. The first alias trial retained its seat. | Current invoice, tax/proration, actual collection, X credit use and total cash headroom remain open. |
| Backup | The reconnected USB-backed image mounted read-only. All 14 recorded SHA-256 entries matched and all six ZIPs passed CRC. | Owner confirmation of fresh password entry, another-device and provider recovery remain open. |

[Production font release receipt](https://github.com/pratyush738/EarlyLayers/issues/11#issuecomment-6750760445) · [Mailbox trial receipt](https://github.com/pratyush738/EarlyLayers/issues/11#issuecomment-6780229440)

## Cost/access and dependency review — 9 November 2026

See the [scoped review and preservation-first plan](COST-ACCESS-REVIEW-2026-11-09.md). Buttondown is Free (3 billable subscribers, no invoices displayed); Vercel Hobby Active and Cloudflare zone/Workers Free plans verified. With explicit owner approval, Vercel **Improve models with my data** was disabled, saved and confirmed off after reload; prospective only. Google owner is super-admin with 2-step ON and recovery configured; two dormant licensed users have no admin role/integrations, 2-step OFF and no security recovery contacts. Four Last-seven-days mail-log queries returned 0 for them; research@ positive control returned 21. Custom aliases/root routing/source references show no dependency in the reviewed scope; both 1 MB mailboxes require preservation and older/per-user/external dependencies remain open. No user/licence, DNS, paid plan or account permission changed. Potential ₹240/month pre-tax saving is conditional, not realised. Hobby commercial eligibility/paid-hosting decision remains open under provider terms. Earlier unknown plan/MFA statements below are dated history, superseded only within this review's scope.

## Latest reactivation checkpoint — 9 November 2026, after owner action

- [x] Live Admin subscription list now shows **Google Workspace Business Base: Active**, 3 assigned licences, Flexible Plan. This supersedes the earlier suspension checkpoint below.
- [x] research@earlylayers.xyz inbox opens. New activation and ₹300 payment-received notices are visible at **02:38 IST on 9 Nov**; payment notice states applied 8 Nov (provider date). The owner performed the payment; no payment was executed by this programme work.
- [x] Fresh owner-only round-trip test `ELFORGE-20261109-MAIL-01`: personal owner Gmail → research@ received at **02:39 IST**; research@ reply → owner personal Gmail INBOX at **02:40:03 IST**. Exact reference/body and single owner recipient checked. Reply Authentication-Results: **SPF pass, DKIM pass, DMARC pass for earlylayers.xyz**. This verifies the two tested paths at that time, not all senders or future delivery.
- [x] Admin transaction view inspected read-only: October 3-seat usage ₹360.00 plus displayed Integrated GST ₹64.80; total incremental October charges ₹424.80. ₹849.60 was a payment/accumulated balance, not the monthly rate. The earlier November balance ₹70.80 predates the owner's new ₹300 payment; current resulting balance was not rechecked and is not inferred.
- [ ] Remaining provider charges, current invoice/tax/proration, enabled future collection and whole monthly cash headroom reconciled.
- [ ] Wider provider access/MFA/recovery, off-device backup and representative DMARC-report analysis completed.

Previously observed recurring plan fields: ₹120/user/month × 3 = ₹360 **estimated** monthly bill; next billing displayed 1 Dec. October tax is historical observed billing, not a tax opinion or guaranteed future charge. Domain registration now appears Active in the subscription list; that badge is **not** evidence of a paid renewal or changed expiry deadline. No domain detail, payment, renewal or DNS action was taken; owner-deferred renewal remains unresolved.

The two controlled test messages used only previously authorized owner accounts. No subscriber campaign, newsletter resend, outside contact or X action occurred. Raw email headers, payment identifiers and private unrelated mailbox content are excluded from this register. Actual mail receipt IDs remain in restricted local evidence; the programme tracker records only necessary summaries.

## Earlier live Admin checkpoint — 9 November, before reactivation

Owner-opened Google Admin page was inspected read-only in the existing earlylayers.xyz Chrome profile, signed in as research@earlylayers.xyz. **Google Workspace Business Base is Suspended.** The detail page displays “On 3 Nov 2026”; the 6 Nov email is a later notification, not a verified suspension-onset date.

| Live field | Observed value | Interpretation / limit |
| --- | --- | --- |
| Subscription status | Suspended | Live Admin evidence supersedes the earlier unknown-current-state checkpoint below. Not reactivated here. |
| Payment plan | Flexible Plan | Displayed recurring rate, not a new purchase or accepted contract. |
| Rate | ₹120.00 INR per user/month | Actual displayed rate; tax/proration and final invoice not established by this field. |
| Assigned licences | 3 | Current licence count; no user/account identities audited or licences changed. |
| Estimated monthly bill | ₹360.00 INR | Provider estimate, not final tax-inclusive total or actual collection. |
| Next billing date | 1 Dec 2026 | Displayed date; not a promise that service resumes or payment succeeds. |
| Payment-account balance | ₹70.80 | Balance shown separately; do not treat as monthly rate or assert overdue status. |
| Last payment | ₹849.60 on 2 Nov | Prior payment receipt shown in Admin; not proof of continued activation. |
| Available action | Add payment method | No method added, saved, changed or submitted. Stored payment-card display does not establish an enabled method or successful future collection. |

- [x] Live Workspace status and recurring rate verified.
- [x] Prior payment and current displayed balance read.
- [ ] Workspace reactivated by the owner and live status reconfirmed.
- [ ] Mail operation/reply path reconfirmed with authorized accounts after reactivation; no fresh send/receive test here.
- [ ] Final Workspace invoice/tax/proration and other services reconciled; the desk's full monthly total and residual cash remain unknown.

The billing page also displays a missing-GSTIN warning. This is a provider notice, not a tax determination; no tax information was entered or changed. No payment-account ID, card details, tax identifier or credential is retained in this register. Domain renewal remains owner-deferred and untouched.

## Earlier 9 November checkpoint — retained history

The observations below predate the live check above. Unknown Workspace status/rate statements and unchecked verification tasks are superseded by the latest table; other open controls remain open.

- [x] Current production/main and documentation review branch identified.
- [x] Capacity recorded: more than 24 hours/week; 24 hours scheduled for planning.
- [x] Cash range recorded: 2k–5k/month, working assumption INR. Actual total and remaining headroom are **unknown**.
- [x] Service and source-code data-flow inventory prepared below; gaps remain explicit.
- [x] Vercel membership read: one confirmed OWNER, account `pratyush738`.
- [x] Tracked-source archive restored into an isolated local directory; all 69 file blobs verified against main.
- [ ] Live Google Admin subscription status and actual charge confirmed after the newer suspension notice.
- [ ] Actual recurring charges reconciled and current plan/invoice evidence captured.
- [ ] All service roles, MFA, recovery, grants, retention and rights verified.
- [ ] Off-device backup and full operational restore demonstrated.

**Priority change:** the connected personal mailbox contains a Google-authenticated notice dated **6 November 2026, 11:03:41 IST**, reporting that Google Workspace Business Base for earlylayers.xyz was suspended because no payment method was enabled and that all users' services were unavailable. This is newer than the authenticated **3 November, 11:02:41 IST** activation email. Both are historical receipts; the current Admin console state is **not yet verified**. Scoped Google/Workspace searches through 9 Nov found no later activation notice in this mailbox; that search cannot prove no reactivation occurred elsewhere.

The browser connection timed out during the live Admin check. Owner input was requested for current subscription status and monthly charge, without payment details. Do not infer present inbound, reply forwarding or DMARC-report collection from 5 Nov delivery receipts. Before a new send relying on research@ contact/reply support, reconfirm the mailbox path with authorized accounts. Do not resend Record 003. No payment or domain renewal was attempted.

## 1. Services, ownership, access and costs — 9 November baseline

| Service / resource | Ownership and evidence observed | Actual cost / renewal evidence | Open checks and next action |
| --- | --- | --- | --- |
| Google Workspace / research@earlylayers.xyz | Owner previously completed Admin verification; connected Gmail is the owner's **personal** mailbox, not research@. New 6 Nov suspension notice supersedes assuming continued activation. | Amount, plan charge, paid-through date and enabled payment method unverified. No attributable invoice found in scoped personal-mailbox search, 1 Aug–9 Nov. Absence of a message is not a zero charge. | Verify live subscription/status/charge with owner; check actual service availability before any fresh mail claim. Admin roster, MFA, recovery and billing role remain open. No purchase/payment authorized here. |
| Vercel / early-layers-y9qp / early-layers team | Current project metadata ties it to the correct team. Member listing returns one confirmed OWNER `pratyush738`, totalCount 1. Project reports SSO protection for all_except_custom_domains; this is deployment protection, not proof of user MFA. | Team charge endpoint for 1 Nov inclusive–9 Nov exclusive UTC returned 404 costs_not_found. Available team metadata did not return a billing plan. **Total and plan remain unknown**, not free. | Check actual plan/invoices/usage and renewal; review owner MFA/recovery and integration access. No member, protection or plan changes made. |
| GitHub / private EarlyLayers repository | Main `2e96a0cc25e63c55e6830b881a72ef69437ea816`; review PR #17 remains open. Repository under `pratyush738`; full collaborator/account MFA audit not available through this connection. | No repository/account plan invoice reviewed. Do not attribute all founder GitHub costs to EarlyLayers without evidence. | Branch-protection read: 403 Resource not accessible by integration. Ruleset read: 403 requesting GitHub Pro or public visibility. Enforcement is **not verified**. Keep repo private, preserve manual exact-head review; any paid-plan/access change is separate. |
| Buttondown / EarlyLayers newsletter | Existing publishing account and manual workflow were verified during 3–5 Nov work. Exact 003 edition sent once on 5 Nov with approval and provider/owned-inbox receipts. | Owner declined the proposed $9/month upgrade. Current invoiced amount/renewal not inspected today; do not assume free or upgrade. | Verify current account owner/roles/MFA, actual plan, suppression, exports, retention and recovery when available. Future edition/audience approval remains separate. No send, signup or setting change today. |
| Cloudflare / earlylayers.xyz DNS | Owner previously authenticated; current owner roster, role grants and MFA/recovery not re-read today. Google MX/DKIM/DMARC work has dated receipts in issue #11. | Current plan/charge unverified; scoped connected-mailbox search provided no attributable invoice. | Review account access and export DNS configuration using authorized access; do not infer registrar identity from DNS hosting. No DNS change here. |
| Domain registration / earlylayers.xyz | Owner explicitly deferred renewal; recorded deadline 19 Dec 2026. DNS hosting and registrar are separate responsibilities. | Renewal charge/registrar billing not reconciled; do not treat as paid or add an invented monthly amount. | Owner-deferred; no renewal, payment, billing action or reminder automation created here. |
| X / EarlyLayers and private X manager | Manager checkpoint main `c50e13dbbedadc087197a2b52a72fab48d2261c7`; 8 Nov run 42509398264 / job 128818959062 reports nothing_due, approved 5 / published 9. This is a runner summary, not verification of each X receipt. | Run reports reserved USD 0.475; documented USD 2.50 allowance/cap is a control, **not an invoice or actual charged spend**. No matching invoice found in personal mailbox, 1 Oct–9 Nov. | Preserve private ledger and uncertain-attempt controls; current developer account, billing cycle, invoices and permissions unverified. Do not add a second publisher, retry uncertain attempts or edit the queue. |
| Local research / website workspace | Private source, intermediate research and output evidence reside on the founder's computer. Git-tracked source can be reconstructed as tested below. | Founder time 24 planned hours/week; cash draw, device and backup charges unspecified. | Full-device encryption, access, off-device copy, recovery custodian and private research/export handling not audited. Do not confuse local restore with resilient backup. |

**Cost reconciliation rule:** maintain supplier/resource, scope, actual currency, amount, tax, frequency, next billing date, paid-through date, evidence location, owner approval and cancellation route. Current verified monthly sum and remaining budget are **not calculable**. No FX conversion or residual cash is invented. Record exact invoice details in restricted storage; expose only necessary aggregates. The ₹2,000–₹5,000 planning range is not blanket permission for a new charge.

## 2. Observed data flows — step 9

```mermaid
flowchart TD
  G[Private GitHub source including draft research] --> B[Vercel build and tests]
  B --> P[Published static site and feeds]
  R[Reader browser] --> P
  R --> F[Google Fonts CSS and font services]
  R -->|Email form POST| N[Buttondown subscription service]
  N -->|Approved editions| I[Subscriber inboxes]
  I -->|Newsletter replies| Q[Buttondown reply forwarding]
  Q --> M[research@ Google Workspace mailbox]
  A[Mail authentication reports] --> M
  XG[Private X manager and ledger] --> XA[GitHub Actions publisher]
  XA --> XP[X API and public posts]
```

Flow edges are based on application source and prior dated operational receipts. They do not prove current mail availability, provider retention, transfer safeguards or source redistribution rights. Vercel and font requests can expose ordinary network/request metadata to providers; actual collected fields and retention require provider/account review.

## 3. Data and rights inventory

| ID / asset | Purpose and observed fields / flow | Access, retention and rights status | Required completion evidence |
| --- | --- | --- | --- |
| D01 — private source and build inputs | Markdown notes/research including unpublished 002, code/configuration, Git history; private GitHub → Vercel build. Build status controls exclude drafting/research routes and feeds. | Private repository confirmed. Exact collaborator grants, provider source/build/log retention, deletion and recovery terms **unverified**. Draft exclusion from public output is tested; it does not prevent authorized build provider access. | Named access owners, least-privilege grant review, private draft handling, log/artifact retention and deletion/recovery process. |
| D02 — published research and feeds | Public articles, citations, signed positions, revision metadata, RSS and sitemap; generated static output. | Public material is intentionally accessible. No standalone licence file found in tracked main; that is not a licence assessment. Third-party source rights remain document-specific. | Define the desk's reuse/citation terms and verify rights for exports/samples; preserve version/correction trace. Do not assume public source pages grant full republication rights. |
| D03 — reader requests and font loads | Vercel site delivery; Base.astro loads Google Fonts stylesheet and font endpoints. | Provider request metadata, locations/transfers and retention not inspected. No application analytics/fetch/cookie instrumentation found in source scan; this does not exclude platform logging or injected scripts. | Current provider settings/terms, minimal field inventory, retention and accurate privacy notice. No new analytics activated here. |
| D04 — entry animation storage | index.astro stores sessionStorage key elWipe with a timestamp; home.astro reads/removes it for transition behaviour. | Source indicates browser-session UI state, not an email or subscriber ID. Error handling tolerates storage failure. Browser lifetime and removal edge cases not freshly audited. | Document this state accurately in privacy/storage review; verify no unrelated state introduced by later changes. |
| D05 — newsletter subscription and delivery | Subscribe.astro directly POSTs email plus embed=1 to Buttondown. Prior provider workflow handles confirmation, welcome, suppression and campaign events; newsletter provider sees more than this one form field. | Only form payload and dated send receipts inspected here. Full current provider data model, lawful processing basis, consent receipts, suppression retention, deletion/export and transfer safeguards **unverified**. Open/click tracking off was verified 5 Nov, not rechecked today. | Current account/settings review, privacy basis and retention/deletion decisions, least-privilege exports, explicit edition/audience approval and suppression gate. Do not publish subscriber identifiers. |
| D06 — mail and forwarded replies | Google Workspace business mailbox, personal owner QA inbox, Buttondown reply routing and human correspondence. | New suspension notice makes current availability uncertain. Live delegations, retention, forwarding scope, access, deletion and business/personal separation not audited. | Current Admin state, actual mailbox path, owner-authorized controlled checks if needed, verified delegation/retention and a recovery route. No test sent here. |
| D07 — DMARC aggregate reports | Intended aggregate reports to research@ under p=none monitoring; includes sending/authentication evidence and potentially IP/provider identifiers. | DNS TXT verified 9 Nov via 1.1.1.1. Current actual report collection/window/content unavailable; no raw reports extracted. Current mailbox uncertainty may affect collection. | Restore/verify mailbox access first; inspect representative reports, sender/alignment exceptions and retention/privacy handling. Do not strengthen policy without evidence. |
| D08 — X schedule and publisher state | Private manifest/SQLite ledger, source fingerprints, reservations/attempt states/post IDs; GitHub Actions → X API. | Prior operational docs identify private ledger as authoritative. No full SQLite extraction or token inspection in this checkpoint. Account permissions, log retention and off-device/private-ledger recovery unverified. | Authorized current ledger/post reconciliation, protected secrets and tested no-double-post recovery plan. Preserve caps and uncertain-attempt stop rules. |
| D09 — invoices and account identity evidence | Minimum supplier/cost/period/currency and approval evidence for operations. Connected personal Gmail searched only for relevant service invoices/notices. | No relevant current invoice established. Current mailbox/provider coverage is incomplete. No payment-method details retained in this register. | Actual invoices and responsible account owners; restricted storage with agreed retention and access. No financial account action. |
| D10 — source archives, claim dossiers and metrics | Primary documents, dates/URLs/pages, classifications, research notes, aggregate readership/delivery and buyer feedback where legitimately available. | Existing local research/output evidence is not a complete unified source register. No fresh field readership or demand dataset established; permissions/licences and personal-data retention vary by source. | Source/claim IDs, document rights and update dates, provenance, restricted private evidence, valid denominators, consent where applicable and retention decisions. |

**Inventory limits:** these are identified asset classes and observed flows, not a final record of processing activities, approved retention schedule, DPA review or legal opinion. Provider subprocessors, location/transfer terms, detailed licences, customer data and consent evidence require explicit further work. Do not invent a retention period to fill a cell.

## 4. Backup and recovery checkpoint — steps 11–13

A local source archive was generated from exact released main `2e96a0cc25e63c55e6830b881a72ef69437ea816`, restored into a separate directory and each of its **69 tracked files** checked against the corresponding Git blob. The local evidence receipt is `elforge-source-restore-2026-11-09.json`. An initial extraction helper was incompatible with the installed Python version; a portable extraction with path/type validation completed the restore. Failed attempts are not counted as successful tests.

Restored dependency installation, tests/build and public-output parity are recorded separately after completion. This exercise covers **tracked-source reconstruction on the same computer**. It excludes off-device disaster recovery, provider configuration exports, Google mail, subscriber/suppression lists, billing records, authentication/recovery credentials, private X SQLite state and untracked source research. Local copies on one device are not protection against device loss.

Proposed recovery sequence (not yet a fully tested procedure): establish trusted owner/backup authority → recover access with the provider's legitimate recovery process → verify source commit and private state → restore to an isolated non-production environment → validate build/content and provider state without sending → check suppression and X uncertain attempts → obtain required release/send authority → verify production and preserve receipts. Never start a second X publisher or retry an uncertain attempt just to prove recovery.

Before closing steps 11–13, name a real backup person, agree authority limits, select restricted/off-device backup storage with an approved cost, document what is excluded and demonstrate the relevant restores. Do not copy live secrets or entire mailboxes to a repository as a shortcut.

## 5. Evidence index and next gates

- [Issue #11 — dated programme receipts](https://github.com/pratyush738/EarlyLayers/issues/11).
- [PR #17 — internal foundation review](https://github.com/pratyush738/EarlyLayers/pull/17); current head and checks must be read before merge.
- [Vercel project](https://vercel.com/early-layers/early-layers-y9qp); member/configuration reads on 9 Nov, no settings changed.
- [8 Nov X runner receipt](https://github.com/pratyush738/earlylayers-x-manager/actions/runs/42509398264); read-only.
- Mail evidence in restricted owner mailbox: 3 Nov activation and 6 Nov suspension, both SPF/DKIM/DMARC pass for google.com; only dates/status are recorded here. No private mail body or credential-bearing links copied to GitHub.
- Tracked source references: [subscription form](../src/components/Subscribe.astro), [external fonts](../src/layouts/Base.astro), [entry state](../src/pages/index.astro), [home state](../src/pages/home.astro), [build configuration](../astro.config.mjs).

Next: obtain live Workspace status and actual charges; reconcile existing costs; verify remaining account roles/recovery; decide data retention and rights with appropriate review; extend source restore to an approved off-device/provider recovery plan. Continue safe dossier/research preparation while account evidence is pending. No domain renewal, payment, external outreach, hire, new newsletter or X queue change is part of this checkpoint.
