---
type: source
kind: video
title: "The factory mindset: Agentic workflows in production"
author: ["GitHub"]
publisher: "GitHub (YouTube); GitHub Universe 2026 session; speakers Peli de Halleux (GitHub Next, Microsoft), Tim Mason (Marks and Spencer), Paul Snider (Provation / Fortive)"
url: "https://www.youtube.com/watch?v=TYhsC-S-Fx0"
date_published: 2026-11-23
date_ingested: 2026-12-04
length: "~32:15 minutes (transcript ~226 lines + 18 stills; auto-generated (ASR) text, names corrected in quotes; 7 chapters)"
raw: "../../raw/videos/the-factory-mindset-agentic-workflows-in-production.md"
stills: "../../raw/videos/the-factory-mindset-agentic-workflows-in-production.stills.md"
tags: [github-universe-2026, github-agentic-workflows, gh-aw, github-next, github-actions, github-copilot, copilot-coding-agent, peli-de-halleux, tim-mason, paul-snider, marks-and-spencer, provation, fortive, software-factory, factory-mindset, toil, pr-review-loop, sous-chef, finisher, ci-doctor, daily-improvers, central-agentic-ops, control-plane, safe-outputs, sandbox, opentelemetry, usage-based-billing, regulated-healthcare, evidence-by-design, human-review-gate, developer-harness, mcp]
dynamic_capabilities:
  - digital-transforming/redesigning-internal-structures
  - digital-transforming/improving-digital-maturity
  - digital-seizing/strategic-agility
roles: [cto, cio, tech-lead, transformation-lead]
relationships:
  - type: supports
    target: 2026-10-23-grinberg-gill-claude-factory-autonomous-software
    via: "Shared topic: software built by agents that open and fix their own pull requests, with less human attention per change. Factory's Droids and its 'dark factory'; GitHub Agentic Workflows' agent-started pull requests."
  - type: supports
    target: 2026-11-23-google-cloud-tech-why-agent-demos-break-in-production
    via: "Shared topic: the controls around a coding-agent loop in production: deterministic gates, independent reviewer agents, and measurement."
  - type: supports
    target: 2025-12-22-randell-gousset-microsoft-agentic-devops-in-real-life
    via: "Shared topic: GitHub Copilot's coding agent assigned to issues, opening pull requests for human review. Gousset demos the feature; de Halleux's factory starts from it."
---

# de Halleux, Mason & Snider — The factory mindset: agentic workflows in production (GitHub Universe, Nov 2026)

> A factory isn't defined by what it produces, but by the process that produces it. In this GitHub Universe 2026 session, Peli de Halleux (GitHub Next, Microsoft), Tim Mason (Marks and Spencer), and Paul Snider (Provation / Fortive) demonstrate how to build an agentic software factory using GitHub Actions and GitHub Copilot. See how a team of five engineers ships 460 pull requests a week, how Marks & Spencer fixed 77 issues in a single day with autonomous workflows, and how Provation runs auditable AI agents in regulated healthcare. Learn the architecture, governance, and central control planes required to deploy agents safely across your organization.
>
> Speakers:
> Peli de Halleux, Agentic Engineer, GitHub Next, Microsoft
> Tim Mason, Principal Engineer, Marks and Spencer
> Paul Snider, CTO, Provation/Fortive
>
> — channel description, GitHub (chapter list and links omitted)

**Transcript quality.** The video lists a human-written en-US track, but the text the transcript panel served is speech-recognition quality. Names are corrected in quotes here against the description and the lower-thirds: "Pelly Duolu", "Billy", "Pele" → Peli de Halleux; "Mark and Spencer" → Marks and Spencer; "Paul Schneider" → Paul Snider; "probation" → Provation; "Cow" → CAO; "toilet" → toil; "pairs" → PRs; "GE hospitals" → GI hospitals (slide); "M.c.p.s." → MCPs.

## TL;DR

A ~32-minute session from GitHub Universe 2026, published by **[[GitHub]]** on 23 November 2026. Three speakers each describe a "software factory" built with **GitHub Agentic Workflows** (`gh-aw`), a GitHub Next framework that runs agents inside GitHub Actions:

- **Peli de Halleux**, Agentic Engineer at GitHub Next ([[Microsoft]]), on the framework and the repository that builds it;
- **Tim Mason**, Principal Engineer at Marks and Spencer, on rolling it out across an estate of thousands of repositories through a control plane, with a live demo;
- **Paul Snider**, CTO of Provation (part of Fortive), on running it in regulated healthcare and on what usage-based billing did to it.

The description's *"team of five engineers ships 460 pull requests a week"* is not repeated in the session. The slide figures are 23k+ pull requests in the repository over about a year and a half, half started by agents (still 1).

**1. A factory in a pocket ([0:17](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=17s)–[1:58](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=118s)).** In summer 2025 de Halleux's laptop died while travelling. GitHub had just shipped assigning an issue to Copilot, which opens a pull request from the cloud. He started task one, then two, three and four while waiting; when one came back he could *"steer… merge, or… say, you derailed."* *"I have a factory in my pocket."*

**2. The role changes, not the code ([2:04](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=124s)–[3:55](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=235s)).** The Agentic Workflows repository *"builds itself and maintains itself"*: more than half its pull requests are started by agentic workflows, it *"runs on high paced, short lived, bite sized pull requests,"* and 700 issues came from users building their own factories. *"It started with a change of mindset."* *"Turning intent into code. We had agents for that. Our role was… to engineer the processes that would give us safety and trust."* See [[agentic-engineering]].

**3. The framework ([4:05](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=245s)–[4:56](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=296s)).** A workflow is markdown that declares *"your intent, but also your guardrails and your security measures."* A compiler turns it into GitHub Actions that run in GitHub's cloud or self-hosted. Inside, a sandbox gives *"zero secrets,"* egress filtering, limits on what the agent can read, and gated writes, *"without letting the agent write to the world"* (still 2).

**4. Processes, not interventions ([5:11](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=311s)–[9:12](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=552s)).**
- **Ready for review.** After the agent's first loop, parallel reviewer workflows check the PR through several lenses; a *"finisher sous chef"* applies their feedback; then the developer decides to continue, merge or give up (still 3).
- **The factory test.** *"If every pull request… requires a forensic human intervention where you drop everything and work for a few hours on it, it really means you don't trust your process."* See [[agentic-pull-requests]].
- **Daily improvers.** Technical debt, *"we call it slop today,"* gets its own process: every day agents look for one kind of slop, such as duplicate code, fix it, add tests and open *"a small, delightful pull request."*
- **Patterns as a skill.** The dozens of patterns are distilled into a skill: *"/agentic-workflows make me a factory for …"*.
- **Enterprise scale.** For *"tens of thousands of repositories"*, GitHub Next is building **central agentic ops (CAO)** to run campaigns across repositories and *"eat the maintenance toil"* (still 4). *"The factory mindset is to look at everything through the lens of a process."*

**5. Marks and Spencer: one repository, then 5,000 ([9:49](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=589s)–[13:26](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=806s)).**
- Engineers spent their days on toil: vulnerabilities, documentation, policy and standards changes. It is *"not necessarily delivering any business value,"* and *"engineers don't like toil."* The slide puts it at up to 40% of an engineer's time (still 5).
- A bug hunter, security audit, unit-test engineer and BDD test engineer were deployed into one large codebase as a proof of concept: *"in one day, 123 issues were discovered. 77 of them were solved the same day, and our test coverage rose to over 90%."* *"But this is also one repository. I now need to go and do this in another 5000."*
- Five scaling problems: **consistency** (*"Agentic workflows have no engineer, and they run with the same prompt each time"*), **cost and return** (*"AI isn't free anymore"*; action-based outcomes make ROI *"really easy to calculate"*), **governance and drift** (no thousands of stale copies; one source of truth), **safety and audit** (*"one of the safest ways to run AI within an organization"*), and **adoption friction**: *"If it's difficult to adopt. Nobody is going to use it."*

**6. The control plane ([13:30](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=810s)–[18:03](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1083s)).** Mason built the **Agentic control plane**: *"a curated catalog of approved workflows where any software engineer can connect their GitHub repository, choose their workflows, and click deploy."* The deploy arrives as a pull request (stills 7, 9). Behind the click:
- versioned updates;
- OpenTelemetry from every workflow routed back through the control plane, so failing workflows are visible and *"we can launch other agents to go and investigate,"* which he expects to lead to *"agents that improve other agents and are self-healing"*;
- per-repository configuration across many tech stacks;
- a token-exchange endpoint that returns a token scoped to the repository on demand, so engineers create no personal access tokens.

His review loop starts when a PR leaves draft: reviewers comment on tests, quality and security; a PR sous chef orchestrates the finisher, which commits fixes; the loop repeats *"until the reviewers agree"*, then adds the label *ready for human review*. *"We're handing over our pull request to the workflows… and we can walk away."* Many workflows are *"inspired by"* GitHub Next's, *"and when I say inspired, what I mean is copied"* (still 8).

**The CI doctor** is the decision he credits for scale ([16:51](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1011s)). Building and testing inside the workflows was *"too difficult"* with test containers and private Maven repositories, so the workflows do not build or run tests. They rely on each repository's existing CI to fail; a CI doctor then reads the logs and posts a diagnosis that takes priority over other work.

**7. Live demo and numbers ([18:18](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1098s)–[20:53](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1253s)).** In under 30 seconds he connects a demo repository, pre-flight checks pass, he picks a workflow and deploys; the PR carries the workflow, shared files, configuration, OpenTelemetry and token-broker injection. As of about ten days before the talk: 223+ repositories, 1,083+ deployments, 3,825 issues raised, 2,297 closed, 2,050+ pull requests opened, and 1,087+ review findings including 708 high or critical (still 10). Next is the rest of the lifecycle, product to operations, *"with MCP"* (still 11). *"Stop fixing repositories, build a factory and fix the organisation."*

**8. Provation: trust in a regulated setting ([21:52](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1312s)–[25:22](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1522s)).**
- In February 2026 *"the enterprise bar was missing. We needed something secure, trusted and governed."* Agentic Workflows let them build *"on tools, identity and controls that we already trusted."*
- *"I'm a dad first, engineer second… all three of my kids were born in systems built by me and my teams."* In healthcare, *"everything comes down to trust and quality… it determines what we can ship."* See [[ai-in-health-care]].
- Every era made one piece faster and moved the bottleneck: *"if AI is only making coding faster. We're just moving the constraint again"* (still 12). See [[micro-productivity-trap]].
- *"Everyone likes to cook. No one likes doing the dishes. Let's let AI do the dishes."* Automate the toil, keep *"judgment, creativity, collaboration with our people."* Map *"task by task, function by function"* the controls, evidence and documentation each step requires.
- Scale: 3,300+ hospitals and health systems, 50,000+ healthcare professionals, 75% of top US GI hospitals (still 13).

**9. Lift the harness ([25:28](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1528s)–[28:38](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1718s)).** Provation already had a developer [[agent-harness|harness]] with approved skills, MCPs, agents and organisational context, used beside developers. Agentic Workflows let them *"lift that same harness up… same controls, but now using automation… without creating another parallel AI stack"* (still 14). Six entry points (tickets, bug-hunter and test and security optimisations, meeting transcripts, an Azure SRE agent) feed one SDLC loop: agents triage, write requirements, design architecture, plan and write test plans, *"before we developed a single line of code."* A human signs off; Copilot codes; an automated loop reviews (21 files in the example), fixes and re-verifies *"until it's completely clean"*; the CI doctor runs; then the final human gate (stills 15, 16). See [[agent-oversight-and-delegation]].

**10. The economics ([28:50](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1730s)–[31:09](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1869s)).**
- It grew to *"71 agents, 32 trigger workflows, and six entry points, all converging on one governed process,"* from *"a developer assisted experience"* to *"an operating capability."* Meeting transcripts became proofs of concept overnight.
- *"Back to June, our industry changed. We went from seat based licensing to usage based billing."* The question became cost and value, and they could not answer it: *"We turned it off."*
- OpenTelemetry in Agentic Workflows gave cost *"workflow by workflow, agent by agent, task by task"*, with levers in model selection, context size, workflow frequency and deterministic workflows. Result: AI pipeline costs down 90% (still 17). *"But the bigger win was really just understanding the factory… similar to how you operate cloud."* See [[agent-fleet-management]].
- *"It's not about the number of pull requests… It's ultimately about customer value"*: new regions, markets, experiences and AI modalities, *"two and a half times more customer value"* than the year before (the slide's wording). No measure behind it is given.

**11. Four takeaways ([31:16](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1876s)).** Start with trust; automate your process; lift your harness; instrument before you scale (still 18). *"Turn toil into process, process into code, and ultimately code into business value."*

## Visual canon

The session was filmed in a hall with a curved LED wall. Most slides are cut from medium or wide shots with the speaker on stage; where the speaker hides part of a slide, the transcription says so. 37 frames were cut; 18 are published here.

### 1 · The AW factory in numbers

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/02-02m20-the-aw-factory-in-numbers.webp|Fast forward 1.5 year, the AW factory in numbers]]

*Still at [2:20](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=140s) from GitHub, "The factory mindset: Agentic workflows in production".*

**Fast forward 1.5 year. The AW factory**

| ~23k+ | 700+ | 6h | 100 LoC |
| --- | --- | --- | --- |
| Pull requests in github/gh-aw | Customer issues merged | Time to merge | Small |

*"50% started by humans, 50% AW."*

*Still vs. transcript:* the narration says *"more than half"* of PRs are agent-started, *"700 issues"* and *"thousands of PRs per month"*. The 23k total, the six-hour time to merge and the 100-line PR size are on the slide only.

### 2 · GitHub Agentic Workflows

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/03-04m20-github-agentic-workflows-markdown-actions-agents.webp|GitHub Agentic Workflows from markdown to Actions to sandboxed agents]]

*Still at [4:20](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=260s) from GitHub, "The factory mindset: Agentic workflows in production".*

**Markdown** (intent + guardrails) → **GitHub Actions** (run the workflow) → **Agents**, inside a *sandbox / controlled environment*.

*Still vs. transcript:* the narration spreads this over a minute (4:05–4:56); the slide is the whole architecture in three boxes.

### 3 · The Ready for Review Process

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/04-06m05-the-ready-for-review-process.webp|The Ready for Review Process with parallel reviewer agents]]

*Still at [6:05](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=365s) from GitHub, "The factory mindset: Agentic workflows in production".*

Draft PR (agent work, PR comments; *first loop*) → Ready for review → **Parallel reviewers**: Codes, Tests, Security, Maintainability, Specs → Draft PR (applies all reviews; *final agentic step*) → **Finished PR + evidence**.

*Still vs. transcript:* the narration names testing, maintenance and documentation; the slide shows five reviewer lenses and the evidence attached to the finished PR.

### 4 · Scaling up to the enterprise problems

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/07-08m19-scaling-up-to-the-enterprise-problems.webp|Scaling up to the enterprise problems with central agentic ops]]

*Still at [8:19](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=499s) from GitHub, "The factory mindset: Agentic workflows in production".*

*"Centralized campaigns. Many repositories. Less maintenance toil."* **CAO** → **Centralized campaigns** → Repo factory A / B / C → Compliance · Security · Quality.

*Still vs. transcript:* the transcript hears the acronym as "Cow"; the slide spells CAO, central agentic ops, and shows campaigns fanning out to per-repository factories.

### 5 · AI should take the toil, not the value

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/08-10m16-ai-should-take-the-toil-not-the-value.webp|AI should take the toil, not the value]]

*Still at [10:16](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=616s) from GitHub, "The factory mindset: Agentic workflows in production".*

Up to **40%** of an engineer's time goes on toil: *"Important, necessary, and not delivering new value."*

1. Vulnerabilities: patching and updating dependencies.
2. Documentation: keeping it accurate and current.
3. Policy changes: responding to organisation-wide [changes; partly hidden by the speaker].

*Still vs. transcript:* the 40% figure is not spoken, and no source is given for it.

### 6 · The workflow catalogue at Marks and Spencer

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/09-11m05-remove-the-toil-what-else-can-i-do.webp|Agentic workflows to remove the toil, with repository counts]]

*Still at [11:05](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=665s) from GitHub, "The factory mindset: Agentic workflows in production".*

| Workflow | Trigger | Repos |
| --- | --- | --- |
| Snyk Vulnerability Fixer (v0.2.7) | `/snyk-fix` | 132 |
| Semgrep Vulnerability Fixer (v0.2.8) | `/semgrep-fix` | 98 |
| Security Audit (v0.3.22) | `/security` | 55 |
| Bug Hunter (v0.1.28) | schedule | 44 |
| Unit Test Engineer (v0.1.24) | schedule | 38 |
| Daily Documentation Updater (v0.1.21) | schedule | 36 |
| BDD Test Engineer (v0.1.25) | schedule | 28 |
| M&S Tech Standards (v0.1.11) | pull_request | not shown |

Between the rows: *"But what else can I do?"*

*Still vs. transcript:* the narration names the four new workflows; the slide adds versions, triggers and how many repositories run each. The two vulnerability fixers lead.

### 7 · The vision: pick it, click deploy, under 30 seconds

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/13-14m20-vision-pick-it-click-deploy-under-30-seconds.webp|The M&S agentic control plane vision]]

*Still at [14:20](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=860s) from GitHub, "The factory mindset: Agentic workflows in production".*

1. **Catalogue**: choose a workflow, or a bundle. Curated and approved; adapted from Peli's factory, plus our own.
2. **Control plane**: one click deploys it. Orchestrates the rollout; no onboarding needed; no agentic workflow expertise.
3. **Repository**: arrives as a pull request. Reviewable and revertible. *"The data plane: where workflows run."*

Behind the click: versioned updates, pushed out automatically · telemetry via the control plane, *"no Dynatrace key in repos"* · per-repo configuration, *"one workflow, man[y …]"* (hidden by the speaker) · on-demand tokens, *"no PATs to expire."*

*Still vs. transcript:* the slide separates a control plane from a data plane and names Dynatrace as the telemetry back end; neither is spoken.

### 8 · The PR review loop and the CI doctor

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/14-18m15-approach-pr-review-loop-and-ci-doctor.webp|The M&S pull request review loop and CI doctor]]

*Still at [18:15](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1095s) from GitHub, "The factory mindset: Agentic workflows in production".*

**Reviewers** (comment through different lenses: tests · quality · security) → **PR sous chef** (picks up the comments; instructs the finisher) → **Finisher** (commits the fixes; re-triggers the reviewers). *Repeat until the reviewers agree.* → Label: **ready for human review**. **PR CI doctor**: *"Failing CI? Reads the logs and diagnoses the root cause. The loop does the fixing."*

*Still vs. transcript:* narrated in full; the diagram puts the M&S loop beside de Halleux's (still 3) in one picture.

### 9 · The control plane

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/15-18m45-control-plane-catalogue.webp|Agentic Workflows control plane workflow catalogue]]

*Still at [18:45](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1125s) from GitHub, "The factory mindset: Agentic workflows in production".*

*Agentic Workflows / Control Plane*, connected to `DigitalInnovation/universe-demo`, three pre-flight checks passed. 33 workflows. Categories: ADR Review 3, Testing 2, Code Review 1, Architecture 1, Automation 8, Documentation 2, Quality 1, PR Review 6, Triage 4, Security 4, release 1; 10 configurable. Roles: Finder 9, Refiner 3, Fixer 4, Reviewer 13, Finisher 1, Orchestrator 5. Cards include ADR Chief Architect Review, ADR Security Review, ADR Template Compliance Review, BDD Test Engineer, Bug Hunter, C4 Diagram Generator, Change Classification Assistant and Daily Documentation Updater.

*Still vs. transcript:* the narration says *"I can scroll the catalog"*; the screen shows its taxonomy by category and by agent role. Its repository counts are lower than on still 6 (Bug Hunter 5 here, 44 there); the talk does not say whether the demo instance counts a different estate.

### 10 · Where are we now?

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/18-19m55-where-are-we-now.webp|Where are we now, agentic workflows at scale at M&S]]

*Still at [19:55](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1195s) from GitHub, "The factory mindset: Agentic workflows in production".*

| Repositories | Deployments | Issues raised | Issues closed |
| --- | --- | --- | --- |
| 223+ with agentic workflows deployed | 1,083+ agentic workflow installations | 3,825 workflow-raised issues across the estate | 2,297 of those issues already closed |

**2,050+** pull requests opened from workflow-driven work · **1,087+** agent review findings, including **708** high / critical. *"Creating work. Challenging risk. At scale."*

*Still vs. transcript:* the narration rounds every figure ("over 200", "over 1000", "nearly 4000", "over 2000", "over 700").

### 11 · Beyond code

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/19-20m37-beyond-code.webp|Beyond code, the whole AI SDLC]]

*Still at [20:37](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1237s) from GitHub, "The factory mindset: Agentic workflows in production".*

Product (ideas to specifications) → Architect (cross-repo dependencies and design) → Delivery (requirements to Jira stories) → **Code (stories to code. Today.)** → Operations (incident to root cause, tests and fixes). *"Same safe foundation: sandbox · read-only permissions · safe outputs · firewall · threat detection."*

*Still vs. transcript:* the narration lists the lifecycle; the slide marks code as the only stage running today and names the five controls every stage keeps.

### 12 · Every era made a piece faster

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/24-23m25-every-era-made-a-piece-faster.webp|Every era made a piece faster and the bottleneck moved]]

*Still at [23:25](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1405s) from GitHub, "The factory mindset: Agentic workflows in production".*

*Four decades of productivity promises.* Web (distribution) → Agile (feedback) → Cloud (provisioning) → Mobile (reach) → DevOps (deployment) → AI (code). *"Pull requests wait · reviews wait · context moves · evidence is required."* *"If AI only makes coding faster, we just move the constraint again."*

*Still vs. transcript:* the narration names web and mobile; the slide gives six eras and the four places work still waits.

### 13 · Provation's reach

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/27-25m05-reach-we-have-impact-we-multiply.webp|Provation, reach we have and impact we multiply]]

*Still at [25:05](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1505s) from GitHub, "The factory mindset: Agentic workflows in production".*

**3,300+** hospitals & health systems · **50,000+** healthcare professionals · **75%** of top U.S. GI hospitals. *"We compete at global scale. We need leverage. For us, that meant building a factory."*

*Still vs. transcript:* the transcript has *"75% of the GE hospitals"*; the slide says GI (gastrointestinal), which fits Provation's endoscopy-documentation market.

### 14 · We didn't start with an agent factory

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/28-25m35-we-didnt-start-with-an-agent-factory.webp|From developer harness to agent factory]]

*Still at [25:35](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1535s) from GitHub, "The factory mindset: Agentic workflows in production".*

**Developer harness** (MCPs · skills · agents · context; approved · secure · trusted) → *gh-aw, GitHub Actions* → **Agent factory** (*"Same harness. Same controls. Now automated."*). *"[L]ift what already works. Don't create a parallel AI stack."*

*Still vs. transcript:* the narration says it; the slide makes the harness, not the model, the unit that moves from a developer's machine into automation.

### 15 · Six ways in, one governed path

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/29-26m17-six-ways-in-one-governed-path.webp|Six entry points into one governed SDLC path]]

*Still at [26:17](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1577s) from GitHub, "The factory mindset: Agentic workflows in production".*

Entry points: Ticket · Bugs · Tests · Security · Transcriptions · SRE agent → **SDLC automation**: triage → requirements → design → plan → QA → **Copilot** → **Automated PR loop**: code → security → test → review. *"Agents run the process. Humans own the decision."*

*Still vs. transcript:* the closing line is on the slide only.

### 16 · Nothing merges itself

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/32-28m45-nothing-merges-itself.webp|Nothing merges itself, merging blocked until humans approve]]

*Still at [28:45](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1725s) from GitHub, "The factory mindset: Agentic workflows in production".*

*GitHub pull request #1350 · the review loop.* *"All checks pass. Merging stays blocked until humans approve."* The screenshot: *All checks have passed (5 skipped, 13 successful)*; *Merging is blocked: at least 2 approving reviews are required by reviewers with write access*; the bypass box unticked. Steps: Intake · Review · Fix · Reverify · CI · [hidden].

*Still vs. transcript:* the narration says *"the final human review gate"*; the screenshot shows the gate is a branch rule requiring two human approvals.

### 17 · We made the factory observable

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/35-29m55-we-made-the-factory-observable.webp|We made the factory observable, about ninety percent lower pipeline cost]]

*Still at [29:55](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1795s) from GitHub, "The factory mindset: Agentic workflows in production".*

**Instrument** (OpenTelemetry) · **Understand** (workflow by workflow) · **Optimize** (model, context, frequency) · **Operate** (go / no-go decisions) → **~90%** lower AI pipeline operating cost. *The bigger win:* *"We understood the factory. Cost, quality and value became architectural feedback."*

*Still vs. transcript:* the 90% is spoken; the slide arranges the response to usage-based billing as a four-step operating loop.

### 18 · The factory mindset

![[assets/2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows/37-31m21-the-factory-mindset-takeaways.webp|The factory mindset, four takeaways]]

*Still at [31:21](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1881s) from GitHub, "The factory mindset: Agentic workflows in production".*

| Start with trust | Automate your process |
| --- | --- |
| Use what you already trust. | Make standard work executable. |
| **Lift your harness** | **Instrument before you scale** |
| Turn developer tools into automated workflows. | Know cost, quality, and value. |

*"Turn toil into process. Turn process into code."*

*Still vs. transcript:* the spoken version numbers the four takeaways inconsistently; the slide is the speakers' condensed wording.

## Dynamic-capabilities reading

- **`digital-transforming/redesigning-internal-structures`.** All three speakers move engineers from writing code to designing the processes agents run. Marks and Spencer adds a central structure, a control plane with a curated catalogue, central telemetry and token brokering, and GitHub Next is building central agentic ops for campaigns across repositories. Mason's line: *"fix the organisation."*
- **`digital-transforming/improving-digital-maturity`.** Knowledge is reused inside and across firms: workflows *"copied"* from GitHub Next, patterns distilled into a skill, one approved catalogue rolled out to 223+ repositories, and Provation's existing developer harness lifted into automation.
- **`digital-seizing/strategic-agility`.** When billing moved from seats to usage in June, Provation turned the factory off, instrumented it with OpenTelemetry, and turned it back on with costs down 90%: a redirection paced by measurement.

## Related in this wiki

- [[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Grinberg on Factory and Claude (Oct 2026)]]: an autonomous-software company on reduced oversight and a *"dark factory"* of Droids.
- [[2026-11-23-google-cloud-tech-why-agent-demos-break-in-production|Google Cloud Tech, Why agent demos break in production (Nov 2026)]]: a four-layer blueprint for the coding-agent loop (learn, guard, review, score).
- [[2025-12-22-randell-gousset-microsoft-agentic-devops-in-real-life|Randell and Gousset, Agentic DevOps in Real Life (Dec 2025)]]: the Copilot coding agent and Agent HQ, demoed by Microsoft and GitHub.
- [[2026-02-09-li-aidev-studying-ai-coding-agents-on-github|Li et al., AIDev]]: agent-authored pull requests measured across GitHub.

## Linked entities and concepts

- **Entities:** [[GitHub]] (channel; GitHub Next, Copilot, Actions), [[Microsoft]] (de Halleux's employer).
- **Concepts:** [[agentic-engineering]] (engineers design processes, agents write code), [[agentic-pull-requests]] (agent-started PRs, reviewer and finisher loops, the human gate), [[agent-fleet-management]] (a central control plane, telemetry and cost per workflow), [[agent-oversight-and-delegation]] (*"agents run the process, humans own the decision"*; two required approvals), [[agent-harness]] (lifting a developer harness into automation), [[ai-in-health-care]] (Provation's regulated setting), [[micro-productivity-trap]] (faster coding moves the constraint).
- **Dangling** (single-source mention, deferred): Peli de Halleux; Tim Mason; Paul Snider; Marks and Spencer; Provation; Fortive; GitHub Next; GitHub Agentic Workflows (`gh-aw`).

## Debates and supersession

- **Description against session.** The description's *"team of five engineers ships 460 pull requests a week"* is not said or shown in the session. The slide figure is ~23k+ PRs in the repository over about a year and a half, half started by humans.
- **Vendor stage.** This is a GitHub conference session about a GitHub framework, with two customers on stage. The M&S proof of concept is one repository on one day; Provation's 90% cost cut and *"2.5X more customer value"* come without a baseline or method.
- **What the numbers count.** M&S's 3,825 raised and 2,297 closed issues are workflow-raised: they measure work the agents found, not work the business asked for. The slide's own framing is *"Creating work. Challenging risk."*
- **Reduced oversight or human gates.** The session keeps a human at the merge (two approvals at Provation, a *ready for human review* label at M&S) while removing people from review loops and CI diagnosis. [[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Grinberg]] describes droids that would monitor, fix and deploy *"lights off"*, and says they are *"not fully there yet."* Neither source measures defects that reach production.
- **Catalogue counts differ.** The demo control plane shows lower repository counts than the M&S slide for the same workflows; the talk does not explain why.
- No supersession.

## What was actually ingested

The full transcript (226 segments, 0:00–32:06 of 32:15, seven creator chapters) and the slides. 37 stills were cut by hand because Gemini returned HTTP 402; the 18 published here were read at full resolution, as were most of the others. The [stills manifest](../../raw/videos/the-factory-mindset-agentic-workflows-in-production.stills.md) records all 37 with readings, plus the slides seen but not cut. The Agentic Workflows repository, its documentation and the `/agentic-workflows` skill were not read.
