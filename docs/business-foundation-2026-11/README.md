# SE Ocean business foundation

**Owner:** Parit Ritchai  
**Prepared:** 20 November 2026  
**Status:** Proposed operating model for founder review; prices and sales assumptions are not validated.

This package gives SE Ocean a reusable starting point for its first commercial tests. It puts the founder's confirmed position first: a one-person company, a THB 10,000 monthly personal income floor, no cash reserve and seven available days per week with daily hours still unknown. It recommends beginning with human and workflow integration using existing skills, while entering manufacturing through learning and specialist relationships.

## Start here

1. Read [facts and decisions](FACTS-AND-DECISIONS.md) to separate what Parit confirmed from what remains a proposal.
2. Read the [Thai business model](business-model-th.md) or [UK English business model](business-model-en-GB.md).
3. Use the [economics guide](economics/economics-and-delivery.th.md) and edit [inputs.json](economics/inputs.json), then run `python3 calculate.py` from the `economics` directory to recalculate the cash and time scenarios.
4. Consult the [international benchmark register](benchmark-research.md) and [partner and market entry research](market-partner-research.md) before refreshing external assumptions.
5. Use [Launch Toolkit](launch-toolkit.md) to prepare a fit conversation, paid scope, delivery acceptance and partner agreement outline.

## Model at a glance

| Decision | Current proposal | Status |
|---|---|---|
| Lead capability | Connect business work, human responsibility and systems | Founder-confirmed strength |
| First commercial test | One workflow review, proposed THB 6,000 prepaid | Unvalidated price and scope |
| Minimum personal income | THB 10,000/month | Founder-confirmed |
| Opening reserve | THB 0 | Founder-confirmed |
| Time capacity | Available 7 days/week; hours per day unknown | Capacity cannot yet be verified |
| Manufacturing | Learn and build access with experienced partners | Not presented as current specialist expertise |
| Website | Deployed 20 November 2026; production UI checked in TH/EN at four widths | Form test intercepted; live enquiry receipt remains unverified |

The two review scenario leaves THB 11,600 before personal income and tax under proposed incremental costs of THB 200 per review and zero monthly incremental overhead. This leaves only THB 1,600 above the personal floor. It is arithmetic, not a forecast. Actual costs, tax, available hours and buyer demand may change the result.

## Package structure

- `FACTS-AND-DECISIONS.md` — dated founder facts, recommendations and refresh rules.
- `business-model-th.md` and `business-model-en-GB.md` — one coherent model in Thai and UK English.
- `benchmark-research.md` — seven international comparators, evidence boundaries and primary links.
- `market-partner-research.md` — access hypotheses, partner programmes, channel plan and industrial learning path.
- `economics/` — editable assumptions, reproducible calculator, outcomes and bilingual interpretation. `later-stage/` is explicitly hypothetical.
- `launch-toolkit.md` — reusable bilingual operating forms.

## Rules for reuse

Keep private client identities, credentials, raw customer materials and sensitive data out of this public business repository. Use anonymised examples with permission. Attribute founder work to its true setting. Never describe a proposed price, a synthetic scenario or an unverified channel as a confirmed sale or outcome. Refresh source prices and partner rules before relying on them. Record material changes in this folder and let Git history preserve earlier decisions.

## Release record

The redesigned website was deployed as Cloudflare Worker version `0e7fca81-92c6-4678-b6e0-56909ddd3ff7` on 20 November 2026. Production UI checks covered both locales at 360, 390, 768 and 1,440 pixel widths, plus the home, service, founder, experience and start pages, contact panel and mobile navigation. Form success used a browser-intercepted response to avoid sending a real enquiry. The checks do not verify receipt by the owner's inbox or attribute a future lead to a channel.
