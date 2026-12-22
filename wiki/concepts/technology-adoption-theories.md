---
type: concept
title: Technology adoption theories
aliases: ["technology adoption theories", "adoption theories", "classical adoption theories", "TAM", "Technology Acceptance Model", "UTAUT", "UTAUT2", "Unified Theory of Acceptance and Use of Technology", "diffusion of innovations", "Diffusion of Innovation", "DOI theory", "Rogers' diffusion of innovations", "TOE framework", "technology-organization-environment", "technology–organization–environment framework"]
tags: [adoption-theory, tam, utaut, diffusion-of-innovations, rogers, toe-framework, tornatzky-fleischer, information-systems-research, firm-level, individual-level, ai-adoption]
confidence: 0.90
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 22
relationships:
  - type: supports
    target: enterprise-ai-adoption
    via: "supplies the explanatory models the adoption concept had lacked. The wiki described enterprise AI adoption through practitioner maturity frameworks and the dynamic-capabilities spine; these are the information-systems theories that predict whether a firm decides to adopt and whether its people use what was adopted"
quality_score: 1
---

# Technology adoption theories

## Working definition

The four models that information-systems and innovation research has used for decades to explain **why a technology gets adopted**: the **Technology Acceptance Model (TAM)**, the **Unified Theory of Acceptance and Use of Technology (UTAUT)**, **Rogers' diffusion of innovations (DOI)**, and the **technology–organization–environment (TOE) framework**. Until September 2026 the wiki had none of them. A 2026-09-17 auditable query on AI adoption models found the corpus explained [[enterprise-ai-adoption]] entirely through practitioner maturity frameworks and the [[dynamic-capabilities]] spine. This page was opened on 2026-09-18 with three peer-reviewed sources that apply the theories to AI.

The one distinction that organises everything else is the **level of analysis**:

| Level | Theories | Dependent variable | Typical sample |
|---|---|---|---|
| **Individual** | TAM, UTAUT (and UTAUT2), expectation–confirmation | a person's intention to use, and use | users, employees — very often students |
| **Innovation** | DOI | the rate at which an innovation spreads through a social system | adopters of one innovation |
| **Firm** | TOE (often with institutional theory or the resource-based view) | the organisation's decision to adopt | managers answering for their firm |

[[2025-01-08-khanfar-factors-influencing-ai-adoption-slr|Khanfar et al. (2025)]] state the assumption this split carries: firm-level and individual-level factors are treated "as independent of each other." Their review of 90 organisational AI-adoption studies argues they are not.

## The four models

*The one-line formulations below are how the ingested sources summarise the models. The original works — Davis (1989), Venkatesh et al. (2003), Rogers (2003, first edition 1962), Tornatzky & Fleischer (1990) — are not in the wiki. Where this page goes beyond what the ingested sources state, it says so.*

**TAM.** Two perceptions drive the intention to use a system: **perceived usefulness** (it will improve my job performance) and **perceived ease of use**. In [[2024-08-13-schwaeke-new-normal-ai-adoption-smes|Schwaeke et al.]] both appear as sub-factors of compatibility; Khanfar et al. find perceived usefulness the single most-cited individual factor in organisational AI adoption (31 of 90 studies), ahead of ease of use (19).

**UTAUT.** A consolidation of eight earlier acceptance models. Khanfar et al. use its labels as synonyms for TAM's — *performance expectancy* for perceived usefulness, *effort expectancy* for ease of use — and list social influence among the social factors. *Not stated in the ingested sources: UTAUT's fourth construct is facilitating conditions, its moderators are age, gender, experience and voluntariness, and UTAUT2 (2012) adds hedonic motivation, price value and habit for consumer settings.*

**DOI.** Diffusion is "the transmission of innovation over a period among the individuals within a social system", as [[2025-07-25-albishri-breaking-barriers-genai-adoption|Albishri et al.]] quote Rogers. Five attributes of an innovation reduce uncertainty and so drive adoption: **relative advantage**, **compatibility**, **complexity**, **trialability** and **observability**. Adoption passes through five stages: knowledge, persuasion, decision, implementation, confirmation. *Not detailed in the ingested sources: Rogers' adopter categories (innovators, early adopters, early majority, late majority, laggards) and the S-shaped diffusion curve.*

**TOE.** Three contexts shape an organisation's adoption decision: the **technological** (technologies inside and outside the firm), the **organisational** (size, structure, resources, people) and the **environmental** (industry, competitors, government). Schwaeke et al. note TOE's looseness as a strength and a weakness: researchers agree on the three contexts but "have identified unique sets of factors or measures for each specific technology or context being studied."

## What the AI-adoption literature does with them

**TOE as a map of the organisational literature.** [[2024-08-13-schwaeke-new-normal-ai-adoption-smes|Schwaeke et al. (2024)]] sort 106 studies of SME AI adoption into eight clusters under TOE's three contexts. Compatibility and culture are the largest (19 each), then resources (17) and infrastructure (16); ecosystem, competition and regulation trail with 8–9. The environmental context is the most thinly studied.

**TOE factors reach into employee adoption.** Khanfar et al. mark each factor as affecting either the firm's investment decision alone, or that decision **and** the employee's decision to use the system. Return on investment, cost and firm size are firm-only. System complexity, privacy and security, trust, task–technology fit, top-management support, innovation culture, training and role clarity reach both levels. Top-management support is the clearest case: it is budget for the firm and training and resources for the employee. [[2025-06-09-krakowski-human-centered-ai-field-experiment|Krakowski et al.]] are the experimental evidence for the bridge: four firm-set parameters decide whether the same AI system raises or lowers the performance of the same employees.

**DOI rewired as a chain.** Rogers treats the five attributes as parallel predictors. Albishri et al., testing generative-AI continued use among 342 managers in Saudi organisations, order them instead: relative advantage and compatibility → **trialability** → observability and social influence → continued use. Trialability mediates everything, and complexity moderates only the compatibility route. Compatibility is the stronger driver (β = 0.325 vs 0.256 for relative advantage), which fits compatibility being Schwaeke's largest cluster.

## How the theories relate to the wiki's dynamic-capabilities spine

The spine and TOE answer different questions. [[dynamic-capabilities]] and the [[warner-wager-process-model|Warner & Wäger process model]] explain how a firm **renews** itself — sensing, seizing, transforming. The adoption theories explain whether a firm or person **takes up** a technology. [[2025-06-15-cimino-ai-adoption-sustainable-growth-smes|Cimino et al. (2025)]] join them in one structural model: dynamic capabilities → AI adoption → performance. Their split of adoption into acceptance and implementation intensity is the bridge to this page, because acceptance is roughly what TAM, UTAUT and DOI's continued-use measures capture.

Schwaeke et al. make the one explicit link from the TOE side: their culture cluster credits leadership with "a strong role in the dynamic capabilities of firms through the ongoing development of new practices."

**The two joined in one model (added 2026-09-21).** [[2026-03-28-nguyen-ai-adoption-toe-dynamic-capabilities|Nguyen et al. (2026)]] put the two theories on either side of adoption, in a PLS-SEM study of 325 managers of Vietnamese firms that already use AI.

- **TOE explains how far a firm adopts.** Top leadership support (β = 0.286) and government support (β = 0.177) raise the level of AI adoption. Government support also works indirectly, through leadership support and perceived cost-effectiveness. Cost-effectiveness itself is only marginal (p = 0.063).
- **Dynamic capabilities explain what adoption becomes.** Adoption level leads to business-model innovation and sustainable competitive advantage, and those two carry most of the effect on firm performance. AI adoption also *amplifies* the advantage → performance link (interaction β = 0.123).

Two things limit what the model shows. First, it explains little on the outcome side: AI adoption accounts for 4% of the variance in business-model innovation and 6% in competitive advantage. Second, no dynamic capability is actually measured — the theory is invoked to interpret the outcome paths. Cimino et al. are the reverse on both counts: they measure the capability construct and put it *before* adoption. Read together, the two papers bracket adoption with capabilities on both sides. In both, the adoption measure that reaches performance is implementation depth, not readiness.

## Debates and supersession

- **From intention to value is an assumption, not a finding.** TAM, UTAUT and DOI studies measure intention and continued use. Albishri et al. draw organisational advice from continued-use intention. Cimino et al. find that firm-level readiness — the closest organisational analogue — does not reach economic or collaborative performance; only implementation does. Any use of these theories to argue business value inherits this gap. This is recorded as a `contradicts` edge between the two source pages.
- **Resistance: barrier or data?** Khanfar et al. file resistance to change as a negative factor, to be reduced by involving employees early. [[2026-05-07-carucci-resistance-as-data|Carucci (HBR, 2026)]] argues all resistance is data about the change and should be read, not overcome.
- **Do the theories survive generative AI?** Khanfar's search closed in July 2022 and Schwaeke's sample includes blockchain and IoT under "AI-related technologies"; both evidence bases predate ChatGPT. TOE puts the firm's decision first. Generative AI is often adopted bottom-up by individuals before any firm decision — a sequence the multi-level model has not been tested against. Albishri et al. is the one generative-AI study here, and it measures individuals.
- **Measurement quality.** The individual-level studies are almost all PLS-SEM on self-report surveys. Albishri's constructs separate only narrowly (HTMT up to 0.898 against a 0.90 ceiling), which inflates the paths between neighbouring constructs. The two TOE reviews count research attention, not effect sizes.
- **Sample skew (query observation, not a source claim).** A 2026-09-18 OpenAlex query found that about 36% of 2025–26 TAM/UTAUT papers on AI mention students and 13% teachers, against a few hundred each for employees, managers and firms. Most of the AI-acceptance evidence comes from convenience samples of people who adopt freely at no cost — the conditions least like enterprise adoption. The query is recorded in the 2026-09-18 log entry.

## Related concepts

- [[enterprise-ai-adoption]] — the practitioner side of the same question: maturity stages, leakage points, pilot-to-production ratios.
- [[dynamic-capabilities]] and [[warner-wager-process-model]] — the wiki's organisational spine; renewal rather than uptake.
- [[automation-vs-augmentation]] — what adoption is for, which none of the four theories addresses.

## Open questions

- ~~A paper integrating TOE with dynamic capabilities could not be retrieved.~~ **Resolved 2026-09-21**: [[2026-03-28-nguyen-ai-adoption-toe-dynamic-capabilities|Nguyen et al. (2026)]], ingested; see the section above. What it leaves open is a longitudinal design, which it concedes it cannot supply, and a measured capability construct on the outcome side.
- None of the three sources tests UTAUT or TAM on employees using generative AI at work. A study with an organisational sample, not students, would fill that gap.
- Does trialability matter as much when the tool is free and already on every desk? Rogers' attribute assumed trial was costly; for generative AI, trial is nearly costless, and Albishri's large trialability paths may measure something else. **Partly answered 2026-10-08:** in [[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Lenk's]] firm, a year of free access left use uneven, and a peer, not trial, moved it (see *Pioneers* below).


## Diffusion inside one firm (added 2026-09-21)

[[2026-09-15-krishna-bain-winning-with-ai-era-of-experimentation-is-over|Krishna / IBM on Bain's Winning with AI, September 2026]]. IBM's internal rollout, as its CEO tells it, follows a diffusion curve at the level of process owners. Of about 200 processes, owners volunteered; five went first, then ten; about 60 were done in two and a half years; the next 70 were *"raring to go because they saw what their friends had done"*; the last 30–40 are *"recalcitrant."* Observability of peers' results drives the second wave, as in diffusion of innovations. For the laggards he offers three explanations without choosing between them: distrust of the AI, AI not ready, or genuinely harder processes. An anecdote, not a study; useful as a firm-internal illustration of a theory the page otherwise applies across firms.

## Pioneers: a causal estimate of peer diffusion inside one firm (added 2026-10-08)

[[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Lenk (Instacart Economics) at a Stanford HAI seminar, September 2026]] presents a working paper that turns the IBM anecdote above into an estimate. Engineering and data-science teams (over 1,000 employees in about 200 teams) had free access to agentic AI tools throughout 2025. A **pioneer** is the first team member to cross a heavy-use threshold, roughly eight days of use in two weeks. Pioneers emerged at staggered times, which a staggered difference-in-differences design exploits. Teammates' use rises by about 4.6 days after a pioneer emerges, with no pre-trend; pioneers account for about 23% of the year's rise in use; experiments, launches and resolved tickets rise too.

Three findings bear on the theories on this page:
- **Observability through a person.** Pioneers do not differ in seniority; they differ in earlier enthusiasm for the firm's chatbot. Their influence is larger when they hold authority, which Lenk attributes in the Q&A to personal trust rather than a mandate. That is the opinion-leader role in diffusion of innovations, estimated rather than described.
- **Trial was free and use still varied.** Access cost nothing for a year; what moved use was a colleague (see the open question on trialability above).
- **Task complexity changes who can transmit.** For experiments, only pioneers already skilled at experimentation raised their teammates' output; for routine ticket work any pioneer did. Adoption of the tool and transfer of the skill to use it on a hard task travel together.

In the Q&A, Karunakaran adds why peers matter more for generative AI than for ERP: an ERP system has features a vendor can teach, while generative AI is open-ended and its valuable uses must be discovered. Citing his colleague Michael Bernstein, he says it suits *"rough-edged problems"* with many right answers, which call for social learning. Limits: one firm, outcome measures that are proxies for value, and a paper not ingested.

## The diffusion gap, told by an investor (added 2026-10-17)

[[2026-10-15-lin-stanford-ai-club-building-in-the-ai-era|Alfred Lin (Sequoia) at the Stanford AI Club (Oct 2026)]] argues that AI spreads faster than earlier megatrends because it is *"connected to 8 billion people,"* but *"it still takes a long time."* His worked case: in the 1990s he predicted Amazon would kill Walmart; Walmart is now *"30 times larger than it was in 1997,"* and *"Amazon last year was the first year that they had more revenue than Walmart."* *"What's the slowest thing to move in technology? The humans that work with it."* His mechanism is abstraction: each technology diffuses by building layers that take users further from the machine, from machine code onward, and building those layers is *"one of the most underestimated things"* a technologist does. He calls the distance between what models can do and what people use them for the **diffusion gap**, expects it to widen, and treats the application layer as the work of closing it. In this page's terms that is DOI's *complexity* attribute: applications lower the complexity an adopter faces. An anecdote from memory, not a study; the revenue comparison is his.

## General-purpose technology, and absorption (added 2026-10-30)

- [[2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age|McKinsey's CEO agenda (Inside the Strategy Room, Oct 2026)]]: Montard's history runs from steam and electricity through Solow's 1987 line to e-commerce (about 20 years to 10% of retail): *"the technology becomes available very quickly, but the full … economic impact … take[s] quite a bit of time."*
- [[2026-10-26-rendtorff-smith-chin-bcg-creating-ai-value-adoption|Rendtorff-Smith (OECD) with Chin (BCG), Oct 2026]]: *"can you absorb it? As you absorb it, what value do you create?"* She treats absorption as a separate stage from access.

## The extensive and intensive margins, measured separately (added 2026-11-04)

The [[2026-07-01-stanford-del-adoption-monitor|Adoption Monitor]] separates the two margins that the classical models fold into one *"use"* variable. On the **extensive margin** (any use), 61.8% of US adults used generative AI in May 2026, up from 44.6% in August 2024. On the **intensive margin** (how often), about a quarter of users use it daily, a share that has barely moved. The page calls the two patterns *"distinct."* For firms it reports the extensive margin nearly saturated: 68.6% already use some AI and a net 6% more expect to start within three years.

Two consequences for the theories. Diffusion of innovations (DOI) predicts an S-curve on the extensive margin, and the individual series still rises. But a high extensive-margin figure says little about intensity, which is where productivity effects would come from. The Monitor puts it plainly: adoption is *"neither necessary nor sufficient for broader economic impact."* It also shows self-reported use depends on the instrument: three US work-use surveys diverge, with one falling a third in a year. TAM and UTAUT studies, built almost entirely on self-report, inherit that problem.

## Juniors try more tools, seniors get more from theirs (added 2026-11-23)

[[2026-11-22-mansour-lennys-podcast-everyone-becoming-a-builder|Sherif Mansour (Atlassian) on Lenny's Podcast (Nov 2026)]] cites Atlassian research, internal and with customers: *"something like almost 30, I think it's 38% exact… of juniors are more likely to adopt new tools than the seniors."* Seniors *"are getting more quality and better productivity out of the ones they're using, but they're less likely to try different ways of working."* The figure's base and method are not given, and its wording is unclear as spoken. The pattern separates trying a new tool from the depth of use, the distinction the section above draws between the extensive and intensive margins. [[2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai|Lakhani]] reports from usage data that people aged 35 to 55 resist AI most. Mansour also has Atlassian's data scientists testing whether remote staff *"are more likely to get more outcomes out of AI than those that are colocated,"* because they write and share more digitally; no result is reported.

## Electrification, and diffusion as state policy (added 2026-11-27)

Two sources on reorganizing around a general-purpose technology:

- [[2026-07-08-de-smet-mckinsey-three-horizons-of-ai-transformation|De Smet et al. (McKinsey Quarterly, Jul 2026)]] closes on the electrification analogy. Factories that swapped steam engines for electric motors but kept their layouts and management gained little. Gains came once factories were redesigned around electricity.
- [[2026-11-23-afra-wang-odd-lots-town-of-vibecoders-chinese-economy|Afra Wang on Odd Lots (Nov 2026)]] describes China's **AI Plus** plan, modelled on the earlier Internet Plus plan: AI applied to factories, education and agriculture, pushed by the state as *"new quality productive forces."* The guest calls China's AI effort a full-stack race, and the diffusion part of it a deliberate policy.

## Absorption blocked by the same bottlenecks (added 2026-12-04)

[[2026-12-03-ezra-klein-odd-lots-bottlenecks-ai-boom|Ezra Klein on Odd Lots (Dec 2026)]] argues that general-purpose technologies spread slowly because *"the expansion can only go as fast as the weakest link"*: it *"takes a long time to implement electricity in the factories."* His test case is AlphaFold. He counts no AlphaFold-derived drug in any testing phase, and cites a paper finding that AlphaFold changed which proteins labs studied, not how much experimental work they did. Every later stage of drug development still applies. His remedy is a deliberate shift from frontier capability to diffusion: frontier development should *"basically stop for a while"* while effort goes to deployment in hospitals and government and to clearing bottlenecks such as clinical-trial rules. One commentator's proposal; the AlphaFold count is unsourced in the episode.

## An adoption curve, told by a carmaker (added 2026-12-12)

[[2026-11-30-gu-cnbc-tech-download-xpeng-ev-makers-become-ai-companies|Brian Gu, president of Xpeng, on CNBC (Nov 2026)]] describes electric-vehicle adoption in China in terms close to DOI, though he names no theory. The government white paper Xpeng read at its 2020 IPO set a goal of over 25% electrification by 2025: *"we exceeded 50%."* His mechanism is observability. Once the curve *"crosses let's say 10 to 20%. It is actually accelerating because everyone around you… you will say oh my friends bought one and you know they know how to charge vehicles."* Compatibility followed through infrastructure and habit: in most Chinese cities *"charging is no longer an anxiety,"* and *"people's life are designed by charging rather than adding fuel."* He expects other markets to follow with a *"3 to 5 year gap."* He also says who wins a new category. Xpeng's unpublished survey found that *"on the EV front a legacy brand doesn't hold any advantages,"* as phones went from Nokia and BlackBerry to the iPhone and Xiaomi. Kharpal's narration adds the government push behind China's EV industry (see the state-policy section above). These are the president's figures, given from memory, about EVs rather than AI.

## Firm size, industry and trial in official US data (added 2026-12-12)

The Census [[Business Trends and Outlook Survey]], as analysed by [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms|Kendall and Nunn (Dec 2026)]], shows two TOE contexts in one series. **Organisational: size.** In 2026Q3, 51.9% of firms with 250 or more employees used AI in the last two weeks, against 25.2% with 1–4 employees and 23.3% with 5–9. Under the old wording the smallest firms reported more use than every class but 250+ in most quarters, the U-shape the [[2026-04-03-allen-fed-feds-note-monitoring-ai-adoption-us-economy|FEDS Note]] saw moderating. **Environmental: industry.** Adoption runs from 9.5% in agriculture to 52.5% in Information; the authors name usefulness plus *"liability and insurance concerns, consumer reaction, the difficulty of change management, and cost."* Firms also try and drop: 10.2% of adopters expect to stop within six months (Bonney et al. 2026, cited in the article), which the authors read as firms *"learning as they do so about how useful (or not) it is."* That is the firm-level version of the trialability question above. And the extensive margin depends on the instrument: 25.5% of firms here, against the 68.6% the [[2026-07-01-stanford-del-adoption-monitor|Adoption Monitor]] reports from an executive survey.

## An expert who reverted, a sceptic who taught his team, and a tool that gets ignored (added 2026-12-22)

- [[2026-10-24-mckinsey-what-is-a-forward-deployed-engineer|McKinsey's Explainer on forward-deployed engineers (Oct 2026)]] gives two anecdotes that fit the *Pioneers* findings above. A senior developer tried agents once, saw them fail and went back to his IDE; *"the next time … he might not even try."* That is expertise as a barrier, in line with Lenk's finding that long-tenured staff respond less. A client who said *"I don't like AI"* became, after 90 minutes of teaching on a live problem, his firm's public example of adoption and asked for his whole team to be trained: an opinion leader made, not found.
- [[2026-12-14-hoffman-a16z-how-ai-will-reach-the-rest-of-the-economy|Hoffman on the a16z Show (Dec 2026)]] names three mechanisms without naming theories. Low **observability** of existing use: people *"don't realize they're using AI when they use Google search … Siri."* **Loss aversion** as the frame for US distrust: people worried about their current position weigh *"maybe take my job away next year"* above *"maybe we'll cure cancer at some point."* And the **incumbent who ignores the tool** (*"well I do it this way and I ignore your tool and then nothing happens"*), which leads him to build AI-native firms rather than sell to incumbents. The second is a claim about public attitudes, not employee use, and the core constructs of the four models on this page do not include it.
