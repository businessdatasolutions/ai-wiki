---
type: source
kind: video
title: "How to define software factories as code"
author: ["Warp"]
publisher: "Warp (YouTube channel); product video introducing Factory Blueprints in Warp Factories, presented by a Warp team member who is not named in the video or its description"
url: "https://www.youtube.com/watch?v=PV7m8p-fsxc"
date_published: 2026-12-01
date_ingested: 2026-12-12
length: "~4:19 minutes (transcript ~30 lines + 5 stills; probably the human-written English track, 7 chapters)"
raw: "../../raw/videos/how-to-define-software-factories-as-code.md"
stills: "../../raw/videos/how-to-define-software-factories-as-code.stills.md"
tags: [warp, warp-factories, factory-blueprints, software-factory, factory-as-code, yaml, version-control, stages, transitions, gates, human-review-gate, workers, agent-sandboxes, context-window, foreman-agent, research-agent, task-worker, qa-agent, triage, spec-stage, security-check, linear, jira, slack, github, product-demo, science-technology]
dynamic_capabilities:
  - digital-transforming/redesigning-internal-structures
relationships:
  - type: depends-on
    target: 2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory
    via: "A follow-up on the same channel. The Blueprint is a file format for the 'Factories-as-code' layer (Factory.yaml, agent definitions) of the factories stack Lloyd showed, and its example factory runs the triage, spec, implement and review stages he listed. The same company describing its own product, with a different presenter."
    confidence: 0.75
  - type: supports
    target: 2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows
    via: "Shared topic: a software factory's workflow declared in a file kept in the repository, with agents running in sandboxes and human sign-off points written into the definition. GitHub Agentic Workflows compiles markdown into GitHub Actions; Warp's Blueprint declares stages, transitions and workers in YAML."
    confidence: 0.6
---

# Warp: Factory Blueprints, software factories defined as code

> Factory Blueprints let you define software factories as code. You set the stages, the worker for each stage, and the human gates, and agents decide how work moves between them.
>
> Links: Docs, docs.warp.dev/factories/blueprints/ · Get started with Warp Factories, warp.dev/get-started · Build your first factory with our step-by-step course, warp.dev/learn.
>
> *— Channel description, Warp (abridged: timestamps omitted)*

## TL;DR

A 4-minute product video on the [[Warp]] channel, published 1 December 2026. It introduces **Factory Blueprints**, *"a new format to define software factories as code,"* now part of [[Warp Factories]]. It follows [[2026-11-02-holmes-warp-agentic-self-improvement-loop|Holmes's talk]] by four weeks and [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd's]] by six, and shows a file format for the *factories-as-code* layer Lloyd named. Four points:

1. **A blueprint is a diagram and a YAML file of the same thing.** Stages of work (triage, spec, implement, review), transitions between them with a plain-language condition on each, and *gates* where the agent waits for a person. The file is version-controlled and *"accessible to both developers and agents."*
2. **The agent chooses the path.** At each fork the agent reads the conditions and decides which stage comes next, and it can *"even skip over stages based on human instruction."* The presenter calls this *"less rigid than other automation systems you've tried."*
3. **Each stage is bound to a worker, an agent sandbox with its own permissions and context window.** Warp's own factory runs a foreman, a researcher and a task worker. Splitting work across sandboxes or combining it is framed as a trade-off between *"latency, cost, and quality."*
4. **Start with no stages and add them later.** *"You can start from a factory with zero stages, and let the agent decide how it orchestrates everything,"* then encode stages *"as you find the patterns you like,"* for predictability and measurement.

## Who presents

The presenter is not named anywhere the wiki can check: not in the transcript, the channel description, an on-screen caption or the closing card, which shows only warp.dev. He speaks for the company (*"the software factory that we use on our team to build Warp Factories itself"*). The wiki does not identify people from their appearance, so he stays unnamed here.

## The argument, in the video's order

### Stages, transitions and gates ([0:23](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=23s)–[1:22](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=82s))

The first example is a small factory (still 1). The diagram shows how *"work is going to flow through our software factory,"* and the YAML file defines *"each of those stages as code."* Because both are version-controlled, developers and agents can *"try different factory configurations, measure quality, and improve it over time."* At the triage stage the agent researches the issue and picks one of three paths: implement now, work *"with a human on a spec"* for a deeper feature, or hand it back to the user *"as a simple conversation"* when there is no work to do. Gates are where *"the agent can block a task waiting for human judgment."* In spec writing, *"it will cycle with you until you reach consensus on how a feature should get built."*

### The same thing in YAML ([1:22](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=82s)–[1:48](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=108s))

Stages sit at the top level of the file, the starting point at the top, and transitions in a `to` field, with *"conditions for each of those decision points to let the agent decide which path to go down"* (still 2). The conditions are sentences, not expressions: the triage stage moves to `implement` *"when: The goal is a change, and no spec is needed."*

### Workers and sandboxes ([1:48](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=108s)–[3:17](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=197s))

The second example is *"the software factory that we use on our team to build Warp Factories itself"* (still 5). Work enters from Linear and Jira and from *"multiplayer conversations on Slack."* A **foreman** agent *"at the front door"* works with the user in its own sandbox. It hands off to a **research** agent, *"which has its own sandbox and set of permissions to investigate the issue before working."* That agent hands off to a **task worker**, which *"accomplishes most of the heavy lifting,"* with *"all of the stages from triage to spec to security checks and review handled inside of that context window"* (still 4). The work then returns to the foreman. In the file, a stage is bound to its agent with a `worker:` key (still 3). Splitting or merging sandboxes is a choice between *"latency, cost, and quality."* He adds: *"We also give you tools to measure and benchmark these factories, to test out different configurations and see what works best."* The video does not show those tools.

### Following work through the factory ([3:17](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=197s)–[3:47](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=227s))

The blueprint view doubles as a live view of the work in it. Clicking an issue opens the agent's conversation, *"with an opportunity to respond to the agent if it's blocked on human decisions."* On screen the agent asks the person to pick between two scopes for a change (still 4). One factory can hold several graphs: beside the coding agent, Warp runs *"a separate QA agent that we use for reviewing work,"* with its own stages ending in a QA report.

### Building your own blueprint ([3:47](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=227s)–end)

Start with zero stages and let the agent orchestrate. Then *"over time, as you find the patterns you like, you can start encoding stages like triage, implementation, and research, to get more predictability in your system to measure and improve it."*

## Where the narration and the screen differ

- **Which stage the issue is in.** At [3:21](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=201s) the narration says the issue is *"currently at the spec writing phase."* The view at 3:27 (still 4) shows one run at triage, with a marker, and none at spec.
- **The work stage's sub-stages.** The narration names triage, spec, security checks and review inside the task worker. The diagram has six: triage, design-exploration, spec, implement, security-check and review.
- **What is claimed but not shown.** No latency, cost, quality or benchmark figure appears in the video, and neither do the measuring tools.

## Transcript provenance

From the transcript panel, 30 lines with the video's seven chapters. The video lists a human-written English track and an auto-generated one, and the panel does not say which it served. The text is punctuated and spells the product names correctly (*Factory Blueprints*, *Warp Factories*, *Linear*, *Jira*), so it is probably the human-written track. The first line of the chapter *Assigning stages to workers* (2:42) falls at 2:38, in the chapter before.

## Visual canon

Stills were picked by hand, because Gemini returned HTTP 402 (prepaid credits used up). The orchestrator sampled one frame every 2 seconds (129 frames, merged into 67 tiles) and cut five stills at up to 1080p. All five are published, because each shows the stage graph, the stage definitions or the point where a person is pulled in, which the narration only describes.

### 1 · A small factory's blueprint

![[assets/2026-12-01-warp-factory-blueprints-software-factories-as-code/01-00m27-markdown-app-factory-blueprint.webp|Markdown App Factory blueprint with six stages and eight transitions]]

*Still at [0:27](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=27s) from Warp, "How to define software factories as code".*

**Markdown App Factory > Blueprint**, diagram view. Six stages, each with a run counter (all *0 runs*):

| Stage | Orchestrated by |
| --- | --- |
| Start | foreman |
| triage | builder |
| spec | builder |
| implement | builder |
| handoff | foreman |
| End | — |

Eight transitions in the Overview panel: Start → triage; triage → spec; triage → implement; triage → handoff; spec → implement; spec → spec; implement → handoff; handoff → End. A GitHub icon sits on the handoff → End edge. A *Workers* heading begins below the list, cut off.

*Still vs. transcript:* the narration describes the triage fork and the spec loop. The diagram shows them as edges, including spec looping back to itself, and shows that the stages are split between two agents, a foreman at the two ends and a builder in the middle.

### 2 · The same blueprint as YAML

![[assets/2026-12-01-warp-factory-blueprints-software-factories-as-code/02-00m40-blueprint-as-yaml.webp|The same blueprint as a YAML file, triage and spec stages]]

*Still at [0:40](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=40s) from Warp, "How to define software factories as code".*

Code view, marked *Read-only*, lines 17–52. The header pins `blueprint:` → `stages:` → `triage:` (lines 17, 21, 22); line 23 is hidden behind it, and the cursor covers part of lines 34–35.

```yaml
blueprint:
  stages:
    triage:
      inputs: |-
        request: the requester's ask in its exact words, with links and attachments.
      outputs: |-
        goal: answer, change, or unclear.
        issue: the issue URL, or the decision that the work needs no issue.
        complexity: the assessed size, and any behavior choices left open.
        spec: whether a spec is needed, and why.
      prompt:
        file: stages/triage.md
      to:
        - stage: spe[c]
          when: A sp[ec] is needed, or the requester asked for one.
        - stage: implement
          when: The goal is a change, and no spec is needed.
        - stage: handoff
          when: Otherwise. The request was answer-only, or is unclear and waiting on the requester.
    spec:
      worker: builder
      inputs: |-
        request: the requester's ask in its exact words, with links and attachments.
      outputs: |-
        spec_pr: the draft pull request holding the committed spec.
        decisions: the choices the requester made, and the assumptions recorded.
      prompt:
        file: stages/spec.md
      to:
        - stage: implement
          when: The requester approved the spec.
        - stage: spec   # line 52, partly visible
```

*Still vs. transcript:* the narration says each decision point has *"conditions."* The file shows that they are plain sentences for the agent to judge. Each stage's instructions sit in a separate markdown prompt file, and the spec stage's output is a draft pull request, with implementation waiting until *"the requester approved the spec."*

### 3 · factory.yaml in a git repository

![[assets/2026-12-01-warp-factory-blueprints-software-factories-as-code/03-02m48-factory-yaml-in-git.webp|factory.yaml of the eng-factory-slim factory in a GitHub repository]]

*Still at [2:48](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=168s) from Warp, "How to define software factories as code".*

GitHub file view, `factory-dev / eng-factory-slim / factory.yaml` at commit `3be27cb`, lines 191–216, with the `work:` stage selected. Long lines are cut off at the right edge (marked …).

- **End of the `research` stage:** input `context: Relevant links, prior findings, and requester identity.` Outputs `outcome: one of answered or needs_worker.` and `answer: The cited findings and open uncertainties.` Prompt `stages/research.md`. Transitions: to `work` *"when: outcome is needs_worker; the question requires a change, a…"*; to `end` *"when: outcome is answered; deliver the cited answer to the user…"*
- **The `work` stage:** `description: Carry out the requested work and deliver the result.` and `worker: task-worker`. Inputs: `request` (*"The user's exact request or bounded automation authorizat…"*), `ownership` (*"Persistent conversation, scope, branch/PR and explicit…"*), `decisions` (*"Already-resolved goal, approach, design, spec approval…"*), `artifacts` (*"Existing findings, issue, spec, PR, review threads, val…"*). Outputs: `result: one of answered, declined, or pr_delivered.`, `artifacts` (*"Issue/spec/PR references, checks, remaining human decis…"*), `security` (*"Security-check status for each delivered PR (not trigger…"*), `qa_coverage` (*"UI/UX regression assessment from regression-qa-covera…"*), `ownership` (*"Retained conversation, branch, issue coverage and decis…"*). Line 216 opens `start:`.
- **Symbol panel:** *31 References* to `work`, including line 225: *"when: Trivial work or an adopted work … item skips triage"*.

*Still vs. transcript:* the narration says stages are *"bound to what's called a worker."* The file shows the binding (`worker: task-worker`), a research stage that can end the run with a cited answer instead of passing work on, and a work stage whose outputs include a security-check status and a QA assessment for each delivered PR.

### 4 · The nested work stage, and the agent asking a person to choose

![[assets/2026-12-01-warp-factory-blueprints-software-factories-as-code/04-03m27-nested-work-stage-and-agent-question.webp|The work stage with six nested stages, and an agent asking which scope to take]]

*Still at [3:27](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=207s) from Warp, "How to define software factories as code".*

**Left:** the `work` stage expanded, *6 nested stages*, *Orchestrated by task-worker*: Start → triage (*1 run*, with a marker) → design-exploration → spec → implement ↔ security-check → review → End; the other counters read *0 runs*. Further edges loop back between the stages. The research stage sits above it, and a GitHub icon on an edge at the lower left.

**Right:** a run's conversation, titled *Tag Benchmark PR…*. The agent writes: *"Yes—you're right. Exact commit SHAs already flow through to checkout preparation. My earlier framing was too broad; we should reuse that. Pinning controls which code a trial starts from, not what it publishes. The current primary-repo path removes origins and forbids pushes/PRs. Enabling publication means changing those restrictions, not inventing SHA pinning. A frozen PR comparison base is a separate choice. So decision 1 is narrower: **A:** Mark/exclude artifacts only—smaller, but primary-repo writes remain disabled. **B:** Also enable those writes using existing SHA pinning—useful end to end, but expands the publication changes. Which scope do you want?"* Below it, an empty *Follow up* box.

*Still vs. transcript:* the narration says a person can respond *"if it's blocked on human decisions."* The still shows what such a decision looks like: the agent accepts a correction, narrows the choice to two scopes with their costs, and leaves the choice to the person.

### 5 · A 19-stage engineering factory, with one item waiting on a person

![[assets/2026-12-01-warp-factory-blueprints-software-factories-as-code/05-03m56-eng-factory-stages-and-human-review.webp|The eng-factory-slim blueprint, with one item flagged for human review]]

*Still at [3:56](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=236s) from Warp, "How to define software factories as code".*

**eng-factory-slim > Blueprint.** Three intake icons (Jira, Linear, Slack) feed **Start** (*3 runs*, *Orchestrated by foreman*), which leads to **research** (*0 runs*, *Orchestrated by researcher*), then to **work** (*6 nested stages*, with triage at *1 run*). The Overview counts **19 stages**. Visible in its list: Start, research, work (Start, triage, design-exploration, spec, implement, security-check, review, End), and qa (Start, qa-plan, qa-missions, qa-assess); the list is cut off below. A banner at the bottom left reads **1 requires human review**.

*Still vs. transcript:* the narration names the intake points and the QA graph. The still shows the full factory in one view, the three agents that orchestrate it, and that the waiting human decision is surfaced as a notice on the factory itself.

## Dynamic-capabilities reading

- **`digital-transforming/redesigning-internal-structures`**: designing team-based structures, here for work done by agents. A blueprint writes down which stages a team's software work passes through, which agent worker owns each stage, and where a person must sign off. The example is the factory Warp's own team uses. The *start with zero stages* advice treats that structure as something to discover from practice and then fix in the file.

## Linked entities and concepts

- [[Warp]]: channel and vendor.
- [[Warp Factories]]: the product Blueprints are part of (entity page proposed in this ingest).
- [[GitHub]]: where the example factory's `factory.yaml` is kept; the GitHub icon marks the hand-off edge.
- [[agentic-engineering]]: the factory's process defined as a file that developers and agents both edit.
- [[spec-driven-development]]: the spec as a gated stage whose output is a draft pull request, with implementation waiting for approval.
- [[agent-oversight-and-delegation]]: human gates declared in the definition, and the agent asking a person to choose.
- [[agent-fleet-management]]: several agents, each in its own sandbox, with a live view of where work sits.
- [[agent-harness]]: a worker as a sandbox with its own permissions and context window.
- [[dynamic-capabilities]]: the cell tagged above.

**Dangling**: none. The presenter is unnamed; Linear, Jira and Slack appear only as intake icons.

## Related sources

- [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd (Warp), what it takes to build a software factory]]: the talk this video follows (`depends-on`). Lloyd argued for factories *"defined in code"* and listed *Factory.yaml* in the bottom layer of his factories stack; this video shows that file's format.
- [[2026-11-23-de-halleux-github-universe-factory-mindset-agentic-workflows|de Halleux et al. (GitHub Universe), the factory mindset]]: GitHub Agentic Workflows declares an agent workflow in markdown in the repository and compiles it into GitHub Actions, with sandboxed agents and human sign-off before writes. Here the workflow is declared in YAML, as stages bound to agent workers.
- [[2026-11-02-holmes-warp-agentic-self-improvement-loop|Holmes (Warp), an agentic self-improvement loop]]: the same channel's talk on scoring a factory's runs and letting an agent propose changes to it. Lloyd's talk is the parent of both; no typed edge between the two follow-ups.

## What was actually ingested

The full video (4:19, `length_seconds: 259`), its transcript and all five candidate stills, each checked against its pixels. **Not read:** the Blueprints documentation (docs.warp.dev/factories/blueprints/), the `eng-factory-slim` repository beyond the 26 lines on screen, the prompt files the stages point to, and the measuring and benchmarking tools the narration mentions.

## Scope and reliability

A vendor's product announcement, with a call to try the product. It shows the format and two factories but gives no figures: no latency, cost or quality numbers, and no results from the benchmarking tools it mentions. The YAML on screen can be checked against itself and against the diagram, and they agree. Whether agents follow the plain-language conditions reliably is not shown.
