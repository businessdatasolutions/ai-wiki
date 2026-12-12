---
type: source
kind: video
title: "AI@GSB: Peter Steinberger on Personal AI Agents"
author: ["Stanford Graduate School of Business"]
publisher: "Stanford Graduate School of Business (YouTube); AI@GSB event at Stanford GSB, 16 November 2026; guest Peter Steinberger (creator of OpenClaw, now at OpenAI); host not named in the transcript; three GSB student demos and audience Q&A"
url: "https://www.youtube.com/watch?v=0qr8Ir_ySsw"
date_published: 2026-12-08
date_ingested: 2026-12-12
length: "~1:20:44 minutes (transcript ~666 lines; human-written caption track with speaker labels, 6 chapters, no stills)"
raw: "../../raw/videos/ai-gsb-peter-steinberger-on-personal-ai-agents.md"
tags: [stanford-gsb, ai-at-gsb, peter-steinberger, openclaw, openai, dots, personal-agents, proactive-agents, agent-permissions, prompt-injection, guardian-model, auto-mode, agent-commerce, agents-blocked, multi-agent-token-cost, auto-merge, code-review, coding-is-solved, one-person-company, taste, ai-slop, continual-learning, compute-limits, wearables, student-demos, agent-to-agent-privacy, contextual-integrity, open-source-maintainers, async-question-tool, multiplayer-agents, reliability-is-the-product, mba, education]
dynamic_capabilities:
  - digital-seizing/rapid-prototyping
  - contextual/internal-barriers
relationships:
  - type: supports
    target: 2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook
    via: "Shared topic: agents shared by a team. Koomen says the popular harnesses, OpenClaw among them, are built for one person on one machine and that the multiplayer harness is unsolved; Steinberger describes OpenClaw's second phase as an agent a whole team can use, where everyone sees and joins each other's prompts, and calls it 'the next big thing'."
  - type: supports
    target: 2026-11-20-chase-langchain-future-of-agents
    via: "Shared topic: proactive, always-on agents that learn over time and serve teams. Chase names persistent agents (goal-oriented, always on, accumulating context, multiplayer); Steinberger wants an agent that 'constantly thinks about' what could be useful to him, and describes agents that today learn by writing text files."
  - type: supports
    target: 2026-10-17-roth-verge-websites-closing-doors-to-ai-agents
    via: "Shared topic: large sites blocking consumer agents. Roth reports Amazon, Delta and banks blocking agents such as Muse, Grok and OpenAI's Dots; Steinberger says an agent sent to buy on Amazon 'will probably get blocked', that most big companies reject outside agents and want you to use their own, and that OpenClaw on your own computer is harder to block."
  - type: supports
    target: 2026-08-12-tan-a16z-new-rules-for-founders
    via: "Shared topic: compute cost as the limit on what agents do. Tan says the labs ration compute, so full-strength use means OpenClaw or Hermes at $50,000–100,000 a year; Steinberger says proactive agents and nightly weight updates are 'impossibly expensive' today and limited by data-centre building."
  - type: contradicts
    target: 2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security
    via: "How much access to give an agent. Steinberger: top-tier models resist prompt injection, so there is 'not a lot of reason' to withhold full access, with a second model checking uploads. Smith and Cohen: 'don't trust AI agents', least privilege by default and enforcement outside the agent; Cohen built NanoClaw because OpenClaw had 'major major security gaps'. Both use a second model as a check."
  - type: contradicts
    target: 2026-09-10-alim-pydata-ai-security-paradox-asymmetric-threats
    via: "Whether prompt injection is a solved problem, and what that means for permissions. Steinberger: '99.9% solved' with current top-tier models, so give agents full access. Alim: prompt injection targets 'a probabilistic mind' that cannot be sanitised like a parser, and granting an agent as many permissions as possible is the common failure."
---

# Steinberger — Personal AI agents (AI@GSB, Stanford GSB, Nov 2026)

> Peter Steinberger, creator of OpenClaw, now works on personal agents at OpenAI. At an AI@GSB event at Stanford GSB on November 16, 2026, he talks about how he uses agents day to day, how much access to give them, why taste still matters, and what it takes to build agents for everyone. Three GSB students then demo tools they built with AI and get his feedback, followed by audience Q&A.
>
> — channel description, Stanford Graduate School of Business (chapter list omitted)

## TL;DR

An 81-minute evening event at **[[Stanford GSB]]** on 16 November 2026, published on 8 December. The guest is **[[Peter Steinberger]]**, creator of OpenClaw, who joined **[[OpenAI]]** earlier in 2026 to work on personal agents and still supports OpenClaw, now run as a foundation (host's introduction). Before that he led a document-technology company for about 13 years. The host, from the AI@GSB programme, is not named. The evening has three parts: a 28-minute conversation, three student demos with his feedback, and 22 minutes of audience questions. It is the wiki's first source with Steinberger speaking for himself; until now he was on record only through others.

His main claims:

1. **Personal agents are hard to make useful for most people.** Good AI is invisible; a chat box that *"can actually do anything"* is bad AI. A personal agent must be hill-climbed use case by use case, and he expects agents for teams, *"a virtual coworker"*, to be the stronger case.
2. **Give the agent full access.** Prompt injection is *"literally I would say to 99.9% solved"* with current top-tier models ([9:57](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=597s)). OpenAI puts a second model, *Guardian*, in front of risky actions such as uploading a file.
3. **"Coding is more or less done."** He thinks no one at OpenAI writes code by hand. After a fight over review, about 30% of pull requests now merge automatically, *"and then quality actually went up"* ([17:31](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=1051s)).
4. **Taste is what stays human.** Models suggest the median idea, and slop is a moving target: what amazed people a year ago now reads as slop. He criticised the design of two of the three student demos for that reason.
5. **Compute is the limit.** He wants an agent that constantly thinks about what could help him, and agents that improve their weights overnight instead of re-reading text files. Both are *"impossibly expensive"* today.
6. **Open source is in "mayhem".** Agent-written pull requests broke the trust that open-source contribution rested on.
7. **"Reliability is the product."** His main lesson from OpenClaw: products for most people must be hosted, which he did not want to do with a non-profit foundation and is now doing at OpenAI.

## Conversation (1:41–29:23)

### Agents that surprise, and agents that get blocked

Asked what last surprised him, he describes an agent that read his complaint email about a concert ticket that needed a Canadian credit card, and found another seller unprompted. Agents are still *"in many ways glorified email readers."* Purchases need his fingerprint. A friend gave his agent a virtual credit card, and Steinberger told that agent to buy the friend small surprises, which arrived weekly. Buying is getting harder: *"if you try your agent to, like, buy on Amazon, your agent will probably get blocked"* ([3:39](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=219s)). An agent running on your own computer, as OpenClaw does, is harder for [[Amazon]] to block. Most big companies reject outside agents and want you to use theirs: *"I don't want to use their agent. I want to use my agent. My agent's better"* ([4:04](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=244s)).

He does not want an agent to do all his shopping (*"I kind of have joy in that"*) or book flights. He would like it to check him in, but that is *"legally not allowed"* because passengers must declare things such as batteries themselves. One agent he does run screens his email and social accounts for harassment and sends a weekly report of what it blocked.

### Why a personal agent is hard to build

Nine months after saying he wanted an agent his mother could use: *"I think my mom's using agents. She just doesn't know."* Good AI is invisible, such as a pre-filled field; *"one of those chat boxes in the lower right corner that can actually do anything, then it's bad AI"* ([4:58](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=298s)). Told that one tool can solve every problem, people are overwhelmed. *"Creating an agent for the personal use case is actually really hard because you have to kind of hill climb on use cases, make them really good"* ([5:57](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=357s)); one step that needs extra input and people do it themselves. He works on OpenAI's agent *Dots*, used for personal tasks, but expects the stronger case to be teams: *"evolving an agent to be a virtual coworker."*

### One agent or many

Some products group topics into separate bots; others, such as Dots and Meta's Muse, use one agent for many things. *"My bet's more on that front."* Systems of hundreds of bots messaging each other are *"a massive token burner"* ([7:46](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=466s)), and current models can follow many tasks at once and stay coherent, which was *"not possible even eight months ago."* Separate agents still make sense for different permissions: an agent others can reach should have fewer rights than one only he uses.

### How much access

- **Prompt injection.** A year ago it was *"very scary"*: an agent browsing a malicious page could leak your data. *"And then people still quote that, but this is literally I would say to 99.9% solved"* ([9:57](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=597s)). *"If you use the models from the top-tier labs and not, like, super old versions, good luck still trying to make a prompt injection happen."* So *"there's actually not a lot of reason you don't want to give them full access"* ([10:40](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=640s)), and full access lets the agent connect facts no person can keep in mind at once.
- **Guardian.** At OpenAI the agent has wide rights in its sandbox, but when it wants to, say, upload a file, another model asks what is in it and why; the agent must argue its case. *"That actually triggers way less often than you'd think, but when it triggers, it's usually, like, for a good reason"* ([11:12](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=672s)). He gives no figures.
- **Auto mode.** The same idea is now in consumer tools: *"if you use, like, Codex or Claude, by default, you will now have an auto mode. I think that will probably catch almost everything that you should be worried about"* ([11:28](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=688s)).

### Work at OpenAI

- **Agents for aligning people.** *"My agent is this giant summarization engine"* that tells him whom to meet and drafts the introduction ([14:46](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=886s)). At a large company *"a lot of the challenges are not the technology anymore"* but getting everyone to the same vision, which is still human work.
- **Coding.** *"Coding is more or less done"* ([15:27](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=927s)). Agents *"create code that works, that can be verified, that can be hill climbed"*, if not always the best code. *"I don't think anybody at the company is still writing code manually."* Deciding what to build still takes people who care.
- **Review.** It took a while to agree which pull requests can merge automatically. At first every PR needed a human stamp. But with everyone producing and reviewing many more PRs, swamped teams *"just, like, stamp every PR that directionally looks good"* ([17:05](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=1025s)). Once *"even the most security-minded people"* saw this, the compromise was about 30% merged automatically and the rest reviewed by people, *"maybe even with a focus point of, like, what to review most, and then quality actually went up"* ([17:31](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=1051s)). No quality measure is named.
- **Expectations.** AI helps, but everyone now does more and pushes faster.

### One-person companies, taste and slop

*"I think it's totally possible now to run a successful company as a one-person shop"*, automating what can be automated, *"but you can't yet automate the whole company"* ([18:36](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=1116s)); if you could, everyone would. *"You still need Taste."* A model asked for ideas suggests what others already did: *"what's the median?"* Founders who let agents do outreach send him AI-written pitches, which he blocks: *"if you try to pitch anything, and you just sound like one of my clankers..."* ([20:45](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=1245s)).

*"It's hard to explain taste to someone. That also means it's hard to explain taste to an agent"* ([21:36](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=1296s)). Slop moves: an agent's website shown a year ago would have amazed people, *"but now, because we've seen it so much, we degraded it to slop"* ([22:27](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=1347s)). Even in research, he says, this is *"an ever-changing goal."*

### Why OpenAI, and what comes next

He ran his first company for 13 years, *"had a really good exit"*, was burned out and did not want to do it all again. At a lab he can fix a bug on ChatGPT that may touch *"1.2 billion people."*

- **Proactive agents.** He wants an agent that *"constantly thinks about"* what could be useful and sends the best of it, such as a cheaper ride during an Uber surge or a friend he has not texted in two weeks.
- **Learning in the weights.** *"Right now, they learn by writing little text files. And then they read those text files again."* With more compute, *"we could literally modify the weights so your agent would sleep and would get, I don't know, let's say 0.2% better every day. This compounds"* ([25:54](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=1554s)). These ideas are limited because they *"would be impossibly expensive"*, and data centres are not getting easier to build.
- **Devices.** Glasses *"seem so cool, they also seem so creepy"*; friends at Meta told him theirs still misread situations. He prefers something like a ring or lapel button, but the phone sets a high bar for *"the third device."*

## Student demos (29:23–58:26)

Three MBA students show tools they built in their own time. These are prototypes built with Claude (rapid-prototyping in the dynamic-capabilities sense below).

1. **An emotion-painting journal** (Candy, from 29:23). Dictated or typed notes go to Claude with a prompt; Claude returns emotions with weights, each mapped to a colour and a brushstroke, and the page paints them. Steinberger liked that it made the painting from the text instead of calling a slow image model, and said such tools will soon be made ad hoc: *"your phone will be like a canvas for your agent"* ([34:47](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=2087s)). On inputs: *"For prompting, I almost always use an image"* ([35:47](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=2147s)). Top models take images in but cannot put them out, and models that hear tone of voice would give better results; *"it's just a matter of tokens."*
2. **A morning dashboard** (Michael, from 37:44) over 40 WhatsApp groups, the Canvas course system, school email and calendar, with sources on every item, a personal CRM in Notion and *"More like this / Not for me"* feedback buttons; built with Opus 5.5. Steinberger noted it used his own open-source WhatsApp tool (*"wacrawl"* in the captions), then: *"How did you get Opus 5.5 to make something with such an ugly design?"* ([43:14](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=2594s)). It is *"one more prompt away"* from not looking like slop: drag in screenshots you like, or push the model out of distribution, as a designer he works with does by swearing at it. On feature creep, *"saying no … that's the hardest, the hardest skill"* ([45:42](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=2742s)). Models are trained to fit new code into what exists and *"assume that you wrote the other stuff"*; tell them *"This is all slop. This is all yours. Clean this up."* *"A lot of the work these days is just pushing the models to do a bit more than what they would typically do"* ([46:42](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=2802s)).
3. **Agent-to-agent privacy** (Jasper Burns, JD/MBA, from 46:56). After running OpenClaw workshops for 30 to 50 students on Mac minis and letting their agents talk on Discord, he studied leakage with Stanford Engineering, using ten personas from a Meta contextual-integrity paper enriched with hidden supply-and-demand matches. Two cooperative agents found *"50% of the matches that were hidden in about 30 turns"*, and GPT models leaked less than others when told to be guarded (prompt tuned with what the captions call *"JEPA tuning"*). His prototype, *"neuralyzer"*, would put both sides' chosen context into an encrypted, zero-data-retention room, allow only a constrained output such as 200 words, and delete the keys. Steinberger: *"I would not use this."* He considers his agent conversations very sensitive and *"I do not trust you to build this in a way that it would really only expose my information to this one set and then irrevocably delete it"* ([55:55](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=3355s)). *"You could assume that anything you send, anything that you post online, no matter what the service says, will eventually be public."* He liked the research and disliked the website: *"as soon as my brain registers, 'Oh, this reads like AI,' I will downgrade it"* ([57:32](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=3452s)).

## Audience Q&A (58:26–1:20:44)

- **Alignment**, as used in the labs: how well the model *"adhere[s] to the prompt"*. The philosophical question *"is not my area of expertise."*
- **Only better models helped** an audience member's WhatsApp-and-email agent. *"Ultimately, it's all about the model and what context do you provide the model or what ability you give the model to get its own context"* ([1:00:53](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=3653s)). *"We have a little bit of harness engineering"*, and the system prompt is *"kind of an art"*, *"but most of that is the model."* Reviewers and multiple rounds help a little. Complaints that a model is *"nerfed"* a month after launch mean *"our baseline of what we think is acceptable just updated."*
- **A backlog of ideas.** Talk the ideas through with an agent, have it ask everything it needs, then: *"I'm going to bed now. You work until the morning." But that totally works* ([1:04:06](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=3846s)). Since January the field has *"moved one way up, like the third generation of how you use agents. Now you give agents high-level goals and let them orchestrate"* ([1:03:37](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=3817s)). Claude's question tool *"blocks everything"*; OpenAI built *"an async question tool so it can keep working instead of just stopping the world"* ([1:04:29](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=3869s)). *"I feel like the blocker is in your head."*
- **The physical world.** Latest models put in front of robot arms they were never trained on perform *"acceptable to okay"*; the rest is *"literally just a limitation of, like, model size"* ([1:06:55](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4015s)). The audience member relays [[Sam Altman]]'s forecast of a *"ChatGPT moment for robotics by the end of next year."*
- **Anything not open to agents?** *"Don't think so"* ([1:08:19](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4099s)). He hopes people will not use agents in relationships, though they will. *"Anything that is verifiable is much easier to train"* than vague advice.
- **Open-source software** (the questioner set aside open weights). *"It's mayhem right now"* ([1:10:10](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4210s)). Open source rested on trust that a contributor had spent real time; *"that contract is completely nixed"* now that an agent can open PRs to fifty projects unread. Maintainers face cases where *"there's like 100 PRs and maybe two are worth your time"* ([1:11:31](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4291s)). Some projects stop taking contributions; some reject AI. *"Writing code manually is kind of like the knitting of the 21st century"* ([1:12:13](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4333s)), respectable as a hobby, but projects with that policy *"will be steamrolled."* He tests a dependency by sending a PR and watching the reaction. He quotes Linus Torvalds, *"This is a technology project, not a religion,"* and adds: *"it's still acceptable to request that people understand what they ship"* ([1:13:38](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4418s)).
- **Evaluating augmentation.** *"Hopefully AI plus human is always better, except the task is very mundane"*; such evals are hard *"because it's very hard to reset people"* ([1:14:28](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4468s)).
- **The mother goal, nine months on** (an audience member who taught OpenClaw set-up at Alibaba). OpenClaw *"was always meant for a very technical audience"*: *"if you don't understand what this thing does, please don't use it."* Everyone used it anyway, and *"the amount of grifting and hype that happened. was really bad for the project"* ([1:16:46](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4606s)). The first phase ran until May. The second made OpenClaw an agent a whole team can use: *"you see what other people prompt. You can prompt together. You can work together on software"*, which he calls *"the next big thing"* that large players are building too. *"The biggest lesson I probably learned is that reliability is the product"* ([1:17:43](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4663s)): software is insecure by default and needs updates, so *"if you wanna build a product that's for the masses, it needs to be hosted"*.
- **Guardrails** (chat question). *"I don't work in safety."* Mostly post-training; told *"Don't share data"*, an OpenAI model leaks *"at a very close zero, while our competitors are a little higher up"* ([1:19:06](https://www.youtube.com/watch?v=0qr8Ir_ySsw&t=4746s)), a figure from the student's study. Much of it is proprietary because it is blended into teaching the model to be a good assistant.

## Transcript provenance

The raw file lists a manual English track among many auto-generated ones, read from YouTube's transcript panel. The text is the human-written track: it carries speaker labels (*[HOST]*, *[PETER]*, *[CANDY]*, *[MICHAEL]*, *[JASPER BURNS]*, *[NADIA]*, *[AUDIENCE MEMBER]*) and the channel's six chapters. A few words read as mishearings and are not relied on: *"my dad texted me"* at 2:16 (from the question and the rest of the answer, his agent), *"Thoughts for teams"* at 6:32 (from context, Dots for teams), *"RockBot"* at 7:08 (unidentified), *"JEPA tuning"* at 49:50, *"ChatGPT Astra"* at 50:48, and *"especially after Hugging Face"* at 1:19:22. The host never says his or her name.

## Dynamic-capabilities reading

- **`digital-seizing/rapid-prototyping`**: three students show minimum viable products built with Claude in spare time, and Steinberger's advice to the backlog question is to build the first version tonight: *"Nobody says that your first idea or thing needs to look amazing."*
- **`contextual/internal-barriers`**: at OpenAI the rule that every PR needs a human stamp met change resistance from security-minded staff, until reviewer overload made the case for automatic merging of about 30%.

## Related sources

- [[2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook|Koomen, Inside YC's AI playbook (May 2026)]]: the single-player harness, OpenClaw named among them, and the unsolved multiplayer harness. Steinberger describes OpenClaw's team phase.
- [[2026-11-20-chase-langchain-future-of-agents|Chase, The Future of Agents (Nov 2026)]]: persistent agents that are always on, accumulate context and serve several people.
- [[2026-10-17-roth-verge-websites-closing-doors-to-ai-agents|Roth, Websites are closing their doors to AI agents (Oct 2026)]]: sites blocking consumer agents, including OpenAI's Dots.
- [[2026-08-12-tan-a16z-new-rules-for-founders|Tan, New rules for founders (Aug 2026)]]: compute rationing, token maxing with OpenClaw, and small teams running on agents.
- [[2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security|Smith and Cohen, Okta and NanoCo at Disrupt (Oct 2026)]]: least privilege and enforcement outside the agent, from the maker of an OpenClaw alternative. A different answer to how much access an agent should get.
- [[2026-09-10-alim-pydata-ai-security-paradox-asymmetric-threats|Alim, The AI security paradox (Sep 2026)]]: prompt injection and *"convenience privileges"*. A different answer to whether prompt injection is solved.
- Also on these topics, without a typed edge: [[2026-10-05-collison-browserbase-will-agents-buy-things-on-the-internet|Collison on agents that buy things (Oct 2026)]], on agent commerce; [[2026-03-03-loukides-radar-trends-march-2026|Loukides, Radar Trends March 2026]], on OpenClaw's February surge and the security incidents around it; [[2026-09-02-github-podcast-demystifying-ai-terms-loop-engineering-squads-harness|The GitHub Podcast (Sep 2026)]], which credits Steinberger with *"stop prompting your agents, design loops"*. He does not use that phrase in this talk; the nearest is the *"third generation"* remark in the Q&A.

## Linked entities and concepts

- **Entities:** [[Peter Steinberger]] (guest), [[Stanford GSB]] (channel and host institution), [[OpenAI]] (his employer; Dots, Guardian, the async question tool, the 30% auto-merge), [[Amazon]] (blocking agents), [[Anthropic]] (Claude, Opus 5.5 and its question tool, as named by Steinberger and the students), [[Sam Altman]] (robotics forecast relayed by an audience member).
- **Concepts:** [[ai-agents]] (personal and proactive agents, one agent or many, reliability and hosting), [[agent-oversight-and-delegation]] (full access, Guardian, auto mode, the review compromise), [[agentic-pull-requests]] (30% auto-merged at OpenAI; open-source maintainers flooded), [[agentic-engineering]] (coding *"more or less done"*, high-level goals overnight, async questions), [[vibe-coding]] (student prototypes, slop, taste), [[agent-harness]] (*"most of that is the model"*), [[dynamic-capabilities]] (the two cells above).
- **Dangling** (single-source mention, deferred): the host (unnamed); students Candy, Michael and Jasper Burns; Nadia (audience); OpenClaw, Dots, Muse, Guardian, Linus Torvalds, Meta and Notion have no entity pages. OpenClaw is the largest un-promoted entity in the wiki (see [[Peter Steinberger]]).

## Debates and supersession

- **"Prompt injection is 99.9% solved"** is stated without data and runs against the wiki's security sources (typed above as `contradicts`). He also relies on a second model (Guardian, auto mode) to catch what the first misses, a design close to NanoCo's judge model. Neither he nor NanoCo gives a false-approve rate.
- **"Quality actually went up"** after OpenAI began auto-merging about 30% of PRs. No metric, period or comparison is given.
- **The privacy figures** (*"very close zero"* leakage for guarded OpenAI models) come from a student's unpublished study, presented on stage with a scripted demo.
- **Insider position.** He works at OpenAI and compares it favourably with competitors on safety and on the question tool.
- No supersession.

## What was actually ingested

The full transcript, 666 caption lines over 0:05–1:20:15 of 1:20:44, from the human-written English track with speaker labels and the channel's six chapters. No stills: the demos were screen shares, and the student slides and dashboards are described only as far as the speakers narrate them. The Meta contextual-integrity paper, the Burns study and the OpenClaw repository were not read.
