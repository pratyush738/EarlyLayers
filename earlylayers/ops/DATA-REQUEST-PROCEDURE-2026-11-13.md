# EarlyLayers data-request procedure — proposed

**13 November 2026 · Responsible owner: Pratyush Ranjan · Internal procedure; not an exercised control.** Owner adopted the acknowledgement/review targets below. research@earlylayers.xyz is the intake address. No alternate human operator or counsel is appointed. Phone/chat availability is not a tested unattended alert or backup operator.

## Intake and handling order

1. **Record receipt.** Assign `EL-DATA-YYYYMMDD-NN`; record received time and timezone, request category, relevant service and status in a restricted owner-controlled log. Keep the original correspondence in its existing restricted mailbox. The repository contains only this template and anonymised process receipts, never live cases, subscriber addresses, message bodies or token-bearing links.
2. **Acknowledge and identify scope.** Establish whether the person wants unsubscribe, correction, access/export, deletion, or something else. Record which applicable deadline needs assessment. Do not delay a straightforward unsubscribe while requesting disproportionate proof. The owner-adopted internal acknowledgement target is two business days; this is not a public SLA or a substitute for legal deadlines.
3. **Verify proportionately.** Prefer a request from the relevant subscribed address and the provider's established subscription-management controls. Suspicious or different-address requests require further verification before private data is disclosed. Do not request passwords, OTPs or identity-document copies as a default. A successful email check does not automatically authorise access to another person's data.
4. **Find the relevant records.** Scope only the needed Buttondown subscriber/status/events, Workspace correspondence and approved exports/backups. Add another service only when a real dependency is identified. Do not fetch unrelated subscribers or dump a whole mailbox. Distinguish provider-held data, desk-held copies and public research sources.
5. **Decide and record the basis.** Confirm the requested action, relevant applicable rights, any necessary retention, suppression and effect on dependent copies. Refer unclear rights, disputes or retention conflicts for qualified review; no counsel has been engaged. An unsubscribe is distinct from a permanent erase. A publicly available research source is not automatically a subscriber record or licensed for republication.
6. **Obtain exact execution authority.** Prepare a minimal reviewable action, showing the affected service/record and consequences. Continuing programme work is not permission for an irreversible erasure, new paid service, account closure or third-party disclosure. Observe the required action-time confirmation and owner handoff for credentials. Keep request verification separate from execution approval.
7. **Execute once, through normal provider controls.** Do not resubscribe an unsubscribed/complained address through an import. Buttondown documents default soft deletion and a separate permanent-delete API path; do not call either as a rehearsal. A permanent action must address necessary suppression and existing exports before execution. Do not promise a successful purge of provider backups based on a dashboard result.
8. **Verify the result.** Inspect the exact affected record/status, preserve a minimal dated receipt, and distinguish applied actions from pending provider processing and retained exceptions. Do not send a test campaign to prove an unsubscribe. Do not change immutable source evidence merely to make an operational check pass.
9. **Respond through the verified channel.** Report what was done, what remains pending, any retained scope/reason and the available next route. Review the exact recipient and payload before releasing an export. Routine case correspondence is subject to the current explicit messaging authority; no messages are authorised or sent by this procedure alone.
10. **Close and review copies.** Record the closure date, result, owner and next retention review. Keep only the minimal evidence justified by the adopted schedule; record and honour restrictions on any restored backup before it is used. A request is not closed while an assigned provider action remains unverified.

## Restricted log schema — no live entries here

`case_id | received_at/timezone | restricted correspondence reference | verified channel/status | request category | service scope | applicable deadline/review basis | owner | proposed action | approval reference | result receipt | retained scope/reason | response status | closed_at | retention review`

Use opaque references; the subscriber's email belongs only in the access-controlled case record if necessary. Do not store full access tokens or personal exports in the log. Avoid adding a second cloud provider for the log before its access/retention arrangements are reviewed.

## Retention decisions to adopt before public release

The 13 November root Gmail setting has no automatic email/chat deletion. The owner adopted a two-business-day acknowledgement target and a 90-day review cadence for resolved correspondence/minimal closed-case metadata. A review cadence is not a deletion deadline; periods, scope and exceptions still need applicable retention review. The [decision receipt](PRIVACY-REVIEW-GATES-2026-11-13.md) records an empty restricted local log outside Git, zero live cases and first manual cadence review 11 February 2027. No automatic purge or reminder was configured.

| Record class | Current evidence | Required decision |
| --- | --- | --- |
| Active subscriber/consent | Provider stores subscription data; no consent-log completeness audit in this check | Minimum proof, access owner, active-use purpose, exit handling and review trigger. |
| Unconfirmed/bounced/unsubscribed/complained | Cleanup is ON; provider documentation gives 7 days for blocked/unsubscribed and 30 for unactivated/undeliverable/complained, then default soft deletion | Check account overrides and suppression implementation. These are provider cleanup timings, not a desk-wide erasure schedule. |
| Contact correspondence | Workspace mailbox and approved preservation archives exist | Purpose, exceptions, review/deletion mechanism and justified period; account deletion is not a correspondence-retention policy. |
| Closed request evidence | No live log deployed or case exercised | Minimal proof and justified period; avoid retaining a full personal export just to prove the request happened. |
| Local exports/backups | Approved mailbox preservation exists; other provider-copy coverage incomplete | Inventory, owner, restriction, expiry and deletion handling. Restoration must reapply current suppression/deletion instructions before use. |
| Logs and research sources | Provider rules and source rights differ | Per-flow schedule/access and item-level rights; no universal one-hour or indefinite desk promise. |

Sources read 13 November: [Buttondown cleanup](https://docs.buttondown.com/subscriber-cleanup), [deletion/recovery](https://docs.buttondown.com/deleting-and-recovering-data), and [double opt-in](https://docs.buttondown.com/double-opt-in). These are provider descriptions; no unsubscribe, delete, export, support contact, signup or send was performed here.

## Closure gates

- [x] Named responsible owner, intake address, proposed workflow and restricted schema prepared.
- [x] Owner adopted internal acknowledgement/review targets; empty restricted local log created outside Git, with zero live cases.
- [ ] Per-class retention periods/exceptions, wider access/recovery and actual case execution verified.
- [ ] Applicable rights, lawful processing/transfer basis, deadlines and exceptions reviewed appropriately.
- [ ] Exact provider settings, accepted terms and any hidden deletion/confirmation overrides verified.
- [ ] Owner-authorised non-destructive tabletop exercise completed; a simulated result must be labelled simulated.
- [ ] Public notice reviewed and released through the normal exact-preview gates.

Steps 9, 10, 12 and 18 remain Partial. This procedure does not establish legal compliance, an operational request desk, a second operator or a tested erase/restore.

## Dated follow-up — 15 November 2026

The restricted empty local log created on 13 November was rechecked: directory 0700, CSV 0600, expected 15 columns, zero live cases. This supersedes the historical table's “No live log deployed” wording for local-log availability only; operational case handling and off-device recovery remain unverified. An owner-authorised **agent-led synthetic walkthrough** preserved suppression and held a different-address data request pending verification/authority. [Scope and decisions](OPERATING-READINESS-2026-11-15.md). No real subscriber, live log, provider record, export or message was changed by that exercise. The owner's general approval did not supply scenario decisions, so the owner-led exercise gate remains open.

**Later 15 November owner response:** Pratyush expressly adopted preserving unsubscribe restrictions and withholding another-address export until identity, authority and exact recipient/payload are verified. [Guided decision receipt](GUIDED-TABLETOP-2026-11-15.md). This supersedes the absence of owner decisions for those two cases; it does not establish a real case, verification, provider action or response time. Broader exercised handling remains open.
