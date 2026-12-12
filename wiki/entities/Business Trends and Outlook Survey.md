---
type: entity
kind: dataset
aliases: ["Business Trends and Outlook Survey", "BTOS", "Census BTOS", "Census Business Trends and Outlook Survey"]
tags: [btos, census-bureau, business-trends-and-outlook-survey, official-statistics, firm-ai-adoption, question-wording, series-break, firm-size]
publisher: "U.S. Census Bureau"
confidence: 0.85
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 4
---

# Business Trends and Outlook Survey

The US Census Bureau's fortnightly survey of businesses, the BTOS. It grew out of the pandemic-era Small Business Pulse Survey. Among its standing questions is whether the business used artificial intelligence in the last two weeks, which makes it the official US count of firms that use AI. Promoted to an entity on 12 December 2026, when it became the main data source of two new source pages and had already been the backbone of a third.

## How it counts

- **Sample.** About 1.2 million businesses in rotating cohorts, with about 20,000 responses per survey at the end of 2025 ([[2026-04-03-allen-fed-feds-note-monitoring-ai-adoption-us-economy|Allen, FEDS Note]]).
- **Unit.** Firms, each counted once, so the published share mirrors the firm population, in which most firms are small. Weighting by employment gives a higher figure, because larger firms adopt more: 36.0% against 25.5% of firms in 2026Q3 in [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms|Kendall and Nunn]], who weight with QCEW employment by firm-size class.
- **The wording change of November 2025.** The legacy question asked about AI use *"in producing goods or services."* From November 2025 it asks about use *"in any of its business functions."* The series jumps at the change: Allen reads the legacy figure as about 10% and the new one as about 18% at the end of 2025. Kendall and Nunn's quarterly series rises by 9.4 points in the quarter of the change, against 4.3 points over the four quarters before it.
- **"Don't know."** About 10–11% of respondents answer *"do not know"* (Allen). Kendall and Nunn drop these answers from the denominator, so their shares sit slightly above published BTOS figures.

## Where the wiki uses it

- [[2026-04-03-allen-fed-feds-note-monitoring-ai-adoption-us-economy|Allen, FEDS Note (April 2026)]]: sets the BTOS beside a household survey and the executive survey of [[2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai|Yotzov et al.]], and attributes most of the spread between them to who is counted.
- [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms|Kendall and Nunn, "The Rapid Adoption of AI by Firms" (December 2026)]]: the BTOS by industry and firm size through 2026Q3, set against JOLTS hiring and layoff rates.
- [[2026-12-01-yale-budget-lab-ai-labor-market-tracker|The Budget Lab's AI labour-market tracker]]: carries the BTOS series in its new firm-adoption tab, in place of AI-lab usage data.
- [[2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027|Road to Davos: the Future of Jobs 2027]]: [[Martha Gimbel]] of [[The Budget Lab at Yale]] cites Census surveys of firm adoption in which *"10% of firms aren't even sure how they're using it"* (16:20). She does not name the survey; the share is close to the BTOS "do not know" answers reported in the FEDS Note.

For how the BTOS figure sits among the corpus's other adoption numbers (OECD and Eurostat official statistics, executive surveys, vendor indices), see [[enterprise-ai-adoption]].

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link)
SORT file.name ASC
```
