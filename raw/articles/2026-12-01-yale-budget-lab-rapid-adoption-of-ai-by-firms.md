---
title: "The Rapid Adoption of AI by Firms"
authors: ["Joshua Kendall", "Ryan Nunn"]
publisher: "The Budget Lab at Yale"
url: "https://budgetlab.yale.edu/research/rapid-adoption-ai-firms"
pdf: "https://budgetlab.yale.edu/sites/default/files/page_to_pdf/1663/publication_1663.pdf"
date_published: 2026-12-01
accessed: 2026-12-12
charts:
  - figure: 1
    title: "BTOS adoption rate overall and by industry"
    embed: "https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/btos-adoption-by-industry/"
    data: "2026-12-01-yale-budget-lab-rapid-adoption-of-ai-by-firms/btos-adoption-by-industry.csv"
  - figure: 2
    title: "JOLTS hire rate overall and by industry"
    embed: "https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/jolts-hire-rate/"
    data: "2026-12-01-yale-budget-lab-rapid-adoption-of-ai-by-firms/jolts-hire-rate.csv"
  - figure: 3
    title: "JOLTS layoff rate overall and by industry"
    embed: "https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/jolts-layoff-rate/"
    data: "2026-12-01-yale-budget-lab-rapid-adoption-of-ai-by-firms/jolts-layoff-rate.csv"
  - figure: 4
    title: "Hires rate vs. AI adoption: {industry}"
    embed: "https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/hires-vs-ai-adoption/"
    data: "2026-12-01-yale-budget-lab-rapid-adoption-of-ai-by-firms/hires-vs-ai-adoption.csv"
  - figure: 5
    title: "Layoffs rate vs. AI adoption: {industry}"
    embed: "https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/layoffs-vs-ai-adoption/"
    data: "2026-12-01-yale-budget-lab-rapid-adoption-of-ai-by-firms/layoffs-vs-ai-adoption.csv"
rendered_images: "raw/images/2026-12-01-yale-budget-lab-rapid-adoption-of-ai-by-firms/ (gitignored)"
notes: |
  Article text extracted from the page HTML (<main>), links made absolute, footnotes as markdown footnotes.
  The five charts are JavaScript embeds (BudgetLabChart engine 1.22.0). Each embed page carries the full
  data inline and at data.csv; the CSVs here are those files, unmodified. Figure 1-3 sector codes
  (NAICS-like) map to labels in the embed spec: BTOS 10=Overall, 11=Agriculture, 21=Mining, 22=Utilities,
  23=Construction, 31=Manufacturing, 42=Wholesale, 44=Retail, 48=Transportation and warehousing,
  51=Information, 52=Finance and insurance, 53=Real estate, 54=Professional, scientific and technical,
  55=Management of companies, 56=Administrative and support, 61=Educational services, 62=Health care,
  71=Arts, 72=Accommodation and food, 81=Other services. JOLTS 10=Total private, 11=Mining and logging,
  23=Construction, 30=Manufacturing, 42=Wholesale, 44=Retail, 48=Transportation, warehousing and utilities,
  51=Information, 52=Finance and insurance, 53=Real estate, 54=Professional and business services,
  61=Private educational services, 62=Health care, 71=Arts, 72=Accommodation and food, 81=Other services.
  Figure 1 marks 2025Q4 "Question change" (dashed line).
  Navigating the data (the article's instruction): Figures 4 and 5 have a drop-down in the chart title that
  switches the highlighted industry; the "Total private" (all industries) series stays on the chart for
  comparison. The default is "Mining and logging". Every chart has Data and Image download buttons.
  Rendered at 2x with Playwright (headless Chromium), 2026-12-12: Figures 1-3 as published; Figure 4 with
  Information and with Health care and social assistance; Figure 5 with Information and with Manufacturing.
---

# The Rapid Adoption of AI by Firms

[Joshua Kendall](https://budgetlab.yale.edu/person/joshua-kendall)
and [Ryan Nunn](https://budgetlab.yale.edu/person/ryan-nunn)

December 1, 2026 

[Printable PDF](https://budgetlab.yale.edu/sites/default/files/page_to_pdf/1663/publication_1663.pdf)

## Key Takeaways 
- AI has been adopted by about one quarter of businesses as of late September 2026.
- Adoption is highest for Information (52.5%) and lowest for Agriculture (9.5%).
- Larger firms with 250 or more employees are more likely (51.9%) to report using AI than smaller firms with 5-9 employees (23.3%).
- While adoption has risen over time, hiring has weakened in some industries—but the timing is likely coincidental.

Artificial intelligence (AI) has been embedded in a growing array of new tools that businesses are increasingly adopting. The extent to which this is occurring is difficult to discern from anecdotes alone, but comprehensive data from the U.S. Census Bureau allow for a clearer assessment. Data on adoption also provide important context for evaluating [labor market effects](https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market) of AI. If adoption is very limited, significant effects would seem less plausible, and vice versa.[^1]
We find that adoption has risen substantially across many different industries, reaching 25.5% across all employers, and as high as 52.5% in the Information industry.[^2] (These are shares of firms, not workers.) On an employment-weighted basis—giving more weight to larger firms than smaller ones—national adoption is now 36.0%.[^3] This estimate does not necessarily correspond to the share of workers who are using AI, which is something discernible from worker-level data. Business adoption statistics provide different and complementary information that is sometimes overlooked in AI discussions. 
Because employers make hiring and firing decisions, one useful application is to compare AI adoption with those labor market outcomes. We find that rising business adoption coincided with a moderate reduction in average hiring rates, but many other non-AI factors—like monetary policy tightening—are likely responsible for the shift into a low-hire, low-fire labor market. Going forward, the Budget Lab will update its AI and the labor market tracking tool with business adoption estimates, which we believe are helpful for understanding the contemporary labor market and how AI is being used.  

## Why Focus on Industries

Budget Lab research on the labor market effects of AI has focused on occupations. Either by tracking changes in their employment mix or by comparing AI-exposed to unexposed occupations, the goal has been to look for an AI footprint in occupation-level data. There are good reasons for this, starting with the fact that AI is useful for some tasks but not others—and occupations are (according to one view) simply bundles of tasks.[^4] The activities that miners do are mostly unaffected by large language models, for example, but those same models are changing the way many computer programmers do their jobs. 
This focus has a downside: much of our labor market data is defined at the firm and industry level, rather than occupation. For example, the Job Openings and Labor Turnover Survey (JOLTS) delivers timely readings of hires, fires, and job vacancies every month—just the kinds of outcomes that are useful for understanding AI effects—but only at the industry level. When the Census Bureau asks firms about their use of AI, as it does in the Business Trends and Outlook Survey (BTOS), the results are also reported at the industry level.
Firm- and industry-level data also have the desirable feature that they align with how corporate decisions are made. That is, one CEO might decide to aggressively adopt AI tools, while their counterpart at another firm decides against it. Employees of the two firms, even in the same occupation, will be impacted differently by AI adoption. 
All of this means that it is reasonable to explore firm- and industry-level data, even if a given industry contains many different kinds of work. In this article we do that with AI adoption data from the Census Bureau’s BTOS and labor market outcomes from the Bureau of Labor Statistics’ JOLTS. 

## AI Adoption by Businesses Has Risen

Statisticians have scrambled to assemble new data sources with which to track the usage and impacts of AI. Statistical agencies have recent experience doing so during the pandemic; a pandemic-era creation (the U.S. Census Small Business Pulse Survey) led to the BTOS, which has now been extended to better understand AI. Figure 1 shows the share of businesses (unweighted by number of employees) who answered “yes” to a question about whether they have used AI in the last two weeks. It also shows (in the lighter lines) industry-level adoption shares. 
Firm-level AI usage has increased steadily over the last three years. Interestingly, adoption remained relatively low (at or below 6%) through the summer of 2024—long after the introduction of ChatGPT in November 2022. It then rose quickly and stands at 25.5% of businesses in late September 2026. However, some or all of the increase from the third to fourth quarters of 2025 was due to a November 2025 change in the wording of the relevant survey question.[^5] 
This increase actually understates how many workers are affected by business adoption of AI, because larger businesses are more likely to report using it. When we calculate an employment-weighted adoption share (not shown in Figure 1), late September 2026 adoption is 36.0%. 

[Figure 1 — BTOS adoption rate overall and by industry](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/btos-adoption-by-industry/) ([data](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/btos-adoption-by-industry/data.csv))

The spread of industry adoption shares in Figure 1 is wide, ranging from 9.5% (Agriculture, forestry, fishing and hunting) to 52.5% (Information) as of late September 2026, measured as a share of businesses. Among other factors, this dispersion reflects the widely varying usefulness of AI tools to businesses in different industries. The technical capabilities of large-language models lend themselves more to certain activities than others, but there are other barriers to adoption: liability and insurance concerns, consumer reaction, the difficulty of change management, and cost have all been discussed as impediments. 
Larger firms indicate higher adoption than smaller firms. 51.9% of businesses with at least 250 employees report using AI in the last two weeks, by contrast to 25.2% of businesses with 1-4 employees and 23.3% of those with 5-9 employees. 
Still, AI adoption is rising quickly across a broad range of sectors and firm size classes. When asked about their projected usage over the next six months, businesses tend to believe that their adoption will rise.[^6] However, this belies a wide variety of different expectations: Bonney et al. ([2026](https://www.nber.org/papers/w35141)) find that 10.2% of businesses who have already adopted AI expect that they will no longer use AI in six months. Many firms are experimenting with AI, learning as they do so about how useful (or not) it is for their business. 
This experimentation pertains not just to whether or not the firm makes use of AI, but also to the activities for which it is used. Bonney et al. ([2026](https://www.nber.org/papers/w35141)) also find that (as of late 2025 and early 2026) most firms report using AI for only a relatively small number of activities. Future changes in the breadth of AI use within a firm are likely as economically important as changes in the share of firms that use AI for at least one activity.    

## Industry Hiring and Firing

At the same time that AI adoption has risen, hiring has tended to slow modestly over the last three years. While it is possible that AI could be playing a role in this trend—more on this below—we begin by exploring the industry-level labor market patterns. Figure 2 shows hiring rates, both overall (dark line) and for each major industry (light lines). One immediate takeaway from the graph is that persistent differences across industries in their hiring rates are much larger than the change over time for a given industry. For example, Arts and Entertainment features the highest hiring rate (5.83%) in 2026 Q3, by contrast to the lowest rate of 1.63% in Finance and Insurance.

[Figure 2 — JOLTS hire rate overall and by industry](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/jolts-hire-rate/) ([data](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/jolts-hire-rate/data.csv))

Layoff and discharge rates, shown in Figure 3, have remained roughly stable. Like hiring rates, there is clear variation across industries. Most recently, layoffs were highest in Arts and Entertainment (3.2%) and lowest in Finance and Insurance (0.6%).
After a slight increase from the unusually low layoff rates of 2021 and 2022, layoffs have remained somewhat below their pre-pandemic rate. The stability of today’s “low-hire, low-fire” economy is evident in Figures 2 and 3.

[Figure 3 — JOLTS layoff rate overall and by industry](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/jolts-layoff-rate/) ([data](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/jolts-layoff-rate/data.csv))

## How Hiring and Firing Are Related to AI Adoption

From the figures above, it is difficult to connect the dots between adoption rates and labor market outcomes at the industry level. We do so in Figure 4, which shows the hiring rate on the vertical axis and the AI adoption rate on the horizontal axis. Each observation shows the hiring and adoption rates for a given quarter. A drop-down menu allows one to switch between different industries, always retaining a comparison with the “all industries” view of the labor market. In Figure 5, we do the same for layoff rates. 

[Figure 4 — Hires rate vs. AI adoption](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/hires-vs-ai-adoption/) ([data](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/hires-vs-ai-adoption/data.csv))

[Figure 5 — Layoffs rate vs. AI adoption](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/layoffs-vs-ai-adoption/) ([data](https://charts.budgetlab.yale.edu/rapid-adoption-ai-firms/layoffs-vs-ai-adoption/data.csv))

For several industries, the quarters with higher adoption rates tend to be those with lower hiring rates. This is not surprising, given that the labor market was tighter in late 2023 and early 2024, when AI adoption was lowest. Among other factors, the sequence of rate increases by the Federal Reserve led to a cooler labor market after 2023. Any impact of AI is difficult to distinguish from macroeconomic factors like these.[^7] Moreover, it is notable that overall hiring in the JOLTS data has not weakened since late 2024 even as AI adoption has continued to rise. 
Because layoff rates have stayed relatively stable in most industries, there is less consistency in the relationship with AI adoption share. But the same difficulty exists for identifying any impact of AI adoption.

## Tracking the Rise in AI Adoption

Because firm-level adoption data are useful for understanding context for assessing labor market effects of AI, The Budget Lab’s [tracking tool](https://budgetlab.yale.edu/research/tracking-impact-ai-labor-market) for AI and the labor market now includes selected estimates from AI-related questions in the BTOS. These estimates replace AI lab-sourced data on usage that were previously available on the tracker, but which can now be found in accessible, comprehensive forms [elsewhere](https://www.anthropic.com/economic-index). A key advantage of BTOS estimates is that they are representative of U.S. employers, just as The Budget Lab’s occupation-level data are representative of U.S. workers. 
The national discussion of AI often focuses on capabilities of frontier models: the intractable mathematical problems that models can now help solve and the consumer and business applications they now provide. What this misses is the (often slower) pace at which businesses are actually deploying AI tools. Having representative, high-frequency estimates of that adoption will be especially important as AI sophistication races ahead. 
The authors are grateful to Emin Dinlersoz for insightful feedback on an earlier draft. 

### Footnotes

[^1]: See Dey et al. ([2026](https://ideas.repec.org/p/cen/wpaper/26-61.html)) for elaboration on this point.
[^2]: Where “don’t know” is an available response for a business, we drop these responses and calculate the adoption share from the remaining responses. This causes our estimates to be slightly different than published BTOS statistics, which generally calculate adoption shares with “don’t know” responses in the denominator. 
[^3]: We calculate employment-weighted adoption by mapping Quarterly Census of Employment and Wages measured employment by firm-size class to the BTOS AI adoption data by firm size and aggregating to the national level.
[^4]: Moreover, labor markets are typically defined in terms of occupations because a worker skilled at a particular set of tasks can usually move more fluidly across industries (and within occupations) than across occupations, which would often require substantial retraining.
[^5]: The new question refers to AI use by a business in “any of its business functions,” rather than in “producing goods or services” (the original wording).  
[^6]: However, some of the difference in current and anticipated adoption could be a matter of the reference period. That is, “current use” pertains only to the last two weeks, whereas “anticipated use” refers to a six-month period, during which intermittent AI adoption could be more likely to appear. 
[^7]: In unreported analysis, we adjust for industry-specific trends in hiring rate and its sensitivity to the business cycle, but the recency of the BTOS adoption data limits our ability to draw firm conclusions.
