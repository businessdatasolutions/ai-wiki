---
type: entity
kind: product
aliases: ["Warp Factories", "Warp Factory", "Factory Blueprints"]
tags: [warp-factories, warp, software-factory, factory-as-code, factory-blueprints, cloud-agents, sandboxing, foreman-agent, scoring, self-improvement, skill-doctor, human-review-gate, vendor]
affiliation: "Warp"
confidence: 0.75
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 3
relationships:
  - type: part-of
    target: Warp
    via: "Warp's cloud product for running coding agents as a software factory"
---

# Warp Factories

**Warp Factories** is [[Warp]]'s cloud product for running coding agents as a *software factory*. Work comes in from Slack, Linear, Jira or GitHub. Agents in sandboxes triage it, write a spec, implement, review and verify it, and people are pulled in at review points. The factory itself is defined in files kept under version control. All three sources are Warp's own talks and demos on its YouTube channel.

Promoted to an entity page on 12 December 2026, when it became the subject of a third Warp source page; the first two listed it as dangling.

## Appears in this wiki via

- [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory]]: *What it takes to build a software factory* (19 Oct 2026). Zach Lloyd introduces the product and the case for factories as open infrastructure *"defined in code,"* with a *factories stack* whose bottom layer is *Factories-as-code* (Factory.yaml, agent and automation definitions). Warp's own figures: cost per pull request from about $55 to about $15 in six weeks.
- [[2026-11-02-holmes-warp-agentic-self-improvement-loop]]: *How to build an agentic self improvement loop* (2 Nov 2026). Benjamin Holmes shows the team-wide features: stored conversations, rubric scoring of runs, and a self-improvement inbox where an agent proposes skill changes for a person to approve.
- [[2026-12-01-warp-factory-blueprints-software-factories-as-code]]: *How to define software factories as code* (1 Dec 2026). **Factory Blueprints**, the format for that definition: a diagram and a YAML file of stages, plain-language transitions, human gates, and a `worker` binding each stage to an agent sandbox. Shown on Warp's own `eng-factory-slim` factory (foreman, researcher, task worker, a separate QA graph).

## Reading these sources

The product is described only by its maker, in talks that end with an invitation to try it. The formats on screen (the YAML, the stage graphs) can be checked against each other. The performance figures are Warp's own.
