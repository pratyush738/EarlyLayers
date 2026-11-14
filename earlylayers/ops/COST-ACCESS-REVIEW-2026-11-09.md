# Cost, account access and mailbox dependency review

**9 November 2026 · Internal · Responsible owner: Pratyush Ranjan.** Baseline read from main `bde078a6298de73ed1bb4b8824b9224bddd4ed4e` and live provider accounts. This is a scoped operational review, not a complete security/privacy audit or counsel opinion. Current release pointers and subsequent decisions belong in [issue #11](https://github.com/pratyush738/EarlyLayers/issues/11). Earlier checkpoints in the [service register](SERVICE-DATA-REGISTER.md) remain dated history.

## Progress and decisions

- [x] Buttondown, Vercel and Cloudflare current plans read in their actual accounts.
- [x] Vercel model-training preference disabled with explicit owner approval; Save completed and checkbox remained off after a full reload.
- [x] All three Workspace users' role, licence, sign-in, MFA, recovery and integration indicators reviewed.
- [x] Dormant-user source references, recent mail flow, custom aliases, storage and root routing investigated as scoped below.
- [x] Conditional mailbox consolidation and preservation plan prepared.
- [ ] Older activity, per-user Gmail forwarding/filters, external recovery/identity dependencies and actual mailbox preservation verified.
- [ ] Owner approval for any account rename, suspension, licence removal, alias migration or deletion. None occurred in this review.
- [ ] Commercial hosting eligibility/plan decision, full cost reconciliation, other-provider MFA/recovery, off-device restore and legal/data-rights review.

## 1. Current cost evidence — step 6

| Service | Live observation | What can enter the budget | Remaining limit |
| --- | --- | --- | --- |
| Google Workspace Business Base | Active after owner action; 3 users at ₹120/user/month; provider estimate ₹360/month; next billing previously shown 1 Dec. October transaction view shows ₹360 usage + ₹64.80 Integrated GST. | ₹360 recurring licence base; historical October incremental charges ₹424.80. | Future tax/proration/invoice and enabled collection not guaranteed by the historical receipt. The earlier ₹70.80 balance predates the new owner ₹300 payment; current resulting balance not inferred. |
| Buttondown / EarlyLayers | Billing: **Free**, **3 billable subscribers**, **No invoices found**. Existing manual workflow unchanged. | Current plan has no paid subscription base shown. | Billable subscriber count is not proof of readership, consent history or a future send audience. No upgrade or paid automation. |
| Vercel / early-layers | Billing: **Hobby Plan Active**, no payment method added; AI credit balance USD 0 and auto-reload off; no team on-demand budget displayed. | Current Hobby base is USD 0 under published pricing. | Earlier API costs_not_found was not zero-cost evidence; live plan now resolves base-plan uncertainty, not every historical/product invoice. Commercial-use eligibility is an open decision below. |
| Cloudflare / research@ account | Existing Google sign-in resumed. Subscriptions: **Workers Free Active** and **earlylayers.xyz Free Plan Active**; no payment method on file. | Observed current free plan bases. | Not a registrar/renewal receipt or a universal invoice audit. No DNS or subscription change made. |
| X API | Business inbox receipt from X Developer Platform reports **$5.00 paid 30 Oct 2026 for Credits**, quantity 1, total/amount paid $5.00. Manager main `c50e13dbbedadc087197a2b52a72fab48d2261c7` read; unchanged. | One observed prepaid-credit purchase; not a recurring monthly subscription or current usage charge. | Receipt display uses $; card INR settlement/FX, current credit balance, usage charges and complete history not verified. Existing allowance/reservation is not an invoice. No API call, queue or spending-control change. |
| Domain registration | Owner-deferred renewal; recorded deadline 19 Dec. | Keep separate from monthly hosting assumptions. | Active badge is not renewal payment or expiry verification. No domain detail, renewal, payment or DNS action. |

**Current known recurring licence base: ₹360/month.** Three other observed provider plans are free; this is not the complete cash budget. X credit consumption/current balance, annual renewal, complete invoices and potential future compliant hosting remain unresolved. One $5.00 prepaid X receipt is recorded separately from recurring costs. The owner plans more than 24 hours/week, scheduled at 24, and initial 2k–5k monthly cash (working INR assumption). No new purchase/trial, currency conversion or residual headroom is approved or invented.

## 2. Approved prospective privacy correction — step 9

Vercel General → Data Preferences showed **Improve models with my data** enabled for the EarlyLayers team. The displayed preference concerns code/chat sharing with model providers for training. The owner explicitly answered **“Turn it off (recommended)”** in this chat on 9 Nov.

The control was switched off, its specific Save button used, completion observed, and the full page reloaded. The checkbox remained **false**, with Save disabled and copy describing sharing only if enabled again. No other Vercel option, access grant, payment, project protection or plan was changed. An initial attempt to activate the visually hidden checkbox did not change its state; the visible label then worked, and only the verified saved result counts as completion.

This is a prospective opt-out, not evidence about past training, erasure, all provider retention or other AI tools. [Vercel's current Terms §3](https://vercel.com/legal/terms) describes the model-training preference; this is a provider policy source, not an audit of past data use. Keep the opt-out in future team/configuration reviews. Private repository status alone does not prevent an authorized build provider from receiving unpublished research source.

## 3. Account and recovery evidence — steps 10–11

| Account/surface | Verified status | Remaining boundary |
| --- | --- | --- |
| research@ Workspace owner | Active, **Super admin**; 2-step verification **ON**; 1 passkey; recovery email/phone populated; 0 app-specific passwords; 8 connected applications displayed. | No recovery phone/contact values copied here. Presence is not an actual recovery exercise. Connected-app scopes/grant dates and personal recovery-account security remain unreviewed. |
| noreply@ Workspace user | Active, no admin privileges; last sign-in **8 months ago**; 2-step **OFF**; no passkeys/security keys or recovery contacts shown; 0 app-specific passwords and 0 connected apps. One ₹120 licence. | Dormancy does not prove no identity/mail dependency. No password reset, suspension or removal. |
| pratyushranjan@ Workspace user | Active, no admin privileges; **hasn't signed in**; 2-step **OFF**; no passkeys/security keys or recovery contacts shown in Security; 0 app-specific passwords and 0 connected apps. One ₹120 licence. | A directory contact email is distinct from recovery configuration. No credentials or contact details retained; no account change. |
| Workspace organisation | 2-step verification is **not enforced organisation-wide**. All reviewed users are in the earlylayers.xyz root unit. | Do not enforce before confirming enrolment and recovery for every retained account; only the user can complete enrolment. No policy changed. |
| Buttondown | Newsletter identity EarlyLayers; account email research@; **Google** sign-in listed. Owner Google 2-step status observed ON. | This does not establish a separate Buttondown MFA factor, every session challenge, full team-role inventory or account recovery. |
| Vercel | API member read: 1 confirmed OWNER, pratyush738. Team security: 2FA enforcement **Disabled**. | Observed member UI did not establish the owner's native MFA status. Do not enable enforcement or revoke tokens blindly: CI/CD/member access can be affected. No secret values read. |
| Cloudflare | Existing research@ Google account resumed; member list shows one active entry. | Native role/2FA icons/dash did not provide an unambiguous textual MFA confirmation. Do not infer native enforcement from Google sign-in alone. |

Google's displayed connected applications for the research owner include Vercel, Cloudflare, Buttondown and X; this supports reliance on that Google identity but is not a review of scopes or every provider's recovery settings. No new trusted app, member, token or credential was created. Independent backup operator and off-device/provider restore remain open.

## 4. Dormant mailbox investigation — owner instruction: investigate, do not remove

| Evidence class | Result | Scope / limitation |
| --- | --- | --- |
| Current website references | No literal reference to either dormant address in tracked application source, Astro build configuration or package manifest at main `bde078a...`. | Not a search of all history, private provider settings or every untracked document. |
| X manager references | No literal address reference in README, CLOUD-PUBLISHING.md, cloud_runner.py, manager.py or publish workflow at `c50e13d...`. | Schedule, ledger and API behaviour unchanged; no hidden credential or external-login inspection. |
| Recent mail flow | Admin Email Log Search, **Last seven days**, GMT+05:30: sender and recipient searches for each dormant address returned **0**, four searches total. | Time-bounded, not all-time inactivity. This does not rule out an old account-recovery address. |
| Positive control | Same window, recipient research@: **21 results**, including known mail. | Confirms that the empty dormant-user queries were not simply an empty/unusable log surface. Subjects/recipient lists not exported. |
| Aliases | Both users show an empty custom-alias field; a generated user-alias-domain field also exists. Editors exited through **Cancel changes**, not Save. | Generated alias values are not reproduced. Custom aliases are only one dependency class. |
| Groups and storage | Directory reports no groups created. Both users: **Drive 0 bytes**, **Gmail 1 MB**, no shared-drive membership shown. | Small mailboxes are still data. Other Google/non-core services and old external recovery registrations remain unreviewed. |
| Default routing | Empty rules table displayed. | Current root configuration only. |
| Advanced routing | At root unit, no configured Routing, non-Gmail mailbox, SMTP-relay or recipient-address-map rows displayed; Configure offered. Alternative secure route and Vault journal acceptance off; no SMTP-host text displayed for outbound gateway. | Not a full SMTP/security audit. Per-user forwarding, filters, send-as and third-party historical dependencies remain unknown. |

**Recommendation:** both users are candidates for preservation-first consolidation into aliases on research@ if they are only extra addresses. They are **not cleared for deletion**. Potential licence saving is **₹240/month before tax**, not realised savings. Keep the addresses/accounts intact while completing the gates below.

## 5. Conditional migration sequence — prepared, not executed

1. Confirm who owns each identity and whether it must remain a separate Google sign-in. Extend the activity lookback and check third-party recovery/login, per-user forwarding, filters, send-as, calendars, non-core Google assets and any holds/retention requirements.
2. Obtain authorization for minimum necessary mailbox preservation. Select an appropriate supported export/copy method and restricted destination; capture message/attachment counts and sample readability. Both 1 MB mailboxes must be preserved even if they contain only service notices. Drive 0 bytes is not proof every service is empty.
3. Inventory custom/generated aliases and exact address ownership. Prepare the desired destination and a cutover/rollback schedule. An alias routes mail to another user's inbox and does not preserve a separate Google identity; aliases do not automatically transfer historical messages.
4. Obtain explicit approval for the exact accounts, preservation receipt, affected services, address reassignment timing and any destructive action. Do not reset passwords or extract recovery codes as a shortcut.
5. Execute only the approved supported migration, preserve messages and other required data, reassign addresses when available and verify controlled owner-only inbound/outbound paths. Record propagation and any failures; keep rollback evidence. Do not assume instant address reuse.
6. Verify the licence count and subsequent actual invoice after the change. Suspension alone is not a cost-saving step: Google says suspended users remain billable. Record actual savings only after the charge changes.

[Google alias guidance](https://knowledge.workspace.google.com/admin/users/add-or-delete-an-alternate-email-address-email-alias) supports free aliases on a primary account and notes propagation can take up to 24 hours. [User removal guidance](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization) requires data preservation and distinguishes Flexible-plan billing; it does not justify skipping data/identity checks. [Suspension guidance](https://support.google.com/a/answer/18507539?hl=en) states that suspended accounts remain charged. These are provider instructions, not a completed migration or proof of a usable backup.

## 6. Commercial hosting decision — prepare before commitment

The actual team is on Hobby. Vercel's [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) restrict Hobby to non-commercial personal use and define commercial use by financial purpose, which can matter before a first sale. The [Terms, updated 19 Oct 2026](https://vercel.com/legal/terms), also restrict Hobby use. Do not assume a free research website necessarily qualifies for the intended business activity; current and proposed uses need an eligibility decision now, before an affected commercial launch.

[Vercel pricing](https://vercel.com/pricing) currently lists Hobby at USD 0/month and Pro from **USD 20/month**, excluding tax. Pro adds usage-dependent costs/possible paid options; USD 20 is not a guaranteed all-in INR bill. No trial, checkout, new card, paid add-on, spend budget or plan change occurred.

For the intended professional offering, the straightforward option is a separately approved eligible paid Vercel plan, with exact checkout/currency/tax, included usage, team seats, renewal and enforceable spending controls reviewed first. If affordability/eligibility is unresolved, prepare an alternative or a written provider clarification; do not quietly introduce a recurring charge or change hosting/DNS. No support message has been sent. Legal-scope assessment of the research business remains a separate open gate.

## Next gates

Close the preservation/identity gaps before asking to remove the two users. Resolve commercial hosting and actual future costs before committing to the affected service. Review remaining provider access/scopes and recovery, then perform approved off-device/provider recovery tests. Maintain the current no-covered-entity-compensation rule, manual newsletter edition/audience approval and unchanged X queue/allowance. Domain renewal stays owner-deferred. Record 002 remains unpublished.
