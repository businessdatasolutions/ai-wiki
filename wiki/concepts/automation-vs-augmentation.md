---
type: concept
aliases: ["automation vs augmentation", "automation-vs-augmentation", "automate vs augment", "AI substitution vs complementarity", "AI labor substitution", "AI labor complementarity"]
tags: [automation, augmentation, generative-ai, ai-deployment, ai-task-design, capability-reliability-gap]
confidence: 0.95
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 119
relationships:
  - type: supports
    target: ai-employment-effects
    via: "Brynjolfsson Canaries Fact 3 — automation displaces entry-level employment, augmentation does not"
  - type: supports
    target: enterprise-ai-adoption
    via: "per-task deployment lens used by Anand-Wu, MITTRI/Cisco, MIT CISR"
  - type: supports
    target: ai-benchmarks
    via: "Narayanan's release-decision frame — reliability threshold required for automation deployment exceeds that for augmentation deployment; reliability is the gating dimension benchmarks have under-measured"
quality_score: 0.99
quality_notes: ['1 near-empty section(s)']
---

# Automation vs. Augmentation

A conceptual distinction that recurs across the wiki's sources with growing empirical weight: **does this AI deployment substitute for human labor (automation), or complement it (augmentation)?** The choice has consequences in three layers — strategy (where to deploy), task design (how to integrate), and labor markets (who keeps their job).

This page treats **automation vs. augmentation** as a standalone analytical lens, distinct from [[ai-agents]] (the technology), [[ai-employment-effects]] (the labor consequences), and [[enterprise-ai-adoption]] (the organizational decision-making).

## Working definition

The cleanest definition in the wiki comes from the [[Anthropic Economic Index]] used in [[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson et al. 2025]]:

- **Automative use** — Claude conversations classified as "Directive" (complete task delegation with minimal interaction) or "Feedback Loop" (task completion guided by environmental feedback such as repeatedly relaying coding errors to the model). The AI is doing the work; the human is monitoring or absent.
- **Augmentative use** — conversations classified as "Task Iteration" (collaborative refinement), "Learning" (knowledge acquisition and understanding), or "Validation" (work verification and improvement). The human is doing the work, with AI as a tool/partner.
- "None" — neither substituting nor complementing, e.g., chitchat or exploration.

Note that these are **task-level** distinctions, not occupation-level. The same occupation can have both automative and augmentative AI uses; the empirical question is which dominates.

## Why this distinction matters

### 1. Strategic deployment ([[2026-04-28-anand-wu-genai-playbook|Anand-Wu]])

The Anand-Wu 2×2 — cost of errors × type of knowledge — implicitly maps to automation vs. augmentation:

| Quadrant | Automation/augmentation orientation |
|---|---|
| **No regrets zone** (low cost / explicit) | Pure **automation** — AI does it all, no human in the loop. Bulk customer inquiries, document summarization, résumé screening. |
| **Creative catalyst zone** (low cost / tacit) | **Augmentation** — AI creates options, human selects. Marketing taglines, design variations. |
| **Quality control zone** (high cost / explicit) | **Augmentation with strict verification** — AI produces, human verifies. Contract drafting (Harvey), code generation (Copilot), due diligence. |
| **Human-first zone** (high cost / tacit) | **Light augmentation** — Human leads, AI assists with minor tasks. Strategy, hiring, disciplinary decisions. |

Anand-Wu's strategic recommendation: deploy aggressively in the no-regrets zone (automation), use AI as a creative or quality-control partner elsewhere (augmentation), keep humans firmly in the lead in the human-first zone.

### 2. Task design ([[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]])

[[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]] frames the distinction as a question of **agency and oversight**: *"It's not about replacing roles. It's about where we can give agency, with some human oversight and governance, to improve tasks within a workflow."* — Liz Centoni, Cisco.

The chatbot → agent → multi-agent progression is a progression along the automation axis: more agency to AI, less direct human intervention.

#### The Ask → Assist → Automate ladder ([[2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler|Beutler / OpenAI 2026]])

[[2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler|Beutler (2026)]] gives the cleanest *deployment-maturity* version of this axis — a three-rung ladder OpenAI's solutions team uses with customers to deploy agentic systems responsibly:

| Rung | What the agent does | Automation/augmentation orientation |
|---|---|---|
| **Ask** | Read-only — reaches into data, pulls information, answers questions. Validate sources before any write action. | **Augmentation** — the human does the work; the agent is a retrieval/answer tool. |
| **Assist** | Recommends the action it thinks it should take; a human-in-the-loop validates (approve / reject) before execution. | **Augmentation with human verification** — surfaces where the agent falls short before it acts alone. |
| **Automate** | The things the agent reliably gets right stop going to humans; exceptions route to people. | **Automation** — agent acts; human handles the long tail. |

Three claims travel with the ladder. **(1) You can't go zero-to-Automate**, "especially in regulated environments where you have all those compliance things to worry about" — you build the eval-and-governance foundation at Ask first. **(2) The biggest value is at Automate, but so is the cost**: "the most integration, the highest quality bar, the strongest evaluations, and the most operational ownership." **(3) A natural flywheel**: start by building tools that *help people do their job* (Ask); once they see value they give feedback; you "hill-climb" toward Automate, and value grows "exponentially as you unlock each new level." The **T-Mobile** case is the responsible-scaling anchor — a $3B call-center cost center, already 60% automated, with a 75% ambition, that OpenAI walked back to start at Ask.

The ladder is a sharper operational restatement of the Anthropic-Economic-Index Directive/Feedback-Loop (automative) vs Task-Iteration/Validation (augmentative) split in the working definition above: Ask ≈ Validation/Learning, Assist ≈ Task-Iteration with a verification gate, Automate ≈ Directive. It complements the [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen / AWS]] USE/COMPOSE/BUILD frame (which answers the *economic-decision* question — build vs rent the model) by answering the orthogonal *how-much-agency-now* question on a single workflow. See [[enterprise-ai-adoption]] for the org-design context (embedded engineering, business owns the outcomes) in which Beutler situates the ladder.

### 3. Labor market consequences ([[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson et al. 2025]])

The strongest empirical signal in the wiki for why this distinction matters: **employment outcomes diverge sharply by automation vs. augmentation use.**

- Occupations with highest **automation share**: declining employment for early-career workers (22–25).
- Occupations with highest **augmentation share**: **NO** similar pattern — most-augmentative quintile shows fastest growth.

> "Consistent with automative uses of AI substituting for labor while augmentative uses do not." — [[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson et al. 2025]] Fact 3.

This finding is the wiki's first **measurable empirical correlate** of a distinction that has otherwise lived as a strategic or philosophical framing.

### 4. Maturity progression ([[2026-04-28-mit-sloan-ai-maturity|MIT CISR]])

[[2026-04-28-mit-sloan-ai-maturity|MIT CISR]]'s Stage 4 ("AI future-ready") is described as "combining traditional, generative, agentic, and robotic AI" — which implies firms at that stage are deploying AI across the full automation/augmentation spectrum. Lower stages tend to lean augmentative (LLMs as tools); higher stages move toward more automation (agents, autonomous workflows).

### 5. Productivity gains under augmentation ([[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|primary source]])

The wiki's primary anchor for **augmentation's positive productivity effects** is [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|Brynjolfsson, Li & Raymond (2025) "Generative AI at Work" QJE]]. The paper studies a customer-support AI that was **explicitly designed to augment**, not replace:

- AI shows real-time suggestions only to the agent
- Agents have **full discretion** to accept, edit, or ignore
- The system **declines to suggest** when training data is insufficient — leaving agents to respond on their own
- Authors describe this as "designed to augment (rather than replace) human agents"

Headline result: **+15% productivity** with strong equalizing effect (low-skill +30%, high-skill ~0% with small quality decline). This is the wiki's cleanest empirical demonstration that **augmentation under deliberate human-in-the-loop design produces positive labor outcomes**. The [[2026-04-28-ai-index-report-2025|AI Index 2025]]-cited productivity studies (Dell'Acqua 2023 consulting, Cui 2024 software, Hoffman 2024 software) replicate the pattern across other domains.

We do **not** have equivalent rigorous studies of *pure-automation* productivity gains in the wiki — because pure automation replaces the worker entirely, so "productivity per worker" is no longer a coherent measurement. The closest empirical signal we have for automation effects is occupation-level employment data ([[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson 2025 Canaries]]) showing entry-level employment declines in automate-able roles.

### 6. Longitudinal split on Claude.ai ([[2026-04-28-anthropic-economic-index-q4-2025|Anthropic Economic Index, 4th report]] → [[2026-05-07-anthropic-economic-index-5-learning-curves|5th report]])

The [[Anthropic Economic Index]] tracks the augmentation/automation split on Claude.ai across reports. The current trajectory, now extended through February 2026:

| Sample period | Augmentation | Automation |
|---|---|---|
| January 2025 | 55% | 41% |
| March 2025 | 55% | 42% |
| August 2025 | 47% | 49% |
| November 2025 | 52% | 45% |
| **February 2026** | **53%** | **45%** |

Augmentation has led in four of five samples; the August 2025 sample remains the only one where automation led. Across the most recent quarter (Nov 2025 → Feb 2026), the split has been **stable, not drifting toward automation** — a noteworthy finding given headline narratives that agentic deployment is rapidly displacing collaborative use.

**Emergent automation patterns on the 1P API** (5th report, Feb 2026): three task clusters where automation share climbed sharply on the enterprise API endpoint between Aug 2025 and Feb 2026 — *first-line sales* (rising directive use of Claude in outbound sales workflows), *programmatic trading and brokerage* (automated financial-decision pipelines), and *coding agent harnesses* (Claude Code splitting work into many short directive calls). These are the three places where API automation is genuinely accelerating, even as the Claude.ai consumer split holds roughly flat. The divergence between consumer (mostly stable, augmentation-leaning) and API (automation rising in specific clusters) is a load-bearing methodological caveat: aggregate "AI is automating work" framings should specify which surface and which cluster.

### 7. Differentiated vs. independent search as fine-grained augmentation patterns ([[2026-04-29-boussioux-crowdless-future|Boussioux et al. 2024]])

A field study with [[Continuum Laboratory]] and Freelancer.com on circular-economy ideation distinguishes two human-AI search modes:

- **Independent search** — one initial prompt → multiple GPT-4 instances generate solutions independently; approximates parallel-path crowdsourcing.
- **Differentiated search** — one initial prompt + iterative *differentiation instructions* after each output ("tackle a different problem"); converts the LLM's tendency-toward-the-mean into a controllable parameter.

Empirical pattern in the study (300 evaluators, 3,900 evaluator-solution pairs):

| Dimension | Human Crowd | HAI multi-instance | HAI single-instance (differentiated) |
|---|---|---|---|
| Novelty | **Highest** | Lowest | Comparable to HC |
| Strategic viability | Lower | Comparable | **Highest** |
| Environmental value | Lowest | Higher | **Highest** |
| Financial value | Lowest | Higher | **Highest** |
| Overall quality | Lowest | Comparable to HC | **Highest** |

The differentiated/single-instance configuration is the more interesting augmentation pattern — it preserves novelty while delivering value/quality gains over both HC and the multi-instance HAI baseline.

### 8. The Pareto-improvement caveat ([[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|Brynjolfsson, Li & Raymond 2025]])

A subtle finding worth flagging: augmentation under the customer-support AI is **not strictly Pareto-improving**. Top performers experience small speed gains AND **small quality declines**. The mechanism: top performers increase adherence to AI recommendations even when those recommendations are slightly worse than what they would have produced unaided.

Two implications:
- **Distributional**: augmentation reliably benefits low-skill workers but may marginally harm top performers' output quality.
- **Long-run training-data risk**: if top performers reduce their original contributions, the AI's training data degrades over time. The AI's effectiveness on novel problems depends on continued original problem-solving from skilled workers.

This is a genuine wrinkle in the "augmentation is benign / automation is contested" framing — even augmentation has distributional and long-run dynamics that the headline numbers obscure.

### 9. Buy-Outcomes as the most automative deployment model ([[2026-05-05-nishar-nohria-end-of-one-size-fits-all|Nishar & Nohria 2026]])

Nishar & Nohria's four-model framework (Build / Compose / Collaborate / **Buy Outcomes**) for the firm-boundary decision under [[generative-ai]] surfaces a useful refinement of the automation-vs-augmentation cut: **Buy Outcomes is the most automative model in the spectrum.**

When a firm contracts for "accurate financials, compliance, and reporting as a service" rather than licensing accounting software and operating it internally, the entire job — not just discrete tasks — is automated by the vendor. The named industry signal: **Adobe's outcome-based pricing for its CX Enterprise + agentic AI tools**, where Adobe deploys agents directly with the customer and charges per outcome (e.g., successful ad campaigns) rather than per seat or per token. This is the operational shape of "AI does the work; the human is monitoring or absent" pushed to the firm-boundary level.

By contrast, the **Build** model is closer to deep augmentation of a firm's distinctive workflows — the system encodes *the firm's* data and decision logic, not the vendor's. The four models can therefore be ordered roughly along the automation-vs-augmentation axis:

| Nishar-Nohria model | Closest to | Why |
|---|---|---|
| Buy Outcomes | Pure automation (firm-level) | Vendor takes responsibility for the whole job |
| Collaborate | Mostly automation | Provider's forward-deployed engineers build the system; firm consumes it |
| Compose | Augmentation of business-user workflows | Business users configure scaffolding to their own motion |
| Build | Deep augmentation of distinctive workflows | The firm's own data and decision logic become the system |

This refines the wiki's task-level cut into a complementary firm-boundary cut: **at the task level, Anand-Wu's "no regrets zone" is where automation thrives; at the firm-boundary level, Nishar-Nohria's "Buy Outcomes" is where firms cede the whole function**. Both work best on **non-differentiating** territory; both become risky when performance there starts shaping competitive advantage.

Caveat: Nishar-Nohria explicitly warn that the choice of model is **not primarily a cost or feasibility decision** anymore — it is a strategic decision about where differentiation matters. This is the firm-boundary analogue of Anand-Wu's task-level "where to deploy GenAI today" question.

### 10. Reliability is the gating dimension for the automation/augmentation cut ([[2026-03-20-huggingface-agentic-evaluations-workshop|Narayanan / Princeton, HF Agentic Evals Workshop 2026]])

Narayanan's release-decision frame **operationalises** the automation-vs-augmentation cut at the deployment-readiness layer:

> *"In a coding agent, many of these errors are maybe not too bad because the programmer is still in the loop and they're reviewing the code. But in a customer service agent, you want the agent to autonomously handle customers. These are much worse errors. Reliability really matters in automation tasks as opposed to augmentation tasks."*

The structural claim:

- **Augmentation deployments** can tolerate substantial unreliability because a human is in the loop validating each step — the coding agent at 70% reliability is still net-positive because the programmer reviews and corrects the 30%.
- **Automation deployments** require a high reliability threshold by construction — the autonomous customer-service agent at 90% reliability is dead-on-arrival because the 10% failures interact with the world (wrong order placed, wrong information given, customer trust burned) before any human can intervene.

The release-decision corollary: *"For release decisions, it's not just capability that matters. It's also some reliability threshold that needs to be met before you decide to deploy an agent."* Capability and reliability are orthogonal — Narayanan's team decomposes reliability into 12 sub-dimensions, most of which are unsolved (see [[ai-benchmarks]]). This means the automation-vs-augmentation cut is not just about *whether the AI does the work* but about *whether the AI is reliable enough to do the work autonomously* — a much higher bar than capability benchmarks currently measure.

This complements [[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson's Fact 3]] (automation displaces, augmentation doesn't) with the **upstream gating mechanism**: a deployment that *could* be automation often *should* be augmentation today because reliability hasn't crossed threshold yet, and the augmentation-to-automation transition will follow reliability improvements per task class — not raw capability improvements.

### 11. The normative quality-over-quantity reframe ([[2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai|Storoni 2026]])

The wiki's first explicitly **prescriptive** voice on the augmentation pole. Where the prior ten contributions are descriptive (what's happening) or strategic (where to deploy), [[2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai|Storoni]] supplies the **definitional reframe of efficiency itself**: in the AI era, the productivity contribution of humans is no longer proportional to the *quantity* of their output (AI handles that) but to the *quality* of their output — the ideas, the judgment, the second- and third-order thinking AI does not (yet) reliably produce.

> "Our idea of efficiency really stems from the era of assembly line work, where the more products you assembled on an assembly line, the better your output was. ... But right now, we are going through a period of tremendous change in AI and in technology, and the productivity of a company is no longer proportional to the quantity of output of its human workers, because the realm of quantity is being taken over by AI and technology. Humans now influence the productivity of their organization by the quality of their output." — [[2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai|Storoni]]

Storoni's contribution is **the neuroscience mechanism for the augmentation pole**:

- **Quality cognitive work requires gear-2** — the Goldilocks state on the norepinephrine inverted-U curve (sustained focus, alertness, nuance-detection, prefrontal-cortex engagement). Storoni's *gear 2* maps to the work that *cannot be substituted by AI* — judgment, second/third-order reasoning, learning under uncertainty.
- **Modern work design pushes workers into gear-3** (high-norepinephrine reactive state — Slack pressure, deadline panic, constant context-switching), where the prefrontal cortex disengages and humans produce *fast, low-quality, nuance-blind* output. *This is exactly the work AI does better.* So workers trapped in gear-3 are producing the kind of output that *gets automated next* — they have placed themselves on the automation side of the cut by their work pattern, not by their job category.
- **The augmentation prescription is therefore not a deployment choice, it is a work-design choice**: protect the windows that enable gear-2 (chronobiology-aware schedules, protected focus blocks, walking breaks, intrinsic-motivation structures), and let AI take the gear-3-reactive work that should never have been a human job in the first place.

Storoni's framing closes a gap in the concept's prior corpus: the augmentation-pole sources have shown *that* augmentation works (Brynjolfsson-Li-Raymond, Forsgren & Macvean, Anthropic Economic Index) and *where* to deploy it (Anand-Wu, MITTRI/Cisco) but not *what kind of cognitive work the human side of the augmentation pair has to be doing* for the pairing to actually produce value. Storoni's answer: **gear-2 quality work, in time-of-day-aware schedules, with intrinsic-motivation structures protecting the underlying cognitive states.**

Per the [Lifecycle confidence rules](../../CLAUDE.md#lifecycle) this single-source prescriptive-popularisation contribution does *not* lift the concept's confidence above the existing 0.95 cap; it expands the *scope* of what the augmentation pole covers (now including the work-design layer, not only the AI-deployment layer).

### 12. *Humans on judgment, agents on execution* + the anti-disposable-applications stance ([[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen / AWS London Exec Forum, 21 May 2026]])

A second prescriptive voice on the augmentation pole — this time at AWS-vendor altitude. Allen's load-bearing principle (~27:24–27:30): ***"put humans on judgment work, agents on execution work."*** This is the concept page's tightest **division-of-labour heuristic** for the augmentation cut to date — narrower than the Anand-Wu task-quadrant grid and the MITTRI/Cisco replace-vs-give-agency framing, more operationally tractable than Storoni's gear-2-vs-gear-3 work-design lens, and directly compatible with both.

Paired with Allen's anti-disposable-applications stance (~5:24): *"software is going through the roof and beyond. We are getting to disposable applications. We do not want this as leaders, right?"* — the **failure mode of the augmentation pole** that mirrors Storoni's quality-over-quantity reframe. Allen names *Jevons paradox* as the underlying mechanism (cheaper software → more software → more disposable software) and the moats-erosion thesis as the strategic-altitude consequence. Brooklyn Solutions' customer-side ratification of the *human-starts-human-ends* operational pattern (Francis, ~40:13–40:54: *"we essentially always have a human start the work and a human end the work. But we may have agents of all different sorts in between"*) is the **vendor-customer-side compatible-with-regulation operationalisation** of the same principle for regulated-customer contexts (MoD, Danske Bank).

Convergent with [[2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai|Storoni 2026]] on the prescriptive frame, with [[2026-04-28-anand-wu-genai-playbook|Anand-Wu]] on the task-by-task deployment lens, with [[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]] on the agency-with-oversight progression. Adds the AWS-vendor altitude to the augmentation-pole prescriptive cluster.

### 13. *Don't treat AI agents like employees* — the BCG/HBR anti-anthropomorphizing-framing finding ([[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|Kropp, Bedard, Wiles, Hsu, Krayer 2026]])

The wiki's first **RCT-grade empirical evidence on framing**: in a N=1,261 randomized experiment, the *AI-as-employee* framing (vs *AI-as-tool* framing, holding everything else constant) caused — among managers in orgs that already have AI on org charts — a 9pp drop in personal accountability, a 44% increase in escalation requests, 18% fewer errors caught, and (whole-sample) 13% higher uncertainty about professional identity. **The framing alone moves the augmentation-vs-automation interpretation** workers apply — when companies fail to distinguish augmentable from substitutable roles, *"employees are left to interpret AI solely as a substitute rather than a support, undermining trust and culture for all adopting populations"* ([[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|Kropp et al.]]). The article's prescription is to *make accountability explicit and personal for employees and agents* — decision rights, escalation triggers, consequences — rather than diffuse responsibility through anthropomorphizing language. Convergent with [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen's]] *"put humans on judgment work, agents on execution work"* + Brooklyn's *"human starts the work, human ends the work"* at the operational layer (15 days apart, independent vantages).

### 14. Augmentation is contingent on interaction-design, not guaranteed by deployment choice ([[2025-06-09-krakowski-human-centered-ai-field-experiment|Krakowski et al. 2025 (Management Science)]])

The wiki's first DiD-grade academic field experiment on the augmentation pole showing **untailored augmentation can produce *negative* performance vs the legacy IT control**. N=72 Nordic pharma sales experts; three conditions (legacy IT control / untailored AI / tailored AI tuned to Kirton 1976 cognitive style across four parameters — work procedure, decision authority, training, incentives). The *same* AI system is identical across conditions; only the interaction-design parameters differ. Result: tailored AI improves performance vs both control and untailored; **untailored AI gradually declines vs the stable legacy-IT baseline**. The qualitative interview evidence supplies the mechanism: a Danish innovator in the untailored condition: *"We got this super tool, and at the same time, I felt like in prison... this level of controlling killed my internal drive!"* Login-data mediation analysis shows utilization gradually decreases in the untailored condition and increases in the tailored condition — *rational adaptation, not algorithm aversion*. The wiki's strongest single-source empirical claim that **augmentation is contingent on interaction-design, not guaranteed by deployment choice**. Sharpens the [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|Brynjolfsson-Li-Raymond +15% finding]] (whose augmentation deployment was *explicitly designed* to augment — i.e. *tailored* in Krakowski's vocabulary) by supplying the contrast case where the design discipline was missing. Pairs with [[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua / Jagged Frontier]] (same INFORMS-journal family + same DiD/RCT method + same outside-the-frontier-loses pattern, with the bounded region being *task-shape* there and *interaction-design* here).

### 16. The HubSpot *redeployment-of-ten* + IBM *redesign-entry-level-roles* worked examples ([[2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs|Giles / WP Intelligence May 2026]])

[[2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs|Giles (May 2026)]] supplies two distinct **US-mid-cap practitioner worked examples** on the augmentation pole, each operationalising the *task-vs-job* distinction in a different direction.

**The HubSpot redeployment-of-ten.** Helen Russell (HubSpot CPO; ~9,000-employee AI-powered marketing/sales/customer-service platform): *"Our mantra is that we have no intention of doing some mass layoff."* Operational pattern: agents identify hundreds of thousands of new customer prospects + automate inbound queries. **The HR-function specific worked example**: *"When agents took over interview-scheduling and other tasks handled by recruiting coordinators, Russell moved 10 of them to handle work related to items such as assessing employee satisfaction and building group and individual development plans."* The augmentation pole executed at the **role-redesign level**: the *task* (interview-scheduling) is automated, the *person* is moved to higher-judgment work (satisfaction, development plans). Convergent with [[2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero|Scheffer's HelloPrint 100→18 customer-service]] at SME altitude — Scheffer also moves people-not-roles (via natural attrition) but the operational shape is the same.

**The IBM redesign-entry-level-roles.** Giles's third executive recommendation: *"When it announced its plan to triple entry-level hiring, IBM stressed its new recruits wouldn't be doing traditional starter tasks; instead, they will work on customer-facing projects and reviewing the output of agentic AI systems. That's going to require a greater level of managerial supervision, but it's a far better use of AI-native talent."* The augmentation pole executed at the **role-content-redesign level**: same job-title (entry-level analyst/associate), different task-portfolio (customer-facing + agent-output-review instead of process-routine work). Convergent with [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean]]'s *delegate tasks, not judgment* heuristic and with the [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen / AWS]] *humans on judgment work, agents on execution work* line — the IBM example is what those prescriptions look like *at the entry-level role*.

The two examples together extend the augmentation discipline from the *task-level deployment* layer (Anand-Wu, MITTRI/Cisco) into the *workforce-redeployment* layer (Russell, IBM) — the same conceptual cut applied to *what happens to the people whose tasks were automated*. The wiki's emerging operational rule: **augmentation works when the savings get reinvested in role-redesign, not in headcount-reduction.**

### 17. The Peron radiology-displacement-that-didn't-happen + radiologist-training-gap clinical anchor ([[2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care|Peron / MIT SMR May 2026]])

[[2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care|Peron (May 2026)]] supplies the wiki's first **clinical-domain historical-prediction-vs-outcome anchor** on the displacement question:

> *"A decade ago people were saying — Oh gosh, we're never going to have radiologists again because the machines are going to do everything. And that narrative has really not played out at all."* — Peron (Chief Medical Officer, Philips; physician by training).

The mechanism Peron names: AI takes the *low-value* radiology work (reviewing imprecisely-captured images, doing reports, reassessing normal images), frees radiologists for the *unique-judgment* work. **The Philips SmartArt cardiac-MRI worked example** — AI-driven one-click automation that compresses cardiac-imaging setup from ~15 minutes to **30 seconds** (FDA-cleared 2026), reducing dependency on highly-trained technicians and ~4×-ing throughput on expensive machines — is the operational shape of the augmentation pole at vendor-product altitude in a regulated clinical setting.

**The radiologist-training-gap follow-up question** Peron raises (from a recent radiologist-society meeting, currently unresolved): *"What if we could have AI defining all normal images and then radiologists will be looking at only abnormal? ... How are we going to get the radiologist trained in what is abnormal if they are not going to be seeing normal?"* The wiki's first clean **clinical-domain instance** of the augmentation-pole's *training-pipeline-gap* failure mode: if AI handles the *exemplar-of-normal* training-data class, downstream specialists lose the calibration-against-normal previously developed through volume practice. See [[ai-deskilling]] §"The Peron radiologist-training-on-normal-images gap" for the deskilling-specific reading.

The **structural-supply-shortage condition** that makes augmentation rather than displacement the equilibrium in healthcare specifically: *"As we incorporate technology we'll be able to do more with the same not with less."* The Peron source converges with [[2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships|Yee et al. / MGI 2025]]'s placement of clinicians in the **people-centric occupation archetype** (34% of US workforce, $71k avg pay — the *physical-and-interpersonal-protected* segment). MGI quantitative + Peron qualitative-practitioner = same finding at two altitudes.

### 18. *Humans as the interface, the product as the operation* — the AI-native services-vendor product-design pattern ([[2026-06-03-warren-yc-how-to-build-an-ai-native-services-company|Warren / YC Startup School June 2026]])

[[2026-06-03-warren-yc-how-to-build-an-ai-native-services-company|Warren (June 2026)]] supplies the wiki's first YC-altitude **product-design pattern** for AI-native services companies — distinct from both the *AI-software-product augmentation pattern* (the prior YC default) and the *enterprise-deployment augmentation pattern* (Anand-Wu, MITTRI/Cisco, Anthropic Economic Index).

> *"With AI services, the setup is the opposite of most software. The human is the interface of the customer, not the product. The product helps the human scale their work nonlinearly. That changes pretty much everything around building the actual product."*

Four operational implications Warren names:

**(a) Operations mindset.** *"Find the bottlenecks and build for the bottlenecks. Throughput and cycle time are now product metrics. Track them like you would daily active users."* The augmentation pole executed with **operations-research metrics as the primary product KPIs** — distinct from the per-task-quality lens that dominates [[2026-04-28-anand-wu-genai-playbook|Anand-Wu]]'s 2×2 deployment framework. Warren's contribution: throughput and cycle-time *are* the augmentation success-metric in the services-vendor category, not a secondary operational concern.

**(b) Variance is the existential problem.** *"By variance, I mean non-uniform outputs from your actual service. Customers will fire you for variance faster than they will fire you for being a bit slower or a bit more expensive than the incumbents. They need to trust the output. Inconsistency destroys trust, which causes churn."* The wiki's clearest single-source statement that **variance-not-cost-not-speed** is the customer-firing trigger in AI-services augmentation. Convergent with [[2026-03-20-huggingface-agentic-evaluations-workshop|Narayanan / Princeton]]'s *reliability-as-the-gating-dimension* framing — Warren applies the same principle at the *service-delivery customer-relationship* layer rather than the *release-decision* layer.

**(c) Humans-in-the-loop should scale nonlinearly with revenue.** *"If revenue scales just in line with the number of humans you add, you'll have major problems. The humans in the loop also need to enjoy the software. They are your users."* The wiki's clearest single-source articulation of the *augmentation-pole-requires-superlinear-revenue-per-human-hour* economic test for AI-services vendors. Convergent with the prior §16 *HubSpot redeployment-of-ten + IBM redesign-entry-level-roles* framing applied at vendor-product-design altitude rather than at HR-redeployment altitude — same principle (augmentation works when the savings get reinvested), different operational layer.

**(d) Pilot-is-the-product, then automate the process.** *"It's okay to do things that don't scale at the very beginning, but eventually you really do need to scale. Automating the process is the product."* The augmentation-to-automation transition stated as an **operational sequencing rule** — pilot with humans-in-the-loop to learn the workflow, then progressively automate the process as the product matures. Convergent with [[2026-03-20-huggingface-agentic-evaluations-workshop|Narayanan]]'s *augmentation-to-automation-transition-follows-reliability-improvements-per-task-class* framing — Warren supplies the founder-altitude operational sequencing for the same transition.

Pair with §16 (Giles HubSpot + IBM) and §17 (Peron radiology) — the three sections together form the wiki's **role-redesign + vendor-product-design** cluster on the augmentation pole, complementing the prior task-level (Anand-Wu, MITTRI/Cisco, Anthropic Economic Index) and firm-boundary ([[2026-05-05-nishar-nohria-end-of-one-size-fits-all|Nishar-Nohria]]) layers.

### 19. The *task vs job* analytical lever ([[2026-05-31-benedict-evans-rational-conversation-on-where-ai-is-actually-going|Evans / Lenny's Podcast May 2026]])

[[2026-05-31-benedict-evans-rational-conversation-on-where-ai-is-actually-going|Evans (May 2026)]] poses the cleanest **independent-analyst-altitude restatement** of the automation/augmentation question: *"What is the hard part of the job? Is the hard part of the job writing the code line by line? Is the hard part of the job making the PowerPoint? Or is the hard part of the job something else? Is it the task or the job?"* The McKinsey-deck worked example: a Claude-Code-generated McKinsey deck is *"a bunch of dog crap. That's not what you'd get from McKinsey. But even if it was, that's not what you paid them for. What you actually pay Bain to do is to go and walk all over your enterprise, your company, and work out, yes, but why is it that you didn't do that? And how do the politics of this work? And what do you actually need to do?"* Same argument applied to Amazon (*"Amazon does is get you the SKU, but knowing what SKU you want is another job"*) and software (*"Claude code can write you the code, but what code do you want? It can make you the features, sure, but what features do you want? Who's your customer?"*).

The *task vs job* framing is the **analytical alternative** to percentage-of-job decomposition that Evans rejects (see [[jagged-frontier]] §"Methodological critique of percentage-of-job decomposition" for the negative-space argument): instead of asking *"X% of your work is automatable"*, ask *"which task is the value-creating one, and which is the means?"* The McKinsey deck is the task; walking the enterprise is the job — automating the task without doing the job replaces the artefact and removes none of the value.

Convergent with the Anand-Wu task-quadrant grid (which already asks *which tasks belong in which deployment quadrant*) and with the Forsgren & Macvean *delegate tasks, not judgment* boundary marker. Evans's contribution is the **rhetorical compression**: the task-vs-job question is the same as *what are people actually hiring you for?* — a useful customer-substitution test for any automation deployment.

### 17. The MGI structural framework: 7 occupation archetypes + 65/35 nonphysical/physical work-hour split + 44/13 agent/robot capacity split ([[2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships|Yee et al. / MGI 2025]])

[[2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships|MGI's Agents, Robots, and Us (November 2025)]] supplies the wiki's **most structural and panoramic anchor** on the automation-vs-augmentation cut. Four substantive additions to this concept:

**(a) The 65%/35% nonphysical/physical work-hour split** — the structural substrate for the agent/robot framing. *Two-thirds of US work hours require only nonphysical capabilities* (agent territory; ~$2.26T of the $2.9T economic-value claim) → automation through cognitive AI; *one-third require physical capabilities* (robot territory; ~$0.67T) → automation through embodied AI. The agents-vs-robots cut is therefore **not a deployment-style choice but a capability-substrate choice** rooted in the nature of the work activities themselves.

**(b) Technical automation potential by capacity split** — at current AI capabilities, **agents could perform 44% of US work hours** and **robots could perform 13%**. Together: **57% technical automation potential**. The remaining 43% breaks down as 21% nonphysical-only (requires real-time social/emotional awareness) + 22% physical-only (requires fine motor + situational awareness AI cannot yet replicate). The four-quadrant decomposition (Exhibit 2) is the wiki's most granular *technical-automation-potential* taxonomy.

**(c) The seven occupation archetypes** — `wiki/concepts/automation-vs-augmentation` now has a structural occupation-distribution frame:

| Archetype | Workforce share | Avg pay | Examples |
|---|---:|---:|---|
| People-centric (least automatable) | 34% | $71k | Registered nurses, psychologists, firefighters |
| People-agent | 21% | $74k | Sales reps, secondary school teachers, HR specialists |
| Agent-centric (most automatable cognitive) | 30% | $70k | Accountants, software developers, lawyers |
| People-robot | <1% | $54k | Insulation workers, drywall + ceiling-tile installers |
| Robot-centric (most automatable physical) | 8% | $42k | Stockers + order fillers, welders, cooks |
| People-agent-robot | 5% | $60k | Receptionists, medical assistants, correctional officers |
| Agent-robot | 2% | $49k | Machine setters, bakers, library assistants |

The **agent-centric quadrant** (30% of workforce, $70k avg pay) is the *wage-premium-at-risk* segment — knowledge-work occupations whose cognitive tasks are 55%+ technically-automatable. The **people-centric quadrant** (34%, $71k avg pay) is the *physical-and-interpersonal-protected* segment whose tasks current AI cannot replicate. The bimodal distribution puts the automation-vs-augmentation cut at the *occupation level*, not the firm/role level — informative against [[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua's task-level jagged frontier]].

**(d) The 72% shared-skills finding** — even when occupations are clearly automatable or not, **72% of the underlying skills are required for both automatable and non-automatable work activities**. Only 11% of skills are required for people-led work only; only 17% for AI-led work only. This is the **skill-level decoupling** from the occupation-level archetype distribution: an accountant (agent-centric occupation) and a nurse (people-centric occupation) share most of the same skills — communication, problem-solving, detail orientation — they just apply them in different mixes of automatable / non-automatable activities. The implication: **automation reshapes how skills are applied, not which skills are valuable.**

The MGI framework joins the wiki's existing automation-vs-augmentation anchors — [[2026-04-28-anand-wu-genai-playbook|Anand-Wu]] (strategic deployment), [[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]] (task design), [[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson]] (labor consequences), [[2026-04-28-anthropic-economic-index-q4-2025|Anthropic Economic Index]] (Claude.ai usage data) — as the **structural-modeling** layer that the others triangulate empirically. MGI alone gives the wiki the *occupation-level prospective distribution* of where people, agents, and robots will be by 2030.

### 20. The augmentation case, measured and prescribed: GDPval + Argenti (Oct 2025 / June 2026)

Two sources land the augmentation thesis from opposite ends — one empirical, one prescriptive:

- **Measured** — [[2025-10-05-patwardhan-et-al-openai-gdpval|GDPval (OpenAI)]] shows that **pairing frontier models with expert human oversight is cheaper and faster than unaided experts**. Under a "try the model, fix it yourself if unsatisfactory" workflow, model assistance saved the expert both time and money — even though the best model alone reached only 47.6% wins-or-ties. This is the cleanest empirical statement in the wiki that the *augmentation* configuration (human + model) dominates either the pure-human or pure-model configuration on real economic deliverables.
- **Prescribed** — [[2026-06-12-argenti-hbr-thrive-alongside-ai-mindset-not-skillset|Argenti (Goldman Sachs CIO, HBR)]] names the human-side adaptation augmentation demands: the shift from **operator to supervisor/mentor** ("the new 100%"). The value-add moves from producing every deliverable to giving clear instructions, applying judgement, and ensuring systemic controls so agents execute safely. *"An agentic future requires everyone to turn into a manager of sorts."* This is the role-redesign correlate of the [[2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs|Giles/WP]] operator→orchestrator finding, here from a first-party CIO vantage.

Together they bracket the augmentation deployment model: GDPval shows it *works economically*; Argenti specifies the *mindset and role redesign* that lets an organization capture it.

### 21. *Combination not replacement* (practitioner chorus) + *orchestrator not builder* (AWS): the June-2026 leadership consensus

The 11–12 June 2026 video batch lands the augmentation framing at two altitudes — a CIO-practitioner chorus and AWS-vendor strategy:

- **Combination, not replacement ([[2026-06-11-mit-smr-agentic-ai-what-leaders-wish-they-knew-sooner|MIT SMR / CIO Symposium]]).** Five of the eleven leaders independently reach the augmentation conclusion: **Keri Pearlson** — design "the new job as the combination… the marriage of agents and of people," each doing what they do best (agents sort/summarise data; people do subtle one-on-one communication); **Meghna Shah** — "collaborators, not competitors," ask "*which new job can we now do*" given orchestration of "70 processes at the same time"; **Vanessa Escrivá García** — "humans design the process and decide… AI implements"; **Max Chan** — humans "elevate themselves" while training AI to take the lower-level work. This is the wiki's densest single-source convergence on *augmentation-as-job-redesign* — and notably a *practitioner* convergence, not a consultant framework.
- **Orchestrator, not builder ([[2026-06-12-aws-leaders-guide-advanced-team-structures-agentic-world|Brovich / AWS Sydney]]).** The talent half: the valuable human shifts from *building fastest* to **orchestrating fastest** — point an agent at a problem, evaluate output, steer the iteration, know when to overrule. Evidence: Anthropic's Build-with-Claude hackathon top-three finishers were **non-developers** (a lawyer, a cardiologist) beating 13,000 entrants — domain-expert-with-steering-hands beats professional-builder. This is the same builders→orchestrators role-shift already on the [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen page]], now corroborated by a second AWS strategist.

The two together restate the page's core: the unit of value is **neither pure-human nor pure-agent but the orchestrated combination** — and the scarce human skill is steering/judgement, not execution.

### 22. The automation/augmentation split as a *measurement weight* ([[2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai|Massenkoff & McCrory / Anthropic, March 2026]])

The Anthropic *observed-exposure* report makes the distinction this page tracks into a **quantitative weighting**, not just a conceptual cut. Its displacement-risk measure combines theoretical LLM capability with real-world usage **weighting automated (rather than augmentative) and work-related uses more heavily** — i.e. an occupation whose AI usage is mostly *augmentative* is scored as *less* at-risk than one with the same raw usage that skews *automated*. This is the wiki's first source to operationalise *automation-vs-augmentation as the variable that converts "exposure" into "displacement risk"* — empirical validation that the distinction is load-bearing for labor outcomes, not merely descriptive. (The downstream finding — no systematic unemployment effect yet, a slight young-hiring slowdown — lives on [[ai-employment-effects]].)

### 23. The missing second axis: *demand expandability* (Jevons) ([[2026-04-03-bcg-emerson-kropp-ai-will-reshape-more-jobs-than-it-replaces|BCG / Emerson, Kropp et al. 2026]])

The wiki's automation/augmentation 2×2s (Anand-Wu's cost×knowledge; the Ask→Assist→Automate ladder) hold the *deployment* decision but miss the *employment* consequence. BCG supplies the missing axis: **substitution-vs-augmentation × demand expandability.** Whether task automation reduces headcount depends not only on *can the workflow be bifurcated* (substitution) but on *what happens to demand when unit cost falls* — the **Jevons Paradox** applied to labor:

|  | **Expandable demand** | **Bounded demand** |
|---|---|---|
| **Augmentation** (human judgment woven through) | **Amplified** — employment stable/grows, wage inflation (software engineering, advisory law) | **Rebalanced** — headcount steady, roles redesigned, upskilling essential (content marketing, academic research) |
| **Substitution** (workflow bifurcatable) | **Divergent** — uneven; entry-level exposed, seniors persist (insurance sales, IT support) | **Substituted** — net job losses, wage pressure (call-center reps, some financial analysts) |

The worked contrast is **software engineer vs call-center rep**: identical "high task-automation" on the surface, opposite labor outcomes — because software has near-infinite unmet demand (more AI → more software built → headcount grew post-ChatGPT) while call-center volume is fixed by the customer base. This is the sharpest correction on the page to the naive *"automatable tasks = lost jobs"* inference: the augmentation/substitution cut sets *direction*, but **demand expandability sets magnitude**. The full six-segment taxonomy and the 50–55%-reshaped / 10–15%-eliminated split live on [[ai-employment-effects]].

### 24. *The bottleneck moves to judgement* + *doubling down on human* (Ng & Mollick, June 2026)

Two June-2026 interviews restate the augmentation pole from the practitioner and the social-science chairs:

- **[[2026-06-17-ng-langchain-interrupt-future-of-ai-agents|Ng / LangChain Interrupt]] — the bottleneck relocates *to* the augmentation work.** Ng's *product-management bottleneck becomes an everything-bottleneck* makes the augmentation cut concrete at the team level: when agents do execution (the automation leg), the binding constraint becomes *deciding what to build, scoping, customer feedback, marketing, legal* — the human-judgement work. His **small teams of high-context, empowered generalists** are an org pattern for keeping humans on judgement while agents execute — the same *delegate tasks, not judgment* boundary the [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean]] and [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen]] entries draw.
- **[[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Mollick / A Bit of Optimism]] — *doubling down on human* as the prescriptive augmentation stance.** Mollick argues raw productivity gains just yield "100× more PowerPoint" unless the work-product is rethought, and that the dangerous default ("fire everyone, profits go up") is the wrong reading; the leverage is showing how **augmentation makes humans thrive**. He sharpens the human side of the pair: jobs shift their *weight* (the editor rises over the writer; the architect over the clean-coder), and the binding skill becomes **evaluation** of AI output (an expert capacity) — the augmentation pole's quality-side requirement, convergent with [[2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai|Storoni's]] gear-2 reframe and [[2026-06-12-argenti-hbr-thrive-alongside-ai-mindset-not-skillset|Argenti's]] *everyone becomes a manager*.

Per the [Lifecycle rules](../../CLAUDE.md#lifecycle) these two practitioner/popularisation sources do not lift the concept's confidence past its 0.95 ceiling; they reinforce the augmentation-pole-is-judgement-work consensus from the founder/educator vantages.

### 25. *Redeploy, don't cut* + support-automation: the Snowflake CEO worked example ([[2026-06-18-ramaswamy-mckinsey-every-company-software-company|Ramaswamy / McKinsey Podcast 2026]])

[[2026-06-18-ramaswamy-mckinsey-every-company-software-company|Ramaswamy]] (CEO, Snowflake) supplies a clean CEO-altitude instance of the **augmentation-works-when-savings-are-reinvested** rule (§16 HubSpot/IBM):

- **Redeploy, not reduce.** When AI made a dedicated **demo team** unnecessary (every account exec now makes their own demo), the team was **moved into other roles**, not cut. Kutcher's reframe — endorsed — is the page's augmentation thesis verbatim: not "fewer developers" but "more code → grow the value proposition at an outpaced rate" + filling roles previously left open. *"That's absolutely the first option."* Ramaswamy is candid about the other side: some staff "struggle to adopt," and it shows up in performance management.
- **Support automation as a "surefire-hit" automation case.** Snowflake's self-built support system (six weeks on Cortex Code) left "support queues pretty much empty," and the SRE team automated 4-day Kubernetes-log investigations — a concrete *automation-leg* deployment (the agent handles the volume; humans handle the long tail), paired with the *augmentation-leg* redeployment above. Together they are the same firm running both legs of the cut simultaneously — and reinvesting the freed capacity toward growth rather than headcount reduction.

### 26. *Humans steer, agents execute* → the glide toward "more headless" ([[2026-06-19-lopopolo-ai-native-devcon-harness-engineering|Lopopolo / AI Native DevCon 2026]])

[[2026-06-19-lopopolo-ai-native-devcon-harness-engineering|Lopopolo]] (OpenAI; coiner of *harness engineering*) frames the cut at the engineering-workflow grain: the human's scarce resource is **synchronous attention**, so the discipline is to **remove the human from the loop wherever a guardrail can do the steering** — *"get to a world where we're more and more headless, less human-interrupt-dependent, and able to trust the agent to do more and more complex things."* This is the **augmentation→automation glide** (Narayanan's *transition-follows-reliability* and Beutler's Ask→Assist→Automate ladder) stated as a feedback-capture loop: every human interruption / review comment / failed build is a *signal that context was missing*, slurped up and "dreamed over" nightly so the next run needs less human steering. The boundary he keeps on the human side is **judgment at review** (the agent "must convince me to merge") and the **group-tech-lead** altitude (invariants/interfaces, not keystrokes) — the same *delegate-tasks-not-judgment* line as [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean]] / [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen]], here with an explicit mechanism for *moving the boundary rightward over time*.

## The four-source convergence on the distinction

Four wiki sources, with distinct vocabularies and methodologies, all draw essentially the same conceptual cut:

| Source | Distinction | Vocabulary |
|---|---|---|
| [[2026-04-28-ai-index-report-2025\|AI Index 2025]] | Productivity studies on augmentation; no clean automation split | "AI use" (binary) |
| [[2026-04-28-anand-wu-genai-playbook\|Anand-Wu]] | "No regrets zone" (automation) vs. other three quadrants (augmentation) | "Cost of errors × type of knowledge" |
| [[2026-04-28-mittri-cisco-ai-enabled-enterprise\|MITTRI/Cisco]] | "Replace vs. give agency with oversight" | "Chatbot → agent → multi-agent" progression |
| [[2026-04-28-brynjolfsson-canaries-coal-mine\|Brynjolfsson et al. 2025]] | Automative vs. augmentative use (Anthropic Economic Index) | "Substitute vs. complement for labor" |
| [[2026-04-28-anthropic-economic-index-q4-2025\|Anthropic Economic Index, 4th report]] | Longitudinal Claude.ai split (52% augmentation / 45% automation in Nov 2025) | "Directive / Feedback Loop / Task Iteration / Learning / Validation" |
| [[2026-05-07-anthropic-economic-index-5-learning-curves\|Anthropic Economic Index, 5th report]] | Stable Claude.ai split through Feb 2026 (53/45); emergent API automation clusters (sales, trading, coding harnesses) where automation rose sharply at the surface where it matters for enterprise spend | "Surface- and cluster-specific automation"; "skill-biased technological change" |
| [[2026-05-07-ransbotham-augmented-learners\|Ransbotham et al. 2024]] (MIT SMR × BCG, 8th annual) | Augmentation reframed as *learning-augmentation*: 15% Augmented Learners combine high org-learning + high AI-specific-learning capability; 1.6× uncertainty management; 1.4× revenue benefits; 1.9× long-term-project investment; 2.4× high-risk investment | "Augmented Learners" (organizational-level construct, not task-level) |
| [[2026-05-07-kiron-schrage-compound-benefits\|Kiron & Schrage 2026]] | The expert-as-evaluator argument: AI compresses *implementation* but cannot compress *formation of expertise*. Augmentation is operationalized as **verification → evaluation → learning capture**; without all three, orgs *consume* (deplete) rather than *compound* AI value | "Compound benefits"; "return on iteration"; "verification masquerading as evaluation" |
| [[2026-04-28-dellacqua-jagged-technological-frontier\|Dell'Acqua et al. 2026 (Jagged Frontier)]] | Per-task AI fit determines whether AI augments or harms; introduces "jagged frontier" | "Inside the frontier" (augmentation works) vs. "outside the frontier" (AI degrades performance) |
| [[2026-04-29-boussioux-crowdless-future\|Boussioux et al. 2024 (Crowdless Future)]] | Augmentation pattern is fine-grained: *independent* search (multi-instance) vs *differentiated* search (single-instance with iterative diversification prompts); per-dimension trade-off (HC higher novelty; HAI higher value/quality) | "Independent search" vs. "differentiated search"; "AI-in-the-loop" |
| [[2026-05-02-dutt-chatterji-ai-experimentation-to-transformation\|Dutt et al. 2026 (Bain/OpenAI HBR)]] | Two failure modes when augmentation is shallow: *offering lock-in* (AI optimizes existing offerings) and *process lock-in* (AI automates current processes without redesigning them). Successful firms "reinvent the business" instead, with 10–25% EBITDA gains | "Offering lock-in" vs. "process lock-in"; "improve the task" vs. "reinvent the business"; [[micro-productivity-trap]] |
| [[2026-05-05-nishar-nohria-end-of-one-size-fits-all\|Nishar & Nohria 2026 (HBR)]] | Firm-boundary 4-model decision: **Build** (deep augmentation of distinctive workflows) ↔ **Compose** ↔ **Collaborate** ↔ **Buy Outcomes** (firm-level automation: vendor takes responsibility for the whole job, e.g. Adobe's outcome-based pricing). Choice is no longer cost-driven; it's a strategic decision about where differentiation lives. | "Build / Compose / Collaborate / Buy Outcomes"; "the boundary of the firm becomes a variable rather than a given" |
| [[2026-03-20-huggingface-agentic-evaluations-workshop\|Narayanan / Princeton @ HF Agentic Evals 2026]] | **Reliability as the gating dimension**. Automation deployments require a higher reliability threshold (10% failure rate on autonomous customer service = dead-on-arrival) than augmentation deployments (10% failure rate on coding-agent suggestions = still net-positive with human review). Capability and reliability are orthogonal; 12-sub-dimension reliability decomposition, most unsolved. | "Capability-reliability gap"; "release-decision threshold"; "automation tasks vs augmentation tasks" |
| [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer\|Forsgren & Macvean / Google I/O 2026]] | **The automation-trap warning** at the engineering-team layer + **"delegate tasks, not judgment"** as the boundary-marker for what humans keep under augmentation. *"Our top teams avoid the automation trap by establishing clear human baselines for their work and measuring verification overheads. To hill climb towards a win, we run experiments to find the tasks where the probability of success is highest. This allows us to keep human attention on the tasks we know agents can't yet perform, or where taste and judgement is really essential."* Engineering-leadership operationalisation of the augmentation pole — keep human attention on *judgement-bearing* work, delegate *task-execution* to agents. The talk also operationalises the **orchestrator-not-conductor** mental shift: *"a big mental model shift from being a Conductor of an individual agent to an Orchestrator of a system"* — multi-agent automation framed as augmentation-of-the-engineer's-judgement rather than agent-as-employee-replacement. Convergent with Narayanan's reliability-gating: the automation-trap-avoidance discipline is Narayanan's release-decision threshold applied per-task-class at fleet scale | "Avoid the automation trap"; "delegate tasks, not judgment"; "orchestrator of a system, not conductor of an individual agent" |
| [[2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai\|Storoni / HBR IdeaCast 2026]] | **The normative quality-over-quantity reframe** + **neuroscience mechanism for the augmentation pole**. *"The productivity of a company is no longer proportional to the quantity of output of its human workers, because the realm of quantity is being taken over by AI and technology. Humans now influence the productivity of their organization by the quality of their output."* Three-gear framework on the norepinephrine inverted-U curve: gear-2 is the cognitive state in which humans contribute the work AI cannot do; gear-3 reactive work is what AI does better and what gets automated next. Augmentation prescription becomes a **work-design** decision, not only a deployment decision: protect the gear-2 windows (chronobiology-aware schedules, focus blocks, intrinsic-motivation structures), let AI take the gear-3-reactive work. The wiki's first prescriptive voice from a neuroscience vantage on what the human side of the augmentation pair has to be doing | "Quality over quantity"; "three-gear framework"; "norepinephrine inverted-U"; "AI managers"; "work-design as augmentation prescription" |

When four independent sources arrive at the same cut from different angles (theory, strategy, vendor framing, and large-scale payroll data), the distinction is robust enough to be a load-bearing concept in the wiki.

## The Claude-channel customer-story cluster (Feb–May 2026)

A 2026 cluster of [[Anthropic|Anthropic]] Claude-channel customer-story videos supplies named-incumbent / named-platform practitioner anchors on both legs of the cut:

| Source | Pattern | Vantage |
|---|---|---|
| [[2026-02-18-lyft-customer-support-with-claude\|Lyft / Claude customer support (Feb 2026)]] | **Augment-and-reinvest-the-savings** — 87% resolution-time reduction; savings (*"millions of dollars"*) explicitly reinvested into upskilling agents (anti-burnout) plus a new high-touch programme (*Lyft Silver*). The 87% time saving did *not* translate into headcount reduction in this telling | named-incumbent contemporary practitioner anchor for the augmentation leg. Practitioner-side data point on the same phenomenon [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work\|Brynjolfsson, Li & Raymond (QJE 2025)]] measured at +15% RPH in a 2020–21 GPT-3 deployment — direction-of-effect consistent, scale of the practitioner-reported gain reinforces the QJE finding as a floor |
| [[2026-02-09-hubspot-customer-success-with-claude\|HubSpot / Claude customer success (Feb 2026)]] | **Augmentation as role-level scope expansion** — Claude turns a call transcript + knowledge-base articles into hospitality-revenue analysis the CSM then takes to the customer (*"that is something so far beyond my typical role as a CSM"*). Augmentation here *changes what the role does*, not just how fast it does it. Vendor-side 40% developer-productivity claim included as testimonial only | extension of the augmentation framing into customer success (not only customer support), with role-scope-expansion as the operational mechanism — complementary to [[2026-05-07-ransbotham-augmented-learners\|Ransbotham's augmented learners]] and [[2026-05-05-nishar-nohria-end-of-one-size-fits-all\|Nishar/Nohria's end of one-size-fits-all]] |
| [[2026-05-13-jha-emergent-democratizing-app-building-with-claude\|Emergent / Jha-Ryan interview (May 2026)]] | **Full automation, replacement-of-the-outside-vendor** — Emergent users are *not* augmenting an existing dev team; they're replacing the dev-shop alternative. CEO names the comparison: *"a $250,000 price point that they would have paid if they had gone and and hired a dev shop"*. The user class is SMBs / domain experts who *never had software at all* (Christy in Alaska shipping *Equ*). $100M ARR in 8 months; 7M users in 190 countries; 70–80% never wrote a line of code | the **automation leg at scale for non-developers**. Distinct from enterprise-internal automation (where staff is augmented or displaced) — this is *SMB-replacement-of-an-outside-vendor-relationship-they-could-not-previously-afford*. Adds a previously-missing third deployment pattern to the wiki's cut: augmentation-of-staff, automation-of-staff, and *automation-as-substitution-for-an-outside-services-spend* |

The Lyft / HubSpot / Emergent triple is the wiki's first cluster on the automation/augmentation cut drawn entirely from *2026 named-incumbent practitioner self-reports* rather than third-party studies or vendor-CEO predictions. The two short-form videos (Lyft, HubSpot) are promotional and should not be cited as load-bearing on their own; the Emergent interview is substantive and load-bearing.

## Cognitive coverage + the coding→knowledge-work arc ([[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella / Possible, June 2026]])

[[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella (June 2026)]] supplies a platform-CEO restatement of the augmentation pole plus a new human-side primitive:

- **The coding→knowledge-work transition arc.** IDE completion → chat → agent mode (assign small tasks, accept) → *"fire-and-forget"* (assign high-level intent, agent does the full PR, you accept). *"What is happening in coding will happen even in knowledge work."* The unit of value becomes the **human + AI-capital pairing** creating digital artifacts — *"just like knowledge work got created because of digital artifacts and human capital, the new one is AI capital and human capital working together."*
- **Cognitive coverage as the augmentation-pole human discipline.** A colleague's GitHub Copilot skill: *"just like test coverage, whenever an agent does work it creates a quiz so we humans learn what it did."* Nadella's framing — *"the expertise is always in abundance; it's your cognitive coverage of that expertise that's at a premium"* — is the augmentation-pole's answer to *what cognitive work the human side must do*: deductively understand and evaluate agent output. This sits alongside [[2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai|Storoni's]] gear-2 quality work and [[2026-06-12-argenti-hbr-thrive-alongside-ai-mindset-not-skillset|Argenti's]] operator→supervisor shift, and is the steerability-side complement to *don't-use-frontier-models-for-non-frontier-problems* token-efficiency (knowing *which* work to delegate at *which* model tier is itself the augmentation skill).

## The score→verify→fix loop generalises across domains ([[2026-06-22-grinstead-how-i-ai-mozilla-firefox-agentic-security-harness|Grinstead / How I AI, June 2026]])

[[2026-06-22-grinstead-how-i-ai-mozilla-firefox-agentic-security-harness|Grinstead (June 2026)]] anchors the augmentation pole in a production security workflow and names its transfer pattern. Agents do the *"relentless tedium"* of hypothesis-test-retry (*"our cognitive energy declines over time in a way agents don't"*) — the automation leg — while **humans review every fix** and the team adds judgment (*"this looks like a real issue, but we should check a few other places"*). *"We're pretty far from a web-browser-scale project being autonomously developed… we have requirements for people who write the code and review the code."* The transferable claim: the **score → verify → fix loop** (LLM judge prioritises → agent acts → verifier/guardrail checks → human ships) generalises beyond security to *"design quality, conversion rate, or tech debt"* — *"you have a performance benchmark, it gives a score, you tell the agent: make that number go down"* — a *"pattern repeated across many domains."* This is the augmentation cut executed as a reusable agentic-workflow shape, with the verifier/guardrail as the thing that keeps the agent from gaming the objective (the P95-latency-by-deleting-the-feature failure).

## "3x more with the same resources, never a catalyst for layoffs": a nonprofit's augmentation-first policy stance ([[2026-07-14-khan-academy-ceo-the-real-ai-opportunity-is-in-boring-industries-sal-khan|Khan / Silicon Valley Girl, July 2026]])

[[Khan Academy]] CEO **Sal Khan** states an explicit, budget-anchored **augmentation-first policy**, distinct from the wiki's mostly-empirical automation/augmentation evidence: *"Khan Academy is the budget of a large high school. If we could do three times more with the same resources, we will do three times more... that would never be the catalyst for layoffs."* The mechanism Khan names is specific to a resource-constrained nonprofit — demand for the mission (more students served, more content produced) is effectively unbounded relative to budget, so productivity gains convert to *more output* rather than *fewer workers*; Khan explicitly attributes any future layoffs to a philanthropy/earned-revenue shortfall, never to AI capability itself.

This sits in useful tension with the same source's **call-center example** — a VC portfolio company's Philippines-based BPO call center automated ~80% of its workforce with generative AI — which is squarely an *automation* deployment with no augmentation offset. Read together, Khan's testimony illustrates that the automation/augmentation choice is not fixed by the technology but by the **deployer's demand elasticity**: a mission-bounded-only-by-budget nonprofit has effectively infinite latent demand to absorb productivity gains as augmentation, while a cost-center BPO operation (fixed demand for call volume, no revenue upside to serving more calls) has no such absorption and defaults to automation/headcount reduction. This is a specific, named mechanism for *why* the same underlying capability gain produces opposite automation/augmentation outcomes depending on the deploying organization's economics — complementary to, not contradicting, the existing [[2026-04-28-ai-index-report-2025|AI Index]] equalizing-effect and [[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson]] displacement findings above.

## A third independent citation of "someone using AI will," echoed customer-side ([[2025-12-02-allen-brozovich-davis-aws-reinvent-advanced-team-structures|AWS re:Invent, December 2025]])

Scott Galloway's *"AI won't take your job, somebody using AI will"* is now cited across all three editions of the AWS Enterprise Strategy "advanced team structures" talk franchise ([[2025-12-02-allen-brozovich-davis-aws-reinvent-advanced-team-structures|re:Invent, Dec 2025]], [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|London, May 2026]], [[2026-06-12-aws-leaders-guide-advanced-team-structures-agentic-world|Sydney, Jun 2026]]). The re:Invent edition adds a **customer-side echo**: Danske Bank CTO Richard Davis counters employee resistance ("why should I be using something that can replace me?") with the same reframe verbatim — *"GenAI won't necessarily replace your role, but people using GenAI potentially will."* Amazon's own internal asymmetric-resource-allocation framework (same source; see [[enterprise-ai-adoption]]) is a structural companion: strategic-differentiated work stays overwhelmingly human-judgment-led (~25% AI at most) while business-compliant, routine work skews heavily toward automation — an organizational-design instance of calibrating the automation/augmentation choice by work type rather than applying it uniformly.

## Automate first or right-shore first — a sequencing decision, not a stance ([[2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services|Heimes & Peters / McKinsey Talks Operations, August 2026]])

Most sources on this page treat automate-versus-augment as a question about *what a given task should become*. The McKinsey GBS episode adds an **ordering** question that sits upstream of it: when work is going to be both relocated into a shared-services organisation and partly automated, which happens first?

- **Right-shore first** — migrate the work into GBS for talent, scale, standardisation and quick value capture, then apply AI to the now-standardised process. Suited to organisations "seeking to accelerate value capture."
- **Automate first** — "completely reimagining the process flow **before** migrating some of that work into GBS." Suited to organisations "thinking about building a long-term digital capability" in core strategic processes.

The panel refuses a general answer: "it's not one-size-fits-all. It's actually a little bit more **horses for courses**. Some parts of a process may benefit from moving to GBS first. Other parts of a process may benefit from automating first." Three factors decide it — existing capability and track record with AI, the impact expected and when it is needed, and the process type (procure-to-pay, order-to-cash and record-to-report differ in how readily AI can be applied). The observed split: green-field situations with low process maturity, urgency and "a lot of low-hanging fruit" still choose right-shore first; automate-first appears where the target is enterprise-value unlock (revenue leakage, price realisation, EBITDA basis points) rather than headcount or process cost.

The episode's second contribution is an **adoption lesson about how augmentation is sold**, from a lighthouse that failed on the human side. A company built "just an incredible technology" for customer order and account management that could infer the intent behind each call — "and they just really struggled to get the sales force to adopt it. I think there was a lot of fear." Peters's two conclusions: "the people side of the equation is as big or bigger than the technological side," and the *framing* determines adoption — "can you show them how this gets to better outcomes for both them and the client, versus can you just show them, oh well, we can divert 50% of the calls and therefore we've driven a lot of savings." The augmentation upside he found actually worked was **status, not speed**: reps resolving calls "that normally would have been escalated to somebody sort of above their level," which is "a more gratifying experience for the employee." That is a concrete instance of this page's recurring finding that augmentation framings survive contact with the workforce where substitution framings do not — here observed as a deployment failure and its repair rather than asserted as a principle.

## *"A terrible business strategy"* — imitation versus complementarity ([[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity|Brynjolfsson, August 2026]])

The page's cleanest statement of *why* complementarity beats substitution as a design goal, and it is an argument about product strategy rather than ethics:

> *"So many technologists are obsessed with making AI that imitates humans. Like Alan Turing said — the Turing test, the ultimate test of AI is if you can make an AI that you can't distinguish from a human, that perfectly imitates it. I think that's maybe kind of a cool concept, but **it's a terrible business strategy.** Instead, what you should be doing is having the AI focus on **what AI can do well and not what humans are already doing well** — and that's something that makes AI more of a **complement** rather than a substitute."*

He adds the observation that the two coexist **inside a single occupation**, using coding: "some of the routine tasks AI agents can do — but what's happening is the **senior coders now are finding themselves augmented.** They're able to do so much more. They are working with **fleets of agents**, not just one or two." That is a sharper unit of analysis than the page's occupation-level material: the automate/augment cut runs *through* jobs, and which side a given worker lands on depends on task mix rather than job title. [[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity|Hancock's]] related observation reframes who is exposed — augmentation talk clusters around front-office roles and automation talk around the back office, "and then if you start to layer on *who's* in the front office, who's in the back office, **it no longer looks like this wave of automation is coming for people with master's degrees. It looks like it's a different disruption pattern.**"

## Augmentation argued from competitive advantage rather than values ([[2026-07-30-hines-pierce-mckinsey-ai-physical-world-more-valuable|Hines-Pierce / McKinsey, July 2026]])

Most augmentation commitments on this page are stated as policy. [[2026-07-30-hines-pierce-mckinsey-ai-physical-world-more-valuable|Laura Hines-Pierce]] states hers as a claim about where her firm's moat is, which makes it a more robust datapoint:

> *"**Our focus is not about cost cutting. It's not about removing jobs. It's about how do we amplify our competitive advantage.** We see our competitive advantage as creating value in the physical world. We have people on the ground in 400 cities who know their city better than anyone else… and we want to use and leverage AI tools to **get them out from behind their computer and out in the real world** where they can create value."*

What she treats as non-substitutable is specific rather than sentimental: sourcing deals through local relationships ("that's not a replaceable technology"), on-site oversight of development, and occupant service that drives retention. The general form — AI democratises the digital layer, so differentiation migrates to whatever is physical, relational or locally situated — is the page's first statement of the augmentation case from the **built environment**, where the automation frontier is bounded by something other than model capability. Her stance on who comes along is notably unsentimental and worth recording alongside it: "**I've got to give everyone the opportunity** to learn… **but if they choose not to participate or choose not to learn, honestly I feel like that's on them.**"

## The strongest automation-side argument in the corpus, and its boundary condition ([[2026-08-14-blomfield-yc-building-structuring-ai-native-company|Blomfield / YC, August 2026]])

Most of this page's sources argue for augmentation, or for sequencing augmentation before automation. Blomfield argues the opposite as a matter of company design, and does so explicitly enough that the wiki should hold it as the automation pole of the debate rather than as another nuance.

His frame rejects the productivity-multiplier framing outright: *"previously AI is like make each person 20% more productive or 30% more productive. **What happens if we reimagine the company as a series of AI loops?**"* Augmentation, in his account, is what you get when the human remains the coordinator — *"you can do things like making engineers 20% more productive, you can add copilots for lawyers to make their existing workflows go a little better, you can ship more software with AI. But really, all of these things are dependent on humans being the coordinating mechanism."* The alternative is loop closure: *"if you can do this entire loop without a human, your product starts improving itself when you're sleeping."*

**The human is not removed but relocated**, which is what distinguishes this from a straightforward replacement argument. Quoting Dorsey: humans *"reach into places the model can't yet go. They sense things the model can't perceive. Intuition, opinionated direction, cultural context, trust dynamics, the feeling in a room… They make the calls a model shouldn't make on its own, especially ethical decisions, novel situations, and high-stakes moments where the cost of being wrong is existential. A world model that can't touch the real world is just a database."* Blomfield's gloss: humans are *"in the sales calls, visiting the client office to reassure people, to convince the CEO, to pitch the investor… but the humans are **no longer necessary to do the information routing**."*

The organisational consequence he draws is the sharpest claim: **no middle management**, because the layers existed to route information. What survives is the IC (*"coming to meetings with working prototypes, not decks"*) and the DRI (*"a single person whose head is on the block"*).

**Three limits the page should carry alongside it.**

1. **His evidence base is early-stage greenfield startups** advised by his own firm — small enough that the management layers he proposes eliminating do not yet exist. He says as much: *"this is by the way easier when you're starting out."* That is a much weaker test than an incumbent removing layers.
2. **No failure modes are described anywhere in the talk** — no automerged bad PR, no loop that regressed, no company that tried it and reverted. The absence is conspicuous given his position that quality gates should usually not be human.
3. **He states the epistemic status himself**: *"no one knows how to do this… this is very theoretical… if anyone tells you they've got it all figured out, they are probably lying."*

Read against [[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity|Brynjolfsson's]] *"imitation is a terrible business strategy"* argument above, the two are less opposed than they look: Brynjolfsson argues against building AI that copies what humans do, and Blomfield's loops are not human-imitating — they are doing something (continuous overnight hill-climbing) that no human organisation could do. The genuine disagreement on this page is between Blomfield and the human-in-the-loop consensus, and it is recorded on [[agent-harness]].

## Debates and supersession

- **Is the cut binary or continuous?** Anthropic's Economic Index allows occupations to be classified as primarily-automative, primarily-augmentative, or mixed. In practice many AI uses sit on a continuum (e.g., a code assistant is augmentative when used for completion, automative when used for issue resolution). The dichotomy is useful for analysis but not always clean in the wild.
- **Does augmentation reliably *not* displace labor?** [[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson 2025]]'s Fact 3 finds no displacement in augmentative uses *for young workers*. But long-run effects (productivity J-curve, demand elasticity, eventual task automation) might cause augmentative deployments to slide toward automation over time.
- **Augmentation can still concentrate gains.** The "equalizing effect" in [[2026-04-28-ai-index-report-2025|AI Index 2025]]'s productivity studies is at the worker level *within* a role. At the firm level, augmentation may still let the firm produce more with fewer workers — meaning the *individuals* who keep their jobs gain, but the *people who would have been hired* don't.
- **The cut is observable now via Claude conversations.** The Anthropic Economic Index methodology — sampling millions of Claude conversations and classifying each as automative/augmentative/none — is a novel measurement instrument. Its reliability depends on Claude's user base being representative of LLM usage broadly. Cross-validation with other LLM telemetry would strengthen the methodology.
- **Does the equalizing effect generalize beyond scripted/entry-level work?** [[2026-06-17-priest-atlantic-pwc-ai-agents-changing-business|Priest (PwC, June 2026)]] reports the opposite pattern from the customer-support equalizing effect above: across coding and (anecdotally) music-making, "the best talent gets the most from AI" despite equal platform access — top performers, not low-skill ones, extract disproportionate value. Not a direct head-to-head contradiction — Brynjolfsson's Cui data is a controlled RCT in a scripted, low-complexity customer-support task, while Priest's claim is anecdotal practitioner testimony (sponsored content, no linked methodology) about open-ended, high-complexity creative/technical work — but it's a live open question whether the equalizing effect is specific to low-complexity, high-guardrail task settings and inverts once task complexity and creative judgment rise. Watch for a controlled study on high-complexity task types to resolve this.
- **The augmentation half of Canaries Fact 3 has weakened (added 2026-11-04).** In the paper, the most augmentation-heavy quintile showed the fastest employment growth for young workers. In the [[2026-10-21-stanford-del-canaries-dashboard|Canaries Dashboard]] at September 2026 that quintile stands at 90.2 for ages 22–25 (November 2022 = 100), close to the most automation-heavy quintile at 89.1. The dashboard says only that the augmentation ratio shows *"no clear relationship."* The cell is small (0.59% of sample employment) and the sample has rolled forward since the paper. The automation half holds. The contrast is no longer *automation displaces, augmentation grows*; it is *automation displaces, augmentation is not clearly protective*.

## Related concepts

- [[ai-employment-effects]] — the labor-market consequences of the automation/augmentation choice
- [[enterprise-ai-adoption]] — the organizational decision-making layer
- [[ai-agents]] — agents are concentrated on the automation side of the cut
- [[generative-ai]] — the technology underlying both modes
- [[responsible-ai]] — labor displacement is an under-attended RAI concern

## Where the coding evidence sits (added 2026-08-30)

[[ai-coding-productivity-evidence]] collects the 2025–26 randomised and population data. The short version: augmentation's measured effect on individual developers is **positive on average and negative for experts on familiar code**, and the aggregate signal ([[2025-09-23-dora-2025-state-of-ai-assisted-software-development|DORA]]) is that **throughput rose while delivery stability did not**. The fully-automated end of the spectrum is described by [[agent-fleet-management]] — and its most experienced practitioner argues the automation ceiling is judgement, not capability: *"we're nowhere near any frontier model having the intelligence to know what to ship."*

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "automation") OR contains(tags, "augmentation")
SORT file.name ASC
```

## The authors' own conclusion: collaboration, not substitution — and an open question about whether it helps (added 2026-09-09)

[[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark|Allen & McDonald (*Strategy Science*, 2026)]] measure LLMs making strategic decisions **unaided**, which is the automation end of this page's spectrum — and having done so, land firmly on the augmentation side.

Their reasoning is worth keeping because it is about capability gaps rather than preference: current systems *"lack physicality, social presence, agency, and long-term task management, making them ill suited for real-world strategic automation,"* so *"in practice, applications will take the form of human–AI collaboration rather than full substitution."* Their managerial framing is likewise conditional — some models can now *"augment decisions involving technology or market transitions, allocation of scarce R&D budgets across competing opportunities, and the balance between exploitation and exploration"* — but they name the caveat in the same breath: current frontier models are *"rigid and risk averse, consistently favoring investment in the core business while avoiding emerging technologies,"* and *"any individual model may carry unknown risks."*

**The open question they raise is the one this page most needs answered**, and they are honest that they cannot answer it: *"Would a current frontier model such as GPT-5 perform more effectively when guided by a skilled strategist providing well-framed prompts, or would it simply replicate the same failure modes it displays when used alone?"*

There is a partial and discouraging clue in their own prompt experiment. Told explicitly to attend to the emerging technology, the frontier models improved only **marginally** — so a skilled human's steer moved them less than one would hope. And the same intervention made the *best* model significantly **worse**: o3-mini overcommitted, sacrificed core profitability and was fired earlier. That is a warning against the comfortable assumption that augmentation is strictly safer than automation. Steering is itself an intervention with a failure mode, and on this evidence **the right amount of instruction is model-dependent** — which makes a general augmentation practice harder to write down than the framing usually implies.

Their suggested hedge is ensembles or triangulation across models rather than reliance on any single one.

## Which half AI cannot copy — a formal answer, and an experimental one (added 2026-09-15)

This page's augmentation literature is mostly about *how much* AI helps. Two 2026 sources instead try to say *which part of the job it substitutes for*, and they converge on the same split from unrelated methods.

**The model.** [[2026-01-20-yuan-aseri-ramasubbu-backfiring-ai-deployment-workplace|Yuan, Aseri & Ramasubbu]] build their entire result on the assumption that AI transfers **tangible ("hard") skill** — the technical capability a system can observe, codify and redistribute — while leaving **intangible skill** (communication, coordination, bridging) untouched. The consequence is a specific and falsifiable prediction about winners: the employee who gains is **low-technical, high-interpersonal**, because *"as AI evens out the differences in tangible skills, those who are strong in intangible skills emerge as the more competitive employees."* Their software-engineering illustration is that writing code, debugging and querying data stop conferring rank, while bridging technical teams and end-users becomes *"a critical, non-automatable skill."*

**The experiment.** [[2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork|Dell'Acqua et al.]] decompose the innovation process and find AI *"primarily enhances the quality of generated ideas, shifting the distribution of creative output upward, whereas human judgment retains value in evaluative selection."* Generation is substitutable; selection is not.

**Where they agree and where they don't.** Both locate an automatable half and a durable half, and both put judgment/coordination on the durable side — consistent with [[durable-skills]]. But the model's assumption is asserted by definition and is increasingly arguable: a growing share of what this corpus documents AI actually doing (drafting a difficult message, preparing a negotiation, summarising a meeting for someone absent) is precisely the *intangible* half. If AI transfers soft skill too, Yuan et al.'s predictions invert. The augmentation/automation line may be moving in the opposite direction from the one their model assumes, and nothing here settles it.

## The determinism fallacy named, and role compression as the shape of the residual (added 2026-09-15)

[[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|Sundararajan / WEF Radio Davos, September 2026]] supplies this page's cleanest statement of the gap between *capability* and *deployment* — the distinction the whole page rests on, usually argued rather than named:

> *"Just because AI can do what a human does, or a machine can do what a human does, doesn't mean that it will instantly start to do it in the place of the humans. **That's the fallacy of technological determinism** — that just because a machine can do it, it will immediately."*

His conclusion from it is a claim about pace, in an unusual metaphor: *"I think that we've got some time. There are lots of other factors that make this transition more **viscous**."* This is the same wedge [[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity|Brynjolfsson]] drives between what a model can do and what a firm should have it do, arrived at from labour economics rather than from deployment practice.

**Role compression** is his term for what augmentation leaves behind. Where tasks are delegated, *"the set of things that the human does shifts to **verification, problem formulation, certain kinds of judgment, certain kinds of accountability**"* — and he expects it *"perhaps in western economies as well, but more so in Asian economies,"* where labour shortage makes delegation more attractive. The historical frame he puts it in is the one this page's automation side usually gets: *"100 years ago, muscle got automated. There was a certain kind of **deskilling** as well — the skilled machinist, the craft manufacturer, that kind of skill was put out of business by the machines and work became more routine. But there were other cognitive capabilities that started to command a premium."* See [[ai-deskilling]].

What makes the passage worth keeping is that he **refuses to close it**: *"we haven't put our finger on exactly what that bundle is, but verifying, being able to know when to trust the machine, what to delegate to the machine, how to exert the judgment that allows you to complement rather than be substituted by the machine — these will be the skills that the technological change will be biased in favor of."* The residual is named by function and left unspecified in content, which is more honest than most statements of it and less useful. [[durable-skills]] holds the measurement attempts.

## One firm doing both at once, and the line it drew between them (added 2026-09-16)

[[2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai|Maza / Kavak, August 2026]] is useful here because the same company ran the two strategies simultaneously and says why each got the treatment it did.

**Automation, to the point of replacing its own best people.** The design target was explicitly not assistance: *"by every dimension that matters — conversion, lifetime value, customer experience — our agents would outperform the best human we had ever hired."* The result claimed: agents handle **96% of customer interactions and 95% of transactions**, converting at **2.1×** the human sales team. The reasoning is a capability argument about what agents are structurally better at, not a cost argument: *"they're experts and they're infinitely patient and they know all your history and they can plan for the long term and they never get tired."*

**Augmentation, where the work is physical.** Kavak's ~800 mechanics were not a target for replacement: *"there's lots of dexterity and senses that's super hard to substitute."* They got a sidekick agent — Maza's analogy is *Ratatouille*, *"the mouse that's actually a chef collaborating with a human"* — which *"tells them how to inspect a car and gives them tips."* Reported effect: faster inspection and repair, cheaper, higher-quality cars, warranty claims down ~26%.

**The dividing line is capability, not consequence.** That is worth flagging, because much of this page's better material draws the line on *consequence* or *reversibility* — what a system may be allowed to do unsupervised. Kavak's line is simply **whether a body is required**. Everything cognitive was automated; everything physical was augmented. Whether that boundary holds as robotics improves is a question the source raises and does not answer — and [[2026-09-08-hatzius-gs-macro-impact-of-ai-gdp-productivity-jobs|Hatzius]], covering the same question at the aggregate, expects most exposed hours to return as time saved rather than jobs eliminated, which is the augmentation reading of the same phenomenon.

Caveat: self-reported figures with no stated baselines, on a venture-capital podcast. See [[Kavak]].


## Automating a coordination chain, not a task (added 2026-09-21)

[[2026-09-15-krishna-bain-winning-with-ai-era-of-experimentation-is-over|Krishna / IBM on Bain's Winning with AI, September 2026]]. IBM's employee verification letter (for a mortgage) used to pass from employee to manager to HR partner to an HR back office that looked up three or four systems: *"17 different human touch points."* An agent now handles it; the employee spends *"15 seconds."* The case is worth separating from task automation. No single task in the old chain was slow. The cost was in the handoffs, and the agent removes the chain rather than speeding up a link. Krishna generalises it to end-to-end processes such as quote-to-cash that cross a dozen systems and several functional silos.

## The consumer case against the 95%-as-good substitute (added 2026-09-28)

[[2026-08-18-dalton-michael-how-to-find-consumer-startup-ideas|Dalton + Michael, How to Find Consumer Startup Ideas (Aug 2026)]] make the automation-vs-augmentation argument from the consumer market. Dalton Caldwell: many consumer AI startups *"replace things being done with humans with like chatbots or voice agents"*, and the pitch is cost or time saved, *"not that it's 100x better"*. A *"95% as good version"* of a human service will not produce a large consumer company. Their alternative runs the other way: take the human-grade premium service the wealthy already get (private banker, travel fixer, private chef) and use AI to make it affordable for everyone. Michael Seibel: *"what AI allows is for infinite personalization."* It is an investors' brainstorm with no unit economics, but it places the line between automation and augmentation at whether the product beats the human service, not whether it replaces one.

## Temporary against compounding, and acceleration against expansion (added 2026-10-08)

Three October-2026 sources make the augmentation case at the level of the firm.

- **Two firms, one thought experiment.** [[2026-10-06-kropp-bcg-so-what-lessons-from-an-all-ai-company|Kropp (BCG X)]]: a firm that substitutes AI for labour gets *"a temporary cost advantage"*; a firm that keeps everyone and has each employee apply AI gets *"a compounding advantage"*, with faster innovation and more customers served per employee. His own test of full substitution, a company run entirely by agents, failed for lack of judgment about what to build (see [[agent-oversight-and-delegation]]).
- **The same contrast in payroll data.** [[2026-10-07-richardson-reuters-econ-world-ai-at-work|Richardson (ADP)]]: for older workers in exposed occupations, *"we're actually seeing AI… seem to increase employment. It's augmentative,"* and an efficiency play is something *"you can only do… once."*
- **Acceleration is the small part.** [[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Karunakaran (Stanford)]] splits value into *acceleration* (current tasks done faster) and *expansion* (harder tasks, new products), and says *"only like a small part of value comes through acceleration alone."* In his law-firm case, expansion (paralegals taking on legal research) happened only where the manager framed the tool as job enrichment. His lab experiments find a trade-off between productivity and meaning when AI is framed purely as a productivity tool.

All three are argument and illustration. Kropp's growth correlation across 107 companies is the nearest thing to evidence, and it measures token use, not augmentation. Confidence at the cap.

## Twilight factories (added 2026-10-11)

[[2026-10-09-mollick-hbr-how-ai-is-changing-strategy-four-skills|Mollick (HBR IdeaCast, Oct 2026)]] names the design alternative to a *software dark factory*, where no human writes or reads code (his example is StrongDM). A **twilight factory** is one in which *"the AI proactively reaches out to people and brings them in because they have variance and views … because their sign off [is] needed or because they find the work interesting."* His strategic argument is the differentiation one: automation is *"a well-worn playbook"*, but *"if you just move to automation, you're going to have the same [Claude]-based company everyone else does."* He also names the personal cost: work whose *"only job is verifying the results of AI content."*

## Capability Add (added 2026-10-17)

[[2026-07-27-george-wood-worklab-future-of-work-has-no-org-chart|Katy George (Microsoft) on WorkLab (July 2026)]] names the augmentation case **"Capability Add"**: AI that is *"not just doing the same process with the same outcomes that you did before… faster and better,"* but *"adding whole new capabilities in."* Her example is Microsoft's internal audit team. It found productivity savings, used partly to avoid replacing people lost to attrition and partly for wider audit coverage. *"But what they would say is far more valuable than that, is that because of AI, every internal audit now delivers proactive risk identification. And that's not something that human beings used to do and now we've… substituted AI for it. It's a new capability that AI has injected into the process."* Teams are asked where they should add decision analysis, scenario work and preventive quality thinking. It sits close to Karunakaran's *expansion* and Kropp's *compounding* firm (see *Temporary against compounding* above), from an operator rather than a researcher or consultant. One firm's description of itself, with no measures.

## Three task buckets, people before the model, and productivity reinvested (added 2026-10-25)

- **Three buckets, and a schism.** [[2026-03-31-roslansky-smith-tools-and-weapons-open-to-work|Roslansky (LinkedIn) on Tools and Weapons (Mar 2026)]]: tasks AI will automate, tasks it augments, and tasks *"so innately human or messy"* it will not do; moving work from the first two frees time for the third. Brad Smith names *"the emerging great debate"* in the industry: AI built to *"outperform humans at… most economically valuable work"* against AI built to *"empower people to do more."*
- **Where the person sits decides whether augmentation helps.** [[2026-10-20-beauchene-bcg-so-what-ai-strategy-more-than-rollout|Beauchene (BCG, The So What, Oct 2026)]]: in a fashion company's sales forecast, AI beat the planners. Letting experienced planners revise the AI's forecast *"destroyed the reliability… compared to AI alone"*; having them supply context up front, then leaving the AI to forecast, gave the best result. The same people, in a different place in the process.
- **Productivity as growth.** [[2026-10-20-egeriis-bain-winning-with-ai-danske-bank|Egeriis (Danske Bank) on Bain's Winning with AI (Oct 2026)]]: *"There is not a single thing that we're doing that doesn't impact growth and revenue."* Advisers' customer meetings rose from fewer than five to almost eight on average (*"not only AI"*), though the bank reports targets in cost terms because they are more credible to the market.

## Cyborgs, centaurs and self-automators; AI plus clinicians (added 2026-11-04)

- [[2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai|Lakhani on Silicon Valley Girl (Oct 2026)]]: three modes from the BCG experiment as positions on this page's spectrum: cyborgs solve problems jointly with the model, centaurs split tasks with it, self-automators hand it everything. *"If all you are is a meat interface to the silicon, what's your value?"* He still expects *"humans with AI"* for the foreseeable future.
- [[2026-07-14-keneally-bcg-so-what-llm-or-md-patient-journey|Keneally (BCG, The So What, Jul 2026)]]: AI can do supervised jobs on clinicians' behalf, such as applying simple algorithms to test results, so that clinicians' time goes to the relationship. *"Health is a human-to-human contact service,"* but much of what clinicians do is administration and gatekeeping.

## The automation ratio as a monthly labour indicator (added 2026-11-04)

The [[2026-10-21-stanford-del-canaries-dashboard|Canaries Dashboard]] keeps the [[Anthropic Economic Index]] split in its monthly update, grouping occupations by the share of their Claude usage that is automation (full delegation) or augmentation (collaboration). Ages 22–25, September 2026, November 2022 = 100:

| Usage share quintile | No usage | 1 (least) | 2 | 3 | 4 | 5 (most) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Automation ratio | 105.6 | 107.8 | 114.2 | 98.8 | 96.0 | **89.1** |
| Augmentation ratio | 105.6 | 98.5 | 91.7 | 102.0 | 101.2 | **90.2** |

The page: *"occupations with a higher share of automation in total usage see declines or more muted increases in the employment index,"* while *"there is no clear monotonic relationship"* for the augmentation share. *"Accordingly, the character of AI usage could shape the labor market effects of AI."* This is the cut on this page measured as a time series, nearly four years after ChatGPT. See the Debates entry above for how the augmentation side has moved since the paper.

## The distinction as a market-size input (added 2026-11-16)

[[2026-10-28-damodaran-anthropic-ipo-valuation|Damodaran's valuation of Anthropic (Oct 2026)]] puts this page's distinction first among the four questions that size the AI market: is AI *"just a tool or will it replace employees?"* His worst case, mass-market AI used as a tool, gives Anthropic an equity value of −$373 billion. In [[2026-11-03-damodaran-anthropic-valuation-feedback-loop|his follow-up]] the $1 trillion revenue target rests on a $5–10 trillion market, which needs *"more employee replacement than tools and customers being willing to pay high prices."*

## Due diligence in the quality-control zone, and staffing by organisation type (added 2026-11-16)

The Anand-Wu table above puts due diligence in the quality-control zone: AI produces, a human verifies. [[2026-11-16-pralong-mckinsey-strategy-room-gen-ai-outside-in-diligence|McKinsey's diligence episode (Nov 2026)]] describes that split in practice: Borton asks for every number to be paired with proof so the analyst can *"take the reviewer role, not the doer role,"* and Bundy says AI *"never… fully removes the analyst step"* but takes out the first four to five days. Covington ties the staffing effect to the kind of organisation. Lean private-equity teams get faster without a new staffing model, while IT services and outsourcing see *"a much higher degree of compression of those pyramids."* For an investor, going *"from five analysts to four"* is *"irrelevant"*; the return is in better pricing and deal choices.

## A smaller office, or a better one (added 2026-11-16)

[[2026-11-08-covington-slaney-mckinsey-strategy-room-agentic-transformation|Covington and Slaney (McKinsey, Nov 2026)]]: a four-person transformation office that spent 80% of its time on reporting built four agents, freed *"an entire individual's worth of time"*, and shrank while doing more of the value-adding work. Covington's reading: *"taking a small group and making it a little bit smaller doesn't really make a lot of money for your enterprise"*; the value is the same people spending their time on coaching, feedback and pushing for value, and *"No agent's going to do that."* The line the episode draws: agents for the grunt work, people for anything that talks to the business (*"Don't use your AI bots to talk to the business"*).

## AI100: complementarity as a grand challenge (added 2026-11-22)

SQ3 of the [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] carries the 2021 panel's overarching challenge, machines that cooperate seamlessly with humans, into economic terms. *"Ensuring that the outcome of AI development complements and enriches human activity, rather than displacing it, is now among the most consequential open problems in the field."* *"Racing against machines is a losing battle; we must race with the machine."* From the BCG and customer-support evidence it concludes that *"the critical variable is not AI capability per se but the design of human–AI interaction"*: how tasks are allocated, how trust is calibrated, how systems are integrated. In [[2026-11-19-wooldridge-stanford-hai-ai-goes-mainstream-ai100-seminar|Wooldridge's seminar]], Wooldridge applies this to software: AI *"is going to value not the brick layers but the architects."*

## Two cardinal sins, and operating leverage (added 2026-11-22)

[[2026-11-19-george-hrncirik-ignite-becoming-a-frontier-firm|Katy George at Microsoft Ignite (Nov 2026)]] restates the *Capability Add* argument above as two errors. The first is to *"automate a really bad process."* The second is to *"stop with automation. If that's all you get out of AI, you make your company a little smaller, maybe a little faster, but not better."* Microsoft finds *"more impact on the top line than we're finding even on the bottom line."* A slide names the combination **operating leverage**: *new output with higher strategic value* (revenue, innovation, customer and employee experiences) plus *output delivered faster, more efficiently, and with less error*. In supply chain, agents took work out of the process and also *"augmented the process with lots of new capability that only AI could bring."* The internal-audit example (proactive risk identification on every audit) is repeated from her WorkLab episode. It is the same speaker on the same company, now on a slide.

## CI + AI = CA (added 2026-11-22)

[[2026-09-16-microsoft-becoming-a-frontier-firm-second-edition|Microsoft's Frontier Playbook, second edition (Sept 2026)]] turns *Capability Add* into a formula. Continuous-improvement levers *eliminate* errors and rework, unused outputs, delays and queues, handoffs and context loss, and tool-switching. AI's Capability Add *adds* predictive and preventive quality intelligence, an expanded solution space, real-time sensemaking and parallel cognition, opportunity sensing and portfolio intelligence, attention and cognitive-load optimisation, and precision at the right level of abstraction. *"CI alone gives you a leaner version of your old company. CI + AI—the discipline to take waste out and the imagination to add capability in—compounds."* Its advice to leaders: *"Focus more on adding AI capability into workflows than on simply taking human capacity out."* Its third level of AI, *"human-led, agent-operated,"* *"requires a much bigger role-change for humans."* The source is the same company, and partly the same author, as the Capability Add section above.

## A coach on every call, and augmentation as a first horizon (added 2026-11-26)

- [[2026-08-26-westerman-mit-enterprise-ai-forum-making-ai-real|Westerman at the MIT Enterprise AI Forum (Apr 2026)]] describes Cresta's call-centre software. It *"whispers"* advice on the agent's screen, so *"every single worker has a coach on every single call."* He cites an unnamed randomised trial at *"a company that looks like Cresta"*: new workers quickly approached the best, satisfaction rose and turnover fell. *"You're not replacing these people, you're augmenting them."* The details match [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|Brynjolfsson, Li and Raymond]], whose design was a staggered rollout; the match is the wiki's inference.
- [[2026-11-24-price-mckinsey-talks-talent-employees-more-ready-for-ai|Price et al. on McKinsey Talks Talent (Nov 2026)]] uses the same split as a sequence. Its first horizon, enablement, is *"individual augmentation"*; the second is automation of existing workflows; the third is reinvention.

## A stand-in for labour, and a premium for the human part (added 2026-12-04)

[[2026-12-03-imas-deepmind-podcast-ai-jobs-future-of-economy|Imas (Google DeepMind: The Podcast, Dec 2026)]]: *"Technology has always been a complement to human labor… AI is kind of fundamentally different… it is a stand in for human labor, in many cases, a complete replacement."* Two qualifications follow. *"It still needs to be directed."* And part of many jobs may keep its value because a human does it. His own art study (no citation given) found a large willingness-to-pay gap for a one-copy human-made piece over an AI-made one, which narrowed when the human piece was reproduced 1,000 times. He calls the extension to service work a *"conjecture"*: a doctor's talk with the patient may stay human *"even if you automate everything else."*

## One model, two prompts: the answer or a hint (added 2026-12-04)

In [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al. (PNAS, 2025)]], the same model, GPT-4, was given to high-school maths students in two forms during practice. *GPT Base* was told to tutor the student and to *"follow the student's instructions carefully"*, and mostly handed over answers. *GPT Tutor*'s prompt carried the teacher's solution and hints, and an instruction that it *"should in no circumstances provide the student with the full solution."*
- **Practice, with the tool:** scores rose 48% with GPT Base and 127% with GPT Tutor.
- **Closed-book exam afterwards:** GPT Base students scored 17% lower than students who had practised without AI; GPT Tutor students scored the same.

For this page, the difference between automating the task (supplying the answer) and supporting the person doing it (a hint) was set in the prompt, not in the model. The authors' conclusion is addressed to deployers: *"decision-makers must be cautious about design choices underlying generative AI deployments to preserve skill learning and long-term productivity."* The guardrailed version took two part-time teachers to write problem by problem, a cost the paper calls *"labor-intensive"*.

## From augmentation to automation inside one trade (added 2026-12-09)

[[2026-12-09-uwv-impact-van-ai-op-beroepen|UWV's report on AI and Dutch occupations (Dec 2026)]] uses this page's two terms for a change over time in advertising and marketing. At first some occupations *"vooral te profiteren"* from algorithms that made them more efficient: *"Hier is vooral sprake van augmentation, met andere woorden een aanvulling van de menselijke capaciteit."* In recent years AI has reached the executing work on the creative side: *"Omdat AI daar kerntaken overneemt leidt dit veelal tot automation, waarbij werk wordt overgenomen en goeddeels verdwijnt. Waar voorheen een heel team nodig was, volstaat nu soms slechts 1 persoon."* WW claims for advertising and marketing specialists more than doubled after the end of 2022. In customer contact, the trade body KSF names the same pair as its two uses of AI: *"AI ter ondersteuning van de medewerker en AI ter ondersteuning van direct klantcontact."* The second takes standard questions away from staff. The first supports them on the complex ones that remain. Translators show a third form, *post-editing*: AI drafts the translation, and the translator edits it *"tegen gereduceerd tarief"*. The work stays with the person, but the pay falls.

## Employers' deployment split: growing roles augmented, declining roles automated (added 2026-12-12)

[[2026-12-01-wef-future-of-jobs-report-2027|Future of Jobs Report 2027]] asked employers how deeply AI will be deployed in each role by 2032 (Figure 5.11). Across roles, 40% are expected to be augmented: 15% at the level of tasks, 25% at the level of workflows. Another 38% are expected to be automated end to end: 22% with regular human oversight, 16% with limited human intervention. 16% say it is too early to tell. The split follows the job's trajectory. Growing roles lean to augmentation (44% against 35% automation), declining roles to automation (48% against 27%). The report's examples at the most autonomous end are software testers, accounting and payroll clerks, and web developers. The same employers expect AI productivity gains of at least 5% in 81% of growing roles and 60% of declining ones. The report's conclusion makes augmentation one of three elements of a *"new workforce paradigm"*. Yet only 26% of employers name redesigning structures, workflows and jobs as a way to turn AI into productivity. These are expectations by role, not observed deployments.

## A computer like pen and paper (added 2026-12-12)

[[2026-12-10-lawrence-cambridge-next-chapter-of-ai-2027|Neil Lawrence (Cambridge, Dec 2026)]] frames augmentation as a question of control: *"The real power of this technology is when it becomes back within our individual control, so that we think of a computer as… we might think of a pen and paper,"* for a nurse, teacher, taxi driver or plumber. *"The promise with this wave of technology is that finally, the computer can understand us,"* so people can start *"bending the computer more to our will."* His example is lawyers using AI to find where computer systems fail, for clients such as the subpostmasters in the Horizon case. He names two obstacles. The powerful companies deploy centrally *"because that's how you make money,"* and there are security reasons to keep the strongest versions out of *"the wrong hands."* The axis here is who controls the tool, not whether it replaces the task.

## Implementation automated, strategy and people kept (added 2026-12-22)

[[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute's report on Anthropic (Oct 2026)]]: at [[Anthropic]], *"both technical and non-technical roles have seen implementation parts of their job automated (writing code, identifying bugs, logging progress, drafting emails),"* while sales calls, interviews and cross-functional alignment remain human. A non-technical employee: *"that 20% that was strategic becomes 90% of the job."* The report frames the firm's choice as moving people to new tasks rather than replacing them, citing Acemoglu and Restrepo's *Automation and New Tasks* for the mechanism.

## The human as the AI's mouse (added 2026-12-22)

[[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk (Dec 2026)]]: Claude wrote a song's lyrics and its music video. Mollick's only job was pasting the lyrics into Suno, which had no API: *"my job was moving a mouse around for the AI … on its instructions, which is … sort of the nightmare scenario for what work looks like."* His answer is design: *"how do we shape organizations so that AI is … reinforcing what humans can do well and not replacing it."* Those choices, he says, are being made now, including when to *"shame people for using AI"* and when to be *"proud to use AI"*, and people who sit the period out leave them to others.
