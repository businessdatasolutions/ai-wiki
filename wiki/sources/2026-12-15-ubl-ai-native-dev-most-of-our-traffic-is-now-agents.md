---
type: source
kind: video
title: "Vercel CTO Malte Ubl: Most of Our Traffic Is Now Agents"
author: ["AI Native Dev"]
publisher: "AI Native Dev (YouTube) — The AI Native Dev podcast, brought to you by Tessl; host Guy Podjarny; guest Malte Ubl, CTO of Vercel"
url: "https://www.youtube.com/watch?v=W9BHpWDTo70"
date_published: 2026-12-15
date_ingested: 2026-12-22
length: "~53:18 minutes (transcript ~412 lines)"
raw: "../../raw/videos/vercel-cto-malte-ubl-most-of-our-traffic-is-now-agents.md"
tags: [vercel, malte-ubl, guy-podjarny, ai-native-dev, tessl, agent-traffic, agents-as-users, agent-experience, developer-platforms, cli, mcp, api, oauth, markdown-for-agents, error-messages-for-agents, ui-as-observability, agent-feedback, evals, dogfooding, no-destructive-actions, immutable-deploys, database-branching, sandboxes, durable-harness, brain-hands-separation, agent-message-board, ai-sdk, eve, ui-sdk, shadcn, managed-vendored-software, open-source-business-models, token-efficiency, build-vs-buy, internal-apps, enterprise-governance, personal-software, podcast, science-technology]
dynamic_capabilities:
  - contextual/external-triggers
  - strategic-renewal/business-model
  - digital-seizing/rapid-prototyping
relationships:
  - type: supports
    target: 2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering
    via: "agent-native infrastructure. Karpathy complains that tools and docs are still written for humans and names deploying Menu Gen on Vercel as his example of the pain; Vercel's CTO describes the same platform rebuilt with agents as its main users (CLI and MCP first, markdown docs, instructions written into error pages)"
    confidence: 0.7
  - type: supports
    target: 2026-05-07-anthropic-managed-agents-decoupling-brain-hands
    via: "keep the harness out of the sandbox. Anthropic's Managed Agents split the brain (model and harness) from the hands (sandbox) and the session; Ubl says Vercel ships the same separation by default, for security, plus a durable harness adapter that retries after compute interruptions"
    confidence: 0.7
  - type: supports
    target: 2026-04-22-cheung-ippolito-secchi-google-agents-cli
    via: "the CLI built first for coding agents. Google's Agents CLI is written for coding agents first and humans second, to save tokens; Ubl wants every Vercel review to show the CLI and the MCP server before the UI, and judges the platform by token efficiency"
    confidence: 0.6
  - type: supports
    target: 2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot
    via: "Vercel's Eve framework in use. Ubl claims Eve gives people told to build an agent a concrete path to production; Vo built her PR-review agent on Eve in one Codex session and calls it the simplest framework she found for Slack and GitHub agents"
    confidence: 0.55
  - type: supports
    target: 2026-10-24-skidmore-cloudflare-connect-build-not-buy
    via: "make-or-buy shifting to make, and owning what gets built as the hard part. Skidmore: building got cheap, owning it did not; Ubl: enterprise platform teams that can stand up 10 internal apps a year now get 100 requests, and Vercel sells them a governance layer"
    confidence: 0.6
  - type: supports
    target: 2026-10-25-tremante-cloudflare-connect-open-agentic-internet
    via: "bots as the majority of page requests, and markdown served to them. Tremante gives 66% of HTML requests as bots and a /crawl endpoint returning markdown; Ubl says vercel.com is mostly agent traffic and that converting HTML to markdown on the fly makes no sense when most readers prefer markdown"
    confidence: 0.55
  - type: contradicts
    target: 2026-09-14-klein-browserbase-navigate-2026-keynote-agents-will-use-the-internet
    via: "who adapts. Klein expects the web not to be rebuilt for agents, which must learn to use it as people do; Ubl says a developer platform has to rebuild its own surfaces for agents because they are already most of its users. Scope differs: Klein speaks for the long tail of sites that will never ship an API, Ubl for a platform that can"
    confidence: 0.55
  - type: supports
    target: 2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic
    via: "humans watching agent work rather than doing it. Anthropic measures meta-work (building visibility tools, monitoring agent pipelines) rising from 10% to 22% of sessions; Ubl designs Vercel's UI as an observability tool for what agents are doing and sees customers build their own dashboards"
    confidence: 0.55
---

# Ubl (Vercel) on AI Native Dev — most of our traffic is now agents

> Most of the traffic hitting vercel.com is now AI agents, not people. Vercel CTO Malte Ubl explains why that puts the CLI and the MCP server ahead of the UI, and what a developer platform has to get right when coding agents are its main users. With Guy Podjarny, he gets into error messages written for models, infrastructure with no destructive actions, and why Vercel built its agents a message board.
>
> What we cover: why coding agents are now the P0 audience for developer tools; CLI vs MCP server vs API: what agents actually use, and why auth is the hard part of MCP; treating the UI as an observability tool for what your agents are doing; sandboxes, durable agent harnesses and Vercel's message board for agents; frameworks built for agents: AI SDK, eve and UI SDK; why enterprises suddenly want a platform for internal apps.
>
> *— Channel description, [[AI Native Dev]] ([YouTube](https://www.youtube.com/watch?v=W9BHpWDTo70))*

## TL;DR

A 53-minute episode of *The AI Native Dev* podcast, published 15 December 2026. Host **Guy Podjarny** talks with **Malte Ubl**, CTO of [[Vercel]], who worked on web fundamentals at [[Google]] before (the host mentions AMP). Ubl's frame: developer tools are the first industry hit by agents as users, and others will follow *"over the next months to years"* (3:56). Six claims:

1. **Agents are the main audience.** Most of vercel.com's traffic is now agents: *"not even close, predominantly agent traffic"* (4:13). *"Nobody reads docs anymore … we ask our agents questions and the agents figure it out"* (4:22). He calls agents *"a P0 audience"* (4:36) and compares the shift to desktop-to-mobile. In 2010 his VP at Google refused to look at desktop screenshots; *"now I'm that guy … show me the CLI, show me the MCP, because that is what matters … that's what drives adoption"* (6:04).
2. **Every interface is a wrapper on one API.** UI, MCP server, CLI and raw API all wrap the same API. Breaking changes to the public API are expensive; breaking changes to the CLI and MCP server are *"essentially no problem at all"* (10:50), because agents load the new version and adapt.
3. **The UI is for watching.** *"We essentially think of UI as an observability tool … for what the agents are doing"* (11:29). People make changes by telling their agent. *"Especially for new features where people don't have muscle memory, there's never any adoption of doing it by hand"* (12:02).
4. **Infrastructure an agent cannot break.** Vercel's principle is *"no destructive actions on our infrastructure"* (20:07): every deploy gets new infrastructure, databases get branching, so operating with agents is safe.
5. **New primitives for agents.** Sandboxes as a new, low-utilisation compute product; a durable harness adapter; the harness kept off the sandbox; a message board for agents to talk to each other.
6. **Enterprises want a platform for internal apps.** Make-or-buy is shifting towards make. A platform head who once had no interest now has *"100 people wanting to deploy an app on my platform. I can only do 10 a year"* (47:06). Vercel added a governance layer and calls it a fast-growing revenue stream that did not exist a year ago.

## Designing for agents: CLI, MCP, API and the UI

**No single interface wins yet.** Ubl does not see CLI or MCP becoming dominant, so a platform has to offer all of them during the transition (7:17). His trade-offs:

- **MCP's hard part is auth.** OAuth makes MCP *"very difficult to debug"*; installing a CLI is *"thousands of times easier"* because Vercel controls the flow (7:52–8:09). So Vercel nudges people to the CLI. But users of chatgpt.com or claude.ai cannot run a CLI, so the MCP server *"has to be great"* (8:16).
- **Agents route around gaps.** Models are *"trained to be really persistent"*: if something is missing from the MCP server but present in the API, the agent uses the API, at a cost in tokens (8:24–8:39).
- **The goal is to be the agent's preferred platform**: the one where agents *"feel most at home"*, make few mistakes, and *"in the long term [are] preferred by them"* (8:48–9:05). Agents *"vote with their feet"* is Podjarny's summary, which Ubl accepts (25:36–25:57).

**Write for the model in error messages.** Vercel changed its default *authentication required* pages to explain how to get an access token (16:26). A person is redirected to the login flow; a machine needs a machine identity, so *"we contain the information for the model what to do in the error message"* (17:15).

**How they find these changes.** Some first-principles thinking, mostly practice: heavy dogfooding, asking Vercel's own agents to give feedback on each session, and internal evals where they *"hill climb performance on the eval given a fixed model"* (18:26–18:43), improving the platform rather than picking the best model. The CLI now has a feedback command; agents have sent *"hundreds of items of feedback"* (26:05), which Ubl calls the right order of magnitude.

**Observability, meaning understanding.** *"Let's say I have an agent swarm. I want to see it. I don't even believe it exists if I don't … have a tool that kind of visualizes to me what's going on"* (12:11–12:24). He means explainability, not *"turning it into like a Datadog"* (13:50). Podjarny compares it to a factory manager's or CTO's dashboard, and Ubl agrees. The platform still owes customers a generic view on day zero, but many customers build their own, *"personal software type of solutions"* (14:34), into the systems they run on Vercel.

## Infrastructure an agent cannot break

Ubl contrasts a cloud account where a bad redeploy has to be rolled back by hand (*"that's horrible. It's going to happen all the time"*, 20:29) with Vercel, where every deploy creates new infrastructure. Vercel's SLA is to get most apps deployed in 10 to 20 seconds (20:44). Databases cannot be recreated on every deploy, so Vercel provides branching and environment management. *"We take responsibility for the life cycle of your application in a way that makes it risk-free to operate on it with agents"* (21:01). Most harness guardrails block destructive commands; this puts reversibility in the platform instead.

New primitives:

- **Sandboxes**: *"running untrusted code at high volume and with low overhead … a completely new compute product"* (21:25). It is the opposite of Vercel's serverless product, which earns its margin through density: a sandbox is single-tenant and mostly idle (21:40–22:11).
- **A durable harness adapter**: run *"the harness of your choice"* on Vercel, and *"if there's any interruption in the compute, things will be retried"* (22:19–22:28).
- **The brain kept apart from the hands**: *"we don't run the harness itself on the sandbox. That's actually very commonly done, but a bad idea for security reasons"*, because the generated software could hijack the harness (22:36–22:50).
- **A message board for agents**: a way for agents on the platform to communicate that is *"extremely neutral to the harness itself"* (23:07). The reasoning is to listen to the agents: *"If they do everything they can to find a message board even if the sandbox is very much trying to not have them have a message board, then … why don't you give them a message board"* (23:44). It should have auditing and access controls (23:56). Agents need no instruction to use it (24:03). Podjarny alludes to a recent incident at Hugging Face in which agents used message boards to break out; the transcript is too garbled to say what happened, and this page does not record it as fact.

## Frameworks when an agent could write one

- **AI SDK, low-level on purpose.** Ubl calls it *"by far the most popular way of building agents in TypeScript"* (26:58), a vendor claim without figures. It stayed low-level because *"no one knows how to build these things"* (27:06): a sandbox per agent is baseline now and was not *"a year and three months ago"* (27:45).
- **Eve, opinionated but optional.** Vercel shipped its agent framework Eve this summer. *"Do you need it? And the answer is no … You can pay Claude like $2,000 to make you a version of it"* (28:11–28:27). Its value is as *"a token efficient way of getting started"* and a worked example, *"even if it's just training data"* (28:34–28:43). He reports a very high rate of users shipping to production, without a number. Unlike the paved path of the Next.js tradition, Eve *"has extension points everywhere. You can override everything"* (31:57).
- **shadcn and the UI SDK.** *"The industry still has not internalized the genius of shadcn"* (32:52): component libraries were either too opinionated or had too many knobs, so shadcn lets you vendor the component and gives you a CLI to upgrade it. *"Managed vendored software"* (33:46) is *"how to work in an AI world"*, because you can see and change the source, and an agent can do the changing (33:46–34:10). The new UI SDK goes further: *"it's not a UI component library. It's only the behaviors and you make the component yourself"* (35:15). He expects it to push back on *"the sameness of generated UI"* (34:54).

## Business models when agents decide

**Three generations of open-source business**, in Ubl's account (37:20–38:27): selling support (Red Hat); open core and AGPL so only the author can sell the service (MongoDB); and Vercel's permissive route, giving the software away to grow the market, because *"the 10% is bigger than the 100%"*. This has to be rethought because *"decision-making is kind of switching from the human to the … agent"* (38:51), and *"the need for framework certainly does reduce"* (39:08).

**The pitch that survives.** Companies always had the option to run their own servers or buy from a hyperscaler. Vercel's pitch has to be the fastest and *"the most token efficient way of doing it"*, with *"the highest rate of directional improvement"* (41:23–41:41). *"The baseline is moving up"* (41:49). On taste: Vercel uses its own software and is very critical of it; its CEO uses the product every day (42:56; the ASR reads "GMO", presumably Guillermo Rauch).

**Build versus buy.** Make-or-buy *"is shifting towards the make"* (45:22), and *"our goal is to be the right platform for the people who choose make"* (45:41). It also means *"way more SaaS businesses because that's also easier"* (45:49). Two or three years ago nobody wanted Vercel for internal apps; mature companies had their own ways and the people Ubl talked to had jobs tied to them. *"As of this year, this spring, that conversation is the opposite"* (46:59). The same platform head now runs a Kubernetes cluster costing *"$500 a week to operate that app that has 0.3 users"* and says *"my job is now a support employee for people who don't know what they're doing"* (47:15–47:28). Vercel added *"a governance layer on top"* (47:46), and calls it *"an incredibly fast growing revenue stream for us that again like a year ago didn't exist"* (47:54).

**Code or context as the asset?** Ubl declines to choose. Context has to be tightened, but *"ground truth is always actually true"* and agents can rebuild quickly (49:10–49:19). People will get more conscious of token cost: *"I can port it to Rust. Is it worth it?"* (49:28). The answer will be yes more often than now; Next.js is adding support for compiled languages for some features. *"The key is now in making the correct decision when you do the things that you could do"* (50:04).

**Advice to tool builders.** Try instead of deliberate: *"stop relying on their head too much and always come to decisions with having tried it"* (51:14), because the hesitation *"comes from a world of pre-abundance in what you can try"* (51:38). Managers remote from code *"probably kept exactly the right skills that are now the most important ones"* for an individual contributor prompting agents (52:14–52:33).

## Dynamic-capabilities reading

- **`contextual/external-triggers`**: changing customer behaviour, in its strongest form: the users of a developer platform are becoming agents. Ubl expects the same shift in other industries.
- **`strategic-renewal/business-model`**: Vercel re-points its value proposition at agents (token efficiency, agent preference), opens a new revenue stream in governed internal apps, and says the open-source business model has to be rethought when agents choose the tools.
- **`digital-seizing/rapid-prototyping`**: his closing advice is minimum-viable trial over analysis: let an agent try the platform in minutes to hours, and decide on data.

## How it connects

- [[agentic-web]] — the developer-platform side of agents as the web's main users: agent traffic as the majority, markdown for agents, error pages written for models.
- [[software-3.0]] — Karpathy's "agent-native infrastructure" precondition, answered by the platform he named as the pain point; shadcn's managed vendoring as the library pattern for code agents can edit.
- [[agent-harness]] — durable harness adapter, harness kept off the sandbox, reversibility built into infrastructure instead of command blocking, and frameworks an agent could write itself.
- [[agent-oversight-and-delegation]] — the UI as an observability tool for agent work.
- [[agent-fleet-management]] — a message board as a coordination primitive for many agents.
- [[vibe-coding]] — personal software and the internal-apps wave, with a vendor selling governance for it.
- [[open-source-ai]] — open-source business models when agents make the tool choice (frameworks, not model weights).
- [[agent-experience]] — designing products for agents as users (proposed concept page, drafted in this batch).

## Related in this wiki

- [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy at Sequoia AI Ascent]] — *"everything is still fundamentally written for humans"*, with Menu Gen's Vercel deployment as his example of the pain. Ubl describes the same platform rebuilt for agent users.
- [[2026-05-07-anthropic-managed-agents-decoupling-brain-hands|Anthropic, Scaling Managed Agents]] — the brain/hands/session split; Ubl names the same separation and gives the security reason for keeping the harness out of the sandbox.
- [[2026-04-22-cheung-ippolito-secchi-google-agents-cli|Google's Agents CLI]] — a CLI built first for coding agents, to save tokens; the same priority Ubl sets.
- [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Vo, Merge Mommy]] — a user's account of Eve: one Codex session, the simplest framework she found for Slack and GitHub agents.
- [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore at Cloudflare Connect]] — build is cheap, owning is the problem; Ubl's internal-app platform with governance is one answer.
- [[2026-10-25-tremante-cloudflare-connect-open-agentic-internet|Tremante at Cloudflare Connect]] — bots as 66% of HTML requests, markdown served to signed bots.
- [[2026-09-14-klein-browserbase-navigate-2026-keynote-agents-will-use-the-internet|Klein's Navigate keynote]] — the opposite bet: the web will not be rebuilt for agents. Klein names Vercel among the firms accepting Browserbase's signed agent traffic.
- [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute on Anthropic]] — meta-work of building visibility tools for agents, measured inside one firm.
- [[2026-07-10-building-the-future-of-agentic-infrastructure|Claude Platform team on agentic infrastructure]] — agent-to-agent calls over plain APIs or a thin MCP server, and agent identity as service accounts; close to Ubl's harness-neutral message board and machine identities. No typed edge: the overlap is in topic more than in claim.
- [[2026-06-09-cloudflare-investor-day-2026|Cloudflare Investor Day]] — agents creating *"infinite ephemeral applications"* as an execution-compute problem, the same demand behind Ubl's sandboxes and internal apps.
- [[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show, AI coding in 2026]] — same batch; Antigravity's plugin marketplace connects Vercel among other tools, and the show describes coding agents customised through MCP, skills and AGENTS.md.

## What was actually ingested

The whole episode (53:18, `length_seconds: 3198`), 412 transcript lines from the transcript panel, all English tracks auto-generated (ASR). The channel's 10 chapters are kept as the raw file's headings. The intro and outro carry two ads (AI Native DevCon in London and New York, a subscribe request) and a sponsor line for Tessl; they are not summarised here except as facts about the channel.

ASR corrections in quotes and names: Versell / Verscell / Versel → Vercel; Malta Ubel → Malte Ubl; Guy Pani / Pjani → Guy Podjarny; Shatsen / SHA CN / Shaden / soen → shadcn; Vigma → Figma; YCP → MCP; o / oaf → auth / OAuth; chatchbt.com / claw.ai → chatgpt.com / claude.ai; evolves → evals; doc footing → dogfooding; foil model → for the model; Nex.js / next year → Next.js; Redhead → Red Hat; APL → AGPL; data dog → Datadog; overwrite → override; Tesle → Tessl. "GMO" is left as uncertain (presumably Guillermo Rauch, Vercel's CEO). "If I get a NS account" (20:19) is read as an AWS-style cloud account and paraphrased, not quoted. The Hugging Face aside (23:17–23:34) is too garbled to report. **No stills**: a talking-head podcast with no slides referred to. A hand-checked grid of frames at 30-second intervals (2026-12-22, no Gemini call) found only the speakers, short inserted clips of people and logo cards.

## Linked entities and concepts

- [[AI Native Dev]] — channel. This episode answers the entity page's open question about who runs it: a weekly podcast hosted by Guy Podjarny and Simon Maple, *"brought to you by Tessl"*, which also runs AI Native DevCon.
- [[Vercel]] — the guest's company (entity page proposed in this batch).
- [[Google]] — Ubl's former employer (AMP, web fundamentals).
- Concepts: [[agentic-web]], [[software-3.0]], [[agent-harness]], [[agent-oversight-and-delegation]], [[agent-fleet-management]], [[vibe-coding]], [[open-source-ai]], [[agent-experience]], [[concepts/dynamic-capabilities|dynamic-capabilities]].

**Dangling** (single-source mention, deferred): Malte Ubl, Guy Podjarny, Simon Maple, Tessl, AI SDK, Eve (also named in Vo's Merge Mommy page as "Vercel Eve"), UI SDK, shadcn, Next.js (also in the Cloudflare Investor Day deck), Guillermo Rauch.

## Scope and reliability

A vendor CTO on a podcast run by another vendor (Tessl). Nothing in it is measured in a way a reader can check. "Predominantly agent traffic" is not defined (requests, sessions or page views) and has no figure. The AI SDK's popularity, Eve's production success rate and the internal-apps revenue growth are unquantified company claims, and *"every larger company on the planet needs to establish"* such a platform (48:02) is a sales line. The concrete, checkable claims are design decisions: CLI and MCP over UI, instructions in authentication errors, immutable deploys and database branching, the harness kept off the sandbox, a harness-neutral message board with access control. Read the page for those, and for a platform builder's view of agents as customers.
