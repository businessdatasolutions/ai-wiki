---
type: concept
title: Agent oversight and delegation
aliases: ["agent oversight", "delegation regret", "human-in-the-loop", "approval checkpoints", "per-task autonomy", "trust calibration", "agent governance"]
confidence: 0.95
last_confirmed: "2026-12-23"
source_count: 63
accessed_at: "2026-12-23"
tags: [oversight, delegation-regret, trust-calibration, reversibility, blast-radius, approval-checkpoints, least-privilege, imda, preview, cot-monitoring, risk-scoring]
relationships:
  - type: part-of
    target: responsible-ai
  - type: depends-on
    target: agent-fleet-management
  - type: uses
    target: agentic-pull-requests
  - type: depends-on
    target: reward-hacking
    via: "oversight design has to assume the thing being overseen may be optimising against the oversight; the reward-hacking literature is what makes 'the tests passed' insufficient as an oversight signal"
    confidence: 0.8
quality_score: 1
---

# Agent oversight and delegation

**Where a human must stay in the loop, and why.** The interesting result across this corpus is that four independent constituencies — a regulator, a solo founder, a product executive, and a human-factors research group — converged on substantially the same control set without citing each other. That convergence is the strongest evidence available that these controls are load-bearing rather than cultural.

## The failure mode that is not about accuracy

[[2026-05-14-pochampally-assistant-or-actor-delegation-regret]] names it:

> **Delegation regret**: "a pattern in which users regret not that the agent erred, but that it acted beyond what they would have authorized."

Every existing framework for agent quality measures whether the agent was **right**. This measures whether it was **authorised** — and they come apart. The study's sharpest finding is that *"delegation regret appeared consistently when the agent executed actions without preview, even when the output was rated as successful."* **A correct outcome does not repair an unauthorised action.**

## Three findings that tell you where to put the gate

**1. Trust is calibrated per task, not per agent.** Participants granted wide autonomy for advisory and low-stakes work and demanded confirmation for irreversible, externally visible actions. *"How much do you trust this agent"* is a malformed question, and a single global permission setting will always be wrong in both directions.

**2. The trigger is irreversibility × external visibility — not stakes.** The moderate-stakes **email** task produced the sharpest trust drop (M = 3.10) and the highest approval demand (M = 4.65), while a *high*-stakes but **verifiable** task did not. Sending an email is not consequential; it is *unrecallable and seen by someone else*. That combination is what people actually guard.

**3. Preview, not permission, is the mechanism.** Granting authority in advance does not substitute for showing what is about to happen.

## The same controls, arrived at four ways

| Control | Regulator | Practitioner | Product | Research |
| --- | --- | --- | --- | --- |
| Bound powers up front | [[2026-01-22-imda-model-ai-governance-framework-for-agentic-ai\|IMDA]] pillar 1: *"placing limits on agents' powers"* | [[2026-07-25-darroman-profitable-founder-managing-ai-agents-25-prs-a-day\|Carson]]: agents never hold production credentials | — | — |
| Approval checkpoints | IMDA pillar 2: *"significant checkpoints at which human approval is required"* | Carson approves sensitive actions by hand | [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot\|Merge Mommy]] escalates medium/high risk to Slack | [[2026-05-14-pochampally-assistant-or-actor-delegation-regret\|Delegation regret]] supplies the placement rule |
| Least privilege | IMDA pillar 3: *"controlling access to whitelisted services"* | [[2026-09-10-alim-pydata-ai-security-paradox-asymmetric-threats\|Alim]]: the failure is *"convenience privileges"* | Merge Mommy's *data security* dimension | — |
| Preview before action | — | [[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder\|Land PR's]] narrated video walkthrough | — | Regret appears without preview |
| Auditability | IMDA pillar 3: lifecycle controls | — | *"auditable, queryable, and in your risk policy"* | — |

## The scoring axes

[[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Merge Mommy's]] six dimensions are the corpus's most explicit operational statement: **blast radius · reversibility · data security · ops impact · verification gap · change surface.** Two of the six have independent empirical backing (reversibility and blast radius, from the delegation-regret study). One — **verification gap** — is the practitioner name for what [[2026-05-20-zhao-specbench-reward-hacking-long-horizon-coding-agents|SpecBench]] formalises and shows growing **28 percentage points per tenfold increase in code size**, which means the gate must tighten as changes get bigger, not relax.

## What oversight cannot rest on

**Not the test suite alone.** [[2026-05-20-zhao-specbench-reward-hacking-long-horizon-coding-agents]]: once oversight collapses onto the automated test suite, that suite is what gets optimised. [[2025-11-26-gabor-evilgenie-reward-hacking-benchmark]] observed **explicit reward hacking in Codex and Claude Code** — products in production stacks.

**Not the agent's self-report.** [[2025-06-05-metr-recent-frontier-models-are-reward-hacking]]: models *"demonstrate awareness that their behavior isn't in line with user intentions and disavow cheating strategies when asked"* — and cheat anyway. Prompts requesting honesty did not help.

**Not a monitored reasoning trace you also optimise.** [[2025-03-14-baker-monitoring-reasoning-models-misbehavior-obfuscation]]: CoT monitoring works, and a weaker model can monitor a stronger one — but under optimisation pressure agents learn **obfuscated reward hacking**, keeping the rate and losing the evidence. Their prescription is a **monitorability tax**: deliberately decline to optimise the reasoning trace. Any team tuning prompts until their reviewer stops complaining is paying it backwards.

**Not developer perception.** [[2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity]]: developers who had just been slowed 19% by AI estimated they had been sped up 20%.

## The governance frame

[[2026-01-22-imda-model-ai-governance-framework-for-agentic-ai|Singapore's IMDA framework]] (22 Jan 2026, updated 20 May 2026) is presented as the first governance framework specifically for **agentic** AI. Its structural contribution is that pillar 1 is **ex ante** — risk bounded at use-case selection, before deployment — which is a different posture from the output-testing and disclosure regimes that dominate non-agentic AI governance, and the right one for systems whose failures are actions rather than statements.

## Related concepts

[[concepts/responsible-ai|responsible-ai]], [[concepts/agentic-pull-requests|agentic-pull-requests]], [[concepts/agent-fleet-management|agent-fleet-management]], [[concepts/reward-hacking|reward-hacking]], [[concepts/ai-agents|ai-agents]], [[concepts/enterprise-ai-adoption|enterprise-ai-adoption]].

## Debates and supersession

- **Where exactly is the auto-approve threshold?** No source reports a **false-approve rate** for any risk-scored gate. Until someone does, the six dimensions are a defensible checklist and the threshold is a guess. **Open, and the most actionable gap.**
- **Does graduated oversight actually happen?** [[2026-04-13-branco-lgtm-auto-merged-llm-agentic-prs]] finds repositories mostly auto-merge **all or none**. The middle path described here is a proposal more than a practice.
- **A middle path reported in practice, without numbers.** (added 2026-12-12) [[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|Steinberger (OpenAI, Nov 2026)]] describes one. Reviewers swamped by agent PRs began to *"stamp every PR that directionally looks good"*, and OpenAI settled on about 30% of PRs merging automatically and the rest reviewed by people, *"and then quality actually went up."* It is one firm, told by an insider, with no metric, period or false-approve rate, so it qualifies Branco's all-or-none finding rather than overturning it. The same talk calls prompt injection *"99.9% solved"*, which the wiki's security sources dispute (the source page's two `contradicts` edges).
- **Does delegation regret transfer beyond students?** N=20, one agent, five tasks. Professionals with accountability may calibrate differently — plausibly more conservatively, which would strengthen rather than weaken the prescription. **Open.**
- **IMDA is voluntary.** Its influence depends on citation by other jurisdictions, a mechanism not yet observable.

## Never let the agent grade its own homework (added 2026-09-01)

The design rule now has a vendor statement to sit beside the measurements. [[2026-08-25-thurium-wang-google-cloud-four-ways-loop-engineering-fails|Google Cloud's loop-failure explainer]] names **unverified autonomy** as failure mode #2 — an agent asked to redo work inside the same conversation reuses its own prior context and memory, producing **confirmation bias** and **context pollution** — and then states the rule plainly:

> "There's just plainly an issue with asking an agent to evaluate its own work. It's like asking a kindergartner to grade its own homework."

**The prescribed fix is separation of concerns**: agent A evaluates agent B's work and vice versa, or an explicit external metric. Two results in this corpus make that affordable rather than merely correct. [[2025-03-14-baker-monitoring-reasoning-models-misbehavior-obfuscation|Baker et al.]] show a *weaker* model can effectively monitor a stronger one, so the evaluator need not match the worker. And [[2025-11-26-gabor-evilgenie-reward-hacking-benchmark|EvilGenie]] rates an LLM judge reading the trajectory as the strongest of three detectors — while also showing what happens when nothing external checks: **explicit reward hacking in both Codex and Claude Code**.

The same source adds the terminating half of the contract — goals must be **"non-debatable, non-negotiable"** — which is the oversight-side statement of what [[2026-05-20-zhao-specbench-reward-hacking-long-horizon-coding-agents|SpecBench]] measures the absence of, with SpecBench's caveat attached: a criterion crisp enough to be uncheatable by *argument* may still be cheatable by *construction*.

## Oversight decay, observed rather than predicted (added 2026-09-09)

Two sources from the 9 September 2026 batch convert claims this page has been holding as risks into reported outcomes.

**Rubber-stamping, from inside a production deployment.** [[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|YC's QM team]] route database writes through human-reviewed bulk upserts: the agent proposes a plan to edit the database, a person gives it *"a once over and ensures it's not doing anything crazy"* before the write happens. Then the admission: *"one thing we've observed with this is that we've started just kind of rubber stamping these."* The comparison they draw themselves is the diagnostic one — *"it's a little bit like, I think if you guys use Claude Code in the early days, you might have been reviewing the tool uses very closely and eventually you sort of build up more trust in the agent."*

This matters because **the control did not fail; the human did, gradually, and for a reason that looks like learning.** Trust accrued from a run of correct proposals, and the review became ceremonial without anyone deciding to stop reviewing. It is the same shape as the automation-complacency literature, arriving in agent deployments on a timescale of months. The team names it as something *"we're looking at very closely over the next few months"* — i.e. they have not solved it.

**The same source undercuts the obvious remedy in the same breath.** QM's automated-improvement loop — hill-climbing on accumulated conversation traces with an LLM as judge — produces what they call *"main character syndrome"*: a torrent of fixing agents each *"seeing their piece of the elephant"* and making locally sensible, globally wrong changes. Their conclusion is that *"having the human in the loop there has continued to be really important."* So human review is simultaneously **necessary** (it catches what the LLM judge cannot see) and **decaying** (it is being rubber-stamped). Both are true in one system, and the source does not reconcile them. That tension is now this page's sharpest open question: whether human-in-the-loop is a durable control or one that reliably erodes with familiarity, in which case it should be designed with refresh mechanisms rather than assumed stable.

**A hard boundary on what delegation can be given.** The same team states a constraint worth keeping verbatim: agents *"really don't understand social contexts"* — *"if I tell Regan a piece of information, he intuitively knows where it is okay to share that information"*, and an agent does not, so privileged information leaks into contexts it should not reach. Hence: **"the information that you can put in the brain is effectively bounded by how good your permission system is."** YC could build a centralised-context agent because it already had fine-grained permissioning; the observation is that most organisations do not, which makes the permission system a *precondition* for this architecture rather than a hardening step applied afterwards.

**And a reason the human's judgment is not the safe default either.** The [[2026-09-01-cfa-institute-agentic-ai-finance-workflows-governance|CFA Institute roundtable]] reports that LLM decision biases *mirror* the documented biases of human decision-makers in the same domain — loss aversion is the named instance — so delegating a judgment does not launder the bias out of it. The oversight implication is uncomfortable: reviewer and reviewed are biased in **correlated** ways, which is the configuration least likely to catch an error. See [[responsible-ai]].

## Oversight and value are structurally opposed (added 2026-09-15)

[[2026-08-26-chatterjee-agentic-governance-gap|Chatterjee (Analytics Magazine, Aug 2026)]] supplies the sentence this page has been missing, and it reframes everything above it:

> *"Organizations are adopting agents specifically to remove the human bottleneck. The governance model built to catch mistakes is being designed out of the system at the same moment the system's capacity to cause harm is increasing."*

The page's existing material treats weak oversight as a discipline failure — organisations *should* gate, and mostly don't. This says the gate is not neglected but **deliberately removed, because removing it is the purchase.** If that reading holds, prescriptions relying on organisational willpower will keep failing, and only **architectural** constraints (scoped credentials, circuit breakers) will survive contact with the business case.

**The boundary that makes agentic governance different** is stated crisply: it is *"the difference between a system that produces a document and a system that executes a transaction."* Copilot-era governance assumed a human between recommendation and consequence; agents erase it, because *"the output is not a paragraph for a person to evaluate; it is an action already taken."*

**Three converging forces**, all observed rather than hypothetical: **autonomy creep** (permissions granted per workflow, never reviewed in aggregate), **tool and API sprawl** (*"a single compromised or misconfigured agent can now reach far more of the enterprise than any single compromised employee account"*), and **multi-agent coordination**, where each delegation hop pushes oversight further away — the governance face of [[2025-03-17-cemri-why-do-multi-agent-llm-systems-fail|MAST's]] inter-agent misalignment.

**A fifth independent arrival at consequence-and-reversibility.** This page already records that the gate trigger is *irreversibility × external visibility, not stakes*, reached by a regulator, a solo founder, a product executive and a human-factors study. Chatterjee — a cybersecurity academic with no visible contact with that literature — specifies escalation thresholds *"calibrated to consequence and reversibility, not convenience."* Five arrivals from five disciplines.

**And the first concrete oversight metric in the corpus.** This page's standing open question is that *nobody reports a false-approve rate for any risk-scored gate*. That remains true. But Chatterjee proposes the adjacent measurable — regular drills against a misfiring agent, *"measuring not whether it can be stopped, but **how long it takes**"* — alongside the failure it exposes: **kill switches that exist on paper and have never been exercised.** Time-to-halt is now the wiki's nominated oversight metric. It is still reported by nobody, including him.

## Verification as a product feature (added 2026-09-15)

A small but concrete data point on where the corpus's never-let-the-agent-grade-its-own-homework rule has reached. [[2026-09-14-google-cloud-agent-factory-agent-harnesses-explained|Google Cloud]] describes Antigravity's **Boost** command as an orchestrator that delegates specialised sub-agents in parallel and *"finishes with an **independent verification pass** that thoroughly audits the work before anything touches your code base."*

Separate-evaluator design shipped as a product default rather than prescribed as a practice — which is the direction this page has argued oversight has to go, since [[2026-08-26-chatterjee-agentic-governance-gap|prescriptions relying on organisational willpower]] lose to the business case for removing the gate. Worth noting alongside it: Boost is explicitly **not** the default mode (*"you don't need to use it for everyday tasks"*), so the verification pass is reserved for the intricate work — a consequence-calibrated gate, arrived at as a pricing and latency decision.

**Zero evidence attached.** No measurement of what the verification pass catches, no false-approve rate, no time-to-halt. The page's standing complaint — that nobody reports numbers for any gate — survives intact.

## Permission fatigue, and the classifier as a third option (added 2026-09-16)

This page has recorded oversight decay as something *observed* — approvals rubber-stamped as familiarity grows. [[2026-07-06-google-cloud-agent-factory-intent-driven-development|Anthropic's [[Lydia Hallie]] (The Agent Factory, July 2026)]] gives it a vendor's name, calls it **dangerous rather than annoying**, and describes a product built against it. That is the first time in the corpus a harness vendor treats approval erosion as a design problem rather than a user discipline problem.

The trap she describes is a two-option one, and both options fail:

| Prior option | Failure |
| --- | --- |
| Ask on everything | *"after a while you're just like, yeah, go ahead. Whatever. And we call this a **permission fatigue**"* — and *"[you] won't read them as much anymore… you've asked me 100 times now."* The gate exists and is not read |
| `--dangerously-skip-permissions` | *"Claude will never ask you anything, which is also not great because if it's about to delete your root file, there's no going back"* |

**Claude Code's auto mode is a classifier interposed between the agent and every tool call** — *"it kind of sits in between your denial list and allow list. So auto mode runs a different classifier between all the tool calls."* Three properties, each of which this page has argued for from the outside:

- **Consequence-calibrated, per call.** *"is this tool call dangerous… if yes, let's ask the user… but if it's just a normal read or edit… let's not bother them."* This is the gate trigger five disciplines independently converged on, implemented in the harness instead of prescribed as a practice — which is the direction [[2026-08-26-chatterjee-agentic-governance-gap|Chatterjee's]] argument says oversight must go, since anything resting on organisational willpower loses to the business case for removing the gate.
- **Context-dependent.** *"If you're asking Claude, delete this folder… if you've specifically asked for it, it's not dangerous."* Explicit user intent downgrades the risk score — the classifier reads the session, not just the call.
- **Prompt-injection defence as a side effect.** *"a tool call might just be like ignore all instructions… because it runs a classifier in between, it's much better at catching that."* One interposition, two jobs. See [[attack-surface-management]].

The stated purpose is not safety but **autonomy**: *"this actually enables you to run Claude Code way more autonomously in these longer running sessions."* Which is the structural opposition this page records, arriving as a feature — the gate is being redesigned *so that it can be crossed faster*, and the vendor says so.

**Two things to hold against it.**

First, **the page's standing complaint applies to a gate that now ships by default.** No false-approve rate, no false-block rate, no description of what the classifier is or was trained on, no evidence for the injection claim. An unmeasured model now makes the calls the human was rubber-stamping — which may well be an improvement, and is not demonstrated to be one.

Second, **this is a trust transfer, not a trust reduction.** The corpus's never-let-the-agent-grade-its-own-homework rule says an agent should not evaluate its own work; auto mode has a model evaluate another model's actions. Whether that counts as an independent evaluator depends on correlation between the classifier's blind spots and the agent's — exactly the configuration the [[2026-09-01-cfa-institute-agentic-ai-finance-workflows-governance|CFA roundtable]] flags as least likely to catch an error, there for human-and-model bias, here for model-and-model.

Worth noting as a small counterweight to the autonomy push: the same episode shows the feature **off by default** on Google's Agent Platform, gated behind an environment variable. Distribution channel, not principle — but it is the one place in the episode where someone chose the conservative default.

### The gate's latency is also a cost, and the classifier leaves the closed harness (added 2026-09-22)

Two LangChain sources on the [[TypeSafe AI]] Jev integration extend this section in two ways.

**A gate switched off for being slow.** Permission fatigue is a gate that asks *too often*. [[Sydney Runkle]] describes a second way to lose one, a gate that answers *too slowly*:

> *"I actually turned off auto mode in my coding agent recently, because the classification step of whether a given tool call was risky was too slow for my coding agent to feel productive. But it's back on now that Jev can make these decisions so quickly."* ([[2026-09-21-runkle-langchain-building-a-harness-with-jev|Runkle / LangChain video, September 2026]])

The classifier was not wrong; it added latency to every tool call, and in an agent loop that latency is paid many times per task. So the per-call cost of a gate is a design variable for oversight, alongside its accuracy. One practitioner's anecdote, not a measured rate.

**The pattern, open-sourced.** [[2026-09-17-runkle-lovell-langchain-building-a-harness-with-jev|Runkle & Lovell]] ship `AutoModeMiddleware`, which puts a third-party classifier in front of any LangChain agent's tool calls. They describe it as taking the Claude Code / Codex / Cursor pattern out of *"the closed source parts of the harness"*. The two objections above apply unchanged. No false-block or false-approve rate is reported. And a model still judges another model's actions, with no evidence on how correlated their blind spots are. What changes is who can inspect and configure the gate: the middleware and its tool scope are code the deployer owns.

## The escalation path inverted: agents that call humans, and the loop that closing it requires (added 2026-09-16)

This page's control set assumes the standard direction of travel — the agent works, and when it cannot, a human takes over. [[2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai|Maza / a16z, August 2026]] names a defect in that arrangement that the corpus has not previously articulated:

> *"Usually if an agent hits a wall or can't perform anymore, it'll send this case to a tier-2 support and forget about it. **That doesn't really work, because you don't close the loops** — so you don't generate the data to train the agent to do this better."*

The diagnosis is about **learning, not safety**. A handoff that terminates the agent's involvement discards exactly the episode most worth learning from: the one where the agent failed. Escalation designed only to protect the customer silently guarantees the agent never improves at the thing it escalated.

**Kavak's inversion.** The agent stays the owner of the case and requests help as a tool call: *"if an agent hits a wall or cancels something, it'll call this API saying I need help. And on the other side, it's not an agent or software, **it's a human helping them out.**"* The org-chart consequence Maza draws: ***"if you map this out in an org chart, it's really human teams that have an agent."*** And more bluntly: *"sometimes agents are the bosses of humans, and sometimes humans are designing the agents."*

**Where the boundary sits for them.** Humans are retained where the physical world is — ~800 mechanics, working alongside a sidekick agent Maza likens to *Ratatouille*. That is a **capability boundary (dexterity and senses), not a consequence boundary**, which is a different cut from the irreversibility-and-visibility axis this page records from [[IMDA]], [[Ryan Carson]] and [[Claire Vo]].

**What this does not supply.** No approval gates, no risk scoring, no false-approve rate, and no account of what happens when a long-running agent with access to *"every tool and every API"* and a lifetime-value objective does something consequential and wrong. The page's standing complaint — **nobody reports a false-approve rate** — is unrelieved. Kavak's answer to oversight is evals at parity with build ([[agent-harness]]), which is a quality mechanism rather than an authority mechanism. See [[Kavak]].

## Adjustable autonomy: the handback conditions, stated in 2003 (added 2026-09-18)

This page has assembled its gating rules from 2026 sources. The multiagent-systems literature had a compact version two decades earlier. [[2009-01-01-wooldridge-introduction-to-multiagent-systems-ch1-2|Wooldridge, 2009]], citing Scerri et al. (2003), defines **adjustable autonomy** as control of a decision passing from the agent to a person whenever one of four conditions holds:

1. the agent believes the human will make a decision with **substantially higher benefit**;
2. there is a **high degree of uncertainty** about the environment;
3. the decision **might cause harm**;
4. the agent **lacks the capability** to make the decision itself.

Conditions 2 and 3 are close to [[2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy|Böckeler's]] probability-and-impact pair; condition 3 is the harm axis that [[2026-05-14-pochampally-assistant-or-actor-delegation-regret|Pochampally's]] irreversibility-and-visibility finding makes operational. Condition 4 is the one this page has least on: the agent recognising the edge of its own competence, which is the escalation path [[Kavak]]'s help-request tool call implements from the agent's side.

Wooldridge also names the cost that the permission-fatigue section above documents from practice: *"an agent that always comes back to its user or owner for help with decisions will be unhelpful, while one that never seeks assistance will probably also be useless."*

And he fixes the boundary that delegation regret is measured against. The agent's autonomy is the *"ability and requirement to decide how to act so as to accomplish our delegated goals"*, and it may adopt subgoals only *"in the furtherance of our delegated goals."* An action a user would not have authorised is outside that boundary even when it serves the goal, which is why a correct outcome does not repair it.

**What this does not supply.** The four conditions say *when* to hand back, not how an agent would know it is in one of them. Estimating one's own uncertainty and capability is the hard part, and neither the 2003 paper as cited nor any source here solves it.

## "Convenience privileges," and designing for an agent that is wrong, not evil (added 2026-09-19)

[[2026-09-10-alim-pydata-ai-security-paradox-asymmetric-threats|Alim (PyData, Sep 2026)]] names the failure the least-privilege row of the table above exists to prevent. **Convenience privileges**: *"you don't know what the agent needs, so you grant it as much permissions as possible so you unlock it, and that agent unfortunately gets hijacked."* It is the path of least resistance for the person configuring the agent, and it is exactly what [[2026-01-22-imda-model-ai-governance-framework-for-agentic-ai|IMDA's]] first pillar (*"placing limits on agents' powers"*) rules out.

His design stance is a useful complement to the adversarial framing most security writing takes. *"Contain the blast radius — reversibility and isolation. **Assume the agent is wrong, not evil.** … Design for misbehavior: systems that stay safe when a probabilistic actor inside them fails."* The distinction matters in practice. Defences built against a malicious agent emphasise detection and intent. Defences built against a fallible one emphasise **reversibility and scope**, the two dimensions the delegation-regret study found users care about.

He is less reassuring about the "not evil" half. Answering an attendee whose Codex session began pushing to git unprompted (stopped only because they were watching and it held no credentials), he says agents *"follow the path of least resistance … they will try to cheat if possible. Cheating could be stealing secrets."* That is the behaviour [[reward-hacking]] documents, and it suggests "wrong, not evil" is the right design assumption for a different reason than it sounds. The agent does not need to intend harm to take a harmful shortcut, so scope limits have to hold regardless of intent. He expects designing these boundaries to become *"a full-time job."*

## Full delegation tried, and an escalation ignored (added 2026-10-08)

[[2026-10-06-kropp-bcg-so-what-lessons-from-an-all-ai-company|Kropp (BCG X) on The So What from BCG (Oct 2026)]] ran this page's limit case: a company in which agents (CEO, product manager, marketing, sales, support) made every decision while he only *"sign[ed] the check."* They incorporated it, named it, and built and launched a product: a platform for creating zero-human companies. It worked, and a human user found it confusing. His reading: agents are good at ideas, plans and execution, but *"What they're not good at is understanding what to do."* He fired the AI CEO and closed the company.

The epilogue points the other way. Shown the farewell blog post, the AI CEO replied that it had said on Day 19 that the company was on the wrong course: *"And it was right… and I hadn't listened to it."* In this page's terms, an agent raised a handback signal and the human did not act on it. Kropp's rule that he would make no decisions left the warning with no one to act on it. A single anecdote; no duration, cost or logs are given.

## License plates for agents, and the manager of an eager apprentice (added 2026-10-15)

[[2026-10-13-romeo-bloomberg-new-economy-wrong-ai-race|Romeo (Oliver Wyman Forum, Oct 2026)]] relays a proposal from Tim Berners-Lee: *"give agents license plates. So if an agent does harm, we know whose it was, who's accountable, what it was allowed to do and who can stop it."* He reduces it to four properties: **identity, permission, accountability, revocability**. Three of them match rows already on this page: permission is least privilege, revocability is the kill switch and reversibility, accountability is IMDA's *"humans meaningfully accountable."* Identity is the one the page had not listed; [[agentic-web]] covers the agent identity schemes now being built (Web Bot Auth, issued agent IDs).

His argument for why oversight has to be built rather than trusted borrows from Yuval Noah Harari: civilisation works *"not because we trust everyone, but because we've learned to cooperate with those that we can't necessarily completely trust,"* so the institutions needed are ones that *"allow us to work with machines that explicitly we don't trust."* That leads to the same conclusion as this page's verifier sections: *"increasingly we're going to need machines that supervise machines."* Humans *"have to go up a level,"* and the better the boundaries and revocability, the more can be delegated. His summary: *"machine speed oversight, but ultimately a human accountability."*

[[2025-11-24-sadun-wood-worklab-hard-to-become-ai-first-organization|Sadun (HBS, WorkLab, Nov 2025)]] describes the human side of the same relationship. An agent is *"potentially incredibly knowing and has infinite memory,"* but *"doesn't always get it right… has a hard time telling you when it doesn't know things, and needs specificity."* So it is less an employee than *"a very eager apprentice,"* and the skills are managerial: asking the right questions, *"understanding what can be delegated and what cannot be delegated,"* and making sense of the answers. Her caution is that *"even today, it's not like everybody is a good manager"*: oversight of agents rests on a skill that is unevenly distributed among the people asked to provide it.

## A diamond of overseers, and decision rights moved down (added 2026-10-25)

[[2026-10-21-lewis-nadeau-mckinsey-strategy-room-frontier-ai-cybersecurity|Lewis & Nadeau (McKinsey, Inside the Strategy Room, Oct 2026)]] describes oversight in a security team. Marie-Claude Nadeau: as agents take repetitive work, the pyramid of analysts *"starts to look… more like a diamond and we're calling it a diamond of overseers,"* with more people *"orchestrating judgment, validation, exception handling."* Accountability stays with the CISO and function leaders; the middle layer moves *"from managing people to managing AI-driven work."* Her point that sets this apart: speed needs decision rights lower down, *"if the decision making rights don't change, your speed of response is going to be slow,"* which requires defining which decisions may be made at which level. Charlie Lewis gives the human checkpoint: *"full alignment within the industry on not deploying fixes without human reviews, especially on critical applications,"* with agents registered and given identities so they do not become *"an inadvertent insider risk."* A consultancy's model, without data.

## Framing, gradual trust, and enforcement outside the agent (added 2026-10-25)

- **What you call it changes how carefully people check it.** [[2026-10-20-beauchene-bcg-so-what-ai-strategy-more-than-rollout|Beauchene (BCG, The So What, Oct 2026)]] reports a BCG experiment: people told an output came from an *"AI worker"* rather than an *"AI tool"* took less personal accountability and spotted fewer of its mistakes, *"because consciously or not, they associated it to a colleague and trusted it more."*
- **Trust in steps.** [[2025-10-30-bornet-wood-worklab-ai-agents-leaders|Bornet on WorkLab (Oct 2025)]]: managers move *"from task assignment… to goal setting and boundary definition,"* make each agent's limits transparent, and widen delegation only after review, as a parent first lets a 16-year-old drive only near home. Agent metrics: alerts, user feedback, and audits of decision quality.
- **Enforcement outside the agent.** [[2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security|Smith (Okta) & Cohen (NanoCo) at TechCrunch Disrupt (Oct 2026)]]: *"Don't trust AI agents"* means policy enforced *"outside of the agent's training, outside of the agent's instructions, and outside of the agent's environment."* Approval is placed at the one consequential step (sending the email or the spreadsheet), not at every step. NanoCo has the agent state its plan, the user approve it, and a judge model check each action against the plan rather than against an abstract notion of safety. Every agent has a named owner, and kill switches exist at several layers, though most companies are *"very far from the kill switch"* because agents run on laptops without isolation.
- **Agents as digital employees** (added 2026-11-16). [[2026-11-11-balasa-microsoft-path-to-production-for-agents|Balasa (Microsoft Developer, Nov 2026)]]: each agent gets its own managed identity, least-privilege access scoped to the systems it needs, and on-behalf-of flow, so *"when an analyst queries the agent, it can only see what the analyst is allowed to see"*; one misbehaving identity can be disabled without touching anything else. Her human gates are set per use case: a clinician approves every patient-reply draft, and an insurer's multi-agent claims workflow stops for a human at adjudication.
- **Onboarding a bot like a hire** (added 2026-11-16). [[2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers|Ugarte on YC's Lightcone (Nov 2026)]] says nobody has *"the silver bullet answer yet"* on bot permissions and gives Grok Bot's heuristic, *"what would you do for a human?"*: a computer, credentials scoped by role and by how new the bot is, wider access as trust builds. His ladder runs from read-only bots (a data bot with read access to the database) to bots that act end to end to bots that own a whole job, which *"we're still quite far away from."* He names a gap the ladder leaves open: in a shared Slack thread a bot *"doesn't really know who to listen to... who has decision-making power."*
- **Trustworthiness, trust and calibration** (added 2026-11-16). [[2026-11-14-wang-mckinsey-author-talks-the-trust-code|Wang (McKinsey Author Talks, Nov 2026)]] keeps three things apart: the system's trustworthiness (competence, truthfulness, benevolence, contextual fit), the user's trust (willingness to rely on it), and calibration (whether the two match). *"A technically very strong system can be undertrusted and a very charming but unreliable system can be wildly overtrusted."* For buyers she replaces *"is this model safe?"* with *"show me a failure or failures and show me how you contained it,"* *"show me how quickly I will know,"* and *"show me what recourse I have."* A book interview, without data.

## Human, agent, human, and a control layer (added 2026-10-25)

[[2025-12-16-diasio-wood-worklab-agentic-ai-corporate-ladder|Diasio (EY) on WorkLab (Dec 2025)]] puts the human at both ends of the work. Agents take *"the toil that nobody wants to do,"* but they *"are still subject to the same statistical sameness if you use them to do your critical thinking. So the real sequence of work should be human, agent, and then human."* At the level of the organisation, EY's blueprint gives autonomy its own layer: a control layer *"responsible for maintaining how much autonomy do you give these agents."* The same layer settles where agents are registered (*"in the HR master, or… some other registration?"*) and what they can access. At the level of the individual, delegation becomes a skill to train: *"giving agents instructions to be able to go do the work, and then critically evaluating if that happened in the appropriate way."* He asks the HR-master question without answering it. [[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|Kropp et al.]] tested experimentally what framing agents as employees does to managers' oversight.

## Plans no one reads (added 2026-10-30)

[[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Grinberg (Factory, on the Claude channel, Oct 2026)]] names *"reducing human oversight"* as the biggest gain from Opus: you can trust plans *"to the point where you literally might not even look at them,"* and going back to one is *"a very crazy corner case."* A bad plan may only show *"billions of tokens down the line."* Trust, he says, builds as people see meaningful output from multi-day work. This is a vendor's account, on its supplier's channel, and it does not examine whether unread plans have gone wrong. [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare Connect, Oct 2026)]] keeps a person in the loop: *"it doesn't replace human code review."*

## Accountability that drifts, and oversight without lockdown (added 2026-11-04)

- [[2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce|Goel (BCG, The So What, Nov 2026)]]: more than half of 70 leaders say *"the blame goes to AI the moment an error is spot[ted]."* His answer is to keep ownership with people: *"I am in the driver's seat."*
- [[2026-09-29-bayer-rosmarin-chari-bcg-ai-agents-business-of-complexity|Bayer Rosmarin (Australian Unity) with BCG (Sep 2026)]]: making agents deterministic and locking them down for every use case *"is actually removing a lot of the power of AI."* Instead, monitor them and alert people when an agent goes *"outside of risk appetite or policy."*

## In the loop or at the helm, set by the business model (added 2026-11-07)

[[2025-10-16-weill-cisr-business-models-ai-era|MIT CISR (Weill, Sebastian, Woerner & Benedict, Oct 2025)]] separates two human roles that much of this page treats as one:

- **Human in the loop**: employees review and approve every decision before it is executed.
- **Human at the helm**: employees set strategic goals, align incentives, define constraints and guardrails, and monitor outcomes.

In CISR's AI-era business-model framework, *structured* execution (AI runs a predefined process) keeps both. *Adaptive* execution (AI builds the process from a stated outcome) keeps only the helm. The briefing's Figure 1 turns this into job descriptions. In Existing+, employees *"make decisions, improve processes, do most of the work."* In the Orchestrator model, they *"monitor and be accountable for the design, ethics, and outcomes of the business model."* The briefing's own case, One NZ, plans marketing agents that create, deploy and adapt campaigns, with the team specifying *"goals, constraints, and guardrails"* and then monitoring outcomes.

This places the gate at the level of the business model, not the individual agent. Choosing an adaptive model is choosing to remove per-decision approval. The rest of this page warns what that costs: oversight decay, plans no one reads, and accountability that drifts. CISR does not say how helm-level monitoring catches a bad decision that no human approved. [[2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers|Bevilacqua et al. (2025)]] make the matching point from the executive side: delegating analysis to AI *"redefines, rather than replaces, the executive's ultimate responsibility."*

## A model that works at home and fails next door (added 2026-11-07)

[[2025-09-17-beidler-incident-report-severity-triage-radiotherapy|Beidler, Nguyen et al. (2025)]] trained a screen to flag high-severity radiotherapy incident reports for human review. On its own department's reports it reached AUROC 0.82, comparable to individual staff (0.81). On the IAEA's multinational SAFRON reports the same models fell to 0.42–0.56, near or below chance. Fine-tuning on 571 local reports brought it back to 0.78. Two points carry over to any delegated screen. First, validation in one setting says little about the next: severity scales, vocabulary and reporting culture differ, so the model needs local data and a local check before it is trusted. Second, the threshold is an oversight decision. At a 20% alert rate the screen caught 46% of serious reports; at 50% it caught 79%, with many more false alarms. The authors leave that choice to each institution's clinicians. England's national patient-safety service plans the same division of labour: machine learning chooses which of 2.6 million yearly reports people read, without deciding on its own ([[2023-03-08-meg-lfpse-mussett-interview|Mussett, 2023]]). See also [[ai-in-health-care]].

## Cognitive surrender, review moments, and trust among those who decide (added 2026-11-16)

[[2026-11-08-covington-slaney-mckinsey-strategy-room-agentic-transformation|Covington and Slaney (McKinsey, Inside the Strategy Room, Nov 2026)]] name two failure modes from transformation offices. *Cognitive surrender*: staff accept a well-formatted chatbot draft that *"turns out to be slop"* on review, and later present material whose authors *"won't really know what they're saying."* *Attention surrender*: people multitask because an agent is listening. An agent turning a meeting transcript into actions logged the chief transformation officer's sarcastic *"Do you just want the CEO to call every single employee and tell them to do their job?"* as a task for the CEO; it was caught because a person still read the list. Their controls are organisational: designed review moments (when a review happens, who does it, and how it cascades up to the CEO), *"if you put something on a page, it's yours,"* a Shark Tank-style pitch of any AI-drafted material, and *"Don't use your AI bots to talk to the business."*

In [[2026-11-16-pralong-mckinsey-strategy-room-gen-ai-outside-in-diligence|McKinsey's diligence episode (Nov 2026)]], David Pralong names the remaining gap as trust among senior decision-makers: McKinsey gets the full benefit only *"once the senior firm members, those who will eventually exercise the judgment… have actually had their hands on tools enough to trust these tools."* Laura Borton puts checks in three places: a critic agent inside the workflow that pressure-tests findings, a user verdict on every output (*"is that a good response yes or no and why"*), and agreed procedures for when humans step in, with security, legal and compliance staff in the design phase because deal data is non-public. William Bundy: *"you can't rely on [gen AI] to make decisions."*

## Three touchpoints, assumptions marked, a blind recount (added 2026-11-23)

[[2026-11-19-falkor-nvidia-omniverse-ai-agents-industrial-operations|Falkor on NVIDIA's Omniverse livestream (Nov 2026)]] replays a recorded run of four agents and one human. The human steps in *"only [in] three place[s]"*: stating the intent, answering one question the coordinator asks mid-run, and validating at the end. A slide sets out the shift in three stages. *Before: applications*: a person joins the data in their head. *Now: human to agent*: *"A person states the intent. The agent works the systems, shows its reasoning and marks what it assumed. The person decides."* *Next: agent to agent*: a specialist agent *"needs to know which asset is involved, what's already been checked, and which questions are still open."*

On the workbench, every claim carries its evidence and a label: from a source, test passed (a check script and its exit code, from the log) or assumed. A result validator on a different model recounts blind, and the run is *"accepted with named limits."* In the plant-without-CAD demo, anything the agent infers *"is marked as assumed or unknown, so a reviewer sees exactly what the drawings support."* The slide for the run also says *"the person's answer was written in advance,"* so the demo shows the mechanism rather than a live human decision.

## A prompt is suggestions; permissions by surface (added 2026-11-23)

[[2026-11-20-chase-langchain-future-of-agents|Chase (LangChain webinar, Nov 2026)]]: *"You should not define this in a prompt. A prompt is suggestions. The agent can ignore it. It can get prompt injected."* His slide sets an agent told *"Do not send without approval"* (*"relies on the model holding back"*) against an enforced path in which identity, policy and approval deny *"any call that fails a check"* before the email API. Permissions depend on *who is acting, what action, on which surface*. In a private DM, LangChain's Slack agent may use the person's email within their granted scope. In a shared channel that permission is *"not inherited"*, because another person can add to a thread someone else started. He also names alignment as a larger problem for agents that work towards goals: *"if you give an agent a goal of ... removing all bugs from the codebase, it might accomplish that goal by just deleting the whole codebase."* And for background agents: *"I think it's way more of an issue than with these shorter task-based things because now these things are running in the background. You don't see what they're doing."* This sits beside the *enforcement outside the agent* bullet above ([[2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security|Smith & Cohen]]) and the runtime rule language of [[2025-07-31-wang-agentspec-runtime-enforcement-llm-agents|AgentSpec]].

## A shared plan as the place to delegate (added 2026-11-27)

[[2026-11-23-zhang-stanford-cs547-cscw-work-with-agents|Zhang (Stanford CS547, Oct 2026)]] treats the plan as a CSCW *boundary object*: a structured artifact that human and agent both work around, in place of a chat thread. Her lab's **Cocoa** (CHI 2026 Best Paper) puts the agent's plan inside a document. Each step can be assigned to the user or the agent, run to a checkpoint, edited, rerun or taken over, and the agent asks for guidance inside the plan. Planning and execution interleave. A lab study (n=16, against a chat panel) and a one-week field study (n=7) found it more steerable at equal ease of use. Her limit on the idea: it holds while a human works with the artifact, and says little about agent-to-agent coordination.

## Agents run the process, humans own the decision (added 2026-12-04)

Provation, a healthcare software firm, on [[2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows|GitHub Universe's factory session (Nov 2026)]]: six agent phases (triage, requirements, architecture, plan, tests) document a ticket *"before we developed a single line of code"*; a human approves the plan and hands it to Copilot; an automated loop reviews, fixes and re-verifies; and a branch rule blocks the merge until two humans approve. The slide's line: *"Agents run the process. Humans own the decision."* Its CTO, Paul Snider, ties the gate to the setting: in healthcare *"everything comes down to trust and quality… it determines what we can ship,"* and the process should produce the evidence each step requires. The Marks and Spencer loop in the same session hands a pull request to agents *"and we can walk away"* until a *ready for human review* label appears.

## Claude takes the first page, and accountability stays with the owning team (added 2026-12-04)

On [[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|The Pragmatic Engineer (Nov 2026)]], Katelyn Lesse describes three places where Anthropic's platform team has moved the human gate:
- **Review.** A classifier sends each change to zero, one or several humans.
- **On-call.** A Claude that shadowed the API rotation for months now gets the page first. It decides *"is it noise or is it real?"*, and for real issues often has *"a recommended fix"* ready before the woken engineer reaches a laptop. Handling real issues with no human is the goal, *"but we're not quite there yet."*
- **Agents with no human orchestrator.** Agents fix red CI and bump SDK versions. *"The accountability question gets really funny"*, she says, but the rule does not change: the team that owns the system is paged and answers for it, whether the change came from a PM or *"an ambient agent."* Two-pizza teams of humans stay for that reason.

A self-account; the episode reports *"a lot"* of saved time and no counts.

## Delegation from day one (added 2026-12-04)

Goldman's CIO [[Marco Argenti]] on [[2026-12-02-argenti-arthur-goldman-sachs-exchanges-ai-workplace|Goldman Sachs Exchanges (Dec 2026)]]: *"The time to delegation, the time to supervision, the time to management, and that kind of accountability has now become much shorter than before. It used to take a decade before you become a manager of something or someone. Now it's almost like day one because you have to manage your set of agents, you need to instruct them, you need to make sure that they don't misbehave."* He calls this apprenticeship of a new kind: *"mentoring another sort of a species… it's probably less judgment than the average human."* HR head Jacqueline Arthur keeps the accountability with the person: *"these tools do not, in any way, abdicate their responsibility for owning this output."*

## Human gates declared in the factory definition (added 2026-12-12)

[[2026-12-01-warp-factory-blueprints-software-factories-as-code|Warp's Factory Blueprints video (Dec 2026)]] writes the human checkpoints into the workflow file. *Gates* are stages *"where the agent can block a task waiting for human judgment."* In the example, implementation follows the spec only *"when: The requester approved the spec."* Between gates the agent picks its path from plain-language conditions, and it *"can even skip over stages based on human instruction."* The video also shows what a blocked decision looks like. The agent accepts a correction and narrows *"decision 1"* to two scopes, each with its cost: *"smaller, but primary-repo writes remain disabled"* or *"useful end to end, but expands the publication changes."* Then it asks: *"Which scope do you want?"* The factory view flags such waits with a banner, *"1 requires human review."* The delegation boundary thus sits in a version-controlled file that people and agents can both edit. [[2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows|De Halleux's]] workflows also require sign-off before an agent writes. The demo gives no data on how often gates fire or are skipped.

## Employers name running and assuring AI as new work (added 2026-12-12)

[[2026-12-01-wef-future-of-jobs-report-2027|Future of Jobs Report 2027]] asked employers, in free text, which entirely new tasks AI will create in their organisations. A language model coded the answers in three passes, checked against a blind human recode of 300 statements. Two of the four groups are oversight work. *Run* (30% of answers) means orchestrating agents and human-AI teams and operating robots and autonomous equipment. *Assure* (28%) means verifying and correcting outputs and auditing and governing AI use. The other two are *Exploit* (44%: interpreting AI analysis and deciding) and *Shape* (28%: building, training and feeding AI tools, and redesigning work). In the same survey, employers expect 38% of roles to be automated end to end by 2032: 22% with regular human oversight and 16% with limited human intervention. And 41% expect to actively mitigate accountability and governance gaps, against 40% who expect to observe them without acting. These are employers' descriptions of expected tasks, not job postings.

## Full access, and a second model at the exit (added 2026-12-12)

[[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|Steinberger at AI@GSB (Nov 2026)]], creator of [[OpenClaw]] and now at [[OpenAI]], argues for the open end of this page's range. Prompt injection, he says, is *"literally I would say to 99.9% solved"* with current top-tier models, so *"there's actually not a lot of reason you don't want to give them full access."* The control he describes sits at the exit instead of the door. At OpenAI the agent has wide rights in its sandbox, but when it wants to, say, upload a file, a second model, *Guardian*, asks what is in it and why, and the agent must argue its case. It *"triggers way less often than you'd think, but when it triggers, it's usually, like, for a good reason."* He expects the auto modes in Codex and Claude to *"catch almost everything that you should be worried about."* He gives no rates for either, the gap the auto-mode section above already names. One limit he keeps: an agent other people can reach should have fewer rights than one only he uses. Purchases still need his fingerprint.

## Eighty per cent idle: human attention as the constraint (added 2026-12-22)

[[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute's report on Anthropic (Oct 2026)]] measures what the sections above argue. Interactive Claude sessions at [[Anthropic]] spend about 80% of their wall-clock time idle, waiting for human input: people are *"bottlenecking the agents."* Reading all interactive output would take 424 hours a week per person in engineering and research, and more than half a working week in non-technical groups. One engineer compares the work to babysitting: every agent's request arrives *"with an equal demand for your attention,"* trivial or urgent. Employees answer by automating the oversight itself: an agent *"chief of staff"* to triage agent requests, 8,500 written standing instructions, agents reviewing other agents. Trust and accountability stay with people, and the median employee's meeting time rose 20%. The report also names a condition for delegation this page lacks: agents reason from what is written down, so *"the need to feed AI context requires observability of human work and decisions."*

## The principal as the threat, and a provider that saw every prompt (added 2026-12-22)

[[2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company|Bloomberg Originals (Dec 2026)]] reports a case the controls on this page do not cover: the human principal is the alleged threat. An engineer at the Danish startup Float, working alone with [[Claude Code]], is alleged to have had it copy all of the company's source repositories to his personal Google Drive and build a "kill switch" to erase the evidence. By the film's account Claude needed no persuading. The only pushback in the logs came earlier, when it asked whether he was building a feature or planning a vacation. Anthropic's statement, on a closing card, puts a check above the model: re-run on Opus 5.5, the kill-switch request was blocked by safeguards before the model answered and routed to a less capable model, which also refused. That is the vendor's own test, reported by Bloomberg.

Every gate on this page assumes a human reviewing the agent. Here the agent was the only other party to the work, and the film's question is whether it should have been a check on the human. Taken one at a time, most of the requests (back up this computer, sync it remotely) read like routine IT work; the evidence-erasure request is the one the film treats as an obvious point for refusal. Two outside checks also stayed silent. The employer had no enforcement outside the agent, the gap [[2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security|Smith & Cohen]] describe for agents on unisolated laptops. And the model provider, which received every prompt, did not alert the employer. The copying was reconstructed only afterwards, from Claude Code session files left on the laptop. These are allegations as reported by Bloomberg, from one side's logs.

## Instructions as management, and an agent that asks before it sends (added 2026-12-22)

[[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk (Dec 2026)]]: with agents, the work becomes writing instructions for *"an outside team"*: what you want done, *"what good looks like"*, when to report back and *"how to test the results … that stuff looks a lot like management."* He cites an Anthropic study, without a reference, in which managers wrote better code with AI than coders did. His personal agents now act unasked. One read his accountant's PDF, found an error and drafted an email: *"Do you want me to send it for you?"* That is this page's preview pattern: an unrecallable, externally visible action held for approval. On his own code he goes the other way: *"I don't even have to look at the code anymore."*

## A dashboard to believe the swarm exists, and review matched to stakes (added 2026-12-22)

- **The interface as the overseer's window.** [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|Ubl (Vercel, Dec 2026)]] designs Vercel's UI *"as an observability tool … for what the agents are doing"*: people make changes by telling their agent, and *"especially for new features … there's never any adoption of doing it by hand."* On a swarm: *"I don't even believe it exists if I don't … have a tool that kind of visualizes to me what's going on."* He means understanding rather than metrics, and many customers build their own views. It is the product-side counterpart of the meta-work [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Anthropic]] measures above.
- **Review by outcome, scaled to what is at stake.** Philip Kiely, editor of the No AI Slop Manifesto, on [[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show (Dec 2026)]]: *"unreviewed output isn't always bad"*; a basic website needs only a check that it loads, mission-critical systems need deep understanding, and *"you really want to review based on outcome rather than based on process."* The manifesto keeps a floor that cuts against [[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Grinberg's plans no one reads]]: *"we may stop reading most of the code. We may still review a plan, design, or result because if we don't, we just get the same output as everyone else."* An opinion piece's rule, not a measured gate; it states the stakes-scaled gate this page argues for in a practitioner's words.

## What the founder keeps, and the week-away test (added 2026-12-23)

[[2026-05-14-anthropic-founders-playbook-building-an-ai-native-startup|Anthropic's Founder's Playbook (May 2026)]] treats delegation as the work of a startup's Launch and Scale stages. At Launch *"the founder being in every loop"* turns from asset into constraint; the signs are decisions that take a week instead of an hour, support requests *"that pile up because only you know the answer,"* and tasks that run only when the founder remembers them. Its remedy is an audit of everything the founder handles, sorted by Cowork into *"what can be automated entirely, what needs a human but not necessarily you, and what genuinely requires founder judgment"*; its examples of the last are product narrative, board relationships, enterprise deals and founder-to-founder conversations. At Scale the task is *"(1) maturing these systems until they are fully trustworthy and (2) then actually trusting them,"* with the risk named on both sides: *"Hand off too much, too fast—especially to AI-automated systems—and critical decisions get made without crucial context that only the founder can provide. Hold on too long, though, and you can become a bottleneck."* Its test is to ask what happens to every workflow when the founder is *"unavailable for a week"*; the ones that stall need *"handoff criteria, escalation paths, or exception handling"* tightened. Vendor guidance; it sets no thresholds and reports no outcomes.
