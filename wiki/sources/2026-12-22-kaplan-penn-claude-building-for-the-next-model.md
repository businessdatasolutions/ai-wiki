---
type: source
kind: video
title: "Jared Kaplan and Dianne Penn: Building for the next model"
author: ["Claude"]
publisher: "Claude (Anthropic's YouTube channel); a panel recorded at Claude Founder House San Francisco, October 2026, moderated by Anu Bharadwaj (ICONIQ)"
url: "https://www.youtube.com/watch?v=pApih-JI1hE"
date_published: 2026-12-22
date_ingested: 2026-12-24
length: "~24:02 minutes (transcript ~187 lines; auto-generated captions, names cleaned; no stills, a panel with no slides)"
raw: "../../raw/videos/jared-kaplan-and-dianne-penn-building-for-the-next-model.md"
tags: [claude, anthropic, claude-founder-house, jared-kaplan, dianne-penn, anu-bharadwaj, iconiq, founders, startups, build-for-the-next-model, capability-forecasting, prototyping, hackathons, computer-use, scaffolding, building-on-quicksand, workarounds, reading-transcripts, sweating-the-tokens, work-in-public, claude-tag, multi-agent, evals, anthropic-labs, agi-pilled, platform-risk, formal-verification, ai-for-science, on-call, claude-skills, claude-cowork, panel]
dynamic_capabilities:
  - digital-sensing/digital-scenario-planning
  - digital-seizing/rapid-prototyping
  - digital-seizing/strategic-agility
  - strategic-renewal/collaborative-approach
relationships:
  - type: supports
    target: 2026-06-11-kilpatrick-sequoia-model-eats-the-harness
    via: "Shared topic: scaffolding built around today's model and what happens to it as models improve. Kilpatrick (Google DeepMind) says the model absorbs the harness within about a year; on this panel the moderator calls it 'building on quicksand' and Penn advises against polishing an agent UI that may do something 'very different in two to three months'. Both speakers work at model labs."
  - type: supports
    target: 2026-12-22-gridley-claude-why-is-ai-moving-so-fast
    via: "Shared topic: retrying what the last model could not do. Gridley: 'If AI couldn't do something the last time you tried, don't assume it still can't'; Penn: take ideas that 'might not have worked a year ago' back to Opus 5.5. Same channel, same day, both Anthropic staff."
  - type: supports
    target: 2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai
    via: "Shared topic: re-testing an assumption that AI cannot do something at each model release. Mollick, as a bitter-lesson reader; Kaplan and Penn, as advice to founders."
  - type: supports
    target: 2026-05-08-running-an-ai-native-engineering-org
    via: "Shared topic: prototypes in place of design documents inside Anthropic. Fung on the Claude Code team ('design docs out, prototypes in'); Penn on Anthropic Labs (a two-hour time box instead of 'a six page vision doc', a keep-or-drop decision every two weeks). Both Anthropic staff on the Claude channel."
  - type: supports
    target: 2026-05-14-anthropic-founders-playbook-building-an-ai-native-startup
    via: "Shared topic: Anthropic's advice to startup founders, including cheap prototypes shown to a few users before building further. The playbook in writing, the panel on stage; both from Anthropic."
  - type: supports
    target: 2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software
    via: "Shared topic: AI taking the on-call page. Lesse says Claude already takes the first page on Anthropic's API on-call; Kaplan expects that by next year founders can stop being on call because AI 'handles emergencies for you and lets you know in the morning'."
  - type: supports
    target: 2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook
    via: "Shared topic: agent use made visible to a whole organisation so people learn from each other. YC broadcasts every agent conversation to an internal Slack channel; Kaplan and Penn describe multiplayer Claude threads and public channels where staff watch each other's Claude Tag use."
  - type: supports
    target: 2026-10-23-grinberg-gill-claude-factory-autonomous-software
    via: "Shared topic: how long work built around a model lasts. Grinberg: a harness left unchanged is 'going to be superseded', so rethink it every month; Penn: three to six months is the horizon to plan for. Both on the Claude channel."
  - type: supports
    target: 2026-07-06-google-cloud-agent-factory-intent-driven-development
    via: "Shared topic: how Claude Cowork came about. Hallie dates the observation to December 2025 (staff using Claude Code for non-coding work) and says Cowork 'came out in a week'; Penn says the first attempt to make Claude Code usable for non-coders failed, skills were built first, and Cowork came 'almost nine months later'."
---

# Kaplan and Penn (Claude) — building for the next model

> Jared Kaplan and Dianne Penn (Anthropic) on Claude's model family and building for the next capability jump. Moderated by Anu Bharadwaj (ICONIQ).
>
> Recorded at Claude Founder House San Francisco, October 2026. Claude for Startups: https://claude.com/programs/startups
>
> Find the full list of talks: https://www.youtube.com/playlist?list=PLbhVFWNx3ZDE
>
> (The channel's description.)

## TL;DR

A 24-minute panel for startup founders, recorded at Claude Founder House in San Francisco in October 2026 and published on the **Claude** channel on 22 December 2026. **[[Jared Kaplan]]** (co-founder of [[Anthropic]], who says he leads research as chief science officer) and **Dianne Penn** (member of technical staff; her team works with the research org on new Claude models and with Anthropic Labs on new products such as [[Claude Code]], MCP and skills) answer questions from **Anu Bharadwaj** (partner at ICONIQ, who says she worked at Microsoft and Atlassian). Penn says she has shipped *"maybe 24 versions of Claude since 2023"*, most recently Opus 5.5 and, *"yesterday"*, Haiku 5.5.

1. **Build for a model that does not exist yet.** Penn: *"If something doesn't quite work very consistently, that's actually good. That means like maybe in two months you might have a new model that then like you could feel the magic"* ([2:49](https://www.youtube.com/watch?v=pApih-JI1hE&t=169s)). Kaplan: *"take the most capable models and try to do something that doesn't really quite seem possible or reasonable to do because in the near future it will be possible and you'll be ahead of the game"* ([3:14](https://www.youtube.com/watch?v=pApih-JI1hE&t=194s)).
2. **How far ahead: three to six months.** Kaplan: *"something like 3 months ahead"*, depending on how long the thing takes to build ([3:44](https://www.youtube.com/watch?v=pApih-JI1hE&t=224s)). Penn: *"we tend to overestimate capability jumps on like a weekly or one month basis and then we really underestimate capability jumps over a year"*, so three or six months is *"a really good gauge"*, and ideas that *"might not have worked a year ago"* are worth trying again on Opus 5.5 ([4:08](https://www.youtube.com/watch?v=pApih-JI1hE&t=248s)).
3. **Don't polish what the next model changes.** To the moderator's *"building on quicksand"* question, Penn names *"pixels"* as overvalued and *"what we call like sweating the tokens"*, reading user transcripts to understand what users are trying to do, as undervalued. *"Building the perfect UI for an agent that can dramatically do something very different in two to three months … might not be the right ROI"* ([9:54](https://www.youtube.com/watch?v=pApih-JI1hE&t=594s)).
4. **Work around, but at the right layer.** Asked whether to build workarounds or wait, Kaplan: *"it just depends on value. But … we use a lot of workarounds."* The layer to focus on is *"reading lots and lots of transcripts of what the models are actually doing"*; *"the best people at using the models and prompting"* got that way because *"they just like experiment a lot"*, and clever workarounds at that layer are reasonable *"because … you don't want to wait to get your product working"* ([11:22](https://www.youtube.com/watch?v=pApih-JI1hE&t=682s)).
5. **Anthropic's own practice.** Kaplan: *"Anthropic just uses a lot of tokens, … a tremendous number of tokens"*: complex multi-agent harnesses, infrastructure so Claude can *"have access safely to everything that we do"*, multiplayer threads in Claude Tag, and copies of Claude talking to each other, so that Claude may notice a bug in someone else's code and tell them ([12:31](https://www.youtube.com/watch?v=pApih-JI1hE&t=751s)). Penn: a *"work in public culture"* and *"communal discovery of new use cases"*: *"we're all kind of figuring out the jagged edges … together"* ([13:34](https://www.youtube.com/watch?v=pApih-JI1hE&t=814s)). In Anthropic Labs the first step is not *"a six page vision doc"* but *"have you time boxed maybe two hours to test it out"*, with a decision *"every two weeks"* on which prototypes to keep ([14:41](https://www.youtube.com/watch?v=pApih-JI1hE&t=881s)).
6. **Three forecasts from Kaplan.** Models are starting to show *"some of that judgment, some of that strategy"* on his recurring test, a strategy written from everything on Slack and in Google Docs, at which earlier models were *"kind of abysmal"* ([6:42](https://www.youtube.com/watch?v=pApih-JI1hE&t=402s)). *"In the next year or two we'll see a lot of security improvements that come from just formally verifying code"* ([8:30](https://www.youtube.com/watch?v=pApih-JI1hE&t=510s)). And founders should stop *"being on call"*: *"by next year … we should be able to have AI that … handles emergencies for you and like lets you know in the morning"* ([21:10](https://www.youtube.com/watch?v=pApih-JI1hE&t=1270s)).
7. **Closing advice.** Kaplan: *"Try to figure out a way to … build for scientists … because models are going to be able to move science a lot faster"* ([22:11](https://www.youtube.com/watch?v=pApih-JI1hE&t=1331s)). Penn: go deep on the user, because a failed idea can produce something else. Anthropic set out to make Claude Code usable for non-coders, *"what eventually became Cowork almost nine months later"*; the first prototype lacked *"things like skills"*, *"so we actually built skills first and then came back to Cowork"* ([22:32](https://www.youtube.com/watch?v=pApih-JI1hE&t=1352s)).

## The panel, question by question

| Question (Bharadwaj) | Kaplan | Penn |
| --- | --- | --- |
| What does building for the next model mean, and how far ahead? ([2:07](https://www.youtube.com/watch?v=pApih-JI1hE&t=127s)) | Use the most capable model on what does not quite seem possible yet; cost constrains customers today. About three months ahead. | Today's use cases alone are *"very constraining"*; spend part of the time on prototypes and internal hackathons. Three to six months. |
| When does research become product? ([4:51](https://www.youtube.com/watch?v=pApih-JI1hE&t=291s)) | — | *"Super iterative,"* not a handoff. Computer use was tried on Claude 3 and failed, started working on *"3.6, or 3.5 New"* but only for developers and API customers, shipped on the API in autumn 2024 after six months with research, and reached *"a full application form"* six months or more later. |
| What capability is underused, what is overhyped? ([6:01](https://www.youtube.com/watch?v=pApih-JI1hE&t=361s)) | Work outside coding: automating very complex knowledge-work workflows and long-horizon tasks given enough data. Emergent uses such as *"cute animated videos with Opus 5.5"*, which *"wasn't something that we really tried to teach the model"*. Formal verification. | Prediction and forecasting: asking for judgment on *"is this the best form? what is the outcomes"*, not only the artifact. |
| Which scaffolding lasts? ([9:01](https://www.youtube.com/watch?v=pApih-JI1hE&t=541s)) | — | Tokens over pixels (item 3 above). |
| Workarounds or wait? ([11:02](https://www.youtube.com/watch?v=pApih-JI1hE&t=662s)) | Depends on value; read transcripts, experiment, work around at that layer (item 4). | — |
| How does Anthropic work? ([12:11](https://www.youtube.com/watch?v=pApih-JI1hE&t=731s)) | Many tokens, multi-agent harnesses, safe access to everything, multiplayer Claude. | Work in public; discovering use cases together. |
| How to measure that a product is improving? ([14:12](https://www.youtube.com/watch?v=pApih-JI1hE&t=852s)) | — | *"Evals are really like a lot of how our product teams … work,"* and prototyping first: two-hour time boxes, a couple of users to validate, a decision every two weeks. |
| Pricing and margins as token costs fall? ([15:36](https://www.youtube.com/watch?v=pApih-JI1hE&t=936s)) | — | More applications become possible; test ideas quickly and scale *"as intelligence essentially gets like more and more like broadly available."* The question about margins is not answered directly. |
| What does "AGI-pilled" mean? ([16:11](https://www.youtube.com/watch?v=pApih-JI1hE&t=971s)) | *"Really believing and … thinking carefully about the consequences of models being able to do kind of all of the intellectual work we do"*; *"this is not going to be kind of a normal business"*; at Anthropic it includes thinking about the risks and how to mitigate them. | Staying close to how each model generation changes, in the agents' decisions and reasoning traces: *"you can't get that by somebody else telling you what's happening."* |
| Platform risk: what will Anthropic not build? ([18:03](https://www.youtube.com/watch?v=pApih-JI1hE&t=1083s)) | Be *"very successful on the exponential with us."* Use cases driven by cost are *"maybe … kind of boring"*; where a use case generates a lot of value, *"cost isn't going to be the most important thing."* *"Most of the value is in the future,"* and there will be *"so many use cases that … we're not going to discover"* because *"we're obsessing about … the vibes of … the next model."* | *"I don't think anything's like necessarily closed. I don't think it's a niche."* |
| What should founders stop doing by next year? ([20:52](https://www.youtube.com/watch?v=pApih-JI1hE&t=1252s)) | Being on call. | Treating the experience as static: *"the user experience is a combination of like the tokens and the pixels together."* |
| One piece of advice? ([21:51](https://www.youtube.com/watch?v=pApih-JI1hE&t=1311s)) | Build for scientists. | Go deep; the skills-before-Cowork story (item 7). |

Bharadwaj adds two observations as an investor: founders underuse **business-model innovation** as models improve ([8:59](https://www.youtube.com/watch?v=pApih-JI1hE&t=539s)), and the enterprises she talks to are focused more on *"revenue generating use cases and things that were not possible before versus the first wave of opex savings"* ([20:21](https://www.youtube.com/watch?v=pApih-JI1hE&t=1221s)). She also describes computer use as a capability whose progress *"felt like the progression was linear and then suddenly exponential"* ([4:39](https://www.youtube.com/watch?v=pApih-JI1hE&t=279s)).

## Related in this wiki

- **Scaffolding that expires.** [[2026-06-11-kilpatrick-sequoia-model-eats-the-harness|Kilpatrick (Google DeepMind on Sequoia, June 2026)]] says the model absorbs the harness within about a year. [[2026-10-23-grinberg-gill-claude-factory-autonomous-software|Grinberg (Factory, on the Claude channel)]] asks for a rethink of the harness every month. See [[bitter-lesson]] and the durability debate on [[agent-harness]].
- **Retrying at each release.** [[2026-12-22-gridley-claude-why-is-ai-moving-so-fast|Gridley's explainer]], published the same day on the same channel, ends on *"If AI couldn't do something the last time you tried, don't assume it still can't."* [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk]] gives the same advice in bitter-lesson terms.
- **Anthropic's own working norms.** [[2026-05-08-running-an-ai-native-engineering-org|Fung]] describes the Claude Code team's norms (prototypes over design docs, *"Claudify everything"*); [[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse]] describes the Claude Platform team's (a review classifier, Claude taking the first on-call page). [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute's report]] measures Anthropic as an employer from internal data.
- **Agent use in public.** [[2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook|Koomen (YC Lightcone)]] describes YC broadcasting every agent conversation to an internal Slack channel: *"People learned how to use it from watching how other people used it."*
- **Cowork's origin.** [[2026-07-06-google-cloud-agent-factory-intent-driven-development|Hallie (The Agent Factory, July 2026)]] dates the observation behind Cowork to December 2025 and says it *"came out in a week"*. Penn dates the first attempt about nine months before Cowork and says skills were built in between.
- **Advice to founders from Anthropic.** [[2026-05-14-anthropic-founders-playbook-building-an-ai-native-startup|The Founder's Playbook]] is Anthropic's written guide for the same audience, including a prototype of *"the single core interaction"* shown to five people.

## Linked entities and concepts

- **Entities:** [[Anthropic]] (the channel's owner and both panellists' employer); [[Jared Kaplan]] (panellist); [[Claude Code]] and [[Claude Cowork]] (products Penn's team works on; Cowork is recorded on the Claude Code page).
- **Concepts:** [[bitter-lesson]] (build for the next model; scaffolding that expires); [[agent-harness]] (which work around the model lasts); [[jagged-frontier]] (*"figuring out the jagged edges"* together; misjudging the pace of capability); [[ai-benchmarks]] (Kaplan's strategy-memo test, Penn on evals); [[ai-in-research]] (Kaplan's advice to build for scientists, and formal verification).
- **Dangling** (single-source mention, deferred): Dianne Penn (panellist; not an `author:`), Anu Bharadwaj (moderator), ICONIQ, Claude Founder House, Anthropic Labs. Claude Tag is also dangling on the [[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse]] and [[2026-12-09-mayhew-how-i-ai-metaview-ai-adoption-dashboard|Mayhew]] pages.

## Dynamic-capabilities reading

- **`digital-sensing/digital-scenario-planning`**: the panel's core advice is a planning horizon for capability, building three to six months ahead of the current model, and interpreting where models will be (Kaplan's forecasts on strategy work, formal verification and on-call).
- **`digital-seizing/rapid-prototyping`**: internal hackathons, prototypes for what does not yet work reliably, two-hour time boxes and a keep-or-drop decision every two weeks in Anthropic Labs.
- **`digital-seizing/strategic-agility`**: accepting redirection when a new model changes what an agent can do (*"building on quicksand"*), pacing workarounds against waiting, and not investing in UI polish that the next model may make obsolete.
- **`strategic-renewal/collaborative-approach`**: Anthropic's work-in-public culture, multiplayer Claude threads and communal discovery of use cases, described as the internal pattern that spreads new uses faster than individuals learning alone.

## Source quality

- **A vendor's panel for its own customers.** Both panellists work at Anthropic and the event is Anthropic's startup programme; the moderator is an investor. Everything said is advice and forecast, with no data. The forecasts (on-call within a year, formal verification within one to two years) have dates attached and can be checked later.
- **Auto-generated captions.** Proper nouns and product names were cleaned at acquire (listed in the raw file's `notes:`); fillers are kept in the raw transcript and trimmed with ellipses in the quotes here. Penn's *"maybe 24 versions of Claude"* is the caption's reading; her list of products breaks off at *"most recently Cla…"*.
- **Names and roles from the screen.** The title card at 0:36 gives *"Anu Bharadwaj, Partner, ICONIQ"*, *"Jared Kaplan, Co-founder, Anthropic"* and *"Dianne Penn, Member of Technical Staff, Anthropic"*. Kaplan's *"chief science officer"* is his own description on stage.
- **Recorded two months before publication.** The description dates the recording to October 2026; model references (Opus 5.5, Haiku 5.5 *"yesterday"*) are as of then.

## What was ingested

The full transcript (24:02, 187 caption lines) and the channel description, plus six frames sampled from the stream at 0:36, 0:55, 1:40, 7:00, 14:20 and 23:50 to check for slides. They show the title card, the panel on stage and a *"Watch more from Claude Founder House"* end card; with no slides or diagrams, no stills scan was run. Not watched: the other Founder House talks in the linked playlist.
