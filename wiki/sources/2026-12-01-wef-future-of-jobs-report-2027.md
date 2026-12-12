---
type: source
kind: report
title: "Future of Jobs Report 2027"
author: ["World Economic Forum"]
publisher: "World Economic Forum, Centre for the New Economy and Society (Insight Report, December 2026). Preface signed by Sriram Gutta (Head, Centre for the New Economy and Society) and Till Leopold (Director, Work, Wages and Job Creation); core project team Marta Golin, Ximena Játiva and Ricky Li"
url: "https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2027.pdf"
landing_page: "https://www.weforum.org/reports/the-future-of-jobs-report-2027/"
isbn: "978-2-940631-52-0"
date_published: 2026-12-01
date_ingested: 2026-12-12
length: "~345 pages (read pp. 1-113 in full: front matter, key findings, introduction, chapters 1-5, conclusion, endnotes and methodology annex. Part II: only the user guide, pp. 115-117, the Netherlands economy profile, pp. 179-180, and the acknowledgements, p. 340. Text from pdftotext; chart values checked against six page renders: pp. 6, 29, 96, 99, 179, 180)"
raw: "../../raw/reports/2026-12-01-wef-future-of-jobs-report-2027.md"
license: "© 2027 World Economic Forum, all rights reserved. No figures reproduced on this page; quotations kept short"
tags: [world-economic-forum, future-of-jobs, future-of-jobs-survey, employer-survey, labour-market-churn, net-job-creation, job-displacement, macrotrends, trend-combinations, generative-ai, agentic-ai, demographics, ageing, geoeconomics, climate-and-energy, fastest-growing-jobs, fastest-declining-jobs, clerical-work, frontline-roles, skill-disruption, core-skills, ai-literacy, human-centric-skills, hard-to-hire-skills, new-economy-skills, reskilling, upskilling, training-roi, job-transitions, o-net, transition-pathways, bridging-skills, job-redesign, redeployment, talent-pools, early-career-talent, skills-based-hiring, university-degrees, apprenticeships, ai-productivity, emerging-tasks, ai-deployment-models, augmentation, automation, human-oversight, skill-erosion, ai-risks, netherlands, coursera, linkedin, indeed, adp, handshake, betterup, workhuman, nvidia-inception]
dynamic_capabilities:
  - digital-sensing/digital-scouting
  - digital-transforming/improving-digital-maturity
  - digital-transforming/redesigning-internal-structures
  - contextual/external-triggers
relationships:
  - type: supports
    target: 2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai
    via: "small net employment effect of AI with large gross movement underneath. Yotzov et al.: executives in seven countries report about zero employment effect so far and expect -0.4% over three years, with over 40% expecting change either way. FoJ: employers attribute 19M created and 18M displaced jobs to generative and agentic AI by 2032, net +0.4M. The report itself says the pattern 'matches' that firm-level evidence (p. 30)"
    confidence: 0.7
  - type: supports
    target: 2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai
    via: "small aggregate employment effect of AI so far. Massenkoff and McCrory: no systematic rise in US unemployment in the most AI-exposed occupations since ChatGPT (CPS). FoJ: employer expectations of AI's net job effect close to zero; the report cites the CPS analysis and says its own survey points 'in the same direction' (p. 30). Different measures: realised unemployment against employer expectations to 2032"
    confidence: 0.6
  - type: supports
    target: 2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777
    via: "small aggregate employment effect of AI so far. Humlum and Vestergaard: no measurable effect on earnings or hours in Danish administrative data. FoJ cites the study alongside the CPS analysis and says its own employer survey points 'in the same direction of small aggregate employment effects' (p. 30). Realised outcomes against expectations"
    confidence: 0.6
  - type: supports
    target: 2026-12-09-uwv-impact-van-ai-op-beroepen
    via: "which occupations AI is expected to shrink or already shows up in: FoJ employers name customer service workers, accountants and auditors, and graphic designers among the 15 largest-declining roles (global, to 2032), and Dutch employers expect financial analysts to shrink 15%; UWV finds customer-contact staff, financial analysts and creative occupations including graphic designers clearly affected in Dutch WW claims since 2024. They part on data entry and administrative work: FoJ expects steep decline, UWV sees no visible effect"
    confidence: 0.6
  - type: supports
    target: 2026-05-01-lf-state-of-tech-talent-global-2026
    via: "employer surveys on closing AI-era skill gaps: upskilling existing staff preferred over external hiring, and formal credentials losing weight as a hiring signal. LF: 57% upskill vs 49% hire; degrees 'proving insufficient'. FoJ: reskilling and career progression the top talent practices (46-47%), university degrees as a skills-assessment approach down from 45% (2023) to 23%"
    confidence: 0.65
  - type: supports
    target: 2026-04-28-ftsg-convergence-outlook-2026
    via: "combinations of trends as the unit of analysis: FTSG argues that technology, economics, geopolitics, demographics and climate now interact and should be read as convergences; FoJ groups the same five forces as macrotrend families and measures how employers co-select them (63% name trends from at least three families, 90% from at least two)"
    confidence: 0.65
---

# Future of Jobs Report 2027 (World Economic Forum, December 2026)

> **The report's own framing (Key findings, p. 6):** five macrotrends, *"technological transformation, geopolitics and geoeconomics, macroeconomic environment, demographic change, and climate and energy"*, are expected to reshape labour markets over the next five years. The edition brings together *"more than 1,500 major global employers spanning 28 industries and 55 economies"* to examine their effect on jobs, skills, productivity, employment pathways and workforce strategies over 2027-2032.

## TL;DR

The sixth edition of the [[World Economic Forum]]'s biennial employer survey, and the first WEF report the wiki has read directly. 1,568 large employers (500+ staff), with over 24 million workers between them, answered 36 questions between May and September 2026 about the period 2027-2032. All figures are **employer expectations**, scaled to global employment with ILO data; the report says they are *"not into predicting what will happen"*. A [[2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027|Road to Davos podcast episode]] published on 9 December discusses the findings with Till Leopold, who co-signed the report's preface.

1. **Jobs: 217 million created, 128 million displaced, net +89 million by 2032** (6% of the 1.48 billion jobs the dataset covers). Churn is 23%.
2. **AI is the largest gross mover and nearly net zero.** Employers attribute 19 million created and 18 million displaced jobs to generative and agentic AI, net **+0.4 million** (Figure 2.6, verified on the page render). The gross footprint they attribute to AI has *"nearly doubled"* since the 2025 edition. Growing working-age populations carry the largest net effect of any trend (+11.2 million).
3. **AI leads business transformation.** 60% of employers name generative and agentic AI as a trend that will shape their organisation by 2032 (78% in North America), and 93% of them expect a net positive effect.
4. **Skills: 40% of core skills change within five years**, level with 2025 (39%). AI literacy (53%) and *AI, automation and data application* (52%) now top the core-skill list, but seven of the top ten are non-technical. Both AI skills are also the hardest to hire (33% each).
5. **Training gap widening.** Of 100 workers, 64 need training by 2032 (59 in 2025), and 14 are unlikely to get it (11 in 2025).
6. **Few good exits from declining jobs.** 44% of the roles most similar to a declining role are themselves declining. About six in ten routes into a growing role cross job families. Analytical thinking, curiosity and creative thinking do most to close the gap.
7. **Redesign rather than cut.** 59% plan to restructure jobs and 50% to move staff from declining to growing roles; about one in five plans contraction. University degrees as a skills signal fell to 23% of employers, about half the 2023 level.
8. **AI deployment and risk.** Employers expect some mature AI deployment in 79% of roles by 2032: 40% as augmentation under human oversight, 38% as more autonomous automation. 53% observe the risk of workforce skill erosion, but only 29% plan to mitigate it.

## What was actually ingested

- **Part I in full** (pp. 1-113): contents, preface, key findings, introduction, chapters 1-5 (trends, jobs, skills, job transitions, workforce strategies), conclusion, endnotes and the methodology annex. The text is a pdftotext conversion in reading order.
- **Part II, two parts only:** the user guide to the profiles (pp. 115-117) and the **Netherlands economy profile** (pp. 179-180). The other 54 economy profiles, the region, industry and industry-cluster profiles (pp. 118-339) and the contributor lists were not read. The acknowledgements (p. 340) were read for the expert advisers named under Method.
- **Charts.** The extracted text carries the narrative numbers but not the chart values. The figures this page leans on were checked against page renders: the key findings (p. 6), Figure 2.6 on technology trends (p. 29), Figure 5.11 on AI deployment (p. 96), Figure 5.14 on AI risks (p. 99), and the Netherlands profile (pp. 179-180). Other numbers come from the report's prose.
- **Not read:** the works the report cites, and the partner analyses behind the boxes beyond what the boxes say.
- **Date.** The PDF was created on 1 December 2026 and the cover says *December 2026*; the copyright line reads 2027. In the companion podcast (published 9 December), the hosts speak of the report as launched on the day of recording, which the episode does not date; this page keeps the PDF date.

## Method

- **Survey.** The sixth Future of Jobs Survey, fielded via Qualtrics from May to September 2026 in 15 languages: 36 questions in five parts (business trends, occupation trends, skill trends, workforce practices, people and technology). Respondents are CEOs, chief strategy, people and learning officers and other senior executives of firms with **500 or more employees**. The dataset has **1,568 responses** from **28 industries** and **55 economies** (90% of global GDP and 70% of population), and about 20% of global stock-market capitalisation. Economy and industry results need at least 20 responses.
- **Scope limits stated by the report.** Large formal employers only: small firms and the informal economy are out of scope. It frames the results as *"the expectations of large employers"*.
- **From expectations to job counts.** For each role, respondents give expected growth or decline in percent. These are multiplied by ILO employee counts by occupation (ISCO-08, mapped to the report's O*NET-based taxonomy), with a China multiplier because the ILO table lacks China. The covered roles add up to **1.48 billion** jobs, about 48% of global employment, and the report warns against extrapolating to all employment.
- **Attribution to trends.** Respondents attribute each role's growth or decline to trends. Single trend-job effects are capped at the 99th (creation) and 1st (displacement) percentile, and pairs chosen by fewer than three respondents are dropped. The dropped share appears as *"not attributed to a trend"*: 19 million net and 116 million gross.
- **New this edition.** A job-transition chapter combining survey expectations with O*NET related-occupation rankings. A free-text question on entirely new AI tasks, translated and coded by a large language model in three passes and checked against a blind recode of 300 statements (92% agreement on 14 categories). Data boxes from partners: NVIDIA, Coursera, Workhuman, Indeed, BetterUp, LinkedIn, ADP and Handshake.
- **Expert advisers.** The acknowledgements (p. 340) thank twelve outside experts. Among them are David Autor (MIT), [[Erik Brynjolfsson]] (Stanford Digital Economy Lab), Carl Benedikt Frey (Oxford), [[Martha Gimbel]] and Ryan Nunn ([[The Budget Lab at Yale]]), Christopher Pissarides (LSE), and [[Neil Thompson]] and Matthias Mertens (MIT FutureTech). Gimbel is also a guest on the companion podcast.

## Findings

### 1. Trends: AI first, and trends in combination

- **Technology is the most-cited family** (89% name at least one technology trend). Generative and agentic AI is the most-cited single trend at **60%**, ahead of digital infrastructure (39%), cybersecurity (37%), geopolitical tensions (34%), physical automation and robotics (32%) and ageing populations (32%).
- **AI varies by region and industry.** More than 70% in telecommunications, insurance and IT services name it, against under 40% in care services. By region, 78% in North America against 45% in the Middle East and North Africa.
- **Complements.** 47% of the employers who name AI also name digital infrastructure, and 46% name cybersecurity.
- **Combinations.** 63% of employers name trends from at least three of the five families; the most common single combination is all five (11%). Employers who name ageing populations are more likely to also name AI, in line with research that labour scarcity speeds up automation.
- **Headwinds.** Geopolitical tensions, tariffs, high interest rates and low growth: more than three-quarters of the employers who name them expect a net negative effect on growth, but these trends move few jobs.
- **Evidence context.** The introduction says that, as of mid-2026, the literature finds *"only limited evidence of economywide displacement effects of AI"*. It also says task-level productivity gains have not yet shown up in aggregate statistics. Its sources include [[2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777|Humlum and Vestergaard]] and the [[2026-04-28-brynjolfsson-canaries-coal-mine|Canaries paper]] on entry-level declines. It then presents employer expectations as a *"complementary signal"* to official statistics.

### 2. Jobs: large churn, small AI net

- **Fastest-growing** in percentage terms are technology and data roles: security management specialists, process automation specialists, AI and machine learning specialists (+38%), Internet of Things specialists and a cluster of data roles. Environmental and solar-energy engineers and nurses are also in the top 15. AI is expected to supply 20-30% of the growth of the top four.
- **Fastest-declining** are clerical roles: postal workers (-30%), data entry clerks (-26%) and material-recording and stock clerks (-25%). They also include **web developers (-22%) and software testers (-16%)**, a pattern the report says extends to *"some forms of digital and creative work"*.
- **Largest in absolute numbers** are frontline and care roles. The top 15 add 81 million jobs: agricultural workers (+12 million), construction trades (+10 million), nurses (+8 million). The top 15 losers shed 31 million: cashiers (11 million), stock clerks and administrative assistants (5 million each). The list continues with customer service workers, accountants and auditors, recruiters and graphic designers.
- **Who drives displacement.** In 10 of the 15 largest-declining roles, generative AI accounts for about one-third of the expected losses. The report links this to the ILO finding that clerical work is the most exposed to generative AI. It also links it to US payroll evidence of falling entry-level employment where AI automates rather than augments.

**By macrotrend family** (Figure 2.5, report prose):

| Family | Created | Displaced | Net |
| --- | ---: | ---: | ---: |
| Technological transformation | 75M | 52M | +23M |
| Demographic change and labour supply | 33M | 11M | +22M |
| Geopolitics and geoeconomics | 21M | 5M | +16M |
| Climate and energy | 11M | 1M | +10M |
| Macroeconomic and market context | 10M | 11M | -1M |

Within technology, **generative and agentic AI** creates 19 million and displaces 18 million jobs, net +0.4 million. Digital infrastructure creates 13 million and displaces 8 million, physical automation 10 million and 9 million. Cybersecurity has the largest technology net gain (+6 million).

Three readings the report gives of its own AI figure:
- **Gross over net.** A worker's exposure depends on whether their own role is created or displaced, not on the net. The report therefore says technology *"may demand more employer and public policy attention than their net job impact figure suggests"*.
- **Change since 2025.** The gross footprint employers attribute to AI has nearly doubled. Robotics moved from the largest net displacer in 2025 to a small net creator (about +2 million). Its displacement remains concentrated in assembly and factory work.
- **Consistency with realised data.** It says the small-net, large-gross pattern *"matches"* [[2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai|firm-level evidence from seven economies]]. It also says its survey points the same way as [[2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai|Massenkoff and McCrory]] and Humlum and Vestergaard. Whether the expected churn materialises depends on *"the actual outcomes of the business practices and investment and policy decisions"* employers make.

### 3. Skills: AI on top, human skills alongside

- **Skill disruption at 40%.** The series ran 35% (2016), 42% (2018), 57% (2020, COVID), 44% (2023) and 39% (2025). The report credits part of the stability to training: workforce training completion rose to 59%, from 50% in 2025 and 41% in 2023. Employers who expect to adapt more of their workforce through training report lower expected disruption, after controls. The annex calls this an association between self-reports, and the model explains little of the variation (3.5%, or 13% with industry and economy controls).
- **Core skills in 2027.** AI literacy (53%) and AI, automation and data application (52%) lead, followed by agility, flexibility and resilience (46%), analytical and systems thinking (45%) and creative thinking (42%). Leadership, curiosity and lifelong learning, and collaboration follow at 39% each. Programming fell from 17% to 13% of employers naming it as core. 94% of employers combine skills from at least two groups; technology and human-centric skills appear together in all three leading combinations.
- **Skills on the rise to 2032.** AI literacy (82% expect more use) and AI, automation and data application (80%) lead, with 5% expecting a decline. The four fastest-growing skills are technological, and agility, creative thinking and analytical thinking follow closely. **24% of employers expect programming use to fall.**
- **Hard to hire.** Both AI skills are cited by 33%, about 10 points ahead of creative thinking, cybersecurity, leadership and analytical thinking. The report concludes that the skills employers rely on most are among the hardest to hire.
- **Partner data.** On Coursera, AI literacy rose from under 0.3% of learning hours before 2023 to 2.6% (consumer) and 5.0% (enterprise) by late 2025. Programming's enterprise share fell from about 25% (2020) to about 12%. Coursera estimates 7 hours to reach beginner AI literacy and 20 to advanced, against 136 hours to beginner level in *AI, automation and data application*. Learners pair skills across categories more than courses do: technology with human-centric skills is the most common pair among learners (22.8% of skill pairs, July 2023 to June 2026), against 14.9% of the pairs tagged together in courses (Box 3.3). On Workhuman's recognition platform, leadership pairs earn the highest awards (median $66).
- **Training needs.** Per 100 workers: 36 need no training, 31 will be upskilled in their role, 19 reskilled and redeployed, and **14 are unlikely to be trained** (41 and 11 in 2025). Only 14% of employers expect returns on training within three months, and 54% expect at least six months.
- **Training offers.** In Indeed's US data, postings that mention training rose from about 3.2% (2018) to about 8.0% (mid-2026). The most AI-exposed occupations mention it in about 4% of postings, against about 10% for low-exposure ones. In BetterUp's coaching data, burnout is the clearest negative predictor of skill development, and belonging, time for learning and peer support predict progress.

### 4. Job transitions: few close exits from declining roles

This chapter is new to the series. It combines O*NET related-occupation rankings with the survey's growth expectations.

- **Growing and declining jobs differ in breadth.** More than half of growing roles combine three or more skill groups, against 14% of declining roles. The median growing role has 13 important skills, against 8. Analytical and systems thinking shows the widest gap: important in 76% of growing and 25% of declining roles.
- **Nearby roles are often declining too.** 44% of the roles most similar to a declining role are themselves expected to decline, against 11% for growing roles. Cashiers have no growing related role in the dataset. Postal workers' only growing option, delivery driving, is distant. Six declining roles have *limited pathways*; their roles shrink 18% on average, against 11% for the rest.
- **Some declining roles sit close to growth.** Web developers and software testers sit close to full-stack and fintech engineers, and their related roles grow 18% on average.
- **About six in ten** declining-to-growing pathways cross job families. LinkedIn data shows the share of hires from another industry falling from 30.4% (2022) to 26.0% (2025) across seven economies including the Netherlands, while 74% of applications go to another industry.
- **Skill change by 2032 opens slightly more routes than it closes.** Of 164 declining-to-growing pathways, 38% converge and 30% diverge; executive assistants go from no close pathway to six. The *bridging* skills are analytical and systems thinking, curiosity and lifelong learning, and creative thinking, each narrowing the gap on about 30 of 138 pathways with data. 96% of these pathways still need upskilling in at least one skill. The annex calls these *"directional signals"*, not transition probabilities.

### 5. Workforce strategies and AI

- **Deployment strategies.** 59% restructure jobs so workers do different tasks, the leading strategy in 25 of 28 industries. 50% transition staff from declining to growing roles and 30% shift roles across locations. Contraction is smaller: slower hiring 22%, attrition 18%, downsizing 17%. Only 28% choose redeployment alone; 54% combine it with other strategies.
- **Constraints.** More than 95% of employers in every industry name human-capital constraints as a barrier to adapting, and 72% rate them high or very high.
- **Talent practices and pools.** Improving progression and promotion (47%) and reskilling (46%) lead the talent practices; higher wages come in at 38%. ADP's survey of 39,049 workers in 37 countries ranks wages first and reskilling fourth. Only 12% of employers think traditional pipelines will suffice. Early-career talent is the pool most often rated increasingly important (49%), then non-traditional education pathways (35%).
- **Skills assessment.** University degrees as a top-three assessment approach fell from 45% (2023) and 43% (2025) to **23%**. Apprenticeships are back at 20%. Work experience (64%) and in-house assessments (52%) lead.
- **Public policy.** Government provision of reskilling (41%) and government funding for it (37%) rank first, then flexibility on hiring and firing (36%).
- **Productivity from AI.** 53% of roles are expected to gain at least 5% productivity by 2032 and 7% to lose. Gains are expected in 81% of growing roles and 60% of declining ones. In ADP's employee data, 51% of employees expect gains for their own role, against 71% of employer-reported roles.
- **New tasks.** In free-text answers about entirely new AI tasks, employers describe four groups:

  | Group | Share | Examples |
  | --- | ---: | --- |
  | **Exploit** | 44% | interpret AI analysis and decide; create new offerings; forecast and monitor |
  | **Run** | 30% | orchestrate agents and human-AI teams; operate robots and autonomous equipment |
  | **Shape** | 28% | build, train and feed AI tools; redesign work and operating models |
  | **Assure** | 28% | verify and correct outputs; audit and govern AI use |

  Handshake finds AI capabilities on 14% of US graduating seniors' résumés in the class of 2026, up from 5% in 2022.
- **Deployment depth by 2032** (Figure 5.11, verified):

  | Model | Global | Growing roles | Declining roles |
  | --- | ---: | ---: | ---: |
  | Too early / no clear vision | 16% | 15% | 17% |
  | No or limited deployment | 4% | 3% | 7% |
  | Task-level augmentation | 15% | 15% | 10% |
  | Workflow-level augmentation | 25% | 29% | 17% |
  | End-to-end automation, regular human oversight | 22% | 23% | 22% |
  | End-to-end automation, limited human intervention | 16% | 12% | 26% |

  Growing roles lean to augmentation (44% against 35%) and declining roles to automation (48% against 27%). Software testers; accounting, bookkeeping and payroll clerks; and web developers are the report's examples at the most autonomous end.
- **Turning AI into productivity.** The leading strategies are building workforce skills to apply AI (44%), integrating AI with enterprise systems (42%) and automating existing tasks (38%). **Redesigning structures, workflows and jobs is chosen by 26%**, and aligning KPIs and incentives by about one-fifth.
- **AI risks** (Figure 5.14, verified):

  | Risk | Irrelevant | Observing, not addressing | Actively mitigating |
  | --- | ---: | ---: | ---: |
  | Misuse or harmful use by employees | 17% | 36% | 47% |
  | Unreliable AI outputs in work processes | 16% | 41% | 43% |
  | Accountability and governance gaps | 18% | 40% | 41% |
  | **Workforce skill erosion** | 18% | **53%** | **29%** |

  Skill erosion has the widest gap in every industry; it is largest in electricity, where 71% observe and 14% mitigate. The report notes that whether AI builds or erodes skills depends on prior expertise and on how AI is used. It cites a 2026 NBER field experiment in patent drafting by Autor and co-authors.

### Conclusion

The report proposes three elements of *"a new workforce paradigm"*:
- connected labour-market intelligence linking skills, jobs and worker movement;
- a focus on augmentation, combining workforce capability with the redesign of work;
- skills-based job-transition pathways.

It frames all three as human-centred, and says a strategy *"that builds organizational capability without investing in workers is likely to prove incomplete"*.

## The Netherlands profile

Pp. 179-180 (both verified on the render). The Netherlands meets the profile threshold of 20 responses; the exact count is not given.

| Indicator | Netherlands | Global |
| --- | ---: | ---: |
| Employers naming generative and agentic AI as a transformation trend | 72% | 60% |
| Core skills expected to change by 2032 | 43% | 40% |
| AI literacy expected to see more use | 92% | 82% |
| Labour-market churn by 2032 | 18% | 23% |
| Human-capital constraints rated high or very high | 77% | 71% |
| Employers expecting industry workforce to grow | 46% | 49% |
| Skills-based hiring named as a talent practice | 34% | 19% |
| Training outlook per 100 workers: none / in role / redeployed / unlikely | 22 / 39 / 23 / 16 | 36 / 31 / 19 / 14 |

- **Trends.** Ageing populations rank third among Dutch employers. Decreasing labour mobility is named by 18%, against 10% globally.
- **Key roles** (net growth, Netherlands against global): AI and machine learning specialists +27% (+38%), data analysts and scientists +24% (+25%), financial analysts −15% (0%), administrative assistants −26% (−22%).
- **Elsewhere in Part I:** Dutch employers rank female talent as a strategic pool more often than most (47%, against 27% globally). In ADP's comparison, Dutch employers are among those about 50 percentage points more likely than their employees to expect AI productivity gains. In LinkedIn's data, cross-industry hiring fell least in the Netherlands (−2.2 points).

## Dynamic-capabilities reading (Warner & Wäger)

Tagged against four [[warner-wager-process-model|W&W process-model]] cells:

- **`digital-sensing/digital-scouting`**: the survey's first part asks executives to scan for the trends that will shape their organisation, and the report is itself a scouting instrument read by employers and governments. Its argument that trends must be read in combination concerns how scouted signals are interpreted.
- **`digital-transforming/improving-digital-maturity`**: most of the report is about workforce maturity. It covers which skills are core and hard to hire, the 64 in 100 workers who need training, the talent pools employers turn to, and AI literacy as the top skill.
- **`digital-transforming/redesigning-internal-structures`**: 59% of employers plan to restructure jobs, deployment models run from task-level augmentation to autonomous workflows, and the new-task categories include redesigning work and operating models. Only 26% see that redesign as the strongest route to AI productivity.
- **`contextual/external-triggers`**: generative and agentic AI is the disruptive technology most employers expect to transform their business, alongside geoeconomic and demographic triggers.

## Source-to-source relationships

- **supports → [[2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai|Yotzov, Barrero, Bloom et al.: Firm Data on AI]]**. Both describe AI's effect on employment as small in net terms with movement in both directions. Yotzov et al. survey executives through central-bank business surveys; FoJ surveys large employers. The report says its pattern *"matches"* this evidence.
- **supports → [[2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai|Massenkoff & McCrory / Anthropic: Labor market impacts of AI]]** and **supports → [[2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777|Humlum & Vestergaard: Still Waters, Rapid Currents]]**. Both studies measure realised outcomes (US unemployment by exposure; Danish earnings and hours) and find no clear aggregate effect. The report cites both and says its survey *"point[s] in the same direction"*. Its own measure is an expectation to 2032.
- **supports → [[2026-12-09-uwv-impact-van-ai-op-beroepen|UWV: De impact van AI op beroepen]]**. The shared topic is which occupations AI shrinks. Customer service, accountancy and financial-analysis roles, and graphic design appear in both. FoJ has them as global employer expectations to 2032, plus financial analysts at −15% in the Dutch profile. UWV has them in realised Dutch WW claims since 2024. The two part on data entry and administrative work: FoJ expects these among the steepest declines, while UWV finds no visible effect and attributes this to earlier digitalisation.
- **supports → [[2026-05-01-lf-state-of-tech-talent-global-2026|Linux Foundation: 2026 State of Tech Talent]]**. Both employer surveys favour upskilling existing staff over hiring and report degrees losing weight as a hiring signal. They differ on software roles. The LF survey reports AI raising net demand for technical talent. FoJ employers expect software and applications developers to keep growing, but web developers and software testers to be among the fastest-declining roles, with generative AI as the leading driver.
- **supports → [[2026-04-28-ftsg-convergence-outlook-2026|FTSG: Convergence Outlook 2026]]**. Both name technology, economics, geopolitics, demographics and climate as interacting forces and treat their combinations as the unit of analysis. FoJ measures co-selection among employers; FTSG builds a foresight framework.
- *Considered, no typed edge:*
  - [[2026-04-28-brynjolfsson-canaries-coal-mine|Canaries in the Coal Mine]]: cited twice by the report for entry-level declines in exposed occupations. The report has no age breakdown and does not test the finding.
  - [[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs|Liu, Wang & Wijma]]: draws on the *2025* edition of this report, a different document.
  - [[2026-04-30-ai-index-report-2026|AI Index 2026]]: cited only for private AI investment more than doubling between 2024 and 2025.
  - [[2026-09-30-bcg-applied-ai-index-2026|BCG Applied AI Index 2026]]: measures AI value by maturity group; the overlap with FoJ's deployment expectations is a single loose theme, agent autonomy.
  - [[2026-05-07-ransbotham-augmented-learners|Ransbotham et al.: Learning to Manage Uncertainty, With AI]]: organisational learning capability, a different question.
  - [[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua et al.: the jagged frontier]]: cited for productivity gains depending on how AI is integrated into work; a citation, not a shared measurement.

## Related in this wiki

- [[2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027|Road to Davos: the Future of Jobs 2027]]: the WEF's podcast on this report, with co-host Till Leopold presenting the findings and guests Martha Gimbel (The Budget Lab at Yale) and Greg Hart (Coursera, a data partner).
- [[2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era|Brown on WEF's Meet the Leader]]: a WEF–PwC report on entry-level skills. This report cites a 2026 WEF publication on AI and entry-level work (endnote 95); whether it is the same report is not established here.
- [[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|Sundararajan on Radio Davos]]: the same WEF podcast series, on the entry-level slowdown.
- [[2026-05-07-anthropic-economic-index-5-learning-curves|Anthropic Economic Index: Learning curves]]: cited for the observation that mapping AI use onto existing task lists finds few novel tasks.
- [[2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026|Deloitte, State of AI in the Enterprise 2026]]: the report cites Deloitte's *State of AI in the enterprise* (2026) on organisational readiness for AI (endnote 97), without figures. The endnote links a US-hosted PDF and the wiki holds the global PDF, so both are probably copies of one report; that is not checked.
- [[ai-employment-effects-measurement-dispute]]: the open thread on why measurements of AI's employment effect disagree. FoJ adds an employer-expectation measure that separates gross churn from net change.

## Linked entities and concepts

- **Entities:** [[World Economic Forum]] (author), [[NVIDIA]] (Inception programme data, Box 1.1), [[ADP]] (Global Workforce Survey, Boxes 5.2-5.3, a different ADP dataset from the payroll records behind Canaries), [[Coursera]] (learning data, Boxes 3.2-3.3), [[Deloitte]] (cited on organisational readiness for AI, endnote 97), [[Erik Brynjolfsson]] and [[Neil Thompson]] (expert advisers, p. 340), [[Martha Gimbel]] and [[The Budget Lab at Yale]] (expert advisers; Gimbel is also a guest on the companion podcast).
- **Concepts:** [[ai-employment-effects]], [[durable-skills]], [[ai-deskilling]], [[automation-vs-augmentation]], [[enterprise-ai-adoption]], [[agent-oversight-and-delegation]], [[expert-generalist]], [[warner-wager-process-model]].
- **Dangling** (single-source, deferred per the second-source promotion rule): Sriram Gutta, Till Leopold (also co-host of the companion podcast, but on a WEF page only), Marta Golin, Ximena Játiva, Ricky Li; data partners Indeed, BetterUp, Workhuman, LinkedIn and Handshake; the International Labour Organization as the source of the employment base.

## Provenance

Downloaded 2026-12-12 from reports.weforum.org (11.1 MB, 345 pages, PDF created 1 December 2026). The orchestrator ran the pre-flight checks. The contents run to p. 342, so the file is the full report, and the cover and ISBN 978-2-940631-52-0 confirm its identity. The PDF is kept locally beside its markdown (`raw/reports/2026-12-01-wef-future-of-jobs-report-2027.pdf`, gitignored). The report is all rights reserved: the raw markdown keeps the converted text for provenance, and this page reproduces no figures and quotes sparingly.
