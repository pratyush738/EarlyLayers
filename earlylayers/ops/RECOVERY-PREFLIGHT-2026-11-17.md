# Recovery and mail preflight — 17 November 2026 IST

Accountable owner: Pratyush Ranjan. Current production/main baseline: `f893a9f3e3ea8862ba80a38e7916f6bc93850645`. This is a read-only account/configuration check and applied local source reconstruction, not evidence of a compromise, provider-account recovery or fresh mail delivery.

## Actual current service and account evidence

The Gmail connector returned `UNAUTHORIZED` and requested reconnection. Existing browser access was used instead. Google required fresh identity verification before Admin billing could open; the owner completed it, and the subsequent actual Admin view showed **Business Base Active, three assigned licences, Flexible Plan**. Reauthentication establishes current authorised access, not recovery after losing the account or factors. No billing method, payment, licence, domain or account changed.

The research@ user is Super admin. Security shows **2-step verification ON**, organisation enforcement not enabled, **one passkey / zero security keys**, populated recovery email and phone, **zero app passwords** and **eight connected applications**: iOS Account Manager, Vercel, Cloudflare Dashboard, Notion, Squarespace, X, Google Chrome and Buttondown. This is a scoped list, not a grant-scope, device-trust or compromise audit. Contact values and location/sign-in details remain outside Git. No codes were viewed or generated, and no factor, cookie, grant, password or session was changed.

Actual root Account recovery settings:

| Setting | Observed state | Interpretation |
| --- | --- | --- |
| Super admin account self-recovery | ON | Allows the configured administrator self-recovery route; no successful recovery inferred. |
| User/non-super-admin self-recovery | OFF | Do not apply the super-admin setting to the two ordinary licensed accounts. |
| Add recovery email | ON | Permission to configure a route, not proof of access. |
| Add recovery phone | ON | Permission to configure a route, not proof of access. |

Google distinguishes contact-based automated recovery, a separate administrator self-recovery policy and support/domain verification routes. The current tenant setting was read rather than inferred from edition defaults. [Official administrator recovery](https://knowledge.workspace.google.com/admin/users/recovering-administrator-access-to-your-account), [self-recovery policy](https://knowledge.workspace.google.com/admin/users/allow-super-administrators-to-recover-their-password). No recovery wizard, reset, DNS verification or support request was initiated.

## Applied isolated source reconstruction

The exact current main commit was exported into a restricted, isolated local directory, without `.env`, browser sessions or credentials. All **149 tracked files** matched their Git blob identifiers. A fresh dependency installation from the restored lockfile installed 220 packages under Node 24.19.0. The optional `fsevents` install-script allowlist warning was retained; no approval or security preference was changed. The static build succeeded: **16 tests / zero failures, 23-page audit**. No separate new vulnerability audit is claimed.

All **26 restored HTML/XML outputs** matched current public production bytes, with expected successful statuses. This demonstrates current tracked website reconstruction. It does not restore Vercel/GitHub identities, domain control, Google mail, private/untracked research, subscriber/suppression records, access grants, secrets or a lost device. No production rollback/promotion occurred. Reconstruction observation timestamps are retained; no whole-platform recovery-time guarantee is derived from local build timings.

## Concrete pending owner checks

1. **Second-device access:** owner asked to sign in from a private iPhone Safari tab using existing credentials/factors, while leaving the Mac session intact. Report successful/unsuccessful access and method, plus independent access to configured recovery contacts; no values/codes in chat. A result is pending. Even a successful new sign-in is distinct from a lost-factor recovery.
2. **Controlled mail:** exact-reference search returned no matching attempt before drafting. An unsent research@ → previously authorised personal Gmail draft is prepared with reference **ELFORGE-20261117-MAIL-01**, no attachments/Cc/Bcc/subscribers. Approval requested for that exact message and one specified reply only. No send, receipt, authentication or delivery-time claim until the corresponding action/result exists. No blind retry if an attempt becomes uncertain.
3. **Absence:** no agreed human backup operator exists. Preserve the earlier adopted hold on new publication/distribution decisions during unavailability, and leave the already-approved X schedule unchanged. No actual absence or substitute-operator exercise was performed; the assistant is not appointed as a human backup.

## Containment and closure limits

Google's general compromised-user checklist includes suspension, which resets sign-in cookies and OAuth tokens, then activity investigation. [Official checklist](https://knowledge.workspace.google.com/admin/support/troubleshooting/identify-and-secure-compromised-accounts). Applying that blindly to the only super admin could remove the existing access path. For this desk, first establish a legitimate owner recovery route, assess real facts/logs, name the exact proposed action and obtain its required authority. This is an EarlyLayers operating judgment, not a claim that Google has certified the arrangement. Nothing was suspended or revoked to simulate a compromise.

The connected-app list identifies potential Google-identity dependencies, not proof that every provider has no alternative login/recovery. Check those paths separately before identity containment. Keep unknown Notion/Squarespace dependencies unchanged pending review. Cold backup password/another-device/provider recovery and ordinary-account retirement gates remain open.

[Sanitized observation/reconstruction receipt](evidence/recovery-preflight-2026-11-17.json). Private screenshots and exact mail draft remain restricted local artifacts, not deployment routes.

**Counts unchanged: 7 Verified / 2 Documented / 22 Partial / 24 Open / 5 Conditional = 60.** Phase 1 unfinished; Phase 2 active. Steps 10, 12 and 13 remain Partial; step 11 remains Open. Current configuration, owner reauthentication and a successful source build do not establish full continuity or provider recovery.
