# Club accounts (B2B) - how it works

Internal guide. The site is static, so club pricing and club details live **only in Stripe**, never in this repo (both repos are public).

## Flow

1. **Apply** - a club submits the form on `/clubs` (Formspree `xbdzakae`, subject "New Club Account Application").
2. **Approve** (manual) - in Stripe:
   - Customers → **Add customer**: club name, invoice email, address.
     Metadata: `club_account` = `JGG-C001` (next number), `abn`, `contact_name`, `phone`.
   - Apply the club's pricing level as a **customer coupon** (Customer → Actions → Apply coupon):
     - Standard - no coupon
     - Partner - the partner coupon (duration: forever)
     - Launch - the launch coupon (duration: once, first invoice only)
     (Rates and coupon names are kept in Stripe only.)
   - Reply to the club with their **club account number** and the reorder link:
     `https://www.justgoodgrips.com/clubs/order/`
3. **Reorder** - the club submits `/clubs/order` (subject "Club Reorder: <club> (<account>)"). No prices are shown or sent.
4. **Invoice** - in Stripe: Invoices → **Create invoice** → pick the Customer → add the products → the customer coupon applies automatically → set due date (e.g. 14 days) → **Send**. Stripe emails the PDF and a pay page and handles reminders and paid status.
   Tip: for a repeat order, open the club's last invoice → **Duplicate**.

## One-time Stripe setup

- Products/Prices (one-time, AUD) for wholesale: 3 Pack, 12 Pack and 60 Pack, at the standard wholesale rates from the internal pricing sheet. Do not record the amounts in this repo.
- Coupons for the Partner and Launch levels. Do not create promotion codes for them, so they can't be used on the public checkout.
- Settings → Billing → Invoices: add ABN, business address and default footer; enable automatic reminders.
- Optional: **Custom domain** (Settings → Custom domains), e.g. `pay.justgoodgrips.com`, via a CNAME at the domain registrar. Paid add-on - check the current price first. After it's live, update the player Buy links in `index.html` to the new domain.
- Optional: on the player 12-pack Payment Link, set **After payment → Redirect** to `https://www.justgoodgrips.com/thanks`.

## Club account register

Keep the list of account numbers in Stripe (search customers by metadata `club_account`). Do not add it to this repo.
