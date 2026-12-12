---
title: "Tracking the Impact of AI on the Labor Market"
publisher: "The Budget Lab at Yale"
authors: ["The Budget Lab at Yale"]
url: "https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market"
app_url: "https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/"
last_updated: "2026-12-01"
release_version: "1.0"
update_cadence: "occupational churn and AI metrics monthly; SDID comparisons and firm AI adoption quarterly (per tab descriptions)"
data_through: "October 2026 CPS microdata; BTOS and JOLTS through 2026Q3"
accessed: "2026-12-12"
acquired_via: "the page embeds an iframe app; its data/manifest.json lists every tab, figure, chart spec and CSV, all fetched with curl. Page text from the server HTML (key takeaways only). Five figures rendered at 2x with Playwright via the app deep links ?tab=<id>&figure=<id>"
notes: |
  Snapshot of a living dashboard. The body below is generated from manifest.json (tab descriptions, the Current Update text, figure descriptions, chart titles, sources and notes), in app order.
  The "AI Metrics" tab (exposure and Anthropic-usage series) carries hidden: true in this release; its CSVs are still served and are kept here. The Current Update explains that BTOS firm adoption replaced the AI-lab usage data.
  Crosswalks (exposure metrics mapped to CPS 2020 and SOC 2018 occupation codes) are the app's additional downloads.
  Rendered images (gitignored): raw/images/2026-12-01-yale-budget-lab-ai-labor-market-tracker/
charts_count: 28
charts:
  - tab: "occupational-churn"
    figure: "total-labor-force-recent"
    title: "Changes in the Occupational Mix From Recent Baselines"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/occupational-churn/total-labor-force-recent/data.csv"
    rows: 338
  - tab: "occupational-churn"
    figure: "total-labor-force-historical"
    title: "Changes in the Occupational Mix Over Different Periods of Technological Change"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/occupational-churn/total-labor-force-historical/data.csv"
    rows: 336
  - tab: "occupational-churn"
    figure: "selected-industries-recent"
    title: "Changes in the Occupational Mix in Selected Industries"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/occupational-churn/selected-industries-recent/data.csv"
    rows: 384
  - tab: "occupational-churn"
    figure: "by-industry-recent"
    title: "Changes in the Occupational Mix Within the {industry} Industry"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/occupational-churn/by-industry-recent/data.csv"
    rows: 3380
  - tab: "occupational-churn"
    figure: "major-industries-historical"
    title: "Changes in the Occupational Mix Since 2004 by Major Industry"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/occupational-churn/major-industries-historical/data.csv"
    rows: 5370
  - tab: "occupational-churn"
    figure: "new-vs-older-grads-recent"
    title: "Dissimilarity in the Occupational Mix Between Recent College Graduates (Ages 20-24) and Older College Graduates (Ages 25-34)"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/occupational-churn/new-vs-older-grads-recent/data.csv"
    rows: 70
  - tab: "occupational-churn"
    figure: "new-vs-older-grads-historical"
    title: "Dissimilarity in the Occupational Mix Between Recent College Graduates (Ages 20-24) and Older College Graduates (Ages 25-34)"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/occupational-churn/new-vs-older-grads-historical/data.csv"
    rows: 200
  - tab: "ai-metrics"
    figure: "workers-by-exposure-level"
    title: "Shares of Workers in AI Exposure Groups"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/workers-by-exposure-level/data.csv"
    rows: 144
  - tab: "ai-metrics"
    figure: "task-exposure-among-unemployed"
    title: "Proportion of Tasks Exposed to AI Amongst Unemployed Workers by Duration of Unemployment"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/task-exposure-among-unemployed/data.csv"
    rows: 192
  - tab: "ai-metrics"
    figure: "highest-exposure-share-among-unemployed"
    title: "Proportion of Workers With the Highest Exposure to AI by Duration of Unemployment"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/highest-exposure-share-among-unemployed/data.csv"
    rows: 192
  - tab: "ai-metrics"
    figure: "automation-vs-augmentation-usage"
    title: "Proportion of AI Usage Indicating Automation or Augmentation of Tasks Amongst Employed Workers"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/automation-vs-augmentation-usage/data.csv"
    rows: 192
  - tab: "ai-metrics"
    figure: "automated-vs-augmented-occupations"
    title: "Proportion of Workers in Occupations Automated and Augmented by AI (As Defined by Usage)"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/automated-vs-augmented-occupations/data.csv"
    rows: 192
  - tab: "ai-metrics"
    figure: "automated-tasks-by-unemployment-duration"
    title: "Proportion of Occupation-Level AI Usage Automating Tasks Amongst Unemployed Workers by Duration of Unemployment"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/automated-tasks-by-unemployment-duration/data.csv"
    rows: 384
  - tab: "ai-metrics"
    figure: "automated-occupations-by-unemployment-duration"
    title: "Proportion of Workers in Occupations Automated by AI by Duration of Unemployment"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/automated-occupations-by-unemployment-duration/data.csv"
    rows: 384
  - tab: "ai-metrics"
    figure: "augmented-tasks-by-unemployment-duration"
    title: "Proportion of Occupation-Level AI Usage Augmenting Tasks Amongst Unemployed Workers by Duration of Unemployment"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/augmented-tasks-by-unemployment-duration/data.csv"
    rows: 384
  - tab: "ai-metrics"
    figure: "augmented-occupations-by-unemployment-duration"
    title: "Proportion of Workers in Occupations Augmented by AI by Duration of Unemployment"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/ai-metrics/augmented-occupations-by-unemployment-duration/data.csv"
    rows: 384
  - tab: "comparisons"
    figure: "employment-shares"
    panel: "a"
    title: "Employment Shares for AI-Exposed and Comparable Unexposed Occupations"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/comparisons/employment-shares/data.csv"
    rows: 261
  - tab: "comparisons"
    figure: "employment-shares"
    panel: "b"
    title: "Event Study with SDID Point Estimates"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/comparisons/employment-shares/data.csv"
    rows: 261
  - tab: "comparisons"
    figure: "real-hourly-wages"
    panel: "a"
    title: "Real Hourly Wages for AI-Exposed and Comparable Unexposed Occupations"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/comparisons/real-hourly-wages/data.csv"
    rows: 261
  - tab: "comparisons"
    figure: "real-hourly-wages"
    panel: "b"
    title: "Event Study with SDID Point Estimates"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/comparisons/real-hourly-wages/data.csv"
    rows: 261
  - tab: "comparisons"
    figure: "unemployment-rate"
    panel: "a"
    title: "Unemployment Rates for AI-Exposed and Comparable Unexposed Occupations"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/comparisons/unemployment-rate/data.csv"
    rows: 261
  - tab: "comparisons"
    figure: "unemployment-rate"
    panel: "b"
    title: "Event Study with SDID Point Estimates"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/comparisons/unemployment-rate/data.csv"
    rows: 261
  - tab: "firm-ai-adoption"
    figure: "ai-adoption-by-industry"
    title: "BTOS adoption rate overall and by industry — {sector}"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/firm-ai-adoption/ai-adoption-by-industry/data.csv"
    rows: 696
  - tab: "firm-ai-adoption"
    figure: "ai-adoption-by-firm-size"
    title: "AI adoption rate by firm size — {empsize}"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/firm-ai-adoption/ai-adoption-by-firm-size/data.csv"
    rows: 264
  - tab: "firm-ai-adoption"
    figure: "hire-rate-by-industry"
    title: "JOLTS hire rate overall and by industry — {sector}"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/firm-ai-adoption/hire-rate-by-industry/data.csv"
    rows: 920
  - tab: "firm-ai-adoption"
    figure: "layoff-rate-by-industry"
    title: "JOLTS layoff rate overall and by industry — {sector}"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/firm-ai-adoption/layoff-rate-by-industry/data.csv"
    rows: 920
  - tab: "firm-ai-adoption"
    figure: "hires-vs-ai-adoption"
    title: "Hires rate vs. AI adoption — {sector}"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/firm-ai-adoption/hires-vs-ai-adoption/data.csv"
    rows: 360
  - tab: "firm-ai-adoption"
    figure: "layoffs-vs-ai-adoption"
    title: "Layoffs rate vs. AI adoption — {sector}"
    csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/firm-ai-adoption/layoffs-vs-ai-adoption/data.csv"
    rows: 360
additional_downloads:
  - csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/crosswalks/cps_2020_data.csv"
    description: "Metrics in 2020 CPS occ codes"
  - csv: "2026-12-01-yale-budget-lab-ai-labor-market-tracker/crosswalks/soc_data.csv"
    description: "Metrics in SOC 2018 codes"
---
# Tracking the Impact of AI on the Labor Market

Updated: December 1, 2026

## Key Takeaways (page) 
- The occupational mix is not yet changing in ways that clearly align with the introduction of AI into the workforce.
- Measures of AI usage show no connection to changes in employment or unemployment.
- A synthetic differences-in-differences analysis of AI exposure does not yet clearly indicate an AI-related labor market footprint.
- We plan on updating this analysis regularly moving forward to see how the impact of AI on the labor market changes over time.

## Tab: Current Update

Summary of the most significant findings in the current data release.

### Current Update


December 1, 2026

The Budget Lab's labor market analysis, updated to incorporate October 2026 CPS microdata, does not provide clear evidence of labor market disruption associated with AI. Churn across occupations and comparisons of employment and wages between AI-exposed and comparable unexposed workers are not consistent with any large-scale disruption to date.

Because firm-level adoption data are useful for understanding context for assessing labor market effects of AI, The Budget Lab now tracks selected estimates from AI-related questions in the BTOS. These estimates replace AI lab-sourced data on usage that were previously available on the tracker, but which can now be found in accessible, comprehensive forms [elsewhere](https://www.anthropic.com/economic-index).

Of course, these findings may change as new data become available. The Budget Lab plans to continue monitoring AI-relevant trends to assess how job impacts might change.

### Introduction


This interactive tool contains The Budget Lab's ongoing analysis of potential AI impacts on the labor market. Major categories of analysis can be accessed by clicking tabs towards the top of the page with the following names: Occupational churn, Comparisons of AI-exposed and unexposed workers, and AI adoption by firms. After selecting one of those tabs, users should note the options listed on the left-hand sidebar. Those options generate different views of the data: for example, occupational churn (i.e., dissimilarity) can be tracked for the entire labor force or for specific industries. 

Detailed descriptions of the analysis can be found in the Budget Lab documents that introduce each. Occupational churn, AI-exposure rates of the unemployed, and related analysis can be found in [Gimbel et al. (2025)](https://budgetlab.yale.edu/research/evaluating-impact-ai-labor-market-current-state-affairs). Details of AI exposure metrics are discussed in [Gimbel, Kendall, and Kulsakdinun (2026)](https://budgetlab.yale.edu/research/labor-market-ai-exposure-what-do-we-know). The synthetic differences-in-differences analysis of AI-exposed and unexposed workers is introduced in [Gimbel, Kendall, and Nunn (2026)](https://budgetlab.yale.edu/research/what-we-do-and-dont-know-about-how-ai-affecting-labor-market). 

### AI-Exposure Metrics and Crosswalks


The Budget Lab makes use of a collection of AI-exposure metrics which must be mapped to occupation codes. The crosswalked data are available in the data download linked in the sidebar. More detail about their construction can be found in [Gimbel, Kendall, and Kulsakdinun (2026)](https://budgetlab.yale.edu/research/labor-market-ai-exposure-what-do-we-know). Exposure metrics are made available by [Felten, Raj, and Seamans (2021)](https://github.com/AIOE-Data/AIOE), [Eloundou et al. (2023)](https://github.com/openai/GPTs-are-GPTs), [Eisfeldt et al. (2023)](https://artificialminushuman.com/), and [Tomlinson et al. (2025)](https://github.com/microsoft/working-with-ai). Usage data are made available by [Massenkoff et al. (2026)](https://www.anthropic.com/research/economic-index-march-2026-report). Occupation-level data are available at both the SOC and CPS code levels.


## Tab: Occupational Churn

Estimates of occupational "churn" in the form of a dissimilarity index. Interpreted as the percentage point shift in the occupational composition of the labor force. Updated monthly.

Toggle *Baseline*: Fixed, Rolling 12-month (default indexed); applies to total-labor-force-recent, selected-industries-recent, by-industry-recent, major-industries-historical.


### Figure 1: Total Labor Force, Recent (`total-labor-force-recent`)

The figure shows an occupational dissimilarity index for the entire labor force, calculated either on a rolling year-over-year basis or from a fixed base period. Index values can be interpreted as the percentage point change in the occupational composition of the labor force.

- Chart: **Changes in the Occupational Mix From Recent Baselines** (Dissimilarity index (percentage points). {variant} baseline.). Source: CPS, The Budget Lab analysis. Note: Dissimilarity index is calculated using a 12-month moving average of employment data

### Figure 2: Total Labor Force, Historical (`total-labor-force-historical`)

The figure shows an occupational dissimilarity index for the entire labor force, calculated from specific historical base periods. Index values can be interpreted as the percentage point change in the occupational composition of the labor force.

- Chart: **Changes in the Occupational Mix Over Different Periods of Technological Change** (Dissimilarity index (percentage points). {variant} baseline.). Source: CPS, The Budget Lab analysis. Note: Dissimilarity index is calculated using a 12-month moving average of employment data

### Figure 3: Selected Industries, Recent (`selected-industries-recent`)

The figure shows an occupational dissimilarity index for selected industries, calculated either on a rolling year-over-year basis or from a fixed base period. Index values can be interpreted as the percentage point change in the occupational composition of each industry.

- Chart: **Changes in the Occupational Mix in Selected Industries** (Dissimilarity index (percentage points). {variant} baseline.). Source: CPS, The Budget Lab analysis. Note: Dissimilarity index is calculated using a 12-month moving average of employment data

### Figure 4: By Industry, Recent (`by-industry-recent`)

The figure shows an occupational dissimilarity index for selected industries, calculated either on a rolling year-over-year basis or from a fixed base period. Index values can be interpreted as the percentage point change in the occupational composition of each industry.

- Chart: **Changes in the Occupational Mix Within the {industry} Industry** (Dissimilarity index (percentage points). {variant} baseline.). Source: CPS, The Budget Lab analysis. Note: Dissimilarity index is calculated using a 12-month moving average of employment data Selector: industry (Natural Resources and Mining, Construction, Manufacturing, Trade, Transportation, and Utilities, Information, Financial Activities, Professional and Business Services, Education and Health Services, Leisure and Hospitality, Other Services)

### Figure 5: Major Industries, Historical (`major-industries-historical`)

The figure shows an occupational dissimilarity index for major industries, calculated either on a rolling year-over-year basis or from 2004. Index values can be interpreted as the percentage point change in the occupational composition of each industry.

- Chart: **Changes in the Occupational Mix Since 2004 by Major Industry** (Dissimilarity index (percentage points). {variant} baseline.). Source: CPS, The Budget Lab analysis. Note: Dissimilarity index is calculated using a 12-month moving average of employment data

### Figure 6: New vs Older Grads, Recent (`new-vs-older-grads-recent`)

The figure shows an occupational dissimilarity index for recent college graduates and older college graduates. Index values can be interpreted as the percentage point difference between the occupational compositions of the two groups at a point in time.

- Chart: **Dissimilarity in the Occupational Mix Between Recent College Graduates (Ages 20-24) and Older College Graduates (Ages 25-34)** (Dissimilarity index (percentage points)). Source: CPS, The Budget Lab analysis. Note: Dissimilarity index is calculated using a 3-month moving average of employment data

### Figure 7: New vs Older Grads, Historical (`new-vs-older-grads-historical`)

The figure shows an occupational dissimilarity index for recent college graduates and older college graduates. Index values can be interpreted as the percentage point difference between the occupational compositions of the two groups at a point in time, starting alternatively in 2015 or 2022.

- Chart: **Dissimilarity in the Occupational Mix Between Recent College Graduates (Ages 20-24) and Older College Graduates (Ages 25-34)** (Dissimilarity index (percentage points)). Source: CPS, The Budget Lab analysis. Note: Dissimilarity index is calculated using a 3-month moving average of employment data

## Tab: AI Metrics (hidden in the app: not shown to readers)

Estimates of how AI exposure or usage in the labor market are changing over time. Updated monthly.

Toggle *Task coverage*: Observed tasks only, Missing tasks coded as zeros (default observed); applies to automation-vs-augmentation-usage, automated-vs-augmented-occupations, automated-tasks-by-unemployment-duration, automated-occupations-by-unemployment-duration, augmented-tasks-by-unemployment-duration, augmented-occupations-by-unemployment-duration.


### Figure 1: Workers by Exposure Level (`workers-by-exposure-level`)

Using the Eloundou et al. (2023) "GPT-Beta" exposure metric, the figure shows the shares of all workers who are in each of three groups: the lowest (bottom 40%), middle (next 40%), and top (top 20%) by AI-exposure rating. Shares do not sum to 100% because some workers are in occupations without exposure ratings.

- Chart: **Shares of Workers in AI Exposure Groups** (Percent. Three-month moving average.). Source: CPS, Eloundou et al. (2023), The Budget Lab analysis. Note: Lowest, middle, and highest exposure groups correspond to the first two quintiles, 3rd and 4th quintiles, and top quintile, respectively.

### Figure 2: Task Exposure Among Unemployed (`task-exposure-among-unemployed`)

Using the Eloundou et al. (2023) "GPT-Beta" exposure metric, the figure shows the share of AI-exposed tasks within each of several unemployed groups, distinguished by duration of their unemployment.

- Chart: **Proportion of Tasks Exposed to AI Amongst Unemployed Workers by Duration of Unemployment** (Percent. Three-month moving average.). Source: CPS, Eloundou et al. (2023), The Budget Lab analysis.

### Figure 3: Highest Exposure Share Among Unemployed (`highest-exposure-share-among-unemployed`)

Using the Eloundou et al. (2023) "GPT-Beta" exposure metric, the figure shows the share of unemployed workers in the highest 20% of AI-exposure, distinguished by duration of their unemployment.

- Chart: **Proportion of Workers With the Highest Exposure to AI by Duration of Unemployment** (Percent. Three-month moving average.). Source: CPS, Eloundou et al. (2023), The Budget Lab analysis. Note: Highest exposure corresponds to the top quintile.

### Figure 4: Automation vs Augmentation Usage (`automation-vs-augmentation-usage`)

Using aggregated Anthropic data on how AI is used by their customers across Claude and Claude API, the figure shows the shares of AI usage that are associated with augmentation or automation of work tasks. Results can be shown with observed tasks only or with missing tasks coded as zeroes.

- Chart: **Proportion of AI Usage Indicating Automation or Augmentation of Tasks Amongst Employed Workers** (Percent. Three-month moving average. {panel}.). Source: CPS, Anthropic, The Budget Lab analysis.

### Figure 5: Automated vs Augmented Occupations (`automated-vs-augmented-occupations`)

Using aggregated Anthropic data on how AI is used by their customers across Claude and Claude API, the figure shows the shares of workers in occupations where more than half of their tasks are either automated or augmented. Results can be shown with observed tasks only or with missing tasks coded as zeroes.

- Chart: **Proportion of Workers in Occupations Automated and Augmented by AI (As Defined by Usage)** (Percent. Three-month moving average. {panel}.). Source: CPS, Anthropic, The Budget Lab analysis. Note: Occupations are considered automated (augmented) if more than half of AI usage indicates task automation (augmentation).

### Figure 6: Automated Tasks by Unemployment Duration (`automated-tasks-by-unemployment-duration`)

Using aggregated Anthropic data on how AI is used by their customers across Claude and Claude API, the figure shows the shares of automated tasks for unemployed workers, distinguished by duration of their unemployment. Results can be shown with observed tasks only or with missing tasks coded as zeroes.

- Chart: **Proportion of Occupation-Level AI Usage Automating Tasks Amongst Unemployed Workers by Duration of Unemployment** (Percent. Three-month moving average. {panel}.). Source: CPS, Anthropic, The Budget Lab analysis.

### Figure 7: Automated Occupations by Unemployment Duration (`automated-occupations-by-unemployment-duration`)

Using aggregated Anthropic data on how AI is used by their customers across Claude and Claude API, the figure shows the shares of unemployed workers in occupations where more than half of their tasks are automated, distinguished by duration of their unemployment. Results can be shown with observed tasks only or with missing tasks coded as zeroes.

- Chart: **Proportion of Workers in Occupations Automated by AI by Duration of Unemployment** (Percent. Three-month moving average. {panel}.). Source: CPS, Anthropic, The Budget Lab analysis. Note: Occupations are considered automated if more than half of AI usage indicates task automation.

### Figure 8: Augmented Tasks by Unemployment Duration (`augmented-tasks-by-unemployment-duration`)

Using aggregated Anthropic data on how AI is used by their customers across Claude and Claude API, the figure shows the shares of augmented tasks for unemployed workers, distinguished by duration of their unemployment. Results can be shown with observed tasks only or with missing tasks coded as zeroes.

- Chart: **Proportion of Occupation-Level AI Usage Augmenting Tasks Amongst Unemployed Workers by Duration of Unemployment** (Percent. Three-month moving average. {panel}.). Source: CPS, Anthropic, The Budget Lab analysis.

### Figure 9: Augmented Occupations by Unemployment Duration (`augmented-occupations-by-unemployment-duration`)

Using aggregated Anthropic data on how AI is used by their customers across Claude and Claude API, the figure shows the shares of unemployed workers in occupations where more than half of their tasks are augmented, distinguished by duration of their unemployment. Results can be shown with observed tasks only or with missing tasks coded as zeroes.

- Chart: **Proportion of Workers in Occupations Augmented by AI by Duration of Unemployment** (Percent. Three-month moving average. {panel}.). Source: CPS, Anthropic, The Budget Lab analysis. Note: Occupations are considered augmented if more than half of AI usage indicates task augmentation.

## Tab: Comparisons of AI-Exposed and Unexposed Workers

Synthetic differences-in-differences estimates of how AI-exposed and AI-unexposed labor market outcomes have evolved since late 2022. Updated quarterly.


### Figure 1: Employment Shares (`employment-shares`)

The first panel shows the average employment share of AI-exposed and synthetic AI-unexposed occupations over time, with the vertical dashed line corresponding to the late 2022 introduction of modern large-language models. The second panel shows the difference in exposed and synthetic unexposed outcomes, along with confidence intervals for those point estimates. Estimates are generated using synthetic differences-in-differences.

- Chart a: **Employment Shares for AI-Exposed and Comparable Unexposed Occupations** (Employment share (percentage points)). Source: BLS via IPUMS-CPS and The Budget Lab analysis. Note: Employment share is employed workers in an occupation as a share of the population in percentage point form
- Chart b: **Event Study with SDID Point Estimates** (Percentage point difference). Source: BLS via IPUMS-CPS and The Budget Lab analysis. Note: 95% confidence intervals and estimated impacts are calculated according to the procedure outlined in Clarke et al. (2022).

### Figure 2: Real Hourly Wages (`real-hourly-wages`)

The first panel shows the average log real hourly wages of AI-exposed and synthetic AI-unexposed occupations over time, with the vertical dashed line corresponding to the late 2022 introduction of modern large-language models. The second panel shows the difference in exposed and synthetic unexposed outcomes, along with confidence intervals for those point estimates. Estimates are generated using synthetic differences-in-differences.

- Chart a: **Real Hourly Wages for AI-Exposed and Comparable Unexposed Occupations** (Log wages). Source: BLS via IPUMS-CPS and The Budget Lab analysis. Note: 2022 dollars
- Chart b: **Event Study with SDID Point Estimates** (Percent difference). Source: BLS via IPUMS-CPS and The Budget Lab analysis. Note: 95% confidence intervals and estimated impacts are calculated according to the procedure outlined in Clarke et al. (2022).

### Figure 3: Unemployment Rate (`unemployment-rate`)

The first panel shows the average log unemployment rate of AI-exposed and synthetic AI-unexposed occupations over time, with the vertical dashed line corresponding to the late 2022 introduction of modern large-language models. The second panel shows the difference in exposed and synthetic unexposed outcomes, along with confidence intervals for those point estimates. Estimates are generated using synthetic differences-in-differences.

- Chart a: **Unemployment Rates for AI-Exposed and Comparable Unexposed Occupations** (Log rate). Source: BLS via IPUMS-CPS and The Budget Lab analysis.
- Chart b: **Event Study with SDID Point Estimates** (Percentage point difference). Source: BLS via IPUMS-CPS and The Budget Lab analysis. Note: 95% confidence intervals and estimated impacts are calculated according to the procedure outlined in Clarke et al. (2022).

## Tab: Firm AI Adoption

Comparison of hiring and firing rates for businesses and their associated AI adoption. Updated quarterly.


### Figure 1: AI Adoption by Industry (`ai-adoption-by-industry`)

- Chart: **BTOS adoption rate overall and by industry — {sector}**. Source: U.S. Census Bureau, Business Trends and Outlook Survey (BTOS); Authors' calculations.. Note: Respondents indicating that they don’t know whether they have used AI are omitted from the calculation. The vertical dashed line denotes a change in questionnaire wording that increased measured adoption. Selector: sector (All sectors, Agriculture, forestry, fishing and hunting, Mining, quarrying, and oil and gas extraction, Utilities, Construction, Manufacturing (31–33), Wholesale trade, Retail trade (44–45), Transportation and warehousing (48–49), Information, Finance and insurance, Real estate and rental and leasing, Professional, scientific, and technical services, Management of companies and enterprises, Administrative and support and waste management and remediation services, Educational services, Health care and social assistance, Arts, entertainment, and recreation, Accommodation and food services, Other services (except public administration))

### Figure 2: AI Adoption by Firm Size (`ai-adoption-by-firm-size`)

- Chart: **AI adoption rate by firm size — {empsize}**. Source: U.S. Census Bureau, Business Trends and Outlook Survey (BTOS); U.S. Bureau of Labor Statistics, Quarterly Census of Employment and Wages (QCEW); Authors' calculations.. Note: Respondents indicating that they don’t know whether they have used AI are omitted from the calculation. The vertical dashed line denotes a change in questionnaire wording that increased measured adoption. Overall is an employment-weighted average of the size-class rates, weighted by QCEW first-quarter private employment by establishment size; size classes are by number of employees at the firm. Selector: empsize (All size classes, 1 to 4 employees, 5 to 9 employees, 10 to 19 employees, 20 to 49 employees, 50 to 99 employees, 100 to 249 employees, 250 or more employees)

### Figure 3: Hire Rate (`hire-rate-by-industry`)

- Chart: **JOLTS hire rate overall and by industry — {sector}**. Source: U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JOLTS).. Selector: sector (All sectors, Mining and logging, Construction, Manufacturing, Wholesale trade, Retail trade, Transportation, warehousing, and utilities, Information, Finance and insurance, Real estate and rental and leasing, Professional and business services, Private educational services, Health care and social assistance, Arts, entertainment, and recreation, Accommodation and food services, Other services)

### Figure 4: Layoff Rate (`layoff-rate-by-industry`)

- Chart: **JOLTS layoff rate overall and by industry — {sector}**. Source: U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JOLTS).. Selector: sector (All sectors, Mining and logging, Construction, Manufacturing, Wholesale trade, Retail trade, Transportation, warehousing, and utilities, Information, Finance and insurance, Real estate and rental and leasing, Professional and business services, Private educational services, Health care and social assistance, Arts, entertainment, and recreation, Accommodation and food services, Other services)

### Figure 5: Hires vs. AI Adoption (`hires-vs-ai-adoption`)

- Chart: **Hires rate vs. AI adoption — {sector}** (Vertical is hiring rate (level) and horizontal is AI adoption, each point is an industry-quarter). Source: U.S. Census Bureau, Business Trends and Outlook Survey (BTOS); U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JOLTS); Authors' calculations.. Selector: sector (Mining and logging, Construction, Manufacturing, Wholesale trade, Retail trade, Transportation, warehousing, and utilities, Information, Finance and insurance, Real estate and rental and leasing, Professional and business services, Private educational services, Health care and social assistance, Arts, entertainment, and recreation, Accommodation and food services, Other services)

### Figure 6: Layoffs vs. AI Adoption (`layoffs-vs-ai-adoption`)

- Chart: **Layoffs rate vs. AI adoption — {sector}** (Vertical is layoffs rate (level) and horizontal is AI adoption, each point is an industry-quarter). Source: U.S. Census Bureau, Business Trends and Outlook Survey (BTOS); U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JOLTS); Authors' calculations.. Selector: sector (Mining and logging, Construction, Manufacturing, Wholesale trade, Retail trade, Transportation, warehousing, and utilities, Information, Finance and insurance, Real estate and rental and leasing, Professional and business services, Private educational services, Health care and social assistance, Arts, entertainment, and recreation, Accommodation and food services, Other services)
