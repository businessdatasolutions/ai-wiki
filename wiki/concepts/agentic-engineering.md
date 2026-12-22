---
type: concept
aliases: ["agentic engineering", "Agentic Engineering", "agentic-engineering", "agent engineering"]
tags: [agentic-engineering, vibe-coding, software-3.0, ai-agents, agent-harness, software-engineering, hiring, karpathy, codex-case-study]
confidence: 0.95
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 99
relationships:
  - type: depends-on
    target: agent-harness
    via: "agentic engineering's primary operational tool is the harness"
  - type: instance-of
    target: software-3.0
    via: "agentic engineering is the disciplined practice of writing Software 3.0 programs at production-quality bar"
  - type: contradicts
    target: vibe-coding
    via: "vibe coding raises the floor; agentic engineering preserves the ceiling — same artifact, opposite goal"
quality_score: 0.98
quality_notes: ['2 near-empty section(s)']
---

# Agentic Engineering

The **engineering discipline of writing software with AI agents that preserves the quality bar of professional software while going much faster**. Coined explicitly as a paired concept with [[vibe-coding]] by [[Andrej Karpathy]] in the [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia AI Ascent interview]] (29 April 2026): vibe coding *raises the floor* (everyone can vibe code anything); agentic engineering *raises the ceiling* (professional engineers can ship faster *without* sacrificing quality).

The construct's load-bearing claim: **"the 10× engineer used to be the upper bound; agentic engineering pushes far past 10×"** — implying the productivity distribution gets fatter-tailed, with agentic engineers at the top of it pulling significantly further away. The discipline's day-to-day artifacts are the [[agent-harness]] (the runtime), the spec (the design the human owns), and the agents (the *intern entities* that fill in the blanks).

### Practitioner-side ratification: "harness engineering" as the working-engineer naming

[[2026-05-15-osmani-agent-harness-engineering|Osmani's O'Reilly Radar essay]] (May 2026) introduces **"harness engineering"** as the working-engineer-altitude name for the same discipline Karpathy named *agentic engineering* at paradigm altitude. The wiki holds them as a paired vocabulary: **paradigm-level frame = agentic engineering (Karpathy)**; **practitioner-level discipline = harness engineering (Trivedy, Osmani)**. Osmani's load-bearing rule — **"every line in a good AGENTS.md should be traceable back to a specific thing that went wrong"** (*ratchet, don't brainstorm*) — is the operational test for what *preserves the quality bar at agent speed* actually looks like in a working codebase. The convergence observation Osmani names — *top coding agents (Claude Code, Cursor, Codex, Aider, Cline) look more like each other than their underlying models do* — is the empirical confirmation of agentic engineering's claim that the discipline is more load-bearing for outcomes than the model is.

## Working definition

[[Andrej Karpathy]] in the [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia AI Ascent interview]]:

> *"Agentic engineering when I call it that, because I do think it's kind of like an engineering discipline. You have these agents which are these spiky entities — they're a bit fable, a little bit stochastic, but they are extremely powerful. How do you coordinate them to go faster without sacrificing your quality bar? Doing that well and correctly is the realm of agentic engineering."*

**Key contrast with [[vibe-coding|vibe coding]]:**

| Dimension | [[vibe-coding\|Vibe coding]] | Agentic engineering |
|---|---|---|
| Effect on the productivity distribution | Raises the floor (everyone) | Raises the ceiling (professionals) |
| Trade-off | Speed and accessibility | **Speed *without* sacrificing quality** |
| Audience | Hobbyists, non-engineers, side-project builders | Production engineers |
| Karpathy's verdict on ceiling | "Amazing, incredible" — democratisation | *"People who are very good at this peak a lot more than 10×"* |
| Quality requirement | Not load-bearing | *"You're not allowed to introduce vulnerabilities. You're still responsible for your software just as before."* |

The wiki holds these as **two complementary modes of the same Software 3.0 substrate**, not opposites.

## Architectural relationship to other constructs

- **Substrate**: [[software-3.0]] — agentic engineering is the disciplined practice of writing Software 3.0 programs at production-quality bar. Vibe coding is the same substrate without the quality bar.
- **Operational vehicle**: [[agent-harness]] — the runtime that wraps the model with context management, constraints, contracts, and compounding telemetry. *Most of the day-to-day work of an agentic engineer is harness work* (per [[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]]).
- **Workforce**: [[ai-agents]] — *intern entities* (Karpathy's framing) that fill in the blanks once the human has specified the design.

The construct's sharpest single-line synthesis (across [[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]] + [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy 2026]]):

> Agentic engineering is to the harness what software engineering is to the IDE — the discipline that uses the tooling to ship reliable systems.

[[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]] names the *artifact* (the harness — what you build); [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy 2026]] names the *practice* (agentic engineering — what you do).

## Key claims

### The ceiling pushes far past 10×

> *"People used to talk about the 10× engineer previously. I think that this is magnified a lot more. 10× is not the speed-up you gain. People who are very good at this peak a lot more than 10×."* — [[Andrej Karpathy]]

The claim is structural, not just rhetorical: in a Software 3.0 paradigm, the engineer who can articulate a clean spec, structure an effective harness, design quality contracts, and review agent output skilfully **multiplies their leverage** in a way that the old "fast typist who knows the language" 10× engineer didn't.

### Humans own design; agents own fill-in-the-blanks

The vivid Karpathy debugging anecdote (his Menu Gen agent associating Stripe and Google accounts by *email match*):

> *"There wasn't a persistent user ID. It was trying to match up the email addresses, but you could use different emails for your Stripe and your Google and basically would not associate the funds. Why would you use email addresses to crossorelate the funds? They can be arbitrary."*

The architectural error (using non-persistent identifiers for cross-system reconciliation) is exactly the kind of thing a senior engineer catches in design review — and exactly the kind of thing an agent confidently produces and ships. The implication for the discipline:

- **Humans own**: aesthetics, judgment, taste, oversight, the spec/plan, the **architectural decisions** (*"these have to be unique user IDs"*).
- **Agents own**: the **fill-in-the-blanks** — API details, syntax variations (*"keep_dims vs keepdim, axis vs dim, reshape vs permute vs transpose — I don't remember this stuff anymore. You don't have to."*).

This is operationally consistent with [[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]]'s *Constraints* layer (pre-tool / post-tool middleware that catches what intent the model is *actually* expressing). The Karpathy email-matching bug is a textbook case of a missing intent-validation hook.

### Spec-first, not plan-mode

> *"I actually don't even like the plan mode. I would, I mean, obviously it's very useful, but I think there's something more general here — work with your agent to design a spec that is very detailed and maybe basically the docs, and then get the agents to write them and you're in charge of the oversight and the top-level categories, but the agents are doing a lot of the under the hood."* — [[Andrej Karpathy]]

The substance: planning shouldn't be a *mode toggle in the UI* — it should be a **collaborative spec-design step that produces persistent docs the agent then implements against.** This is operationally close to what the wiki's [[agent-harness]] *Contracts* layer ([[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]]) does: a formal evaluable specification of "successful output" calibrated to the inputs available. Karpathy's framing emphasises that **the spec is also the docs** — same artifact, different consumers.

### Tool mastery is the new craft

> *"I think it's just trying to get the most out of the tools that are available — utilising all of their features, investing into your own setup. Just like previously all the engineers used to basically getting the most out of the tools they use, either it's vim or VS Code or now it's Claude Code or Codex."* — [[Andrej Karpathy]]

Implication: a 2026 engineer's "tool stack" (Claude Code, Cursor, Codex, Anti-gravity, OpenCode, etc. — same model behind each; **different harnesses**) is the load-bearing skill. Per [[2026-05-04-rethinking-agents-harness-is-all-you-need|the empirical-anchor video]], the same model produces 6× variance across these tools — so tool selection and mastery is not a peripheral skill, it's central to the discipline.

### Hiring is still broken (and the proposed fix)

> *"What I'm seeing is that most people have still not refactored their hiring process for agentic engineering capability. If you're giving out puzzles to solve, this is still the old paradigm."* — [[Andrej Karpathy]]

Karpathy's proposed alternative interview format:

> *"Hiring has to look like 'give me a really big project and see someone implement that big project — let's write a Twitter clone for agents, make it really good, make it really secure, then have some agents simulate some activity, then I'm going to use 10 Codex 5.4× for X-high to try to break it. They should not be able to break it.'"*

The shape: **project-scale, build-and-defend, adversarial-test-by-agent-fleet.** This format directly tests the engineer's ability to:

- Specify a complex artifact at the right level of detail.
- Direct agents to fill in the blanks.
- Build constraints (per [[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]]'s harness Constraints layer) that hold under adversarial pressure.
- Review and reject low-quality agent output.

It is not testing what the old algorithm-puzzle interviews tested.

## Practitioner observations

### What good agentic engineers do differently

From [[Andrej Karpathy]]'s answer to *"how would you describe the difference between mediocre and AI-native coders"*:

- **Invest in their own setup**: tool configuration, custom skills, project templates, harness tuning.
- **Use all the features** of the tools (not just chat-completion mode; full agentic loops with tool-use, file-edit-with-diff, multi-file context).
- **Iterate on prompts and skills**: their CLAUDE.md / repo-level skill files are continuously refined.
- **Coordinate fleets**: per [[2026-05-07-kiron-schrage-compound-benefits|Kiron-Schrage 2026]] (Boris Cherny's 10–15 concurrent Claude instances), top operators are running parallel agents, not single sequential ones.

### What separates agentic engineering from "AI-assisted development"

The distinction is not about *how much* AI is used — it's about *who owns what*:

| Layer | AI-assisted development (older framing) | Agentic engineering (Karpathy 2026) |
|---|---|---|
| Specification | Human writes; AI helps polish | Human writes (collaboratively with agent); becomes the docs |
| Implementation | Human writes; AI suggests completions | Agent writes; human reviews and rejects |
| Code review | Human reviews other humans | Human reviews agent output; agent fleet reviews other agent output |
| Adversarial testing | QA team runs scenarios | Agent fleet attempts to break the artifact |
| Tool mastery | Optional sophistication | **Load-bearing** core skill |

## Convergence with other wiki sources

| Source | Construct | What it adds to agentic engineering |
|---|---|---|
| [[2026-05-07-chatterjee-anatomy-of-agent-harness\|Chatterjee 2026]] | 4-layer harness anatomy | The *artifact* the agentic engineer builds (Context / Constraints / Contracts / Compounding) |
| [[2026-05-07-kokane-agent-harness-vs-systems-design\|Kokane 2026]] | "90% systems engineering rebranded" | The *primitive skills* an agentic engineer needs (retries, idempotency, observability, state machines) — Karpathy's "investing in your setup" implicitly assumes this background |
| [[2026-05-04-rethinking-agents-harness-is-all-you-need\|Empirical anchor video]] | Same-model 6× variance across harnesses | The *tool-mastery requirement* — your harness choice and tuning matters more than the model |
| [[2026-04-22-cheung-ippolito-secchi-google-agents-cli\|Google Agents CLI]] | 9-stage ADLC + 7 specialised skills | The *productisation* of agentic engineering as a vendor-published lifecycle toolkit |
| [[2026-05-07-anthropic-managed-agents-decoupling-brain-hands\|Anthropic Managed Agents]] | Brain / hands / session decomposition | The *architectural pattern* for shipping agentic-engineered systems as products |
| [[2026-05-07-kiron-schrage-compound-benefits\|Kiron-Schrage 2026]] | Verification → evaluation → learning capture | The *organisation-level analogue* of the agentic engineer's day-to-day flywheel |
| [[2026-05-07-ransbotham-augmented-learners\|Ransbotham et al. 2024]] | Augmented Learners 2×2 | The *empirical correlate*: agentic engineers are individual-level Augmented Learners — high org-learning capacity + high AI-specific learning |
| [[2026-05-08-running-an-ai-native-engineering-org\|Fung 2026]] | What running an AI-native engineering org *looks like operationally* — JIT planning, code-wins-over-whiteboard debate, three-signal dashboard, manager-starts-as-IC dogfooding, "Claudify everything", "explicit permission to kill processes" | The **inside-engineering vantage**: Karpathy named the discipline; Fung shows the team-norms rewrite that ships the 10×-plus product (Claude Code itself). First wiki source on the *org-shape* of agentic engineering at scale |
| [[2026-02-11-lopopolo-codex-harness-engineering\|Lopopolo / OpenAI Codex 2026]] | *0 manually-written lines, ~1M LOC in 5 months, 7 engineers, 3.5 PRs/engineer/day with throughput **increasing** as the team grew* — repository-as-system-of-record + AGENTS.md table-of-contents + layered-domain Providers + custom linters + golden-principles GC + doc-gardening agent | The **vendor-side production case study** at scale. Karpathy named the discipline; Fung described the org-shape; Lopopolo shows the artifact-shape inside one repo. Substantiates *"the discipline shows up more in the scaffolding rather than the code"* with five months of operational data |
| [[2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy\|Böckeler / Thoughtworks at QCon London 2026]] | Year-on-year practitioner review across many client engagements; explicit propagation of *harness engineering* as the discipline name (crediting the OpenAI Codex team); feed-forward × feedback × CPU-vs-GPU decomposition of the harness; *Goldilocks speed* counter-framing to speed-at-all-costs | The **practitioner-observer-from-consultancy vantage**. Karpathy named the discipline (paradigm); Fung described the org-shape (vendor team norms); Lopopolo showed the artifact-shape (one repo); Böckeler shows what the discipline looks like when *observed across many client codebases* — and confirms the discipline's name-form is settling on *harness engineering* in operator circles |
| [[2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs\|Thompson / NYT The Daily 2026]] | 75-developer cross-industry field-report; *"feel like Steve Jobs picking from nine designs"* operator self-description; Socratic-dialogue spec elicitation (agent interviews the developer); Manu Ebert's "10 Commandments" rules-file as small-startup analog of OpenAI Codex golden-principles; construction-workers-to-architects shift in operator vocabulary | The **journalist-observer vantage** on the discipline. Karpathy named it / Fung showed the org-shape / Lopopolo the artifact / Böckeler the consultancy view across many clients / Thompson reports what 75 working developers *say it feels like* in week-to-week practice. Confirms the discipline-shape from outside the practitioner community to a general (NYT) audience |
| [[2026-04-24-hu-yc-how-to-build-a-company-with-ai-from-the-ground-up\|Hu / Y Combinator Startup School 2026]] | *Software factories* as the next evolution of TDD — humans write specs and tests; agents generate implementation and iterate until tests pass; Strong DM as a worked example of a repo with no handwritten code; **the 1,000× engineer thesis** explicitly extending Karpathy's 10× by two orders of magnitude *"by surrounding a single engineer with a system of agents"*; **token-maxing not headcount-maxing** as the resource-allocation discipline | The **YC-accelerator-partner-observer vantage** on the discipline. Karpathy named the discipline (paradigm); Fung described the org-shape (vendor team norms); Lopopolo showed the artifact-shape (one repo); Böckeler the consultancy view across many clients; Thompson the journalist-observer 75-developer survey; Hu adds the **VC-portfolio-observer vantage** + names the productivity-ceiling explicitly (*"thousand or even 10,000× engineer is here"*). Strong DM is the wiki's second-vendor software-factory worked example (after OpenAI Codex), generalising Lopopolo's pattern beyond a single case |
| [[2025-06-27-guthrie-braintrust-evals-101-ai-engineer-worlds-fair\|Guthrie / Braintrust 2025]] | The eval discipline — task / dataset / scores / experiments + offline-online-flywheel three-mode operation; *"evals as offense, not just defense"* reframing (Anker Goyal, Braintrust CEO); start-without-a-golden-dataset operator-advice; LLM-as-judge + code-based scoring families | the **eval-platform-vendor vantage** on what the agentic engineer's *Compounding* layer requires in production. Karpathy named the discipline; Guthrie supplies the *quality-bar-preservation mechanism* — evals are how agentic engineering maintains the quality bar at agent throughput. **Wiki's earliest formalised-eval-discipline anchor** (June 2025, ~9 months before the harness-cluster sources crystallised the discipline) |
| [[2026-04-23-tan-yc-how-to-make-claude-code-your-ai-engineering-team-gstack\|Tan / Y Combinator (GStack) 2026]] | 10-15 parallel Claude Code sessions; ~400 PRs in review; *"10, 15, 20, sometimes 50 PRs in any given day, depending on the number of meetings I have"*; Yegge Gas Town stage 7 invoked explicitly (*"GStack does not get you to level 8, but I do think it gets you to level seven"*); ADHD-CEO-vs-autistic-CTO model-allocation framing (Opus 4.6 vs Codex) | the **founder-CEO operationalisation vantage**. Karpathy named the discipline; Fung showed the org-shape; Lopopolo the artifact; Böckeler the consultancy view; Thompson the journalist-survey; Hu the VC-portfolio-observer; Guthrie the eval-platform-vendor; **Tan is the worked example of Hu's *AI founder type* archetype at YC-president scale**. Two-source Yegge-Gas-Town threshold met (Böckeler + Tan) |
| [[2026-05-05-stanford-ai-club-chamath-on-how-to-win-in-the-ai-era\|Chamath / Stanford AI Club 2026]] | 8090's *Software Factory*: humans + powerful models bound to engineering plans + work orders that operate in **forward pass** (intent → code) and **reverse pass** (dump tens-of-millions-of-lines of legacy code → propagate backwards to reconstruct English-language understanding); *"a control plane for AI"* sitting above the embedding space; *"PRDs and requirements are the hard-fought secrets that allow companies to be successful"* | the **enterprise-rebuild operationalisation vantage**. Where Lopopolo (OpenAI Codex), Hu (Strong DM), and Tan (GStack) operationalise agentic engineering at *new-codebase* or *startup-velocity* scale, Chamath operationalises it at the **brownfield-legacy-modernization** scale — the wiki's first **agentic-engineering case study at the enterprise-rebuild layer** (target sectors: healthcare, financial services, manufacturing, government). The *symbolic-space-above-the-embedding-space* construct generalises Karpathy's *"the spec is the design the human owns"* claim: at enterprise scale, the spec is the *entire institutional symbolic representation* — not just per-feature acceptance criteria, but the firm's complete legible logic |
| [[2026-05-13-jha-emergent-democratizing-app-building-with-claude\|Jha (Emergent CEO) interviewed by Carly Ryan (Anthropic Applied AI) 2026]] | Multi-agent orchestration on own Kubernetes-based container tech (disk + memory snapshotting for parallel agents); long-term memory **across user sessions** so the agent learns from every error / library upgrade seen platform-wide; pre-deploy + post-deploy security agents + refactoring agent; *index on highest reasoning, not speed* (Opus as workhorse; agents run for hours); *every-new-model-class-delete-and-reimagine* (system rewritten 4× in 9 months); *"agent is the product, the harness quality really really matters"* | the **founder-CEO outside-Anthropic counterpart to Fung's inside-Anthropic vantage**. Fung described the *team-norms rewrite* inside Claude Code that ships the 10×-plus product internally; Jha describes the *product-stack rewrite* outside that ships an analogous discipline to 7M users / 70–80% non-coders / $100M ARR in 8 months. Closes the loop: agentic-engineering as a discipline is now visible *both* as the internal-team practice that builds frontier AI products *and* as the external-company practice that builds AI-native customer products at scale. Same *delete-and-reimagine-against-each-new-model* operating cadence at both vantages |
| [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer\|Forsgren & Macvean / Google I/O 2026]] | **Five patterns of top AI-native engineers**: higher altitudes / shift-left-on-intent / designing-environments-not-vibe-coding / micro-teams / scientific-mindset. **Evolved T-shape** with four skill domains (core SWE + AI engagement + adjacent engineering + adjacent non-engineering). *"Our top engineers are **not** vibe coding."* *"Delegate tasks, not judgment."* DORA-grounded productivity-paradox + amplifier-and-mirror framings. Three-agent TensorFlow migration (planner / orchestrator / coder); code-review / shepherding / risk-assessor agent stack at fleet scale. **"Designing systems, not just bits of code."** | the **second inside-engineering vantage from a major AI lab** (Google ↔ Anthropic Fung-twin), with the corporate-research backing Fung's talk didn't have. Karpathy named the discipline; Fung described the org-shape inside Anthropic; **Forsgren/Macvean confirm the same operational model from Google with DORA's empirical backbone**. Independent ratification of the five-pattern shape within a fortnight of the Fung talk |
| [[2026-05-19-garg-yc-internal-ai-agent-evolves-itself\|Garg / AnswerThis on YC Root Access 2026]] | **Agentic engineering at 2-FTE micro-scale** — $2M ARR with two full-time employees + 2–3 contractors, on an internal Claude-Code-CLI-wrapped-in-Python harness with read-only DB/codebase snapshots, SaaS-tool CLIs, a coding sub-agent that self-authors new CLIs on demand (45+ to date), and an agent-editable `instructions.md` ratcheted by Slack feedback. **Three-memory framework** named explicitly (factual / behavioural / procedural). Non-technical co-founder ratchets the agent's behaviour in chat — *"he just messaged the agent in Slack and told it what was wrong. The agent updated its own instruction set and tool link and then that entire class of mistakes stopped happening again."* | the **founder-vantage at startup-micro-scale operationalisation**. Karpathy named the discipline; Fung described it inside Anthropic; Forsgren/Macvean confirmed it at Google; Jha showed it at $100M-ARR Emergent scale; **Garg shows it at 2-FTE-startup scale** — the smallest end of the wiki's scale ladder for agentic engineering. The *self-extending CLI library* + *agent-edits-its-own-rules* loop are the cleanest founder-scale instance of Karpathy's *"investing in your setup"* and Osmani's *"ratchet, don't brainstorm"* operating in the same artifact |

| [[2026-06-17-ng-langchain-interrupt-future-of-ai-agents\|Ng / LangChain Interrupt 2026]] | The rapidly-rotating **coding-agent mix** (Claude Code → + Codex + Gemini CLI + open-source, "changing rapidly," coding from a phone); the **building-blocks / LEGO-bricks** mental model (master enough AI + non-AI blocks → combine combinatorially) + **Context Hub** to keep agents current on newest APIs past the knowledge cutoff; **NoSQL-for-fast-iteration** as a tooling-choice that AI-speed coding reshapes | the **multi-company-operator vantage**. Karpathy named the discipline; the case studies (Codex / Emergent / GStack / Strong DM) show it at one org each; Ng reports the *cross-portfolio* practitioner texture — what the discipline's tool-mix and building-block mastery look like across many teams he runs and advises. Reinforces *"investing in your setup"* as building-block fluency + keeping agents current |
| [[2026-06-18-ramaswamy-mckinsey-every-company-software-company\|Ramaswamy / Snowflake (McKinsey Podcast) 2026]] | The CEO-vantage **"uber programmers"** datum — a class of engineers *"50 to 100 times more productive than a year ago"* who *"intuitively understand what it means to use the power of coding agents"*; thinking in terms of a **coder agent + critic agent + security-critic agent** so industrial logic is *"subject to more criticism even before you share it with a single human being"*; the **agentic-enterprise thesis written *with* the coding agent** (doc → CEO feedback → deck, all via Cortex Code). Plus the production-ROI worked examples: a **support system built in six weeks** on Cortex Code (queues "pretty much empty") and an **SRE observability/alerting rewrite** automating 4-day Kubernetes-log investigations | the **public-company-CEO vantage** on the discipline. Karpathy named it; the case studies (Codex / Emergent / GStack / Strong DM) show it at one org each; Ng reports the cross-portfolio texture; **Ramaswamy adds the named-critic-agent pattern (critic + security-critic) and two production ROI surefire-hits (software engineering + support)** from inside a public data platform |
| [[2026-06-19-lopopolo-ai-native-devcon-harness-engineering\|Lopopolo / AI Native DevCon 2026]] | The **coiner's conference-talk definition** of the discipline (a second Lopopolo source after the Codex blog): *"unblock your execution team — these coding agents — from making your vision a reality"*; the **three foundational limits** (human time / attention-sums-to-one / context window); **three-phase context delivery** (ground → just-in-time-steer → LM-as-judge); **shift-right**; *"never give the same review feedback twice"*; **prune latent space**; the **group-tech-lead operating mode** (care about invariants/interfaces, not keystrokes) | the **practitioner-origin definition vantage**. Where the Codex blog (same author) showed the artifact-shape inside one repo, the talk states the *discipline + operating loop* — the upstream of the *harness engineering* name the rest of the corpus (Böckeler et al.) relays |

## Operational invariants from the Codex case study

[[2026-02-11-lopopolo-codex-harness-engineering|Lopopolo 2026]] surfaces a cluster of operational invariants worth naming as a checklist for agentic-engineering practice — distilled from the Codex team's five-month experience:

- **Repository-as-system-of-record.** *"From the agent's point of view, anything it can't access in-context while running effectively doesn't exist."* Every architectural rule, design decision, taste invariant, and acceptance criterion belongs in repo-local versioned markdown. Knowledge in Slack, docs, or people's heads is *illegible*.
- **AGENTS.md as table of contents, not encyclopedia.** Progressive disclosure: ~100-line top-level map with pointers to deeper sources, each with verification status, ownership, freshness checks, and mechanical lints. Monolithic instruction files fail predictably (context scarce / too much guidance becomes non-guidance / rots / hard to verify).
- **Layered architecture, mechanically enforced.** Forward-only dependency direction within domains; cross-cutting concerns route through one explicit interface (Lopopolo's Providers). Custom linters enforce. *"This is the kind of architecture you usually postpone until you have hundreds of engineers. With coding agents, it's an early prerequisite."*
- **Throughput inverts the merge philosophy.** Minimal blocking gates; PRs short-lived; flakes addressed with follow-up runs. *"In a system where agent throughput far exceeds human attention, corrections are cheap, and waiting is expensive."*
- **Encode taste as mechanical rules, not Friday cleanups.** Human-taste corrections become either (a) doc updates the agent reads, or (b) custom lint rules the agent's commits must pass. *"Human taste is captured once, then enforced continuously on every line of code."*
- **Garbage-collection as background workload.** Codex replicates patterns including suboptimal ones; entropy creeps in. Background scheduled tasks scan for deviations and open targeted refactoring PRs, mostly auto-merged. *"Technical debt is like a high-interest loan: better to pay it down continuously."*
- **Make the application legible to the agent.** UI legibility (Chrome DevTools Protocol so Codex can take DOM snapshots / screenshots / validate UI behaviour); observability legibility (per-worktree LogQL/PromQL/TraceQL). The harder you make application-state legible, the more leverage the agent gets.
- **Hire for taste in environment design, not coding-puzzle speed.** *"Building software still demands discipline, but the discipline shows up more in the scaffolding rather than the code."* Operationally consistent with [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy's]] hiring-refactor argument.

These are not *additions* to Karpathy's discipline definition — they're the **operational instantiation** in one production environment. Other vendor case studies will likely vary specifics; the *invariants* (legibility, encoded taste, mechanically-enforced boundaries, GC-as-workload) are the candidates for cross-org generalization.

## The eval-discipline counterpart ([[2026-05-18-wolfe-agent-evaluation-detailed-guide|Wolfe 2026]])

[[2026-05-18-wolfe-agent-evaluation-detailed-guide|Wolfe's Agent Evaluation: A Detailed Guide]] (Deep (Learning) Focus, 18 May 2026) is the wiki's first source whose primary contribution is the **eval-side counterpart** to the engineering-side rule-set above. Where [[2026-05-15-osmani-agent-harness-engineering|Osmani 2026]] gives *how to build the harness carefully* and [[2026-02-11-lopopolo-codex-harness-engineering|Lopopolo 2026]] gives *what production looks like*, Wolfe gives *how to measure whether the engineering actually works*. The 7-step roadmap (define success → small task set → useful tasks → ground truth → graders → eval harness → inspect-iterate-maintain) is the eval-side ratchet — *eval suites are living artifacts that continually improve in difficulty, diversity, and reliability*. The corollary closes the discipline loop: **agentic engineering without measurement is unmeasurable; agentic engineering with measurement compounds.** Wolfe explicitly recommends using the production scaffold as the eval scaffold — the same artifact serves both disciplines, which is what makes them mutually reinforcing rather than two separate efforts.

## The AWS-vendor-altitude working definition ([[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen / AWS London Exec Forum 2026]])

Jonathan Allen's keynote at the AWS London Executive Forum 2026 gives the wiki its **tightest single-line vendor-altitude restatement** of what an agentic system is (~3:09): *"an agentic system is fundamentally a prompt with context or the ability to pull tools in that's hitting a language model."* This is structurally identical to the [[agent-harness|harness]]-wrapping-a-foundation-model definition the wiki has held since the [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy 2026]] anchor; the value of Allen's restatement is the *vendor-altitude framing* and the empirical anchor it carries: *~80% of AWS customers currently building agentic systems are choosing to compose against a frontier model rather than fine-tune their own* — which means **agentic-engineering practice in production today is primarily harness-composition discipline against rented frontier models**, not custom-model engineering.

Allen pairs the definition with the AWS-vendor-altitude operating-model corollary at ~26:30: *"in agentic AI systems, non-determinism is a feature, not a bug."* The wiki's [[software-3.0|Software 3.0]] paradigm holds this as foundational; Allen's contribution is to name the **enterprise-operating-model implication** — *"if you still have engineering and operations as two different things, you are going to struggle with agentic systems. Runbooks are deterministic. Agents are not. Ticket culture kills the context."* The [[2026-05-08-running-an-ai-native-engineering-org|Fung / Anthropic]] talk's identical claim (*"the tool isn't the hard part... your processes are"*) is the vendor-channel-parity anchor.

## The developer-tooling-vendor instantiation: Agent HQ + the four VS Code modes ([[2025-12-22-randell-gousset-microsoft-agentic-devops-in-real-life|Randell & Gousset / Microsoft Dec 2025]])

The [[GitHub]]/[[Microsoft]] *Agentic DevOps* keynote shows what agentic-engineering *primitives* look like once a tooling vendor productises them. **Agent HQ** ([[GitHub]], announced at GitHub Universe) is an explicit harness-orchestration surface: monitor, **steer an active agent session mid-run**, and audit past runs — and via its **open architecture**, run the [[OpenAI]] Codex agent (with [[Anthropic|Claude]] and [[Google|Gemini]] agents following) from inside one IDE under one license. The keynote's **four VS Code Copilot modes — Ask / Edit / Agent / Plan** — are a clean ladder of escalating autonomy, with **Plan mode** (the agent states its implementation plan *before* acting) added specifically to counter the *"if we give the agent too much autonomy, sometimes bad things happen"* failure mode. Instructions files encode house rules + **exemplars** (the keynote's term for the same *"here's how we do something in our application"* baseline the wiki tracks as RAG-style context-injection). This is the **developer-tooling-vendor altitude** on the [[agent-harness|harness]]-composition discipline — the same *non-determinism-is-a-feature / processes-are-the-hard-part* thesis Allen (AWS) and Fung (Anthropic) name above, now expressed as shipping IDE features. The keynote also extends agentic engineering *past coding* into IT-ops via the **Azure SRE Agent** (autonomous monitoring + permissioned remediation), and supplies the wiki's clearest vendor statement of the collaboration spectrum: **human-in-the-loop / on-the-loop / out-of-the-loop**, with the presenters using nothing fully out-of-the-loop.

## The product-leader-altitude framing: loops as *designing jobs* ([[2026-06-17-vo-how-i-ai-ai-agent-loops-claude-code-codex|Vo / How I AI, June 2026]])

[[2026-06-17-vo-how-i-ai-ai-agent-loops-claude-code-codex|Claire Vo's How I AI explainer]] (17 June 2026) supplies the wiki's **product-leader / non-engineer altitude** on agentic engineering, and its load-bearing contribution is a management mental model: **designing a loop is designing a job.** *"When you're designing loops or designing agents, this is the time for the manager… just imagine you're onboarding an employee."* You write an EA's recurring duties ("every Friday, review my calendar and Slack me the follow-ups"), a software engineer's ("every hour, check for a GitHub issue, triage, write code, open a PR"), or a goal-bounded job ("every PR, iterate until all checks are green and it's ready to deploy") — and you have, respectively, a heartbeat, a cron-ish, and a goal loop. This is the same *"agents are intern entities the human coordinates"* claim this page records from [[Andrej Karpathy]], re-expressed as an onboarding-and-delegation exercise legible to a product manager rather than an engineer. It operationalises the recurring **manager-of-agents** motif (cf. [[2025-05-06-jassy-amazon-agility-ai-strategy-changing-role-of-managers|Jassy on the changing role of managers]]) into a concrete authoring practice.

Vo's deliberate de-hyping — *"don't worry if you are not loop-maxing… I still do a little prompting"* — is a useful counterweight to the discipline's own ceiling-pushing rhetoric: the practice is *accessible*, the loops are *jobs*, and conversational prompting remains legitimate where the human wants to stay in the loop. Her two caveats (goal/loop prompts demand far more precise success criteria than conversational prompts; goal loops burn tokens against thin validation) reinforce this page's *"spec-first, precise contracts"* observations from the cost side. See [[agent-harness]] for the mechanism-level loop-trigger taxonomy (heartbeat / cron / hook / goal).

## The production-security instance: rolling your own harness at codebase scale ([[2026-06-22-grinstead-how-i-ai-mozilla-firefox-agentic-security-harness|Grinstead / How I AI, June 2026]])

[[2026-06-22-grinstead-how-i-ai-mozilla-firefox-agentic-security-harness|Grinstead (Mozilla, June 2026)]] is the wiki's first agentic-engineering case study in **security at production codebase scale** (Firefox: tens of millions of LOC). It ratifies several of the discipline's load-bearing claims from a non-startup, open-source-steward vantage: the engineer's job becomes *building and tuning the harness/pipeline* (LLM judge → analyzer → verifier → patch) rather than writing the fix; *"the harness is simpler than it looks"* (a *"reasonably simple wrapper"* around Claude Code/Codex; the minimal version is one prompt + the `-p` flag, no SDK); and the decisive engineering judgment is **what verification signal to build** (the AddressSanitizer win/lose crash signal). Grinstead's model-vs-harness ~50/50 split and *"30 ideas off every one thing you did"* are a working-engineer's evidence that the agentic-engineering frontier (harness + pipeline + eval design) remains wide open — the practitioner counterweight to [[2026-06-11-kilpatrick-sequoia-model-eats-the-harness|model-eats-the-harness]]. The transferable craft — *score → verify → fix* reused for perf, conversion, or tech debt — is agentic-engineering as a **general workflow-design discipline**, not a security niche.

## The "engineers, not just builders" thesis from a platform-builder ([[2026-06-24-from-demo-to-production-why-agentic-ai-systems-fail|InfoQ / "From Demo to Production", June 2026]])

[[2026-06-24-from-demo-to-production-why-agentic-ai-systems-fail|"From Demo to Production"]] (InfoQ, June 2026) closes on a one-line restatement of this concept's central claim, delivered from the vantage of someone who shipped a 10-agent / 200-tool agentic platform to production: *"agentic systems are built through engineering… the model is just one component; the industry is saying only builders are required, but engineers are still required."* The whole talk is an existence proof — four production failure patterns (context overload, tool explosion, orchestration hand-off loss, the execution black box; see [[agent-harness]]) that no amount of model improvement removes, each fixed by engineering judgment (progressive disclosure, the Tool Search Tool, the agent-vs-skill-vs-tool decision, day-one observability). It also supplies a crisp **prompts-as-technical-debt** datapoint for the discipline: the team *"changed our architecture four times in one year,"* but the lesson is that *domain knowledge doesn't change* — you re-architect to ride new primitives (instructions → skills → tool-search), not to chase the model. This is the practitioner-platform counterpart to [[2026-06-22-grinstead-how-i-ai-mozilla-firefox-agentic-security-harness|Grinstead's]] security-scale instance: the engineering frontier (harness, context, tool, eval design) is where the durable work lives.

## Convergent-evolution of a skills framework, ahead of the vendor ([[2026-06-08-vincent-coderabbit-fixing-ai-slop-managing-agents-like-mit-interns|Vincent / CodeRabbit, June 2026]])

[[2026-06-08-vincent-coderabbit-fixing-ai-slop-managing-agents-like-mit-interns|Jesse Vincent]] built **Superpowers** — a brainstorm-before-code discipline plus reusable, packaged "skills" for agentic coding — independently, before Anthropic's own Skills framework shipped. The wiki's full harness-architecture treatment (Coordinator/Coder/Reviewer separation, adversarial review, "latent space engineering") lives on [[agent-harness]]; this page's relevant contribution is narrower: a practitioner forcing a structured planning/brainstorm phase before any code generation, arrived at from an engineering-management background rather than a systems-engineering one, and reaching some of the same structural conclusions (skill packaging, spec-first discipline) the wider agentic-engineering field converged on around the same time. Per [Lifecycle rules](../../CLAUDE.md#lifecycle) this single-source practitioner account does not lift the page's confidence; its value is a convergent-evolution data point on spec-first discipline.

## Agentic engineering without the engineering: skills mined from friction ([[2026-08-31-blum-how-i-ai-claude-cowork-pm-system|Blum / How I AI, August 2026]])

The discipline's practices — skills, plugins, connectors, scheduled tasks, telemetry — appear here in the hands of a product manager who writes no code, which is a useful test of how much of agentic engineering is *engineering* and how much is *systems thinking*.

Two of [[2026-08-31-blum-how-i-ai-claude-cowork-pm-system|Blum]]'s practices are more disciplined than much of what the corpus documents from engineers:

- **Telemetry built into skills.** Every skill and recurring task carries instructions to **log friction during use**; a weekly task then surfaces the top frictions and proposes fixes. The human never files a bug. [[Claire Vo]] flags this as the episode's most transferable idea and says she has not seen an individual do it: "build in feedback or telemetry into your skills and then review that over time."
- **Skills discovered rather than specified.** A weekly loop watches for repeated actions and proposes turning them into skills — "many of my skills actually ended up being from this flow." This inverts the usual authoring order and matches the convergent skills-framework pattern already recorded from [[2026-06-08-vincent-coderabbit-fixing-ai-slop-managing-agents-like-mit-interns|Vincent / CodeRabbit]], reached independently and by a non-engineer.

A third practice targets a gap the discipline rarely names: **learning from the human's edits.** Claude writes a draft, the human silently rewrites and sends something else, and the delta is lost — "Claude doesn't learn what the gap is between the draft that it wrote and what I actually sent." His loop closes it by finding unanswered drafts, checking what was sent instead, and learning from the difference. The signal is *indirect* — no thumbs-up, no correction prompt, just behaviour.

The distribution lesson belongs here too. Melio's **Workstation** plugin was deliberately built on Cowork rather than [[Claude Code]] because PMs attempting the terminal route spent "3 days to install everything and run all the dependencies." Onboarding runs in chat: connect tools, confirm role, map colleagues and management, read calendar and Slack, capture goals, calibrate writing voice — about 15 minutes. The precedent behind that choice is his own earlier failure: a spec-writing gem he thought was finished until he watched colleagues struggle with it live, because "it was completely adjusted to how I work." **The scaling constraint on agentic engineering inside a company is onboarding UX, not capability** — a claim this page has implied through the [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|operating-model]] sources but never stated this directly.

## Is it a field, a job title, or neither? (added 2026-09-03)

[[2026-09-02-github-podcast-demystifying-ai-terms-loop-engineering-squads-harness|The GitHub Podcast, S02E02]] asks the question this page has been assuming an answer to, and declines to answer it:

> *"Is it a title, is what you're saying?" — "I think it's more of a field. I don't know if there is someone who is a loop engineer right now… I think we got to scour LinkedIn right after this episode."*

The hosts run the same test on three of the discipline's sub-vocabularies and get three different-looking answers that are really the same answer. **Loop engineering** they read as *"literally just an automation"* — a prompt or skill on a cron schedule with a human checking outputs — but concede the engineering label once Mhangami enumerates what a working loop actually needs (a durable prompt, a scheduled trigger, skills so the agent can act reliably, a validating sub-agent, and someone watching the cost): *"there's different parts of it — that's why I think it's called engineering in this case."* That enumeration is [[2026-06-17-vo-how-i-ai-ai-agent-loops-claude-code-codex|Vo's]] five-things list arrived at independently, and it is the episode's one concession that a new name is earned. **Squads** they reduce to role-specialised sub-agents (planner / tester / implementer / reviewer) and immediately note the term is unstandardised — GitHub's own CLI ships both *squads* and *fleets*, and *"the goal of leveraging something like a squad or a fleet, or whatever they call it in whatever tool, is to have the work done in some type of parallelization."* See [[concepts/agent-fleet-management|agent-fleet-management]]. **Forward deployed engineer** they reduce hardest: *"it's like a solution architect… you're literally a solutions engineer that uses AI."*

The pattern across all three is worth naming because it constrains this page's central claim. The hosts accept that the *practices* are real and consequential; what they reject is that each practice needs a **new noun**, and they identify the mechanism precisely: *"there's no standard again — no standards in AI."* With no standards body, every vendor's marketing surface is a competing dictionary, and titles get minted faster than the practices stabilise. The corpus has already watched *prompt engineer* complete that arc. Whether *agentic engineering* is the durable name or another way-station is not settled by anything on this page.

## Debates and supersession

- **Is "engineering discipline" the right framing, or is it just "advanced tool-use"?** Karpathy's claim is that it's a discipline; [[2026-05-07-kokane-agent-harness-vs-systems-design|Kokane]] would push back that 90% of it is mature systems engineering rebranded. Both can be true — the *discipline* is real *and* its primitives are mature systems engineering applied to a new substrate.
- **Does the 10× → "much more than 10×" ceiling claim hold under measurement?** The wiki has not yet ingested an empirical study of agentic-engineer productivity distributions. Worth tracking.
- **Is the multiplier conditional on existing skill, or unconditional?** [[2026-03-23-wu-an-yc-momentic-qa-layer-ai-coding-era|Wu / Momentic 2026]] argues *"Codex only makes you a 10x engineer if you weren't a 10x engineer to begin with"* — a direct rhetorical inversion of [[2026-05-20-tan-hu-stanford-cs153-ai-native-company-1000x-engineer|Tan & Hu / CS153 2026]]'s unconditional *1,000× engineer* framing. Filed as productive contradiction: both founders may be right at different conditionalities — Tan & Hu describe what *the best* engineer can now do unconditionally (the 5-day Posterous rebuild as worked example); Wu describes what *Codex deployed on the average engineer* produces. The wiki carries both anchors without resolving — adaptability, ambiguity-navigation, curiosity, and passion as meta-skills (Wu's framing) are not in tension with the unconditional-headline figure (Tan & Hu's framing) when the latter is read as *what the top of the distribution becomes capable of*.
- **Is the discipline transferable across domains?** Karpathy's worked examples are all coding (Menu Gen, Twitter-clone interview, micro-GPT). The discipline should generalise to non-code domains (research synthesis, data analysis, design) — but that hasn't been tested at scale yet in the wiki's source corpus.

- **A firm-level 45x, with the method unpublished (added 2026-10-03).** [[2026-09-30-demaree-onebrief-ai-military-planning|Demaree (Onebrief, YC Root Access)]] reports *"about a 45x increase in the rate of feature delivery to customers"* across Onebrief's best teams from January 2026 to the talk (September), after the company went agentic, and calls it measured. It bears on the open question above, whether the "far more than 10×" ceiling holds under measurement, but only as a self-report: the metric's definition, the baseline, the team selection and the method are not described. See [[ai-coding-productivity-evidence]].

## Related concepts

- [[software-3.0]] — the substrate; agentic engineering is the disciplined practice of writing Software 3.0 programs at production quality.
- [[vibe-coding]] — the floor-raising counterpart; same substrate, different goals.
- [[agent-harness]] — the operational vehicle of the discipline.
- [[ai-agents]] — the workforce (*intern entities*).
- [[jagged-frontier]] — agentic engineers must know which RL circuits their work is in (verifiable + labs-cared-about → fly; otherwise → struggle).
- [[foundation-models]] — the interpreter; "rented from a vendor whose competitor will outperform them within the year" per [[2026-05-07-chatterjee-anatomy-of-agent-harness|Chatterjee 2026]]; agentic engineering's value compounds across model upgrades.
- [[enterprise-ai-adoption]] — the organisational context in which agentic engineering becomes a hireable role.

## Open questions

- **Empirical measurement of the ceiling lift.** Karpathy's "much more than 10×" is rhetorical; a 2026–27 controlled study would settle whether it generalises.
- **Domain transfer.** Does agentic engineering as a discipline generalise to research synthesis, design, scientific work, etc., or is the coding-centric framing load-bearing?
- **Hiring-process refactor.** Karpathy says most companies haven't refactored hiring; if a second source documents companies that *have* (Anthropic? Cursor?), that's worth ingesting.
- **The aesthetics gap.** Karpathy specifically says current agent code is "bloaty, awkward abstractions, brittle." If this gap closes, do agentic engineers spend less time on review and more on spec/design? Worth tracking.
- **"Tool mastery is the new craft"** — does this generalise across model families, or is it specific to the current Claude Code / Cursor / Codex tool generation? If a tool-vendor consolidation happens (one wins, others fade), the "craft" specialises into mastery of one tool rather than navigation across many.

## The 2026 evidence base (added 2026-08-30)

Until this point the concept rested largely on practitioner testimony. A cluster of 24 sources ingested on 30 August 2026 supplies the first population-scale and randomised evidence, and it is **mixed in an informative way**. Four sub-concepts now carry the detail: [[agent-fleet-management]], [[agentic-pull-requests]], [[ai-coding-productivity-evidence]], [[ai-generated-code-quality]], plus [[reward-hacking]] and [[agent-oversight-and-delegation]].

**The practice is real and large.** [[2026-02-09-li-aidev-studying-ai-coding-agents-on-github|AIDev]]: **932,791 agent-authored PRs across 116,211 repositories involving 72,189 developers**, from five agents (Codex, [[Devin]], Copilot, [[Cursor]], Claude Code). [[2025-09-23-dora-2025-state-of-ai-assisted-software-development|DORA]]: **90% AI adoption**, up from 76%.

**Output is up; delivered value is contingent.** DORA's throughput/stability split is the population statement — throughput's relationship with adoption turned positive in 2025 while **stability's stayed negative** — and the mechanism is that the **authoring** constraint was relieved while the delivery system's absorptive capacity was not. At the level of individual work, the two RCTs disagree by population: [[2026-02-27-cui-demirer-generative-ai-high-skilled-work-three-field-experiments|+26.08% completed tasks]] across 4,867 developers, against [[2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity|+19% completion time — slower]] for 16 experienced maintainers on their own mature repositories. The reconciling variable is context: assistance is worth most where the marginal work is *acquiring* it.

**The discipline's actual content has shifted to the receiving end.** Three population findings say the constraint moved from writing code to absorbing it: **46.41% of agent-proposed fixes are rejected** ([[2026-06-11-abujadallah-rejection-of-agentic-pull-request-fixes]]); **22.7% of AI-introduced issues are never fixed** ([[2026-03-30-liu-debt-behind-the-ai-boom]]); and **45% of AI-generated samples carry OWASP Top 10 flaws** with performance *flat across model size and vintage* ([[2025-07-30-veracode-2025-genai-code-security-report]]). Security and review are permanent costs of the discipline, not transitional ones.

**And the strongest practitioner voice agrees.** [[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder|Ryan Carson]], shipping ~40 PRs a day on $20k/month of agent spend, argues against his own interest: *"I really try to constrain my output… I don't think I get multiples of quality off of multiples of output,"* and *"we're nowhere near any frontier model having the intelligence to know what to ship."* That is the clearest available statement of where agentic engineering's ceiling currently is — not in throughput, but in judgement about what to build.

**The perception hazard.** METR's participants, having just been slowed by 19%, estimated they had been sped up by 20%. Any team evaluating its own agentic-engineering practice by how it feels is reading an instrument known to be wrong by ~39 points.

## Two disciplines named: skillify, and expressibility (added 2026-09-09)

**Never do one-off work.** [[2026-08-06-garry-tan-own-your-intelligence|Tan]] states the discipline that separates *"the compounders from the dabblers"*: most people run one operation with an agent and throw the context away. Instead, at the end of every task, ask the agent to **skillify** what it did — turn it into a markdown file you can reuse. *"I'll say it the way I say it at YC. If you have to ask for something twice, you failed. The person who captures what they learn gets smarter every single day. The person who wakes up every morning with amnesia — that's a waste of your time. And it doesn't matter how good the model gets if you can't turn it into real memory."*

The corollary is a claim about who the discipline is available to. *"Markdown is actually code. If you can write clear instructions in English, you're a programmer. The compiler is a language model."* The test offered is operational rather than rhetorical — *"if a smart intern could follow it, an agent can run it"* — and the evidence is that YC's media, events and finance staff, who never open a terminal, write skill files; one finance colleague replaced ~100 Excel workbooks with an app she built through an internal agent. *"She is not a programmer. She is a manager of agents."* The [[2026-09-01-cfa-institute-agentic-ai-finance-workflows-governance|CFA Institute roundtable]] reports the same shift inside a regulated profession — skills plus MCP replacing hand-built Python agent frameworks within a year, and *"you don't need to know how to program"* — with the honest qualifier that programming ability still buys robustness.

**Build for expressibility, not for control flow.** [[Seth Karten]]'s design principle at [[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|YC Paper Club]] is the engineering counterpart. Early systems hard-coded plan → act → critique; models now do that natively, so prescribing it buys nothing. What the engineer must supply is what the model *cannot* give itself — callable compaction, a Python REPL, programmatic sub-agent creation, state access, feedback mechanisms — because *"if you removed one of those you're actually removing a capability that it won't be able to do otherwise."*

Read together, the two disciplines are complementary and describe where effort should go: **thick, accumulating, human-legible procedure** (skills), on **thin, capability-complete machinery** (primitives). Not more orchestration in between.

## Token maxing, and the maintenance tax on skill files (added 2026-09-15)

[[2026-08-12-tan-a16z-new-rules-for-founders|Garry Tan on the a16z Show]] adds two things to this page that his [[2026-08-06-garry-tan-own-your-intelligence|Startup School keynote]] six days earlier did not.

**Token maxing.** The frontier, in his framing, is a spending decision rather than a capability date: frontier labs are *"pretty constrained on cost and pretty constrained on amount of compute they want to give you"*, so reaching full strength means loading *"a million tokens or 800,000 tokens into any given request"* through a runtime you control. The stated price is *"50 or $100,000 a year to use the agents at full strength"*, and the stated payoff is that *"you can live in 2028 today."* Unverified, and it is his own spend — but it is the corpus's most explicit statement that the practitioner frontier is bought, not waited for.

**The tax nobody else names.** Asked whether errors compound as skill files accumulate, Tan answers with a maintenance problem rather than a capability one: *"that's where provenance matters, that's where conflict management [matters] — when you have two facts… You need a cron job that's sweeping through that and making sure that things are accurate and from the right places."* Skillify is not free; a few hundred markdown files is a knowledge base, and knowledge bases rot. See [[llm-wiki]].

His 2027 call — *"the harness wars"*, gated on inference cost collapsing — sits alongside [[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|YC's own Paper Club]] four weeks later, and is recorded on [[agent-harness]].

## Loop size as the seniority ladder (added 2026-09-15)

[[2026-09-14-google-cloud-agent-factory-agent-harnesses-explained|Ryan Lopopolo, interviewed at Google]], supplies the cleanest answer the corpus has to what *seniority* means in this discipline. The ladder is mechanical — small PRs are easy to review, so agents can review them, which narrows the state space, which supports longer horizons with less human intervention — and it terminates somewhere ambitious: *"wholesale language migrations are tractable because you have put enough guardrails in place to know that a bunch of changes stacked end to end are good."*

Then the mapping:

> *"In the same way I want staff engineers solving problems for the organization six months out — I want, from junior to senior to staff engineers with agents, think about how far in advance they can unblock their agentic team."*

**Seniority measured as loop size**: how far into the future you can remove ambiguity so the agent can proceed without you. Compare [[agent-fleet-management]], which measures the same practitioner by span of control; this measures them by time horizon, and the two are plainly related.

A corollary he draws that the corpus should keep: because you are not reading the code closely, *"you probably don't want to be super in the weeds on prompting and identifying tasks and pointing the agent in the right direction in the first place"* — so the agent classifies its own work type and uses that to discover the context it needs. Sprint planning internalised into the agent.

And the shared-agent picture, which is a genuinely new framing here: team members each bump a different stat, *"like building out the stats of an RPG character"* — a React architect joins and front-end performance improves for everyone — so *"you can get quite a well-rounded agent that has the best of everyone."* The agent as the team's accumulated expertise rather than each engineer's private tool.

## The review inversion, and design-as-spec (added 2026-09-16)

[[2026-07-06-google-cloud-agent-factory-intent-driven-development|The Agent Factory, July 2026]] contributes two things to this page: the plainest statement the corpus holds of where engineering attention has moved, and a technique for the verification discipline this page keeps asking for.

**The review inversion.** [[Lydia Hallie]] (Anthropic, Claude Code):

> *"when you handwrite it, you like 90% of the review process happens as you're writing it. I think with Claude Code… it's like 90% you have to review it and 10% maybe hand-coding the changes. So there's definitely a lot more importance in the reviewing phase now. And I feel like a lot of people have yet to shift their mindset towards that."*

The numbers are rhetorical. The structural claim is not: **review used to be bundled into authoring and has been unbundled from it.** A developer reading their own code as they wrote it was reviewing continuously and invisibly; a developer reading an agent's output is doing a discrete activity they have never had to schedule. That is the mechanism behind the bottleneck [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Vo]] built a product against and [[agentic-pull-requests]] measures, stated as a claim about attention rather than throughput.

**Design-as-spec: the wireframe is the prompt.** The transferable technique in the episode. Rather than describing the changes she wanted, Hallie generated a visual plan in **Claude Design** — game flow, level select, health bars, haptics, scoring — as plain, hand-editable HTML, then handed the file to Claude Code as the prompt:

> *"what I'm doing now is I'm giving Claude a way to verify and understand what I want to build, because it has this HTML. It has the context."*

One artifact does three jobs: it is the **plan** (editable before the run), the **prompt** (passed verbatim), and the **acceptance criterion** (the built result is checked against it). That collapses the gap this page's [§Operational invariants](#operational-invariants-from-the-codex-case-study) identify between what was asked for and what gets verified, and it does so without a written spec document — the loop [[2026-08-31-blum-how-i-ai-claude-cowork-pm-system|Blum]] describes as skills mined from friction, applied to a single task.

**The role framing that comes with it**, and its qualifier. *"The role of the software engineer is changing more to be almost like a product manager"* — but *"it still requires a lot of technical expertise and good taste and high agency"*, and *"having a software engineering background does help refine your prompts."* Hallie's analogy is the one [[software-3.0]] rests on: writing TypeScript without attending to the machine code it generates. Set against [[vibe-coding]]'s democratisation reading, this is a vendor advocate saying the abstraction rises but the expertise requirement does not vanish.

**The independent-practitioner counterpart.** [[YK Sugi]]'s `claude-code-tips` repository is the corpus's first **non-vendor** codification of this discipline, and his tip 38 names the over-generation problem directly: code-generation models *"have a bias towards writing more code than needed."* His remedy is a commit filter rather than a prompt fix — *"if you generate 100,000 lines of code, you don't have to commit 100,000 lines of code… Just commit what you think is right"* — which is [[ai-generated-code-quality]]'s debt argument restated as an author's obligation.

## The spec as the source of truth, inside a product codebase (added 2026-09-18)

[[2026-05-11-nystrom-how-i-ai-spec-driven-development-notion|Nystrom (Notion, on How I AI, May 2026)]] describes spec-driven development as the working practice behind a large product's agent rewrite:

- an `agent-specs` folder of markdown documents checked into the repository;
- each spec written first — dictated, formatted by Codex against the existing spec library, revised — then handed to Codex with "build it";
- specs that carry code pointers and a verification section, and a CLI built so the agent can run the product itself and read the transcripts.

Changes go into the spec, and the spec's version history becomes the record of how the feature works.

His claim about the role: engineers become "systems thinkers and architects", and "if like the verification's a little hazy, it's like that's the first thing you should be going and doing." It is the in-house counterpart of [[2026-03-23-wu-an-yc-momentic-qa-layer-ai-coding-era|Wu's truth-driven development]]. It disagrees with [[2026-05-08-running-an-ai-native-engineering-org|Anthropic's Claude Code team]] on one point: Anthropic took design docs out and put prototypes in, while Notion kept the document and made it the agent's input.

## Spec-driven development gets its own page (added 2026-09-19)

The specification half of this discipline now has a page: [[spec-driven-development]]. It opened when [[2026-05-26-kmiecik-deepsense-spec-driven-development-reliable-ai-coding|Kmiecik (deepsense.ai, May 2026)]] supplied what the corpus's earlier SDD sources lacked — a taxonomy of how long a spec lives (spec-first, spec-anchored, spec-as-source) and a list of costs. Notion's practice in the section above is spec-anchored in that taxonomy.

Two points bear on this page directly.

- **The review inversion has an upstream variant.** Kmiecik agrees that *"your job here shifts from typing the code to reviewing the code"*, but places the most important review earlier: on the spec, before the plan and the code are generated from it. SDD is an attempt to move part of the review from code to spec, where it is cheaper. Whether total review time falls is not measured, and Kmiecik also reports that spec, plan and task files multiply quickly.
- **The maintenance tax applies to the spec layer too.** His advice on GitHub Spec Kit's *constitution* — check whether each item changes the output, *"if you put there some things that don't make a change, then it's only a noise in the context"* — is the same discipline this page records for skill files, one layer up.

## Agentic engineering past the engineering team (added 2026-09-28)

[[2026-09-25-charles-lennys-podcast-what-product-looks-like-when-coding-is-solved|Geoff Charles (Ramp CPO)]] describes agentic engineering spreading into product management: a coding agent that anyone in the company can call from Slack (about a thousand PRs in a month from non-engineers), plus agents for spec writing, review, QA and coordination. His advice to PMs is to *"be as lazy as engineers"*. He also names the precondition: *"coding agents are really good when you have a strong architecture and a strong code base."*

## Ultra coding, the dark factory, and agents that loop on CI (added 2026-10-30)

- **Ultra coding.** [[2026-10-28-hack-klein-browserbase-navigators-clickup-why-agents-keep-failing|Hack (ClickUp, on Navigators, Oct 2026)]]: *"when the agent programmatically spawns a bunch of sub aents to go off and complete tasks that can be verified."* He cites ClickUp's test-suite rewrites and, from memory, a Bun-to-Rust rewrite at about $120,000. The limit he names is closing the loop: a full development environment and security clearance, which do not *"come down to technology."*
- **A migration that carries lessons.** [[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Grinberg (Factory, on the Claude channel, Oct 2026)]]: on a bank's second COBOL modernisation, human involvement was *"90% less"* after the Droid extracted lessons from the first. One customer, reported by the vendor.
- **Agents answering review.** [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare Connect, Oct 2026)]]: recent models wait for CI, read the comments and *"loop until everything's good to go."* Skills holding standards *"don't necessarily always get invoked when they should."*
- **Decomposition.** [[2026-10-26-schwaibold-epstein-yc-new-full-stack-designer|Schwaibold (Shopify) on YC's Design Review, Oct 2026]]: the tools can make anything, *"but you have to be able to take a … concept … and break it down into all its little components."*

## "Programming is solved", and the factory's outer loop (added 2026-11-04)

- [[2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai|Van der Voort (Remote) on BNR (Oct 2026)]]: AI wrote about 40% of Remote's code at the start of 2026 and 100% by October; code review is almost entirely automated. Engineers now state the problem and the desired result: *"Figure it out."* One agent has run for three weeks on a complex internal app from one high-level instruction, asking subject-matter experts on Slack when it gets stuck.
- [[2026-11-02-holmes-warp-agentic-self-improvement-loop|Holmes (Warp, Nov 2026)]]: the outer loop as engineering on the factory rather than on the product: store every agent conversation, score runs with rubric judges, isolate failures, and let an agent propose skill changes.

## The smallest loop, and alignment as the bottleneck (added 2026-11-16)

- [[2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers|Lauren Tan (YC Lightcone, Nov 2026)]]: the smallest loop is teaching the agent to *"run the code empirically... run the application like a real user would,"* so it *"has the ability to check its own work."* That gives correct code, not necessarily good code; *"the new job of a software engineer"* is getting agents to write good code by default. Her "inverted pyramid" puts most effort into the codebase and static analysis, then rules and skills (`AGENTS.md`), then a little human review.
- Roman Ugarte, same episode: with execution cheap, the expected failure is *"an intent specification failure or a goal failure."* On his team the bottleneck is roadmap alignment; someone in a planning discussion often says *"Oh, I have a PR for that,"* and user-facing changes ship only after *"internal product market fit."*

## Skills, plugins, and the gate before the skill (added 2026-11-23)

In [[2026-11-23-google-cloud-tech-why-agent-demos-break-in-production|Google Cloud Tech's four-layer video (Nov 2026)]], Remigiusz Samborski (Google Cloud) presents the Agent Skills specification, which he says was open-sourced in December 2025 and is supported across Claude Code, Codex, Antigravity *"and almost every major coding harness."* A skill is *"just a portable folder"* with a `SKILL.md` (metadata on when to use it, instructions on how) and optional scripts and references, loaded in three stages: discovery (name and description only), activation (the full `SKILL.md` when a prompt matches) and execution (extra files when a step needs them). One skill travels alone; a plugin, bundled through a `plugin.json` manifest, earns its keep *"when a complex domain needs multiple skills, live MCP servers, and routing rules working all together."* Google's Cloud Developer plugin offers *"over 150 Google Cloud skills."*

Aron Eidelman (Google Cloud) sets an order between skills and gates: recurring failures from gate logs go into the repository's skill files, but *"if a new issue keeps popping up unchecked, write the deterministic gate first, then update your skill file second,"* because *"skills help the agent produce better code, but gates are what keep bad code from getting merged."*

## Engineering the processes, not the code (added 2026-12-04)

[[2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows|Peli de Halleux (GitHub Next) at GitHub Universe (Nov 2026)]]: *"Turning intent into code. We had agents for that. Our role was… to engineer the processes that would give us safety and trust that the agents would build the features we wanted."* His framework, GitHub Agentic Workflows, declares intent and guardrails in markdown and compiles them into GitHub Actions that run agents in a sandbox with zero secrets, egress filtering and gated writes. Technical debt (*"we call it slop today"*) gets its own process: daily agents find one kind, fix it and open a small PR for a human to merge. Provation's CTO frames the limit: *"if AI is only making coding faster. We're just moving the constraint again."*

## Coordination as the work, at a frontier lab's platform team (added 2026-12-04)

[[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse (Nov 2026)]] says the engineers on Anthropic's API rewrite spent their time *"on that type of coordination work"* with other teams, not on implementation or even on orchestrating agents. Teams stay two-pizza size but *"skew more senior"*: *"anyone on the team is likely thinking deeply about design or… coordination with other teams and then they're… orchestrating Claudes to go and build it."* Human hours spent on tooling for one's own work have gone up as work became agentic, *"which is maybe counterintuitive."* Lesse says the specific programming language is *"really starting to not matter"* once an engineer knows the concepts: a team with little Rust experience chose Rust for its performance.

## Pods of three, teams of two: two McKinsey observations (added 2026-12-04)

Two McKinsey sources a week apart give team sizes for agentic builds.
- [[2026-11-27-mckinsey-strategy-room-ai-value-gap|Levin (Nov 2026)]]: *"all the pods we're building with are going from 8–12 people down to three"*, and very large companies run their AI programmes on *"a crack team of not more than two dozen great AI engineers."* Agentic software development *"fell out of the sky for us in Q1"*. At some clients *"everything you're building is being built by agentic software loops working off a single context brain"* while people QA the output.
- [[2026-12-03-mckinsey-global-banking-annual-review-ai-disruption-dividend|Sohoni (Dec 2026)]], on banks: *"many practices of agile are now obsolete because you don't need two pizza teams, you need two people to build these things in many cases."*

Both are consultants' observations; neither gives a count.

## Why, what, how: a CIO's division of labour (added 2026-12-04)

[[Marco Argenti]], Goldman's CIO, on [[2026-12-02-argenti-arthur-goldman-sachs-exchanges-ai-workplace|Goldman Sachs Exchanges (Dec 2026)]]: AI *"really collapsed the roles of product management and developer. There is no developer today that just reads a spec and executes that."* Developers are *"shifting left"*. The *why* is *"very human,"* the *what* is *"discussed with the agent,"* and the *how* is *"almost entirely in the hands of the agents."* Engineers keep the *how* only as *"the guidelines by which our agents… are actually creating code."* He also prefers prototypes to documents: *"do time… not talk time,"* building in *"days or hours"* instead of a spec, a Figma and a PowerPoint.

## The factory's process as a file, with stages added as patterns settle (added 2026-12-12)

[[2026-12-01-warp-factory-blueprints-software-factories-as-code|Warp's Factory Blueprints video (Dec 2026)]] shows a format for the factories *"defined in code"* that [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd]] argued for. A YAML file lists a factory's stages and the agent worker for each. Its transitions carry conditions written as plain sentences (*"when: The goal is a change, and no spec is needed"*). The agent chooses the path, and it can skip stages on human instruction. The file is version-controlled and *"accessible to both developers and agents,"* so either can change how the factory works. Warp's advice moves from loose to fixed: *"start from a factory with zero stages, and let the agent decide how it orchestrates everything."* Then encode stages *"as you find the patterns you like … to get more predictability in your system to measure and improve it."* [[2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows|De Halleux]] describes the same process-engineering role in another format, markdown compiled to GitHub Actions. Warp adds structure for predictability and measurement, not for capability. That is how it sits beside the subtraction principle on [[agent-harness]], which removes scaffolding the model no longer needs. The video is a vendor's product demo and gives no figures.

## Goals overnight, and questions that do not block (added 2026-12-12)

[[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|Steinberger at AI@GSB (Nov 2026)]] describes how he works now. Since January the field has *"moved one way up, like the third generation of how you use agents. Now you give agents high-level goals and let them orchestrate."* His routine for a backlog of ideas: talk them through with an agent, let it ask everything it needs, then *"I'm going to bed now. You work until the morning."* A question tool that *"blocks everything"* stops that, so OpenAI built *"an async question tool so it can keep working instead of just stopping the world."* At OpenAI, he says, *"coding is more or less done"*, while deciding what to build still takes people who care. Much of the remaining craft is pushing models past their defaults: they *"assume that you wrote the other stuff"* and fit new code around it, so he tells them *"This is all slop. This is all yours. Clean this up."* [[2026-09-02-github-podcast-demystifying-ai-terms-loop-engineering-squads-harness|The GitHub Podcast]] credits him with *"stop prompting your agents, design loops"*; he does not use that phrase in this talk.

## Judgment as the job, tasks handed off, and trying instead of deliberating (added 2026-12-22)

- **Judgment becomes the main job.** [[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show (Dec 2026)]] makes it a prediction for 2027: *"As agents write more of the code, our value shifts to deciding what's worth building, what good looks like, and what's ready to merge. So that means the code gets cheaper to write, but knowing what to build doesn't."* It comes from the No AI Slop Manifesto's line *"there will always be alpha in reviewing something."* [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Anthropic's hiring data]] shows the same shift already happening in one firm: interviewers comment more on autonomy and judgment, less on domain expertise.
- **From chatting to handing off.** The same show: *"In 2027, we will stop chatting with agents step by step and start handing off entire tasks,"* run overnight or in the cloud. [[Antigravity]] already offers five ways to run several agents (subagents, Boost, dynamic workflows, Swarm, Teamwork). A vendor's forecast about its own product.
- **Try it rather than decide in your head.** [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|Ubl (Vercel, on AI Native Dev, Dec 2026)]]: people should *"stop relying on their head too much and always come to decisions with having tried it,"* because the hesitation *"comes from a world of pre-abundance in what you can try."* And to managers who drifted from code: they *"probably kept exactly the right skills that are now the most important ones"* for directing agents, the [[agent-fleet-management]] claim from a platform CTO.
