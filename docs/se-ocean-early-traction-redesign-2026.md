# SE Ocean early-traction website redesign

## Audit summary

### Preserve

- The English-root and Thai `/th` structure, canonical and hreflang logic, structured data, sitemap generation, and server-rendered EmDash architecture.
- The problem-first philosophy, evidence boundaries, founder accountability, real case library, working method, and the existing four-depth service pathway.
- Existing educational and problem-pattern URLs. They remain useful trust and search surfaces even when they are not the shortest buying path.
- Problem First Read as the broader bounded entry for consequential situations that do not fit the current commercial wedge.

### Commercial friction

- The live header asks a new visitor to understand three conceptual navigation groups before presenting one obvious next step.
- The homepage starts with the broad practice thesis. It is accurate, but slower than a referred founder needs.
- The current paid gateway is clear only after reaching a long, methodology-led service page. The USD 750 offer is broader than the low-risk willingness-to-pay test requested for this experiment.
- The leader-dependency problem exists in the site, but it is one item among many rather than the dominant recognition path.
- The contact flow is responsible but visually and cognitively heavier than the five facts needed to begin.
- Existing first-party measurement uses a useful privacy-safe bridge, but it does not yet expose the experiment events required to compare recognition, offer, proof, price, and contact behaviour.

### Move deeper, do not delete

- Full service architecture, methodology, authority model, technology-adoption material, decision tools, and specialist applications remain public, but sit after recognition and purchase clarity.
- The evidence library continues to distinguish real work, founder practice contexts, synthetic artifacts, reported outcomes, and unsupported claims.
- Search and FAQ remain available but leave the primary navigation.

## Revised information architecture

Primary navigation:

1. Problems
2. How We Help
3. Cases
4. Insights
5. About
6. EN / TH
7. Start Here

Primary commercial path:

`Home → Decision Bottleneck problem → Decision Bottleneck Review → Start / context submission`

Trust path:

`Home or problem page → Real case → About / How We Work → Start`

Broader-problem path:

`Article or referral → Problems → Problem First Read or relevant deeper service`

## New canonical pages

- `/start` and `/th/start`: price-visible commercial starting point and low-friction form.
- `/problems/decision-bottleneck` and Thai equivalent: shareable recognition page for founder-led outreach and referrals.
- `/services/decision-bottleneck-review` and Thai equivalent: the current fixed-fee entry offer.

Existing problem and service pages remain available. No high-value content is removed.

## Experiment configuration

The active wedge is stored in `src/data/commercial-experiment.ts`. Headline, subheadline, offer name, price, CTA, target situation, deliverables, featured proof, paths, and experiment ID are changed in one place.

## Redirect position

- `/start` is retired as a redirect and becomes a real page.
- Existing legacy redirects remain intact.
- The existing leader-exception URL remains available as a broader educational problem page; the new decision-bottleneck URL serves the commercial experiment and is not a replacement for that content.

## Measurement contract

The privacy-safe local data layer records route and campaign vocabulary only. It never records form content, names, email addresses, or company information.

- `entry_offer_view`
- `entry_offer_cta_click`
- `problem_page_view`
- `case_view`
- `pricing_view`
- `contact_start`
- `contact_submit`

Event context includes language, public path, referring page, experiment ID, UTM source, and UTM campaign when present.

## Commercial sanity check

- **Visitor A — referred founder with decision overload:** home recognition leads to the USD 450 review, its bounded contract, and a four-field start form without requiring the visitor to learn the full method.
- **Visitor B — COO with a wider workflow problem:** articles, the Problems index, and the broader Problem First Read remain reachable without forcing the decision-bottleneck offer.
- **Visitor C — executive testing practice depth:** cases, About, How We Work, the full service pathway, evidence boundaries, and deeper system work remain visible after the first commercial layer.

The three journeys do not share the same forced service. Deeper work is presented as a new evidence-backed decision, not an automatic progression.

## QA result

- EmDash seed validation, Astro typecheck, server build, route/metadata smoke tests, redirects, and inquiry API contracts pass locally.
- Desktop and 390px mobile browser checks cover the homepage, primary offer, start form, mobile menu, and Thai language switch.
- The checked mobile pages have no horizontal overflow. Form fields expose accessible names and required-state validation; reduced-motion handling remains in the base layout.
- New canonical routes appear in the sitemap with matching English/Thai alternates. Existing educational and service URLs remain available.
- No deployment is included in this implementation pass; production remains unchanged until separately approved.
