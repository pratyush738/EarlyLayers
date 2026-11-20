# Mail authentication review 20 November 2026

Internal operational receipt. The single reported DKIM failure remains unexplained. Google Admin currently reports DKIM signing active, and the public selector exists; neither establishes why a particular receiver rejected a signature on 17 November. No signing, routing, DNS or enforcement setting was changed.

## Reports actually analysed

| Reporter and UTC window | Observations | Authentication and limit |
| --- | ---: | --- |
| Google, 17 November 00:00:00–23:59:59 | Two rows, count one each | One aligned DKIM pass and one fail for the Google selector; aligned SPF passed in both. No failure reason, message identifier or exact recipient in the aggregate. |
| Microsoft, 17 November 00:00 through 18 November 00:00 | One row, count one | Aligned DKIM and SPF passed; no message-level receipt. |

The policy in these reports is monitoring (`p=none`). All three reported evaluations satisfy DMARC through aligned SPF, including the DKIM-fail row. These are aggregate observations, not a deduplicated count of unique messages or evidence of inbox placement. Original attachments and extracted details remain private.

## Google Admin and DNS checks

The owner completed Google's identity check. Email Log Search was queried for 17 November 05:30 through 18 November 05:30, GMT+05:30, corresponding to the report's UTC day. Research sender plus the reported failing source IP returned zero results. Removing only the IP filter returned three outgoing messages: the already approved owned-account test and the two already approved outside enquiries. No new message was sent.

All three details pages showed 1/1 delivered. Two timelines ended at a Google internal server; the reviewer enquiry ended at an external SMTP server with TLS. Those are the exact provider trace outcomes, not proof of a human reading, inbox placement or a reply. The available views did not expose receiver DKIM verification or connect the aggregate failure to one message. The SPF/DKIM/DMARC passes actually observed in the 17 November owned-account test remain separately dated in [recovery preflight](RECOVERY-PREFLIGHT-2026-11-17.md).

The Gmail Authenticate email page showed **Authenticating email with DKIM** for earlylayers.xyz. Read-only DNS lookups returned the `google._domainkey` public key, Google SPF and monitoring DMARC records. No secret or private mail identifiers are included in this repository. The available log evidence does not establish which message failed or its cause.

## Next gate

Keep the exception open. Obtain an original receiver header/failure reason for the affected message, or inspect further actual reports for recurrence before attributing a cause. If later evidence justifies another owner-only test, prepare its exact message/accounts and obtain approval before sending. Do not resend the outside enquiries, rotate a functioning key or strengthen DMARC solely to make this checklist look complete.

Google explains that DMARC can pass with either aligned SPF or aligned DKIM: [DMARC setup](https://knowledge.workspace.google.com/admin/security/set-up-dmarc). Its [DMARC troubleshooting guide](https://knowledge.workspace.google.com/admin/security/troubleshoot-dmarc-issues) describes report/log investigation. Possible general causes are not a diagnosis of this case.

Step 23 remains Partial: a dated initial report analysis and log investigation exist, but a representative monitoring series and this exception's resolution do not. No account, plan, payment, recipient or domain-renewal change.
