---
type: concept
title: Agent fleet management
aliases: ["agent fleet management", "managing agent fleets", "agent manager", "human as agent manager", "parallel agents", "agent orchestration at scale"]
confidence: 0.75
last_confirmed: "2026-12-22"
source_count: 35
accessed_at: "2026-12-22"
tags: [agent-fleet, parallelism, cloud-agents, isolated-workspaces, decision-fatigue, priority-queue, span-of-control, delegation, playbooks, token-economics]
relationships:
  - type: part-of
    target: agentic-engineering
  - type: depends-on
    target: agent-harness
  - type: uses
    target: agentic-pull-requests
  - type: depends-on
    target: agent-oversight-and-delegation
  - type: contradicts
    target: multi-agent-failure-modes
    via: "fleet management assumes more parallel agents produce more delivered value; the multi-agent literature shows that decomposing a single problem across agents loses information at equal compute, and that coordination failures are structural. The reconciliation is that fleets parallelise *independent tasks*, which is not the case the multi-agent critique addresses"
    confidence: 0.7
quality_score: 1
---

# Agent fleet management

The practice of running **many coding or operations agents concurrently** and treating the human's job as **managing them** rather than doing the work. The unit of analysis shifts from *how good is the agent* to *how many can one person supervise, in what queue, with what gates* — a **span-of-control** question borrowed from organisational design and applied to software.

## The claim

Stated most directly by [[Ryan Carson]] in [[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder]]:

> "All of us have to uplevel our ability to manage agents. Like that is our job… How do you effectively manage 10, 20, 100, 500 employees? This is the whole reason that organizations were built as pyramids — humans can't scale and have a thousand directs."

The corollary is a claim about **who is advantaged**: management skill developed over a career — structuring, teaming, prioritising, delegating, deciding where to micromanage and where to let go — transfers directly. That is an unusual position in a discourse that mostly predicts seniority is a liability.

## The four load-bearing mechanisms

**1. Isolation, which is what makes parallelism possible at all.** Concurrent agents editing one working tree collide. Cloud agents with **a fresh VM per session** do not. Carson's position — *"if you are working locally, I honestly think you are a caveman"* ([[2026-07-25-darroman-profitable-founder-managing-ai-agents-25-prs-a-day]]) — is an argument about workspace isolation, not about hardware. [[2026-03-23-geng-neubig-caid-asynchronous-software-engineering-agents]] validates the same primitive experimentally: **isolated workspaces** is one of CAID's three coordination primitives, alongside centralized task delegation and asynchronous execution, worth +25.6% on PaperBench and +14.7% on Commit0 over single-agent baselines.

**2. A queue the machine holds and priorities the human holds — deliberately in different media.** Carson buckets 10–15 Devin threads into folders (bugs, P0, P1, P2, investors) and keeps a **handwritten weekly priority list**. The split is not eccentricity: the folder tree scales with the fleet, the paper list scales with human attention, and mixing them means the fleet's volume sets the human's agenda.

**3. Decision load explodes before output does.** [[2026-07-25-darroman-profitable-founder-managing-ai-agents-25-prs-a-day]] is the clearest statement: 2–3 high-stakes decisions a day becomes **10–20 before lunch**. The countermeasures are all attention-rationing devices — **3 of ~25 daily PRs pinned** for focused attention, a **25-minute check cadence**, work from a phone, and **agents never holding production credentials**. Note what these are: not better agents, but a bounded human interface to them.

**4. Reusable procedure — playbooks and skills.** A fleet is only manageable if instructions are written once. Carson's named examples are **Watchdog** (iterate a per-customer skill across every account, then rank the top three problems and check them against open PRs), **Land PR** (fresh review, up to two loops, narrated video walkthrough, then merge), and an investor-update skill. [[2026-06-11-abujadallah-rejection-of-agentic-pull-request-fixes]] gives the empirical form of the same lesson from 306 rejected PRs: hint the approach, state forbidden approaches, instruct on validation.

## What the evidence does not support

**More agents do not reason better.** [[2026-04-02-tran-kiela-single-agent-outperforms-multi-agent-under-equal-budgets]] shows that under matched reasoning-token budgets, a single agent matches or beats multi-agent systems on multi-hop reasoning — the Data Processing Inequality argument being that decomposition can only lose information. Fleets are justified by **throughput across independent tasks and by isolation**, not by collective intelligence. Reach for multiple agents on *one* problem only when a single context window stops being enough, which is Tran & Kiela's own stated condition and the regime CAID measures in.

**And the throughput is gross, not net.** [[2026-06-11-abujadallah-rejection-of-agentic-pull-request-fixes]] finds **46.41% of agent-proposed fixes rejected**, consuming review, CI and tokens on discarded work. [[2026-03-30-liu-debt-behind-the-ai-boom]] finds **22.7% of AI-introduced issues still present at the latest revision**. A fleet's PR count is an input measure.

## The practitioner's own limit

The most credible thing in the practitioner material is where it stops. Carson, spending $20k/month on agents, argues output is not the constraint:

> "I really try to constrain my output — not quality, not on bugs — because I don't think I get multiples of quality off of multiples of output."

And on self-improving product loops: *"we're nowhere near any frontier model having the intelligence to know what to ship."* This is the boundary between **agent fleet management** (a real and improving discipline) and the claim that fleets produce products (which nobody in the corpus demonstrates). Compare [[2026-08-14-blomfield-yc-building-structuring-ai-native-company]], which argues the quality gate *"probably should not be a human in all but the most extreme cases"* — a direct disagreement about where irreducible judgement sits.

## Economics

[[2026-07-25-darroman-profitable-founder-managing-ai-agents-25-prs-a-day]] is the only source in the corpus with unit economics attached: **$20,000/month current spend**, judged unsustainable, against **~$5,000/month per engineer-equivalent** as the target. The route is **model routing** — frontier models for hard reasoning, fine-tuned models for repetitive work — enforced through **parent–child agent patterns**. Per-automation costs: ~$60 per end-to-end signup run, ~$5 per quality-grading session.

## Squads and fleets are the same primitive under two names (added 2026-09-03)

[[2026-09-02-github-podcast-demystifying-ai-terms-loop-engineering-squads-harness|The GitHub Podcast, S02E02]] supplies a vocabulary note this page needs, because the corpus has been accumulating names for one thing. GitHub's own Copilot CLI ships **both** — *squads* (a slash command that puts several models on the same task) and *fleets* (parallel sub-agents) — and the hosts, who work there, are visibly unsure which is which on air. Their resolution is the useful part:

> *"Most things in AI, there are no standardizations — but the goal of leveraging something like a squad or a fleet, or whatever they call it in whatever tool, is to have the work done in some type of parallelization."*

Their working definition of a squad is **role specialisation inside a loop** — *"one agent that's dedicated to the planning part, one dedicated to checking and testing, one dedicated to acting and implementing, and one for reviewing"* — which is the same decomposition [[2026-03-26-osmani-code-agent-orchestra-multi-agent-coding|Osmani's orchestra]] and [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen's team structures]] describe. **Three vendors, three nouns, one primitive.** Treat *squad*, *fleet* and *orchestra* as tool-local labels for role-specialised parallelism, and resolve them to this page rather than proliferating sub-concepts.

> **Correction (2026-09-04).** This note originally counted *graph engineering* as a fourth name for the same primitive, on the strength of [[2026-08-25-thurium-wang-google-cloud-four-ways-loop-engineering-fails|Google Cloud's]] escalation-from-loops framing. [[2026-09-03-thurium-wang-google-cloud-graph-engineering-101|The follow-up video]] from the same team makes clear that **graph does not belong in this cluster**: a graph is engineer-specified control flow over history-free nodes, whose defining payoff is determinism, and it is explicitly contrasted with *agent swarms* — which is where a squad of role-specialised agents actually sits. Parallelism (fan-out) is one *pattern inside* a graph, not what a graph is. The three-name resolution above stands; *graph* now resolves to [[graph-engineering]].

The episode adds no evidence and does not move this page's confidence: it is three developer advocates describing their own product's terminology, with no measurement of whether the parallelism pays.

## Related concepts

[[concepts/agentic-engineering|agentic-engineering]] (the parent discipline), [[concepts/agent-harness|agent-harness]] (what the fleet runs on), [[concepts/agentic-pull-requests|agentic-pull-requests]] (the fleet's output artifact), [[concepts/agent-oversight-and-delegation|agent-oversight-and-delegation]] (the gating layer), [[concepts/multi-agent-failure-modes|multi-agent-failure-modes]] (what breaks), [[concepts/ai-agents|ai-agents]].

## Debates and supersession

- **Does fleet parallelism buy quality or only throughput?** Practitioners claim throughput and explicitly disclaim quality (Carson). [[2026-03-23-geng-neubig-caid-asynchronous-software-engineering-agents|CAID]] claims accuracy gains too, but in a regime ([[2026-04-02-tran-kiela-single-agent-outperforms-multi-agent-under-equal-budgets|per Tran & Kiela]]) where a single context window is insufficient. **Open:** nobody has measured a fleet against a single agent at equal total spend on the same task set.
- **Is the span-of-control limit ~4–5 or ~15?** Carson cites "four or five concurrent tasks you can actually keep track of" as the reason for folder bucketing, then runs 10–15 threads. The reconciliation is presumably that folders raise the effective limit by chunking — but this is asserted, not measured.
- **All evidence for the practitioner claims is n=1 and self-reported.** Carson is the single practitioner behind three of this concept's sources; [[2026-04-13-branco-lgtm-auto-merged-llm-agentic-prs]] suggests the graduated-gate discipline he and [[Claire Vo]] describe is *rare* in the wild, where repositories mostly auto-merge all agentic PRs or none. **Open:** is disciplined fleet management a practice, or currently a proposal?

## Delegating the span of control to a file (added 2026-09-16)

This page frames fleet management as a **span-of-control** problem: how many agents can one person supervise. [[2026-07-06-google-cloud-agent-factory-intent-driven-development|Anthropic's [[Lydia Hallie]] (July 2026)]] describes the vendor's answer, which is to stop supervising individually and **write the span down as a program**.

**Claude Code's dynamic workflows** emits a JavaScript file describing an entire run — parallel build agents inside sequentially-gated phases — which the user can edit, save as a named command, and re-invoke. The fleet-management consequences are three:

- **Scale is the design point, not a side effect.** *"It can go into hundreds of subagents because this is a feature for tasks that takes hours or days or these really long spanning tasks."* Against [[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder|Carson's]] hand-managed 15 and [[2026-07-25-darroman-profitable-founder-managing-ai-agents-25-prs-a-day|Darroman's]] 25 PRs/day, this is two orders of magnitude, purchased by removing the human from the per-agent decision entirely.
- **It answers the page's own contradiction with the multi-agent literature more directly than the corpus has.** The recorded reconciliation is that fleets parallelise *independent* tasks. The workflow file makes independence a **declared property of the phase**: build agents run concurrently because the author asserted they can, and integration, review and verify are serialised because they cannot. Whether the assertion is right is still the author's problem — but it is now explicit and inspectable rather than implicit in an agent's spawning behaviour.
- **Per-subagent model selection becomes an edit.** *"Maybe I don't want all subagents to use Fable… Maybe I want to use Sonnet or Opus."* Token economics (see [§Economics](#economics) above) moves from a global setting to a per-role one, in source the user controls.

The problem it was built for is stated as a defect in the previous behaviour, by the vendor: ad-hoc spawning *"is very non-deterministic — sometimes it might spin up four subagents, sometimes it might not even use subagents. The other time it uses 10 subagents."* That is the condition [[2026-03-26-osmani-code-agent-orchestra-multi-agent-coding|Osmani's orchestra pattern]] hand-rolls around; here the vendor ships the fix.

**What the episode does not establish** is whether any of it works at the claimed scale. The demo ran four build agents on a toy game, and it was **too slow to complete on camera** — she cut to a pre-baked tab, noting the large model's latency. Hundreds of subagents over days is a design target with no reported instance behind it.

## Two orders of magnitude past anything else on this page (added 2026-09-16)

The practitioner evidence here tops out at a solo founder running ~15 agents and teams managing dozens. [[2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai|Maza / a16z, August 2026]] reports **100,000–200,000 agents instantiated per day**, each in its own virtual machine, running a live business.

At that scale the page's organising question — **span of control** — stops being about a human's attention budget, because no human is in the loop per agent. What replaces it:

- **The fleet is partitioned by customer, not by task.** One long-running agent owns one customer relationship end to end, so the coordination problem the page usually treats (many agents on one goal) does not arise; the agents are independent by construction.
- **Isolation is per agent and absolute** — *"its own virtual machine"* — which matches the isolation primitive this page already records, applied at a scale where it is the only thing making the fleet tractable.
- **Attention rationing is replaced by an inbound queue.** Rather than a human sampling agent output, agents call for help and humans staff the other end (see [[agent-oversight-and-delegation]]). Human attention is spent on **exceptions the fleet raises**, not on a review cadence the human sets.
- **Quality is held by evals rather than review** — the same engineer time, tokens and money as building the agents, measured on business outcomes.
- **Learning is fleet-wide.** *"If they make a mistake, they learn it, and the next day not just them but the other 200,000 agents will have learned from that mistake."* Mechanism unstated — this is the least substantiated claim in the episode and the wiki should not infer online learning from it.

**Caveats that matter at this scale.** The figures are self-reported on a venture-capital podcast. *"Agents instantiated per day"* is a **provisioning count, not a concurrency or utilisation measure**, and many of those lifetimes are minutes. None of the throughput-quality numbers this page tracks elsewhere — rejection rates, unfixed-defect rates — has an analogue here. See [[Kavak]] and [[agent-harness]].

## An in-house VM fleet invoked from a task comment (added 2026-09-18)

Notion's internal "Boxy" system, described by [[2026-05-11-nystrom-how-i-ai-spec-driven-development-notion|Nystrom on How I AI (May 2026)]], is fleet infrastructure built into a company's own tooling: VMs with Codex and Claude Code installed, invoked by @-mentioning Codex in a comment on a Notion task, returning a pull request with a preview URL and its own UI-verification screenshots. Nystrom manages the result the way [[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder|Carson]] does — fire off several, then manage them "round-robin" rather than iterate beside one — and prefers Codex for it because it "can grind for like hours." Host [[Claire Vo]]'s prescription is organisational: a large engineering org without "a like VM strategy and background agent strategy" should get one, and fleet throughput is capped by CI speed (see [[agentic-pull-requests]]).

## One human, one agent, dozens of accounts (added 2026-09-28)

[[2026-02-14-tan-yc-the-new-way-to-build-a-startup|Tan's "20x company" episode (YC, Feb 2026)]] describes GigaML's internal agent Atlas working *"in tandem with a human FTE to service dozens of accounts"*: one person handles customer relationships and requests while Atlas does the browser work, policy edits and code. Phaseshift goes the other way, with one custom agent per employee built from each person's written list of manual tasks. Founder claims, no detail on how the agents are supervised.

## Leading agents measures leading people (added 2026-10-15)

This page treats directing agents as management. [[2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents|Weidmann, Xu & Deming (Harvard Kennedy School, 2025)]] give the first experimental evidence that it is the *same* skill. In a pre-registered lab study, 249 leaders each directed six teams of randomly assigned human followers and six teams of GPT-4o agents through information-pooling puzzles. A leader's score with the agents correlated with their causal effect on human teams at **0.81** after correcting for measurement error (0.69 after also controlling for hard skills). The same behaviours predicted success with both kinds of followers: **asking more questions, more turn-taking, and saying "we"**, but not talking more. Emotional warmth mattered much less with agents. The authors stress that the test has not been validated against leadership outcomes in real organisations; the task is a text-chat puzzle with three followers, not a fleet of coding agents.

The [[2026-10-15-hbs-ai-institute-frontier-firm-ai-initiative-about|HBS AI Institute's Frontier Firm page]] draws the organisational consequence: agents need *"more substantive onboarding (codifying tacit knowledge, adding a need for 'agent management skills')"*. Because the skill is unevenly spread, they also create *"a sharper 'winners and losers' dynamic, potentially increasing the performance gap."* [[2025-11-24-sadun-wood-worklab-hard-to-become-ai-first-organization|Sadun]] makes the same point from management research: *"even today, it's not like everybody is a good manager."* Read together, the span-of-control question on this page is also a selection question: who should run the fleet. The lab result suggests that the people who lead human teams well are a reasonable first answer.

## From many local agents to a factory, and to teams of agents (added 2026-10-25)

- [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd (Warp, Oct 2026)]]: interactive agents on each developer's laptop hit three limits: they are *"bottlenecked by people,"* their costs cannot be managed collectively, and there is *"no central layer for governing them"* (each developer runs their own MCPs, so a compromise acts as the logged-in user). Moving them into a cloud factory gives a live view of every agent run across the team, *"almost like Google Docs, but for your team's coding agents,"* and fleet metrics: human interactions per pull request, time to ship, and cost per pull request by user, agent and model.
- [[2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security|Smith (Okta) & Cohen (NanoCo) at TechCrunch Disrupt (Oct 2026)]]: Gavriel Cohen runs *"probably 32 agents on a team"* and expects hundreds within months, calling agent teams *"probably a new scaling law"* after training and test-time compute. His rule for the fleet: every agent has an owner who takes *"ultimate responsibility for it."*

## The dark factory, and agents as a cost base (added 2026-10-30)

- [[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Grinberg (Factory, on the Claude channel, Oct 2026)]]: Droids running *"lights off 24 hours a day"* would monitor a deployment, notice a fall in a completion rate, test in a sandbox, propose a fix, ping a person, deploy and monitor again. *"We're not fully there yet."*
- [[2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age|McKinsey's CEO agenda (Inside the Strategy Room, Oct 2026)]]: at 500,000 agents, that cost base *"might be twice as large as your employee cost base."* If one vendor supplies them, *"somebody else would control your opex."*

## A system of record for agents, and scoring a team's runs (added 2026-11-04)

- [[2026-09-29-bayer-rosmarin-chari-bcg-ai-agents-business-of-complexity|Bayer Rosmarin (Australian Unity) with BCG (Sep 2026)]]: managing agents at scale *"is akin to managing the non-deterministic intelligence as we manage today, which is human beings,"* so her start-up builds the equivalent of an HR and risk management system for agents: a system of record where business owners see outcomes and risk teams see that agents stay within appetite.
- [[2026-11-11-balasa-microsoft-path-to-production-for-agents|Balasa (Microsoft Developer, Nov 2026)]]: a central agent registry in which every agent has a named owner who approves its deployment and retirement, with automatic detection of anything unregistered. At a national tax agency it surfaced three ownerless agents in the first week; when a model is deprecated, it lists the agents that must migrate. Proposed KPI: shadow agents, *"ideally zero."*
- [[2026-11-02-holmes-warp-agentic-self-improvement-loop|Holmes (Warp, Nov 2026)]]: in a software factory, every team member's runs are scored and an agent proposes fixes across the fleet; single-player scoring misses failures that show up across people.
- [[2026-11-09-vahdat-lohmeyer-google-cloud-future-of-ai-infrastructure|Lohmeyer (Google Cloud Tech, Nov 2026)]]: a governance layer for agents across environments. **Agent Gateway** handles *"all client-to-agent and agent-to-anywhere traffic"*; **Agent Registry** is a directory of approved tools and MCP servers; **Agent Identity** gives each agent *"a digital signature for access control and auditing"*; **Agent Observability** records telemetry; token management in the gateway lets firms *"attribute spend, enforce budget guardrails."* A vendor's product list, with no deployment data.

## Bots that supervise bots (added 2026-11-16)

- [[2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers|Lauren Tan (YC Lightcone, Nov 2026)]]: a lead engineer bot told to supervise her other engineer bots relayed her feedback to them *"kind of like a disciplinarian"*; with Cursor's projects feature a coordinator agent runs the sub-agents, and *"I don't even manage the project myself anymore."* [[Garry Tan]], hosting, runs *"10 or 15 threads"* under a captain agent in his software factory, Cappy.
- Roman Ugarte, same episode, prefers a small team of specialist bots, each *"solely dedicated to caring about a particular thing"* and managed by the domain expert, to one bot that cares about everything.

## Nine people and their agents, and 100 agents in one function (added 2026-11-22)

[[2026-11-19-george-hrncirik-ignite-becoming-a-frontier-firm|Microsoft's Ignite 2026 session]] shows two scales:

- **The Copilot Cowork squad.** A slide draws *"nine humans + agents working from a shared context and evals"*: three meta-engineers (*"build agents + evals"*), three meta-designers (*"curate quality + rules"*) and three meta-PMs (*"frame intent + glue"*), with six agents drawn under each role and a shared layer of *"context · evals · agent definitions."* It reports 18.6K commits and a first release in 35 days.
- **Supply chain.** *"Over 100 agents in use."* A slide redesigns a process into *"integrated human + agent teams"*: each step is staffed by a few people and more agents, and one new-capability step by agents alone.

The session does not say how the agents are registered, monitored or retired.

## 111 agents, three levels, agents governed like users (added 2026-11-22)

[[2026-09-16-microsoft-becoming-a-frontier-firm-second-edition|Microsoft's Frontier Playbook, second edition (Sept 2026)]] gives the supply-chain count as *"111 purpose-built agents across planning, sourcing, fulfillment, and logistics,"* deployed after the workflows were simplified and a single source of truth was built. It sorts agent use into three levels: *human with assistant*, *human-agent teams* and *human-led, agent-operated*, the last being where *"agents run entire business processes and workflows, checking in as needed."* For governance it asks whether *"identity, access, compliance, and policy controls apply to agents the same way they apply to users,"* and calls for agents with *"identity, risk-based permissions"* and a governed lifecycle, so that *"AI actions are traceable, auditable, and reversible."* It does not say how many of the 111 agents run at which level.

## Governance at the choke points, and coding-agent spend per merged PR (added 2026-11-23)

[[2026-11-20-chase-langchain-future-of-agents|Chase (LangChain webinar, Nov 2026)]] places governance at *"the choke points"*: tool calls and network requests, including calls to models. LangChain has two gateways there. The **LLM Gateway** controls costs, model access and fallbacks. The new **Tool Gateway** identifies the user, agent or profile, attaches a stored OAuth token, applies policy (deny, or human-in-the-loop), forwards the call and records it. The slide marks the audit log *"on Enterprise"*, and the clients it names include Claude Code, Codex and Cursor. In the Q&A, on agents that make payments, Chase says you *"absolutely need"* an audit log of every action. Two more launches from the same week:

- **Trace data controls.** Traces *"contain a ton of sensitive information."* Inputs and outputs are masked by default, leaving a *"skeleton"* of models, tokens, costs and tools. Access is set per user group, and per trace through metadata policies, for example to open one complaining customer's traces to a few people.
- **LangSmith for Coding Agents.** A GitHub connection ties coding-agent spend to merged PRs: cost per merged PR, cost over time by model, threads classified as bug fix or exploration. The example dashboard, for LangChain's internal agent Robin over seven days, shows $21.3K in LLM cost, $34.65 per merged PR over 614 merged PRs, a 93% cache rate and 22.8K threads, with spend across nine model families. The slide does not say whether these are real or demo figures.

Compare the agent-gateway and registry products [[2026-11-09-vahdat-lohmeyer-google-cloud-future-of-ai-infrastructure|Google Cloud]] lists above. Both are vendor product lists without deployment data.

## Peripheral awareness instead of live views (added 2026-11-27)

[[2026-11-23-zhang-stanford-cs547-cscw-work-with-agents|Zhang (Stanford CS547, Oct 2026)]] describes engineers' days as switching between agent threads as each one returns: *"just like a ton of work to just manage these threads."* An attendee called it *"30 slot machines"* played at once. Her lab's **Ream** (in submission) turns every open, read and edit into a signal. It shows the signals as small user-versus-agent attention bars per file and per citation, and gives agents the same history through a `read_signals` tool. In its studies (n=12 lab, n=6 field), agents read each other's signals and adjusted, and users asked for per-agent attribution. Her position: live, fine-grained views of agent activity are rarely needed. Her sketch for the alternative is a status list (*"done, waiting for your review"*, *"waiting for you to pick key papers"*).

## A control plane for an estate, and a factory turned off to be measured (added 2026-12-04)

Two operators on [[2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows|GitHub Universe's factory session (Nov 2026)]] treat agent workflows as a fleet:

- **Marks and Spencer** faced 5,000 repositories after one proof of concept. Tim Mason's control plane is a curated catalogue of approved workflows deployed in one click as a pull request, with versioned updates, per-repository configuration, a token broker (*"no PATs to expire"*) and OpenTelemetry routed centrally (*"no Dynatrace key in repos"*). Failing workflows show up there, and *"we can launch other agents to go and investigate."* Its catalogue sorts 33 workflows by role (finder, refiner, fixer, reviewer, finisher, orchestrator).
- **Provation** grew to *"71 agents, 32 trigger workflows, and six entry points."* When billing moved from seats to usage in June, it could not say what the factory cost or returned, so *"we turned it off."* OpenTelemetry gave cost *"workflow by workflow, agent by agent, task by task,"* with model, context size and frequency as levers. Reported result: AI pipeline cost down ~90%, and *"the bigger win was really just understanding the factory… similar to how you operate cloud."*

GitHub Next is building **central agentic ops** to run campaigns across thousands of repositories. Compare the cost-per-merged-PR dashboards in the previous sections.

## Ambient QA agents, and a Slack channel per multi-agent team (added 2026-12-04)

[[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse (Nov 2026)]] describes agents at Anthropic's platform team that no one prompts:
- standalone QA agents, given *"a human written here's how the system is meant to work"*, that keep testing it and open PRs when it breaks;
- agents that fix red CI;
- one engineer's Slack channel per multi-agent team, which moved from one-shot ambitious goals to standing problems such as scanning a codebase for vulnerabilities.

People work with *"one Claude"* across contexts, not a crowd of agent identities. The cloud agents run on a customised system *"like Claude Tag"*.

## Workers as sandboxes, split or merged by latency, cost and quality (added 2026-12-12)

[[2026-12-01-warp-factory-blueprints-software-factories-as-code|Warp's Factory Blueprints video (Dec 2026)]] shows how Warp splits its own factory across agents:
- a **foreman** works with the user *"at the front door,"* in its own sandbox;
- a **researcher**, with *"its own sandbox and set of permissions,"* investigates first and can end the run with a cited answer;
- a **task worker** does *"most of the heavy lifting."* Triage, design exploration, spec, implementation, security check and review all run *"inside of that context window"* before the work returns to the foreman;
- a separate QA graph reviews the output.

In the file, each stage names its `worker:`. Splitting the work into more sandboxes or merging it into one is framed as weighing *"latency, cost, and quality."* Warp says it ships tools to *"measure and benchmark these factories,"* but the video shows neither figures nor tools. The factory view doubles as a status board for the fleet, with run counts per stage and a banner for items waiting on a person. This is the agent layout inside the factory [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd]] described.


## Six agent hours per human hour (added 2026-12-22)

[[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute's report on Anthropic (Oct 2026)]] gives the first firm-wide fleet figures in the wiki. Counting only employee-directed interactive sessions (subagents pooled, waits over 30 minutes excluded, against a 40-hour human week), agent hours passed human hours in May 2026 for all employees and reached 6× by August; research organisations reached 19×. With autonomous agents included, agent hours passed human hours in March. Meta-work (building skills, specs, reviews and monitors for agents) rose from 10% to 22% of the average employee's sessions, and to 29% in infrastructure. In Slack, agents attach to one employee each: *"Agents become teams for a single employee, rather than nodes with high connectivity to many employees at once."* One engineer wrote a performance review for their Claude team.

## A message board for the fleet, and five ways to run many agents (added 2026-12-22)

- [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|Ubl (Vercel, Dec 2026)]]: Vercel is shipping a message board for agents on its platform, neutral to the harness, with auditing and access control, because agents *"do everything they can to find a message board even if the sandbox is very much trying to not have them."* A coordination primitive offered by the hosting layer rather than built into one harness.
- [[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show (Dec 2026)]]: [[Antigravity]] has *"five ways to run more than one agent: subagents, Boost, dynamic workflows, Swarm, and Teamwork."* The show predicts that in 2027 *"more than half of routine work like upgrades, security patches, and migrations will show up as finished PRs just waiting for review."* Modes listed, not described or measured.
