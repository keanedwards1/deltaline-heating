# Launch checklist

Everything below is placeholder or sample content. None of it should go live as it stands.

## Business details

- [ ] Choose the final brand name and clear it (trademark search, CSLB, domain). "Deltaline" has not been checked.
- [ ] Replace the logo and favicon (`src/components/ui/Logo.astro`, `public/favicon.svg`).
- [ ] Replace the `CSLB #000000` license number and confirm the license class.
- [ ] Replace phone numbers, addresses, email, hours and social links.
- [ ] Set the real domain as `PUBLIC_SITE_URL` in Vercel.

## Claims that must be true

These appear on the site. Each needs to be accurate or removed.

- [ ] The owner's note on the homepage and About page. "Dana Reyes" is invented, so use a real person and their own words, or remove it (`src/components/sections/OwnerNote.astro`).
- [ ] Handwritten captions such as "Boots off at the door, every time"
- [ ] Rating, review count, years in business and homes served (`src/data/site.ts`)
- [ ] The "12 cities with local crews" stat on the About page
- [ ] Replace all 72 sample reviews with real, verifiable ones and remove the "Sample reviews" note
- [ ] Licensed, bonded and insured
- [ ] 24/7 emergency line and same-day service
- [ ] Upfront written pricing and diagnostic fee credit
- [ ] Technician name, photo and arrival texts (the "Andre R." card is an example)
- [ ] EPA certification, labor warranty and permit handling
- [ ] Payment methods in the footer
- [ ] Careers: open roles, locations and benefits. California pay transparency rules may apply.

- [ ] Prices: the diagnostic fee, after-hours fee and every range (`src/data/pricing.ts`)
- [ ] "Free in-home estimate", "credited toward the repair" and the callback response times
- [ ] Radiant heating: confirm the business really offers this service, and keep or remove it (`src/data/services.ts`)
- [ ] Each of the 48 local notes (`src/data/localPages.ts`) and the good/better/best tiers
- [ ] The About page: company history, team names and credentials are invented
- [ ] Warranty terms on `/warranties`
- [ ] Sample articles: have a technician review them before publishing
- [ ] Careers: real pay ranges, which California requires in job postings for most employers

## Legal review

- [ ] Privacy policy, including CCPA/CPRA rights and a working "Your privacy choices" process
- [ ] Terms of use and accessibility statement
- [ ] Offer terms, prices and expiry dates (`src/data/offers.ts`)
- [ ] Financing wording: use your lender's approved disclosures, especially for any rates or payments
- [ ] SMS consent wording, reviewed against TCPA rules and your texting provider's requirements

## Content accuracy

- [ ] Have a licensed technician review the symptom picker, especially the safety guidance, and all service copy
- [ ] Review the estimator rules for your market (`src/lib/estimator.ts`)
- [ ] Check city climate, housing and utility details with local staff
- [ ] Verify any rebate or incentive mention against current programs
- [ ] Confirm ZIP rules match real dispatch zones (`src/lib/serviceArea.ts`). The broad prefixes also cover towns outside the launch cities.

## Going live

- [ ] Replace stock photos with real job and team photos (`src/data/photos.ts`). Stock photos of people must not be presented as your staff.
- [ ] Check every remaining stock photo for other companies' branding. The heat pump, AC repair and thermostat photos show small third-party logos.
- [ ] Confirm the Pexels license terms for each photo you keep, and fill in the two unknown photographers in `src/assets/photos/CREDITS.md`
- [ ] Connect payments to your provider's hosted page (`PaymentProvider`, `src/integrations/types.ts`). Never take card details on this site.
- [ ] Replace the financing calculator's sample rates and have the wording approved by your lender
- [ ] Confirm the Text Us number can receive texts. A landline can't unless it's text-enabled.
- [ ] Connect ServiceTitan, or another booking provider (`src/integrations/README.md`)
- [ ] **Remove the "Demo mode" notice** from `src/pages/book/confirmed.astro`
- [ ] Make sure leads and bookings reach a real person. The mock provider discards them.
- [ ] Add rate limiting or bot protection to `/api/*`. The honeypot alone won't stop determined bots.
- [ ] Add Google Tag Manager, a consent banner if needed, and call tracking
- [ ] Add a social sharing image for link previews
- [ ] Set up Google Business Profiles for each real location
- [ ] Update the `.github/workflows/ci.yml` branch rules once the repository is on GitHub
