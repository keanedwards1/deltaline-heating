# Deltaline Heating & Air

Marketing and booking site for a residential HVAC company serving the Bay Area and Central Valley.
"Deltaline" and all business details are placeholders. See [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)
before going live.

## Stack

Astro 7, React islands, TypeScript, Tailwind CSS 4, Bricolage Grotesque, Instrument Sans and Caveat fonts, Nano Stores, Zod, React Hook Form. Tests use
Vitest, React Testing Library, MSW, Playwright and axe. Hosted on Vercel.

Pages are static HTML. JavaScript loads only for interactive pieces, and only `/api/*` runs on a server.

## Getting started

Requires Node 22.23.4 or newer (`.nvmrc` pins Node 24).

```sh
npm install
npm run dev        # http://localhost:4321
```

| Command                 | Purpose                                                            |
| ----------------------- | ------------------------------------------------------------------ |
| `npm run build`         | Production build to `.vercel/output`                               |
| `npm run check`         | Type check                                                         |
| `npm run lint`          | ESLint                                                             |
| `npm run format`        | Prettier                                                           |
| `npm test`              | Unit and component tests                                           |
| `npm run test:watch`    | Tests in watch mode                                                |
| `npm run test:coverage` | Tests with a coverage report                                       |
| `npm run test:e2e`      | Playwright tests. Run `npx playwright install chromium` once first |

`astro preview` isn't supported by the Vercel adapter, so Playwright runs against the dev server.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New > Project** and import the repository. Astro is detected automatically.
3. Set `PUBLIC_SITE_URL` to your real domain so canonical URLs and the sitemap are correct.
4. Deploy. With no other variables set, bookings and forms use the mock provider.

To try it from the terminal instead, run `npx vercel`.

## Where things live

| To change                          | Edit                                       |
| ---------------------------------- | ------------------------------------------ |
| Name, email, license, hours, stats | `src/data/site.ts`                         |
| Phone numbers                      | `src/data/regionMeta.ts`                   |
| Regions and city pages             | `src/data/regions.ts`                      |
| ZIP code coverage                  | `src/lib/serviceArea.ts`                   |
| Services                           | `src/data/services.ts`                     |
| Offers and the announcement bar    | `src/data/offers.ts`                       |
| Reviews, FAQs and blog posts       | `src/data/`                                |
| Colors, type and spacing           | `src/styles/global.css`                    |
| Photos                             | `src/assets/photos/`, `src/data/photos.ts` |

Adding an entry to a data file creates its page and adds it to menus and the sitemap.

## Integrations

Components never call vendors directly. To connect ServiceTitan, call tracking, analytics or a
reviews platform, see [src/integrations/README.md](src/integrations/README.md).
