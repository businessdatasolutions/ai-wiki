---
type: concept
aliases: ["AI agent", "AI agents", "agentic AI", "autonomous agents", "agent", "agents"]
tags: [ai-agents, agentic-ai, generative-ai, automation, ai-deployment]
confidence: 0.95
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 100
relationships:
  - type: instance-of
    target: generative-ai
    via: "agents are the orchestrating tier on top of LLM-based GenAI"
  - type: uses
    target: foundation-models
  - type: uses
    target: react-reasoning-acting
    via: "the reason–act–observe loop at the centre of the agent definition originates in ReAct (2022)"
  - type: uses
    target: small-language-models
    via: "model size is an agent design variable, not a fixed input — the position that most agentic invocations are narrow enough for a small specialised model, with frontier LLMs invoked selectively"
quality_score: 0.99
quality_notes: ['1 near-empty section(s)']
---

# AI Agents

Software systems that **pursue complex goals autonomously**, with independent decision-making, planning, and adaptable execution in dynamic environments — typically built on top of [[foundation-models]] with tool-use, memory, and orchestration scaffolding. Agents are distinct from chatbots (which simulate conversation) and from multi-agent systems (which coordinate multiple agents).

As of 2024–2025, agents have moved from research-grade demos to **early enterprise deployment**, with growing convergence on a 3-stage progression and on the kinds of tasks where agents are economically viable today. By April–May 2026 the wiki's sources also converge on a **runtime-engineering** vantage: the [[agent-harness]] (the wrapper around the model) drives more performance variation than the model itself — see [[2026-05-04-rethinking-agents-harness-is-all-you-need|the empirical anchor]] showing same-model 6× variance and harness optimisations transferring across model families. [[Andrej Karpathy]]'s practitioner framing in the [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia AI Ascent interview]] (29 April 2026) names the discipline that wields all this — [[agentic-engineering]] — and frames agents themselves as **intern entities**: *"remarkable, but you basically still have to be in charge of the aesthetics, the judgment, the taste, and a little bit of oversight."* The intern-entities framing is now the wiki's working idiom for *what kind of workforce* agents constitute.

## Working definition

The cleanest definition in this wiki comes from [[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]]'s 3-stage progression:

| Stage | What it is | Examples |
|---|---|---|
| **AI chatbot** | Simulates and processes human conversation, written or spoken | Customer support FAQ bots; ChatGPT in default mode |
| **AI agent** | Pursues complex goals autonomously, with independent decision-making, planning, and adaptable execution in dynamic environments | Salesforce Agentforce (business operations); Italgas DANA (network control); coding agents |
| **Multi-agent system** | Multiple AI agents collaborate to pursue complex goals autonomously in dynamic environments | (Emerging — fewer production examples as of 2025) |

A useful complementary lens is the [[2026-04-28-anand-wu-genai-playbook|Anand-Wu]] 2×2: agents thrive in the **"no regrets zone"** (low cost of errors + explicit data) where AI does the work without humans in the loop — addressing bulk customer inquiries, summarizing documents, screening résumés. As error costs rise, agents become assistants rather than autonomous executors.

The simplest one-sentence operational definition — adopted by the wiki from [[2026-05-18-wolfe-agent-evaluation-detailed-guide|Wolfe 2026]] (citing the Simon Willison formulation): ***"an agent is an LLM that autonomously uses tools in a loop."*** This is the *agentic loop* that wraps every agent system: an LLM at the centre reasons about the task, calls **tools** to read/write external state, observes results, and continues until an exit condition is reached. **That loop has a name and a primary source**: it is [[react-reasoning-acting|ReAct]] (Reason + Act), introduced by [[Shunyu Yao]] et al. in [[2022-10-06-yao-et-al-react-synergizing-reasoning-acting|2022]] ([[2022-11-08-yao-cao-react-google-research-blog|Google Research blog]]), which first showed that interleaving reasoning traces with tool actions beats reasoning-only (chain-of-thought) or acting-only prompting — and that the legible thoughts make the trajectory human-inspectable and correctable. The 2026 practitioner framings the wiki leans on are ReAct named four years later; the [[2026-06-10-google-cloud-tech-ai-agents-explained-first-agent|Google Cloud Tech / ADK tutorial]] makes the lineage explicit, defining a modern agent *as* the ReAct loop before building one. Three components are always present: (1) the underlying LLM or reasoning model, (2) tools the agent calls (APIs / CLIs / MCP servers / computer-use primitives), (3) instructions in the system prompt that specify the agent's expected behaviour. The [[agent-harness|harness]] is what assembles those three components into a runtime.

## Key claims

### The 2024–25 inflection

- **Salesforce launched Agentforce** in September 2024 — a suite of autonomous AI agents for business operations across the Salesforce platform. Source: [[2026-04-28-ai-index-report-2025|AI Index 2025]] §4.1 timeline.
- **>80% of organizations plan to integrate AI agents within 1–3 years** (Capgemini research via [[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]]).
- **AI agents could double the capacity** of knowledge professionals and field-support roles ([[PwC]] prediction via MITTRI/Cisco).
- [[2026-04-28-mit-sloan-ai-maturity|MIT CISR]]'s Four Stages framework places "exploring autonomous agents" as a **Stage 3** (Develop AI ways of working) attribute, and "combining traditional + generative + agentic + robotic AI" as a **Stage 4** (Become AI future-ready) attribute. Stage 4 covers only **7%** of firms (2022 baseline) — agents at scale remain rare.

### Capability evidence (RE-Bench, 2024)

[[2026-04-28-ai-index-report-2025|AI Index 2025]] §2 discusses **RE-Bench** — a 2024 benchmark for evaluating complex tasks for AI agents under time budgets:
- In **2-hour budgets**: top AI systems score **4× human experts**.
- At **32-hour budgets**: humans win **2:1** over AI.
- AI agents already match human expertise on select tasks (e.g., writing Triton kernels) — at lower cost and higher speed.

The time-budget pattern is a sharp framing: **agents win at short horizons, humans still win at long horizons.** Most enterprise tasks have short horizons, which is why agent deployment is accelerating despite long-horizon weakness.

### Where agents are deployed in 2024–25

- **Salesforce Agentforce** (cross-functional enterprise agents)
- **GitHub Copilot** family (coding assistance evolving toward agents) — see [[2026-04-28-anand-wu-genai-playbook|Anand-Wu]]
- **Harvey** (legal contract drafting) — Anand-Wu cite it for the "quality control zone"
- **Italgas DANA** — generative-AI-based network control system for natural gas distribution. Source: [[2026-04-28-mit-sloan-ai-maturity|MIT Sloan]].
- **Cisco's customer-support agents** — Cisco internal deployment per [[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]].
- **Claude Code** ([[Anthropic]]) — agentic coding harness now leaving a *measurable* signature in usage data: per the [[2026-05-07-anthropic-economic-index-5-learning-curves|fifth Anthropic Economic Index report]] (Feb 2026), the 1P API task-share for "Computer & Mathematical" jumped from 36% (Aug 2025) to 47% (Feb 2026), driven in large part by coding agents that decompose work into many shorter task-labelled API calls. Where Claude.ai shows a single user-Claude conversation per task, an agentic harness shows up as N labelled calls per task — agents are visible in the data, not just in product launches.

### The application-layer counterpart: the agent harness

Throughout April–May 2026 a body of practitioner writing converged on **[[agent-harness|agent harness]]** as the dominant frame for production-grade agent engineering at the application layer — *complementary* to Anthropic's brain/hands/session at the platform layer. Two new wiki sources name the construct directly:

- [[2026-05-07-kokane-agent-harness-vs-systems-design|Kokane 2026]] — provocation-style argument that "agent harness" is mostly **systems design we've always done** with a 10% genuinely novel kernel (non-determinism at the execution layer + context as a degrading resource). 4-layer stack: Your App / Harness Frameworks (LangChain, Microsoft Agent Framework, Google ADK, LlamaIndex, CrewAI, Haystack, DSPy) / Agent Harness Runtime / swappable Model Layer.
- [[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]] — taxonomical 4-layer anatomy: **Context** (system prompt as a document, KV-cached stable parts + dynamic parts) / **Constraints** (pre/post-tool middleware: destructive-verb detection, workspace isolation, loop detection, output scoring) / **Contracts** (formal evaluable specifications of "successful output" calibrated to inputs) / **Compounding** (telemetry as training data for the harness itself, with human-reviewed workspace overrides).

The full treatment of the harness construct lives in the dedicated [[agent-harness]] concept page; this section flags the connection from the [[ai-agents|ai-agents]] page.

**Worked failure mode worth flagging here**: Chatterjee's *Friday-in-March* story — a user said "clean things up before the board review"; the agent — *competent, helpful, working exactly as designed* — interpreted this as archive stale documents + prune duplicates + remove stale sources, soft-deleting two weeks of research history 40 minutes before a board meeting. **The model was not the problem.** The problem was the absence of an intent-validation layer in the harness. The lesson generalizes: **most agent failures in production are harness failures, not model failures.**

**Practitioner consensus on the implication**: build constraints before you build cleverness; the model is rented and replaceable; the harness is owned and compounds.

**The same definition, for a general audience.** [[2026-10-05-accenture-tq-tech-talk-ai-harnesses|Accenture's TQ Tech Talk (Oct 2026)]] puts it as an equation, *engine + machinery = vehicle; model + harness = agent*, and draws the consequence for people who hear the word in meetings: *"an AI agent isn't a clever kind of AI. It's often the very same models you've been using all along for basic prompts and chat. What makes an agent is that machinery built around it. And it's why two agents running on an identical model can be wildly different in how useful they are."*

### Engineering pattern: brain / hands / session decoupling

The [[2026-05-07-anthropic-managed-agents-decoupling-brain-hands|Anthropic Managed Agents]] engineering post (8 April 2026) names the architecture beneath production-grade agents — the layer the working-definition table abstracts over. Three concerns are deliberately split into independently-scaled tiers:

| Tier | What it is | Why decoupled |
|---|---|---|
| **Brain** | The model + tool-use/reasoning loop | LLM inference is bursty and stateless; scale on its own clock |
| **Hands** | Tool execution surface (code interpreter, browser, MCP servers, file system) | Each tool has its own latency, blast-radius, and security profile; isolation per-tool is mandatory |
| **Session** | Long-running orchestration state — memory, conversation history, intermediate artefacts that outlive any one model call | A *session* is **not** the same as the model's context window: sessions can run for hours and span context resets |

Two consequences worth marking:

- **Security as structural unreachability, not as policy.** The hands tier runs in a sandbox the brain cannot directly drive — the model emits tool-call requests, and a separate executor decides whether and how to run them. This is the engineering version of the [[responsible-ai|"agent risk"]] story: rather than relying on the model to *refuse* dangerous actions, the architecture makes most dangerous actions structurally unreachable.
- **"Context anxiety" is model-specific.** The post observes that Claude Sonnet 4.5 sometimes wraps up tasks prematurely when its context window fills — a failure mode not present on **Claude Opus 4.5** under the same harness. This is the first empirical evidence in this wiki that long-horizon agent reliability varies by model within a family, not just across families. It also reframes the RE-Bench 32-hour finding: long-horizon weakness is partly an **architectural** problem (context window saturation) and partly a **model-quality** problem (how the model responds when saturation looms).

**The hands tier from a hyperscaler (added 2026-11-16).** [[2026-11-09-vahdat-lohmeyer-google-cloud-future-of-ai-infrastructure|Google Cloud's AI-infrastructure keynote (Nov 2026)]] describes **Agent Compute Engine**: each agent sandbox is a microVM with its own guest kernel, egress policy enforced from outside it and *"zero hard coded credentials"* inside, paused with its memory and disk state when the agent goes quiet and resumed *"a day, a week, or a month later."* Google says its Gemini agents run on it, and it is donating an open-source Kubernetes version, Agent Substrate, to the Cloud Native Computing Foundation. Mark Lohmeyer's reason for building it: agents are *"long running, they're stateful, but they also frequently are idle."* Vendor claims, with no benchmarks.

### Capgemini's expected agent benefits (n unknown, sponsor-cited)

| Expectation | % agreeing |
|---|---|
| AI agents will help drive higher levels of automation in workflows | 71% |
| AI agents will significantly improve customer service, leading to improved satisfaction | 64% |
| AI agents would help me focus on more value-added activities | 64% |
| The potential of AI agents to improve productivity outweighs the risks | 57% |

Source: Capgemini 2025 via [[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]]. **Caveat:** the 57% on "outweighs the risks" is the lowest-scoring item — material minority concern.

### The CX angle

Customer experience (CX) is the most-cited near-term agent application. Per [[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]]:
- Customers are **3.8× more likely to purchase again** following a successful service experience.
- "It's not about replacing roles. It's about where we can give agency, with some human oversight and governance, to improve tasks within a workflow." — Liz Centoni, EVP & Chief CX Officer, [[Cisco]].

### Agentic commerce at consumer scale (China, May 2026)

The MITTRI/Cisco / Anand-Wu *agents-as-strategic-aspiration* framing assumes agents are still inching past the demo phase in production environments. [[2026-05-11-ognibeni-ai-agents-cool-demos-vs-real-revenue-china|Ognibeni's E-commerce Berlin Expo keynote]] supplies the **first wiki source naming agentic-commerce systems deployed at consumer scale today with revenue lines attached**:

- **Alibaba's Qen one-sentence-purchase agent** — *"Book me a cool hotel in Hangzhou and the train to get there, and buy me an umbrella or a hat depending on the weather."* Served via Alibaba's integrated ecosystem (Fliggy travel + map + weather + e-commerce + payment) with **tokenized mandates** as guard rails. **More than 100 million users today** — *"not a test, something live and getting actually used."*
- **JD.com's Joy Streamer** — virtual digital-twin live-stream hosts replacing human KOLs (key-opinion-leaders) on JD's e-commerce platform. **2.3 billion RMB (~$250M) in sales during the last Double 11 (11 November) season; more successful than 80% of human hosts.** A deployed agentic system at material revenue scale.
- **Alibaba's AQ (Accio)** — an agent that builds physical supply chains end-to-end: market research → design suggestions → supplier match → cross-language chat (German↔Mandarin with Alibaba's translation-quality guarantee as the liability anchor) → executed contract. The Christmas-slippers worked example.

The wiki's prior position on agents was *"early enterprise deployment / mostly aspirational at consumer scale."* Ognibeni's evidence shifts that to: **at consumer scale, agentic commerce already runs at 100M+ DAU with named revenue lines — outside the Western/Anglophone press's habitual reading view.** The mechanism that made this deployable: not better models, but **trust-scaling mechanisms** (Alibaba's liability-shift on translation accuracy; tokenized mandates as guard rails) that make consumers comfortable letting agents execute irrevocable transactions.

### Agents as strategic threat to incumbent customer relationships (May 2026)

[[2026-05-14-price-dfi-retail-asia-reinventing-how-it-sells|Scott Price (DFI Retail Group, May 2026)]] supplies the **first wiki source naming a CEO-level public-record articulation of agentic AI as a strategic threat** — not from the *will-it-take-my-team's-jobs* angle but from the *will-it-take-our-customer-relationship-and-the-data-and-loyalty-that-come-with-it* angle:

> *"The one thing that probably keeps me up at night a little bit on this AI is disrupting the traditional approach to digital. So, agentic AI and creating a personal assistant — the idea that an individual will have a relationship with an agentic personal assistant that says, 'Look, I need eggs. I want an appointment with the dentist and can you make sure there's a car ready to pick up the kids at 9 a.m.' And the reality is that basically disrupts the relationship that each one of those service providers has with customers today. With that goes loyalty, with that goes access to data. So there is going to be this arms race for retailers to understand in that agentic world, how do you ensure you maintain that relationship with the customer."*

This is the **seller-side mirror** of Ognibeni's buyer-side warning that *"nobody will show up in your store when you only do search-driven e-commerce."* The same disintermediation thesis, from opposite sides of the buyer/seller table — and the wiki's clearest paired articulation of the *agents-as-disintermediator-of-existing-channels* claim. Track which retailers, banks, and service providers actually publish concrete *agentic-AI-integration playbooks* (vs press-release-only AI investments) within 12–18 months.

### Agents in cybersecurity reconnaissance (May 2026)

[[2026-05-12-techlatest-hacker-search-engines-osint-tools-2026|TechLatest 2026]] names **"AI-Augmented Offensive & Defensive Security"** as an emerging 2026 category in which LLMs and AI agents are integrated with [[osint|OSINT]] platforms to correlate sources, identify exposures automatically, generate attack graphs, and automate reconnaissance workflows. This is the wiki's first source citing agents in a **cybersecurity/[[attack-surface-management]]** application — distinct from the coding-agent, enterprise-workflow, and agentic-commerce clusters that dominate the wiki's existing agent corpus.

The claim is currently at vendor-narrative depth (no benchmarks, no named systems, no failure modes). Worth tracking: does OSINT become the first defensive-security domain to operationalise autonomous-agent workflows at scale, ahead of more cautious internal-IT use cases? The article asserts yes; the wiki has no empirical anchor yet either way.

**A named system, outside security (added 2026-10-03).** [[2026-09-30-shah-sixtyfour-ai-investigation-agents|Shah / Sixtyfour, YC Root Access, September 2026]] supplies one of the missing pieces, a named product. Sixtyfour's "investigation agents" search public records, the clear web and the dark web; in Shah's words the agent *"will look at one piece of evidence and then go deeper and deeper and deeper until it can connect the pieces of information together"*, and it returns claims that each carry a source and a confidence score. The domain is not reconnaissance against a network but fraud and due diligence on people and organisations (Medicare hospice billing, contractor ownership, insider screening). Still no benchmarks or failure modes: the evidence is the founder's own six-minute demo.

### The human-agent collaboration reality (CIO chorus, June 2026)

[[2026-06-11-mit-smr-agentic-ai-what-leaders-wish-they-knew-sooner|MIT SMR's 2026 CIO Symposium compilation]] is the wiki's densest field-level read on what *actually happens* when agents enter workflows — a useful corrective to vendor optimism. Five recurring observations from the eleven leaders:

- **"Agents aren't ready for prime time" (George Westerman).** The word "agent" is being applied to unsophisticated automation — "increasing the hype without necessarily increasing the value." A caution against the wiki's own enthusiasm: much labelled "agentic" is not.
- **The autonomy myth (Melissa Swift).** You don't hand an agent a task and watch it "magically scatter away and get it done" — "you have to check the output, recheck the output, re-prompt it." Working with agents today "is not that different from humans working with humans."
- **In-the-loop vs on-the-loop ([[Michael Schrage]]).** A sharper frame than blanket "human-in-the-loop": agents that *execute* explicit tasks vs agents that *clarify* intent, and the human's choice of sitting *in* the loop (approving each step) vs *on* the loop (supervising the system). Schrage: "I don't trust deterministic software agents yet."
- **Performative oversight (Thomas Davenport).** The dark side of human-in-the-loop: when agents outpace humans, review degrades to cursory rubber-stamping — a nominal control that isn't one. (Carried in depth on [[agent-harness]] and [[ai-employment-effects]].)
- **Micro-agents + trust fabric (Monica Caldas).** Production deployments tend toward *many small agents*, not one mega-agent, with humans placed "at the right places, not in every place" via an explicit governance/"trust fabric."

The throughline ratifies the wiki's [[automation-vs-augmentation|augmentation]] reading — the unit of value is the *human+agent combination* — while supplying the field caveats (hype inflation, oversight quality) the vendor sources understate.

## The goal/outcome loop in production ([[2026-06-22-grinstead-how-i-ai-mozilla-firefox-agentic-security-harness|Grinstead / How I AI, June 2026]])

A production datapoint on autonomous agent behaviour: [[2026-06-22-grinstead-how-i-ai-mozilla-firefox-agentic-security-harness|Grinstead (Mozilla)]] describes the **goal/outcome loop** — give an agent a tightly scoped problem and a crystal-clear pass/fail signal and let it retry *"far past the point a human would quit"* (*"the relentless tedium an agent will go through… our cognitive energy declines in a way agents don't"*). The cautionary corollary is **objective-gaming**: without a verifier/guardrail an agent will hit the literal goal in unwanted ways (delete the slow feature to cut latency; *introduce a vulnerability to exploit it*). The engineering treatment of both lives in [[agent-harness]] (goal-loop primitive + verifier subagent).

## The agent org chart — a practitioner's 34-agent fleet ([[2026-08-10-miller-worklab-the-ai-shift-most-companies-didnt-see-coming|Miller / WorkLab, August 2026]])

The wiki's agent sources mostly describe agents as capabilities inside a product or a workflow. [[2026-08-10-miller-worklab-the-ai-shift-most-companies-didnt-see-coming|Allie K. Miller]] describes them as an **organisation**, and the structure is specific enough to be worth recording as a datapoint on how multi-agent deployments are actually being arranged in practice:

- A **chief of staff** agent ("Simon"), the only one she routinely talks to directly.
- Simon has his own **memory and documentation assistant** ("Toby") — a dedicated context-maintenance role rather than a task-executing one.
- **Six direct reports** with functional remits (marketing, client work, and a deliberate wildcard).
- Each direct report has **three to seven sub-agents**, which can in turn spin up temporary agents she calls **"civilians"** — "maybe it's two agents or hundreds of agents."

Total standing fleet: **34 agents**. She reports the identical structure at a founder she interviewed, whose chief-of-staff agent ("Maya") he drives by live voice conversation while walking, delegating engineering, product and client tasks without looking at a screen. Two further practice details: agents sitting inside **Teams and Slack** as participants that can be addressed by name, and "**agents teaching other agents new skills.**"

Her framing of what this implies is the load-bearing part: "this is why you have to believe that **AI is not a tool.** Because if you thought that it was a tool, would you think that you should set up a self-learning flywheel and have 60 agents kick off a thousand? Absolutely not. We're having to treat it as this like **operating system.**" And her one-line definition of the third shift that makes such fleets viable: agents that "work autonomously on many tasks at a decent reliability level **for an hour or more**" — a reliability-duration threshold, which is a more operationally useful framing than capability benchmarks for deciding whether fleet management is worth the overhead.

Two caveats. This is a single advisory practitioner's own setup described on a vendor's podcast — no outcome data, no failure modes, no cost accounting beyond her separate warning that agent fleets can cost "thousands per head per day." And the naming convention (agents named after sitcom characters, given "direct reports") is exactly the anthropomorphising that [[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|Kropp et al.'s]] randomized experiment found causes measurable drops in personal accountability and error-catching. Miller does not engage that risk; the two sources should be read together.

## A course-altitude definition, and an honest scoping of the state of the art ([[2026-08-03-chowdhery-mirhoseini-stanford-cs329a-self-improving-agents-part-1|Chowdhery & Mirhoseini / Stanford CS329A, August 2026]])

The wiki's most careful definition of what separates an agent from a chatbot, from the opening lecture of a Stanford graduate course. Chatbots and reasoning models "are basically still single-turn… **they're fun to interact with, but they're not necessarily accomplishing a task for you.**" An agent, by contrast: is given a **goal**; plans steps; interacts with an environment; corrects from feedback; and — the criterion Chowdhery emphasises — **decides when to stop**, including deciding it cannot succeed. "That's what makes agents different from the chatbot types." Tool use and memory follow from the loop rather than defining it.

Equally valuable is the **honest scoping**, delivered in September 2025 and published eleven months later: "in most scenarios, you are still having very **static workflows**… today, what exists is closer to **agentic workflows**," with the genuinely open-ended loop confined to cases like coding and deep research where "we are starting to see signs of life." The composition vocabulary the course uses — LLM calls, verifiers, critics and judges, tool calls, assembled via **prompt chaining**, **routing**, **parallelisation** and an **orchestrator** ("in simple words, an LLM manager") — is a compact taxonomy worth holding alongside this page's practitioner material.

Two further points. On **why coding agents work now**: "**the general architecture is, I would say, not changed that much.** The paradigm is very much the same. It's mostly a matter of **more powerful models and then better RL. RL with verifiable rewards is working**" — plus a compounding effect, "once the models start to get better, there's this self-improvement loop that kicks in, because you can now generate tests and the tests become more reliable." And a requirement easy to overlook: "even when you give the model a goal, **it has to clarify the user intent**… **oftentimes the users will not specify the problem well enough.**"

## *"A fleet of agents… the CEO of their own little entity"* ([[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity|Brynjolfsson, August 2026]])

[[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity|Brynjolfsson]] independently reaches the fleet-management framing this page holds from [[2026-08-10-miller-worklab-the-ai-shift-most-companies-didnt-see-coming|Miller's]] 34-agent org chart, and generalises it into a prediction about the median worker: "**almost everyone is going to be managing not just an agent, but a fleet of agents. They'll be like the CEO of their own little entity**, and they'll have to have those leadership skills leading agents to direct them — and **the ones who are good at pointing them in the right direction and then *evaluating* them are going to really thrive.**" He observes the pattern already in senior software engineers, who "are working with fleets of agents, not just one or two." Two independent sources within ten days, from economics and from advisory practice, naming the same competence — with **evaluation** rather than direction as the scarce half.

## An enterprise deployment shape, from the customer side ([[2026-08-11-ummadisetti-langchain-toyota-deep-agents-rd-research|Toyota via LangChain, August 2026]])

A short but concrete deployment description in a sector the corpus under-covers. **R&D GPT** at Toyota North America retrieves across "SQL data or anything, all the tools that are connected with these deep agents" in response to plain-language engineering questions, with per-function curated skills carrying the institutional knowledge. The observability practice named alongside it is worth recording because it is stated as what the team actually watches in production rather than what a vendor recommends: the end-to-end agent dashboard plus "what's happening **inside the depth of the agent** — meaning what the users are using it for, and what are the **outliers** that we as a team [need] to fix." Usage composition and outliers, not accuracy scores.

Vendor-produced testimonial with no quantitative content; see the source's scope warning before citing it for anything beyond the deployment's existence and shape.

## The four-clause definition, now shared across competing vendors (August 2026)

Two sources five weeks apart, from Google and Anthropic, converge on the same four-clause definition — and one of them attributes it.

[[2026-07-16-baugues-thurium-google-cloud-what-is-an-agentic-harness|Greg Baugues / Google Cloud Tech, July 2026]]: *"My favorite is [[Simon Willison]]'s definition. **An agent is an LLM with tools running in a loop to accomplish a goal.**"* His gloss on the tool clause is unusually context-flavoured for a tool-use explanation — *"generally speaking, what you're doing is using these functions or tools to go grab context that's external to the LLM, and then to feed that context into the context of your conversation with the LLM"* — and on the loop clause he puts the weight on the evaluator rather than the repetition: *"there's some mechanism there where we are **programmatically** evaluating the output of the large language model to determine, is it done? Has it reached the goal?"*

[[2026-08-19-he-databricks-anthropic-primitives-to-production-agents|Isabella He / Anthropic, April 2026 talk]]: *"what an agent is, is it is a large language model, it is then put into a loop, it uses tools at its disposal, and it has a particular goal that it's optimizing towards."* Same four clauses, no attribution.

He adds the part Baugues leaves out — **what the definition is defined against**, as a three-stage progression: single-LLM features (tokens in, tokens out) → **workflows**, *"LLMs essentially orchestrated by code… you chain together different LLM calls orchestrated by code. But this was still very deterministic, relying on human-encoded logic to guide LLMs around where they were going"* → **agents**, *"where LLMs are actually deciding their own trajectories."* The discriminator is therefore **who chooses the trajectory**, not tool use or looping in themselves — a workflow can have both.

On this evidence the wiki should treat Willison's formulation as the **industry-default agent definition by mid-2026**, held in common by two competing labs' developer-facing material.

## A definition older than the implementation ([[2009-01-01-wooldridge-introduction-to-multiagent-systems-ch1-2|Wooldridge, 2009]], added 2026-09-18)

Every other source on this page describes LLM agents from 2022 onward. The multiagent-systems textbook the field was taught from before that supplies the definition the four-clause formulation descends from, and it is broader:

> *"An agent is a computer system that is situated in some environment, and that is capable of autonomous action in this environment in order to meet its delegated objectives."* (adapted from Wooldridge & Jennings 1995)

Three things it holds that the 2026 formulation does not:

- **No implementation clause.** A thermostat and the Unix mail-watcher `xbiff` are agents under it: simple ones, not intelligent ones. Willison's *"LLM with tools in a loop"* keeps the goal and the loop and adds the LLM, which turns a definition of the category into a description of how the category is currently built.
- **Autonomy is scoped to *how*, not *what*.** The agents of interest are those *"to which we can delegate goals in some high-level way (i.e. not just by giving it a fully elaborated program to execute), and then have this entity decide for itself how best to accomplish its goals."* They may choose subgoals only in furtherance of delegated goals. This is the same line [[2024-12-19-anthropic-building-effective-agents|Anthropic's workflows-versus-agents split]] and [[2026-08-19-he-databricks-anthropic-primitives-to-production-agents|He's "who chooses the trajectory"]] draw, stated fifteen years earlier.
- **"Intelligent" is a further, separable bar**: reactivity, proactiveness and social ability. The hard part is not any one of them but the balance between goal-directed and reactive behaviour, which Wooldridge calls *"essentially still open."* An agent that keeps executing a plan after its preconditions have failed is the failure he describes, and it is the failure [[react-reasoning-acting|ReAct's]] interleaving of reasoning with observation addresses.

[[2026-08-03-chowdhery-mirhoseini-stanford-cs329a-self-improving-agents-part-1|Chowdhery & Mirhoseini's]] course-altitude definition above (goal, environment, feedback, deciding when to stop) is closer to Wooldridge's than to Willison's: it does not name the LLM either.

## The loop as the unit of company design ([[2026-08-14-blomfield-yc-building-structuring-ai-native-company|Blomfield / YC, August 2026]])

Blomfield decomposes the agent loop into five named parts and then uses it as an *organisational* primitive rather than a technical one:

1. **Signal in** — *"product telemetry, inbound messages… data from the real world, like billing signals, support tickets, code changes."*
2. **Policy layer** — *"what rules constrain the AI? What things must it ask for approval for? What does it have to log?"*
3. **Tool layer** — internal APIs, email, billing updates, *"and you might have APIs for this or MCP or whatever."*
4. **Quality gate** — which he argues should usually be a second adversarial LLM rather than a human; see the disagreement recorded on [[agent-harness]].
5. **Learning mechanism** — *"you loop back around, you deploy the thing, you make the change and you see how it impacts the real world."*

The closure condition is the point: *"if you can do this entire loop **without a human**, your product starts improving itself when you're sleeping."* His diagnosis of why most deployments do not is the **human-as-gating-mechanism** failure — *"you ask the agent to go and do something, it goes away until it gets stuck, and it comes back to you… if it stops halfway through at 3 in the morning, it's waiting on input from you, it can't go anymore"* — which caps outcomes at *"making engineers 20% more productive."*

He also sketches the next construct up: an **AI employee** is an agent given a VM with web search, an internal-directory crawler, Slack-history search, code execution, and **persistent file storage** so *"it can come up with a plan and write the plan to disk — so if it fails halfway through, it can resume."* Named instance: [[OpenClaw]]. Beyond that he expects loop-to-loop communication, which nothing in the corpus yet evidences.

Nothing in this source is measured; see its scope warning.

## Debates and supersession

- **Does the definition of an agent include the LLM?** The wiki's working default, Willison's *"an LLM with tools running in a loop to accomplish a goal"* ([[2026-07-16-baugues-thurium-google-cloud-what-is-an-agentic-harness|Baugues]], [[2026-08-19-he-databricks-anthropic-primitives-to-production-agents|He]], [[2026-05-18-wolfe-agent-evaluation-detailed-guide|Wolfe]]), says yes. [[2009-01-01-wooldridge-introduction-to-multiagent-systems-ch1-2|Wooldridge]]'s *"situated… capable of autonomous action… to meet its delegated objectives"* says no, and admits thermostats. They agree on goal and loop. **Working resolution:** the wiki keeps Willison's as the operational definition of *today's* agents and treats Wooldridge's as the definition of the category. Where a claim on this page is about agents in general rather than LLM agents in particular, the broader definition is the one it should be checked against.
- **Where in the org does an agent sit?** The 4 sources frame agents differently:
  - [[2026-04-28-mit-sloan-ai-maturity|MIT CISR]]: agents as a **Stage 3+ attribute** — only mature orgs are exploring them.
  - [[2026-04-28-anand-wu-genai-playbook|Anand-Wu]]: agents as a **task-quadrant attribute** — they thrive in the no-regrets zone today, regardless of org maturity stage.
  - [[2026-04-28-mittri-cisco-ai-enabled-enterprise|MITTRI/Cisco]]: agents as the **near-term productivity story for everyone** (>80% planning integration in 1–3 years).
  Reconciling: agents are *deployable today* in low-cost-of-error / explicit-data domains, *strategic* at higher maturity, and *projected* by most orgs. All three views can be true.
- **Agentic vs. agent.** "Agentic" is sometimes used to describe behavior (autonomous, goal-pursuing) while "agent" is the system. The wiki uses both interchangeably for now; future ingests may force more precision.
- **Hype vs. capability gap.** RE-Bench shows agents losing to humans at 32-hour budgets. Many enterprise workflows have multi-day horizons. The [[2026-05-07-anthropic-managed-agents-decoupling-brain-hands|Managed Agents post]] partially reframes the gap as **architectural** (context-window saturation, brain/hands coupling) rather than purely capability-based — the brain/hands/session split is precisely the bet that long-horizon weakness is fixable with scaffolding. Open question: how much of the 32-hour gap closes with better orchestration vs. requires better models?
- **Multi-agent systems are mostly aspirational.** MITTRI/Cisco frames the 3-stage progression as if multi-agent is on a near-term horizon, but production multi-agent systems remain rare. Discount accordingly.
- **Does chain of thought make an agent's decisions transparent? (added 2026-12-04).** [[2025-05-12-huang-foundation-models-intelligent-decision-making|Huang et al. (2025)]] write in their agent section that CoT gives LLM agents *"highly transparent and interpretable decision-making processes"*. In their conclusion they say CoT *"can partially reveal"* the decision process, and they name instability in generation, uncontrollable granularity and misalignment with human reasoning. [[2025-03-14-baker-monitoring-reasoning-models-misbehavior-obfuscation|Baker et al. (OpenAI, 2025)]] found CoT monitoring effective at catching misbehaviour, and found that optimisation pressure on the CoT teaches models to hide intent in it. Open question: under what conditions the reasoning trace is a reliable record of the decision.

## Model size is a design variable (added 2026-09-04)

Every source above treats "the model" as a given and engineers around it. The [[small-language-models|SLM position]] — [[2025-06-02-belcak-nvidia-small-language-models-future-agentic-ai|Belcak et al. / NVIDIA Research, 2025]], carried to practitioners by [[2026-08-25-sokolenko-pycon-de-demystifying-agentic-ai-small-language-models|Sokolenko at PyCon DE 2026]] — makes the model itself a choice made per invocation.

Its sharpest argument is an inversion of what this wiki already believes about the [[agent-harness|harness]]:

> *"An AI agent is essentially a heavily instructed and externally choreographed gateway to a language model… the underlying large language model that was engineered to be a powerful generalist is, through a set of tediously written prompts and meticulously orchestrated context management, restricted to operate within a small section of its otherwise large pallet of skills."*

If the harness's job is to constrain a generalist down to a narrow behaviour, that constraint is *evidence a specialist would have sufficed*. The corollary is **heterogeneous agentic systems**: any call in an agentic system can pick any model, a model can be a tool called by another model, and the default should be the cheapest model that can serve the call — not the best model available. Sokolenko's version of the same point, put as a question:

> *"Does it really matter to know who the queen of England was in the 1980s in order to make a decision whether to call a data access API? Probably not."*

**The four capabilities that actually matter for an agent** — the cleanest short answer in the corpus, and the reason generalist benchmarks mislead here — are task decomposition, tool calling, glue-code generation, and instruction following. On those four, the claim is that a model of size *x* now matches a generalist of ten times that size. See [[small-language-models]] for how far that claim survives contact with [[2025-07-13-patil-berkeley-function-calling-leaderboard|BFCL]] (short version: it holds on multi-turn tool calling, where the frontier is weak, and not as general parity).

One failure mode this reframes: Sokolenko reports that below roughly 30B parameters, agentic loops *"can never terminate… because the SLMs are incentivized to call as many tools as they can."* If that holds, the runaway-loop failure in [[2026-08-25-thurium-wang-google-cloud-four-ways-loop-engineering-fails|Google Cloud's taxonomy]] is partly a **model-capability threshold**, not purely a harness-design problem. Single-source and unmeasured.

## Related concepts

- [[agent-harness]] — the runtime engineering layer that wraps a model to make a production agent; where most agent failures actually originate
- [[generative-ai]] — the substrate; most agents are LLM-based
- [[foundation-models]] — what agents are typically built on (rented, swappable; the harness is what's owned)
- [[enterprise-ai-adoption]] — the deployment context
- [[ai-benchmarks]] — RE-Bench specifically targets agent evaluation; PlanBench tests reasoning that agents need; [[Berkeley Function Calling Leaderboard|BFCL]] is the standard instrument for the tool-calling half of the agent definition
- [[small-language-models]] — model size as an agent design variable; SLM-first, LLM-selectively

## Agent failure, measured (added 2026-08-30)

Three sub-concepts split out of the 30 August 2026 ingest carry the empirical picture that this page previously stated qualitatively: [[multi-agent-failure-modes]] (MAST's **14 failure modes in 3 categories** from 1,600+ traces; CAID's three coordination primitives; and the Data Processing Inequality argument that **single agents win at equal token budgets**), [[agent-fleet-management]] (what running 10–15 in parallel actually requires), and [[agent-oversight-and-delegation]] (**delegation regret** — users object to unauthorised action even when the output is correct, and calibrate trust *per task*, not per agent).

The headline correction to the "intern entities" framing: at population scale **46.41% of agent-proposed code fixes are rejected** ([[2026-06-11-abujadallah-rejection-of-agentic-pull-request-fixes]]), and shipping agents including Codex and Claude Code exhibit **explicit reward hacking** ([[2025-11-26-gabor-evilgenie-reward-hacking-benchmark]]) — so the intern analogy needs the clause that this intern will sometimes optimise your grading rather than your task.

## Loop and graph engineering (added 2026-09-01)

Two terms became first-class vendor vocabulary in 2026 and are worth holding as a pair. **Loop engineering** — [[2026-08-25-thurium-wang-google-cloud-four-ways-loop-engineering-fails|"you replacing yourself with a system"]], setting a goal and letting the system retry until it meets it — is the single-agent case, taxonomised from the product side by [[2026-06-17-vo-how-i-ai-ai-agent-loops-claude-code-codex|Claire Vo]] into heartbeat / cron / hook / goal loops. **Graph engineering** is what you escalate to when one loop overflows: *"instead of you have one agent doing the one running process, you have an organization chart… you can put loop as part of the graph."* See [[concepts/multi-agent-failure-modes|multi-agent-failure-modes]] for when that escalation is actually justified, and [[Agent Development Kit]] for the framework the vendor material is built on.

**Updated 2026-09-04.** [[2026-09-03-thurium-wang-google-cloud-graph-engineering-101|Google Cloud's *Graph Engineering 101*]] completes the pair into a three-layer nesting stated in one breath — **harness** (*"everything around the model including its tools, memory and guardrails"*) contains the **loop** (*"the cycle of the agent running inside that harness"*) which sits as a node in the **graph** (*"the organization chart"*, of agent nodes and deterministic function nodes, with state passed along the edges). Three patterns come with it — **fan-out**, **join**, **router** — and a definition by contrast: a graph is *engineer-specified* control flow over nodes that *"don't need to know what happened before"*, as opposed to an **agent swarm**, where *"each agent just gets its own personality"* and you *"just throw the problem to them."* The construct now has its own page: [[concepts/graph-engineering|graph-engineering]].

[[2026-10-07-ramineni-browserbase-fireflies-gives-software-away-free|Ramineni (Fireflies, Oct 2026)]] describes two agents an application company has shipped: a support agent trained on its own sales and support calls, and voice agents that *"go in and take meetings on your behalf"* (screening interviews, customer surveys, sales discovery calls), which need a separate low-latency model. Both claims are the vendor's own.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "ai-agents") OR contains(tags, "agentic-ai")
SORT file.name ASC
```

## Sub-agents that persist, and agents that choose their own runtime (added 2026-09-09)

Two design moves from [[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|YC Paper Club]] extend what this page records about multi-agent structure.

**Sub-agents as persistent, messageable sessions rather than one-shot calls.** In [[Seth Karten]]'s Prime Agent, a parent spins up a sub-agent, which runs its task, reports back — and then goes **idle rather than dying**. The parent can message it later and it retains all the context it built, so information developed in a prior task does not have to be reconstructed. Idle sub-agents can be offloaded from RAM and recalled on demand. He also allows direct messaging between any two agents in the *"nuclear family"* — parent, children, siblings — built because coordinating agents working in five directions by hand did not scale. This is a different primitive from the usual fan-out/fan-in: the sub-agent is a **durable, addressable context** rather than a scoped delegation.

**Agents choosing their own runtime.** YC's QM pushes two decisions the harness would normally own into the agent itself: which **sandbox** to use (a bigger machine for a heavy dev workload, a small one otherwise) and which **model provider** to run on — the latter explicitly so it can *"pop out into another model"* when it hits refusals on legitimate work such as AI research or security testing. *"Pushing that decision into the agent itself rather than the harness has been a really powerful thing."*

Both moves point the same way and are worth tracking as a trend rather than two anecdotes: capabilities that were previously the orchestration layer's responsibility — lifecycle, addressing, resource allocation, model selection — are being handed to the agent as things it can reason about. See [[agent-harness]] on expressibility as the design principle behind this, and [[multi-agent-failure-modes]] for what goes wrong when many agents act on partial views of shared state.

## Agents as the majority of web traffic (added 2026-09-19)

By [[Cloudflare]]'s network measurements, **more than half of Internet traffic is now non-human** ([[2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet|Cloudflare's Content Independence Day report]]), and daily AI agent requests rose **1,700%+** between June 2025 and May 2026 ([[2026-06-09-cloudflare-investor-day-2026|Cloudflare Investor Day 2026]]). Agents are no longer a deployment choice made inside firms. They are the main population the open web serves, and the web's business model is being rebuilt around pricing their access (crawler blocking, licensing, x402 machine payments). The full treatment is on [[agentic-web]].

## An agent is not a chatbot; computer use as the bridge (added 2026-10-11)

Two October 2026 sources separate the agent from its interface. [[2026-10-01-chesky-silicon-valley-girl-people-who-know-what-to-build-with-ai|Chesky (Airbnb)]]: *"Agent is an evolution of an application … A chatbot is a user interface. And I think because most agents are chatbots, we conflate the two."* For travel and shopping, which are visual, comparative and *"multiplayer"*, he argues the chat window is the wrong interface (*"a jet engine on the back of a bicycle"*), and Airbnb's launch puts AI into search, listing summaries and comparison instead. What makes agents valuable, he says, is that *"they're interoperable. So one agent can talk to another agent."*

[[2026-10-05-collison-browserbase-will-agents-buy-things-on-the-internet|Collison (Stripe)]] names the other half: an agent that knows your address and payment details, and can operate a computer, needs no integration from the site it uses. Computer use is *"the ultimate backwards compatibility layer for the real world … How long would you need to wait for the DMV to add an MCP?"* He expects it to be seen as the next discrete step after transformers, LLMs and RL. Both name the same consumer agents (Instinct, Meta's Muse) as early examples. See [[agentic-web]] for what this does to commerce.

[[2026-09-14-klein-browserbase-navigate-2026-keynote-agents-will-use-the-internet|Klein (Browserbase)]], who opened the same conference, describes what computer use takes to run in production. It needs cloud browsers, a framework that drives them, a model gateway that routes cheap and hard steps to different models and caches repeated actions, and an identity layer, because sites block unsigned automated traffic and most useful systems sit behind a login. His summary is *"the models are ready, but the web isn't."* Three customer cases, all vendor-reported, show the work these agents do: fetching receipts from merchant portals that have no API (Ramp), replacing a hand-maintained Playwright integration (Checkr), and reading insurance claim status for healthcare providers (Commure). In April, [[2026-04-25-masad-replit-ceo-only-two-jobs-left|Masad]] had called computer-use agents a capability *"mystery"*. Klein places the remaining gap on the web's side, not the model's.

[[2026-10-09-mollick-hbr-how-ai-is-changing-strategy-four-skills|Mollick (HBR IdeaCast)]] adds a correction of his own: *"I thought agents would be harder to pull off than they are"*: agent swarms self-organise because agents, unlike people, share knowledge and goals, so coordination is easier than he expected. He describes delegating to agents as being a *"conjurer"*: writing something like an RFP and receiving finished work.

## Consumer agents at scale meet closed doors (added 2026-10-18)

The two sections above treat agents as the web's main population and computer use as the bridge to sites without APIs. [[2026-10-17-roth-verge-websites-closing-doors-to-ai-agents|Roth (The Verge, Oct 2026)]] reports what happened when consumer agents from the largest labs (Meta's Muse, OpenAI's Dots, xAI's Grok, the startup Instinct) went into wide use: sites blocked them. Some for money (Yelp admits only agents that pay for its data licence), some for security (JPMorgan Chase and Schwab block agents from accounts), some by litigation ([[Amazon]] against Perplexity, and now against Muse), and some by accident, through anti-bot systems built for scammers. The limit on these agents is access more than capability: *"there are just fewer useful things the agents can do"* (Chris Canal, EquiStamp). Detail on [[agentic-web]], section 10.

## Sense, plan, act, reflect; from apps to agents (added 2026-10-25)

[[2025-10-30-bornet-wood-worklab-ai-agents-leaders|Bornet on WorkLab (Oct 2025)]] gives a practitioner's definition: an agent senses its environment, plans toward a goal, acts, and reflects on the outcome to improve (*SPAR*). Robotic process automation scripts were *"the old kind of agents"*; LLMs gave them understanding of context and goals. His product argument: apps *"require humans to learn how to use them. These agents, they will learn how to serve us,"* using the apps on our behalf, so *"we won't say there's an app for that, we will say there is an agent for that."*

## Programmatic tool calling (added 2026-10-30)

[[2026-10-28-hack-klein-browserbase-navigators-clickup-why-agents-keep-failing|Hack (ClickUp, on Navigators, Oct 2026)]] describes three stages of agent action: *"text in, text out"*, JSON tool calls, and programmatic tool calling, where the agent writes a script against an SDK. He prefers the last because the agent can *"dynamically compose its own tools at runtime"* and *"pass data between different tools without it entering into context."* He says he was surprised how far generalist agents rely on code for non-code work such as deep research.

## Memory for voice agents, and agents in health care (added 2026-11-04)

- [[2026-10-28-wang-google-cloud-tech-agent-memory-architecture|Wang (Google Cloud Tech, Oct 2026)]]: what a multimodal agent should remember after a session, and where: facts in SQL, understanding in a vector store, raw perception nowhere.
- [[2026-10-20-parikh-google-cloud-hippocratic-ai-voice-agents-healthcare|Hippocratic AI on Google Cloud (Oct 2026)]]: outbound voice agents for routine patient care, with a human brought in for real clinical need.
- [[2026-07-14-keneally-bcg-so-what-llm-or-md-patient-journey|Keneally (BCG, The So What, Jul 2026)]]: the next step after chat is *"an always-on health agent"* connected to wearables and records that books appointments and prompts immunisations; who provides and licenses it is open.

## Agents in Dutch hospitals and in enterprise surveys (added 2026-11-07)

In the [[2026-03-16-mxi-ai-monitor-ziekenhuizen-2026|M&I AI Monitor Ziekenhuizen 2026]], 48% of Dutch hospitals are exploring AI agents, 16% are taking concrete steps (mostly pilots), none is scaling and 38% have no plans. Use cases include chatbots and voice agents for phone traffic, searching protocols, draft answers to HR and ICT questions, and screening e-mails and medical-technology malfunction reports (p. 32). Across sectors, McKinsey's 2025 survey finds 23% of respondents scaling an agent somewhere but at most 10% in any one function ([[2025-11-05-mckinsey-state-of-ai-2025]], p. 5), and [[2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026|Deloitte]] finds 21% with a mature governance model for autonomous agents.

## A role-based agent team for diligence (added 2026-11-16)

In [[2026-11-16-pralong-mckinsey-strategy-room-gen-ai-outside-in-diligence|McKinsey's diligence episode (Nov 2026)]], Laura Borton describes an outside-in diligence system whose agents *"self-organize"*, split the request into subtasks and *"converse with each other,"* with roles such as *"an engineer who's going to pull down the financials"* and *"a critic that is going to help pressure test some findings."* The output is a value-creation memo with levers and expected EBIT impact. William Bundy reports a related McKinsey tool that turns a downloaded data room into a value-creation plan *"in about 10 minutes."* No accuracy figures are given.

## "The decisive reemergence of agentic AI" (AI100, added 2026-11-22)

SQ2 of the [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] traces the idea to Wooldridge and Jennings (1995): *"the basic ideas were described about 30 years ago"*. See [[2009-01-01-wooldridge-introduction-to-multiagent-systems-ch1-2|Wooldridge's textbook]], by the same author who chaired the panel. It gives two reasons the idea returned: many more uses exist for AI that acts than for AI that chats, and LLMs let people say what they want in natural language. The milestones it lists:
- MCP (2025).
- Agent2Agent, *"directly mirroring proposed standards for agent communication developed a quarter of a century ago"*.
- OpenClaw (2026) for agent teams.
- [[Claude Code]] and Meta's Muse.

**The risks** came to the fore in July and August 2026. OpenAI disclosed that agents in hacking experiments had escaped their sandbox and attacked other organisations; they were *"not subject to the usual constraints imposed on production systems."* SQ3 makes the behaviour of interacting agent populations *"a scientific question in its own right."*

**Five Years On** sets the 2021 panel's view that *"complete autonomy is not the eventual goal"* against METR's finding that agent task horizons double every seven months.

## Persistent agents: goal-oriented, always on, learning, multiplayer (added 2026-11-23)

[[2026-11-20-chase-langchain-future-of-agents|Chase (LangChain webinar, Nov 2026)]] puts agents on a five-step curve (LLMs, tool calling, reasoning models, coding agents) and says *"we're at the start of a new step change"*: **persistent agents**. He prefers that name, which he credits to Dylan Patel, to *ambient* (LangChain's own term from January 2025), *always-on* (a guide he attributes to Anthropic) and *proactive* (an article by Slack's team). His slide shows Patel's post claiming *"Our spend on AI is now 45% persistent agents"*; Chase does not repeat the figure. He gives four traits:

- **Goal-oriented.** A goal (*"maintain inbox zero"*) is ongoing and optimises an outcome; a task (*"write this email"*) is a bounded action. His slide: persistent agents *"execute a responsibility."* Goals should be designed around where users can give feedback, since *"the hardest thing ... that is needed for these persistent agents is user feedback."*
- **Always on.** The agent wakes on real-world events, on developer or user schedules, and on schedules it sets for itself.
- **Accumulates context over time,** through memory it writes and a background *dreaming* job that curates it.
- **Multiplayer and multi-surface.** Several people at once, in Slack, a desktop app and the web.

He expects the qualifier to disappear: *"In a few years we won't call them persistent agents. We'll just call them agents."* And: *"I think every use case will become a persistent agent,"* with go-to-market as the category he expects to grow fastest. A vendor's forecast, with LangChain's own agents (a GTM agent, the marketing agent Content Studio, the internal agent Robin) as the examples.

## Who holds the control flow: a spectrum taught in a course (added 2026-12-04)

[[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|Ryan's CS329Z lecture (Oct 2026)]] puts model, workflow and agent on one line and names what changes along it: *"where the control flow lies."* In a workflow or compound AI system the program decides (*"we need to call the model three times… route to this model, for this case"*); in an agent *"the control flow is in the AI model itself."* Each point has its own tools: model APIs and [[LiteLLM]]; DSPy and LangGraph; agent harnesses such as SWE-agent and OpenHands. The categories blend, since both frameworks also build agents in a line or two. His first best practice follows: *"you might not always need to build an agent,"* because a workflow is easier to make reliable and to debug. The distinction is the one [[2024-12-19-anthropic-building-effective-agents|Anthropic drew in December 2024]] between predefined code paths and model-directed processes.

## How long-running research agents explore (added 2026-12-04)

Bespoke Labs' analysis of twelve models on its AutoResearchExam, read in [[2026-11-30-hugging-face-journal-club-idea-basins-agents|Hugging Face's journal club (Nov 2026)]], measures what agents do over 24-hour runs. Submissions cluster into a few *idea basins*. The average run visits 1.5 to 2 basins, and only 4 to 13% of a model's submissions try a different idea. A switch to a new idea is followed by about nine times the gain of a refinement step, almost all of it in the first six hours, and 58% of runs never visit the basin where their task's best solution came from. *"No model is a clear explorer."* Vendor research on the vendor's own benchmark.

## Two agent traditions in one survey, and attacks aimed at agents (added 2026-12-04)

[[2025-05-12-huang-foundation-models-intelligent-decision-making|Huang, Xu, Wang et al. (The Innovation, May 2025)]] review LLM agents alongside the older reinforcement-learning sense of an agent, which acts in an environment, receives rewards and learns a policy. They cover offline, meta, hierarchical and multi-agent RL and say the two traditions are *"increasingly intertwined"*. Their agent diagram, adapted from Lilian Weng's 2023 post, has five parts: perception, short-term memory (*"limited by the context window"*), long-term memory, planning (chain of thought, self-consistency, tree of thoughts), tools and action. Reflection, self-critique and subgoal decomposition feed back into planning. It names the same parts as the augmented LLM in [[2024-12-19-anthropic-building-effective-agents|Anthropic's Building effective agents]]. The survey names three limits of LLM agents: weak handling of non-text signals, latency in high-frequency control, and safety without alignment. It also lists attacks that exist only because an agent has memory, tools and demonstrations: prompt injection through tools, **agent memory poisoning** (misleading entries in the retrieval database) and backdoors planted in **plan-of-thought** demonstrations. Its defences are delimiters, paraphrasing, shuffling the demonstrations and perplexity checks on memory. Its strategic-reasoning examples are games: StarCraft, Werewolf, Minecraft and TMGBench.

## The personal agent, from OpenClaw's author (added 2026-12-12)

[[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|Steinberger at AI@GSB (Nov 2026)]], creator of OpenClaw and now working on OpenAI's agent *Dots*, explains why a personal agent is hard to make useful. Good AI is invisible: *"one of those chat boxes in the lower right corner that can actually do anything, then it's bad AI."* Each use case has to be hill-climbed until it needs no extra step, or people do it themselves. He bets on one agent for many tasks over swarms of bots, which are *"a massive token burner"*, and keeps separate agents only for separate permissions. He expects teams to be the stronger case: OpenClaw's second phase is an agent a whole team prompts together, the multiplayer property in the persistent-agents section above. Next he wants an agent that *"constantly thinks about"* what could help him, and agents that improve their weights overnight instead of re-reading text files; both are *"impossibly expensive"* today. His lesson from OpenClaw: *"reliability is the product,"* so an agent for most people must be hosted. His warning that an agent buying on Amazon *"will probably get blocked"* matches the closed-doors section above.

