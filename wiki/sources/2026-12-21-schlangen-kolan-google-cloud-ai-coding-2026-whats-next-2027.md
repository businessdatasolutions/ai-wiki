---
type: source
kind: video
title: "AI coding in 2026 & what's next in 2027 (from Google engineers)"
author: ["Google Cloud Tech"]
publisher: "Google Cloud (Google Cloud Tech YouTube channel) — The Google Cloud Show; hosts Luke Schlangen and Smitha Kolan; segments with Alex Astrum (Google Antigravity), Tilde Thurium interviewing Philip Kiely (editor and co-author of The No AI Slop Manifesto), and Marina Coelho and Peter Friese (mobile)"
url: "https://www.youtube.com/watch?v=osjUnYNjDwE"
date_published: 2026-12-21
date_ingested: 2026-12-22
length: "~24:22 minutes (transcript ~197 lines + 6 stills)"
raw: "../../raw/videos/ai-coding-in-2026-whats-next-in-2027-from-google-engineers.md"
stills: "../../raw/videos/ai-coding-in-2026-whats-next-in-2027-from-google-engineers.stills.md"
tags: [google-cloud, google-cloud-tech, google-cloud-show, luke-schlangen, smitha-kolan, alex-astrum, tilde-thurium, philip-kiely, marina-coelho, peter-friese, gemini-4, gemini-4-neon, gemini-4-carbon, gemini-4-hydrogen, gemini-4-argon, nano-banana-3, gemini-agent, minis, antigravity, agentic-coding, harness-engineering, agent-harness, model-routing, swe-sweep, no-ai-slop-manifesto, ai-slop, outcome-based-review, code-review, judgment, open-weights, gemma-4, multi-agent, async-agents, firebase-ai-logic, gemini-nano, apple-foundation-models, hybrid-ai, on-device-ai, mcp, agent-skills, agents-md, predictions-2027, vendor-year-in-review, science-technology]
dynamic_capabilities:
  - digital-sensing/digital-scouting
  - digital-sensing/digital-scenario-planning
  - digital-transforming/improving-digital-maturity
relationships:
  - type: supports
    target: 2026-05-04-rethinking-agents-harness-is-all-you-need
    via: "same model, different harness, very different score. The Prompt Engineering video reports 6× variance across harnesses; Google gives 12.8% for Gemini 4 Neon in a bare wrapper against 39% in Antigravity on one benchmark. Both add that a better harness is often a simpler one"
    confidence: 0.65
  - type: supports
    target: 2026-09-14-google-cloud-agent-factory-agent-harnesses-explained
    via: "same channel, same hosts (Smitha Kolan, Luke) and Tilde Thurium, same thesis. September: 'your coding agent doesn't need a smarter model, it needs a better stack'; December attaches a number (12.8% → 39%) and lists Boost among Antigravity's five multi-agent modes"
    confidence: 0.7
  - type: contradicts
    target: 2026-06-11-kilpatrick-sequoia-model-eats-the-harness
    via: "where the advantage sits in 2027. Kilpatrick (Google DeepMind, June 2026) expects the model to absorb the harness within about a year; Google Cloud's year-end show predicts that harness gaps like 12.8% against 39% 'become normal' and that teams win on tools and context. Both describe Antigravity as one harness shared across surfaces"
    confidence: 0.55
  - type: contradicts
    target: 2026-10-23-grinberg-gill-claude-factory-autonomous-software
    via: "whether people still read plans. Grinberg says Opus lets Factory's users stop looking at plans; the No AI Slop Manifesto, as read on the show, expects people to stop reading most code but keep reviewing 'a plan, design, or result', because 'there will always be alpha in reviewing something'"
    confidence: 0.5
  - type: supports
    target: 2026-06-08-vincent-coderabbit-fixing-ai-slop-managing-agents-like-mit-interns
    via: "AI slop as an effort asymmetry that review has to catch. The manifesto defines slop as output that took less effort to make than it asks of its reader; Vincent's Superpowers project, flooded with such pull requests, now rejects about 94% of them"
    confidence: 0.5
  - type: supports
    target: 2026-07-06-google-cloud-agent-factory-intent-driven-development
    via: "review depth set by stakes. YK Sugi: no need to check the code of a casual vibe-coded project, but review production code; the manifesto's line 20 as Kiely reads it: 'unreviewed output isn't always bad', and review effort should match the importance of the thing"
    confidence: 0.55
  - type: supports
    target: 2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic
    via: "judgment as the job. The show predicts 'judgment becomes the main job' as agents write more of the code; Anthropic's hiring managers increasingly assess autonomy and judgment over domain expertise, and human attention is the measured bottleneck on agent output"
    confidence: 0.6
  - type: supports
    target: 2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents
    via: "developer tooling reorganised around the coding agent. Vercel builds CLI and MCP first because agents are most of its users; Antigravity connects tools such as Figma, Linear, Stripe and Vercel through a plugin marketplace, and the mobile segment customises coding agents with MCP, skills and AGENTS.md"
    confidence: 0.5
---

# Schlangen & Kolan (The Google Cloud Show) — AI coding in 2026 and what's next in 2027

> How did AI coding change in 2026, and what comes next in 2027? In this episode of The Google Cloud Show, hosts Luke Schlangen and Smitha Kolan recap the shift from single-task prompts to agentic coding workflows where AI agents plan, edit, test, and verify across your stack—plus their 2027 predictions.
>
> First, they cover three standout 2026 moments: Gemini 4 Neon hitting 100 trillion API tokens in two weeks, the Nano Banana 3 preview adding pixel-accurate edits, layers, transparency, and editable SVG output, and the global rollout of the Gemini agent and minis. Next, Smitha and Alex Astrum trace Google Antigravity's first year: 10 surfaces sharing one harness, 51 November releases, the Gemini 4 lineup (Argon, Carbon, Hydrogen, and Neon) with dynamic routing, and how harness engineering tripled Gemini 4 Neon's SWE-sweep score from 12.8% to 39% on the same model.
>
> Then Tilde Thurium interviews Philip Kiely, editor and co-author of The No AI Slop Manifesto, on its origins, why unreviewed output isn't always bad, reviewing AI by outcome over process, open-source models like Gemma 4, and guardrails against AI slop. Finally, Marina Coelho and Peter Friese count down five changes in mobile AI coding: secure cloud calls with Firebase AI Logic, on-device Gemini Nano and Apple Foundation Models in one SDK, hybrid AI, MCP, Agent Skills, AGENTS.md, and favorite Android and iOS skills.
>
> *— Channel description, [[Google]] Cloud Tech ([YouTube](https://www.youtube.com/watch?v=osjUnYNjDwE))*

## TL;DR

A 24-minute year-in-review on the **Google Cloud Tech** channel of [[Google]], published 21 December 2026: the first episode in the wiki of *The Google Cloud Show*, hosted by **Luke Schlangen** and [[Smitha Kolan]]. Four segments, each closed with a prediction for 2027. It is Google marketing its own products, and most of it is launch news. Three parts carry claims worth keeping:

1. **Harness engineering tripled one model's score.** Gemini 4 Neon in *"the minimal, bare-bones SWE-sweep wrapper"* scores **12.8%**; run through [[Antigravity]], *"the score triples to 39%"* (7:35–7:45). *"What differentiates it is how you manage the context, which tools you offer, and how tight your verification loops are"* (8:24). Prediction: in 2027 *"that kind of gap becomes normal"*, and *"a better harness doesn't mean a bigger one"* (9:11–9:26). The show's own comparison table, on screen for a few seconds at 0:42, shows that a provider's harness does not lift every model. Claude Opus 5.5 rises from 3.6% to 10.1% on the same benchmark, but GPT-6.2 Sol falls from 11.6% to 8.3% (see [§Visual canon](#visual-canon)).
2. **The No AI Slop Manifesto, from its editor.** [[Tilde Thurium]] interviews **Philip Kiely**. The definition the show quotes: *"Slop is when we put less effort into making something than we ask the reader to spend understanding it"* (9:49). Kiely's favourite line: *"unreviewed output isn't always bad"* (12:02). His rule: *"review based on outcome rather than based on process"* (13:06). Prediction: *"Judgment becomes the main job"* (18:24).
3. **Predictions for 2027.** Async multi-agent work, with *"more than half of routine work like upgrades, security patches, and migrations"* arriving as finished pull requests (18:59); small and on-device models taking the simple, frequent calls (23:38); and, from Schlangen, *"more code is shipped by non-developers than developers"* (23:58).

## The year in Google products

The hosts' three posts of the year (0:30–3:07):

- **Gemini 4 Neon.** A developer named Theo posted *"Gemini 4 Neon is an incredible model"* two days after launch; *"over a million people saw that"* (0:57). Sundar (Pichai) said Neon reached **100 trillion API tokens in its first two weeks**, *"more than 50% faster than any model launch before it"* (1:05–1:15). His post, shown on screen, says *"50% faster than any of our prior models"*, so the comparison is with Google's own launches. It adds two figures the narration leaves out: Antigravity's daily active users were *"up over 60%+"*, and Google AI Ultra paid subscriptions had *"more than doubled"* since Gemini 4 launched.
- **Nano Banana 3 preview.** It *"ended prompt roulette"* (1:23): tap the part to change and *"only that changes"* (1:50). It splits flat images into layers, exports transparent assets, matches hex colours and, through the API, outputs SVG with editable text (2:02–2:20).
- **The Gemini agent**, rolling out to businesses of every size: *"the same agent everywhere you work"*, on web, phone, CLI, Workspace and Slack, *"with the same memory and skills"* (2:40). Specialised agents called **minis** get their own identity and email address, so a team can @-mention one in a document (2:52–3:07).

**Antigravity's first year** (3:14–7:19), from **Alex Astrum** with Kolan. Antigravity launched as *"an agent manager sitting next to your IDE"* (3:16) and turned one on 18 November. From version 2.0 in May it *"expanded beyond one window into 10 surfaces, sharing one harness"* (3:57): a desktop app (15 releases in November alone), a CLI, extensions for Eclipse, JetBrains, Visual Studio, VS Code, Xcode and Zed, and a Python SDK. The desktop app added a built-in browser and PDF viewer, scheduled background automations, and a plugin marketplace *"connecting tools like Figma, Linear, Notion, Stripe, and Vercel"* (4:34–4:56). The team shipped *"another 51 releases in just that month"* (5:01).

**The Gemini 4 line-up** (5:35–7:19), as presented:

| Model | Released | Positioning | Claimed result |
| --- | --- | --- | --- |
| Argon | October | foundation for the line-up | — |
| Carbon | 10 November | multi-hour migrations and security audits | first on CursorBench 4.0, *"at under half the cost of then frontier models"* (6:03) |
| Hydrogen | two days later | *"the fast, everyday coding workhorse"*; 2.5× faster than the previous Flash tier, flat pricing across a million tokens | 57% on Terminal-Bench 4.1 (6:26) |
| Neon | 18 November | default for paid plans; adjustable thinking levels | first on the Artificial Analysis Coding Agent Index at 58.6 (6:43) |

Antigravity's orchestrator *"can even route dynamically mid-task using Neon to plan and Hydrogen to execute at full speed"* (7:08).

## Harness engineering: same model, three times the score

*"The wildest lesson of 2026 wasn't even about the models themselves"* (7:19). The figure, said twice in the episode (7:35–7:57 and 8:34–9:03): Gemini 4 Neon fixes **12.8%** of the bugs in the SWE-sweep benchmark in a bare-bones agent setup and **39%** inside Antigravity, *"three times more without changing the model at all."* The gain *"comes from relentless harness engineering to create agents that actually execute, test, and also verify their own work before handing it back"* (8:07).

The first prediction follows (9:11–9:29): *"Teams will win on the tools and the context they give their agents, not just on switching to the newest model. And a better harness doesn't mean a bigger one. Often, it's the simpler one that just gives the agent the right context and a way to check its work."*

The wiki has no other reference to a benchmark called SWE-sweep; the name appears in the channel's description, chapter title and narration alike. The slides name the two set-ups, *"Minimal SWE wrapper"* on the harness slide and *"Mini-SWE harness"* against *"Provider harness"* in the comparison table at 0:42, but not the run conditions. **The table shows more than the narration says.** It gives the same two rows for two rival models:

| SWE-sweep | Gemini 4 Neon | Claude Opus 5.5 | GPT-6.2 Sol |
| --- | ---: | ---: | ---: |
| Mini-SWE harness | 12.8% | 3.6% | 11.6% |
| Provider harness | 39.0% | 10.1% | 8.3% |

Claude also gains about threefold from its provider's harness, but GPT-6.2 Sol loses about a quarter. In the bare harness Neon and Sol are close. Read this way, the table measures how well each vendor's harness fits its own model. It does not show that a harness generally triples a model, which is how the narration presents it. The table does not say which harness each provider used.

## The No AI Slop Manifesto

**Origin** (10:12–11:28). Kiely was at the speaker dinner of the AI Engineer Code conference in San Francisco in November. His friend **Dexter**, *"who founded HumanLayer, which was recently acquired by Factory"*, was walking the room drafting a manifesto; *"the first draft was written by Claude as a sort of gimmick"* (10:43). Dexter collected ideas from dozens of speakers and attendees and handed Kiely his laptop to edit. The domain slopmanifesto.com was free; Cursor built *"a quick, super basic website"* from the gist, and they posted it on Hacker News. The first version numbered point three twice: *"That just proved that it wasn't slop"* (11:51). Kiely: *"I use AI for pretty much all of my coding. But there's a way to use it as a tool that augments your work rather than a replacement for your original thought"* (11:28–11:36).

**The definition**, as the hosts quote it: *"Slop is when we put less effort into making something than we ask the reader to spend understanding it. And using AI isn't slop on its own"* (9:49–9:57). A Hacker News commenter, on screen at 11:33, quotes the line as *"less effort into producing something than we ask the consumer to spend understanding it"*. The site's current wording was not checked. The same card shows the submission at 237 points and 140 comments.

**Review by outcome.** Kiely's favourite part is line 20: *"unreviewed output isn't always bad. One-shot prompts and vibe coding are high leverage tools"* (12:02–12:08). Treating AI output like any other output, with line-by-line editing, is *"the wrong paradigm"* (12:13). A basic website needs only a check that it loads (*"Dear agent, please push"*, 12:40); a system with mission-critical performance or reliability needs *"a much, much deeper understanding"* (12:48). *"It's really about matching the amount of review and the amount of effort put into that review and the style of that review to the importance of the thing being reviewed … because you really want to review based on outcome rather than based on process"* (12:57–13:15). Thurium reads the manifesto's counterweight: *"There will always be alpha in reviewing something. As models improve, we may stop reading most of the code. We may still review a plan, design, or result because if we don't, we just get the same output as everyone else"* (13:46–13:52).

**Open models.** *"If I took, for example, Gemma 4, a 26 billion parameter large language model, and I went back in time to 2018, I'd probably be one of the most productive developers on planet Earth, and that's a model that I can run on my laptop"* (14:08–14:17). Software engineering sees the change first; other fields will follow (14:23–14:40). He names Gemma, Nemotron, GLM and Kimi as letting developers *"own their infrastructure, own their intelligence"* and customise for law, medicine or finance (15:02–15:22). With open weights, review moves *"from one-off task basis to a more holistic and statistical picture of a system and its overall capabilities"* (15:49), down to weights, activations and hidden states (15:59–16:06).

**Guardrails.** The best slop-prevention tool is the person: a clear goal, stated precisely to the agent, and being *"opinionated in the review"* (16:14–16:36).

**The review direction flipped.** In 2025 the worry was subtle bugs in model code that people had to comb out. *"Now it's the opposite"*: models comb *"the entire history of human-written software"* for niche security vulnerabilities in operating systems and networking code, and fix them (17:08–17:30). Hence the manifesto states no rules about permitted uses: *"any statement that we make today about what is and is not acceptable to do would be very quickly obsolete"* (17:40–17:49).

The second prediction (18:16–18:35): *"Judgment becomes the main job. As agents write more of the code, our value shifts to deciding what's worth building, what good looks like, and what's ready to merge. So that means the code gets cheaper to write, but knowing what to build doesn't."*

## Multi-agent and async work

Antigravity *"now has five ways to run more than one agent: subagents, Boost, dynamic workflows, Swarm, and Teamwork"* (18:42). The third prediction (18:52–19:10): *"In 2027, we will stop chatting with agents step by step and start handing off entire tasks."* Agents will run overnight or in the cloud, and *"more than half of routine work like upgrades, security patches, and migrations will show up as finished PRs just waiting for review."*

## Mobile: cloud, on-device and hybrid

Marina Coelho and Peter Friese (19:19–23:27):

- **Firebase AI Logic** calls models such as Gemini from mobile and web apps without a separate backend; API keys *"never leave Google servers"* (20:05–20:13).
- **On-device models**: Gemini Nano through the ML Kit GenAI APIs on Android, Apple's Foundation Models framework on iOS, and both through the Firebase AI Logic SDK, *"one SDK for both cloud-hosted and on-device model calls"* (20:20–20:43).
- **Hybrid AI**: local models for features that need no network, cost nothing per call and stay private; cloud models such as Gemini 4 for heavy reasoning, large files, broad world knowledge and media generation (20:51–21:18).
- **Customising coding agents** such as [[Claude Code]] or Antigravity: MCP to reach external apps, agent skills, and an AGENTS.md file *"to establish ground rules and outline your project priorities"* (21:26–22:05). Favourite skills: Jetpack Compose Performance, iOS to Android, Stitch's Generate Design, Firebase skills, Apple's own skills exported from Xcode, and a skill for the new iPhone Duo (22:13–23:19). The iOS card also names two GitHub repositories the narration does not: `AvdLee/SwiftUI-Agent-Skill` and Friese's own `peterfriese/Stratos`.

The fourth prediction (23:38–23:46): *"on-device and small models will handle the simple, frequent stuff like sorting, routing, and yes-or-no checks. But the big models will get called into action when you need real reasoning."* Schlangen adds a fifth: *"2027 will be the year where more code is shipped by non-developers than developers"* (23:58). The hosts promise to *"grade ourselves next December"* (24:11).

## Visual canon

### 1 · Gemini 4 Neon against Claude Opus 5.5 and GPT-6.2 Sol

![[assets/2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027/01-00m42-gemini-4-neon-benchmark-table.webp|Benchmark table, Gemini 4 Neon against Claude Opus 5.5 and GPT-6.2 Sol]]

*Still at [0:42](https://www.youtube.com/watch?v=osjUnYNjDwE&t=42s) from Google Cloud Tech, "AI coding in 2026 & what's next in 2027 (from Google engineers)".*

| Group | Benchmark | Measure | Gemini 4 Neon | Claude Opus 5.5 | GPT-6.2 Sol |
| --- | --- | --- | ---: | ---: | ---: |
| Capability indices | AA Index v5.0.1 | | **61** | 59 | 57 |
| | Vals Index v2.2 | | **70.9%** | 70.1% | 66.1% |
| Agentic coding | CursorBench 4.1 | Score | **65.4%** | 58.1% | — |
| | Terminal-bench 4.1 | Cheating adjusted accuracy | 65.2% | **65.8%** | 61.5% |
| | FrontierCode 2.0 | Main score | 46.2% | **47.3%** | 43.8% |
| | SWE-sweep | Provider harness | **39.0%** | 10.1% | 8.3% |
| | SWE-sweep | Mini-SWE harness | **12.8%** | 3.6% | 11.6% |
| Knowledge work | AutomationBench | | **56.3%** | 42.5% | 41.3% |
| | Agents' Last Exam v1.1 | | **75.8%** | 71.6% | 73.0% |
| Science and math | RiemannBench | | **84.0%** | 80.0% | 80.0% |
| | Terminal-Bench-Science 0.1 | | **70.5%** | 63.3% | 68.0% |
| Reasoning | HLE-Diamond | | **71.3%** | 67.9% | 64.0% |
| Multimodal understanding | MKA | Climb WSR | **56.5%** | 53.0% | 52.7% |
| | Chartography | | 73.5% | 66.3% | **75.1%** |

Bold marks each row's leader, as the slide shades it.

*Still vs. transcript:* the narration never shows or reads this table. It holds the rivals' SWE-sweep rows, which change how the harness claim reads (see [§Harness engineering](#harness-engineering-same-model-three-times-the-score)). It also shows Claude Opus 5.5 ahead of Neon on Terminal-bench 4.1 and FrontierCode 2.0, two of the four agentic-coding benchmarks.

### 2 · Sundar Pichai's post on Neon's first two weeks

![[assets/2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027/03-01m10-sundar-pichai-post-neon-tokens.webp|Sundar Pichai's post on Gemini 4 Neon's first two weeks]]

*Still at [1:10](https://www.youtube.com/watch?v=osjUnYNjDwE&t=70s) from Google Cloud Tech, "AI coding in 2026 & what's next in 2027 (from Google engineers)".*

> Sundar Pichai (@sundarpichai) · Dec 4
>
> Seeing amazing momentum since launching Gemini 4 Neon two weeks ago. Neon crossed 100T cumulative tokens on our APIs, 50% faster than any of our prior models, and @Antigravity daily active users are now up over 60%+ and growing!
>
> Since launching Gemini 4, Google AI Ultra paid subs have more than doubled and Gemini app usage is at all time highs. So glad so many of you are enjoying these models, thanks for the feedback, still more to come;)

*Still vs. transcript:* the narration turns *"any of our prior models"* into *"any model launch before it"*. The Antigravity and Ultra figures are on screen only.

### 3 · Four weeks at full throttle

![[assets/2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027/05-05m46-four-weeks-at-full-throttle.webp|Four weeks at full throttle]]

*Still at [5:46](https://www.youtube.com/watch?v=osjUnYNjDwE&t=346s) from Google Cloud Tech, "AI coding in 2026 & what's next in 2027 (from Google engineers)".*

**51** releases in 30 days, across 10 surfaces: CLI 22, Desktop App 15, Editors + SDK 14. Themes: dynamic workflows, browser controls, network retries, tighter sandboxing. Timeline, *"28 days · one month of shipping"*, 29 October to 26 November: *"3 model releases in 3 days"* (pins on 10, 11 and 12 November, measured on the axis), then *"Gemini 4 Neon"* at *"Nov 18 · turns 1"*.

*Still vs. transcript:* the split by surface is on screen only, and the timeline settles the *"three consecutive days"* line.

### 4 · The harness triples the model

![[assets/2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027/07-08m25-the-harness-triples-the-model.webp|The harness triples the model]]

*Still at [8:25](https://www.youtube.com/watch?v=osjUnYNjDwE&t=505s) from Google Cloud Tech, "AI coding in 2026 & what's next in 2027 (from Google engineers)".*

**The harness triples the model.** Same model: Gemini 4 Neon. Minimal SWE wrapper: 12.8%. Google Antigravity: 39.0%. 3×. *Same model, different process, different results.*

*Still vs. transcript:* it names the bare set-up (*"Minimal SWE wrapper"*), which the table calls the *"Mini-SWE harness"*, and makes clear that the *"provider harness"* there is Antigravity.

### 5 · The manifesto on Hacker News

![[assets/2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027/08-11m33-no-ai-slop-hacker-news-comments.webp|No AI Slop, A Manifesto, on Hacker News]]

*Still at [11:33](https://www.youtube.com/watch?v=osjUnYNjDwE&t=693s) from Google Cloud Tech, "AI coding in 2026 & what's next in 2027 (from Google engineers)".*

*No AI Slop: A Manifesto* (slopmanifesto.com), 237 points, 140 comments. Three comments are shown. One quotes the manifesto's line that *"what shipped, who's using it, and how it's helping them matters FAR MORE than lines of code, prs merged, tokens spent"*. One quotes the definition: *"Slop is when we put less effort into producing something than we ask the consumer to spend understanding it."* One proposes asking a submitter *"to give their prompt as part of their contribution"*.

*Still vs. transcript:* the reception is on screen only, and the quoted definition differs from the hosts' wording (*"making … reader"*).

### 6 · Top skills for iOS

![[assets/2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027/10-23m05-top-skills-for-ios.webp|Top skills for iOS]]

*Still at [23:05](https://www.youtube.com/watch?v=osjUnYNjDwE&t=1385s) from Google Cloud Tech, "AI coding in 2026 & what's next in 2027 (from Google engineers)".*

Official Apple skills · `swiftui-iphone-duo` · `AvdLee/SwiftUI-Agent-Skill` · `peterfriese/Stratos` · Firebase agent skills.

*Still vs. transcript:* two GitHub repositories are named only here, one of them the presenter's own.

## Dynamic-capabilities reading

- **`digital-sensing/digital-scouting`**: a vendor's scan of a year's technological trends in AI coding (models, harnesses, tooling, mobile), useful to a reader as a map of what changed in 2026.
- **`digital-sensing/digital-scenario-planning`**: five explicit scenarios for 2027 (harness gaps as normal, judgment as the main job, async multi-agent work, small models for routine calls, non-developers shipping most code), with a promise to grade them a year later.
- **`digital-transforming/improving-digital-maturity`**: the workforce claim. Judgment, review matched to stakes, and stating goals precisely become the skills that count, and non-developers enter software production.

## How it connects

- [[agent-harness]] — the episode's strongest number: one model, 12.8% against 39%, from the harness alone; plus the prediction that the gap becomes normal and the advice that better is often simpler.
- [[agentic-engineering]] — judgment as the main job; outcome-based review; five multi-agent modes and handed-off tasks.
- [[agent-oversight-and-delegation]] — review effort matched to stakes, and the manifesto's "alpha in reviewing".
- [[ai-generated-code-quality]] — slop defined as an effort asymmetry; models now reviewing human-written code for vulnerabilities.
- [[agentic-pull-requests]] — the prediction that most routine changes arrive as finished pull requests.
- [[vibe-coding]] — *"one-shot prompts and vibe coding are high leverage tools"*, and the prediction that non-developers ship more code than developers.
- [[small-language-models]] — on-device and hybrid models in one SDK; routing inside the harness (Neon plans, Hydrogen executes).
- [[open-source-ai]] — Gemma 4 on a laptop; open weights as what makes a whole system reviewable.

## Related in this wiki

- [[2026-05-04-rethinking-agents-harness-is-all-you-need|Prompt Engineering, Harness is All You Need]] — same-model variance across harnesses, the corpus's empirical anchor; this episode adds a vendor's own figure.
- [[2026-09-14-google-cloud-agent-factory-agent-harnesses-explained|The Agent Factory, Agent Harnesses Explained]] — same channel, the same hosts and Tilde Thurium, the same thesis three months earlier, without a number.
- [[2026-06-11-kilpatrick-sequoia-model-eats-the-harness|Kilpatrick at Sequoia]] — Google DeepMind's *model eats the harness*; this episode, from Google Cloud, bets on the harness for 2027.
- [[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Grinberg & Gill, Factory]] — plans nobody reads, against the manifesto's review of plan, design or result. Kiely says Dexter's HumanLayer was acquired by Factory; the transcript does not say it is the same Factory, but that is the likely reading.
- [[2026-06-08-vincent-coderabbit-fixing-ai-slop-managing-agents-like-mit-interns|Vincent on The Merge]] — slop as it reaches a maintainer: about 94% of incoming pull requests rejected.
- [[2026-07-06-google-cloud-agent-factory-intent-driven-development|The Agent Factory, Intent-driven development]] — YK Sugi's two regimes (no need to check casual code, review production code), the same split as line 20.
- [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute on Anthropic]] — hiring that weights judgment over domain expertise, and human attention as the bottleneck on agent output.
- [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|Ubl (Vercel) on AI Native Dev]] — same batch; a developer platform rebuilt for coding agents as its main users.
- [[2026-03-26-osmani-code-agent-orchestra-multi-agent-coding|Osmani, The Code Agent Orchestra]] — multi-agent tiers with Antigravity among the local orchestrators, and verification as the new bottleneck. No typed edge: the episode lists modes without describing them.

## What was actually ingested

The whole episode (24:22, `length_seconds: 1462`), 197 transcript lines from the transcript panel, under the channel's 14 chapters. A human-written English track exists, and the text reads as curated: product names, proper names and benchmark names are spelled consistently. Quotes are given as transcribed; no ASR corrections were needed. Speakers are not labelled in the transcript; attributions follow the description and the hand-offs (*"Over to you, Tilde"*, *"Thanks, Marina and Peter"*, *"I'm going to sneak in one last prediction here, Smitha"*). Lines in the host segments are attributed to *the hosts* where the transcript does not show who spoke.

Two points the audio left open, and what the slides settle. The benchmark name **SWE-sweep** is confirmed by the comparison table, and remains unknown to the wiki. *"Three model releases in three consecutive days"* (5:35) seemed not to match the dates given next (Carbon on 10 November, Hydrogen two days later, Neon on 18 November). The release timeline places three pins on 10, 11 and 12 November, apart from Neon. So the three days are 10–12 November, and the release on 11 November is not named.

**Stills: 6 published of 10 cut.** No Gemini credential was available, so they were picked by hand from a 2-second pass over the whole episode (see [§Visual canon](#visual-canon); manifest beside the transcript). Most slides are narrated. The four left out repeat the narration, or, for Theo's post, show a chart without readable axes.

## Linked entities and concepts

- [[Google]] — publisher (Google Cloud Tech channel).
- [[Smitha Kolan]] — co-host; interviews Alex Astrum. Her fourth appearance in the wiki.
- [[Tilde Thurium]] — interviews Philip Kiely.
- [[Antigravity]] — Google's coding-agent harness; its first year is a quarter of the episode.
- [[Claude Code]] — named beside Antigravity as a coding agent to customise with MCP, skills and AGENTS.md.
- Concepts: [[agent-harness]], [[agentic-engineering]], [[agent-oversight-and-delegation]], [[ai-generated-code-quality]], [[agentic-pull-requests]], [[vibe-coding]], [[small-language-models]], [[open-source-ai]], [[concepts/dynamic-capabilities|dynamic-capabilities]].

**Dangling** (single-source mention, deferred): Luke Schlangen (probably the "Luke" listed as a host of [[2026-09-14-google-cloud-agent-factory-agent-harnesses-explained|The Agent Factory]] in September; second appearance, first in full), Alex Astrum, Philip Kiely, Marina Coelho, Peter Friese, Dexter (HumanLayer; the wiki records a Dex Horthy of HumanLayer in [[agent-harness]], probably the same person), *The Google Cloud Show*, The No AI Slop Manifesto, Gemini 4 (Argon, Carbon, Hydrogen, Neon), Nano Banana 3, Gemini agent, Gemma 4, Firebase AI Logic, SWE-sweep, CursorBench, Terminal-Bench 4.1.

## Scope and reliability

A vendor year-in-review. Every model score, release count, usage figure and ranking is Google's own claim or Google quoting a third party (Sundar Pichai's token count, a post by Theo, the Artificial Analysis index), with no method shown. The 12.8% → 39% comparison is the episode's most useful claim and its least documented: an unfamiliar benchmark, a bare set-up named only as *"Mini-SWE harness"*, and the vendor's own harness as the winner. The comparison table on screen at 0:42 makes it look less general than the narration does: the same comparison lifts Claude Opus 5.5 and lowers GPT-6.2 Sol. It is consistent with independent same-model harness comparisons in the wiki, which is the reason to keep it. The manifesto segment is opinion from one of its authors, clearly framed as such. The five predictions are labelled as predictions, and the hosts commit to grading them in December 2027.
