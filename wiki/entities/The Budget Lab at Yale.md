---
type: entity
kind: organization
aliases: ["The Budget Lab at Yale", "Budget Lab at Yale", "The Budget Lab", "Budget Lab", "Yale Budget Lab"]
tags: [budget-lab-yale, yale, policy-research, labor-market-data, ai-labor-market-tracker, firm-ai-adoption, btos, jolts, cps]
parent: "Yale University"
website: "https://budgetlab.yale.edu"
confidence: 0.85
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 4
relationships:
  - type: employs
    target: Martha-Gimbel
    via: "Executive Director (per the WEF podcast Road to Davos, December 2026)"
---

# The Budget Lab at Yale

A policy research centre at Yale University, at [budgetlab.yale.edu](https://budgetlab.yale.edu). Its executive director is [[Martha Gimbel]], introduced on the WEF's podcast as *"the head of the Yale Budget Lab."* Promoted to an entity on 12 December 2026, when two of its own publications entered the wiki in one batch, the WEF's *Future of Jobs Report 2027* named two of its staff as expert advisers, and Gimbel was a guest on the report's podcast.

## Role in the wiki

The Lab is the wiki's source for a standing, public US tracker of AI and the labour market built on official statistics: the Current Population Survey (CPS) for occupations and unemployment, and the Census Bureau's [[Business Trends and Outlook Survey]] with the BLS's JOLTS for firms.

- [[2026-12-01-yale-budget-lab-ai-labor-market-tracker|Tracking the Impact of AI on the Labor Market]]: the tracker itself, release 1.0, updated 1 December 2026. Occupational churn since ChatGPT against earlier technologies, synthetic difference-in-differences comparisons of AI-exposed and unexposed workers, and a new tab on firm adoption. Its current update reads churn and the employment and wage comparisons as *"not consistent with any large-scale disruption to date."*
- [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms|Kendall and Nunn, "The Rapid Adoption of AI by Firms"]]: the same-day article that introduces the tracker's firm-adoption tab. US firm adoption at 25.5% in 2026Q3, set industry by industry against hiring and layoff rates.
- [[2026-12-01-wef-future-of-jobs-report-2027|WEF Future of Jobs Report 2027]]: thanks Martha Gimbel and Ryan Nunn of the Lab among its twelve outside expert advisers, and cites the Lab's tariff tracker.
- [[2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027|Road to Davos: the Future of Jobs 2027]]: the WEF's podcast on that report, with Gimbel as a guest. On entry-level jobs she says *"most economists feel there's something going on,"* but *"it's really not clear that it's AI"* (20:34).

## How its tracker is built

- **Method papers.** The tracker's tabs rest on papers the Lab has published: Gimbel et al. (2025) on occupational churn, Gimbel, Kendall and Kulsakdinun (2026) on AI-exposure metrics, and Gimbel, Kendall and Nunn (2026) on the comparisons of exposed and unexposed workers. None of these papers is ingested yet; the wiki holds them only as the tracker describes them.
- **Usage data dropped.** Before release 1.0 the tracker also showed AI-lab usage data, from the [[Anthropic Economic Index]]. Release 1.0 hides that tab, and the firm-adoption article points readers to the Index itself.
- **Staff named in the corpus.** Joshua Kendall and Ryan Nunn are the authors of the firm-adoption article, the only source page that lists them in `author:`. Under the second-source rule they stay dangling for now.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link)
SORT file.name ASC
```
