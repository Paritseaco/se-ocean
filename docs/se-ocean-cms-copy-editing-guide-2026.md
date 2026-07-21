# SE Ocean CMS Copy Editing Guide 2026

## Purpose

SE Ocean uses a CMS override with a code fallback. Editors can revise Thai or English copy without waiting for a code deploy. If an override field is empty, the page continues to use the approved fallback so an incomplete edit does not remove the page.

## Admin records by journey

| Journey | English record | Thai record |
|---|---|---|
| Homepage | `home-en` | `home-th` |
| What’s Happening / Problems hub | `problems-en` | `problems-th` |
| How We Work | `how-we-work-en` | `how-we-work-th` |
| Services | `services-en` | `services-th` |
| Decision Risk Self-Assessment | `assessment-en` | `assessment-th` |
| Problem Naming Tool | `naming-tool-en` | `naming-tool-th` |
| One-Problem Brief | `brief-en` | `brief-th` |
| Technology Adoption | `technology-adoption-en` | `technology-adoption-th` |
| Authority | `authority-en` | `authority-th` |
| Apply | `apply-en` | `apply-th` |
| Partner Referral | `partner-referral-brief-en` | `partner-referral-brief-th` |
| Decision Roundtable | `decision-roundtable-en` | `decision-roundtable-th` |
| About | `about-en` | `about-th` |
| Method | `method-en` | `method-th` |

Service detail and Decision Gate records use the same route/language convention. Problem Pattern records are edited in the existing `problem_patterns` collection and override the static language fallback when `language` matches the route.

For the homepage, problems hub, assessment, and naming tools, the CMS currently controls the page title, SEO description, and hero/entry copy. Interaction logic, assessment questions, tool output, and privacy boundaries remain code-controlled.

The About hero can be edited through the `about-*` records, but its single-authority signature, authority division, and founder-context visual treatment are code-controlled. The public evidence route currently uses a structured content model because its labels and boundaries must remain consistent with the [Public Evidence Model](./se-ocean-public-evidence-model-2026.md).

## Editing rule

Edit the language directly. Do not translate the English sentence literally when the Thai sentence needs a different rhythm, emotional register, or level of explicitness. Preserve the decision intent, boundary, and non-claim even when the wording changes.

Before publishing, check:

- The sentence names what the reader may be experiencing, not what SE Ocean wants to sell.
- The copy distinguishes observation, hypothesis, evidence, interpretation, and recommendation where relevant.
- No sentence claims a diagnosis, outcome, root cause, or client proof that the evidence does not support.
- The CTA tells the reader what happens next and does not imply automatic upsell.
- Thai and English make the same promise without becoming literal translations.

## JSON content blocks

Some sections use the `content_blocks` JSON field. Each block has a `key` and may include `eyebrow`, `title`, `body`, `note`, and `items`. Most items use `title` and `body`; richer comparison items may also use `note`, `principle`, and `role` when the page documents what the work asks, produces, and who is responsible.

Use the existing key names for the page. Do not rename a key unless the component is updated at the same time. Unknown or incomplete blocks are ignored and the page falls back to the code copy.

For `technology-adoption-*`, the `ai-boundary` block controls the public distinction between AI Adoption and AI-enabled organizational transformation:

- block `title`: the question that separates the two levels;
- block `body`: the short distinction;
- block `note`: the non-automatic-progression boundary;
- item 1: AI Adoption — `title` name, `body` unit of change, `note` question, `principle` usable result, `role` SE Ocean responsibility;
- item 2: AI-enabled organizational transformation — the same fields at cross-system depth.

Do not edit this block to imply that SE Ocean alone delivers data platforms, technical build, cybersecurity, legal assurance, or enterprise rollout. The current research and capability boundary is maintained in [AI Adoption และ AI Transformation: ขอบเขตความสามารถและบริการของ SE Ocean ปี 2026](./se-ocean-ai-adoption-and-transformation-capability-2026.md).

## Review and rollback

Publish one language at a time, then check the public Thai and English route. If a copy edit makes the page unclear, restore the previous revision in EmDash or empty the override field to return to the fallback. Content edits do not require a code deployment.

## Current boundary

This system edits public narrative copy. It does not let an editor change pricing logic, route behavior, inquiry persistence, permissions, or implementation rules through copy fields. Those remain code- and schema-controlled decisions.
