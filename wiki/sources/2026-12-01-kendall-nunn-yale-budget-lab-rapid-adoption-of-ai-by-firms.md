---
type: source
kind: article
title: "The Rapid Adoption of AI by Firms"
author: ["Joshua Kendall", "Ryan Nunn"]
publisher: "The Budget Lab at Yale"
url: "https://budgetlab.yale.edu/research/rapid-adoption-ai-firms"
date_published: 2026-12-01
date_ingested: 2026-12-12
length: "~1,600 words + 7 footnotes, read in full; the data of all five charts read from their published CSVs; 7 chart views published (Figures 1-3, and Figures 4 and 5 with two industries each)"
raw: "../../raw/articles/2026-12-01-yale-budget-lab-rapid-adoption-of-ai-by-firms.md"
tags: [budget-lab-at-yale, yale, census-bureau, btos, business-trends-and-outlook-survey, bls, jolts, qcew, firm-ai-adoption, industry-adoption, firm-size, employment-weighting, question-wording, series-break, dont-know-responses, hiring-rate, layoff-rate, low-hire-low-fire, monetary-policy, experimentation, disadoption, correlation-not-causation, interactive-charts, ai-employment-effects]
dynamic_capabilities:
  - digital-sensing/digital-scouting
relationships:
  - type: published-by
    target: The-Budget-Lab-at-Yale
  - type: supports
    target: 2026-04-03-allen-fed-feds-note-monitoring-ai-adoption-us-economy
    via: "both read Census BTOS firm adoption, both say the November 2025 change of question wording raised measured adoption, and both show adoption rising with firm size. Allen has about 18% of firms (December 2025); Kendall and Nunn 25.5% (late September 2026) and 36.0% employment-weighted"
    confidence: 0.8
  - type: supports
    target: 2026-09-08-hatzius-gs-macro-impact-of-ai-gdp-productivity-jobs
    via: "both attribute the late-2025 jump in the Census firm-adoption figure, in whole or in part, to the change from 'producing goods or services' to 'any of its business functions'"
    confidence: 0.7
  - type: supports
    target: 2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai
    via: "who is counted moves the adoption figure: the BTOS is 25.5% of firms but 36.0% employment-weighted, and 51.9% for firms with 250+ employees; the paper shows firm-size mix, weighting and respondent role each moving adoption by 5-12 points. Neither finds an employment effect it can attribute to AI so far"
    confidence: 0.65
  - type: supports
    target: 2026-11-04-eurostat-use-of-ai-in-enterprises
    via: "official firm surveys with the same shape: adoption rises steeply with firm size (EU 2025: 17% of small firms, 55.03% of large; US BTOS 2026Q3: 23-25% under 20 employees, 51.9% at 250+). Scope differs: Eurostat counts firms with 10+ persons and eight listed technologies; the BTOS asks all employer businesses about AI use in the last two weeks"
    confidence: 0.6
  - type: supports
    target: 2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025
    via: "official firm surveys with the same industry and size ordering: information and communication highest (NL 70%, US Information 52.5%), and use rising with firm size (NL 25% at 10-20 persons to 73% at 500+; US 23-25% under 20 employees to 51.9% at 250+). Different questions and thresholds"
    confidence: 0.6
---

# The Rapid Adoption of AI by Firms (The Budget Lab at Yale, December 2026)

## TL;DR

A research article by Joshua Kendall and Ryan Nunn of [[The Budget Lab at Yale]], published 1 December 2026. It sets the Census Bureau's survey of firm AI adoption (BTOS) beside the Bureau of Labor Statistics' hiring and layoff rates (JOLTS), industry by industry. It also introduces the new *Firm AI Adoption* tab of the Lab's own tracker, ingested as a companion page: [[2026-12-01-yale-budget-lab-ai-labor-market-tracker|Tracking the Impact of AI on the Labor Market]].

1. **About a quarter of US firms use AI.** 25.5% of businesses said they had used AI in the last two weeks in late September 2026. Weighted by employment, it is **36.0%**. *"(These are shares of firms, not workers.)"*
2. **The rise came late.** Adoption stayed *"at or below 6%"* through summer 2024, *"long after the introduction of ChatGPT in November 2022."* Part or all of the jump between the third and fourth quarters of 2025 comes from a November 2025 change in the survey question.
3. **Industries and firm sizes differ widely.** Information is highest (52.5%) and agriculture lowest (9.5%). Firms with 250 or more employees are at 51.9%, against 25.2% for 1-4 employees and 23.3% for 5-9.
4. **Hiring slowed while adoption rose, and the authors do not attribute it to AI.** Rising adoption *"coincided with a moderate reduction in average hiring rates, but many other non-AI factors—like monetary policy tightening—are likely responsible for the shift into a low-hire, low-fire labor market."* Overall JOLTS hiring *"has not weakened since late 2024 even as AI adoption has continued to rise."*
5. **Many firms are still experimenting.** Citing Bonney et al. (2026), 10.2% of firms that already use AI expect to stop within six months, and most use it for only a few activities.

## Key data

| Measure | Value | Source in the article |
| --- | --- | --- |
| Firms using AI in the last two weeks, all employers | **25.5%** (late Sept 2026; CSV 25.46) | text, Figure 1 |
| Same, employment-weighted | **36.0%** | text, footnote 3 |
| Adoption through summer 2024 | at or below 6% (CSV: 4.9% in 2023Q4, 6.0% in 2024Q3) | text, Figure 1 |
| Highest / lowest industry | Information 52.5% / agriculture, forestry, fishing and hunting 9.5% | text, Figure 1 |
| Firms with 250+ employees | 51.9% | text |
| Firms with 1-4 / 5-9 employees | 25.2% / 23.3% | text |
| Adopters expecting to stop within six months | 10.2% (Bonney et al. 2026) | text |
| Highest / lowest industry hiring rate, 2026Q3 | arts and entertainment 5.83% / finance and insurance 1.63% | text, Figure 2 |
| Highest / lowest industry layoff rate, 2026Q3 | arts and entertainment 3.2% / finance and insurance 0.6% | text, Figure 3 |

The CSV gives Information at 52.55%, which the article writes as 52.5%.

## Why the authors look at industries

The Lab's earlier work on AI and the labour market looked at occupations, *"bundles of tasks"*, because AI is useful for some tasks and not others. The authors give two reasons for switching to industries here:
- **The timely data are by industry.** JOLTS reports hires, separations and openings every month, *"but only at the industry level."* The BTOS reports adoption by industry too.
- **Firms make the decision.** *"One CEO might decide to aggressively adopt AI tools, while their counterpart at another firm decides against it. Employees of the two firms, even in the same occupation, will be impacted differently by AI adoption."*

Adoption is context for any labour-market effect: *"If adoption is very limited, significant effects would seem less plausible, and vice versa."*

## Using the interactive charts

The five charts are live embeds, not images. The article's own instruction covers Figures 4 and 5; the rest comes from the embeds themselves.
- **Figures 4 and 5 have an industry selector in the chart title.** The industry name in the title (*"Hires rate vs. AI adoption: Mining and logging"*) is a drop-down menu. Choosing an industry colours its quarterly points; **Total private** stays on the chart in black for comparison. The article: *"A drop-down menu allows one to switch between different industries, always retaining a comparison with the 'all industries' view."* The default is **Mining and logging**, which has only seven of the twelve quarters, because the BTOS has no mining estimate for five of them.
- **Each point is one industry-quarter.** Points are not labelled by quarter. Adoption rose in almost every quarter, so left to right is roughly earliest to latest. The CSV gives each point's quarter.
- **Every chart has *Data* and *Image* buttons.** *Data* downloads the chart's CSV; *Image* downloads a PNG.
- **Figures 1-3 show industries as unlabelled grey lines.** To follow one industry, use the *Data* download; sector codes are listed in the raw file. The tracker's *Firm AI Adoption* tab shows the same three series with a sector selector ([[2026-12-01-yale-budget-lab-ai-labor-market-tracker|tracker page]]).
- **The time axis labels each quarter by its first month.** "Jul 2026" is 2026Q3, which the text calls *"late September 2026."*

## Charts and what they show

Values below are read from the published CSVs, not from the images. Hiring and layoff rates are quarterly means of the monthly JOLTS rates.

### Figure 1 · BTOS adoption rate overall and by industry

![[assets/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms/fig1-btos-adoption-by-industry.webp|BTOS adoption rate overall and by industry, Census BTOS]]

*Chart: The Budget Lab at Yale, "The Rapid Adoption of AI by Firms", Figure 1 ([interactive chart](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/btos-adoption-by-industry/)), rendered 2026-12-12 from the published embed.*

| Quarter | 2023Q4 | 2024Q3 | 2024Q4 | 2025Q3 | 2025Q4 | 2026Q3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| All firms (unweighted) | 4.9% | 6.0% | 6.5% | 10.3% | **19.7%** | **25.5%** |

- **The question changed in 2025Q4** (dashed line). The overall share rose 9.4 points in that one quarter, after rising 4.3 points over the four quarters before it.
- **In 2026Q3 the industries range from 9.5% to 52.6%.** Highest: Information 52.6%, professional, scientific and technical services 45.9%, finance and insurance 42.9%, educational services 38.9%. Lowest: agriculture 9.5%, mining 10.1%, accommodation and food services 10.7%.
- Some industry lines have gaps where the BTOS publishes no estimate (mining; management of companies, the short line that starts at about 36% in 2026Q2).

**What it supports.** Firm adoption rose steadily, slowly until late 2024 and faster after, and part of the late-2025 step is the new wording. The industry spread reflects *"the widely varying usefulness of AI tools to businesses in different industries"*, along with barriers: *"liability and insurance concerns, consumer reaction, the difficulty of change management, and cost."*

### Figure 2 · JOLTS hire rate overall and by industry

![[assets/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms/fig2-jolts-hire-rate.webp|JOLTS hire rate overall and by industry]]

*Chart: The Budget Lab at Yale, "The Rapid Adoption of AI by Firms", Figure 2 ([interactive chart](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/jolts-hire-rate/)), rendered 2026-12-12 from the published embed.*

- **Total private hiring** fell from 5.0% (2021Q4) to 3.93% (2023Q4) and 3.63% (2024Q4). Since 2024Q4 it has stayed between 3.60% and 3.70%, and it is 3.63% in 2026Q3.
- **Industries in 2026Q3:** arts and entertainment 5.83% and accommodation and food 5.50% at the top; finance and insurance 1.63% and real estate 2.23% at the bottom.
- Set against Figure 1 (the wiki's reading of the two CSVs): the whole fall in the total-private rate in this window happened by 2024Q4, when BTOS adoption was 6.5%. Adoption then rose to 25.5% while the hiring rate stayed flat.

**What it supports.** *"Persistent differences across industries in their hiring rates are much larger than the change over time for a given industry."*

### Figure 3 · JOLTS layoff rate overall and by industry

![[assets/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms/fig3-jolts-layoff-rate.webp|JOLTS layoff rate overall and by industry]]

*Chart: The Budget Lab at Yale, "The Rapid Adoption of AI by Firms", Figure 3 ([interactive chart](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/jolts-layoff-rate/)), rendered 2026-12-12 from the published embed.*

- **Total private layoffs and discharges** went from 1.00% (2021Q4) to a high of 1.30% (2025Q3), and are 1.17% in 2026Q3.
- **Industries in 2026Q3:** arts and entertainment 3.2% at the top, finance and insurance 0.6% at the bottom.

**What it supports.** Layoff rates *"have remained roughly stable."* After rising from the unusually low rates of 2021 and 2022, they are *"somewhat below their pre-pandemic rate"* (the pre-pandemic level is not in the chart). *"The stability of today's 'low-hire, low-fire' economy is evident in Figures 2 and 3."*

### Figure 4 · Hires rate vs. AI adoption, Information

![[assets/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms/fig4-hires-vs-adoption-information.webp|Hires rate vs. AI adoption, Information against Total private]]

*Chart: The Budget Lab at Yale, "The Rapid Adoption of AI by Firms", Figure 4 ([interactive chart](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/hires-vs-ai-adoption/)), rendered 2026-12-12 from the published embed with "Information" selected.*

- **Information** starts where most industries end: 18.4% adoption in 2023Q4, rising to 52.6% in 2026Q3. Its hiring rate went from 2.20% to 2.70%, with a high of 2.97% in 2026Q1. All its points lie below the Total private cloud (3.60-3.93%).
- **Total private** (black) moves left to right from 4.9% to 25.5% adoption while hiring falls from 3.93% to 3.63%. All of that fall comes in the first five quarters, to 2024Q4.

### Figure 4 · Hires rate vs. AI adoption, health care and social assistance

![[assets/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms/fig4-hires-vs-adoption-health-care.webp|Hires rate vs. AI adoption, health care and social assistance against Total private]]

*Chart: The Budget Lab at Yale, "The Rapid Adoption of AI by Firms", Figure 4 ([interactive chart](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/hires-vs-ai-adoption/)), rendered 2026-12-12 from the published embed with "Health care and social assistance" selected.*

- **Health care and social assistance**: adoption from 4.9% to 27.1%, hiring from 3.53% to 2.90% (low of 2.77% in 2026Q2). Hiring fell in almost every quarter, before and after the question change.

**What Figure 4 supports, in the authors' reading.** *"For several industries, the quarters with higher adoption rates tend to be those with lower hiring rates. This is not surprising, given that the labor market was tighter in late 2023 and early 2024, when AI adoption was lowest."* The Federal Reserve's rate increases cooled the labour market after 2023, and *"any impact of AI is difficult to distinguish from macroeconomic factors like these."*

### Figure 5 · Layoffs rate vs. AI adoption, Information

![[assets/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms/fig5-layoffs-vs-adoption-information.webp|Layoffs rate vs. AI adoption, Information against Total private]]

*Chart: The Budget Lab at Yale, "The Rapid Adoption of AI by Firms", Figure 5 ([interactive chart](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/layoffs-vs-ai-adoption/)), rendered 2026-12-12 from the published embed with "Information" selected.*

- **Information** layoffs went from 0.80% (2023Q4) to 1.53% (2026Q3), with a high of 1.97% in 2026Q1, when adoption was 43.3%. Total private stays between 1.13% and 1.30% throughout.

### Figure 5 · Layoffs rate vs. AI adoption, manufacturing

![[assets/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms/fig5-layoffs-vs-adoption-manufacturing.webp|Layoffs rate vs. AI adoption, manufacturing against Total private]]

*Chart: The Budget Lab at Yale, "The Rapid Adoption of AI by Firms", Figure 5 ([interactive chart](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/layoffs-vs-ai-adoption/)), rendered 2026-12-12 from the published embed with "Manufacturing" selected.*

- **Manufacturing** layoffs drift down from 0.87% to 0.77% while adoption goes from 2.8% to 22.9%. The whole range is 0.77-0.97%.

**What Figure 5 supports, in the authors' reading.** *"Because layoff rates have stayed relatively stable in most industries, there is less consistency in the relationship with AI adoption share. But the same difficulty exists for identifying any impact of AI adoption."*

### Correlations in Figures 4 and 5 (the wiki's calculation, not the authors')

The article reports no correlations. The table below is the wiki's calculation from the two published CSVs: the Pearson correlation between the adoption share and the hiring or layoff rate across each industry's quarters (twelve, 2023Q4 to 2026Q3), with the first and last values. Rows are sorted by adoption in 2026Q3.

| Industry (JOLTS) | Adoption, % | Hires rate, % | r (adoption, hires) | Layoff rate, % | r (adoption, layoffs) |
| --- | --- | --- | ---: | --- | ---: |
| **Total private** | 4.9 → 25.5 | 3.93 → 3.63 | **−0.54** | 1.17 → 1.17 | +0.11 |
| Information | 18.4 → 52.6 | 2.20 → 2.70 | **+0.61** | 0.80 → 1.53 | **+0.80** |
| Professional and business services | 11.6 → 45.9 | 4.43 → 4.13 | −0.15 | 1.70 → 2.00 | **+0.70** |
| Finance and insurance | 6.6 → 42.9 | 1.83 → 1.63 | −0.36 | 0.50 → 0.60 | +0.44 |
| Private educational services | 9.1 → 38.9 | 2.63 → 2.37 | −0.33 | 0.60 → 0.83 | +0.35 |
| Real estate and rental and leasing | 8.0 → 32.9 | 3.07 → 2.23 | **−0.90** | 1.13 → 0.73 | **−0.85** |
| Health care and social assistance | 4.9 → 27.1 | 3.53 → 2.90 | **−0.90** | 0.70 → 0.70 | +0.08 |
| Manufacturing | 2.8 → 22.9 | 2.83 → 2.50 | −0.43 | 0.87 → 0.77 | **−0.90** |
| Arts, entertainment and recreation | 4.5 → 22.5 | 6.30 → 5.83 | −0.55 | 2.73 → 3.20 | +0.12 |
| Wholesale trade | 2.5 → 22.0 | 2.73 → 2.87 | +0.21 | 0.83 → 0.90 | −0.06 |
| Retail trade | 3.5 → 18.0 | 4.17 → 4.37 | +0.31 | 0.83 → 1.00 | −0.28 |
| Construction | 1.4 → 16.6 | 4.60 → 4.10 | −0.52 | 2.17 → 1.60 | −0.62 |
| Other services | 2.4 → 14.3 | 3.47 → 3.83 | +0.01 | 1.03 → 1.03 | −0.01 |
| Transportation, warehousing and utilities | 1.6 → 12.2 | 4.00 → 3.87 | +0.31 | 1.57 → 1.53 | +0.37 |
| Accommodation and food services | 1.6 → 10.7 | 6.10 → 5.50 | +0.14 | 1.13 → 1.17 | +0.30 |
| Mining and logging (7 quarters) | 2.9 → 10.1 | 2.97 → 3.63 | +0.55 | 0.93 → 1.03 | −0.31 |

Read these with the following limits:
- **Twelve quarters only**, seven for mining. One unusual quarter moves an r of this size.
- **The series breaks in 2025Q4.** The question wording changed (footnote 5), so a third of the points sit on a higher adoption scale. Split at the break, the sign of r for hiring flips in 10 of the 15 series (Total private and 14 industries; mining left out); real estate and health care are negative in both parts. With four quarters after the break, these split figures say little on their own. They show that the twelve-quarter r is not stable.
- **Correlation, not effect.** A shared trend in time makes both series move together. The authors' explanation for the negative ones is the cooling labour market after the Fed's rate increases. Their *"unreported analysis"* adjusts for industry trends and business-cycle sensitivity, *"but the recency of the BTOS adoption data limits our ability to draw firm conclusions"* (footnote 7).
- **Industry matching.** The adoption values in the CSV are BTOS sectors matched to JOLTS industries. *Professional and business services* carries BTOS *professional, scientific and technical services* (45.9% in 2026Q3), not administrative and support services (23.2%), although JOLTS includes both.

## Method and definitions

- **BTOS.** The Census Bureau's [[Business Trends and Outlook Survey]], which grew out of the pandemic-era Small Business Pulse Survey. Figure 1 shows the unweighted share of businesses answering "yes" to whether they used AI in the last two weeks.
- **"Don't know" answers are dropped** from the denominator (footnote 2). Published BTOS statistics generally keep them, so the article's shares are slightly higher than the Census Bureau's own.
- **The wording changed in November 2025** (footnote 5): from AI use *"in producing goods or services"* to use *"in any of its business functions."*
- **Employment weighting** maps QCEW employment by firm-size class onto the BTOS adoption rate for each size class and aggregates to the national level (footnote 3). The result, 36.0%, is not the share of workers who use AI: *"something discernible from worker-level data."*
- **Expected adoption.** Firms expect their adoption to rise over the next six months. Footnote 6 cautions that current use covers two weeks and expected use six months, so part of the gap may be the reference period.
- **JOLTS** hires and layoff-and-discharge rates by industry, as quarterly means of monthly rates (axis labels in Figures 4 and 5).

## The breadth of use, and why the tracker changed

- **Experimentation.** Citing Bonney et al. ([2026](https://www.nber.org/papers/w35141)): 10.2% of firms already using AI expect to stop within six months, and most firms (late 2025 to early 2026) use AI for *"only a relatively small number of activities."* *"Future changes in the breadth of AI use within a firm are likely as economically important as changes in the share of firms that use AI for at least one activity."*
- **The tracker drops AI-lab usage data.** The Lab's [[2026-12-01-yale-budget-lab-ai-labor-market-tracker|labour-market tracker]] now carries selected BTOS estimates. These *"replace AI lab-sourced data on usage that were previously available on the tracker,"* which the authors point to at the [[Anthropic Economic Index]]. Their reason: *"A key advantage of BTOS estimates is that they are representative of U.S. employers, just as The Budget Lab's occupation-level data are representative of U.S. workers."*
- **Closing argument.** Public discussion focuses on frontier capabilities. *"What this misses is the (often slower) pace at which businesses are actually deploying AI tools."*

## Scope and reliability

- **A short research article from a policy research centre**, built on two official US surveys. The method is stated in footnotes; the regression in footnote 7 is not shown.
- **US only, firms not workers.** The adoption figures are shares of employer businesses. The employment-weighted figure says how many people work at adopting firms, not how many use AI.
- **Twelve quarters of adoption data, with a break.** The authors say so themselves and draw no causal conclusion.
- **Some numbers differ from published BTOS** because "don't know" answers are dropped. The [[2026-04-03-allen-fed-feds-note-monitoring-ai-adoption-us-economy|FEDS Note]] reports that about 10-11% of BTOS respondents answer *"do not know."*

## Dynamic-capabilities reading

- **`digital-sensing/digital-scouting`**: a representative, quarterly benchmark of how far US employers in each industry and size class have adopted AI. This is the outside view a firm can scan its own adoption against. The authors' closing point is a caution for scouting: capability news runs ahead of the *"(often slower) pace at which businesses are actually deploying AI tools."*

## Related sources

- [[2026-12-01-yale-budget-lab-ai-labor-market-tracker|The Budget Lab's AI labour-market tracker]]: the companion dashboard. Its new *Firm AI Adoption* tab carries this article's charts with selectors for every industry and firm size, beside the Lab's occupation-level analyses.
- [[2026-04-03-allen-fed-feds-note-monitoring-ai-adoption-us-economy|Allen, FEDS Note (April 2026)]]: the same Census survey at the end of 2025, about 18% of firms. It also covers the wording change, the firm-size pattern and the "do not know" answers.
- [[2026-09-08-hatzius-gs-macro-impact-of-ai-gdp-productivity-jobs|Hatzius (Goldman Sachs)]]: the late-2025 jump in the Census figure, read as a change of question.
- [[2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai|Yotzov, Barrero, Bloom et al. (NBER 34836)]]: executive surveys of firm adoption, and how firm size, weighting and respondent role move the figure.
- [[2026-11-04-eurostat-use-of-ai-in-enterprises|Eurostat]] and [[2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025|CBS]]: official adoption statistics for EU and Dutch firms with 10 or more persons, by size class and sector.
- [[2026-10-07-richardson-reuters-econ-world-ai-at-work|Richardson (ADP) on Reuters Econ World]]: shows the same JOLTS "low hire, low fire" pattern in one of its stills.

## What was actually ingested

The full article as served on 12 December 2026: key takeaways, text, all seven footnotes and the acknowledgement (Emin Dinlersoz). The data of all five charts were taken from the embeds' own CSV files, unmodified. The seven chart images were rendered from the live embeds on 12 December 2026 with a headless browser at double resolution: Figures 1-3 as published, Figure 4 with Information and with health care selected, Figure 5 with Information and with manufacturing selected. Every chart value on this page is read from the CSVs. **Not read:** the printable PDF version, Bonney et al. (NBER w35141), Dey et al. (Census working paper 26-61), and the unreported analysis of footnote 7.

## Linked entities and concepts

- [[The Budget Lab at Yale]]: publisher. New entity page in this ingest.
- [[Business Trends and Outlook Survey]]: the Census survey behind every adoption figure here. New entity page in this ingest.
- [[Anthropic Economic Index]]: where the authors point for the AI-lab usage data the tracker dropped.
- [[enterprise-ai-adoption]]: official US firm adoption by industry and size to September 2026.
- [[ai-employment-effects]]: an industry-level comparison of adoption with hiring and layoffs.
- [[technology-adoption-theories]]: firm size and industry as adoption factors, and firms that expect to stop using AI.
- [[ai-employment-effects-measurement-dispute]]: thread; adds a third unit of analysis, the industry.

**Dangling** (single-source authors, deferred): Joshua Kendall, Ryan Nunn.
