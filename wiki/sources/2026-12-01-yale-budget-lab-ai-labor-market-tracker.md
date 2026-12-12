---
type: source
kind: dashboard
title: "Tracking the Impact of AI on the Labor Market"
author: ["The Budget Lab at Yale"]
publisher: "The Budget Lab at Yale"
url: "https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market"
app_url: "https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/"
date_published: 2026-12-01
date_accessed: 2026-12-12
date_ingested: 2026-12-12
length: "one interactive tracker, release 1.0 (Current Update text, five tabs, 28 chart specifications and all their CSVs captured from the app's manifest; snapshot of the 1 December 2026 update, CPS data through October 2026, BTOS and JOLTS through 2026Q3); 5 chart views published"
raw: "../../raw/dashboards/2026-12-01-yale-budget-lab-ai-labor-market-tracker.md"
tags: [budget-lab-at-yale, yale, dashboard, living-source, current-population-survey, ipums-cps, occupational-churn, dissimilarity-index, recent-graduates, synthetic-difference-in-differences, sdid, event-study, ai-exposure, employment-share, real-wages, unemployment, btos, jolts, qcew, firm-ai-adoption, firm-size, anthropic-economic-index, correlation-not-causation, ai-employment-effects]
dynamic_capabilities:
  - digital-sensing/digital-scouting
relationships:
  - type: published-by
    target: The-Budget-Lab-at-Yale
  - type: depends-on
    target: 2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms
    via: "same publisher, same day: the tracker's new Firm AI Adoption tab carries the article's BTOS and JOLTS charts and data, and the article documents how they are built"
  - type: supports
    target: 2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777
    via: "no measurable effect on employment or pay so far: the tracker's SDID employment-share and real-wage differences for exposed US occupations span zero in all 16 quarters since late 2022 (2026Q3 wages -0.5%, interval -4.7% to +3.6%); Danish registers show null effects on earnings and hours to December 2024"
    confidence: 0.6
  - type: supports
    target: 2026-10-21-stanford-del-canaries-dashboard
    via: "US monitors of AI's labour-market footprint at the all-ages level: no clear employment-share difference between exposed and comparable unexposed occupations (2026Q3 +0.0015 pp, interval spanning zero); the Canaries Dashboard calls its all-ages exposure differences 'modest'. The tracker has no age-by-exposure cut, which is where the dashboard's large early-career gap sits"
    confidence: 0.55
---

# Tracking the Impact of AI on the Labor Market (The Budget Lab at Yale, update of 1 December 2026)

> The Budget Lab's labor market analysis, updated to incorporate October 2026 CPS microdata, does not provide clear evidence of labor market disruption associated with AI. Churn across occupations and comparisons of employment and wages between AI-exposed and comparable unexposed workers are not consistent with any large-scale disruption to date.
>
> — the tracker's *Current Update*, 1 December 2026

## TL;DR

[[The Budget Lab at Yale]] runs a standing tracker of AI's effect on the US labour market, updated monthly and quarterly. This snapshot is release 1.0 of the interactive app, updated 1 December 2026. It has four visible tabs: a current update, occupational churn, comparisons of AI-exposed and unexposed workers, and a new tab on firm AI adoption. The new tab is introduced in the same-day article [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms|"The Rapid Adoption of AI by Firms"]] by Kendall and Nunn.

1. **No clear disruption, in the tracker's own reading.** The page's key takeaways: the occupational mix *"is not yet changing in ways that clearly align with the introduction of AI,"* and the comparison of exposed and unexposed workers *"does not yet clearly indicate an AI-related labor market footprint."*
2. **The occupational mix has shifted slightly more than in earlier technology eras.** 47 months after November 2022, the dissimilarity index stands at **5.55 percentage points**. At the same point after their baselines, the internet era (January 1996) was at 4.89, the computer era (January 1984) at 4.57, and a 2016 control period at 5.07.
3. **Employment and wages of exposed occupations track their comparison group.** In 2026Q3 the employment-share difference is +0.0015 percentage points and the real-wage difference −0.5%. Both 95% intervals include zero, as they do in every quarter since late 2022.
4. **The unemployment comparison leans positive.** The exposed-minus-comparison difference is **+1.14** in 2026Q3 (interval −0.19 to +2.48). It is positive in 15 of the 16 quarters since late 2022, and its interval excludes zero in four: 2023Q2, 2023Q3, 2025Q2 and 2025Q3. The Current Update names churn, employment and wages, not unemployment.
5. **Firm adoption replaces AI-lab usage data.** The new tab carries Census BTOS adoption by industry and firm size, from **23.3%** of firms with 5-9 employees to **51.9%** of firms with 250 or more (2026Q3), 36.0% employment-weighted. The earlier *AI Metrics* tab, which used Anthropic usage data, is hidden in this release; its data are now *"in accessible, comprehensive forms elsewhere"* ([[Anthropic Economic Index]]).

## Key data (snapshot, 1 December 2026)

**Occupational churn, whole labour force** (dissimilarity index from a fixed baseline, percentage points; 12-month moving average):

| Months after baseline | AI (Nov 2022) | Control (Jan 2016) | Internet (Jan 1996) | Computers (Jan 1984) |
| ---: | ---: | ---: | ---: | ---: |
| 12 | 3.05 | 2.58 | 2.53 | 1.92 |
| 24 | 3.83 | 3.57 | 3.14 | 2.82 |
| 36 | 4.94 | 4.21 | 3.95 | 3.69 |
| 47 (Oct 2026) | **5.55** | 5.07 | 4.89 | 4.57 |

**Exposed against synthetic unexposed occupations, 2026Q3** (synthetic difference-in-differences; 95% intervals by the procedure of Clarke et al. 2022):

| Outcome | Difference | 95% interval | Chart's unit |
| --- | ---: | --- | --- |
| Employment share | +0.0015 | −0.0059 to +0.0089 | percentage points |
| Real hourly wage | −0.5% | −4.7% to +3.6% | percent |
| Unemployment rate | +1.14 | −0.19 to +2.48 | labelled "percentage point difference" (see below) |

**Firm AI adoption by size, 2026Q3** (share of firms using AI in the last two weeks, "don't know" answers dropped):

| 1-4 | 5-9 | 10-19 | 20-49 | 50-99 | 100-249 | 250+ | Overall, employment-weighted |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 25.2% | 23.3% | 24.6% | 27.0% | 32.9% | 40.8% | **51.9%** | **36.0%** |

## Using the tracker

- **Tabs along the top**: *Current Update*, *Occupational Churn*, *Comparisons of AI-Exposed and Unexposed Workers*, *Firm AI Adoption*. In this release the *AI Metrics* tab is in the app's manifest but hidden.
- **The left-hand sidebar switches views within a tab.** In the app's own words, occupational churn *"can be tracked for the entire labor force or for specific industries."* The *Baseline* toggle (fixed, or rolling 12-month) applies to four of the churn figures.
- **Selectors in chart titles.** The by-industry churn figure has an industry drop-down. In the *Firm AI Adoption* tab, the adoption and JOLTS charts have a sector drop-down, the firm-size chart a size-class drop-down, and the two scatter charts a sector drop-down. These are the article's Figures 1-5 with one selector per sector.
- **Deep links** open a tab and figure directly: `https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/?tab=<tab>&figure=<figure>`. Tab ids: `occupational-churn`, `comparisons`, `firm-ai-adoption`. The figure ids are in the raw file.
- **Downloads.** Each chart has *Data* and *Image* buttons. The sidebar also offers the exposure metrics crosswalked to CPS 2020 and SOC 2018 occupation codes.
- **Update cadence.** Churn is monthly; the comparisons and firm adoption are quarterly.

## Charts and what they show

Values below are read from the tracker's CSVs, not from the images.

### 1 · Changes in the occupational mix over different periods of technological change

![[assets/2026-12-01-yale-budget-lab-ai-labor-market-tracker/occupational-churn-historical-baselines.webp|Changes in the occupational mix from four historical baselines]]

*Chart: The Budget Lab at Yale, "Tracking the Impact of AI on the Labor Market", Occupational Churn tab, Figure 2 ([interactive chart](https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/?tab=occupational-churn&figure=total-labor-force-historical)), rendered 2026-12-12 from the published app.*

The index is the percentage-point share of the labour force that would have to change occupation to restore the baseline mix (12-month moving average, CPS). The AI line (blue) is above the other three from the first months on. It leads the 2016 control by 0.25-0.79 points from month 6 onward, with no steady widening, and by 0.48 at month 47. The internet line continues to month 83 (7.08) and the computer line to month 71 (5.84). The control stops at month 47, December 2019. The AI line has a one-month gap at month 35 (October 2025), where the CSV has no value.

**What it supports.** The tracker reads this as churn *"not consistent with any large-scale disruption to date."* The AI era shows a little more occupational change than earlier technology eras at the same horizon, and the gap over the control opened in the first year rather than widening since.

### 2 · Dissimilarity between recent and older college graduates

![[assets/2026-12-01-yale-budget-lab-ai-labor-market-tracker/recent-vs-older-graduates-dissimilarity.webp|Dissimilarity in the occupational mix between recent and older college graduates]]

*Chart: The Budget Lab at Yale, "Tracking the Impact of AI on the Labor Market", Occupational Churn tab, Figure 6 ([interactive chart](https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/?tab=occupational-churn&figure=new-vs-older-grads-recent)), rendered 2026-12-12 from the published app.*

How different the occupations of graduates aged 20-24 are from those of graduates aged 25-34, at each point in time (3-month moving average). The series runs between 29.1 (February 2023) and 35.0 (April 2026). Annual means (the wiki's calculation from the CSV): 32.2 (2021), 30.9 (2022), 31.5 (2023), 32.3 (2024), 32.9 (2025, eleven months) and 33.6 (2026, ten months). October 2026 reads 32.5. October 2025 is blank.

**What it supports.** The tracker gives no reading of this figure in this release. It is the tracker's only view by age, and it measures occupational mix, not employment.

### 3 · Employment shares: event study with SDID point estimates

![[assets/2026-12-01-yale-budget-lab-ai-labor-market-tracker/employment-shares-sdid-event-study.webp|Event study of employment shares, AI-exposed against synthetic unexposed occupations]]

*Chart: The Budget Lab at Yale, "Tracking the Impact of AI on the Labor Market", Comparisons tab, Figure 1, panel b ([interactive chart](https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/?tab=comparisons&figure=employment-shares)), rendered 2026-12-12 from the published app.*

The difference between AI-exposed occupations and a synthetic group of comparable unexposed ones, in percentage points of employment share. The dashed line marks late 2022. Since then the estimate has moved between −0.0029 (2024Q1) and +0.0027 (2023Q2), and its interval has included zero every quarter. 2026Q3: +0.0015 (−0.0059 to +0.0089). Panel a, not published here, shows the levels: about 0.163 for exposed occupations and 0.122 for the synthetic group in 2026Q3. 2020 is blank.

**What it supports.** The page's takeaway that the synthetic difference-in-differences analysis *"does not yet clearly indicate an AI-related labor market footprint."*

### 4 · Unemployment rate: event study with SDID point estimates

![[assets/2026-12-01-yale-budget-lab-ai-labor-market-tracker/unemployment-rate-sdid-event-study.webp|Event study of unemployment rates, AI-exposed against synthetic unexposed occupations]]

*Chart: The Budget Lab at Yale, "Tracking the Impact of AI on the Labor Market", Comparisons tab, Figure 3, panel b ([interactive chart](https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/?tab=comparisons&figure=unemployment-rate)), rendered 2026-12-12 from the published app.*

The same design for the unemployment rate. After late 2022 the estimate sits above zero in 15 of 16 quarters (mean +0.66). Its highest values are +1.36 (2023Q3), +1.33 (2025Q2) and +1.14 (2026Q3). The interval excludes zero in 2023Q2 (lower bound +0.01), 2023Q3, 2025Q2 and 2025Q3. In 2026Q3 it is +1.14, with an interval from −0.19 to +2.48.

**The unit is unclear.** Panel a plots the *log* unemployment rate, while panel b is labelled *"Percentage point difference"*. The tracker does not say how the two connect, and the wiki could not reproduce panel b from the panel a series. The 1.14 is reported here in the chart's own label.

**What it supports.** The page's key takeaway covers the SDID analysis as a whole: it *"does not yet clearly indicate an AI-related labor market footprint."* The Current Update names churn, employment and wages, and does not discuss the unemployment panel.

### 5 · AI adoption rate by firm size

![[assets/2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-adoption-by-firm-size.webp|AI adoption rate by firm size, Census BTOS]]

*Chart: The Budget Lab at Yale, "Tracking the Impact of AI on the Labor Market", Firm AI Adoption tab, Figure 2 ([interactive chart](https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/?tab=firm-ai-adoption&figure=ai-adoption-by-firm-size)), rendered 2026-12-12 from the published app.*

Census BTOS adoption by number of employees. The overall line is employment-weighted with QCEW private employment. The dashed line is the 2025Q4 change of question wording, which *"increased measured adoption."*
- **The wording change raised large firms most.** From 2025Q3 to 2025Q4 the 250+ class went from 14.8% to 39.3% and the 100-249 class from 9.9% to 31.2%. The 1-4 class went from 11.2% to 19.4%. The employment-weighted overall line went from 10.6% to 27.3%.
- **The smallest firms changed rank.** Under the old wording, firms with 1-4 employees reported more use than every class except 250+ in six of the eight quarters (2025Q3: 11.2% against 7.9-9.9%). Under the new wording they sit with the other small classes (2026Q3: 25.2% against 23.3-27.0% for 5-49 employees).
- **2026Q3:** from 23.3% (5-9 employees) to 51.9% (250+); 36.0% employment-weighted.

**What it supports.** The article's statement that *"larger firms indicate higher adoption than smaller firms,"* and its point that the firm count understates how many workers are at adopting firms.

## The wiki's reading of the comparison intervals

In an event study, the quarters before the event are a check on the comparison: the closer the synthetic group tracks the exposed group then, the fewer pre-event intervals exclude zero. The count below is the wiki's own, from the published CSVs. Pre-event: 2005Q1 to 2022Q3, 67 quarters with estimates (2020 is blank). Post: 2022Q4 to 2026Q3, 16 quarters.

| Outcome | Pre-event intervals excluding zero | Post intervals excluding zero | Post estimates above zero |
| --- | ---: | ---: | ---: |
| Employment share | 2 of 67 (both negative, 2014) | 0 of 16 | 10 of 16 |
| Real hourly wage | 32 of 67 (29 positive) | 0 of 16 | 10 of 16 |
| Unemployment rate | 5 of 67 (4 negative, 1 positive) | **4 of 16 (all positive)** | **15 of 16** |

On employment, the pre-event fit is close and the post-event estimates scatter around zero. On wages, the pre-event intervals exclude zero in about half the quarters, so a null after the event says less. On unemployment, the post-event pattern differs from the pre-event one in sign and frequency. The tracker's headline does not address this.

## Method

- **Occupational churn.** A dissimilarity index on CPS employment by occupation, against a fixed baseline or a rolling 12-month one. Introduced in Gimbel et al. (2025), together with the AI-exposure rates of the unemployed.
- **Comparisons.** Synthetic difference-in-differences on BLS data via IPUMS-CPS, quarterly from 2005, introduced in Gimbel, Kendall and Nunn (2026). Which exposure measure defines "AI-exposed" is set out in that paper, not on the tracker.
- **Exposure metrics.** Felten, Raj and Seamans (2021), Eloundou et al. (2023), Eisfeldt et al. (2023) and Tomlinson et al. (2025), described in Gimbel, Kendall and Kulsakdinun (2026). Usage data were credited to [[2026-05-07-anthropic-economic-index-5-learning-curves|Massenkoff et al. (2026)]], the fifth Anthropic Economic Index report.
- **Firm AI adoption.** The Census [[Business Trends and Outlook Survey]] (BTOS) and BLS JOLTS through 2026Q3, as in [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms|Kendall and Nunn]]. "Don't know" answers are omitted from the denominator.
- **The underlying Budget Lab papers were not read.** The tracker links them as its documentation.

## What changed in this release

- **The *AI Metrics* tab is hidden.** It held nine series: the shares of workers by Eloundou exposure level, the exposure of the unemployed by duration, and six series built on Anthropic data on how Claude is used, sorted into automation and augmentation. Its CSVs are still served, through October 2026, and the crosswalk downloads still carry the automation and augmentation columns. The Current Update explains the change: BTOS estimates *"replace AI lab-sourced data on usage that were previously available on the tracker, but which can now be found in accessible, comprehensive forms elsewhere."*
- **One key takeaway still refers to the hidden tab:** *"Measures of AI usage show no connection to changes in employment or unemployment."* It still appears on the research page.
- **The *Firm AI Adoption* tab is new**, with six figures: adoption by industry, adoption by firm size, hire and layoff rates by industry, and the two scatter charts of hires and layoffs against adoption.

## Dynamic-capabilities reading

- **`digital-sensing/digital-scouting`**: a public, regularly updated monitor for scanning whether AI is changing the US labour market and how far firms have adopted it. It sets occupation-level outcomes and firm adoption side by side. It also shows how much the picture depends on the instrument: measured adoption nearly doubled in the quarter one survey question was reworded, a jump the companion article attributes *"some or all"* of to the new wording.

## Related sources

- [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms|Kendall and Nunn, "The Rapid Adoption of AI by Firms"]]: the same-day article that documents the new *Firm AI Adoption* tab, with charts, a guide to using them and the correlations of adoption with hiring.
- [[2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai|Massenkoff and McCrory (Anthropic)]]: unemployment of AI-exposed against unexposed workers in the CPS since ChatGPT, measured with their observed-exposure index and a difference-in-differences design.
- [[2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777|Humlum and Vestergaard]]: earnings and hours in Danish register data after chatbot adoption.
- [[2026-10-21-stanford-del-canaries-dashboard|Canaries Dashboard]]: another monthly US monitor, built on ADP payroll data and cut by age and exposure.
- [[2026-12-09-uwv-impact-van-ai-op-beroepen|UWV]]: Dutch WW benefit claims for the most AI-exposed occupations from 2024, an unemployment-side measure from a different country.

## What was actually ingested

The tracker as served on 12 December 2026. The research page's key takeaways come from its server HTML. The app's data manifest gives the Current Update text, every tab, figure description, chart title, source and note, and the location of each CSV. All 28 chart CSVs and both crosswalks were downloaded. Five views were rendered from the app's deep links at double resolution with a headless browser and published here. Two more renders (panel a of the employment-share and unemployment figures) were viewed and not published, because their panel b carries the finding. **Not read:** the four Budget Lab papers that document the method; the selected-industry and by-industry churn views (data captured, not analysed); the hidden *AI Metrics* series (data captured, not analysed).

## Linked entities and concepts

- [[The Budget Lab at Yale]]: author and publisher. New entity page in this ingest.
- [[Martha Gimbel]]: lead author of the papers behind the churn and comparison tabs. Entity proposed in the same batch.
- [[Business Trends and Outlook Survey]]: the Census survey behind the new firm-adoption tab. New entity page in this ingest.
- [[Anthropic Economic Index]]: source of the usage data the tracker has now retired.
- [[ai-employment-effects]]: a standing US monitor of occupation-level effects, with no clear disruption in its headline and a positive unemployment difference in its data.
- [[enterprise-ai-adoption]]: Census BTOS firm adoption by size class.
- [[ai-employment-effects-measurement-dispute]]: thread; adds a CPS-based aggregate comparison and a churn index.

**Dangling** (not in `author:`; co-authors of the documenting papers, deferred): Joshua Kendall and Ryan Nunn (authors of the companion article), Kulsakdinun.

## Scope and reliability

The data are official US surveys (CPS, BTOS, JOLTS) analysed by a policy research centre with published methods. The analyses compare occupations by exposure; they do not observe AI use by workers. The headline reading is careful and conditional: *"these findings may change as new data become available."* The unemployment comparison is the one panel where the published estimates lean one way more than the Current Update conveys, and its unit is ambiguous. This is a living source: each monthly or quarterly update replaces the numbers above, and a later snapshot should be ingested as a new page that `supersedes` this one.
