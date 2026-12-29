# Security

What protects restora.ae and its visitors, what each piece guards against, and the account
steps that only the business can take.

## How payment works (and why prices can't be tampered with)

restora.ae takes no payments and stores no customer data. **Every booking and payment happens
on Fresha**, which works out the price from its own catalogue on its own servers and takes the
card details on its own pages. Nothing in a restora.ae address carries a price, an order or a
customer, so there is nothing to change in a link to pay less or see someone else's booking
(the "parameter tampering" and "IDOR" attacks).

For card-security standards (PCI DSS) this is the "fully outsourced" model: the website's job
is that the booking link always leads to the genuine Fresha page and that nothing on the site
can change it. The rest of this page is mostly about that.

The 10-session package, VIP membership and corporate enquiries open WhatsApp with the price
typed in. The customer can edit that message, so **staff always charge from the price list,
never from the message.**

## In the code

| Protection                    | Guards against                                                      | Where                                                      |
| ----------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------- |
| Booking link guard            | A booking link to anything but Fresha (look-alike domains, tricks)  | `src/config/booking-link.ts`, run by `next.config.ts`      |
| Outbound link allow-list test | A planted link on the main pages to any site but Fresha/WhatsApp/IG | `frontend/e2e/booking.spec.ts`, in CI and on the live site |
| Security headers              | Framing, script injection, MIME sniffing, leaking referrers         | `securityHeaders` in `next.config.ts`                      |
| HTTPS only (HSTS, preload)    | Downgrade to plain HTTP on hostile networks                         | `Strict-Transport-Security` in `next.config.ts`            |
| Form checks on the server     | Forged form data, oversized or fake image uploads                   | `src/actions/`, `src/lib/contact.ts`                       |
| Form rate limits              | Spam floods: 5 submissions per visitor per 10 minutes, per form     | `src/lib/form-rate-limit.ts`                               |
| Honeypot field                | Simple spam bots                                                    | contact form                                               |
| Preview key                   | Guessing the owner's preview key (timing-safe comparison)           | `src/lib/coming-soon.ts`                                   |
| `security.txt`                | Researchers not knowing how to report a problem                     | `frontend/public/.well-known/security.txt` (renew yearly)  |

**The booking link guard** fails the build, locally, in CI and on Vercel, if `BOOKING_URL` is
not an `https` address on `l.fresha.com`, `www.fresha.com` or `fresha.com`, or if the
WhatsApp number differs from the one recorded in `booking-link.ts`. A wrong link can't deploy.

## In the pipeline

Branch protection (pull requests only, CI required, admins included), CodeQL, Dependabot
alerts and security updates, dependency review, GitHub secret scanning with push protection,
and actions pinned to commit SHAs. See [ci-cd.md](ci-cd.md). After every deploy and every
morning, the browser tests check the live site, including that every "Book" link still goes to
Fresha.

## Steps for the hosting and accounts

These can't be done in code, and they matter most: whoever controls these accounts controls
where visitors are sent to pay.

1. **Change any password that was ever shared in chat or email**, then turn on **two-step
   verification** for: GitHub (every member), Vercel, Fresha, Google Tag Manager and Google
   Analytics, the domain registrar, AEserver cPanel and the email accounts.
2. **Fresha** (the payment system): give staff the lowest role they need, turn on alerts for
   changes to payout bank details, and set deposits and the cancellation policy.
3. **Google Tag Manager** can run any code on every page, including code that swaps the Book
   links for a fake payment page (how card details are usually stolen). Until a tag is needed,
   either remove it (delete `GoogleTag` from the root layout and `GOOGLE_TAG` from
   `next.config.ts`) or limit **Publish** rights in GTM (Admin → User Management) to one person
   with two-step verification, and review every container version before publishing.
4. **Vercel Firewall**: add a rate-limit rule for `POST` requests to `/contact` and `/`
   (Server Actions post to the page) of about 20 per minute per IP. The in-code limit is per
   server instance; the firewall's is global.
5. **Domain**: turn on the registrar lock and DNSSEC (currently off for restora.ae).
6. **HSTS preload** (optional, slow to undo): browsers would use HTTPS for restora.ae and every
   subdomain even on a first visit. Before submitting at hstspreload.org:
   - every subdomain must work over HTTPS (webmail, cpanel and mail on AEserver included);
   - `https://restora.ae` must itself send `includeSubDomains; preload`. Today Vercel answers
     the bare domain with its own redirect and a shorter header, so set the bare domain in
     Vercel to serve the site (not "redirect") and redirect to `www` in the app, or keep `www`
     and the bare domain as they are and skip preloading.
     Leaving the list takes months, so only submit once all of this holds.

## If Restora takes payments on its own site one day

Then URL tampering becomes possible and has to be designed out from the start:

- the server recalculates every price from its own database; never trust an amount, a product
  or a discount sent from the browser;
- card details are entered only in the provider's hosted fields or page (e.g. Stripe Checkout
  or Payment Element), never on Restora's own form;
- payment confirmations come from the provider's webhook, verified by its signature, and each
  order is processed once (idempotency keys);
- order and customer IDs are random (UUIDs), and every request checks that the order belongs
  to the visitor asking;
- any link that must carry data (e.g. a payment link) is signed (HMAC) and expires.
