# WritEasy landing page

Run `npm ci` and `npm run dev` to view the prelaunch page locally. Run `npm run lint`, `npm run typecheck`, and `npm run build` to check the project. Checkout routes require a Node.js runtime.

## Client inputs

Use `.env.local` for local configuration and the client's Vercel project settings for production. A confirmed `WHATSAPP_NUMBER` with country code `91` enables the support link. Set `YOUTUBE_URL` and optionally `YOUTUBE_THUMBNAIL_URL` to show the walkthrough. The workbook gallery includes the cover, the comparison pages, and the supplied interior pages.

Set `APPROVED_POLICIES_JSON` to a JSON object keyed by `Shipping Policy`, `Refund & Replacement`, `Privacy Policy`, and `Terms of Use`. Each value is an array of paragraphs. Seller details appear once both the seller name and public business address are available. The FAQ points to the sample gallery while the walkthrough is pending. Confirm this wording before publication.

## Hosted checkout

The purchase buttons open the prelaunch dialog by default. [Razorpay Hosted Checkout](https://razorpay.com/docs/payments/payment-gateway/web-integration/hosted/integration-steps/) creates a separate Razorpay order for each payment. The shipping form collects the six required delivery fields and stores them on the provider order for fulfilment. The callback verifies the Razorpay signature and fetches the order and captured payment. A verified payment at the workbook price defined in `lib/content.ts` grants a short-lived confirmation cookie. Shipping is included in that price. Direct visits to `/thank-you` show the unverified status.

Set `CHECKOUT_SITE_URL` to the HTTPS production site origin, allowlist it with Razorpay, and enable automatic capture. Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in the server environment and generate a distinct `CHECKOUT_SESSION_SECRET` of at least 32 characters. Configure `APPROVED_POLICIES_JSON`, `SELLER_NAME`, `BUSINESS_ADDRESS`, and `WHATSAPP_NUMBER` before setting `CHECKOUT_ENABLED=true`. Rebuild with the approved configuration. Exercise success, cancellation, and failed payment with Razorpay test keys before enabling live payments. If the client chooses a dashboard Payment Page, confirm its return mechanism and adapt the server verifier to that flow.

## Analytics

The Meta Pixel base code in the root layout sends `PageView` on document load. The app also emits local `writeasy:analytics` events for `PageView`, `ViewContent`, `VideoPlay`, `CheckoutInterest`, `InitiateCheckout`, and verified `Purchase`. The event payload contains the name, product value and currency where applicable, placement for checkout clicks, and an opaque order-derived `eventId` for purchases. Additional Meta events remain local until their consent and privacy configuration is approved. Use the same event ID for browser and future server events. Browser storage deduplicates repeat visits. A future server event sender needs durable storage for cross-device deduplication.
