# SE Ocean Experience Design System

Status: Phase 6 approved  
Depends on: `docs/se-ocean-master-roadmap.md`, `docs/se-ocean-business-architecture.md`, `docs/se-ocean-product-architecture.md`, `docs/se-ocean-information-architecture.md`, `docs/se-ocean-ux-architecture.md`, and `docs/se-ocean-copywriting-system.md`  
Scope: Experience design system only  
Last updated: 27 June 2026

This document translates all approved strategic work into a reusable visual and interaction system.

It does not implement the website.

It does not write production code.

It does not redesign the business.

It does not create final page copy.

Phase 6 objective:

> Define the complete experience system that will later guide implementation.

---

## 1. Experience Design Principles

The interface should feel like a practice that helps organizations think clearly before significant change.

It should not feel like:

- a consulting brochure;
- an agency portfolio;
- a SaaS landing page;
- a personal brand site;
- a coaching website;
- a transformation campaign.

### 1.1 Calm confidence

The interface should communicate confidence without aggression.

Design implications:

- generous whitespace;
- restrained color;
- stable layouts;
- quiet transitions;
- no urgent conversion pressure;
- no exaggerated visual hierarchy.

Why it supports positioning:

SE Ocean sells judgment. The interface should feel composed enough to hold uncertainty.

### 1.2 Thoughtful judgment

The design should make visitors feel that the website is helping them think.

Design implications:

- clear reading paths;
- decision questions;
- structured comparisons;
- visible boundaries;
- gentle progressive disclosure;
- components that slow premature action.

Why it supports positioning:

The business exists to improve organizational judgment, not to persuade visitors quickly.

### 1.3 Clarity over persuasion

The design should prioritize comprehension over conversion theatrics.

Design implications:

- CTA restraint;
- plain section structure;
- limited promotional claims;
- evidence displayed with context;
- no visual pressure to buy.

Why it supports positioning:

Trust comes from clarity, not persuasion.

### 1.4 Depth over decoration

Visual depth should come from structure, rhythm, and hierarchy rather than ornament.

Design implications:

- editorial grids;
- layered information blocks;
- quiet dividers;
- restrained diagrams;
- subtle texture only when it supports depth.

Why it supports positioning:

SE Ocean deals with complex organizational realities. The design should feel deep without becoming decorative.

### 1.5 Professionalism without corporate coldness

The interface should be serious but still human.

Design implications:

- warm neutral palette;
- readable typography;
- human but restrained photography;
- thoughtful microcopy;
- no generic boardroom imagery.

Why it supports positioning:

SE Ocean is a judgment practice, not a corporate vendor.

### 1.6 Trust through restraint

The design should make restraint visible.

Design implications:

- boundaries appear before conversion;
- proof avoids hype;
- stop points are visible;
- pricing visibility is honest;
- refusal and referral are normalized.

Why it supports positioning:

The product experience begins when SE Ocean refuses to sell unnecessary work.

## 2. Design Tokens

Design tokens define the reusable foundations of the experience.

These are recommendations for the future design system, not implementation code.

### 2.1 Typography hierarchy

Typography should feel editorial, precise, and calm.

| Token | Purpose | Guidance |
| --- | --- | --- |
| Display | Rare high-level emotional framing. | Use sparingly on homepage or major concept pages. Should feel composed, not dramatic. |
| H1 | Page-level decision framing. | Clear, direct, generous line height. Avoid overly large marketing hero scale. |
| H2 | Section-level thought progression. | Should help scanning and decision flow. |
| H3 | Component and card titles. | Compact but readable. |
| Body | Main reading text. | High legibility, comfortable line length, moderate contrast. |
| Small / Meta | Labels, evidence captions, taxonomy, status. | Quiet and precise; never too small to read. |
| Mono / System label | Optional for structured evidence, route labels, decision states. | Use sparingly to signal structure, not technicality. |

Why:

The typography should make complex judgment feel readable.

### 2.2 Spacing scale

Spacing should create thinking room.

| Scale | Use |
| --- | --- |
| 4 | Micro spacing between labels and values. |
| 8 | Tight component grouping. |
| 16 | Standard internal component rhythm. |
| 24 | Card and section sub-group spacing. |
| 32 | Dense section separation. |
| 48 | Standard section rhythm. |
| 72 | Major conceptual separation. |
| 96 | Page-level transitions between decision states. |
| 128 | Rare major homepage or pillar separation. |

Why:

Visitors need room to process uncertainty. Crowded layouts would create the wrong emotional state.

### 2.3 Layout grid

Layout should support reading and comparison.

| Context | Grid guidance |
| --- | --- |
| Long-form reading | Single column with controlled width. |
| Concept explanation | Two-column split: principle and explanation. |
| Problem hubs | Responsive card grid. |
| Work pages | Alternating explanation and boundary blocks. |
| Case studies | Narrative column plus decision/evidence sidebar. |
| Commercial pages | Clear tables and boundary sections. |
| Forms | Single-column, low-friction, with context guidance. |

Why:

The grid should organize thinking, not merely fill space.

### 2.4 Border radius

Use modest radius.

| Token | Use |
| --- | --- |
| 0 | Serious editorial dividers and tables. |
| 4 | Small labels and chips. |
| 8 | Cards and accordions. |
| 12 | Form containers and featured cards. |
| 16 | Rare large panels. |

Why:

Too much softness weakens seriousness. Too little warmth feels cold.

### 2.5 Elevation and shadows

Elevation should be minimal.

Use:

- subtle card separation;
- focus states;
- floating navigation only if needed;
- no heavy drop shadows.

Avoid:

- SaaS-style floating panels;
- dramatic shadows;
- depth effects that feel decorative.

Why:

SE Ocean's authority should come from clarity, not visual dramatization.

### 2.6 Color system

Color should be warm, restrained, and decision-oriented.

| Role | Guidance |
| --- | --- |
| Base background | Warm off-white or deep neutral, depending on section. |
| Primary text | High-contrast charcoal or near-black. |
| Secondary text | Muted neutral with accessible contrast. |
| Accent | Deep ocean, mineral blue, or restrained copper used sparingly. |
| Soft surface | Warm grey, sand, or muted blue-grey. |
| Evidence surface | Slightly cooler neutral for proof and data. |
| Boundary surface | Subtle warm tint that signals caution without alarm. |
| CTA | Clear but not loud; should feel serious, not urgent. |

Why:

The palette should suggest depth, steadiness, and organizational thinking.

### 2.7 Semantic colors

| Semantic role | Guidance |
| --- | --- |
| Decision Gate | Cautious accent; pause without alarm. |
| Risk | Muted amber or rust; never bright red unless error. |
| Success | Quiet green; use for completion and readiness, not hype. |
| Information | Blue or slate; calm explanation. |
| Boundary | Warm neutral; professional caution. |
| Error | Accessible red with plain explanation. |
| Disabled | Neutral, clearly inactive. |

Why:

Semantic colors should support interpretation, not emotional manipulation.

### 2.8 Icon principles

Icons should be functional and restrained.

Use icons for:

- orientation;
- status;
- decision state;
- navigation support;
- warnings and boundaries.

Avoid:

- decorative icon grids;
- generic consulting icons;
- cartoon metaphors;
- over-literal people/process icons.

Why:

Icons should reduce cognitive load, not create brand noise.

### 2.9 Illustration principles

Illustration should be structural, not playful.

Use:

- system diagrams;
- relationship maps;
- decision flows;
- evidence networks;
- abstract organizational patterns.

Avoid:

- mascot illustration;
- generic office scenes;
- exaggerated metaphors;
- illustrations that soften serious problems too much.

Why:

Illustration should help visitors see relationships.

### 2.10 Photography principles

Photography should be sparse and intentional.

Use:

- founder photography when credibility is relevant;
- quiet environmental detail;
- real work textures only if authentic;
- no stock business scenes.

Avoid:

- handshakes;
- boardrooms;
- smiling teams around laptops;
- artificial authority imagery;
- staged transformation imagery.

Why:

Visual credibility should feel real and restrained.

### 2.11 Motion principles

Motion should support comprehension.

Use:

- gentle reveal for progressive disclosure;
- subtle state change;
- anchor navigation clarity;
- diagram emphasis only when helpful.

Avoid:

- parallax spectacle;
- scroll hijacking;
- constant motion;
- motion that pressures conversion.

Why:

Motion should make thinking easier.

### 2.12 Accessibility standards

Minimum standards:

- WCAG 2.2 AA contrast;
- visible focus states;
- keyboard navigability;
- semantic headings;
- reduced-motion support;
- accessible form errors;
- meaningful link text;
- no information conveyed by color alone;
- readable Thai and English typography.

Why:

If the site improves judgment, it must remain usable for as many visitors as possible.

## 3. Component Library

These are experience components, not implementation components.

| Component | Purpose | When to use | When not to use | Interaction behavior | Responsive behavior | Accessibility requirements |
| --- | --- | --- | --- | --- | --- | --- |
| Navigation | Orient visitors through decision maturity. | Global site. | Never as a service catalog. | Clear current state, keyboard access. | Collapse to simple menu on mobile. | Semantic nav, focus states, accessible labels. |
| Footer | Expose deeper structure for high-intent scanning. | All pages. | Never as a dumping ground. | Static links grouped by purpose. | Stack groups on mobile. | Heading structure and clear link text. |
| Hero | Establish page decision state. | Major pages. | Do not overuse large marketing hero style. | CTA only if trust threshold is met. | Stack text and support panel. | H1 clarity, no text embedded in images. |
| Section Header | Signal conceptual transitions. | All long pages. | When a simple paragraph is enough. | No complex interaction. | Maintain scan clarity. | Proper heading order. |
| Decision Gate | Pause before action. | Problem, concept, work pages. | Administrative pages. | May expand to show questions. | Full-width on mobile. | Clear label and keyboard-accessible disclosure. |
| Problem Pattern Card | Help visitors recognize situations. | Problems Hub, related content. | Work pages where recognition is established. | Card link with clear target. | Grid to stack. | Entire card accessible without losing link clarity. |
| Capability Card | Explain what clients access. | Product/work pages. | Early recognition sections. | Optional reveal for evidence. | Stack. | Proper title and description association. |
| Timeline | Show decision progression. | How We Work, case studies. | If it implies a guaranteed sales funnel. | Step focus or anchor links. | Vertical on mobile. | Ordered list semantics. |
| Process Section | Explain non-linear work sequence. | How We Work, work pages. | Homepage early sections. | Progressive details optional. | Stack sequence. | Semantic lists. |
| Boundary Card | Clarify what SE Ocean will not own. | Work pages, FAQ, Apply. | Before initial recognition. | Static or expandable. | Full width on mobile. | High contrast and clear wording. |
| Commercial Card | Explain offer, pricing visibility, entry conditions. | Work With Us, work pages. | Problem pages before decision state. | Link to offer or FAQ. | Stack. | Clear pricing visibility labels. |
| Pricing Block | Explain pricing model and visibility. | Gateway, commercial pages, FAQ. | If scope is not defined enough. | No manipulative toggles. | Simple table or cards. | Table semantics where tabular. |
| Case Study Block | Present decision-centered proof. | Case Studies, related evidence. | If evidence is unsupported. | Link to full case. | Card stack. | Avoid image-only meaning. |
| Insight Card | Connect learning to decision questions. | Insights Hub, related content. | Promotional content. | Link to article. | Grid to stack. | Clear title and topic metadata. |
| CTA Block | Help visitor choose next responsible action. | End of sections/pages. | Before trust. | Primary and secondary action max. | Stack buttons. | Clear labels; no vague click text. |
| Form | Collect context safely. | Apply. | As generic lead capture. | Progressive guidance and validation. | Single column. | Labels, errors, instructions, privacy note. |
| Accordion | Manage detailed objections. | FAQ, work boundaries. | Hiding essential information. | Keyboard-expandable. | Same behavior. | ARIA disclosure pattern. |
| FAQ | Resolve fit and boundaries. | FAQ, work pages. | As content dump. | Accordion or grouped list. | Stack. | Semantic headings. |
| Tables | Compare structured information. | Pricing visibility, route maps, decision states. | Dense mobile-unfriendly data. | Horizontal scroll only when unavoidable. | Convert to stacked cards if needed. | Table headers and captions. |
| Lists | Clarify criteria and principles. | All pages. | When prose is clearer. | Static. | Maintain spacing. | Semantic list elements. |
| Pull Quote | Emphasize principle. | Philosophy, case studies. | For decorative praise. | Static. | Full width. | Quote semantics if quote; otherwise callout. |
| Testimonials | Use only if responsibly specific. | Trust pages if approved. | Generic praise. | Static. | Stack. | Attribute accurately. |
| Trust Signals | Show boundaries, evidence, credentials. | About, Case Studies, FAQ. | As logo wall or borrowed authority. | Static. | Stack. | Text equivalent for logos if used. |
| Alert Component | Explain risk, caveat, or status. | Commercial Terms, forms, boundary notes. | For marketing urgency. | Static or dismissible only if nonessential. | Full width. | Role and contrast appropriate. |
| Relationship Diagram | Show system interactions. | How We Think, Systems Architecture, case studies. | Decorative complexity. | Optional step reveal. | Simplified mobile version. | Text alternative and non-color dependency. |
| Internal Navigation | Help long-page orientation. | Long work/concept pages. | Short pages. | Anchor links with current section. | Horizontal scroll or dropdown. | Keyboard and focus support. |
| Breadcrumbs | Show location in hierarchy. | Problem, work, case, insight pages. | Homepage. | Static links. | Compact on mobile. | Nav landmark and clear separators. |

## 4. Interaction System

Interactions should make visitors feel that the website is helping them think.

### 4.1 Hover behavior

Hover should clarify affordance, not entertain.

Use:

- subtle background shift;
- underline or border emphasis;
- gentle card elevation;
- no dramatic motion.

### 4.2 Focus behavior

Focus must be visible and calm.

Use:

- accessible outline;
- strong contrast;
- consistent focus style across navigation, buttons, cards, forms.

### 4.3 Scrolling behavior

Scrolling should preserve reading rhythm.

Use:

- natural scroll;
- optional sticky section nav for long pages;
- no scroll hijacking;
- no forced animation sequences.

### 4.4 Progressive disclosure

Use progressive disclosure to reduce overwhelm.

Appropriate for:

- FAQs;
- objections;
- deeper boundaries;
- specialist details;
- evidence notes.

Never hide:

- critical scope boundaries;
- pricing visibility;
- privacy reassurance;
- high-intent CTA context.

### 4.5 Motion

Motion should be slow, quiet, and purposeful.

Use for:

- state change;
- subtle reveal;
- diagram focus;
- form feedback.

Respect reduced-motion settings.

### 4.6 Page transitions

Page transitions should not call attention to themselves.

Prefer immediate, stable navigation.

Avoid elaborate transitions that make the site feel performative.

### 4.7 Anchor navigation

Anchor navigation should help visitors understand long pages.

Use for:

- How We Work;
- Work With Us;
- FAQ;
- Commercial Terms;
- long work pages.

### 4.8 Reading rhythm

Reading rhythm should alternate:

- recognition;
- explanation;
- decision question;
- boundary;
- next step.

Avoid dense blocks with no interpretive pauses.

### 4.9 Content expansion

Expansion should reveal depth, not hide essentials.

Use expansion for:

- optional examples;
- detailed objections;
- secondary evidence;
- technical caveats.

### 4.10 Interactive diagrams

Diagrams should clarify relationships.

Interactions may:

- highlight one relationship at a time;
- reveal system consequences;
- connect a decision to affected parts.

Never make diagrams required for understanding if accessibility or device constraints prevent interaction.

### 4.11 Decision Gates

Decision Gates should feel like intentional pauses.

Interaction should:

- present the core question first;
- reveal supporting questions;
- suggest next pages based on decision state;
- avoid forcing contact.

### 4.12 Trust progression

Interactions should follow trust maturity:

1. recognize;
2. reframe;
3. understand;
4. validate;
5. clarify commercial fit;
6. submit context.

## 5. Microcopy System

Microcopy must follow Communication Architecture.

It should be clear, calm, and non-pressuring.

| Element | Microcopy role | Guidance |
| --- | --- | --- |
| Buttons | Name the next responsible action. | Prefer "Share context", "Explore the problem", "Review fit", "Read the boundary". |
| Forms | Help visitors explain context safely. | Ask for decision context, uncertainty, and timing without over-qualifying. |
| Validation | Help correct errors without blame. | Plain, specific, field-level guidance. |
| Error states | Preserve trust under friction. | Explain what happened and what the visitor can do. |
| Success states | Confirm receipt and next expectation. | Reassure without promising acceptance or proposal. |
| Loading | Make waiting calm. | Use simple status, no playful text. |
| Empty states | Explain what is missing and why. | Useful for search, filters, and future content. |
| 404 | Redirect gently. | Offer Problems, How We Think, Start a Conversation. |
| Search | Support learning. | Prompt visitors to search by problem, decision, or concept. |
| Filters | Help narrow by decision state or topic. | Avoid service-first filters. |
| Pagination | Keep orientation. | Clear previous/next and page count. |
| Navigation | Signal where the visitor is. | Use official names and clear labels. |
| Confirmation messages | Manage expectations. | State what happens next and what is not guaranteed. |
| Apply form | Make submission feel safe. | "Share context for review" rather than "submit lead". |
| Conversation acknowledgement | Confirm the relationship frame. | "We will review whether SE Ocean can responsibly help." |
| Thank-you messages | Close the loop. | Explain response expectation, boundaries, and optional reading. |

Microcopy rule:

> Microcopy should make the visitor feel more oriented, not more processed.

## 6. Objection Pattern Library

Objections should be answered before they become barriers.

| Objection | Where it should appear | Component | Placement |
| --- | --- | --- | --- |
| Why should I pay before you tell me the problem? | Decision Readiness Review, FAQ, Work With Us. | Boundary Card, FAQ Block, Pricing Block. | Gateway page and FAQ. |
| Why can't I just improve my workflow? | Workflow problem pages, Workflow Architecture, Systems Architecture. | Decision Gate, Reality Check, Boundary Card. | Inline content and work pages. |
| Why don't you simply tell me the answer? | Apply, FAQ, Strategic Advisory, Reality Mapping. | Boundary Card, FAQ Block. | Before high-intent CTA. |
| Can I buy only one service? | Work With Us, FAQ, work pages. | Stop Point, Commercial Card, FAQ Block. | Work pages and FAQ. |
| Why is additional work separate? | Work pages, Commercial Terms, FAQ. | Boundary Card, Pricing Block. | Commercial clarity sections. |
| What if we only need a small part? | Decision Readiness Review, Specialist pages, FAQ. | Commercial Card, FAQ Block. | Gateway and specialist pages. |
| Why don't you implement everything? | Implementation Stewardship, Systems Architecture, FAQ. | Boundary Card, Organizational Integrity Box. | Work pages and FAQ. |
| Why don't you guarantee outcomes? | Case Studies, FAQ, Commercial Terms. | Case Study Pattern, Boundary Card. | Trust and commercial pages. |
| What if SE Ocean is not the right fit? | Apply, FAQ, Conversation acknowledgement. | Boundary Card, Context Submission. | Before form and after submission. |
| What if stopping is enough? | How We Work, Work With Us, work pages. | Stop Point. | End of work pages and case studies. |

Objection rule:

> Objections should be answered through professional clarity, not persuasion.

## 7. Page Template System

Templates define reusable page behavior and component composition.

They are not wireframes.

| Template | Purpose | Primary visitor state | Required components | Optional components | Reading order | CTA strategy | Internal linking | Boundary placement | Trust signals |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Homepage | Orient broad visitors. | Recognition. | Hero, Organizational Signals, Decision Gate, How We Think bridge, Work summary, CTA. | Case Study Block, Insight Cards. | Recognition -> risk -> philosophy -> paths. | Soft early, high-intent late. | Problems, How We Think, How We Work, Apply. | Before final CTA. | Case examples and restraint. |
| Problems Hub | Organize uncertainty. | Recognition / Decision Risk. | Problem Pattern Cards, Decision Gates, Related Problems. | Insight Cards. | Pattern recognition -> categories -> next questions. | Soft to problem pages. | Problem pages, How We Think. | Light boundary only. | Pattern clarity. |
| Problem Page | Reframe one pattern. | Decision Risk. | Hero, Hidden Pattern, Reality Check, Decision Gate, Related Problems. | Relevant Work Card. | Situation -> common response -> hidden pattern -> decision gate. | Medium after gate. | How We Think, work page if justified. | Before work link. | Responsible uncertainty. |
| Decision Gate | Pause before action. | Decision Risk. | Decision Gate, Reality Check, Next Decision. | Related Problems. | Action risk -> question -> consequence -> next path. | Medium to relevant next page. | Reality Mapping, Decision Readiness Review. | Inline. | Risk clarity. |
| How We Think | Explain philosophy. | Reframing. | Philosophy Hero, Shared Reality Frame, Organizational Integrity Box. | Pull Quote. | Why old assumption fails -> principle -> implication. | Low pressure to How We Work. | Problems, How We Work, About. | Section on what SE Ocean rejects. | Principle clarity. |
| How We Work | Explain decision network. | Understanding. | Timeline, Portfolio Layer Map, Stop Points, Boundary Cards. | FAQ Block. | Philosophy to practice -> decision network -> portfolio. | Medium to Work With Us. | Work With Us, FAQ, Apply. | Before high-intent CTA. | Entry/exit logic. |
| Work With Us | Explain portfolio. | Commercial Clarity. | Portfolio Layer Map, Commercial Cards, Pricing Visibility, Stop Points. | FAQ Block. | What can be bought -> when -> boundaries -> next decision. | Medium/high based on fit. | Work pages, FAQ, Commercial Terms. | On every offer group. | Commercial clarity. |
| Decision Readiness Review | Gateway offer. | Commercial Clarity. | Hero, Commercial Card, Pricing Block, Boundary Card, Context Submission. | FAQ Block. | Why it exists -> outcome -> boundaries -> request. | High-intent after price/boundary. | Apply, FAQ, Reality Mapping. | Before CTA. | Paid seriousness. |
| Reality Mapping | Core engagement. | Reframing / Commercial Clarity. | Hero, Reality Check, Shared Reality Frame, Boundary Card, Stop Point. | Case Study Block. | When needed -> what becomes clearer -> boundaries -> stop/continue. | High-intent late. | Systems Architecture, Apply. | Before CTA. | Judgment not report. |
| Systems Architecture | Core engagement. | Commercial Clarity. | Hero, Organizational Integrity Box, Decision Timeline, Boundary Card, Stop Point. | Specialist Cards. | Prerequisites -> design decisions -> consequences -> boundaries. | High-intent late. | Implementation Stewardship, specialist pages. | Before CTA. | Coherence. |
| Implementation Stewardship | Core engagement. | Implementation. | Hero, Boundary Card, Decision Timeline, FAQ Block. | Trust Signals. | Why designs drift -> role -> boundaries -> capability. | High-intent late. | FAQ, Apply. | Early and before CTA. | Role clarity. |
| Strategic Advisory | Advisory. | Trust / Commercial Clarity. | Hero, Use Case Cards, Boundary Card, Decision Gate. | FAQ Block. | Complexity -> decision support -> boundaries -> context. | High-intent late. | About, Case Studies, Apply. | Before CTA. | Authority remains internal. |
| Specialist Engagement | Specialist decision gate. | Decision Risk / Commercial Clarity. | Hero, Decision Gate, Boundary Card, Related Core Engagement. | FAQ Block. | Specific context -> validity -> decline conditions -> next path. | Conditional. | Related problem, Systems Architecture, Apply. | Before CTA. | Specialist restraint. |
| Case Study | Evidence. | Trust Validation. | Case Study Pattern, Decision Timeline, Boundary Card, Related Problems. | Pull Quote. | Context -> risk -> misread -> shared reality -> decision improved. | Medium/high after proof. | Problem page, work page, Apply. | Evidence boundary. | Responsible proof. |
| Insights | Learning. | Recognition / Reframing. | Insight Card, Decision Gate, Related Problems. | Pull Quote. | Question -> reframing -> decision implication -> next reading. | Soft/medium. | Problem, concept, work if justified. | Minimal. | Thought clarity. |
| About | Trust. | Trust Validation. | Founder Context, Practice Principles, Boundary Box. | Trust Signals. | Practice identity -> founder role -> boundaries -> credibility. | Medium/high late. | How We Think, Case Studies, Apply. | Founder role section. | Bounded authority. |
| FAQ | Objection resolution. | Commercial Clarity. | FAQ Block, Boundary Cards, Commercial Cards. | Internal nav. | Fit -> process -> boundaries -> pricing -> next step. | High-intent after fit. | Work With Us, Apply, Commercial Terms. | Throughout. | Transparency. |
| Apply | Context submission. | Context Submission. | Context Submission, Boundary Card, Privacy Note, Confirmation Microcopy. | FAQ links. | What to share -> what happens next -> boundaries -> form. | Form submit only. | FAQ, Commercial Terms. | Before form. | Safe disclosure. |
| 404 | Recovery. | Disoriented. | Alert, Internal Navigation, Search. | Problem links. | Explain -> route to useful paths. | Soft. | Problems, How We Think, Apply. | N/A. | Calm recovery. |
| Search Results | Find relevant content. | Exploration. | Search, Filters, Result Cards. | Empty State. | Query -> results -> filters -> next. | Soft. | Related pages. | N/A. | Search by decision. |

## 8. Visual Trust System

Trust is created visually through restraint.

### 8.1 Whitespace

Whitespace should create space for thought.

Use it to:

- separate decision states;
- slow reading rhythm;
- signal confidence;
- reduce overwhelm.

### 8.2 Typography

Typography should communicate judgment through:

- clear hierarchy;
- strong reading comfort;
- disciplined line length;
- restrained emphasis.

### 8.3 Restraint

Restraint communicates expertise when:

- proof is not exaggerated;
- CTAs are not too frequent;
- color is controlled;
- visual effects are minimal;
- boundaries are visible.

### 8.4 Boundaries

Boundaries should be visually legible.

Use:

- distinct surface;
- concise label;
- calm caution color;
- proximity to CTA.

### 8.5 Evidence

Evidence should be presented with context.

Use:

- decision risk;
- what was misread;
- what became clearer;
- what was not claimed.

Avoid vanity metrics without context.

### 8.6 Uncertainty

Uncertainty should be represented honestly.

Use:

- "What remains unclear" sections;
- interpretation labels;
- evidence boundaries;
- decision-state language.

Avoid implying certainty through overly polished diagrams or absolute claims.

## 9. Responsive Experience

The experience must preserve decision quality on every device.

### 9.1 Desktop

Use desktop space for:

- comparison;
- sidebars;
- decision timelines;
- related content;
- evidence context.

Avoid overly wide text columns.

### 9.2 Tablet

Tablet should preserve:

- reading order;
- component hierarchy;
- accessible touch targets;
- clear section separation.

### 9.3 Mobile

Mobile should prioritize:

- single-column reading;
- short sections;
- clear anchors;
- stacked cards;
- visible boundaries before CTA;
- easy form completion.

Avoid:

- dense tables;
- complex diagrams without text fallback;
- repeated sticky CTA pressure.

### 9.4 Wide screens

Wide screens should not stretch content beyond readable width.

Use:

- centered containers;
- supporting side panels;
- generous whitespace;
- controlled max widths.

### 9.5 Accessibility modes

Support:

- reduced motion;
- high contrast;
- keyboard navigation;
- screen reader structure;
- clear focus order;
- text resizing.

### 9.6 Reading modes

For long pages, provide:

- section anchors;
- clear headings;
- summaries;
- related next decisions;
- no interruption by aggressive CTAs.

## 10. Design Governance

### 10.1 What may never change

Future design work must not remove:

- recognition before explanation;
- philosophy before methodology;
- decision before offer;
- boundaries before conversion;
- stopping as success;
- no service-catalog behavior;
- accessibility requirements.

### 10.2 Reusable components

Reusable components include:

- Decision Gate;
- Boundary Card;
- Stop Point;
- Reality Check;
- Hidden Pattern;
- Portfolio Layer Map;
- Case Study Pattern;
- Context Submission;
- FAQ Block.

### 10.3 Patterns requiring approval

Require review before adding:

- new primary navigation item;
- new work-format page;
- new specialist engagement page;
- new CTA type;
- new pricing component;
- testimonial/logo wall;
- animation-heavy interaction;
- new concept terminology.

### 10.4 New page design rules

Every new page must define:

- decision state;
- visitor belief before arrival;
- psychological shift;
- required components;
- boundary placement;
- CTA level;
- internal links;
- accessibility considerations.

### 10.5 Consistency maintenance

Consistency is maintained by:

- using official naming authority;
- reusing approved components;
- following Communication Architecture;
- validating against UX Architecture;
- updating Master Roadmap for new decisions.

### 10.6 Future expansion

The system may expand through:

- new problem pages;
- new case studies;
- new insights;
- validated specialist engagements;
- new languages;
- new capability-building formats.

Expansion must not weaken Business Architecture.

## 11. High-Fidelity Mockup Planning

This phase does not create mockups.

It defines how mockups should be planned later.

### 11.1 Pages requiring full mockups

Full mockups should be produced for:

1. Homepage
2. Problems Hub
3. Individual Problem Page
4. How We Think
5. How We Work
6. Work With Us
7. Decision Readiness Review
8. Reality Mapping
9. Systems Architecture
10. Strategic Advisory
11. Case Study
12. Insight Article
13. FAQ
14. Apply

### 11.2 Templates that can be reused

Reusable templates:

- core work page template;
- specialist engagement page template;
- problem page template;
- concept page template;
- case study template;
- insight article template;
- trust/legal page template.

### 11.3 Mockup order

Recommended order:

1. Homepage
2. Problems Hub
3. Problem Page
4. How We Think
5. How We Work
6. Work With Us
7. Decision Readiness Review
8. Core work page template
9. Specialist page template
10. Case Study
11. Insight
12. FAQ
13. Apply

### 11.4 Dependencies before visual design begins

Before high-fidelity mockups:

- Master Roadmap must be current;
- Experience Design System must be validated;
- Communication Architecture must be reflected in microcopy;
- page template priorities must be confirmed;
- unresolved naming issues must be resolved or marked as future decisions.

## Final Review

| Review question | Status |
| --- | --- |
| Every design decision supports Business Architecture. | Pass |
| Every interaction supports UX Architecture. | Pass |
| Every microcopy element supports Communication Architecture. | Pass |
| Every component supports Product Architecture. | Pass |
| No visual decision exists simply because modern websites do it. | Pass |
| Every element helps visitors make better organizational decisions. | Pass |

## Phase Gate

This completes Phase 6: Experience Design System.

Do not begin Phase 7: Development Architecture until Phase 6.5 Design Validation & Readiness Review has been completed and approved.
