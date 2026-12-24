---
type: source
kind: video
title: "Running agents across Uber"
author: ["Claude"]
publisher: "Claude (Anthropic's YouTube channel); series Office Hours w/ Boris Cherny"
url: "https://www.youtube.com/watch?v=H7RaHot-U7s"
date_published: 2026-12-18
date_ingested: 2026-12-24
length: "~11:47 minutes (transcript ~100 lines; human-curated English captions; no stills, an interview with no slides)"
raw: "../../raw/videos/running-agents-across-uber.md"
tags: [claude, anthropic, office-hours, boris-cherny, praveen-neppalli-naga, uber, cto, token-budget, spend-tiers, model-routing, prompt-caching, context-window, context-graph, ai-code-review, ci-bottleneck, submit-queue, minion, bug-reproduction, tiger-team, decision-making, top-down-mandates, coaching, hackathons, ai-first-engineers, finance-automation, internal-benchmarks, customer-interview]
dynamic_capabilities:
  - digital-transforming/redesigning-internal-structures
  - digital-transforming/improving-digital-maturity
  - digital-seizing/balancing-digital-portfolios
  - strategic-renewal/organizational-culture
relationships:
  - type: supports
    target: 2026-10-20-hamalainen-lala-takkar-mckinsey-economics-of-enterprise-ai
    via: "Shared topic: AI spend outrunning a budget, and making it visible before controlling it. McKinsey from its clients' side (visibility first, then one control plane); Naga from inside Uber (spend tiers to see 'who's spending what', then routing and caching)."
  - type: supports
    target: 2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory
    via: "Shared topic: a company's own benchmark as the basis for model routing. Lloyd replays Warp's recorded tasks against models; Naga names a code-review benchmark at Uber that every new model is tested on."
  - type: supports
    target: 2026-10-24-skidmore-cloudflare-connect-build-not-buy
    via: "Shared topic: an AI reviewer across a whole company's code changes. Cloudflare with seven months of telemetry; Uber with one figure, stated by the interviewer (90% of 65,000 diffs a week)."
  - type: supports
    target: 2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software
    via: "Shared topic: what happens after agents write the code, when change volume exceeds what people can handle. Lesse on a review classifier and agents that fix red CI at Anthropic; Naga on CI and the landing queue at Uber."
  - type: supports
    target: 2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart
    via: "Shared topic: AI use spreading inside a firm through colleagues. Lenk measures the effect of a team's first heavy user; Naga describes putting the best engineers on coaching, and hackathons."
  - type: supports
    target: 2026-10-28-hack-klein-browserbase-navigators-clickup-why-agents-keep-failing
    via: "Shared topic: a context graph over a firm's own data so that agents find what they need faster and more cheaply. Hack sells one; Naga describes one built in-house. Neither gives a measurement."
---

# Naga and Cherny (Claude) — running agents across Uber

> Uber ships 65,000 diffs a week, and an AI reviewer sees 90% of them. CTO Praveen Neppalli Naga tells Boris Cherny how Uber got there: it started with a few small experiments, had its best engineers coach others, and matched each task to the right Claude model.
>
> (The channel's description; chapter list omitted.)

## TL;DR

A 12-minute interview on the **Claude** channel, published 18 December 2026, in a series titled *Office Hours w/ Boris Cherny*. **[[Boris Cherny]]** (captioned *Head of Claude Code, [[Anthropic]]*) asks the questions; **Praveen Neppalli Naga** (captioned *CTO, Uber*) answers.

1. **The budget that ran out in April.** Cherny: *"you burned through the budget by April."* Naga: *"we blew the budget that we set for non-agentic"*, *"more of IDE-based AI. Our budget did not include this new way of working"* ([4:49](https://www.youtube.com/watch?v=H7RaHot-U7s&t=289s)). Uber's answer was tiers, routing, caching and context-window settings. *"Our usage is still going up, but kind of spend stabilized"* ([5:48](https://www.youtube.com/watch?v=H7RaHot-U7s&t=348s)).
2. **The bottleneck moved to landing code.** CI and deployment were built over ten years for *"our human volume"* of diffs and are *"not going to scale for the volume of agentic"* ones ([6:47](https://www.youtube.com/watch?v=H7RaHot-U7s&t=407s)).
3. **"You guys need to adopt AI" did not work.** *"What do you even mean by that? It doesn't work, because people are confused"* ([8:10](https://www.youtube.com/watch?v=H7RaHot-U7s&t=490s)). Coaching by the best engineers and hackathons came instead.
4. **Outside engineering, start from the workflow.** An AI-first engineer is paired with a functional expert. A weekly finance task went from about 15 hours to about 30 minutes, as an experiment ([0:51](https://www.youtube.com/watch?v=H7RaHot-U7s&t=51s)).
5. **A context graph** lets agents work *"really fast with less tokens"* and is *"becoming our core entity"* ([1:45](https://www.youtube.com/watch?v=H7RaHot-U7s&t=105s)).
6. **Faster building needs faster deciding.** A tiger team with a two-day decision rule finished a product that touched four organisations in a month ([3:55](https://www.youtube.com/watch?v=H7RaHot-U7s&t=235s)).
7. **An agent that reproduces and fixes bugs.** It gathers the logs, reproduces the bug, and **Minion**, Uber's coding agent, sends an engineer the fix ([9:44](https://www.youtube.com/watch?v=H7RaHot-U7s&t=584s)).

## Key claims

### The budget, and what replaced it

Press headlines shown on slides elsewhere in this wiki say Uber used up its whole 2026 AI budget in four months: *Fortune* on [[2026-10-05-chase-langchain-interrupt-nyc-opening-keynote|Chase's keynote]] (also quoted on [[open-source-ai]]) and *Forbes* on [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd's talk]]. [[2026-05-22-everitt-jetbrains-deeplearningai-ai-dev-26-sf-shift-to-agentic-engineering|Everitt]] says *"three months."* Naga's account is narrower: the budget that ran out had been set for non-agentic, IDE-based AI, before agentic coding was planned for. The wiki has not read the articles, and Naga gives no amounts.

What Uber did next, *"converting this to an engineering problem"*:

- **Spend tiers, not caps.** *"People are misunderstood as spend caps. There's no cap, it's tiers, because we just wanted to see who's spending what."* Heavy spenders are asked what they do, *"like maybe we should learn from you also"* ([5:25](https://www.youtube.com/watch?v=H7RaHot-U7s&t=325s)).
- **Efficiency levers.** *"Right model routing, and caching, and right context window setting."* Cherny gives the routing in his employer's models: *"some problems need Fable, some can get away with Opus, some can get away with Haiku."* Naga agrees ([6:21](https://www.youtube.com/watch?v=H7RaHot-U7s&t=381s)).
- **Own benchmarks.** Uber has *"the right benchmarks of code review, so any new model comes in, we are able to test it, and that's where you can do the right model routing"* ([6:32](https://www.youtube.com/watch?v=H7RaHot-U7s&t=392s)).
- **Access stays.** *"I would not work for a company that doesn't give me access to the right tools, but that doesn't mean that sky's the limit"* ([5:03](https://www.youtube.com/watch?v=H7RaHot-U7s&t=303s)).

### CI, the queue and the reviewer

Leaving CI conflicts and errors to people is *"just not going to be scalable"*; the systems have to heal themselves. *"A lot of bottlenecks"* already sit in the queue for landing changes (the caption reads *"summit queue"*, probably *submit queue*) and in getting diffs *"safely to production"*: *"that's been the biggest bottleneck"* ([7:07](https://www.youtube.com/watch?v=H7RaHot-U7s&t=427s)).

Cherny then cites *"a stat that an AI reviewer sees 90% of your 65,000 diffs every week"* and asks about guardrails. Naga points to Uber's *"very strict process of deployment"* and ten years of investment in it, because an outage has *"human, people impact"*. No guardrail specific to agents is named ([7:30](https://www.youtube.com/watch?v=H7RaHot-U7s&t=450s)).

### Adoption: coaching, hackathons, results that spread

- Naga put *"my best couple of engineers on this to help coach"*, and engineers *"at the lowest level"* came into view because they had worked out things others wanted to learn ([8:29](https://www.youtube.com/watch?v=H7RaHot-U7s&t=509s)).
- Uber's own AI assistant, which uses the context graph and also serves non-engineers, was *"built by some engineers in a hackathon in India"* and is now the company's biggest ([8:58](https://www.youtube.com/watch?v=H7RaHot-U7s&t=538s)).
- **The tiger team.** Four organisations, one war room, and a rule: stuck on a decision, *"second day you need to come to me directly, I'll make the decision for you."* The team struggled with the mode at first, shipped after a month, and other teams then became interested: *"it kind of catches fire"* ([4:04](https://www.youtube.com/watch?v=H7RaHot-U7s&t=244s)).
- *"You cannot have fear, fear doesn't bring good work"* ([10:39](https://www.youtube.com/watch?v=H7RaHot-U7s&t=639s)).

### Beyond engineering

*"Let's just not slap AI into everybody … We should understand a workflow."* The worked example is how capital is allocated across cities each week. Uber picked *"three or four"* such workflows; *"now productionizing and scaling it is the question"* ([0:51](https://www.youtube.com/watch?v=H7RaHot-U7s&t=51s)). Naga's advice to other CTOs is to help the whole company into this way of working, not only engineering ([10:48](https://www.youtube.com/watch?v=H7RaHot-U7s&t=648s)).

### The context graph

Without it, an agent *"has to go figure out where the data is, and do a lot of work."* Asked for the most surprising thing in it, Naga names GPS location, Uber's highest-volume data, which flows *"like a blood across everywhere"* into routing, pricing and matching. Seeing that shows where cost can be cut ([2:13](https://www.youtube.com/watch?v=H7RaHot-U7s&t=133s)).

### Bugs that could not be reproduced

The Rider app differs by region, so *"I can't repro that bug in San Francisco"* and many people worked on such bugs. An agent now collects the data, logs and analytics from when the bug was filed and reproduces it; Minion plans and codes the fix and sends the diff to an engineer. Naga has fixed one this way and told the CEO to try it. *"We were thinking of engineers coding, but here, quality of app is going up"* ([9:16](https://www.youtube.com/watch?v=H7RaHot-U7s&t=556s)).

## Related in this wiki

- **AI spend.** [[2026-10-20-hamalainen-lala-takkar-mckinsey-economics-of-enterprise-ai|McKinsey's Explainer on AI costs]] covers the same sequence, visibility and then control, with a bank as its example. [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd (Warp)]] shows a cost-against-correctness benchmark on a company's own tasks.
- **Agent-written changes at volume.** [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare)]] gives telemetry for a company-wide AI reviewer. [[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse (Anthropic)]] describes a classifier that decides whether a person must look, and agents that fix red CI.
- **How use spreads.** [[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Lenk (Instacart Economics)]] measures what a team's first heavy user does to colleagues' use.
- **Mandates.** [[2026-10-20-pettit-eidelman-galloway-google-cloud-security-review-with-agents|Eidelman (Google Cloud)]] says moving security work earlier succeeded where there was *"a top down mandate"*. That concerns security practice, not AI use.
- **Context graphs.** [[2026-10-28-hack-klein-browserbase-navigators-clickup-why-agents-keep-failing|Hack (ClickUp)]] describes a graph over a firm's chats, tasks and documents.

## Linked entities and concepts

- **Entities:** [[Boris Cherny]] (interviewer), [[Claude Code]] (the product Cherny heads; Naga does not name it), [[Anthropic]] (the channel's owner).
- **Concepts:** [[enterprise-ai-adoption]] (mandates, coaching, spend tiers); [[agentic-pull-requests]] (CI and the landing queue); [[knowledge-graphs]] (the context graph); [[ai-benchmarks]] (a code-review benchmark for routing); [[forward-deployed-engineering]] (the same pairing, inside one company).
- **Dangling** (single-source mention, deferred): Praveen Neppalli Naga (interviewee; not an `author:`), Uber (the subject here, a passing mention on other pages), Minion.

## Dynamic-capabilities reading

- **`digital-transforming/redesigning-internal-structures`**: the tiger team across four organisations with a two-day decision rule, and AI-first engineers placed beside functional experts.
- **`digital-transforming/improving-digital-maturity`**: coaching by the best engineers, hackathons, an internal assistant and a context graph as shared infrastructure.
- **`digital-seizing/balancing-digital-portfolios`**: spend tiers and model routing to keep wide access within a budget.
- **`strategic-renewal/organizational-culture`**: no mandate, no fear, and results that make other teams want to work the same way.

## Source quality

- **A vendor interviewing its customer.** Anthropic's head of Claude Code asks the questions on Anthropic's channel, and the talk is edited to under 12 minutes. The questions do not test the claims.
- **Self-reported figures without method.** 15 hours to 30 minutes, one month for the tiger team, spend *"kind of"* stabilised. The 65,000 diffs and 90% come from the interviewer and the channel description; Naga does not dispute them.
- **Captions.** A human-curated English track, with slips left as they are in the raw file and listed in its `notes:`. *"Non-agentic QF"* is unclear and is trimmed in the quote above.

## What was ingested

The full transcript (11:47, 100 caption lines) and the channel description. Frames sampled every 2 seconds show two people talking, the series title, two name captions and an end card. They supplied the titles; there were no slides to publish. Not read: the *Fortune* and *Forbes* articles on Uber's budget.
