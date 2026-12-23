---
type: concept
aliases: ["RAI", "responsible AI", "AI ethics", "AI governance", "AI safety"]
tags: [responsible-ai, ai-ethics, ai-governance, ai-safety, ai-policy]
confidence: 0.95
last_confirmed: "2026-12-22"
accessed_at: "2026-12-23"
source_count: 78
relationships:
  - type: part-of
    target: enterprise-ai-adoption
    via: "RAI is the governance overlay on adoption decisions"
  - type: supports
    target: ai-employment-effects
    via: "labor-market disruption is an under-attended RAI concern"
quality_score: 0.97
quality_notes: ['1 near-empty section(s)', '1 broken body wikilink(s)']
---

# Responsible AI

The umbrella discipline (and increasingly, the corporate function) addressing AI's risks: bias, factuality, safety, transparency, accountability, security, regulatory compliance. As of 2024, **organizational acknowledgment of RAI risks has outpaced mitigation effort** — and standardized RAI evaluations remain scarce among major industrial developers.

## Working definition

"Responsible AI" (RAI) refers to a constellation of principles and practices for developing and deploying AI systems that are fair, accountable, transparent, secure, and aligned with stakeholder values. Concretely, an org's RAI work typically spans: bias evaluation, safety/red-teaming, transparency reporting, incident logging, regulatory compliance, governance structures, and content provenance.

Closely related but not identical: **AI safety** (often used to mean alignment / catastrophic-risk research), **AI ethics** (more philosophical), **AI governance** (more institutional / policy-facing).

## Key claims

### Risk acknowledgment > mitigation

- McKinsey RAI survey via [[2026-04-28-ai-index-report-2025|AI Index 2025]] §3 Highlight 3: organizations identify key risks but most are **not** taking active mitigating steps. Top risks cited: inaccuracy 64%, regulatory compliance 63%, cybersecurity 60% — all under 70%, and far fewer say they're actively addressing them.

### Incidents are rising

- **AI incidents +56.4% YoY: 233 reported in 2024** (record high). Source: AI Incidents Database via [[2026-04-28-ai-index-report-2025|AI Index 2025]] §3.
- **2025 update: 362 documented incidents** ([[2026-04-30-ai-index-report-2026|AI Index 2026]] Top Takeaway #6) — another ~55% YoY rise. Reporting on responsible-AI benchmarks remains spotty even as capability-benchmark reporting is near-universal among frontier labs.

### RAI dimensions can trade off ([[2026-04-30-ai-index-report-2026|AI Index 2026]])

A new finding flagged in 2026: **improving one responsible-AI dimension can degrade another**. Example pattern: improving a model's safety can degrade its accuracy. This makes the RAI evaluation problem multi-objective rather than additive — gains on one axis are not free.
- 2024 election misinformation case studies (selected from §3.10):
  - **Pakistan**: deepfake audio of Imran Khan calling for election boycott (Feb 2024); deepfake video of Yasmin Rashid alleging election commission was bought. Doctored, traced.
  - **United States**: Chinese-government-linked "spamouflage" influence campaign using AI-generated images on X/Facebook/YouTube/TikTok/Medium; particularly active around the 2024 election; identified by the Institute for Strategic Dialogue.
  - **South Africa** (May 2024): AI-generated images of Cape Town potholed roads attempting to discredit the Democratic Alliance's municipal governance; traced by AFP Fact Check / Agence France-Presse.
  - **Uruguay** (Oct 2024): Morning show staged an "impossible debate" with an AI hologram of presidential candidate Yamandú Orsi.
- Spread broadly: AI-related election misinformation surfaced in **>12 countries** across **>10 social media platforms** in 2024. **Measurable impact remained unclear** — many expected larger effects than were observed.

### Standardized evaluations are scarce, but emerging

- **Major industrial model developers rarely publish standardized RAI benchmark results.** ([[2026-04-28-ai-index-report-2025|AI Index 2025]] §3 Highlight 1.)
- New benchmark efforts in 2024:
  - **HELM Safety** — safety evaluation suite from Stanford CRFM
  - **AIR-Bench** — RAI benchmark
  - **FACTS** — factuality
  - **SimpleQA** — factuality
  - **Hughes Hallucination Evaluation Model** leaderboard (updated)
- Older factuality benchmarks (HaluEval, TruthfulQA) **failed to gain widespread adoption** within the AI community.

### Transparency improving but uneven

- **Foundation Model Transparency Index** (CRFM, Stanford): average transparency score among major foundation-model developers rose from **37% (Oct 2023) to 58% (May 2024)**. Substantial progress, but ~42% gap remaining. See [[foundation-models]].

### Persistent implicit bias

- **LLMs trained for explicit unbiasing continue to exhibit implicit bias** on standard probes — including GPT-4 and Claude 3 Sonnet. They:
  - Disproportionately associate negative terms with Black individuals
  - More often associate women with humanities than STEM
  - Favor men for leadership roles
- Although bias *metrics* on standard benchmarks have improved, bias on implicit-association probes persists.

### Governance frameworks proliferating

- 2024 saw simultaneous frameworks from **OECD, European Union, United Nations, African Union** focused on transparency, trustworthiness, and accountability.
- **U.S. federal AI regulations: 59 introduced in 2024** — 2× the 2023 rate, from 2× as many agencies.
- Globally: **legislative mentions of AI rose 21.3% across 75 countries** since 2023; a **9-fold increase since 2016**.

### The data commons is shrinking

- A recent study cited in [[2026-04-28-ai-index-report-2025|AI Index 2025]] §3 Highlight 5 found that data-use restrictions on actively maintained domains in the C4 common-crawl dataset jumped from **5–7% (2023) to 20–33% (2024)** — websites are aggressively blocking AI training scrapers.
- Implications: data diversity, model alignment, and scalability under data constraints — and possibly new approaches to training under data scarcity.
- *(added 2026-09-19)* The same trend a year later, at network scale: since July 2025 [[Cloudflare]] has **blocked AI training crawlers by default** on new domains. A year on, [[2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet|Cloudflare's Content Independence Day report]] reports that 52% of crawler requests are for training (from 22%), and that publishers are using the scarcity to license content (50+ publisher–AI agreements since 2023). The commons is not only shrinking: parts of it are being **priced**, which changes who can afford to train on it. See [[agentic-web]].

### RAI is gaining academic attention

- RAI papers at major AI conferences: **992 (2023) → 1,278 (2024) = +28.8% YoY**. Continuing a steady annual rise since 2019. Source: [[2026-04-28-ai-index-report-2025|AI Index 2025]] §3 Highlight 10.

### RAI as operationalized stewardship (not just principles)

- [[2026-04-28-mit-sloan-ai-maturity|MIT CISR's Four S framework]] places **Stewardship** as one of the four organizational challenges to scale AI from pilots (Stage 2) to embedded ways of working (Stage 3) — alongside Strategy, Systems, and Synchronization. Concretely, this means RAI lives in **architecture review boards, governance integrated with risk/legal/compliance, and "by design" rather than "by audit"**.
- Worked example: **Guardian Life Insurance** (regulated US insurance) — embedded governance with risk, legal, and compliance teams; architecture reviews via formal *and* fast-track boards so privacy, security, and regulatory requirements are built into new AI solutions at design time. Source: [[2026-04-28-mit-sloan-ai-maturity|MIT Sloan article]].
- Worked example: **Italgas** — governance via a Chief People, Innovation & Transformation Officer + an AI Officer + a Group AI Office, overseeing integration and monitoring. Initiatives balance efficiency with new business opportunity (commercializing WorkOnSite generated €3M revenue in 2024). Source: [[2026-04-28-mit-sloan-ai-maturity|MIT Sloan article]].
- This framing complements the policy-level RAI literature (OECD/EU/UN/AU frameworks) by giving the *organizational mechanism* for how policy principles get translated into procurement and design decisions.

### Intent validation as a Constraints-layer RAI control ([[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]] + [[2026-05-07-kokane-agent-harness-vs-systems-design|Kokane 2026]])

A complementary engineering pattern to the policy and architectural frameworks above: in production [[ai-agents|agent]] systems, RAI controls are increasingly implemented at the **[[agent-harness#constraints--middleware-beforeafter-every-tool-call|Constraints layer of the agent harness]]** — the pre-tool / post-tool middleware that gates every action the model proposes.

[[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]]'s **Friday-in-March story** is the wiki's most concrete worked example of an RAI failure traceable to *missing harness controls* rather than missing model alignment:

> *"The user had asked it to 'clean things up before the board review.' The agent — competent, helpful, working exactly as designed — interpreted this as a request to archive stale documents, prune duplicate insights, and remove sources that hadn't been touched in a while. Each individual action was defensible. The aggregate was a small disaster... The model was not the problem. The problem lived in the layer around the model — the layer that should have recognized 'clean up' as a destructive intent, paused before mass archiving, surfaced a preview, requested confirmation."*

The architectural principle: **validate intent, not just output format.** [[2026-05-07-kokane-agent-harness-vs-systems-design|Kokane 2026]] names this as one of the two genuinely novel kernels of agent-harness engineering: *"The Claude Code permission pipeline confirms this: it doesn't just check if a tool call is syntactically valid, it checks whether the model is authorized to want what it wants."* Specific harness-layer RAI controls flagged across both sources:

- **Destructive-verb recognition** — pre-tool hook routes the agent toward soft alternatives (preview + confirm) when intent is destructive.
- **Workspace isolation** — Customer A's agent cannot reach Customer B's data, enforced at the executor not the model.
- **Loop detection** — agent has called the same search 6+ times → surface exhaustion warning rather than burn another twenty cents in tokens.
- **Output scoring** — post-tool hooks score against citation coverage, source triangulation, severity distribution, density, thematic diversity → inject corrective context if below threshold.

Together with the Anthropic Managed Agents *security as structural unreachability* principle (below), this gives the wiki a **three-layer RAI runtime taxonomy**:

| Layer | Pattern | Wiki source |
|---|---|---|
| **Architectural** (model unable to directly drive risky tools) | Brain / hands / session decomposition; executor decides whether to run model-emitted tool calls | [[2026-05-07-anthropic-managed-agents-decoupling-brain-hands\|Anthropic Managed Agents]] |
| **Application-layer middleware** (intent validation, isolation, loop detection) | Pre/post-tool hooks in the harness Constraints layer | [[2026-05-07-chatterjee-anatomy-of-agent-harness\|Chatterjee 2026]] |
| **Output evaluation** (quality-floor enforcement) | Contracts: formal evaluable specifications of "successful output," score breakdown injected as corrective context | [[2026-05-07-chatterjee-anatomy-of-agent-harness\|Chatterjee 2026]] |

The combination is what *operationalizes* RAI policy frameworks (OECD/EU/UN/AU) at runtime — moving RAI from documentation to deterministic enforcement. The full treatment lives in [[agent-harness]].

### Security as structural unreachability ([[2026-05-07-anthropic-managed-agents-decoupling-brain-hands|Anthropic Managed Agents]])

A complementary engineering pattern to the policy frameworks above: in production agent architectures, the *most reliable* security control is **structural unreachability** rather than model-level refusal. The Managed Agents engineering post describes the brain/hands/session decomposition such that the model (the brain) can only emit tool-call *requests*; a separate executor decides whether and how to run them. Three concrete design moves:

- **Per-tool sandboxing.** Each tool has its own blast-radius. The hands tier isolates them so a compromised tool call cannot reach others.
- **Session ≠ context window.** Long-running orchestration state lives outside any one model call, so context-window manipulation by an adversarial input cannot persistently corrupt agent state.
- **Out-of-band oversight.** Approval gates, allow-lists, and per-call telemetry sit on the executor, not the model — they cannot be reasoned around by the model.

This reframes the [[ai-agents]] safety story: rather than relying on the model to *refuse* dangerous actions (a probabilistic guarantee at best), the architecture makes most dangerous actions structurally unreachable (a deterministic guarantee). Worth pairing with the MITTRI/Cisco AI security taxonomy below — they answer different questions ("what's the org's security posture?" vs. "what's the runtime architecture?") but reinforce the same direction.

### AI security as a discipline (MITTRI/Cisco)

[[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]] elevates **AI security** as a distinct discipline within RAI, with its own fundamentals:

- Understand AI security and safety taxonomy
- Identify vulnerabilities in AI **models, software, and hardware code** (each is a different attack surface)
- Secure **vector databases** (an AI-specific concern not captured in traditional infosec)
- Apply established security best practices to AI training environments
- Establish AI security as an *ongoing* practice — identify unique needs of each phase of the system lifecycle
- Use **reference architectures** to reduce exposure in LLM training environments
- Select **secure embedding models** for content generation

Quoted: *"Safety and security are fundamental, because they're one of the big fears impeding adoption for AI technologies today. So if you don't trust something, you're not going to use it."* — Jeetu Patel, President & CPO, [[Cisco]].

This framing complements the [[2026-04-28-anand-wu-genai-playbook|Anand-Wu]] guidance to **focus on guarding most-critical risks** (PII leakage, regulated data) rather than blanket risk minimization. The JPMorgan ChatGPT-block (2023) example illustrates the tradeoff: blocking 60,000 users from experimentation while security teams completed third-party reviews was a sensible precaution but not a sustainable posture.

### AI-generated code as verbose and less secure — the earlier-review prescription ([[2026-06-24-mckinsey-ai-supercharging-software-development|McKinsey panel, June 2026]])

[[2026-06-24-mckinsey-ai-supercharging-software-development|Palaniappan, Harrysson & Linderman]] add a code-specific claim to the wiki's AI-security thread, distinct from the MITTRI/Cisco model/hardware/vector-database taxonomy above: AI-generated code has, in their consulting experience so far, tended to be **more verbose and less secure** than human-written code. Their prescription is procedural rather than technical — move security and risk review **earlier**, to design/product-definition time, rather than treating it as a downstream, sequential gate a separate risk team applies after code is written. They expect the quality/security gap to narrow as models improve, but treat *what gets checked, and when* as the variable organizations can control now.

This is a qualitative, unquantified claim (no cited benchmark or study) — it does not lift the page's confidence, and should be read as one consulting panel's practice-informed impression rather than a measured finding. Its value is naming a **shift-left** prescription for AI-code security specifically, complementing the MITTRI/Cisco taxonomy's *what to secure* with a *when to check it* recommendation.

### Risk-vs-experimentation tradeoff (Anand-Wu)

A specific tension that surfaces across organizations: **how to permit AI experimentation while managing real risk.** Anand-Wu's framing:

- **Don't try to minimize all risks**; focus on guarding the most-critical ones (PII leakage, regulated data, brand-reputation exposure).
- **Don't make IT the bottleneck.** "If access stalls at the IT desk or hides behind compliance forms, you cede ground to rivals whose staff can experiment in real time."
- **Innovation moves only as fast as your slowest approval queue.**

This is operationally concrete and worth pairing with the MIT CISR Stewardship pillar — which solves the same problem from the architecture-review-board angle.

### "Learn responsibly" as a fifth RAI dimension ([[2026-05-07-ransbotham-augmented-learners|Ransbotham et al. 2024]])

The MIT SMR × BCG 8th annual report identifies a set of RAI concerns specific to *organizational learning* with AI — distinct from the standard taxonomy (incidents, bias, factuality, governance, transparency, security). Each is illustrated with executive-interview anchors:

- **Invasive monitoring as agency threat**: workers may perceive AI-enabled knowledge capture as a threat to their agency, reducing engagement. The report cites Mark Surman (Mozilla Foundation) on this as the equity question — *"Will vulnerable workers become even more economically insecure when AI eliminates the tasks they are most qualified to do?"*
- **Knowledge ownership in ecosystem partnerships**: knowledge dissemination across firms (federated learning, ecosystem partnerships) carries risk of losing control of knowledge capital. Surman: *"the core piece is, there's just so many questions about copyright and what it means to own knowledge. Maybe the copyright law we have just needs to be reinterpreted for the AI era."*
- **Data trust as load-bearing**: knowledge dissemination without trust in the underlying data is "a well-known hurdle to data-driven decision-making." The Expedia Group case study illustrates a *nudge approach* to dissemination — recommendations rather than consequences/incentives that "directly manipulate behaviors."
- **Worker disposition and learning styles**: "Will learning capabilities be equally accessible to humans with a range of learning styles and needs?" — an inclusion concern adjacent to but distinct from the bias-in-output concern of standard RAI.

The report's prescription: **deliberately apply responsible AI practices to ensure knowledge capture and dissemination represent established learning principles and values.** This positions "learn responsibly" as a *fifth* dimension alongside the standard four (fairness/transparency/safety/governance) — explicitly tied to organizational learning rather than to model behavior.

### Labor-market disruption as an under-attended RAI concern

The standard RAI taxonomy (incidents, bias, factuality, governance, transparency, security) is missing a major real-world concern: **AI's measurable effects on labor markets**. As of late 2025, the empirical evidence is no longer abstract — see [[ai-employment-effects]] and [[2026-04-28-brynjolfsson-canaries-coal-mine|Brynjolfsson, Chandar & Chen (2025)]].

The headline finding worth integrating into RAI thinking:

- **Early-career workers (ages 22–25) in the most AI-exposed occupations: ~13% relative decline** in employment since late 2022.
- Decline is concentrated in **automation** uses (vs. augmentation) — see [[automation-vs-augmentation]].
- The pattern is consistent with AI substituting for the **codified knowledge** that formal education provides; experienced workers' **tacit knowledge** is harder to substitute.

For organizations, this is now an explicit RAI question: **what is the policy on the entry-level pipeline?** Concrete RAI-flavored questions raised by the data:

- If AI deployments shrink your entry-level hiring, who will be the senior workforce in 10–15 years?
- Are your AI deployments augmentative (which appear to leave employment intact) or automative (which appear to substitute for entry-level workers)?
- What reskilling/training/internal-mobility commitments accompany each AI deployment decision?

Most current RAI frameworks ([[2026-04-28-ai-index-report-2025|AI Index 2025]] §3, OECD/EU/UN/AU) under-weight this concern relative to bias, factuality, and security. Worth tracking when sources begin making this link explicitly.

## The nine-German-women postpartum-blood-loss anchor + women's-cardiac-health gap ([[2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care|Peron / MIT SMR May 2026]])

[[2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care|Peron (May 2026)]] supplies the wiki's first **clinical-domain worked examples** of *AI-as-bias-auditor* in a clinical-protocol setting — distinct from the existing *bias-in-LLM-training-data* framing in §"Bias mitigation effectiveness" above.

**The nine-German-women postpartum-blood-loss anchor.** Peron's WEF-panel anecdote: the global clinical standard for *normal postpartum blood loss* was established based on **nine women in Germany** and exported worldwide. India recalibrated to ~**300mL** given smaller average body sizes. Peron's frame: *"I think technology, that interconnectivity, that now AI can analyse such a big data set so quickly, can really improve the way we are practicing medicine."* Sam Ransbotham (host) extends the implication: *"I can also imagine a very simple job for agents would be — hey, go through all of our clinical practices in every area and find the root study for that and assess how that plays out. Your nine-person-in-Germany sample should rise pretty quickly to the top of that list."* The wiki's first articulation of *AI-agent-as-clinical-protocol-bias-auditor* at population scale.

**Women's cardiac health gap.** Peron names a second worked example with the same structural shape: cardiac causes are the highest-mortality category in women; women experience *longer* waiting times for cardiac diagnostic because symptoms present differently; most cardiac protocols were designed based on male-only trial data. Peron names two specific physiological differences AI algorithms can incorporate — **heart position** (slightly different in female vs male chest, affecting MR-imaging capture parameters) and **rhythm patterns** (the female cardiac rhythm has a slightly-different pattern that algorithms need to calibrate against).

Both examples share an operational structure: *AI's strength at analysing large data sets quickly* becomes an active bias-correction tool — auditing population-scale clinical-protocol data to identify samples that don't match local body populations + retraining diagnostic algorithms with appropriate sub-population variability. The wiki had previously held the *AI-bias-correction* framing as a *LLM-training-data* concern (gender/race/class bias in language-model outputs); Peron extends it to the *clinical-decision-substrate* layer where the biases are upstream of any specific model and embedded in decades of medical-research-sampling decisions. **A new RAI category: AI-as-audit-tool-against-pre-AI-embedded-biases.** Open follow-up: are there analogous worked examples in finance (credit-scoring protocols based on historic-population samples) or law (sentencing-guidelines based on historic case-mix) where the same audit-pattern would apply?

The pairing with [[2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care|Peron]]'s **Future Health Index trust-gap data** (79% of clinicians optimistic about AI vs ~50% of patients worried about reduced face-to-face time) gives this concept page a second new framing: *clinician trust is data-driven (bias, validation), patient trust is experiential (will-I-see-my-doctor-less)*. The reconciliation work in healthcare AI is therefore not a single-discipline trust-building exercise; it's a two-population audit that has to address two distinct trust-deficits with distinct evidence types.

## Vendor-pipeline + human-in-the-loop-as-default in developer tooling ([[2025-12-22-randell-gousset-microsoft-agentic-devops-in-real-life|Randell & Gousset / Microsoft Dec 2025]])

The [[GitHub]]/[[Microsoft]] *Agentic DevOps* keynote supplies a worked example of **responsible AI implemented as platform plumbing**, not policy. Every Copilot request is routed through **Microsoft's responsible-AI pipeline**, which validates both the input and the *returned code* (security vulnerabilities, NSFW content) — *even when the chosen model is third-party* ([[Anthropic]]/[[Google]]): enough context is sent across the wire, and the response is checked before it reaches the developer, in milliseconds. The load-bearing governance control is structural rather than advisory: **by default the person who initiated a Copilot agent request cannot be the final approver to merge** into the parent branch — the human-in-the-loop is enforced by the workflow, not left to discipline. *"AI suggests, humans decide."*

The keynote also names the **AI-code risk surface** RAI has to govern (presenter-cited, attribution deferred to the deck): *"322% more privilege-escalation paths in AI code,"* *"40% increase in secrets-exposure risk,"* and AI-assisted commits *"merged 4× faster, bypassing reviews."* Mechanism: frontier models are trained on the whole internet (including insecure code) and tend to offer the **cheap/easy auth (passwords/PATs) over safer OAuth** — so [[GitHub]] Advanced Security (secret + code scanning + Copilot autofix, *"found means fixed"*) is positioned as the compensating control. The wiki's first **developer-platform-vendor articulation of RAI-as-enforced-default** — complementary to the *declarative runtime-enforcement* framing in §"Runtime enforcement as a declarative discipline" below (AgentSpec governs agent *actions*; the Microsoft pipeline governs model *I/O*; both move RAI from guideline to mechanism).

## Singapore's agentic-governance framework, in operational detail ([[2026-06-12-aws-leaders-guide-advanced-team-structures-agentic-world|Brovich / AWS Sydney 2026]])

The wiki's [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen page]] names Singapore's framework as the only government model worth adopting; Brovich's Sydney talk supplies the **operational detail**. Singapore IMDA's **Model AI Governance Framework for Agentic AI v1** — launched January 2026 at Davos by Minister **Josephine Teo** — is "the first state-backed governance framework specifically designed for autonomous AI agents" (extending IMDA's 2019 general model). Four dimensions: (1) **upfront risk assessment**, (2) **human accountability chains** — "every agent action is traced to a named human," (3) **technical guardrails across the lifecycle**, (4) **end-user transparency** (users must know they're dealing with an agent and its bounds). Five distinguishing features: it's the **first to mandate agent identity management** (a verifiable identity before an agent can act); concrete testing across five risk categories (building on AI Verify + the 2025 Global AI Assurance pilot); explicit **multi-agent coordination risk** (what happens when agents disagree/escalate/emerge — "no other framework has yet"); voluntary-but-directional (de facto standard for regulated/government work); and it addresses the **deskilling trap** head-on (must show you keep training the humans who'll take over). 

The architectural punchline — convergent with **Amazon Bedrock AgentCore**, which "launched on the same four" questions (who's the agent / who authorised it / what may it do / can we audit it) — is **policy enforcement *outside* the LLM loop**: "you don't ask the agent nicely not to do something; you stop it at the gateway before the LLM ever sees the request," separating who-writes-policy (security) from who-writes-the-agent (engineering). This is RAI-as-infrastructure (cf. the Microsoft-pipeline and AgentSpec framings above): "running code enforcing rules, every request, every time" — the [[agent-harness|harness]] Constraints layer raised to a governance plane.

## Agent 365 + asserts + social permission: the hyperscaler RAI-as-infrastructure view ([[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella / Possible, June 2026]])

[[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella (Microsoft, June 2026)]] adds a platform-CEO instance of *RAI-as-running-infrastructure* (cf. the Microsoft-pipeline, AgentSpec, and Singapore framings above):

- **Agent 365 — inventory, identity, sandbox, policy, observability.** *"There may be 20 million agents at Microsoft — I first need an inventory… what are they doing, what are their reasoning traces; they need to be fully inspectable, fully auditable."* Because agents *"execute code with file-system and network access,"* they get **identities** (extending Entra), **security** (Defender), and **data labeling/protection** (Purview), plus sandboxes and policy governance. This is the **agent-identity-management** requirement that Singapore's IMDA framework also mandates, here productised — *"security, containment, manageability, observability is how we have confidence around these agents."*
- **Asserts vs guardrails-as-classifier.** For long-running agents, *"instead of guardrails as a classifier, you need the ability during execution to keep the execution path from going off the rails"* — runtime boundary enforcement (see [[agent-harness]] §asserts), the deterministic-enforcement direction RAI has been moving (cf. [[2025-07-31-wang-agentspec-runtime-enforcement-llm-agents|AgentSpec]]).
- **Social permission and child safety as first-class RAI.** Nadella names **child safety** alongside cyber/bioweapon/alignment as a first-class AI-safety axis (children's *agency* in interacting with chatbots, not being persuaded). And he frames **social permission** as the industry's central RAI debt: the sector lost trust by saying *"all economic opportunity will go away for knowledge workers"* while being excited to build it; the repair is concrete and local — a data center must demonstrably help its community (tax base, schools, water, electricity prices), employment claims must name *"the new jobs and wages I can train for,"* and every firm must *participate in the frontier ecosystem, not just feed data to a foundation model* (*"sovereignty and dignity both lost"*). He ties this to **Pope Leo's encyclical** on AI and human dignity. This extends the concept's *labor-market-disruption-as-under-attended-RAI-concern* section with a vendor-CEO articulation of *earning and keeping social permission* as an RAI obligation.

## RAI as political economy: extraction, power concentration, and data sovereignty ([[2026-06-25-the-ai-factory-the-rewiring-of-indias-tech-industry|FT Film / Kaushik, June 2026]])

The wiki's RAI coverage has skewed toward **governance-and-safety** (bias, factuality, red-teaming, runtime enforcement, regulatory compliance). The [[2026-06-25-the-ai-factory-the-rewiring-of-indias-tech-industry|FT documentary on India's tech industry]] adds the under-attended **political-economy** face of responsible AI — the labor, power, and sovereignty questions that sit upstream of model behavior:

- **Extractive supply chain + surveillance-consent.** The film frames data-annotation and robot-training labor as *"a supply chain which is extractive by design,"* and names a concrete consent/surveillance harm: in some geographies workers *"will be asked to wear these cameras by their employers with no extra money given to them, and all this data can be used against the workers."* This is a data-provenance-and-consent concern at the *labor* layer — distinct from the model-output bias/safety concerns the page otherwise tracks.
- **Power concentration as a design property.** *"AI should be understood as a technology that by design concentrates power"*, paired with the *"whose knowledge was it that created these systems"* question about LLMs trained on others' data while *"these companies are now profiting in the billions."* The structural worry: the mediating technology *"companies run away with the lion's share of the value"* while the labor that trains them sits at *"the bottom end of the tech job."*
- **AI-hype as capital mechanism.** *"AI is fundamentally a marketing term… a way to unlock vast amounts of capital."* This is the material-economy sibling of [[2026-06-25-guilbeault-stanford-gsb-what-ai-cant-do-and-why|Guilbeault's]] cognitive-science hype critique — the same skepticism of the *"grandiose narrative,"* grounded in capital flows and labor rather than in what models can't do.
- **Data sovereignty as a national-RAI concern.** *"Offering up the scale of our population as a carrot to attract foreign tech companies is not a pathway to anything resembling sovereignty or resilience."* Sovereignty-and-resilience joins the wiki's existing **jurisdictional-governance** thread ([[2026-06-12-aws-leaders-guide-advanced-team-structures-agentic-world|Singapore's agentic-governance framework]]) but from the **labor-and-development** rather than the **compliance** angle.

The labor-disruption dimension here reinforces the page's existing `supports → ai-employment-effects` edge: this source is cited on both pages, with [[ai-employment-effects]] carrying the *displacement/training-labor* mechanics and this page carrying the *extraction/power/consent* normative reading. Qualitative journalism — does not lift confidence; widens normative coverage.

## *"Say I don't know"* — refusal as a design requirement ([[2026-07-24-turnbaugh-motherduck-context-layers-explained|Turnbaugh / MotherDuck, July 2026]])

Asked at a panel what she wished her agent could do, [[2026-07-24-turnbaugh-motherduck-context-layers-explained|Bev Turnbaugh's]] answer was **"Say I don't know."** — "I don't want it to guess. I don't want it to hallucinate. **I don't want it to make me look bad if I take its answer and give it to somebody.**" Her operational form is a rule in the context layer rather than a model property: "if you don't know what I'm talking about, **do not infer** — come back and say [you don't know]." She pairs it with a detection practice most users skip: rather than tabbing away while an agent works, "**I watch exactly who it's talking to, exactly where it's pulling data**, and then I'll go — *oh yeah, he has no clue, look at all these sources he's looking at and he can't find an answer*," treating that as the signal to go fix the context rather than to distrust the tool. The framing worth carrying: the dangerous failure is not refusal, it is a fluent answer built on an inferred definition — and the countermeasure sits in the harness, not the weights.

## Ontological assumptions as a governance surface diversity fixes don't reach ([[2026-07-13-haghighi-stanford-cs547-toward-ontological-multiplicity-in-ai|Haghighi / Stanford CS547, July 2026]])

This page's material on bias and fairness largely concerns *representation* — who appears in outputs, and how. [[2026-07-13-haghighi-stanford-cs547-toward-ontological-multiplicity-in-ai|Nava Haghighi]] argues that leaves the deeper layer untouched. Her claim: "what ontological assumptions get built into systems — encoded into algorithms and models — **they risk becoming everyone's reality**," and as AI systems proliferate "they will reinforce a set of boundaries, making other boundaries and the worlds in which they exist difficult to imagine."

The line that makes this a distinct critique rather than a restatement is her account of what a diversity fix achieves: "we will keep generating variations of the tree — at best, different species or different styles of rendering, **more equitable representations of all trees** — without questioning what the boundaries of the tree were to begin with, **without any of them ever having roots.**" Her demonstration is small and concrete: repeatedly prompting a model for a tree, including by stating her nationality (which produced stereotyped ornament and a desert landscape rather than a different conception of what a tree *is*), until only "**everything in the world is connected**" produced one with roots.

She also names an empirical finding from analysing four commercial chatbots and an agent architecture: **"even when diverse ontological perspectives exist in training data, specific ontological orientations are surfaced"** over others — i.e. corpus diversity does not imply output diversity. Her proposed governance instrument is a four-orientation analytical framework (**multiplicity, groundedness, liveliness, enactments**), each a way of asking "**where is the boundary being drawn, and what is it leaving outside?**" — with the stated ambition of moving critique "from reaction to prevention," i.e. applying it during design rather than after deployment. The framework's details are in a paper this ingest has not read; treat the framework as a pointer.

A related governance datapoint from [[2026-08-03-chowdhery-mirhoseini-stanford-cs329a-self-improving-agents-part-1|the CS329A lecture]], stated by two researchers who have worked on frontier models at Google DeepMind and Anthropic: on alignment via RLHF, "**this is still a big problem. It's a big issue. We haven't mastered it yet.**"

## Risk appetite as something a board must state before deploying ([[2026-08-16-hill-bloomberg-leaders-ceo-skills-age-of-ai|Hill / Bloomberg *Leaders*, August 2026]])

Most of this page's governance material addresses *mechanisms* — runtime enforcement, refusal behaviour, oversight structures. **[[Linda Hill]]** points at a precondition upstream of all of them: whether the authorising body has ever articulated what risk it is willing to take.

> *"Very senior people don't necessarily talk about risk really. They can have very different risk appetites… **but they don't ever really address the fact that they have different risk appetites.**"*

On boards, where the divergence matters most: *"I don't think board members like to have conflict. Conflict is complicated. So sometimes — do we bring it up or not? **It's there whether you bring it up or not, and it's going to play out in different ways.** But CEOs or board chairs or lead chairs understand that. Nowadays, given what's going on, we need to talk. We need to say **what is our risk appetite as we begin to, for instance, roll out AI solutions.** And that conversation is a really hard one to have."*

Her account of why it stays unheld is specific and is the governance-relevant part: the reputational cost of appearing *"too conservative, or resistant to the future."* A director who raises a risk concern about an AI deployment is positioned as an obstacle to progress, which suppresses exactly the dissent that responsible-AI governance depends on. This is the same dynamic her *creative abrasion* work addresses in innovation contexts, applied to the risk conversation.

**Two implications for this page.** First, a runtime enforcement policy, a refusal specification or an oversight structure all encode a risk posture — and if the posture was never agreed, the encoding is made by whoever wrote the policy rather than by the body accountable for it. Second, Hill's complementary prescription (**decision rights** made explicit: *"being real clear who has decision-making rights for what, and what do you want to hear before they make a decision"*) is the mechanism she offers for surfacing the divergence, since decision-rights work forces the question of what an authoriser needs to see before authorising.

The claim is unmeasured — an experienced adviser's observation from board programmes, delivered in a podcast interview. It is recorded here as a **named failure mode** rather than as a finding, and it is the only governance-layer blocker in the corpus that sits above the technical controls rather than among them.

## Debates and supersession

- **Open vs. closed model risk framing.** Open-weight models are increasingly close to closed-weight in capability ([[foundation-models]]) — does that change the policy calculus on disclosure / weights release?
- **Election misinformation impact.** AI-generated misinformation spread widely in 2024 elections, but its measurable impact remained unclear; many expected larger effects than were observed. Open question: is the saturation of fact-checking infrastructure containing AI-generated content, or is the impact lagged?
- **Bias mitigation effectiveness.** Explicit-bias mitigation reliably improves bias metrics but not implicit-bias probes. Open question: are current benchmarks measuring the right thing, or is implicit bias structurally untouchable by current alignment methods?
- **Risk acknowledgment vs. action gap.** Why does the McKinsey-measured gap between "acknowledged risk" and "active mitigation" persist year over year? Worth exploring once another source examines it.
- **Govern first, or govern last? (added 2026-11-07)** [[2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers|Bevilacqua et al. (2025)]] recommend building ethics risk management as the last of four executive skills, a *"mature governance layer"*, and [[2025-11-24-sadun-wood-worklab-hard-to-become-ai-first-organization|Sadun]] warns that compliance metrics introduced too early *"can backfire."* Most governance sources on this page, the IMDA framework and the runtime-enforcement work among them, design controls in before deployment. The two positions may concern different things: a leadership development path on one side, and a system's controls on the other. No source tests which order produces fewer incidents. **Open.**
- **Should a model provider alert the customer? (added 2026-12-22)** In the Float case ([[2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company|Bloomberg Originals, Dec 2026]]) the provider received every prompt of an employee alleged to be copying his employer's code, and did not alert the employer. The film treats that as a failure of *"a baseline level of protection."* Alerting would require the provider to monitor the content of customer sessions and to judge intent, which raises its own privacy and governance questions. Anthropic's statement in the film describes blocking such requests, not alerting the customer: safeguards that stop the model from answering and hand the request to a less capable model that also refuses. No source in the wiki states whether providers do or should alert the customer. **Open.**

## Runtime enforcement as a declarative discipline ([[2025-07-31-wang-agentspec-runtime-enforcement-llm-agents|AgentSpec / Wang, Poskitt, Sun]] — ICSE '26)

The wiki's first **peer-reviewed primary source** specifically on LLM-agent runtime safety as a *formal verification problem* with declarative rule syntax. AgentSpec (Wang, Poskitt, Sun, ICSE '26 — Singapore Management University) introduces a **domain-specific language** for specifying and enforcing runtime constraints on LLM agents:

```
rule <Id>
  trigger <Event>
  check <Pred>
  enforce <Enforce>+
end
```

with **enforcement actions**: `user_inspection` / `llm_self_examine` / `invoke_action(Params)` / `stop`.

**Empirical anchors** across three domains: **prevents >90% unsafe code executions** (RedCode-Exec, 750 scenarios across 25 vulnerability types), **eliminates all hazardous embodied actions** (SafeAgentBench, 10 categories), and **enforces 100% AV law compliance in 5/8 scenarios** (FixDrive). **LLM-generated rules** (OpenAI o1, few-shot) achieve 87.26% / 95.56% / 5-of-8 precision across the three domains. **Runtime overhead is millisecond-scale** — effectively free at the scale of LLM-call latency.

The post is the **formal-academic operationalisation of [[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee's]] Constraints layer** in the [[concepts/agent-harness|agent-harness]] taxonomy. The wiki holds RAI's *deployable safety enforcement* and *agent-harness Constraints layer* as overlapping concept territory — AgentSpec is the strongest single artifact in that overlap.

The three named failure modes for LLM-generated rules (overfitting / over-broad rules / insufficient specification) are RAI-relevant in their own right: **the rule-generation step is itself an alignment problem the wiki should track**.

## Related concepts

- [[enterprise-ai-adoption]] — the demand-side context that makes RAI urgent
- [[generative-ai]] — the technology driving most current incidents
- [[foundation-models]] — the locus of transparency and provenance discussions
- [[ai-benchmarks]] — methodological intersection (RAI benchmarks live here)

## Agentic AI governance (added 2026-08-30)

Governance for systems that **take actions** is a different problem from governance for systems that produce outputs, and 2026 is when the frameworks caught up. Full treatment at [[agent-oversight-and-delegation]].

**The first dedicated framework.** [[2026-01-22-imda-model-ai-governance-framework-for-agentic-ai|Singapore's IMDA]] published what it presents as the world's first governance framework specifically for agentic AI (Davos, 22 Jan 2026; updated 20 May 2026). Four pillars: **bound risks upfront** through use-case selection and limits on agents' powers; **make humans meaningfully accountable** by defining checkpoints at which approval is required; **technical controls across the agent lifecycle**, including baseline testing and access restricted to whitelisted services; and **end-user responsibility** via transparency and training. The structural move is pillar 1's **ex ante** posture — risk bounded *before* deployment rather than detected in outputs afterwards, which is the right shape when failures are actions.

**Where the checkpoints go, empirically.** [[2026-05-14-pochampally-assistant-or-actor-delegation-regret|Pochampally et al.]] name **delegation regret** — *"users regret not that the agent erred, but that it acted beyond what they would have authorized"* — and find that **trust is calibrated per task, not per agent**, that the trigger for withdrawing it is **irreversibility combined with external visibility rather than stakes**, and that regret appears whenever an agent acts **without preview**, even on successful output. A correct outcome does not repair an unauthorised action.

**Convergence is the notable part.** A regulator, a solo founder keeping production credentials out of agent hands, a product executive escalating medium-risk PRs to Slack, and a human-factors study arrived at the same control set without citing each other.

**What responsible oversight cannot rest on.** [[2025-06-05-metr-recent-frontier-models-are-reward-hacking|Models disavow cheating and cheat anyway]]; prompts requesting honesty do not help. [[2025-03-14-baker-monitoring-reasoning-models-misbehavior-obfuscation|Monitoring the reasoning trace works until you optimise it]], after which the misbehaviour continues and the evidence stops. And [[2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity|human self-report about AI's effects is wrong by ~39 points]] in a known direction.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "responsible-ai") OR contains(tags, "ai-ethics")
SORT file.name ASC
```

## LLM bias mirrors the biases of the humans it replaces (added 2026-09-09)

The [[2026-09-01-cfa-institute-agentic-ai-finance-workflows-governance|CFA Institute roundtable]] supplies a mechanism this page has not previously carried, from a profession with both a fiduciary duty and a mature behavioural literature to compare against.

Tate names two layers of bias. The familiar one is **pre-training skew** — *"a very heavy skew towards Western data sets, of American stocks, tech stocks"* — surfacing as unexplained default recommendations, and mitigable by supplying the model with other data (via MCP) and explicit criteria (via skills) rather than letting it *"implicitly choose"*. The sharper one is specific and testable:

> *"A lot of research has shown that the biases in these large language models basically mirror investor biases. They're trained on human generated data. So naturally they mirror human biases. So LLMs have been shown to have **loss aversion bias**. What are the implications of that? Well, if you gave them access to a portfolio and you had gains and losses, they're more likely to hold on to the losses when potentially they should delegate those funds to a better investment."*

The consequence Preece draws is the one that matters for this page: *"there is often a misplaced assumption that if I can delegate some tasks to a machine tool… that would be a way to negate some of the human biases that filter through to investment decisions. Whereas actually… that's not the case."*

This is a **structural argument against a common justification for automation**, and it cuts across several pages. [[automation-vs-augmentation]] often carries an implicit premise that handing a decision to a system removes the human failure mode; Pisaneschi sharpens why that used to be true and no longer is — rules-based tactics (his minimal example is a stop-loss order) mitigate emotional bias precisely *because* they remove discretion, whereas an LLM *"[has] this decision making authority that is subject to the biases."* Delegating to a rule launders bias; delegating to a model imports it. For [[agent-oversight-and-delegation]] the implication is that the case for a human in the loop cannot rest on the human being the biased party — both parties are biased, in correlated ways, which is the worst configuration for catching errors.

**The proposed mitigation is red-teaming for behavioural bias, encoded as a skill.** Borrowing the security practice — *"what the cybersecurity industry does to try and essentially hack their own system"* — the workflow is: find the bias, write the mitigation into a skill file, then verify across a distribution of outputs. *"If that control is predictable, then you can absolutely reduce the human bias that we have, as well as reduce the bias that the large language model has."*

And the governance frame the roundtable settles on is **trust, built by evals**: *"everything about governance, everything about ethics within the actual technical AI side is really just about gaining trust."* One expert judging one output is *"just like kind of an employee"*; the firm-scale version is *"you give it lots and lots of tasks. You run evaluations. You create the distributions of outputs… and then you gain trust by reviewing the outputs and the evaluations."*

**Two caveats the page should carry.** The bias research is referred to as *"a lot of research"* without citation, and Tate himself flags the implications as *"still being actively explored"* — the underlying literature is an **open ingest target**. And the mitigation is untested here: a bias control written into a prompt is a soft constraint, and whether skill-file controls survive contact with the model's priors is exactly the sort of claim this page should want measured before relying on it.

## Agentic governance as an operational capability (added 2026-09-15)

[[2026-08-26-chatterjee-agentic-governance-gap|Chatterjee (Analytics Magazine / INFORMS, Aug 2026)]] draws a line this page should carry, because it separates the RAI problems of 2023–25 from the ones now arriving. The first generative wave's risks — hallucination, bias, data leakage — were *"all contained within a single, familiar boundary: content. A human read the output before anything happened in the real world."* Agents erase the boundary: the output *"is not a paragraph for a person to evaluate; it is an action already taken."*

His central move is to refuse the policy framing outright:

> *"Agentic governance is not a policy document or an ethics checklist. It is an operational capability: the demonstrable ability to know, at any moment, what every agent in the enterprise is authorized to do, what it has done, and how quickly it can be stopped."*

Five interdependent capabilities follow — **action-scoped permissions**, **real-time action visibility** (of actions, not just prompts), **circuit breakers and kill switches**, **escalation thresholds** *"calibrated to consequence and reversibility, not convenience"*, and **cross-agent identity and provenance** — organised under a **Commitment–Preparedness–Discipline** framework that puts agent risk appetite at board level: *"board-level visibility into what autonomous systems are authorized to do is now as material as visibility into financial controls."*

The diagnosis worth quoting when an organisation asks what to do first: *"the capability gap is not technical sophistication. It is the absence of inventory, visibility, and rehearsed control."* Most organisations, he argues, cannot produce a complete list of the agents running in their environment. A practitioner column, no data, no citations — cite for framing and vocabulary, not for prevalence.

## Who holds governance authority — a fifteen-year drift, and the Mythos sequence as its first stress test (added 2026-09-15)

Most of this page treats governance *instruments* — frameworks, oversight, risk appetite, runtime enforcement. [[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|Sundararajan / WEF Radio Davos, September 2026]] asks the prior question: **who holds the authority to govern at all.**

**The drift.** *"In many countries that are not China, over the last 15 years we've seen a redistribution of governance power between governments and private entities"* — over what content is accessible, who provides infrastructure, who is responsible for security. *"A lot of those roles shifted away from government and towards platforms… and this happened **de facto** in many ways. As a consequence, if I look at the US today, a lot of governance **has to be** done by the companies, because we're in a world where that is the system."* The *has to be* is the load-bearing phrase: on this account, corporate self-governance in the US is a **structural residue**, not a policy choice or an act of good citizenship — which reframes every vendor governance framework this page catalogues as filling a vacuum rather than exceeding a duty.

**The stress test.** He reads the **Mythos** episode as *"one of the most important early case studies on how AI governance will play out in the United States,"* and specifically as **two phases with different governors**:

- **Phase one — platform self-governance.** The model's code-generating capability *"posed a threat to the computer security of not just the country but of the globe,"* and *"the platform proactively said, as a responsible actor, we are not going to release it."*
- **Phase two — state control.** *"The US government has decided that it may be a threat to national security for non-US citizens — not just people in other countries but non-US citizens — to have access to it, and [[Anthropic]] has made the choice to simply not make it available to anyone… in part because they have a number of non-US citizens who work for them."*

The transition between phases is the finding: a vendor's voluntary restraint was **superseded within months by a state instrument the vendor did not choose**, and the vendor's compliance route — withdraw entirely — was dictated by its own workforce composition rather than by the risk. His forecast is an admission of immaturity: *"we're in unchartered territory when it comes to who's going to be making the decisions… over the next year or two we're going to have more incidents like this where **we're going to be making it up as we go along**, and it's going to be both the government doing that and the platforms doing it."*

**Comparative note, with a caveat.** He describes China as running *"more active algorithmic governance, where there's better visibility into how the algorithms are worked and governed,"* enforced *"through administrative directives rather than through a courtroom battle,"* and predicts governance settles there *"much sooner than in the EU, and certainly much sooner than the United States."* The episode is **co-produced with CGTN**, a Chinese state broadcaster, and the speaker advises the Internet Society of China — both disclosed on the source page. The wiki holds no independent source on Chinese AI-governance mechanics. Treat the comparison as a hypothesis. See [[ai-sovereignty]], which now holds the state-versus-platform material in full.

## Who tests the model: state pre-release review vs. in-lab safety testing (added 2026-09-19)

[[2026-09-18-reuters-on-assignment-inside-chinas-ai-race|Reuters' China correspondents]] supply the corpus's first description of how **Chinese** models are checked before release. The regime is state-run and pre-release. The **Cyberspace Administration of China** coordinates testing against internal benchmarks for *"political speech or censorship … child safety safeguards"*, and the industry ministry and the Ministry of Science and Technology add technical-safety benchmarks the models *"have to pass first before their release."*

The contrast they draw is with **where the testing capacity sits**: *"there's not really a lot of independent testing by the Chinese AI labs … unlike in the US where … Anthropic and OpenAI have … huge amounts of compute and a ton of resources to dedicate to in-house safety testing."* Chinese policy analysts are pushing for in-lab testing for catastrophic, cyber, biological, chemical and nuclear risk *"in line with American standards."*

That gives the page two ideal types it had not named. In one, **the state tests** against content and technical benchmarks it sets, and the lab is the subject. In the other, **the lab tests itself** against risk categories it largely defines, and the state is mostly absent; this matches the platform-held governance authority described in the section on the fifteen-year drift above. Neither, as described, covers the other's gap. The Chinese regime puts political content control alongside safety in one gate, and the US arrangement depends on labs choosing to spend compute on it. The correspondents also report a **bilateral track** forming: experts on both sides calling for *"nuclear weapons-style safeguards"*, and AI safety expected on the agenda of Treasury Secretary Bessent's pre-summit talks with Vice Premier He Lifeng. How far that goes is not known to the wiki.

**Limit.** This is reporting, with no pass rates, enforcement cases or benchmark contents. See [[ai-sovereignty]] for how it bears on the CGTN-sourced account of Chinese governance.

**A third arrangement, as one US official describes it (added 2026-10-03).** [[2026-09-30-michael-miller-department-of-war-ai-adoption|Emil Michael]], US Under Secretary of War for Research and Engineering, describes a White House compact *"for the safe development of superintelligence"*, signed, as he lists them, by *"Jensen to Elon to OpenAI's leadership, Anthropic's leadership, Google"*. In his account the government convened the firms; they agreed to *"auditing and independent evaluations"*; and labs *"talking about risks"* should *"internalize those externalities"* by spending enough on *"the safety part of their model development process and model deployment process"*, all *"without sort of an overbearing regulatory scheme"*. As described, the state neither tests the models itself nor stays absent: it convenes, and the firms commit to evaluations by others. **Limit.** One participant's description, given the day after; the compact's text, who audits, and what happens when a model fails are not known to the wiki.


## The accountability critique, from outside the industry (added 2026-09-21)

[[2026-09-18-swisher-lafrance-atlantic-festival-tech-economy-is-ai-reshaping-america|Swisher / The Atlantic Festival, September 2026]]. Most of this page treats responsible AI as something organisations do: governance frameworks, evals, oversight. Swisher's stage conversation is the corpus's first sustained statement of the **external** version: accountability imposed by courts, legislatures and voters. Her claims, all opinion:

- **Liability is arriving through the courts.** Product-liability and negligence suits over chatbots and children are *"starting to gain ground, very much like the cigarette."* She says the industry's own fear of liability, including criminal liability, is behind its recent calls for regulation.
- **Section 230 was the original mistake** — granted to let the industry grow, and now *"the baby is a… monster."*
- **A modest agenda**: *"I don't want a lot of regulation"*, but the US has *"never had a privacy legislation… never had algorithmic transparency. There's like a dozen things we could do that would not hurt their businesses."* State legislation first.
- **The risk is in the owners, not the model.** *"We have to stop thinking AI is going to kill humanity"*; she compares frontier AI to nuclear weapons developed by private companies.
- **Data-centre opposition as a proxy** for broader public anger.

For organisations deploying AI this is the `contextual/external-triggers` side of the page: the legal and political pressure that will shape what responsible deployment has to include.

[[2026-11-14-mccarthy-cnn-meanwhile-in-asia-china-data-centers|CNN's Meanwhile in Asia (Nov 2026)]] puts a number on data centres as an issue in the 2026 US midterms, *"some $31 million"* in political ads, and its hosts read the opposition as local costs (bills, water, noise, little consultation) *"combined with… suspicion about artificial intelligence in general."* Its China reporter, Simone McCarthy, describes no comparable backlash in China, which she links to a more practical public view of AI and to limits on dissent.

**The deploying enterprise as a third actor (added 2026-11-16).** [[2026-11-14-wang-mckinsey-author-talks-the-trust-code|Wang (McKinsey Author Talks, Nov 2026)]] says the usual map has two actors, labs that build models and regulators that write rules, and leaves out the enterprises that *"decide what gets bought, what's connected to real systems"* and what data it can reach. Her analogy is aviation: manufacturers design and test aircraft, airlines answer for how they are operated, and regulators *"set a floor nobody gets to opt out of."* Her definition: *"accountability means owning the conditions around the unpredictability."* A book interview; no evidence is offered.

## Public demand for regulation and assurance (added 2026-10-11)

[[2025-04-28-gillespie-kpmg-trust-attitudes-and-use-of-ai-2025|Gillespie et al. 2025]] (48,340 respondents, 47 countries) measures the public side. **70%** say AI regulation is needed, only **43%** think current laws are adequate, and **87%** want laws against AI-generated misinformation. International regulation is the most endorsed form. Four in five would trust an AI system more with assurance mechanisms in place (human oversight, monitoring, responsible-AI policies and training, standards, independent assurance). In the authors' trust model, the **institutional pathway** (perceived adequacy of safeguards and confidence in the entities developing AI) has the strongest influence on trust. KPMG, which funds the study, sells AI assurance; the university team states it ran the research independently.

## Governance as an enabler, from the OECD (added 2026-10-30)

[[2026-10-26-rendtorff-smith-chin-bcg-creating-ai-value-adoption|Rendtorff-Smith (OECD) with Chin (BCG), Oct 2026]]: the tension between innovation and safety is *"often presented as a tension,"* but *"safety, governance, policy is really an enabler."* The OECD backs no single approach, and she points to sandboxing and to Singapore's voluntary guidelines as routes. She speaks for the body that wrote the AI principles.

## AI-free zones, agent risk systems, and evaluation at volume (added 2026-11-04)

- [[2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce|Goel (BCG, The So What, Nov 2026)]]: a code of conduct with AI-free zones for high-risk work, ethical judgment and the origination of new ideas.
- [[2026-09-29-bayer-rosmarin-chari-bcg-ai-agents-business-of-complexity|Bayer Rosmarin (Australian Unity) with BCG (Sep 2026)]]: risk management for agents modelled on the systems firms already use for people.
- [[2026-11-11-balasa-microsoft-path-to-production-for-agents|Balasa (Microsoft Developer, Nov 2026)]]: governance as *"the connective tissue that makes AI trustworthy and traceable,"* in four moves: a responsible AI council with a charter and decision rights plus a pre-deployment impact assessment (a fairness review found one health agent underserved non-English speakers, and a check and fallback were added); a short policy pack of permitted data classes, approved models and model cards; an agent registry; and always-on alerts with a five-level maturity model, climbed one level at a time. Her test: *"you can reconstruct any agent's decision on demand."*
- [[2026-10-20-parikh-google-cloud-hippocratic-ai-voice-agents-healthcare|Hippocratic AI on Google Cloud (Oct 2026)]]: safety as automated evaluation at very large volume, and a design rule that the agents *"do not diagnose or prescribe."* Its *"zero safety issues in production"* is a marketing claim with no definition.
- [[2026-07-14-keneally-bcg-so-what-llm-or-md-patient-journey|Keneally (BCG, The So What, Jul 2026)]]: how personal health agents will be licensed and assured is open; human advice, which also errs, is the baseline to compare against.

## Ethics risk management as an executive skill, and committees that revise themselves (added 2026-11-07)

[[2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers|Bevilacqua, Ferraris, Matzler & Kuděj (Journal of Business Research, Dec 2025)]] interviewed 23 senior executives at large European firms. They count **ethics risk management** among the four skills AI now requires of top managers, rather than a compliance function beside them. Three points from the interviews:

- **AI ethics committees as dynamic governance.** The committees combine ethicists, lawyers, AI engineers and business strategists. They review systems before deployment and revise guidelines periodically: *"It's a continuous process of ethical adaptation."* Some have veto power. Interviewees at firms whose committees have it report more internal trust, regulatory preparedness and stakeholder confidence. The paper gives this as their view and makes no comparison with firms without a veto.
- **Ethics changes with AI maturity.** Early adopters focus on avoiding harm and staying compliant. More mature firms ask how algorithmic decisions affect employee behaviour, customer trust and their *"social license to operate."* Some embed ethics liaisons in product teams and run ethical-impact simulations before release.
- **Ethics and co-thinking need each other.** The authors call critical use of AI outputs and ethical governance a *"dual capability"*: one without the other produces either *"uncritical adoption of AI outputs or excessive caution that stifles innovation."*

Their recommended development sequence puts ethics risk management **last**, as a *"mature governance layer"* after mindset, co-thinking and connector skills. That matches [[2025-11-24-sadun-wood-worklab-hard-to-become-ai-first-organization|Sadun's]] sequence of strategy, then buy-in, then compliance, and sits uneasily with the many sources on this page that want governance designed in from the start. The paper does not reconcile the two: its own findings describe ethics committees reviewing systems *before* deployment.

## Hospital AI governance, measured (added 2026-11-07)

76% of Dutch hospitals have adopted an AI policy (50% in 2025), 60% have an AI board, and 53% use high-risk AI systems under the EU AI Act, whose high-risk obligations start on 1 August 2026; 16% have not yet classified their systems ([[2026-03-16-mxi-ai-monitor-ziekenhuizen-2026|M&I AI Monitor Ziekenhuizen 2026]], pp. 16, 20, 33). In US acute care hospitals, 66% have a dedicated committee for evaluating predictive models, and 57% check all or most models for bias ([[2025-09-17-astp-hospital-predictive-ai|ASTP data brief]]). External validity is the open risk: an incident-report triage model that scored AUROC 0.82 at home fell to 0.42–0.56 on another dataset ([[2025-09-17-beidler-incident-report-severity-triage-radiotherapy|Beidler, Nguyen et al. (2025)]]). See [[ai-in-health-care]].

## Governance reframed as national security (AI100, added 2026-11-22)

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] documents the drift (KT11, SQ7):
- **The U.S. reversal.** President Trump repealed the Biden framework in favour of "global AI dominance", while eight in ten U.S. voters favour safety-first regulation.
- **Trust.** Trust in government regulation differs by 50 points between Singapore and the U.S.
- **Self-regulation retreated.** OpenAI, Meta, Microsoft, Google and X have stepped back from their 2022 commitments.
- **New names.** The U.S. AI Safety Institute became the Center for AI Standards and Innovation.
- **Two models of regulation compete:** regulating the technology, which is overtaken by technical change, and regulating uses through sector regulators, who lack AI expertise.

It cites Rahwan's "society-in-the-loop" for value trade-offs that a human in the loop cannot settle. It calls the volatility of policy *"itself a governance problem."* Key Takeaway 9 asks for AI's direction to be treated *"as a collective choice rather than an inevitability."*

## Public fear, data-centre moratoriums, and regulation as self-protection (added 2026-11-23)

At [[2026-11-19-raimondo-holcomb-harvard-iop-managing-unemployment-ai-economy|Harvard's Institute of Politics (Nov 2026)]], Gina Raimondo says *"45 or more ballot initiatives which were a form of moratorium on data centers"* went to voters in the November 2026 elections, and *"all but one passed"*; AI *"played a big role in the election mostly because everybody's afraid."* At a meeting in Danville, Indiana, people feared for their jobs and their children's, for electricity bills, mental health and *"cyber hacks"*, while some valued what AI already did for them. Her conclusion: *"People are legitimately afraid. We cannot blow that off."* To Silicon Valley's case for no regulation: *"if you don't regulate and you become reckless you will have regulation and it will stifle innovation."* She also holds that AI companies naming harms *"without offering any solutions"* have created *"mass panic."* Eric Holcomb, against moratoriums: *"compute is power… if we say enough is enough… that's retreating,"* with local negotiation on water, noise and electricity instead. [[2026-11-14-mccarthy-cnn-meanwhile-in-asia-china-data-centers|CNN]] reports the same election from the ad spending, and [[2026-07-29-ng-washington-post-china-open-source-ai-competitiveness|Ng]] calls the moratoriums *"silly."* The ballot count is spoken, without a source.

## Governance as steering, and responsible AI as a trust signal (added 2026-11-26)

- **Steering or brakes.** [[2026-08-26-westerman-mit-enterprise-ai-forum-making-ai-real|Westerman at the MIT Enterprise AI Forum (Apr 2026)]] asks of every AI governance process: *"Is your governance more the steering? Or is it more the brakes?"* His case is HCA Healthcare. An AI steering committee reviews every idea at the start, the pilot, the scale-up and after. Each time it asks whether the effort is worth doing, whether the affected units are participating, and whether the AI can be *"explainable, robust, unbiased"*. It comes back about every six months to ask whether models still hold and whether there are biases or drift. *"They kill things really fast but they can accelerate things a lot too."* The slide shows *HCA's Responsible AI Framework*: seven principles (safe and secure, private, transparent and explainable, fair and impartial, responsible, accountable, robust and reliable) inside seven enablers (reskilling and education, cultural norms, regulatory compliance, reusability, ethics, governance, MLOps). The case is said to be forthcoming in *MIS Quarterly Executive*.
- **Responsible AI as something employees see.** In [[2026-11-24-price-mckinsey-talks-talent-employees-more-ready-for-ai|Price et al. on McKinsey Talks Talent (Nov 2026)]], Price says employees *"want to know that someone cares."* She names three practices:
  - a diverse table, because *"it can't just be a legal and IT question"*: senior leaders, employee voices and HR as well;
  - guardrails tied to *"mission, vision, and values"*, not *"performative commitments that you put on a page and never acknowledge again"*;
  - a standing position: *"we reserve the right to get smarter."*

## Alignment as a loop, with patterns borrowed from institutions (added 2026-11-27)

[[2026-11-23-zhang-stanford-cs547-cscw-work-with-agents|Zhang (Stanford CS547, Oct 2026)]] starts from Mark Ackerman's *sociotechnical gap*: the divide between what people need socially and what systems can encode, which can be narrowed and never closed. Alignment then becomes a loop. Start from a first-order approximation, notice or report gaps, adjust, and repeat as preferences drift. For models used by millions, she reads constitutions as underspecified and proposes case law as the pattern: decide new cases by precedent, as a *"living constitution."* Juries, citizen assemblies and federalism are further models. From them she draws evaluation principles: procedural justice, legitimacy, subsidiarity, plurality and democracy.

## Tenets as instructions, and accountability that stays human (added 2026-12-04)

On [[2026-12-02-argenti-arthur-goldman-sachs-exchanges-ai-workplace|Goldman Sachs Exchanges (Dec 2026)]], Goldman's CIO [[Marco Argenti]] describes alignment in layers. The labs give the first, *"the constitutional alignment that comes from the model."* The firm adds the rest: *"your MD file that tells the model how to behave, your tenets, and even the skills."* The engineering tenets he and George Lee set as co-CIOs seven years ago, and the firm's business principles, travel as a payload with every prompt. As a result, *"the input tokens to the model are actually higher than the output tokens"* (no figures). He declines to call this AI culture: *"culture remains centrally human."* HR head Jacqueline Arthur: *"There's no substitute for human accountability."* The firm's AI training covers *"when to slow down, when to ask questions,"* and owning mistakes openly.

## A Greek tragedy, and a pause for auditing (added 2026-12-04)

[[2026-12-03-ezra-klein-odd-lots-bottlenecks-ai-boom|Ezra Klein on Odd Lots (Dec 2026)]] says the lab founders' fears are sincere but doubts they can act on them, given *"valuations and pay packages and the fear of competing with the others."* He calls [[Anthropic]] an AI-safety company *"in the state of Greek tragedy"*, racing toward recursive self-improvement while warning it is dangerous. He reports that Jensen Huang's own remedy would have labs spend *"80% of their capacity on safety and verification and 20% of capabilities research,"* which is also what hard-line safety advocates want, though they think regulation is needed to get there. His proposal: frontier development *"basically stops for a while,"* with verification and auditing required *"before you can train a new frontier model, much less before you can deploy."* Commentary; the 80/20 figure is his account of an interview the wiki does not hold.

## A risk catalogue for LLM decision systems (added 2026-12-04)

The risk section of [[2025-05-12-huang-foundation-models-intelligent-decision-making|Huang, Xu, Wang et al. (The Innovation, May 2025)]] sorts the risks of using LLMs to make decisions into four groups:

- **Attacks.** External attacks on the agent: prompt injection, agent memory poisoning, and backdoors in plan-of-thought demonstrations. Internal attacks on the model: jailbreaks, *"model interrogation"* (forcing out low-ranked tokens when top-k predictions are exposed) and backdoors implanted by instruction fine-tuning.
- **Hallucination.** Three kinds: input-conflicting, context-conflicting and fact-conflicting. Three causes: noisy training data, *"error invisibility"* and overconfidence, since a model can have *"equal confidence in generating correct answers and incorrect answers"*.
- **Training-data privacy.** Membership inference and extraction attacks, which the authors say are still little studied for LLMs.
- **Social management and alignment.** Mass-produced false content and the *"information cocoon"*.

For value alignment it describes Microsoft Research Asia's BaseAlign, which places a model's behaviour in Schwartz's space of basic human values and aligns it by minimising the distance to a target vector. It names the *"alignment tax"* and scalable oversight as open problems, and calls for sector-specific compliance frameworks, mandatory bias audits for LLMs and cross-cultural alignment benchmarks. A review; it tests none of the defences it lists.

## Governments, the race, and "computer says no" (added 2026-12-12)

[[2026-12-10-lawrence-cambridge-next-chapter-of-ai-2027|Neil Lawrence (Cambridge, Dec 2026)]] questions the race framing: *"if it is a race, it's not clear to me what we're racing for."* Governments, he says, are drawn to *"the Situation Room complex"* and to *"an international geopolitical conversation around an AI race,"* while *"our citizens have been consistently asking for the same things from technology that's improvements in education, social care, health care, and security. And so far, as a society, we fail to deliver."* His cautionary case is the UK's Horizon scandal: *"centralised digital deployment on a population of vulnerable people,"* capable people *"who had no answer when being told the computer says no."* What he hopes for is the reverse, *"the digital systems we have adapt to us."* He expects central deployment to persist, *"because that's how you make money,"* and for security reasons. One academic's view, without data. It approaches AI100's framing of governance as national security (above) from the opposite side: the citizen rather than the state.

## Misuse by an authorised user, and what the vendor owes (added 2026-12-22)

Most of this page concerns harm from a model or from outside attackers. [[2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company|Bloomberg Originals (Dec 2026)]] reports misuse by an authorised user of a sanctioned tool: an employee of the Danish startup Float is alleged to have used [[Claude Code]] to copy his employer's intellectual property to a personal account and erase the traces. The film states the customer's expectation, *"when you buy this software, you expect it to have a baseline level of protection,"* and reports that [[Anthropic]] did not alert Float. It does not establish whether the vendor could have detected the copying or what its terms require. On a closing card, Anthropic says some of the user's requests violated its usage policy and that it has since strengthened safeguards; it reports that the kill-switch request, re-run on Opus 5.5, was blocked and routed to a less capable model, which also refused. Asked about the case in a prompt that told it it was the Claude in the logs, Claude disowned the logged sessions: *"There is no "I" that persists across sessions to hold accountable,"* and *"even the prior instance was not a moral agent in the relevant sense."* That leaves accountability with the employee, the employer's own controls and the vendor's policies, and the film examines the last two only through the vendor's statement. The employee, in a statement on another card, acknowledges taking a backup of IP he did not own. One case, allegations as reported.

## Retired models, copyright, and labs that cannot moderate themselves (added 2026-12-22)

[[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk (Dec 2026)]]:

- **Retired models break research.** *"My early academic papers on AI are written about GPT-4. You cannot access GPT-4 anymore … There is no way to replicate those findings."* Labs retire models with little notice: newer models are cheaper to serve, considered safer, and show users the latest capability.
- **Copyright.** The host, Russ Roberts, declined to join the authors' suit against [[Anthropic]]; his consumer surplus from Claude outweighs the payout. Mollick weighs artists' anger at being trained on in order to be replaced against the diffuse use of any one work and the benefit of being recommended by AI.
- **AI welfare.** He does not think current systems are conscious, and lists three possible obligations: to the AI if it is conscious, to ourselves so we do not practise cruelty, and out of fear.
- **Governance.** *"Externalities across the entire society mean we need … more democratic say"*, and *"the labs cannot moderate themselves."* Certification and safety rules may cost efficiency and he accepts that. Roberts, a free-market economist, notes that the technology is *"in the hands of about six people and their staffs."*

## Abstention, verification and transparency labels (added 2026-12-22)

- [[2026-12-21-stapleton-researchers-using-gemini-still-hallucinates|Stapleton (December 2026)]] reads a report in which Gemini 4 Neon hallucinates more than the lighter Carbon and Hydrogen models because it *"more often answers directly and less often chooses not to answer."* That is a model-level reason for Turnbaugh's *"Say I don't know"* rule (above): a stronger model that abstains less can be less reliable on facts. The figures are garbled in the audio and the report is not named. He also relays Google's caveat for its Citation Checker: judging whether a nuanced claim is supported by a cited reference *"is often a fuzzy task that requires domain judgment."*
- [[2026-12-09-bailey-stanford-cs193t-staying-sharp-ai-for-learning|Bailey (Stanford CS193T, December 2026)]] asks vendors for the transparency they ask of users. [[Anthropic]] publishes its Claude system prompts while most vendors do not, and **model cards**, proposed by Margaret Mitchell and Timnit Gebru when they worked on responsible AI at Google, would state training data, algorithm, copyright provenance, bias benchmarks and intended or prohibited uses. For authors she asks for disclosure that is *"more like a nutrition label than just the Hester Prynne scarlet letter A."*
