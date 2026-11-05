# Integrations

UI code never calls a vendor. Browser code calls `/api/*`, and those endpoints use the
providers returned by `getProviders()`. Changing vendor means changing what lives in this
folder, not components.

| Interface             | Used by                              | Purpose                                            |
| --------------------- | ------------------------------------ | -------------------------------------------------- |
| `BookingProvider`     | `/api/availability`, `/api/bookings` | Time windows and bookings                          |
| `LeadProvider`        | `/api/leads`                         | Contact and estimate forms                         |
| `PaymentProvider`     | `/api/pay`                           | Finds an invoice and returns a hosted payment link |
| `ServiceAreaProvider` | `/api/availability`, `/api/bookings` | Server-side ZIP check                              |
| `AnalyticsProvider`   | `src/lib/analytics.ts`               | Conversion events                                  |

The ZIP checker in the browser uses `src/lib/serviceArea.ts` directly so results are instant.
The server re-checks every booking through `ServiceAreaProvider`.

## Connecting ServiceTitan

1. Create an app in the ServiceTitan developer portal and collect the client ID, client secret,
   app key and tenant ID.
2. Add them to Vercel as `SERVICETITAN_*` environment variables. Never prefix them with `PUBLIC_`.
3. Confirm the current endpoints and required fields in the ServiceTitan API docs. Field names
   in `toServiceTitanBooking` and `toServiceTitanLead` are starting points, not a verified contract.
4. Implement the stubbed methods in `src/integrations/servicetitan/index.ts`. Fetch and cache the
   OAuth token on the server.
5. Decide how website bookings enter ServiceTitan: as bookings for a CSR to review, or as jobs
   scheduled directly. Availability depends on this choice and on the account's capacity setup.
6. Set `INTEGRATION_PROVIDER=servicetitan`. Until the methods are implemented, the booking and
   lead forms show a call-us fallback, because the endpoints return `503`.

To use ServiceTitan's hosted scheduler instead, replace the `BookingFlow` island on
`src/pages/book.astro` with the embed and keep the rest of the site as it is.

## Other integrations

- **Call tracking:** every phone number renders through `PhoneLink.astro` with
  `data-phone-link`, so a dynamic number insertion script has a single selector to target.
- **Analytics:** `track()` pushes typed events to `window.dataLayer`, which Google Tag Manager reads.
- **Reviews:** replace `src/data/reviews.ts` with a fetch from your reviews platform at build time.
