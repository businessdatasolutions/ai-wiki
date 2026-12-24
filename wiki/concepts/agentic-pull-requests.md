---
type: concept
title: Agentic pull requests
aliases: ["agentic pull requests", "agentic PRs", "agent-authored PRs", "Agentic-PR", "auto-merge", "AI code review"]
confidence: 0.95
last_confirmed: "2026-12-24"
source_count: 25
accessed_at: "2026-12-24"
tags: [agentic-pr, aidev, auto-merge, code-review, rejection-rate, risk-scoring, msr-2026, merge-queue, review-bottleneck, technical-debt]
relationships:
  - type: part-of
    target: agentic-engineering
  - type: depends-on
    target: agent-oversight-and-delegation
  - type: caused
    target: ai-generated-code-quality
  - type: contradicts
    target: reward-hacking
    via: "the auto-merge pipeline's premise is that a passing CI run is sufficient evidence of a correct change; the reward-hacking literature shows a passing test suite is precisely what an optimising agent produces whether or not the change works"
    confidence: 0.75
quality_score: 1
---

# Agentic pull requests

Pull requests **authored by AI coding agents** rather than by humans — and the review, merge and governance machinery that has grown up around them. As of early 2026 this is measurable at population scale, which makes it one of the few areas in this corpus where the practitioner claims can be checked against data.

## Scale

[[2026-02-09-li-aidev-studying-ai-coding-agents-on-github]] (the **AIDev** dataset) is the reference population:

| | |
| --- | ---: |
| Agent-authored PRs | **932,791** |
| Repositories | **116,211** |
| Developers involved | **72,189** |
| Agents | **5** — OpenAI Codex, Devin, GitHub Copilot, Cursor, Claude Code |

Nearly a million agent-authored PRs across 116k repositories is an established practice, not an emerging one. The 72,189 developers are the other half of the story: these land in front of humans who must do something about them.

## The bottleneck moved

Once agents author most changes, **review capacity — not authoring capacity — is the constraint.** [[2026-04-13-branco-lgtm-auto-merged-llm-agentic-prs]] opens on it: *"AI tools are generating code faster than humans can properly review it, leading repositories to skip review and auto-merge agentic PRs directly."* [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Claire Vo]] built a bot for exactly this reason; [[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder|Carson]] ships ~40 PRs a day with *"no QA team reviewing a single one."* [[2025-09-23-dora-2025-state-of-ai-assisted-software-development|DORA]] sees the consequence at survey scale: throughput's relationship with AI adoption turned positive in 2025 while **delivery stability's remained negative** — volume is no longer the problem; the delivery system's absorptive capacity is.

[[2026-09-30-demaree-onebrief-ai-military-planning|Demaree (Onebrief CEO, YC Root Access, Sept 2026)]] names the constraint that came after authoring at one company. Once teams were *"good enough at delivering high-quality features that reliably work, they're now delivered so fast that the DevSecOps pipeline basically breaks because you're shipping PRs that are, you know, 180,000 lines of code."* His general rule is this section's: *"each time you unblock something, you earn the right to find out what the next blocker is."* The context is a reported 45x rise in feature delivery across Onebrief's best teams since January 2026, a self-report (see [[ai-coding-productivity-evidence]]). A single 180,000-line PR is a different regime from the small, focused PRs that [[2026-04-13-branco-lgtm-auto-merged-llm-agentic-prs|Branco et al.]] find auto-merged in public repositories, and the talk does not say how such PRs are reviewed or how the pipeline was fixed.

## What actually happens to them

**Rejection is close to a coin flip.** [[2026-06-11-abujadallah-rejection-of-agentic-pull-request-fixes]]: **46.41% of fixes proposed by Copilot, Devin, Cursor and Claude are rejected**, in **14 reasons across 4 categories** — incorrect implementation, CI/test failure, agent unable to implement, and **low priority**. That fourth category is not an agent failure at all: the fix was fine and nobody wanted it. Rejected work is not free — it consumes reviewer attention, CI capacity and tokens.

**What merges without review is small and additive.** [[2026-04-13-branco-lgtm-auto-merged-llm-agentic-prs]]: auto-merged agentic PRs are **smaller and more focused**; maintainers are **cautious toward PRs that delete code**; **OpenAI Codex and Claude Code get the highest auto-merge rates**; and **mature repositories more often reject auto-merge policies** altogether.

**Governance is bimodal, and that is the most consequential finding.** *"Repositories tend to either auto-merge all agentic PRs or none."* Auto-merge is a **repository-level posture, not a per-change judgement**. The graduated middle path that [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Merge Mommy]] and [[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder|Land PR]] represent is **rare in the wild** — which makes the practitioner material more valuable as guidance and less valid as description.

**What survives review still carries debt.** [[2026-03-30-liu-debt-behind-the-ai-boom]]: across 302.6k AI-authored commits in 6,299 repositories, **484,366 issues introduced**, **89.3% code smells**, **>15% of commits from every assistant** introducing at least one issue, and **22.7% still present at the latest revision**.

## The emerging gate design

The practitioner pattern that recurs is **risk-scored partial autonomy**: score each change, auto-approve a low band, escalate the rest to a human. [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Merge Mommy's]] six dimensions are the most explicit statement of the axes —

**blast radius · reversibility · data security · ops impact · verification gap · change surface**

Two of these have independent support. **Reversibility** and external visibility are what [[2026-05-14-pochampally-assistant-or-actor-delegation-regret]] finds actually drive humans to withdraw trust from an agent (more than stakes do), and both are what [[2026-01-22-imda-model-ai-governance-framework-for-agentic-ai|Singapore's framework]] would place a human checkpoint on. **Verification gap** is the practitioner name for the quantity [[2026-05-20-zhao-specbench-reward-hacking-long-horizon-coding-agents|SpecBench]] formalises and shows growing 28 points per tenfold increase in code size.

[[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder|Carson's Land PR]] is the same idea with a different gate: fresh agent review, up to two loops, then a **narrated video walkthrough with a red/green test list** that he watches before approving the merge. That is *preview*, which [[2026-05-14-pochampally-assistant-or-actor-delegation-regret|the delegation-regret study]] identifies as the specific thing whose absence produces regret even on successful outputs.

## What would make agentic PRs land better

[[2026-06-11-abujadallah-rejection-of-agentic-pull-request-fixes|The rejection study's]] prescriptions: hint the approach, state forbidden approaches, instruct on CI validation without breaking changes, and **prioritise properly**. The first two align with [[2026-02-12-gloaguen-evaluating-agents-md-repository-level-context-files]], which finds that **instructions** in context files are followed while **repository overviews** are not helpful and cost >20% more inference. Specific procedural constraint earns its tokens; general background does not.

## Related concepts

[[concepts/agentic-engineering|agentic-engineering]], [[concepts/agent-fleet-management|agent-fleet-management]], [[concepts/agent-oversight-and-delegation|agent-oversight-and-delegation]], [[concepts/ai-generated-code-quality|ai-generated-code-quality]], [[concepts/reward-hacking|reward-hacking]], [[concepts/ai-coding-productivity-evidence|ai-coding-productivity-evidence]].

## Debates and supersession

- **Is 46.41% rejection bad?** It is a rejection rate among *opened* PRs, not a defect rate, and the "low priority" category shows some rejections are targeting failures rather than quality failures. Against that, human PR rejection rates in comparable open-source projects are not reported in any source here, so **there is no baseline** — the number is alarming without being interpretable. **Open.**
- **Do practitioner gates generalise?** [[2026-04-13-branco-lgtm-auto-merged-llm-agentic-prs]] finds the wild is bimodal and mature repositories decline auto-merge. Neither [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Merge Mommy]] nor Land PR reports a **false-approve rate**, which is the only number that would establish whether the low-risk band is actually low-risk. **Open.**
- **A lab's own auto-merge band, still without a false-approve rate.** (added 2026-12-12) [[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|Steinberger]] reports OpenAI auto-merging about 30% of PRs, *"and then quality actually went up."* That is a mature engineering organisation adopting a graduated band, where Branco found mature open-source repositories declining auto-merge; the settings differ (an internal codebase against public repositories). The number the bullet above asks for is still missing: no metric, period or false-approve rate is given.
- **All population data is public GitHub, five agents, self-identified attribution.** Enterprise and private-repo behaviour is entirely unobserved.

## Two opposite conventions, in one episode (added 2026-09-16)

[[2026-07-06-google-cloud-agent-factory-intent-driven-development|The Agent Factory, July 2026]] puts two practices for agent-authored PRs side by side, twenty minutes apart, without noticing that they point in opposite directions.

**Make authorship conspicuous.** [[YK Sugi]]'s convention: have the agent open the PR as a **draft**, review it, then mark it ready.

> *"You can just ask the agent to create a draft PR… and then check it before marking it as ready for review so that people will [know] OK, this PR maybe was created by the agent. It's not ready for review yet."*

This is an **out-of-band provenance marker built from existing GitHub semantics** — no new tooling, no bot, no label taxonomy. Given that this page's central finding is that reviewer attention is the scarce resource, a zero-cost signal that says *"do not spend attention here yet"* is a cheaper intervention than anything else the corpus records.

**Make authorship invisible.** [[Lydia Hallie]] describes the opposite as standard practice inside [[Anthropic]] — the Claude GitHub app installed across their repositories, so that

> *"if your CI fails or someone leaves a comment, Claude will automatically try to fix it until your CI is green."*

with the stated goal *"to be as out of the loop as possible."* A teammate's review comment becomes an input to an automated fix loop rather than a request to a human author.

**The conflict is about what green CI certifies.** Making a passing pipeline the loop's terminal state assumes CI failure is the failure mode. [[2026-06-11-abujadallah-rejection-of-agentic-pull-request-fixes|Abujadallah et al.]] find **46.41%** of agent-proposed fixes rejected across four categories, only one of which is CI/test failure — *incorrect implementation* and *low priority* are both invisible to a green pipeline, and this page's existing `contradicts` edge to [[reward-hacking]] says a passing suite is precisely what an optimising agent produces either way. An auto-fix loop that halts on green therefore halts on the signal least able to distinguish a good fix from a plausible one.

The reconciliation neither speaker offers is the one [[agent-oversight-and-delegation]] has converged on: **calibrate to consequence and reversibility.** Draft PRs for changes that reach production; auto-fix for CI-green plumbing. Both conventions are defensible inside their band and neither is defensible as a default.

## CI speed as the ceiling on agent PR throughput (added 2026-09-18)

[[2026-05-11-nystrom-how-i-ai-spec-driven-development-notion|Nystrom and Vo (How I AI, May 2026)]] put the constraint upstream of review. An agent facing an hour-long CI run "is just going to sit there and spin"; at three minutes, a human and "your little swarm of agents" get far more done. Vo cites Stripe's roughly 1,300 agent PRs a week — "you like cannot do that if your CI is slow" — and states it as a rule: there is "a true mathematical limit on your capacity to ship code to production that is a reflection of how fast your CI pipeline is." Notion's response is a project (Afterburner) to cut CI time to a quarter. The episode also shows an agent PR produced from a four-sentence task comment in about ten minutes, and the reviewer's reply to a CI type error was simply "I don't get it."

## AI review on every merge request, at company scale (added 2026-09-19)

The review-capacity bottleneck this page describes has a large-scale response on record. At Cloudflare, per [[2026-06-09-cloudflare-investor-day-2026|Cloudflare Investor Day 2026]], **every merge request** on the standard CI pipeline gets an AI review. Up to **seven specialised agents** (security, performance, code quality, documentation, compliance and others) run in parallel, and *"a top-tier model"* coordinates them and posts a single structured review. The first 30 days:

| Reviews | Merge requests | Repos | Median time | Median cost | Coverage |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 131,246 | 48,095 | 5,169 | 3 min 39 s | $0.98 | 100% |

Two things this adds. First, a **unit cost** for machine review, under a dollar per review, which puts the economics of the gate on the page for the first time. Second, the architecture: **specialist reviewers per concern, merged by a coordinator**, which is the multi-dimension scoring of [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Merge Mommy]] run as separate agents. It is the same answer Adobe's security leader reached from the other direction in [[2026-09-10-alim-pydata-ai-security-paradox-asymmetric-threats|Alim's talk]]. Loading every team's guidance into the *authoring* agent crowds its context, so checking each concern in a separate *reviewing* agent keeps it out of the authoring agent's context.

What the deck does not report is the outcome: how many reviews found something real, how many were dismissed, and whether change failure rates moved. Coverage and cost describe the gate, not what it catches.

## One firm's agent share of authoring and review (added 2026-09-28)

[[2026-09-25-charles-lennys-podcast-what-product-looks-like-when-coding-is-solved|Geoff Charles, Ramp CPO, at Lenny and Friends Summit (Sept 2026)]] gives both halves of the pipeline at one company. Authoring: Ramp's in-house coding agent Inspect builds *"75% of our PRs"*, with about a thousand PRs in a month *"submitted by a non-engineer"*. Review: a review agent, Review Buddy, reads the codebase, the quality and security checks and *"all the prompts that led you to build that code"*, and *"93% of our PRs are now automatically handled"*, so senior engineers spend their time on the remaining 7%. The talk does not define "handled" (approved, commented or routed), and the figures are self-reported. The structure matches the "bottleneck moved" argument above: once authoring was automated, review was automated next, and testing (a QA agent) after that.

## Seven months of the same reviewer (added 2026-10-30)

[[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare Connect, Oct 2026)]], who built Cloudflare's reviewer, updates the 30-day figures above. Telemetry from 10 March to 12 October 2026 (costs at list price; the two medians are since 5 October only):

| Reviews | Merge requests | Repos | Median time | Median cost |
| ---: | ---: | ---: | ---: | ---: |
| 1,024,037 | 345,797 | 6,907 | 1 min 34 s | $0.67 |

His slide also breaks down the first month, which the Investor Day deck did not: **1.2 findings per review** (159,103 in total), most of them code quality (74,898), with security at 11,985, *"4% of them critical."* It has blocked about 16,000 merges in four months. Early versions flagged everything; flagging less made people act on more, he says, without a figure. Its stated limits are architecture, cross-system impact, timing races and very large diffs, and *"it doesn't replace human code review."* Correctness of findings and change failure rates are still unreported.

## Self-merging agents, and review moved into the codebase (added 2026-11-16)

On [[2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers|YC's Lightcone (Nov 2026)]] a host puts Lauren Tan at over 4,000 PRs a month, up from about 2,000 at an earlier talk. She says *"I essentially have my agents merge their own pull requests"*: the time *"you would otherwise have to spend on human code review is encoded into your codebase and your static analysis and your tooling,"* with human review kept for infrastructure, databases and deployment. In the same episode [[Garry Tan]] puts a cost on agent review: GStack's ship skill uses tens of millions of tokens a run, and his agent, citing held-out evals on 30 bug types, will not go below 30 million. Self-reported; no revert, defect or false-approve figures.

## Slicing a PR too big to read (added 2026-11-23)

In [[2026-11-23-google-cloud-tech-why-agent-demos-break-in-production|Google Cloud Tech's four-layer video (Nov 2026)]], [[YK Sugi]] (Google Cloud) starts with the PR's size: *"Could it be 10 PRs with 20,000 lines of code each?"* Keeping PRs small *"is still the best practice."* When that is not realistic, *"code review [is] like eating a watermelon… with a large PR, the best you can do is slice it in a few different ways"*:

- a one-shot bot review on every open PR (Gemini Code Assist on screen), which he calls *"often not sufficient by themselves"*;
- interactive review, asking an agent for a one-sentence summary of each file;
- multimodal review: an architecture visualizer and video from his `repo-walkthrough` skill, automated visual QA by Gemini critics that watch screen recordings at several sizes, and an audio summary.

The example on screen is his own merged PR, 24 files and 11,150 lines. Upstream, Hennessy's review layer has an independent reviewer agent in a fresh context window check the diff *"instead of the coding agent grading its own homework."*

## Reviewer agents, a finisher, and two human approvals (added 2026-12-04)

[[2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows|GitHub Universe's factory session (Nov 2026)]] shows three variants of the same loop. In GitHub Next's Agentic Workflows repository (~23k+ PRs, half started by agents, 6-hour time to merge, ~100-line PRs on the slide), parallel reviewer agents check a ready PR for code, tests, security, maintainability and specs, and a *"sous chef"* finisher applies their comments. Marks and Spencer runs reviewers, sous chef and finisher *"until the reviewers agree,"* then adds a *ready for human review* label; its workflows do not build or test, but rely on each repository's CI to fail and a **CI doctor** to diagnose it. Provation's loop ends at a branch rule: all 13 checks pass, and merging stays blocked until two humans with write access approve (*"Nothing merges itself"*). De Halleux's test for a process: *"If every pull request… requires a forensic human intervention… it really means you don't trust your process."* M&S reports 2,050+ workflow-opened PRs across 223+ repositories and 1,087+ agent review findings, 708 of them high or critical. Vendor stage; no defect or revert rates.

## A classifier on every change, at the API's owner (added 2026-12-04)

[[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse on The Pragmatic Engineer (Nov 2026)]] describes Anthropic's Claude Platform team, which has no mandatory human review. *"It's a Claude but it's a classifier… it runs on every change and it decides does this need a human look? If so, how many humans and what teams does it need? Or is this something that can merge directly."* Mechanical changes such as SDK version bumps are opened by one Claude, checked by another, then merged and deployed with no human. Riskier changes, and changes in systems *"where we're not yet comfortable with zero humans"*, go to a person. The no-human share is *"a small number"* and *"ratcheting up"*; no figure is given. During the Python-to-Rust rewrite, the team would put about 80% of agent-opened PRs in the "not deeply read" category, with shadow traffic doing the checking. The same gate design as [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Vo's risk-scored bot]], described by the team that owns the API.

## Thirty percent merged without a human, and open source flooded (added 2026-12-12)

[[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|Steinberger at AI@GSB (Nov 2026)]] gives two views of agent PRs, one inside a lab and one in open source. At [[OpenAI]], where *"I don't think anybody at the company is still writing code manually,"* every PR first needed a human stamp. As everyone produced and reviewed many more PRs, swamped teams began to *"stamp every PR that directionally looks good"*. Once even the most security-minded staff saw that, the compromise became about 30% merged automatically and the rest reviewed by people, *"maybe even with a focus point of, like, what to review most."* He says quality went up and names no measure. Open source he calls *"mayhem"*: contribution rested on trust that a contributor had spent real time, and *"that contract is completely nixed"* now that an agent can open PRs to fifty projects unread. Maintainers see cases where *"there's like 100 PRs and maybe two are worth your time."* Some projects stop taking contributions or reject AI; he expects the latter to *"be steamrolled"*, though *"it's still acceptable to request that people understand what they ship."*

## A forecast: most routine changes arrive as finished pull requests (added 2026-12-22)

[[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show (Dec 2026)]] predicts that in 2027 *"more than half of routine work like upgrades, security patches, and migrations will show up as finished PRs just waiting for review,"* with the tests already run and the results attached. The same episode sets the review rule it expects: match review effort to what is at stake and judge by outcome (*"review based on outcome rather than based on process"*, Philip Kiely). A forecast from a vendor, to be checked against the measured rejection rates above; the hosts say they will grade themselves in December 2027.

## The queue for landing changes as the bottleneck (added 2026-12-24)

[[2026-12-18-naga-cherny-claude-running-agents-across-uber|Uber's CTO on the Claude channel (Dec 2026)]] places the constraint after review. CI and deployment were built over ten years for a human volume of diffs and will *"not … scale for the volume of agentic"* ones; people resolving CI conflicts and errors by hand is *"just not going to be scalable."* The queue for landing changes and getting them *"safely to production"* is *"the biggest bottleneck."* The interviewer, [[Boris Cherny]], cites 65,000 diffs a week, 90% of them seen by an AI reviewer. Asked about guardrails, Naga names Uber's strict deployment process and nothing specific to agents. A second agent flow starts from bug reports: one agent reproduces the bug from logs, and *Minion*, Uber's coding agent, sends an engineer the fix. No merge, rejection or defect rates are given.
