# SE Ocean public company website

Founder-led work with business owners and teams: strategy and business plans, new initiatives, operating design, and websites/tools/systems. Parit Ritchai personally frames and reviews the work. SEO/Search, MarTech, AI and workshops support defined projects rather than forcing every enquiry through diagnosis.

Paritsea is the founder’s public identity, thinking and experience source. SE Ocean explains commissioned company work. Prior employer work, freelance experience and exploratory projects must remain separately labelled. See [the 30 October refresh](docs/company-refresh-2026-10-30/README.md) and its evidence matrix.

## Runtime and content

- Node.js 24 (`.nvmrc`), Astro server rendering, EmDash 1.3.1, Cloudflare Worker `se-ocean`.
- Thai URLs are unprefixed; English uses `/en`. Preserve historical redirects and language-switch context.
- Published EmDash records are the runtime source, including `website_content`, `site_pages`, `site_media`, articles and cases. `seed/website/` holds reviewed import sources, not a code fallback.
- `/start` uses `CompanyContact.astro`; `StartPage.astro` is an older offer flow, not the main company intake.
- `traction-os/` is a separate internal application and deployment.

## Development and release

```sh
npm run dev
npx emdash seed seed/seed.json --validate
npm run cms:validate
npm run typecheck
npm run build
npm run test:smoke
node scripts/test-company-measurement.mjs
```

Inspect `dist/server/wrangler.json` and Cloudflare authentication before release. Back up remote D1 and affected media metadata before CMS writes. Use a scoped native revision migration; never bulk-reseed production or overwrite pending drafts. Deploy the checked generated config and record the Worker version. Restore matching Worker/content references for rollback.

## Measurement and privacy

The single consent-gated event path is `src/scripts/company-privacy.ts`. GA4 uses the owner-confirmed company property `431226490`, stream `7618657504`, measurement ID `G-8QT728RB52`. GTM `GTM-MCGF8JP9` exists but is not loaded alongside the direct Google tag. Meta remains disabled. See the refresh measurement/operations document for triggers, safe parameters and verification status.

Old README positioning and pricing references are retained in `docs/archive/README-before-company-refresh-2026-10-30.md` as historical context, not current commercial authority.
