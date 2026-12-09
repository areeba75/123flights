# 123Flights: legal, privacy and trust facts awaiting owner approval

First audit 5 Dec 2026; compliance-safety review 5 Dec 2026. Nothing below may be filled in with a guess. Each
item needs the business owner's written confirmation (and, for legal wording, their adviser's approval) before
it goes on the site. **Launch blockers** must be resolved before the site goes live or enquiry emails are switched
on (`ENQUIRY_EMAIL_ENABLED=true`).

## 1. Company identity (launch blocker)

Needed for the privacy notice, future Terms and About Us.

- [ ] Legal name of the company that operates 123Flights (and whether "123Flights" is a trading name).
- [ ] Companies House number.
- [ ] Registered office address (and a trading address, if different, for the Contact page).
- [ ] ICO registration (data protection fee) number, in the name of that company.
- [ ] Who handles privacy requests (the default is sales@123flights.co.uk; a dedicated address is optional).

## 2. ATOL and IATA (launch blocker for showing any accreditation)

**Current state: hidden.** The client supplied ATOL artwork (number ATOL 74904, read from the artwork) and IATA
artwork on 23 Nov 2026. They are stored in `accreditationRecords` in `src/config/site.ts` with `confirmed: false`,
so no ATOL or IATA logo, number, trust-strip item, top-bar badge or footer ATOL statement is shown anywhere.

To show them, the owner must confirm in writing:

- [ ] **Who holds ATOL 74904**, checked on the CAA ATOL register, and 123Flights' relationship to it:
  - 123Flights' operating company is the licence holder, with "123Flights" listed as a trading name; or
  - 123Flights is an authorised agent of another ATOL holder. In that case, give the holder's legal name and
    number, and the approved wording for showing that relationship.
- [ ] Which products are sold under the ATOL (for example flight-only sales as principal, flight-inclusive
      packages) and which are not (for example flight-only tickets issued immediately as agent for the airline).
      The site must never say that every booking, or every flight-only sale, is ATOL-protected.
- [ ] The **IATA agency code** and the entity it belongs to. Without it, the IATA logo stays hidden.
- [ ] The display label for each item (the `label` field), describing the confirmed relationship exactly.
- [ ] Then set `confirmed: true` on that record. One switch restores the display in the top bar, trust strip and
      footer.
- [ ] ABTA or any other scheme: not shown. Add only with membership number and official artwork.

## 3. Footer ATOL statement (shown only once ATOL is confirmed)

- [ ] Approval of the statement wording (client-supplied 25 Nov 2026): "Some of the flights and flight-inclusive
      holidays on this website are financially protected by the ATOL scheme. ATOL protection does not apply to all
      holiday and travel services listed. Please ask us to confirm what protection may apply to your booking. For
      more information about financial protection and the ATOL Certificate go to …". It must match the confirmed
      relationship in section 2 (for an agent, it may need to name the ATOL holder).
- [ ] Approval of the address. Checked 5 Dec 2026:
  - the printed address `www.atol.org.uk/ATOLCertificate` returns 404 (it redirects to a missing CAA page);
  - `https://www.atol.org/about-atol/atol-certificates/` returns 200.
  
  The displayed text and the link now both use `www.atol.org/about-atol/atol-certificates`, so what visitors read
  matches where they land. Confirm this is the address the CAA currently requires.
- [ ] The footer cards' "Verify" link goes to `https://www.caa.co.uk/atol-protection/check-an-atol/` (200 on 5 Dec 2026).

## 4. Privacy notice (launch blocker)

`/privacy-policy` is an **incomplete draft**. It stays reachable because the forms link to it, but it shows an
"Incomplete draft, not yet approved" notice listing what is missing, and every gap is marked
"[…: to be confirmed]". `noindex` only keeps it out of search results; it does not make an incomplete notice
compliant. `siteConfig.privacyPolicyApproved` stays `false` until all of this is done:

- [ ] Company identity and ICO number (section 1).
- [ ] Lawful basis for each use (replying to an enquiry; marketing emails).
- [ ] Enquiry retention period, and when leads that become bookings are deleted.
- [ ] Hosting log retention (Vercel plan setting).
- [ ] The team mailbox provider that receives enquiry emails.
- [ ] International transfer safeguards (Vercel and Resend are US companies).
- [ ] What booking data is shared with airlines and suppliers, and on what basis.
- [ ] Approval of the full wording by the owner (and adviser). Then remove the placeholders and the draft notice,
      set `privacyPolicyApproved: true`, set the page to index and add it to `sitemap.ts`.

## 5. Marketing opt-in

The forms have a separate, unticked box: "Email me fare deals (optional)" on flight forms, "Email me holiday ideas
and offers (optional)" on the holiday form. The line under it says details are used to reply, and to send offers
only if the box is ticked. The choice and the time received appear in the enquiry email.

- [ ] Where opted-in addresses are kept and how offers are sent (no mailing-list tool is connected yet).
- [ ] An unsubscribe link in every marketing email (today: "email us to stop").
- [ ] Once Sanity lead storage is built: store the consent flag and timestamp on the lead (CLAUDE.md, Phase 3 TODO).

## 6. Cookies and similar technologies

Audited 5 Dec 2026 in headless Chrome. Every page type was visited (home, flights, results, flight details,
airline guide, holidays, country page, quote, contact, privacy, thank-you), scrolled, header menus opened, and a
quote form submitted locally. The audit checked cookies (Chrome cookie jar), `Set-Cookie` headers, localStorage,
sessionStorage, IndexedDB, Cache Storage, service workers, and the host of every network request:

| Target | Cookies | Set-Cookie | Browser storage | Service workers | Request hosts |
|---|---|---|---|---|---|
| https://123flights.vercel.app (live) | none | none | none | 0 | the site only |
| Local production build of this branch | none | none | none | 0 | the site only |

Fonts are self-hosted, and there is no analytics, chat, map, video or advertising script. On today's evidence, no
cookie consent banner is needed. Limits of this result:

- [ ] **Vercel preview deployments** can add the Vercel Toolbar (it uses cookies and storage) for signed-in team
      members. It does not appear on production, but turn it off for previews shared with the client if wanted.
- [ ] **Re-audit before adding any third-party service** (analytics, Vercel Analytics or Speed Insights, chat widget,
      embedded map or video, ad pixels). Non-essential cookies or storage need a consent mechanism (PECR) and a
      cookie policy before they load.
- [ ] Re-run the audit on the custom domain once it is connected, and after the Sanity integration.

## 7. Pages not built (not linked anywhere on the site)

- [ ] **Terms and conditions** (launch blocker before taking bookings or payments): booking terms, ATOL and Package
      Travel information, cancellation, liability. Supply approved terms; we will not draft them.
- [ ] **Cookie policy**: not needed while section 6 holds. Required before adding non-essential cookies or storage.
- [ ] **About Us**: needs approved company facts (section 1) and, if mentioned, confirmed accreditations (section 2).

The footer "Legal" column lists only the privacy policy, and a crawl of 66 pages on 5 Dec 2026 found no link to
`/terms`, `/cookie-policy` or `/about-us` and no broken internal links. Add those links (in `src/config/site.ts`)
only in the same change that builds each page.

## 8. Campaign launch checklist

Applies to `/ethiopian-airline`, `/flight-to-africa` and `/flights-to-caribbean`.

### Completed technical work

- [x] Each exact path serves the landing page. The trailing slash redirects once with HTTP 308 and preserves UTMs, `gclid`, `gbraid`, `wbraid` and `fbclid`.
- [x] Campaign tests cover route and destination prefills, enquiry attribution, delivery errors, duplicate prevention and phone clicks with mocked delivery.
- [x] A local check of the real enquiry endpoint with a mocked Resend provider confirmed each campaign's source, destination and click IDs in the email payload, a single send for concurrent duplicates, and an error on provider rejection.
- [x] The pages emit form-start and call-click events to a test data layer. Quote-success events require server-confirmed delivery.

### Business approval

- [ ] Confirm the operating company's legal and trading names, registration details and privacy contact. Approve the privacy notice, including enquiry and click-ID retention and disclosures for the providers in use. See sections 1 and 4.
- [ ] Approve the receiving inbox and sending domain for campaign leads. Confirm Google Ads conversion actions, Meta event ownership and the consent approach for advertising tags. Approve the cookie policy before enabling consent-requiring tags. [ICO guidance on storage and access technologies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/)

### Live production verification

- [ ] Verify the production sending domain in Resend and set the server-only `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL`. Enable `ENQUIRY_EMAIL_ENABLED=true` after approval, then use an authorised synthetic test to confirm the team inbox receives a single attributed enquiry. [Resend domain verification](https://resend.com/docs/dashboard/domains/introduction)
- [ ] Recheck the three final URLs, redirect query retention and canonicals on the advertising domain using synthetic parameters.
- [ ] Implement the approved consent controls and Google Ads and Meta integrations. Check consent grant, refusal and withdrawal on the final domain. Verify that each accepted quote produces one conversion in Google Ads and Meta and that failed or repeated submissions produce no extra conversion. Check call-click events separately. If Meta Pixel and Conversions API both report a lead, verify deduplication. [Google Tag Assistant consent checks](https://support.google.com/tagassistant/answer/12005833?hl=en-gb) · [Meta Conversions API](https://business-auth.facebook.com/business/tools/conversions-api)

The privacy notice is still a draft. Production email delivery is unverified, and the repository has no live conversion tags or consent controls for advertising. These are open items for an enquiry campaign with conversion tracking.
