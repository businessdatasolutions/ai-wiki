---
type: source
kind: video
title: "He Helped Build Grok. Now He’s Betting Against the Labs."
author: ["Y Combinator"]
publisher: "Y Combinator (YouTube channel), Lightcone podcast; guest Igor Babuschkin, founder of River AI and co-founder of xAI; hosts Garry Tan (named in the audio), Jared (named in the description; Jared Friedman per the wiki's earlier Lightcone pages) and a third, unnamed host"
url: "https://www.youtube.com/watch?v=78uR65ljtUU"
date_published: 2026-12-02
date_ingested: 2026-12-12
length: "~48:37 minutes (transcript ~387 lines; ASR auto-generated track, 13 chapters)"
raw: "../../raw/videos/he-helped-build-grok-now-hes-betting-against-the-labs.md"
tags: [y-combinator, lightcone, igor-babuschkin, river-ai, xai, grok, colossus, garry-tan, jared-friedman, fine-tuning, open-weight-models, qwen, own-vs-rent, token-bills, agents-train-models, harvey, continual-learning, online-rl, in-context-learning, openclaw, ai-sovereignty, us-open-weights, data-center, execution-speed, hiring-for-agents, agent-harness, human-agent-coordination, cappy, recursive-self-improvement, frontier-lead, cyber-defense, code-review-agents, ai-regulation, deepmind, openai, perplexity, podcast, science-technology]
dynamic_capabilities:
  - digital-seizing/balancing-digital-portfolios
  - strategic-renewal/business-model
  - digital-transforming/redesigning-internal-structures
  - digital-transforming/improving-digital-maturity
  - contextual/external-triggers
relationships:
  - type: supports
    target: 2026-07-10-hugging-face-ceo-companies-done-renting-their-ai
    via: "Shared topic: companies moving from renting frontier APIs to owning models as usage grows, with coding agents making training easier. Delangue describes the flow across Hugging Face's users; Babuschkin describes AI-native consumer companies turning to custom models when their token bill grows, and a host's $46 fine-tune run by Claude."
    confidence: 0.75
  - type: supports
    target: 2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai
    via: "Shared topic: owning intelligence down to the weights. Huang contrasts centralized with decentralized intelligence and names cost and in-domain performance among her drivers; Babuschkin hopes for 'a million models' rather than one company building all intelligence, and says a fine-tune on a narrow domain can often outperform the best proprietary models."
    confidence: 0.75
  - type: supports
    target: 2026-11-20-saedi-odd-lots-chinese-open-weight-models
    via: "Shared topic: fine-tuning a Qwen model for one narrow task, its cost against frontier models, and Harvey's in-house legal model as the reference case. Saedi describes Minerva's own fine-tune; here a host runs a fine-tune through River AI, and Babuschkin, whose company sells fine-tuning, explains why it pays again in 2026."
    confidence: 0.7
  - type: supports
    target: 2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model
    via: "Shared topic: spending a frontier model's work once to produce a cheaper artifact that then runs on its own. In the Paper Club, OpenJarvis has a cloud model optimise a local stack at a reported ~800x lower inference cost; here Claude fine-tunes an open model that the host reports is about 1,000x cheaper to run. Both are YC productions."
    confidence: 0.65
  - type: supports
    target: 2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers
    via: "Shared topic: coordinating people who each run many agents. In the earlier episode Garry Tan describes Cappy's captain agent and the guests describe bots talking to bots; here a host describes Cappy connecting two threads doing the same work, and Babuschkin describes daily meetings held without the agents. Same hosts, so the two are not independent."
    confidence: 0.6
---

# Babuschkin (YC Lightcone): training your own model instead of renting one

> When does it make sense for a startup to train its own AI model? Igor Babuschkin co-founded xAI with Elon Musk and helped build Grok. Now he’s building River AI for founders whose token bills are growing and whose own customer data could help them train a better model. River has raised over $1 billion and recently surpassed $100 million in annual recurring revenue.
>
> In this episode of Lightcone, Jared puts Igor’s idea to the test. With one prompt and $46 in River AI credits, he has Claude fine-tune an open model to invent YC startups. Then he shows Igor two descriptions and asks which company YC actually funded. In Jared’s test, the fine-tuned model writes slightly more convincing fakes than Claude at about a thousandth of the cost to run. Igor also explains how agents could help a five-person startup compete with a company of thousands, and what it would take for an agent to learn from one teammate’s feedback and put it to work for everyone.
>
> *— Channel description, Y Combinator (chapter list and links omitted)*

## TL;DR

A 48-minute episode of [[Y Combinator]]'s *Lightcone* podcast, published 2 December 2026. The guest is **Igor Babuschkin**, founder of **River AI**, which helps companies train, fine-tune and run their own models. Per [[Garry Tan]]'s introduction, Babuschkin co-founded xAI with Elon Musk, led engineering on Grok 1 through Grok 4 and helped build the Colossus supercomputer; before that he worked on AlphaCode at [[Google DeepMind]] and on [[OpenAI]]'s reasoning team. The description says River AI has raised over $1 billion; a host puts its revenue at *"north of $100 million ARR"*.

What the episode adds to the wiki:

1. **A worked test, run by a host.** [[Jared Friedman|Jared]] had Claude fine-tune a Qwen model through River AI to invent fake YC companies, with one prompt and $46 in credits. In the comparison Claude ran, the fine-tune came out *"a bit better"* than Claude Fable 5.2 and *"1,000 times cheaper"* to run.
2. **Why the advice flipped.** YC told founders in 2025 not to train their own models; in 2026, Jared says, many companies in recent batches do. Babuschkin's reasons: coding agents now train models well, and open-weight base models are good enough for most tasks.
3. **Continual learning as the missing piece.** Garry Tan describes his skill files as a way to get *"what continual learning would give me but using in context"*. Babuschkin calls continual learning, with better generalisation, the last big unsolved research problem, and expects online learning to work within one to two years.
4. **Ownership argued as politics.** *"If there's just one company in the world that's building all of the intelligence, everybody else depends on that. That doesn't feel like a great future to me."*

A founder describing his own company's market, and a host testing that company's product on camera. None of the figures is shown in a form the wiki can check (see *Source quality*).

## Owning instead of renting (0:00–3:52)

The lab model Babuschkin helped build at DeepMind, OpenAI and xAI is centralised: collect data, train centrally, sell access *"for an API"* and *"charge by the token"*. He no longer thinks that is *"how people are going to be using most AIs 10 years from now"*, mainly because of open-weight models: *"every week there's a new one that's stronger than the last one."* With the weights available, *"any company in the world and maybe even every individual"* can update them, so *"every company has their own unique AI that's good at certain things that they care about"*. Companies are bringing intelligence in-house: on-premise deployments, training and fine-tuning, *"including reinforcement learning"*. River AI is *"really just GPU limited"*; Perplexity AI is a customer.

## A host's $46 test (3:52–8:14)

Jared shows Babuschkin two company descriptions, one real YC company and one invented by a model; Babuschkin picks the wrong one ([4:17](https://www.youtube.com/watch?v=78uR65ljtUU&t=257s)). Jared had Claude generate fakes with a frontier model, Claude Fable 5.2, and also fine-tune *"a Quen model"* (Qwen) through River AI for the same task. Claude then compared which wrote more convincing fakes.

- **Result** ([4:59](https://www.youtube.com/watch?v=78uR65ljtUU&t=299s)): *"The Quen 35B finetune is actually better than Claude Fable 5.2. Not a lot better, but like a bit better."* And it *"is 1,000 times cheaper."*
- **Effort** ([5:18](https://www.youtube.com/watch?v=78uR65ljtUU&t=318s)): *"about like 30 minutes of machine time"*, *"about like 2 minutes of human time"*, one prompt. *"I didn't read any River AI documentation… I just like told Claude to do it."* Cost: $46 in River AI credits ([8:07](https://www.youtube.com/watch?v=78uR65ljtUU&t=487s)).
- **Babuschkin's reading** ([5:38](https://www.youtube.com/watch?v=78uR65ljtUU&t=338s)): *"It turns out that agents are actually pretty good at training models themselves."* Proprietary models *"are trained for generality"*. *"If you have a narrow domain… and if you have high quality training data for that, a fine-tuned model can often outperform the best proprietary models."* This is *"pretty well known among folks training the models"*; the big labs, *"interested in AGI"*, have an incentive to push generality instead.
- **Who buys** ([6:55](https://www.youtube.com/watch?v=78uR65ljtUU&t=415s)): mostly AI-native consumer companies that proved their product on expensive frontier models until *"you have a huge token bill"*. The motive he calls more important: *"you want to own your own flywheel… otherwise… why can't an OpenAI or Anthropic kind of take over and do your job better than you."*

## Why fine-tuning pays again (8:14–11:30)

Jared describes a reversal ([8:14](https://www.youtube.com/watch?v=78uR65ljtUU&t=494s)). In 2023 and 2024 well-funded companies trained their own models (*"famously Harvey spent millions of dollars"* on an in-house legal LLM) and *"basically all those companies learned the bitter lesson"*. YC's 2025 advice was *"don't waste your money training your own model. Just use a frontier model."* In 2026 *"that has flipped back"*.

Babuschkin gives two causes ([9:17](https://www.youtube.com/watch?v=78uR65ljtUU&t=557s)). Coding agents can now tune hyperparameters and build the data set: *"You don't have to hire a team of 50 people… you can just try it out in an afternoon."* And open-weight base models *"are reaching a point where they're actually good enough for most tasks"*. The best open releases are often Chinese today; *"I think that's going to flip. We'll have much better US open-weight models."*

## Feedback into the weights, and enterprises (10:33–15:19)

Garry Tan, identified by his references to his own [[OpenClaw]] and GBrain, says his personal OpenClaw has *"like 600 skills"* and costs *"like $100,000 a year"* to run ([10:33](https://www.youtube.com/watch?v=78uR65ljtUU&t=633s)). He asks whether his daily feedback could *"on an automated basis be turned into a special purpose much cheaper model… baked into the weights"*. Babuschkin: *"in context learning has its limitations"*, and *"in the future maybe [the] harness itself… will update itself overnight or continuously"*. Continual learning and online reinforcement learning remain research problems (*"We don't really know how to do those super well yet"*), which he expects to be solved in one to two years. His picture: a company's own on-premise ChatGPT or Claude Code that *"gets a little bit better"* each time a team member uses it.

On enterprises he is cautious ([12:50](https://www.youtube.com/watch?v=78uR65ljtUU&t=770s)): *"we don't have a lot of these really well-working flywheels in companies where… they're measurably benefiting from having their own AI systems."* Enterprises ask for white-glove help; River AI's bet is tools that let companies keep their own people who understand training. Jared objects that his run needed no teaching. Babuschkin: *"it's kind of like an 80/20 situation"* ([14:57](https://www.youtube.com/watch?v=78uR65ljtUU&t=897s)); the last few percentage points, and making sure the model *"doesn't break on certain inputs"*, take most of the work.

## US open-weight models (15:19–18:31)

The big labs *"took the oxygen out of the room"* for smaller open-weight labs. Several labs now aim to release open weights, *"and we're one of them as well"*. He says the scene *"is a little bit on the back foot in the US right now"* ([16:53](https://www.youtube.com/watch?v=78uR65ljtUU&t=1013s)): *"Jensen Hong [Huang] was a great supporter of openweight models and now that he's out, you know, who's going to be the champion"*. The wiki holds no source on what *"out"* refers to. Open weights still have a structural advantage: visible training recipes let the next team build on them. *"I'm not concerned about open weight models being dangerous today"*, but *"if we want to build models like that, we should really think twice"* ([18:10](https://www.youtube.com/watch?v=78uR65ljtUU&t=1090s)).

## A data centre in 60 days (18:31–22:26)

As compute got scarce, River AI built its own data centre, *"basically done"* about 60 days after the idea, by retrofitting an existing facility ([18:58](https://www.youtube.com/watch?v=78uR65ljtUU&t=1138s)). From Elon Musk, who *"did most of the work"* on xAI's Colossus, he took speed as the second priority after talent: give a target date a target time (*"like at 1 p.m."*), schedule *"by the hour or by the minute"*, and keep asking *"what's the limiting factor"* ([20:21](https://www.youtube.com/watch?v=78uR65ljtUU&t=1221s)).

## Building a company with agents (22:26–29:46)

- **Hiring** ([22:51](https://www.youtube.com/watch?v=78uR65ljtUU&t=1371s)): *"How do you interview someone for their ability to use agents? We got to figure that out."* River AI drops specific technical questions in favour of fundamentals, mindset and a 24-hour project such as rebuilding *"a whole app like Twitter"*. A host suggests asking for the agent transcript too: *"That's a good idea."*
- **Its own harness** ([24:19](https://www.youtube.com/watch?v=78uR65ljtUU&t=1459s)): River AI built its own [[agent-harness]] and *"we're going to open source our harness as well"*. *"Every team member becomes the manager of a pretty large team of agents."* A host says someone on YC's legal team was the top token user of QM, YC's harness, for a week, building software for her own workflow.
- **Coordination** ([25:19](https://www.youtube.com/watch?v=78uR65ljtUU&t=1519s)). A host describes two YC engineers who each shipped *"100,000 lines of code"* of the same thing in a day. Babuschkin's team meets every day and leaves *"the agents out of it"*, explaining what the agents did (*"they like have a weird language"*) and checking whether *"it actually make[s] sense"*. A host's alternative is Cappy, a YC company whose agents *"know about each other"* and report to a *"captain"* that connects duplicate threads. A third host wonders whether agent-to-agent communication will make such meetings unnecessary. Babuschkin: *"there's still a huge benefit to having humans in the loop."*
- **Smaller companies** ([28:20](https://www.youtube.com/watch?v=78uR65ljtUU&t=1700s)): teams of five to ten people *"will be able to compete with companies that have tens of thousands of employees"*.

## Continual learning as the gap (28:51–33:46)

Humans still lead in *"our ability to learn over time on the problems that we work on"* ([28:51](https://www.youtube.com/watch?v=78uR65ljtUU&t=1731s)). On day one an agent impresses; on day two *"it doesn't feel as smart anymore"*. *"The agents are great on tasks that take a day."* Continual learning and better generalisation are the remaining frontier: agents lack *"Einstein moments"* ([29:50](https://www.youtube.com/watch?v=78uR65ljtUU&t=1790s)). Tan says much of his *"harness work or Gbrain work or skill work is just… trying to get what continual learning would give me but using in context"* ([30:37](https://www.youtube.com/watch?v=78uR65ljtUU&t=1837s)). Babuschkin's existence proof is recommendation systems such as the X feed, which update a model on each user's behaviour. He expects capable, possibly continually learning local models on phones and laptops in five to ten years; memory is the limit (*"RAM is very expensive these days"*).

## Ownership, sovereignty and self-improvement (33:46–37:26)

A host: *"owning your own weights and running your own intelligence is actually sovereignty."* Babuschkin ([34:04](https://www.youtube.com/watch?v=78uR65ljtUU&t=2044s)): *"I don't see how else we can have a democratic society the way we have now."* He wants to *"spread out the ownership"*: *"hopefully we'll have like a million models"* rather than *"one mega model that everybody accesses"*. That is also more resilient: if the mega model *"is built in the wrong way or the API goes down… everybody who's using coding agents knows what that feels like."* See [[ai-sovereignty]].

Tan describes his simplest form of recursive self-improvement: agents try changes to GBrain against objective measures (latency, cost, retrieval), and only changes that pass reach master. Babuschkin sees the pattern widely ([35:37](https://www.youtube.com/watch?v=78uR65ljtUU&t=2137s)): give *"a team of agents"* a measurable metric and let them run for hours or a day. Set up badly, *"they'll spin and don't produce anything interesting"*; set up well, people can be *"10 times or even maybe even 100 times more productive"*.

## DeepMind, OpenAI, and who keeps the lead (37:26–44:48)

DeepMind had talent density; OpenAI had *"an incredibly good intuition around the scaling of the models"* and an early interest in coding (around 2020, when he joined its reasoning team). A host lists recent leaders: Claude Code with Opus, the first Astra release, Gemini, a model the captions call *"neon"*. Babuschkin explains the churn by compute parity and recipes that *"are also not that complicated"*. The exception would be recursive self-improvement ([40:54](https://www.youtube.com/watch?v=78uR65ljtUU&t=2454s)): *"that's my biggest worry right now that RSI will enable someone to really race ahead and be way more advanced than anybody else on Earth."* Open weights can help others keep pace. On research bets, leaders should stay close to *"the people on the ground doing the actual work"*, and *"if you simply copy what all the other labs are doing, then you're limited."*

## Open models for cyber defence (44:48–48:37)

Back from Washington, where he spoke with the head of *"the super intelligence task force"* (*"Scott Cooper"* in the captions), Babuschkin says cybersecurity is *"on top of everybody's mind"* ([45:15](https://www.youtube.com/watch?v=78uR65ljtUU&t=2715s)): how to protect *"the bottom 99% of companies"* before powerful agents are used in attacks. His answer is open-weight models that make *"defensive tokens"* cheap for small businesses, and River AI hopes to release tools and models openly. Big enterprises get cyber-defence tools from OpenAI and [[Anthropic]], small businesses do not, because such an agent *"could also… be used for offense"*. He wants a cheap code-review agent *"anybody on GitHub"* can install ([47:58](https://www.youtube.com/watch?v=78uR65ljtUU&t=2878s)). He expects rules on safe training, with monitoring and keeping agents *"out of… the open internet"*, and calls them *"very reasonable"*. A host mentions *"the hugging face incident"*, in which [[Hugging Face]], attacked by an agent swarm, *"needed to use openweight models because they didn't have access to the frontier models"*; the wiki holds no source on it.

## Digital-capabilities reading

- **`digital-seizing/balancing-digital-portfolios`**: the episode's subject is the choice between internal and external options for model capability: renting a frontier API or training and owning a model, and when the token bill tips it.
- **`strategic-renewal/business-model`**: *"own your own flywheel"* is about value capture; a company that rents its intelligence risks a lab doing *"your job better than you"*.
- **`digital-transforming/redesigning-internal-structures`**: small teams where *"every team member becomes the manager of a pretty large team of agents"*, daily meetings to realign, and a captain agent over parallel threads.
- **`digital-transforming/improving-digital-maturity`**: interviewing for the ability to use agents, and River AI's aim that client companies keep in-house people who understand model training.
- **`contextual/external-triggers`**: stronger open-weight releases *"every week"* and coding agents that can train models are the technology shifts behind the 2026 reversal in YC's advice.

## Linked entities and concepts

- **Concepts:** [[open-source-ai]], [[ai-sovereignty]], [[foundation-models]], [[agent-harness]], [[ai-agents]], [[dynamic-capabilities]].
- **Entities:** [[Y Combinator]] (author), [[Garry Tan]] (host), [[Jared Friedman]] (host; runs the fine-tuning test), [[Google DeepMind]], [[OpenAI]], [[Anthropic]], [[Hugging Face]], [[NVIDIA]] (Jensen Huang).
- **Also cited (no typed edge):** [[2026-08-06-garry-tan-own-your-intelligence|Tan's Startup School keynote, Aug 2026]], in which the owned asset is skill files and context; here he asks whether those skills could become weights.
- **Dangling** (single-source mention, deferred): Igor Babuschkin, River AI, xAI (named on seven source pages, mostly in passing), Grok, Colossus, Elon Musk, Perplexity AI, Applied Compute, Cappy (also on the Tan–Ugarte page), QM / Quartermaster (also on the Paper Club and Tan–Ugarte pages), Harvey.

## Related sources

- *supports*: [[2026-07-10-hugging-face-ceo-companies-done-renting-their-ai|Delangue (Hugging Face), Jul 2026]] describes companies moving production work from frontier APIs to open models as cost grows, and coding agents making training easier.
- *supports*: [[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai|Huang (Sequoia), Aug 2026]] contrasts centralized and decentralized intelligence and says open models can now beat closed ones in-domain.
- *supports*: [[2026-11-20-saedi-odd-lots-chinese-open-weight-models|Saedi (Minerva) on Odd Lots, Nov 2026]] describes a Qwen fine-tune for one task, its costs, and Harvey's legal model.
- *supports*: [[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|the YC Paper Club on the harness, Sep 2026]]: its OpenJarvis segment pays for a cloud model once to optimise a stack that then runs locally.
- *supports*: [[2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers|The Rise of AI Coworkers (Lightcone, Nov 2026)]], with the same hosts, on Cappy's captain agent, bot-to-bot communication and Grok Bot, which a host mentions here.

## Source quality

- **Transcript.** YouTube's auto-generated English track (`kind: asr`, from the transcript panel), no speaker labels. Babuschkin is named in the introduction, Garry Tan by the guest (*"Thank you, Gary"*), Jared only in the description; the wiki's earlier Lightcone pages name the hosts as Garry Tan, Diana Hu and Jared Friedman. Tan's turns are identified by his own OpenClaw and GBrain; other turns are *a host*. Read, not corrected in the raw file: *"Babushkin"* → Babuschkin (description spelling), *"Riverai AAI"* → River AI, *"Grock"* → Grok, *"Quen"/"Quan"* → Qwen, *"Cloud"* → Claude, *"Hong"* → Huang, *"Entropic"* → Anthropic. *"Fable 5.2"* is Claude Fable 5.2 (Jared says so); *"Astra 6.2"* is read as OpenAI's GPT-6.2 Astra, as on [[2026-11-20-saedi-odd-lots-chinese-open-weight-models|the Odd Lots page]]. **Not identified:** *"Alphar"* (a DeepMind project named with AlphaCode), *"neon"*, *"Scott Cooper"*.
- **Stills.** None reviewed. Jared shows the two descriptions and a results screen ([4:06](https://www.youtube.com/watch?v=78uR65ljtUU&t=246s)); the result here comes from the narration.
- **The test.** Described in under a minute. The narration does not say how Claude judged *"more convincing"*, how many examples were compared, or what the 1,000× compares (the description says *"cost to run"*). It demonstrates River AI's product on a show where a host says *"we're like heavily invested in the success of open source models"*.
- **Interest.** Babuschkin sells training, fine-tuning and inference, so his case that narrow fine-tunes beat frontier models and that agents make training easy is his market. Funding and revenue come from the description and a host, not from published accounts.
- **Unverified remarks.** That Applied Compute *"just got bought"*; that Jensen Huang is *"out"*; the Hugging Face incident; a Ramp guest's statistic that *"1% of startups are spending 80% of the token spend"*. The wiki holds no source for any of them.
