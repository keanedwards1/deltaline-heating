# Funnel map

How each kind of visitor moves through the site, and what to measure once real traffic exists.
There is no traffic yet, so this is a measurement plan rather than conversion data. Events are
pushed to `window.dataLayer`, ready for Google Tag Manager.

| Journey             | Entry points                                         | Path                                                 | Success              | Events                                                            |
| ------------------- | ---------------------------------------------------- | ---------------------------------------------------- | -------------------- | ----------------------------------------------------------------- |
| Urgent              | Symptom picker, Emergency Service, `/contact` banner | Safety message, then call, with callback as fallback | Call or callback     | `urgent_path`, `call_click`, `lead_submit`                        |
| Repair              | Home ZIP check, service pages, local pages           | ZIP, issue, time, details, confirmation              | Booking              | `zip_check`, `booking_intent`, `booking_step`, `booking_complete` |
| New system          | Install pages, pricing, financing, contact           | ZIP, project questions, time, details, confirmation  | Estimate booked      | `booking_intent`, `booking_step`, `booking_complete`              |
| Unsure              | Estimator, articles, symptom picker                  | Answers carried into booking                         | Booking              | `estimator_result`, `symptom_select`, `booking_step`              |
| Offer               | Banner, coupons, mega menu                           | Offer checked against ZIP and date                   | Booking with offer   | `offer_click`, `offer_rejected`, `booking_complete`               |
| Local search or ads | Service-in-city pages                                | Book with city carried through                       | Booking              | `booking_intent`, `booking_complete`                              |
| Financing           | `/financing` calculator                              | Calculator to free estimate                          | Estimate booked      | `financing_estimate`, `booking_complete`                          |
| Out of area         | Any ZIP check                                        | Lead capture, or try another ZIP                     | Lead                 | `zip_check`, `lead_submit`                                        |
| Existing customer   | Pay My Bill in utility bar and footer                | Invoice lookup to hosted payment                     | Payment page reached | `bill_lookup`                                                     |
| Job seeker          | `/careers`, role pages                               | Application prefilled with the role                  | Application          | `lead_submit`                                                     |

## What to watch first

1. **Booking drop-off by step.** Use `booking_step` to find the step losing the most people.
2. **Call versus online share.** Many HVAC customers phone, so count `call_click` as a conversion.
3. **Rejected offers.** Lots of `offer_rejected` events mean ads or links are reaching the wrong region.
4. **`call_instead` by step.** If people bail to the phone at one step, that step needs simplifying.
5. **Local page performance.** Compare booking rates across the 48 pages, and improve or cut weak ones.

## Rules for new pages

- One primary action per view, with a call-to-action above the fold.
- Phone always reachable, and urgent problems always go to a phone call first.
- Ask only for what's needed, with SMS consent optional and never pre-ticked.
- Real dates and real claims only: no fake countdowns or invented scarcity.
