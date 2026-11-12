# EarlyLayers privacy notice — review draft

**13 November 2026 · Owner: Pratyush Ranjan · Unpublished.** Proposed public wording follows. This file belongs in the private operations review; it is not a website route. Provider contract acceptance, the separate API dependency, desk retention decisions and appropriate legal review remain open. Do not turn the review date into a public effective date before release.

## Proposed public wording

### Who operates EarlyLayers

EarlyLayers is operated by Pratyush Ranjan. For questions about your information, contact [research@earlylayers.xyz](mailto:research@earlylayers.xyz).

### Reading the website

The website is hosted by Vercel. Delivering and protecting a website involves processing network and request information, which can include an IP address, requested page and technical browser information. Our website code currently includes no advertising scripts or visitor-analytics package. This does not prevent providers from maintaining operational and security records.

Cloudflare provides domain-name service (DNS) for the website. The main website and `www` records currently point to Vercel without using Cloudflare's HTTP proxy.

Fonts are served from the EarlyLayers website. The entry animation uses a temporary browser-session timestamp, `elWipe`, to coordinate the transition to the home page. It is not a subscriber identifier.

### Subscribing to the newsletter

The subscription form sends your email address to Buttondown. Buttondown also processes subscription and service information, including IP address, referring-page information and subscription timestamps. It stores subscriber data in the United States and uses other providers to operate and deliver the service. See [Buttondown's processing agreement](https://buttondown.com/legal/data-processing-agreement) and [subprocessor list](https://buttondown.com/legal/subprocessors).

The standard signup flow asks you to confirm your subscription by email. A welcome email is configured to follow confirmation. We use the newsletter for EarlyLayers research and notes. You can unsubscribe using the link in an edition.

We currently have Buttondown's email-open tracking, email-click tracking and archive web analytics switched off. Outgoing links include campaign information through UTM parameters. Buttondown also uses service and anti-abuse mechanisms; these settings do not mean that no technical information is processed.

### Contacting us

If you email EarlyLayers, we receive your address, message and accompanying email information in Google Workspace. We use it to handle the correspondence. Please avoid sending credentials or unnecessary sensitive information.

### Retention and requests

Provider operational records, subscriber information and correspondence have different retention and deletion processes. Unsubscribing does not necessarily erase all records: Buttondown can retain suppression information to prevent an address being subscribed again accidentally. Backups and applicable retention requirements can also affect deletion.

We currently have no organisation-wide automatic expiry set for stored email correspondence. You can ask us about its deletion using the contact below.

You can ask about access, correction, export or deletion by emailing research@earlylayers.xyz. We may need to verify control of the relevant address before sharing or changing private information. We will assess the request and explain the action taken and any information that must be retained.

### Other websites and changes

Source links and social links lead to services with their own privacy practices. This notice describes the EarlyLayers website, newsletter and contact flow. Material changes will be reflected in a dated update.

## Publication gates and claim checks

| Proposed statement | Current basis | Gate |
| --- | --- | --- |
| Named operator/contact | Owner declarations and public About page | Owner review of the complete notice; no invented incorporation, address or registration. |
| Hosting/local fonts/session state/no analytics package | Main `72011aeb91ca52340102c5be2878aa6236c4fcec`; source and Vercel setup screens read on 13 Nov | Recheck exact release source and actual provider settings before publication. Do not turn absent measurement into zero readership. |
| Buttondown tracking, UTM and welcome settings | Signed-in EarlyLayers settings read on 13 Nov | Dated observation only; no fresh signup or delivery test. Check exact signup confirmation requirement/any hidden override before an unconditional flow claim. |
| Buttondown data/storage | [DPA](https://buttondown.com/legal/data-processing-agreement), [subprocessors](https://buttondown.com/legal/subprocessors), [canary explanation](https://docs.buttondown.com/canary-links) | Public provider statements; accepted terms, transfer assessment and actual fields/consent records still need review. |
| Suppression/deletion | [Deletion documentation](https://docs.buttondown.com/deleting-and-recovering-data) and [cleanup documentation](https://docs.buttondown.com/subscriber-cleanup) | Default soft deletion described by provider, not tested erasure; reconcile local exports and actual account overrides. |
| Retention/request handling | Separate proposed procedure | Owner must adopt a justified schedule and accountable workflow; applicable rights/deadlines and exceptions need appropriate review. No arbitrary universal period or legal compliance claim. |
| Cloudflare | After owner sign-in, main/www records show DNS only to Vercel. Separate `api` tunnel is proxied but Down, with 0 active replicas/routes | Main-site DNS/HTTP distinction resolved within observed records. The separate API's purpose, historical data and dependency remain open; do not claim no Cloudflare HTTP services across the whole domain. No connector/token/DNS or renewal change. |
| Workspace correspondence / terms | Root Gmail policy has no automatic deletion. Owner-approved explicit CDPA acceptance is saved; the separate European-law indication remains Not accepted | Historical contract/version assessment and wider retention/copy handling remain open. Acknowledgement/review targets are adopted, not a universal deletion schedule. See the [review decisions](PRIVACY-REVIEW-GATES-2026-11-13.md). |
| Vercel contract / plan | Public DPA names Pro/Enterprise; actual team is Hobby | Resolve actual role/contract scope and plan eligibility. No provider DPA or legal adequacy is certified here. |

Before release: settle the gates above, check provider contracts and any applicable India/cross-border obligations with appropriate expertise, assign a public effective date, add a discoverable footer link and a concise link beside signup, and run normal full tests plus exact preview/production review. Source reuse permissions are handled separately and are not granted by this notice.
