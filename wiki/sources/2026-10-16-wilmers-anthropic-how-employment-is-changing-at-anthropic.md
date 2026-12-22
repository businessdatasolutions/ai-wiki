---
type: source
kind: report
title: "How Employment is Changing at Anthropic"
author: ["Nathan Wilmers", "Regina Catipon", "Maxim Massenkoff", "Peter McCrory"]
publisher: "Anthropic (The Anthropic Institute), Technical Report"
url: "https://assets.claude.com/72628f1863c53432195db83279252dfd2cb53158.pdf"
citation_url: "https://anthropic.com/research/employment-at-anthropic"
date_published: 2026-10-16
date_ingested: 2026-12-22
length: "20 pages, full ingest (8 figures read from the rendered PDF; text via pdftotext)"
raw: "../../raw/reports/2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic.md"
tags: [anthropic, anthropic-institute, internal-data, ai-employment-effects, junior-hiring, entry-level, agent-hours, productivity, event-study, code-quality, meta-work, human-attention-bottleneck, agent-management, hiring-criteria, judgment, autonomy, internal-redeployment, early-warning-system, employee-ownership, slack-network, observability-of-work, so-so-automation]
dynamic_capabilities:
  - digital-transforming/redesigning-internal-structures
  - digital-transforming/improving-digital-maturity
  - strategic-renewal/organizational-culture
relationships:
  - type: published-by
    target: Anthropic
    via: "technical report of The Anthropic Institute, on Anthropic's own internal employment, telemetry, output, survey, calendar and hiring data"
  - type: supports
    target: 2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai
    via: "same two economists; the March report found a young-worker hiring slowdown in exposed occupations across the economy, this one finds the junior share of technical hires falling from 27% to 9% inside the heaviest adopter"
    confidence: 0.7
  - type: supports
    target: 2026-04-28-brynjolfsson-canaries-coal-mine
    via: "payroll data show early-career employment falling in AI-exposed occupations; inside one firm, junior headcount growth falls with the complexity of the job's Claude use (Figure 5)"
    confidence: 0.65
  - type: supports
    target: 2026-06-16-anthropic-economic-index-agentic-coding-returns-to-expertise
    via: "cited by the report; people decide what and agents decide how, and inside Anthropic hiring managers shift weight from domain expertise and execution to autonomy and judgment"
    confidence: 0.65
  - type: supports
    target: 2025-12-16-diasio-wood-worklab-agentic-ai-corporate-ladder
    via: "Diasio predicts new hires as 'managers on day one' of agents; the report measures it: meta-work 10% to 22% of sessions, 20% of employees describing a shift from doing work to managing Claudes"
    confidence: 0.6
  - type: supports
    target: 2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce
    via: "Goel's distributed de-skilling and slow junior skill-building; the report says employees are 'increasingly removed from the object-level work that originally built their skills'"
    confidence: 0.55
  - type: supports
    target: 2026-06-03-falk-tsoukalas-the-ai-layoff-trap
    via: "both treat over-automation as a firm choice with social costs; the report presents internal redeployment as a check on 'so-so' or 'inefficient' automation, a firm-level analogue of the paper's retraining instrument"
    confidence: 0.5
  - type: contradicts
    target: 2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777
    via: "Danish workplaces that adopted chatbots by 2024 show no early-career decline; inside the frontier adopter in 2026 the junior share of technical hires fell from 27% to 9%. Different tool generation and one firm, so a tension, not a refutation"
    confidence: 0.55
---

# How Employment is Changing at Anthropic

A 20-page technical report from **The Anthropic Institute**, the research unit of [[Anthropic]] that [[Jack Clark]] leads, published 16 October 2026. Authors: **Nathan Wilmers**, **Regina Catipon**, **[[Maxim Massenkoff]]** and **[[Peter McCrory]]**. It asks how AI has restructured work and employment inside Anthropic itself, on the argument that a company *"at the frontier of AI adoption"* could be *"a leading indicator"* for the rest of the economy.

The data are internal: employment and hiring records, agent-session telemetry, output metrics, employee surveys, Slack communication, calendar data and hiring-manager score cards, plus **17 employee interviews**. No other source in the wiki has this view from inside a heavy adopter: the observed-exposure and Economic Index reports by the same authors look at Claude users across the economy, not at Anthropic's own staff.

## TL;DR

Four findings, as the report states them:

1. **Fewer juniors in technical work.** The junior share of **technical hires fell from 27% to 9%**, and of technical headcount from 21% to 14%, since early 2025. Junior postings fell most sharply after December 2025. The technical departments' share of all employment fell from 61% to 56%, as sales, finance and recruiting hired faster.
2. **More output per person, also within person.** Indexed to December 2025, commits per engineer reached **5.1×**, contracts per legal employee and queries per data scientist 3.1×, deals per salesperson 1.7×. An event study of **192 engineers who adopted coding agents against 74 who did not** finds code added rising sharply after adoption, and **no difference on six quality proxies** between code a person wrote and code the same person's agent wrote.
3. **Human attention is the bottleneck.** By August 2026, employee-directed interactive agents worked **6×** the hours of their human handlers (19× in research organisations). Interactive sessions are **about 80% idle, waiting for human input**. Reading all interactive Claude output would take 424 hours a week per person in engineering and research, and more than half a working week even in non-technical groups. **Meta-work** (building skills, specs, reviews, dashboards and monitors for agents) rose from **10% to 22%** of the average employee's sessions.
4. **Hiring for judgment.** Hiring managers' comments on candidates' AI tool use roughly tripled (technical) and quadrupled (non-technical) from 2024 to 2026. For technical candidates, the largest gains were in comments on **autonomy and judgment**; comments on domain expertise shrank. For non-technical candidates, customer and mission orientation rose while execution skills fell.

The report then names three things it thinks employers can learn: employee **stock ownership** as a way to share the gains, an **early-warning system** that reads role-level demand and productivity against AI capability, and a commitment to **internal redeployment** over external hiring. It says plainly that none of these helps the juniors who are not hired in the first place.

## Labour demand

- **Revenue per employee.** At five years old, Anthropic takes in *"between 2–4 times as much revenue per employee as Meta and Google"* at the same age (footnote 1: Anthropic's internal records for the twelve months to April 2026 against the 10-Ks of 2003 and 2009, in 2025 dollars).
- **When it started.** Talk of lower demand for junior technical staff began in January 2026 in the teams that used Claude most. One manager: *"the thing that raised eyebrows was the uplift for performance engineers in particular and it basically overnight changed what we were looking for."* By April, engineering and research teams had deemphasised lower-band hiring. In an April survey, *"a majority of managers"* described hiring for different skills because of AI; about a third of ML managers and a fifth of SWE managers said they hired less because of it.
- **Who codes.** Coding-agent sessions by non-technical employees (no commits at baseline, new hires excluded) went from 2 a month in August 2025 to 90 in May 2026. Within technical departments, the share of employees not actively coding fell by almost half in the year to April 2026. The engineer-to-product-manager ratio is about 17 to 1 and rising, and commits by managers doubled.
- **Clerical-light.** Administrative functions did not grow with the company: agent assistants, automated review and outsourced ticket service took that work. An executive assistant: *"I think we've already moved past the point of Claude augmenting away the really entry-level admin type role."*
- **Reallocation.** Employees with at least a year's tenure were **50% more likely to move across departments each month** in 2026 than in 2025. A product-content writing team built a context graph that let agents write the product copy, then rotated into writing prompts and model evals: *"Writers who used language to drive human behavior are now using it to drive Claude behavior."*
- **Junior employment by complexity of use (Figure 5).** At job level, junior headcount growth from January to July 2026 falls as the complexity of the job's Claude tasks rises, measured on agent logs from October to December 2025, before the decline. The weighted line runs from about +1.0 log points at the 5th percentile to about −0.25 at the 95th. Descriptive, as the report says.

## Productivity, and how it is identified

| Function (Figure 3) | Output per person, end of series (Dec 2025 = 1.0) |
| --- | --- |
| Commits per engineer | 5.1× |
| Queries per data scientist | 3.1× |
| Contracts per legal employee | 3.1× |
| Deals per salesperson | 1.7× |
| Hires per recruiter | 1.4× |
| Invoices per AP processor | 1.4× |

The firm grew explosively over the same period, and *"it is easier to close deals when you sell a strong model."* So the report compares adopters with not-yet-adopters in the same calendar month, with person and month fixed effects (Figure 4). Treatment starts in a person's first month with at least five agentic sessions.

- **Engineers:** code added rises by about 1 to 1.9 log points in the months after adoption, with wide intervals.
- **Quality:** in the same person, month and directory, agent-written code does not differ from the person's own code in lines removed within 90 days, lines removed by a bug fix, explicit reverts, new lint suppressions, new TODO/FIXME/HACK notes or new flaky-test markers. All six intervals include zero. The report adds that *"AI errors may be harder to identify than human ones."*
- **Fully autonomous agents:** adopters were already on a rising trend before adoption (about −0.43 log points at month −4). The report reads this as selection: people ramping up their output moved to autonomous agents.
- **Sales:** clients closed rise from about 0 to about 6.7 by month 3 after adoption. One account executive says automations replaced about 20% of their prior tasks; another talks to 30% more customers.

The report names the threat to identification itself: *"tool adoption is not random."* It also cites Demirer, Musolff and Yang's *Writing Code vs. Shipping Code* (NBER 35275, 2026) for the gap between code volume and business impact.

## The attention bottleneck and meta-work

- **The cadence of models.** After each internal model release, the share of interactive tasks above the old model's 90th difficulty percentile rises by about 30% (from 10% to 13% of tasks), rated by a Claude grader on depth, scope and number of systems. The easy end changes little.
- **Babysitting.** One engineer: agents ask for attention *"with an equal demand,"* whether the request is trivial or urgent. In the April 2026 survey, 27% described productivity gains and **20% described their role shifting from doing the work to managing Claudes.**
- **Reading time (Figure 6, April 2026, hours per person per week):** engineering and research 424; finance and accounting 43; sales and GTM 35; other non-engineering 27; legal, policy and trust 26; marketing and communications 12. Computed at 0.75 words per token and 250 words a minute.
- **Standing instructions.** Written standing instructions for agents grew from a few hundred in July 2025 to 8,500 a year later. An engineer set up an agent *"chief of staff"* to triage agent requests; another wrote a performance review for their Claude team.
- **Meta-work by function (Figure 7, Aug–Oct 2025 → Apr–Jun 2026):** infrastructure about 5% → 29%; developer tooling about 4% → 26%; product engineering about 13% → 26%; model research about 8% → 22%; sales flat at about 15%; finance, legal and marketing about 6% → 12%. Classified by a coder on 2,000 one-line chat summaries.
- **Meetings rose.** The median employee spends 20% more time in meetings than a year earlier; technical individual contributors 16% more. Employees describe face-to-face coordination as *"indispensable"*, and bug hunts increasingly turn up *"organizational or systemic or tech debt things"* that need *"human convening and decision-making and governance."* A non-technical employee: *"that 20% that was strategic becomes 90% of the job."*
- **Agents in Slack (Figure 8).** Agents appear in nearly half of active public channels, mostly in dedicated human–Claude channels. In one large department, human threads kept the same number of human replies, and agent replies came on top. *"Agents become teams for a single employee, rather than nodes with high connectivity to many employees at once."*
- **Work in the open.** Agents reason from whatever is written down. A decision made in an unlogged meeting is invisible to them, and an employee named on an old document about Claude merchandise kept receiving agent requests for t-shirts long after the job had changed. *"Private work, in unlogged meetings and direct messages, is invisible, confusing and discouraged in an AI-heavy workplace."*

## What the report proposes

1. **Shared ownership.** If individual contributors are expected to *"manage agents,"* *"make VP level decisions"* and be *"their own business line,"* their interests must be aligned with the firm. The report compares this to the 1950s settlement in which the UAW and the Steelworkers conceded management control over work reorganisation in return for pay tied to productivity. *"They do not do this for free."* It grants that this is *"an easy posture"* for a firm whose valuation has risen sharply.
2. **An early-warning system.** Role-level metrics for demand and productivity, read against AI capability and use, to flag where work is shifting and to move people early to roles with a skills fit.
3. **Internal reallocation.** The report presents a commitment to redeploy incumbents as a check on *"'so-so' or 'inefficient' automation"* (Beraja and Zorzi 2025), because it pushes the firm to look for new tasks, products and markets. It names the cost: such commitments can make employers hesitant to hire. An executive: *"a workforce that is anxiously worried is not a workforce doing its best work."*

The last paragraph: *"Employment protections for incumbents will not benefit those not hired to begin with."* Private action must come with government policy on retraining and income support.

## Dynamic-capabilities reading

- **`digital-transforming/redesigning-internal-structures`**: whole teams rotated into new work, monthly cross-department moves up 50%, technical teams where managers commit code, an early-warning system and an internal-redeployment rule. The report shows the restructuring as it happens, not only as a plan.
- **`digital-transforming/improving-digital-maturity`**: the hiring bar changes to creative AI tool use, autonomy and judgment, and employees build their own agent tooling (8,500 standing instructions).
- **`strategic-renewal/organizational-culture`**: working and deciding in the open becomes a condition for agents to function, *"leaders have to defend feedback out in the open,"* and shared ownership is presented as the bargain that makes constant reorganisation acceptable.

## How it connects

- [[ai-employment-effects]]: the first firm-internal measurement in the wiki of the entry-level pattern that the [[2026-04-28-brynjolfsson-canaries-coal-mine|Canaries]] payroll data show across the economy. It also shows the channel Garry Tan's founders describe: jobs not created, rather than jobs lost.
- [[ai-coding-productivity-evidence]]: a within-person, staggered-adoption design on agentic tools in 2026, with defect proxies. The page notes that no RCT measures cloud agents and no study measures defect-adjusted output. This report is not an RCT, but it is the first source in the corpus to put agentic adoption and a quality measure in one design.
- [[ai-generated-code-quality]]: a null result on six quality proxies for agent code, against the page's evidence that AI-introduced defects persist. The settings differ: a frontier lab's own engineers and models, internal repositories, 90-day windows.
- [[agent-oversight-and-delegation]]: 80% idle time, the reading-time arithmetic and the babysitting quote put numbers on oversight as the binding constraint.
- [[agent-fleet-management]]: agent hours at 6× human hours, agent chiefs of staff, a performance review written for a Claude team.
- [[durable-skills]]: hiring managers move weight from execution and domain expertise to autonomy, judgment, and customer and mission orientation. A manager: *"I expect models to continue to be jagged, so for my team I want them to be fungible across domains"* (see [[jagged-frontier]]).
- [[ai-deskilling]]: employees *"are increasingly removed from the object-level work that originally built their skills."*
- [[automation-vs-augmentation]]: implementation work automated in both technical and non-technical roles, with strategic and interpersonal work remaining human; the report's own framing is redeployment over replacement.

## Related in this wiki

- [[2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai|Massenkoff & McCrory, Labor market impacts of AI (March 2026)]]: the same two economists' economy-wide measure, which found a slowdown in young-worker hiring in exposed occupations. This report finds the same pattern inside one firm.
- [[2026-06-16-anthropic-economic-index-agentic-coding-returns-to-expertise|Hitzig et al., Agentic coding and persistent returns to expertise (June 2026)]]: cited in the report. People make about 70% of planning decisions and 20% of execution decisions; the hiring shift toward judgment fits that division of labour.
- [[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson, Chandar & Chen, Canaries in the Coal Mine]]: payroll evidence of the early-career decline; Figure 5 is a within-firm analogue.
- [[2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777|Humlum & Vestergaard, Still Waters, Rapid Currents]]: no early-career decline at Danish workplaces that adopted chatbots by 2024. Recorded as `contradicts`: different tools, period and unit, but an opposite reading of what adoption does to junior employment.
- [[2025-12-16-diasio-wood-worklab-agentic-ai-corporate-ladder|Diasio (EY) on WorkLab]]: the prediction that new hires will be *"managers on day one"* of agents, which the meta-work figures measure.
- [[2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce|Goel (BCG, The So What)]]: distributed de-skilling and junior talent building skills too slowly.
- [[2026-06-03-falk-tsoukalas-the-ai-layoff-trap|Falk & Tsoukalas, The AI Layoff Trap]]: over-automation as a competitive externality; the report's redeployment commitment is a firm-level answer to the same incentive.
- [[2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity|METR (2025)]]: experienced developers 19% slower with early-2025 IDE tools. Not a direct contradiction: METR measured task time with assistants, this report measures code volume with agents a year later.

## What was actually ingested

All 20 pages: report text via `pdftotext` (reading order), with running footers removed, and the eight figures read from the rendered pages and transcribed into the raw file. Figure values in this page are read off the charts and rounded (*"about"*). The end-of-series multiples (5.1×, 3.1×, 1.7×, 1.4×) and the Figure 6 hours are printed labels. The PDF's embedded metadata is blank (title "untitled", author "anonymous", produced by ReportLab). Its identity comes from the cover page and the suggested BibTeX citation on p. 18, which names The Anthropic Institute and the canonical URL `anthropic.com/research/employment-at-anthropic`; that page was not fetched. Body hyperlinks (*"surveying Anthropic engineers"*, *"automation of model training and research"*, *"business impact"*) are lost in the text extraction. The prior internal study it cites, Huang et al., *How AI Is Transforming Work at Anthropic* (December 2025), is not in the wiki.

## Linked entities and concepts

- [[Anthropic]]: publisher and subject. Updated in this ingest.
- [[Maxim Massenkoff]], [[Peter McCrory]]: authors; their fourth Anthropic report in the wiki. Updated in this ingest.
- [[Jack Clark]]: thanked in the acknowledgements; leads The Anthropic Institute.
- [[ai-employment-effects]], [[ai-coding-productivity-evidence]], [[ai-generated-code-quality]], [[agent-oversight-and-delegation]], [[agent-fleet-management]], [[durable-skills]], [[ai-deskilling]], [[automation-vs-augmentation]], [[jagged-frontier]]: updated in this ingest.
- [[dynamic-capabilities]]: the three cells tagged above.

**Dangling** (single-source mention, deferred): Nathan Wilmers, Regina Catipon, The Anthropic Institute (as its own entity), Zoe Hitzig, Beraja & Zorzi's *Inefficient Automation*, Kim & Koning's *AI-Native Firms*, Hosseini Maasoum & Lichtinger's *Seniority-Biased Technological Change*.

## Scope and reliability

A firm reporting on itself, and the firm sells the product whose effects it measures. The data are internal and cannot be checked from outside. Several measures are produced by Claude classifiers (task complexity, task difficulty, meta-work, hiring-comment themes), and the report describes them only briefly.

Anthropic is an extreme case: a frontier lab with explosive revenue growth, a company that tripled in size in a year, broad employee stock ownership and first access to its own models. The report says so itself: *"There are many parts of Anthropic's employment practices that cannot be replicated across the economy."* Junior shares are shares of a growing total; technical hiring kept growing in absolute numbers. The productivity design controls for calendar month and person but not for selection into adoption, and the autonomous-agent pre-trend shows that selection is real. The quality null rests on proxies that catch visible defects, and the report itself says AI errors may be harder to spot. The 6× agent-hours figure counts agent runtime with waits over 30 minutes excluded, against an assumed 40-hour human week.

The report is careful with its claims: it calls Figure 5 descriptive, names the selection problem, flags the weakened survey question (75% in April 2026 after *"as possible"* was dropped) and states that its own remedies do not reach the juniors who are not hired. That candour is why it belongs with the measured studies, and the conflict of interest is why it is not enough on its own.
