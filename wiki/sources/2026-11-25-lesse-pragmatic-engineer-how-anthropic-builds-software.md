---
type: source
kind: video
title: "How Anthropic builds software in 2026 with Katelyn Lesse"
author: ["The Pragmatic Engineer"]
publisher: "The Pragmatic Engineer (YouTube podcast); host Gergely Orosz; guest Katelyn Lesse, head of engineering for the Claude Platform at Anthropic (formerly an engineering leader at Stripe and Betterment)"
url: "https://www.youtube.com/watch?v=9oNvKMd7xJo"
date_published: 2026-11-25
date_ingested: 2026-12-04
length: "~1:50:45 minutes (transcript ~890 lines + 1 still; auto-generated (ASR) track, 18 chapters)"
raw: "../../raw/videos/how-anthropic-builds-software-in-2026-with-katelyn-lesse.md"
stills: "../../raw/videos/how-anthropic-builds-software-in-2026-with-katelyn-lesse.stills.md"
tags: [the-pragmatic-engineer, gergely-orosz, katelyn-lesse, anthropic, claude-platform, claude-api, messages-api, rust, python, go, rewrite, migration, shadow-traffic, verification, onboarding, mcp, claude-managed-agents, sandboxes, credential-vault, two-pizza-teams, slack-agents, claude-tag, code-review, review-classifier, ci-agents, qa-agents, on-call, ai-sre, product-managers-shipping-code, prompt-caching, software-factory, developer-acceleration, scion, version-control, coding-interviews, hiring, levels, performance-reviews, engineer-identity, multi-agent-systems, model-hardware-standard, stripe, betterment, podcast, entertainment]
dynamic_capabilities:
  - digital-transforming/redesigning-internal-structures
  - digital-seizing/strategic-agility
  - strategic-renewal/organizational-culture
  - contextual/internal-enablers
relationships:
  - type: depends-on
    target: 2026-07-10-building-the-future-of-agentic-infrastructure
    via: "Same speaker, four months apart: Lesse on a Claude-channel panel in July and on The Pragmatic Engineer in November. Shared topic: Claude Managed Agents and the Claude Platform. Both are her own account, not independent support."
    confidence: 0.6
  - type: supports
    target: 2026-05-07-anthropic-managed-agents-decoupling-brain-hands
    via: "Shared topic: the Managed Agents architecture. The engineering post describes the brain, hands and session as decoupled parts; Lesse describes the same split (harness on a durable server, sandboxes on demand, separate session storage, credentials injected at egress) as the result of a rebuild after an early beta."
    confidence: 0.7
  - type: supports
    target: 2026-05-08-running-an-ai-native-engineering-org
    via: "Shared topic: how Anthropic's own engineering teams changed their working norms once agents wrote most code. Fung on the Claude Code team; Lesse on the Claude Platform team (review classifier, on-call triage, PMs shipping, coordination as the main work)."
    confidence: 0.7
  - type: supports
    target: 2026-10-23-grinberg-gill-claude-factory-autonomous-software
    via: "Shared topic: agents that change, review, deploy and monitor code with fewer humans in the loop. Grinberg describes Factory's 'dark factory'; Lesse says Anthropic does not use the term 'software factory' but works that way."
    confidence: 0.6
  - type: supports
    target: 2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory
    via: "Shared topic: the software factory as a loop in which agents implement, review, verify, ship and monitor while people are pulled in at chosen points. Lloyd from a vendor's product; Lesse from inside one company."
    confidence: 0.6
  - type: supports
    target: 2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot
    via: "Shared topic: a model that classifies each change by risk and lets low-risk changes merge without a human. Vo's bot scores six risk dimensions and escalates to Slack; Anthropic's classifier decides whether a change needs a human, how many and from which teams."
    confidence: 0.65
  - type: supports
    target: 2026-02-11-lopopolo-codex-harness-engineering
    via: "Shared topic: a frontier lab building production software mostly with its own coding agent, with human review optional for some changes. Lopopolo on OpenAI's Codex team; Lesse on Anthropic's API rewrite, where about 80% of agent pull requests were not read closely."
    confidence: 0.6
  - type: supports
    target: 2026-07-19-why-netflix-is-betting-on-systems-thinkers-not-specialists-in-the-ai-era
    via: "Shared topic: coding interviews and non-engineers writing code once AI writes most code. Netflix allows AI tools in its coding interviews; Anthropic phased the coding interview out for agent-driven formats. Stone does not expect everyone to ship to production; Lesse describes a PM who shipped a console feature."
    confidence: 0.6
  - type: supports
    target: 2026-11-20-chase-langchain-future-of-agents
    via: "Shared topic: persistent, always-on agents that act without a user message (Chase's term) or 'ambient' agents (Lesse's), and Claude Tag as one form of agent in Slack."
    confidence: 0.55
---

# Lesse (The Pragmatic Engineer) — How Anthropic builds software in 2026

> How did Anthropic rewrite the API serving every Claude token from Python to Rust? And how has the software engineering role evolved at the company?
>
> With Katelyn Lesse, who leads platform engineering at Anthropic and previously led engineering teams at Stripe. Her team owns the Claude API and the infrastructure behind products like Claude Code and Claude Desktop.
>
> — channel description, The Pragmatic Engineer (sponsor list, deep-dive links and timestamps omitted)

*Transcript quality: auto-generated English captions, the only English track; no speaker labels. The ASR renders Anthropic as "entropic", Claude as "cloud", Katelyn as "Caitlyn" and Rust once as "REST". Quotes on this page correct those names; the raw transcript is uncorrected.*

## TL;DR

A 1 hour 51 minute episode of **The Pragmatic Engineer** podcast, published 25 November 2026. **Gergely Orosz** interviews **[[Katelyn Lesse]]**, who leads engineering for the Claude Platform at **[[Anthropic]]**. Her team owns the API that serves every Claude token and the infrastructure under [[Claude Code]] and Claude Desktop. She speaks for her own team. Nine claims:

1. **The API layer was rewritten from Python to Rust in five to six months** by a small core team, and it was verified with **shadow traffic**, not by reading the code. *"As long as you can really boil something down to… make it verifiable in some way, then you don't have to look at every single line of Rust code."* The team would put about **80%** of agent-opened pull requests in the "not deeply read" category.
2. **Rust was chosen because models made the language's cost bearable.** None of the team, Lesse included, had written much Rust. The compiler's checks also make the agents' output easier to trust.
3. **Claude Managed Agents was thrown out and rebuilt before general availability.** The first design booted Claude Code inside a sandbox per request. The second runs the harness on a durable server, spawns sandboxes only for work and keeps credentials in a vault outside the sandbox. It uses about a third of the CPU.
4. **Coordination is now most of the work.** Engineers spend *"so much more of their time"* aligning teams than implementing. Teams are still two-pizza size (five to ten people) but skew more senior.
5. **A Claude classifier runs on every change** and decides whether a human must look, how many humans and from which teams. Mechanical changes such as SDK version bumps merge and deploy with no human. Only *"a small number"* do so today, and the share is *"ratcheting up"*.
6. **Claude takes the first page on API on-call.** It decides whether an alert is noise or real, and often has a diagnosis ready when the human arrives.
7. **A product manager built and shipped a production feature** in the developer console. Accountability stays with the team that owns the system, even for changes made by agents with no human involved.
8. **Coding interviews have been phased out** across product and platform teams. Agent-driven formats are being tested in their place. Seniority is judged by impact, because elapsed time no longer shows how complex a project was.
9. **An "identity crisis" among engineers.** Lesse's answer is to raise ambition: multi-agent systems still need people with deep expertise in security, infrastructure and identity.

## Background: Betterment and Stripe (3:09–7:04)

Lesse switched from chemical engineering to computer science in her first year at college ([3:18](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=198s)). She spent almost seven years at Betterment, where she became a manager early on a new 401(k) team. She then moved to Stripe in New York to work on Stripe Capital, its lending business ([5:47](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=347s)).

## How the Claude API is layered (7:04–10:21)

Inference sits at the bottom, *"models… running on chips"*, and is owned by the team below hers ([7:27](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=447s)). The platform sits above it. It is both the external API suite and the foundation for Anthropic's own apps: *"every token that Claude serves runs through the messages API"* ([8:26](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=506s)). A request first passes authentication and authorisation. It then reaches the core API service, a multi-region, multi-cloud CPU cluster, which does tokenisation, billing and safety checks before the request goes to the GPUs ([9:07](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=547s)). Unlike Stripe's API, a request can be held open for up to an hour, and because chats are stateless the whole conversation crosses the wire on every turn ([9:41](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=581s)).

## The Rust rewrite (10:21–23:40)

The layer was *"a Python monolith… running in a single GCP region"* ([11:01](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=661s)). Python was the choice of a tiny early team that overlapped with research. Request volume spiked, and a Super Bowl commercial earlier in the year sent consumer traffic through the same API ([13:24](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=804s)). The cluster ran short of CPU: *"for the first time… we wanted more from the clouds and it was a harder conversation than it had ever used to be"* ([14:25](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=865s)). The team first tried the usual steps, such as another region and infrastructure efficiencies. Then *"one engineer in particular… was like… I think we got to try Rust"* ([15:38](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=938s)).

**Why Rust, not Go.** New services had been built in Go about a year earlier, because *"the models were not quite yet in a place where language choice… didn't matter at all"* ([16:33](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=993s)). By 2026 it was *"maybe okay that we didn't have people… who had done a lot of Rust development"*, because *"the implementation details could be more handled by the models"* ([17:06](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1026s)). *"Half the battle is Claude helps you write the code. The other half of the battle is Claude helps you learn what code is being written"* ([18:51](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1131s)). Lesse had not written Rust before ([20:05](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1205s)). Her split is that 75% of the time *"the model's going to write the code and… the exact syntax maybe doesn't matter"*, and 25% is an engineer's urge to understand ([20:47](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1247s)). *"As long as you are really clear about the intent… the model will write the code better than you probably would have yourself"* ([21:55](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1315s)). Rust's compile-time checks suit agents: *"in a world of non-determinism… as long as you can get stuff to be verifiable you're in a really really great spot"* ([23:01](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1381s)).

## Verifying with shadow traffic (23:40–31:11)

The first plan was to *"splice off pieces of the system"*. A new senior engineer proposed going *"great leap style"* instead: fork the whole codebase into Rust, put *"a really thin Python front door"* in front, and *"run a shadow through the Rust system"* ([24:09](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1449s)). The model then reported, day by day, *"how many of these requests were different between Rust and Python"* ([24:48](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1488s)). The hard part was privacy: *"we don't look at people's [prompts]. We don't look at people's completions"*, so a difference could not be debugged from the data ([24:56](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1496s); the ASR has *"problems"*). The team compared everything *"right up until the layer where something is like going down into inference"*, and checked only token counts on the way back ([25:49](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1549s)). Once the difference was *"near perfect"*, Rust took the traffic, with the Python front door kept as a fallback for errors until it was removed ([26:48](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1608s)).

On reading the code, Lesse says engineers got into the details *"more so than you might think"*, because the system is central. Still, *"if you were to ask the team, they would probably say something like 80% of the pull requests that got opened by agents, they didn't like deeply read through"*, and in about 20% *"they kind of had to dig deep"* ([28:03](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1683s)).

## Onboarding with Claude, and what took the time (31:11–44:35)

The Python system had no good documentation, so *"the code itself for the most part is the documentation for the agents"* ([32:04](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1924s)). New engineers *"just ask Claude like, 'Tell me how this thing works'"*. They often get *"an interactive application"* they can click through, or prose, or a video- or podcast-style explanation ([32:36](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1956s)). *"All of our systems have MCP servers"* ([33:38](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2018s)).

At Stripe, a move of new API services to Java was abandoned partway, and the team went back to Ruby because the code *"was going to take us like literally years"* to write ([35:23](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2123s)). Learning a language and implementing in it *"was just like the biggest bottleneck"*. Now *"you can just kind of… gloss over"* it. Once an engineer knows the concepts, the specific language is *"really starting to not matter"* ([38:25](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2305s)).

The rewrite took *"something like five or 6 months"* with a small core team ([41:32](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2492s)). The hardest part was that other teams kept building on Python. Once, *"a beta kind of went to GA on the Python system"* without warning and the shadow comparison filled with differences. Linting and static analysis were then added so that new features had to be built in both languages ([42:28](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2548s)). Orosz sums up that the engineers' time went into coordinating, not coding, and Lesse agrees: *"the average engineer is spending so much more of their time on that type of coordination work"* ([43:56](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2636s)).

## Claude Managed Agents, rebuilt before launch (44:35–53:59)

A year earlier, the platform *"was just the messages API, just this like stateless API"* ([44:50](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2690s)). Customers deploying their own harnesses to the cloud kept hitting the same reliability and security problems. So the team built higher-order APIs *"to define an agent and then start a session and run that agent"*, with services in Go. Most of the effort went into *"defining the API abstractions and thinking about the service architecture… and way less on implementation"* ([46:23](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2783s)). The same system powers Claude Code on the web and on mobile ([47:15](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2835s)).

The first design was to *"spawn a sandbox, and… boot up Claude Code inside that sandbox"* ([48:01](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2881s)). It had four problems ([48:11](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2891s)):

| Problem | First design | Rebuilt design |
| --- | --- | --- |
| Reliability | If the sandbox dies, the agent dies | Harness on a durable server; *"if any of those sandboxes die, your agent is fine"* |
| Latency | Wait for the sandbox to boot, then Claude Code, then the model | Request goes *"basically straight through to the messages API"* |
| Security | Credentials sit in the sandbox with the agent | A proxy runs alongside; credentials stay *"in a vault"* and are injected *"at egress just in time"* |
| CPU | At least one CPU per sandbox | *"Around a third of the CPU"* of the original |

Both the web experience and the API had launched in early beta on the first design. The team went back to first principles and *"threw the whole thing out and… rebuilt it before we went"* to general availability ([49:33](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2973s)–[50:47](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3047s)). *"It was a big decision"*, made bearable because rebuilding *"was going to be so much faster than if humans were writing all of the code"* ([51:08](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3068s)). The project took five to six months from idea through the rebuild to rollout. When Lesse joined, the API team was *"maybe 30 engineers"* and could barely keep up with launches ([51:49](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3109s)). What did not change is alignment, upfront design and the connections to other teams. The platform sits *"literally right in the middle of everything"* ([52:49](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3169s)).

## Teams, tools and agents in Slack (53:59–58:43)

Teams are still *"approximately two pizza teams"*, which is enough people to understand and operate a system when some are on call, sick or on holiday ([54:20](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3260s)). They skew more senior. Instead of a tech lead designing and mid-level engineers implementing, *"anyone on the team is likely thinking deeply about design or… coordination with other teams and then they're… orchestrating Claudes to go and build it"* ([54:58](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3298s)). For work with a human in the loop they use Claude Code and Cowork. Cloud agents run on *"a system like Claude Tag"* with custom additions, mostly in Slack ([56:27](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3387s)). There is no crowd of agent identities: *"you've got Claude and you work with Claude"*, with different permissions in different contexts ([57:13](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3433s)).

## What agents handle on their own, and code review (58:43–1:06:41)

Engineers think in projects, not pull requests. Some of the pull requests in a project are opened and merged by agents that the engineer never sees ([1:01:10](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3670s)). The example is SDK version bumps for a new API version or model. *"Claude will go and open the pull request. Then we've got a Claude that reviews it first and decides… is this actually fitting into one of these… mechanical changes"*. If it is, the change is merged and deployed *"without a human needing to be in the loop"* ([1:00:14](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3614s)). When CI goes red from a flaky test, *"we just have agents running that will go and do that for you and nobody really has to look"* ([1:01:51](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3711s)). Agents in Slack are *"pretty chatty"*: they report progress and offer to ping another team ([1:03:12](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3792s)).

There is no mandatory human review. *"It's a Claude but it's a classifier… it runs on every change and it decides does this need a human look? If so, how many humans and what teams does it need? Or is this something that can merge directly"* ([1:05:14](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3914s)). Riskier changes, and changes in systems *"where we're not yet comfortable with zero humans paying any attention"*, ping a human. *"Right now… we've got a small number of these things that are happening and it's ratcheting up"*, against *"pretty strong goals"* ([1:06:23](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3983s)). Lesse gives no share or count.

## On-call with Claude (1:06:41–1:09:31)

On the API rotation, *"we've had a Claude shadowing our on call"* for many months ([1:07:46](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4066s)). The goal, and a practice that is *"just starting"*, is that a page goes to Claude first. The first gate is *"is it noise or is it real?"*, so that no human is woken for noise, *"and we've saved a lot in terms of human time"* ([1:08:03](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4083s)). For real issues Claude escalates to a human and starts diagnosing. Often, *"by the time they get to their laptop, Claude has diagnosed the issue and has a recommended fix"* ([1:08:37](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4117s)). Fixing real issues with no human woken is the goal, *"but we're not quite there yet"* ([1:09:15](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4155s)).

## Product managers shipping to production (1:09:31–1:16:25)

PMs can push to production, and *"the line of what goes in that category… is shifting over"* past the marketing site ([1:10:14](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4214s)). A recent prompt-caching feature reports in the API why a request missed the cache, and adds a dashboard to the developer console. *"All of that was built by a product manager and pushed to production"*, working with *"his Claude in Slack"*. Engineers were available to review ([1:10:47](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4247s)). Lesse calls him *"a relatively technical product manager"*, and says core API changes are not yet done this way ([1:11:31](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4291s)).

Accountability stays with the team that owns the system. Here that is the developer-experience team, which gets paged and pulls the PM in if needed ([1:13:03](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4383s)). With agents that no human orchestrates, *"the accountability question gets really funny"*, but the rule holds ([1:14:20](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4460s)). That is why teams of humans remain: *"changes might come in in any number of ways. It might be a product manager. It might be an ambient agent"* ([1:15:04](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4504s)).

## The software factory, and who builds the tooling (1:16:25–1:24:13)

*"I haven't really heard us use the term internally, but… we're definitely doing it"* ([1:16:46](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4606s)). Agents make the change, verify it, take *"the first pass at code review. Maybe they're doing the whole code review"*, deploy it and monitor it. New are standalone **QA agents**: *"they're just ambient and they have like a human written here's how the system is meant to work… constantly… hammering on that thing"*, and they open pull requests when something breaks ([1:17:28](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4648s)).

Three groups build the tooling ([1:18:42](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4722s)):
- a **developer-acceleration** team in the central infrastructure organisation, which built **Scion**, *"the new source control"* (see the [Visual canon](#visual-canon));
- a **platform-acceleration** team inside the platform organisation, which built the QA agents and the agents that fix red CI;
- individual engineers, who are *"totally empowered"* to fix their own bottlenecks.

*"The number of human hours that go into the kind of meta work of tooling around the edges… has gotten higher as more work has become agentic, which is maybe counterintuitive"* ([1:20:44](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4844s)). One engineer outside platform acceleration built a Slack channel for orchestrating a multi-agent team toward an ambitious goal. The idea later turned into teams of agents working on standing problems, such as *"scanning for vulnerabilities in a codebase… and just like fixing them"* ([1:22:29](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4949s)).

## Hiring, levels and feedback (1:24:13–1:33:21)

Orosz cites Anthropic engineer Felix Rieseberg's writing on the topic. Lesse chooses the words *"phased out"* deliberately ([1:24:45](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5085s)). In the cold open she says this was done *"across all of our product and platform teams basically"* ([0:18](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=18s)). Candidates *"might not pass that coding interview but they would like crush all the rest… because they're not writing code by hand all the time anymore"*, and interviewers kept discounting it. The coding interview was not simply deleted. Anthropic is testing *"coding agent driven interviews"*: reviewing code or a system design an agent produced, or building something with a coding agent ([1:25:48](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5148s)). The design and past-project interviews are unchanged. The criteria for a replacement include signal, trust, how easy it is to grade, and *"a rubric that is pretty easy to stick to"* ([1:27:37](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5257s)).

Levels, promotions and performance reviews remain, but hiring *"skewed much more senior"* ([1:29:05](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5345s)). Everyone is a member of technical staff, with numeric levels. The old proxy, *"an effort that took a certain amount of time"*, stands for complexity no longer: the Python-to-Rust migration, *"what we would have in the past said… is like a two-year effort"*, took five to six months ([1:30:19](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5419s)). The fallback is impact, such as CPU saved, latency, incidents avoided, and coordination across teams ([1:30:53](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5453s)). Peer feedback is *"mostly transparent"* ([1:32:48](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5568s)).

## The identity crisis, and raising ambition (1:33:21–1:47:23)

Orosz reads from Lesse's writing: *"This is for the engineers feeling an identity crisis because they think their knowledge and skills won't be important even though your skills can be the difference in whether or not these complex problems will be tackled"* (wording per the on-screen card). Those having a harder time are *"the people who are like my identity used to be that I… click clacked on my keyboard and I wrote code"* ([1:34:16](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5656s)). Her argument is that big goals, such as a customer's drug-approval submission handled by persistent agents working through *"almost like a Gantt chart"*, need *"engineering problems around security… infrastructure and identity and auth"* solved first ([1:35:27](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5727s)–[1:37:22](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5842s)).

Orosz reads an X post by Thariq (@trq212, 28 October 2026, 1.9 million views on screen): *"technical people are sad, they think their skills are now useless / non-technical people are desperately wishing they were more technical so they could use agents better"* ([1:37:55](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5875s); the ASR has *"Tutaric"*). He adds that most engineers have only a Max plan, not frontier-lab budgets. Lesse answers that Max plans now come with API credits for persistent agents on Managed Agents ([1:39:25](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5965s)). She also gives a legal-AI customer that is moving from contract review to running *"an entire diligence process"* ([1:39:49](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5989s)). *"We're not yet anywhere close to a point where… the human doesn't have to do anything"* ([1:41:12](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6072s)).

Orosz compares the work to civil engineering, with AI as *"a new material"* ([1:41:28](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6088s)). Lesse wants agents to take maintenance, on-call and documentation ([1:43:09](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6189s)). She says *"a few of the engineers on my team created MCP"*. Others are working on **MHS, the Model Hardware Standard**, for agents that operate lab equipment and robots ([1:43:52](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6232s)). The new job is *"coordination… getting teams and people on the same page… making agents get on the same page"*, *"understanding the mechanics of how you go from idea to reality"*, and deep expertise in fields such as security ([1:44:52](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6292s)). Her book recommendation is *Project Hail Mary* ([1:47:28](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6448s)).

## The host's takeaways (1:48:12–1:50:45)

Orosz's closing monologue ([1:48:12](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6492s)):
- Moving backends to Rust is becoming a trend in AI labs. Rust gives agents *"a verification feedback layer"* and is *"overall a lot more agent friendly"*.
- Anthropic is *"the first large company to publicly confirm"* dropping algorithmic coding interviews. *"My take is that most companies will drop the coding interview eventually, but… the hiring process will become a lot more subjective."*
- On PMs shipping code: *"I'm a bit skeptical"* it becomes common elsewhere, since Anthropic's PMs *"are very technical"*, and *"the people on call for these changes are still the software engineers"*.
- Onboarding is *"pretty much just ask Claude"*. He says someone at [[OpenAI]] (rendered *"Tbo"* in the captions) said the same about Codex. Both labs connect nearly all internal systems to their agents. *"Just make sure that you're not leaking company IP… to AI vendors."*

## On-screen definitions

The editors add one-line definitions as captions. They are read at 1080p and recorded in the stills manifest. Two add something to the narration:

| Term (time) | Caption |
| --- | --- |
| Shadow traffic ([24:42](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1482s)) | *"Live requests also run through the new system; outputs are compared, never served"* |
| Token hot path ([42:28](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2548s)) | *"The core request path, from the API down to inference and back"* |

The rest are general definitions (Messages API, borrow checker, MCP server, general availability, two-pizza team, prompt caching), or they repeat what Lesse says (MCP was created by engineers on her team; MHS is *"a proposed standard for agents to work with lab equipment and robotics"*). The Scion caption is in the [Visual canon](#visual-canon).

## Dynamic-capabilities reading

- **`digital-transforming/redesigning-internal-structures`.** Two-pizza teams that skew senior. Acceleration teams at two levels of the organisation. A classifier in place of mandatory review. Claude as the first stop for on-call. PMs allowed to ship. Hiring and levelling criteria rewritten.
- **`digital-seizing/strategic-agility`.** The Managed Agents team discarded a design that had already shipped in beta, and the API layer moved to a language the team did not know. Lesse ties both decisions to agents making implementation cheap.
- **`strategic-renewal/organizational-culture`.** The engineer identity crisis, the expectation that every engineer builds tooling for their own bottlenecks, and transparent peer feedback.
- **`contextual/internal-enablers`.** MCP servers on every internal system, so that Claude can explain the codebase to new hires. A verification oracle (shadow traffic, compile-time checks) that lets most agent code go unread.

## Related in this wiki

- [[2026-07-10-building-the-future-of-agentic-infrastructure|Building the future of agentic infrastructure (Claude channel, Jul 2026)]]: Lesse's earlier appearance, on a panel about Claude Managed Agents and the platform.
- [[2026-05-07-anthropic-managed-agents-decoupling-brain-hands|Scaling Managed Agents (Anthropic engineering blog, Apr 2026)]]: the written architecture of the system whose rebuild Lesse describes.
- [[2026-05-08-running-an-ai-native-engineering-org|Running an AI-native engineering org (Fung, May 2026)]]: the Claude Code team's rewritten norms, from inside the same company.
- [[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Factory on the Claude channel (Oct 2026)]] and [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd (Warp) on the software factory (Oct 2026)]]: the software-factory loop as a startup and a vendor describe it.
- [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Vo's code-review bot (Aug 2026)]]: risk-scored review with auto-approval for the low-risk band.
- [[2026-02-11-lopopolo-codex-harness-engineering|Lopopolo on harness engineering at OpenAI (Feb 2026)]]: a product built by agents, with human review optional.
- [[2026-07-19-why-netflix-is-betting-on-systems-thinkers-not-specialists-in-the-ai-era|Stone (Netflix) on Lenny's Podcast (Jul 2026)]]: AI tools allowed in coding interviews; PMs and others get further before engineering steps in.
- [[2026-11-20-chase-langchain-future-of-agents|Chase (LangChain) on persistent agents (Nov 2026)]]: always-on agents, and Claude Tag as one example.

## Visual canon

One still was chosen from 17 cut. The episode is a three-camera studio conversation with no slides. The editors add definition captions, name captions and four full-screen inserts (a clip card, a quote card, an X post and a book cover), and the stills manifest records all of them with their readings. Only one caption carries a claim the narration does not make.

### 1 · Scion, Anthropic's own version control

![[assets/2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software/12-79m17-gloss-scion-version-control.webp|Studio two-shot with the caption defining Scion as Anthropic's in-house version control system]]

*Still at [1:19:17](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4757s) from The Pragmatic Engineer, "How Anthropic builds software in 2026 with Katelyn Lesse".*

**SCION** / *Anthropic's in-house version control system, built to replace Git for its monorepo.*

*Still vs. transcript:* Lesse mentions Scion only as something the developer-acceleration team *"built… that we talked about recently"*, and Orosz calls it *"the new source control"*. The caption adds that it replaces Git and that it serves a monorepo. In the sponsor read at the start ([1:46](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=106s)), Orosz says Anthropic *"rebuilt their version control system because the existing one could not take the increased load from AI agents"*. The caption is the channel's gloss, not Anthropic's.

## Linked entities and concepts

- **Entities:** [[Katelyn Lesse]] (guest; entity page created on this ingest, her second source), [[Anthropic]] (her employer and the subject), [[Claude Code]] (Claude Code, Cowork and the platform's infrastructure for them), [[OpenAI]] (named in the host's closing on onboarding with Codex).
- **Concepts:**
  - [[agentic-engineering]]: coordination as the main work, and teams that skew senior;
  - [[agentic-pull-requests]]: the review classifier and self-merging mechanical changes;
  - [[agent-oversight-and-delegation]]: humans out of the loop by change class, Claude first on call, accountability with the owning team;
  - [[agent-harness]]: the Managed Agents rebuild, with the harness on a durable server and credentials at egress;
  - [[agent-fleet-management]]: ambient QA agents and multi-agent Slack channels;
  - [[ai-generated-code-quality]] and [[vibe-coding]]: 80% of agent pull requests not read closely, with shadow traffic as the check;
  - [[ai-coding-productivity-evidence]]: a rewrite in five to six months that Lesse puts at two years before;
  - [[ai-employment-effects]]: coding interviews phased out, hiring skewed senior;
  - [[durable-skills]]: coordination and deep expertise as the job that remains.
- **Neighbour sources:** see Related in this wiki.
- **Dangling** (single-source mention, deferred): The Pragmatic Engineer (channel), Gergely Orosz (host), Felix Rieseberg, Thariq (@trq212), Alice Ryhl, Stripe, Betterment, Scion, Model Hardware Standard, Claude Tag, Entire, Antithesis, turbopuffer.

## Debates and supersession

- **"Not deeply read" is a team estimate, not a measurement.** The 80/20 split is what *"the team would probably say"*. The 75/25 split is Lesse's own sense of it. The episode gives no figure for the classifier's no-human share beyond *"a small number"*, and no figures for defects or reverts.
- **Five or six months, against what?** The two-year figure for the rewrite is a counterfactual (*"what we would have in the past said"*). The core team's size is given only as *"a few people"* (the host's words, which Lesse accepts), plus work by the teams that own each part.
- **"Phased out" or "dropped".** Lesse avoids saying the coding interview was deleted, and Anthropic has not settled on a replacement. Orosz's closing says Anthropic *"has now fully dropped"* algorithmic interviews.
- **PMs shipping code depends on the PM.** The example is one technical PM, on a console feature, with engineers available to review. Orosz is sceptical that it generalises.
- No supersession.

## Source quality

**Transcript.** YouTube's auto-generated English track, 890 timed lines across 18 creator chapters, with no speaker labels. Host and guest are easy to tell apart by content. Name errors are left in the raw file and corrected in the quotes here. The corrections were checked against the on-screen cards: Anthropic, Claude, Katelyn, Rust, Alice Ryhl (*"Alice Alice real"*), Felix Rieseberg (*"Felix Reeseburg"*), Thariq (*"Tutaric"*) and Michael Hartl (*"Michael Hardle"*). *"People's [prompts]"* at 24:56 is this page's reading of *"people's problems"*. The OpenAI person in the closing (*"Tbo"*) is not identified on screen.

**Position.** Lesse leads the team whose products she describes: Claude Platform, Managed Agents and the API. The episode is an employer's account of its own practice, recorded while Anthropic sells the tools concerned. The description links the channel's own newsletter deep dives on Anthropic. The episode has three sponsors: turbopuffer (named as an Anthropic supplier), Entire and Antithesis. Their reads (1:30–3:06 and 28:40–31:10) were not used as evidence. The one exception is the host's remark at 1:46 that Anthropic rebuilt its version control, which is quoted beside the Scion still as context.

**What was ingested.** The full transcript (0:00–1:50:45). Stills were reviewed by hand because Gemini returned HTTP 402: a 10-second grid, then a 1-fps scan for inserts and captions. Seventeen frames were cut and one was published.
