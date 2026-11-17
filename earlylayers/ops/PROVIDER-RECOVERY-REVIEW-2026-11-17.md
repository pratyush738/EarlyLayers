# Provider recovery and cold-backup review — 17 November 2026 IST

Owner: Pratyush Ranjan. Review baseline: main `19be3952c5b82a691b4d89c983bbc851a7cd7252` after [PR #34](https://github.com/pratyush738/EarlyLayers/pull/34). This extends the [Google/source/mail preflight](RECOVERY-PREFLIGHT-2026-11-17.md). Configuration evidence, successful ordinary access and actual recovery are different claims.

## Actual account observations

| Provider | Dated observation | Remaining recovery gate |
| --- | --- | --- |
| Vercel | Correct owner account reached Authentication. Two email addresses are configured (owned personal and business); one passkey; GitHub `pratyush738` linked. Two-factor authentication Active; authenticator app Enrolled. Google shows a Connect control rather than a configured connection. Connected API also reports MFA/TOTP enabled. | Passkey availability away from this Mac, independent access to the existing email methods, and an owner-controlled lost-factor route are not established. No recovery-code values opened/generated. |
| GitHub | Correct `pratyush738` owner settings loaded. One verified email; password Configured; one passkey; preferred 2FA Passkeys; authenticator app Configured; GitHub Mobile Configured with one device. Google and Apple show Connect controls. | No fresh alternate-method or locked-out recovery performed. Security-key count is not established by the displayed Edit control. Recovery codes show the provider's existing Viewed status; the assistant did not open or generate them or verify owner possession. |
| Buttondown | Existing `earlylayers` account and research@ business email match. Sign in & security lists Google under Ways to prove who you are; Add another way to sign in or verify is available. | Independent sign-in/recovery remains unverified. Do not assume that adding an MFA factor alone removes a Google primary-login dependency. No factor, login method, subscriber or send changed. |
| Cloudflare | Existing account page is signed out. Continue-as business Google sign-in explicitly includes agreement to terms. | Owner must perform that sign-in before current security configuration can be read. No login submission, acceptance, recovery, DNS or tunnel change was performed in this review. |
| Google Workspace | Earlier same-date live Admin observations and owner private-browser report are retained in the linked preflight. | The owner's general sign-in report does not isolate the exact method or independent recovery-email/phone control. Ordinary sign-in is not lost-factor recovery. |

An initial GitHub sign-in view resolved to authenticated owner settings without agent-entered credentials. Vercel likewise reached settings after a verification screen; the precise completion method was not observed. Neither transition is recorded as a recovery drill. A Google connected-app entry is evidence of a grant, not proof that the provider has no other account access method; Vercel and GitHub's actual settings now provide narrower configuration evidence.

## Cold USB verification

The connected removable USB is named **EarlyLayers**. The existing encrypted image is 278,528 bytes; SHA-256 `c40858015dce198b42fdf73fee2d7e47e816dfc5b97bec11c66154641d528e63` matches the preserved copy. The preservation image was not attached at preflight. No volume formatting, image content, password or Keychain item changed.

An owner-run check file was prepared and selected in Finder. It checks the exact USB image/hash, refuses an existing preservation-image attachment or unexpected mount-location contents, uses the built-in macOS tool with explicit stdin passphrase and read-only attachment, and leaves password entry with the owner. A deliberately invalid non-secret control precedes the owner-entered password; unexpected control success stops acceptance. The password is not placed in command arguments, environment, shell variables, files, logs or chat. The owner enters it directly into the built-in image tool with terminal echo disabled and restored on exit.

The mechanism was first checked on a separate disposable image using a non-secret test password: invalid input returned Incorrect passphrase; correct input attached read-only; read-only device/volume properties were inspected; the disposable image was unmounted and ejected. That validates the local mechanism, **not the preservation password**. The first owner execution exited before the password prompt because the mount folder contained macOS’s empty `.autodiskmounted` marker. The check now permits only an empty folder or that exact zero-byte, non-symlink marker; unexpected contents still stop it. Nothing was removed. The subsequent owner-run result records the deliberately invalid control rejected, then password attachment failed. No preservation image is attached. The owner supplied the console error **Incorrect passphrase**; typed-entry details were not separately confirmed. There was no successful unlock or post-unlock file verification. Do not count the attempt as a passed password check or reset/guess the password. Earlier automatic opening does not satisfy this gate.

## Sources and next gates

[Sanitized configuration/preflight evidence](evidence/provider-backup-review-2026-11-17.json). Private account observations and the owner-run helper stay outside Git and deployed routes.

Primary provider instructions were reviewed on 17 November; they describe available product routes, not verified account possession:

- [Vercel account login methods](https://vercel.com/docs/accounts) and [two-factor authentication](https://vercel.com/docs/two-factor-authentication).
- [GitHub recovery methods and limits](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/recovering-your-account-if-you-lose-your-2fa-credentials).
- [Cloudflare account recovery](https://developers.cloudflare.com/fundamentals/user-profiles/account-recovery/). No recovery flow or provider timing was tested.
- [Buttondown account management](https://docs.buttondown.com/account): authenticator/passkey MFA and recovery options; changing a third-party-created account to username/password requires contacting Buttondown. No reset or support message initiated.
- Installed macOS `diskutil image attach --help` documents stdin passphrase and forced read-only attachment; `diskutil image create from --help` documents the disposable encrypted-image check.

Next: the owner privately retrieves the original backup password before any further attempt; a successful explicit-password unlock must precede actual read-only USB content verification; read Cloudflare after owner sign-in; confirm owner-controlled availability of existing alternative methods without disclosing secrets or removing current access. A future independent Buttondown route needs an exact reviewed account-change plan and owner credential handling. Keep another-device unlock, provider/private-state restore, independent completeness, ordinary-account retirement and human backup separate and open. No deliberate sole-admin lockout is needed to make progress.

**Checklist unchanged: 7 Verified / 2 Documented / 22 Partial / 24 Open / 5 Conditional = 60.** Phase 1 unfinished; Phase 2 active. Steps 10 and 12 remain Partial; step 11 Open. No credential/factor/grant/session, licence, payment, newsletter, approved X schedule, public research or deferred domain-renewal change.
