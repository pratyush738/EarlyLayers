# EarlyLayers incident procedures

Prepared: **9 November 2026**. Accountable owner: **Pratyush Ranjan**. Status: **draft for review; not an exercised incident capability**. Supports implementation step 13; steps 10–12 and 14 retain their separate acceptance gates.

## Authority, coverage and limits

Pratyush is the present incident coordinator and publication approver. No backup operator, independent reviewer or qualified legal adviser is appointed by this document. If the founder is unavailable, there is currently no verified substitute who can restore service or authorize publication. Record that gap; do not give an unappointed person credentials or invent an absence procedure that depends on them.

Detection is manual and provider-notice driven. There is no demonstrated 24-hour monitoring, response-time guarantee, contractual recovery objective or subscriber support SLA. Use actual timestamps and elapsed recovery time in each incident. A proposed drill is not a completed exercise, and a source-code restore is not a provider or mailbox restore.

These procedures do not authorize a credential reset, account suspension/deletion, new access grant, payment, DNS change, deployment rollback, newsletter or external message. Prepare the exact action and obtain the applicable owner authorization. Password and authentication changes are completed by the owner directly in the provider UI. Preserve the existing editorial, distribution and covered-entity-compensation rules.

## Incident record and triage

Use an identifier such as `EL-INC-20261109-01`. Keep the detailed record in restricted owner-controlled storage; publish only necessary operational facts in the private programme tracker or a reviewed public notice. Do not commit credentials, recovery codes, message bodies, subscriber lists, IP-level reports or authentication URLs.

Record discovery time and timezone; reporter and observed evidence; affected service, record/version or audience; suspected versus confirmed impact; owner and decisions; containment actions with approvals; evidence location and hashes where useful; verification results; recovery time; notification decision; remaining risks; and follow-up owner/date. Do not label a suspicion as a confirmed breach.

| Priority | Trigger | Initial decision |
| --- | --- | --- |
| Critical | Credible account takeover, private data exposure, unauthorized publication/send, or material harmful research error | Owner reviews immediately when detected; stop further affected actions within existing authority and preserve evidence. Determine the exact containment action rather than changing all services indiscriminately. |
| High | Material research/source problem or mail/site failure without confirmed takeover/exposure | Scope the affected pages/messages and delivery period; prepare correction or recovery, then verify the affected path. |
| Routine | Broken supporting link, cosmetic defect or non-material source update | Log, assess materiality and fix through the normal review process; escalate if rights, meaning or reader impact changes. |

These priorities are internal triage decisions, not promises about response time.

## Common response sequence

1. **Identify and scope.** Read the actual provider notice, source/version or failed user path. Compare with current evidence. Record what is known, suspected and unknown, including the affected time window and audience where available.
2. **Preserve minimum evidence.** Save relevant timestamps, IDs, restricted logs and a safe screenshot before reversible changes where practicable. Capture before/after states without spreading private data. Do not delay urgent, owner-authorized containment solely to obtain a perfect record.
3. **Choose containment.** Name the service/action, authority, data impact and rollback route. Avoid locking out the only administrator or disabling unrelated services. The agent must hand credentials and sensitive final actions to the owner where required.
4. **Repair or recover.** Use a reviewed correction, exact deployment or verified backup. Preserve signed research history and original publication dates. A rollback of the website does not undo an email send, exposed secret or provider-side change.
5. **Verify the actual affected flow.** Check the source and public output or controlled delivery/restore path, not just the provider success message. Record negative results and incomplete coverage. Obtain independent review where the issue or release requires it.
6. **Decide notification and close.** Record who was affected, the reviewed communication and its destination, and any applicable legal review. Do not invent a legal notification deadline; qualified advice on the actual facts remains open. Close only when containment/recovery evidence and residual risks are recorded, with follow-up dates.

```mermaid
flowchart LR
  A[Observed problem] --> B[Scope and evidence]
  B --> C[Owner containment decision]
  C --> D[Reviewed repair or recovery]
  D --> E[Test affected flow]
  E --> F{Evidence sufficient?}
  F -- No --> B
  F -- Yes --> G[Notification decision and follow-up]
```

## Scenario procedures and closure evidence

| Scenario | Response preparation | Required verification / communication decision |
| --- | --- | --- |
| Material research error | Identify exact record/version and claim; obtain the primary source, classify the error and its effect on the signed conclusion. Prepare a dated correction linked to the original; preserve publication date and history. | Inspect source support, rendered correction, index/feed effects and links in preview and after release. Record whether affected newsletter readers need a separately approved correction edition; an old email cannot be silently edited in recipients' inboxes. |
| Source withdrawn, inaccessible or rights challenged | Preserve permitted bibliographic/version evidence privately; distinguish access failure, withdrawal and contradiction. Stop claiming a document was newly verified when it was not. Prepare a dated availability/materiality note or narrower conclusion. | Confirm any replacement is the same document/version or explicitly identify the change. Resolve reuse/retention rights separately; never publish a gated copy as an access workaround. |
| Suspected account compromise | Record the actual alert, affected account and current access. Prepare a provider-specific review of login/admin activity, sessions, app grants, forwarding and recovery settings. The owner performs credential changes. | Google's general compromised-user guidance includes suspension and investigation, but **do not apply suspension blindly to the only super admin**. Establish a legitimate recovery path and owner-approved containment first. Recheck the affected provider and any linked identities; recovery-contact presence is not recovery success. |
| Website outage or bad release | Re-read current production/team/project/commit and failed route. Separate build failure, deployment, domain/routing and content errors. Select an eligible known-good production deployment or prepare a reviewed source revert. | Verify the actual eligible target and aliases before an approved action. Hobby Instant Rollback is limited to the previous deployment. Check changed configuration/external state and public home, affected record, drafts' exclusion, RSS and sitemap afterward. Instant Rollback changes production auto-assignment behaviour; record how normal releases will be restored. |
| Workspace suspension or mail failure | Inspect live subscription and authenticated notices; scope the failed direction and time window. Owner handles any billing decision. Do not infer current service health from an old activation message. | After reactivation, run only an approved owner-account receive/reply test and inspect the actual received result/authentication. That sample does not certify all subscribers/providers. Do not retry a newsletter or X action to test mail. |
| Newsletter or X delivery uncertainty | Preserve the existing edition/post identifier, intended audience, attempt/reservation and provider result. Read the actual ledger before deciding whether another attempt could duplicate delivery. | Check provider events and an authorized owned-inbox/post sample. Uncertain sends remain uncertain; no blind resend, second publisher, schedule/allowance edit or unrelated recipient. Any finished newsletter edition/audience needs its separate approval. |
| Conflict discovered after publication | Record the relevant covered entity/affiliates, relationship, dates and affected work using minimum necessary private facts. Prepare disclosure, restriction or recusal and a review of the conclusion. | Apply the existing prohibition on covered-entity compensation. Owner signs the decision; obtain independent review where needed. Publish a dated trace if material; no unsupported “no conflicts” claim or new business-model exception. |
| Founder absence | Identify which service/publication decisions depend solely on Pratyush and whether any already-authorized operator exists. Current verified answer: backup role unfilled. | Record an unmet continuity gate. Do not appoint a substitute, grant broad access or share passwords through this document. Complete step 11 through a named person's accepted authority and a tested recovery/absence exercise. |

## Backup and account-consolidation safety

Two owner-approved single-user Workspace exports started on 9 November at 03:42 and 03:43 IST for noreply@ and pratyushranjan@ respectively; both were In progress at the checkpoint. research@ is excluded. This is **not completed preservation**. Record the final report, errors, inventory, readable messages/attachments and hashes of retained archives before account retirement. Filtered exports have exclusions; per-user settings and separate Google identity/recovery dependencies require their own review.

Google documents availability no earlier than 48 hours, typical completion around 72 hours and up to 14 days; temporary Google-provided archives expire 60 days after start. Verify the actual archive deadline and download well before expiry. Do not suspend/delete an exporting admin or change needed account privileges while the job is running. No scheduled monitor or off-device backup has been created by this procedure.

## Exercise plan — not yet performed

| Exercise | Safe scope | Acceptance evidence still needed |
| --- | --- | --- |
| Research correction | Use an unpublished fixture or clearly labelled local scenario; no false public correction | Owner and, where applicable, reviewer identify materiality, approval and trace; validate preview output and record decisions/time. |
| Mail outage | Replay the dated 9 November receipts as a desk scenario; do not suspend live Workspace | Owner distinguishes notification time/current status, identifies billing authority and approved test recipients, and records limitations. Earlier successful delivery remains its own dated evidence. |
| Suspected takeover | Walk through an invented alert using no real credential or account suspension | Owner identifies sole-admin risk, legitimate recovery route, containment decision and evidence/notification limits. No credential extraction or real grant. |
| Recovery and absence | Review the actual source-restore receipt and an explicitly hypothetical founder absence | Identify what cannot be recovered from source alone; name/authorize a real backup operator before any operational absence drill. Record unresolved dependencies rather than claiming a pass. |

Step 13 remains **partial** after drafting. To close it, the owner must actually participate in documented exercises covering research error, compromise, source withdrawal, mail failure, conflicts and founder absence; capture outcomes, gaps, assigned improvements and retest where necessary. A text-only agent walkthrough or earlier unrelated delivery test does not satisfy this gate.

## Source basis and limits

The lifecycle is adapted to EarlyLayers' current scale. [NIST SP 800-61 Rev. 3, April 2025](https://csrc.nist.gov/pubs/sp/800/61/r3/final) frames preparation, detection, response and recovery within risk management; it does not certify this programme. Provider procedures were inspected 9 November 2026: [Google compromised-account guidance](https://knowledge.workspace.google.com/admin/support/troubleshooting/identify-and-secure-compromised-accounts), [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback), and [Google filtered-export scope, timing and limitations](https://knowledge.workspace.google.com/admin/migrate/choose-the-workspace-data-you-want-to-export). Recheck the current provider instructions and plan eligibility before action.

Local and tracker receipts: [implementation queue](ELFORGE-IMPLEMENTATION.md), [service register](SERVICE-DATA-REGISTER.md), [cost/access review](COST-ACCESS-REVIEW-2026-11-09.md) and [approved export checkpoint](https://github.com/pratyush738/EarlyLayers/issues/11#issuecomment-6727884018). Detailed sensitive evidence remains outside the repository.

## Dated follow-up — 15 November 2026

The owner adopted decisions for research correction, unavailable source, sole-admin compromise, uncertain mail, covered-company compensation and founder absence, plus the two earlier synthetic privacy cases. [Guided tabletop receipt and remaining gates](GUIDED-TABLETOP-2026-11-15.md). This supersedes “not yet performed” for the **guided decision portion only**. Applied correction-preview, recovery/provider execution, response timing and remaining acceptance evidence are unverified; step 13 stays Partial.

The backup paragraph above is the historical 9 November export checkpoint. Subsequent dated evidence verified completed exports, encrypted USB preservation and same-Mac read-only recovery. [Mailbox preservation receipt](https://github.com/pratyush738/EarlyLayers/issues/11#issuecomment-6751474737) retains those receipts and limits. Fresh password/another-device unlock, provider reimport, full-platform recovery and account-retirement approval remain open. No archive or account was changed by this follow-up.

## Applied correction follow-up — 17 November 2026 IST

[EL-EX-20261117-01](APPLIED-CORRECTION-EXERCISE-2026-11-17.md) executes the research-correction/source-availability part with fictional fixtures, owner-delegated editorial judgment, preserved original date/position, dated reciprocal correction, browser/index/RSS/citation verification and safe draft exclusion. Four positive full builds and 37 assertions passed; one deliberately linked-draft build was correctly rejected. The raw build timings are not incident response/recovery times. Other provider/recovery, compromise/mail, absence and independent-review gates remain open; step 13 stays Partial. No actual research error, public correction, source withdrawal, message or account action asserted.

## Recovery preflight continuation — 17 November 2026 IST

[Current recovery/service configuration and applied source reconstruction](RECOVERY-PREFLIGHT-2026-11-17.md) record owner reauthentication, active service, actual super-admin recovery policy, 149 restored source blobs, fresh build and 26 matching production outputs. Second-device/private sign-in and controlled mail test results are pending; the exact mail draft is unsent awaiting approval. No actual compromised account or founder absence is asserted, and no account containment/credential/provider change was executed. Source reconstruction does not establish lost-factor, mailbox, provider or whole-platform recovery; step 13 stays Partial.

## Approved mail-verification completion — 17 November 2026 IST

The [completed owned-account test](RECOVERY-PREFLIGHT-2026-11-17.md) supersedes the pending-mail statement above. The owner reported private-browser sign-in success and approved exactly two test messages; one per direction was sent and verified in receiving Inboxes, with SPF/DKIM/DMARC PASS on both originals. No resend occurred during stale-browser uncertainty; native foreground inspection supplied the receiving evidence. Provider-reported 20s/11s intervals are samples, not incident recovery times or delivery guarantees. Other recovery, actual compromise/provider execution, absence and independent-review gates remain open; step 13 stays Partial.
