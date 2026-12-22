---
type: source
kind: video
title: "The Bittersweet Lesson of AI with Ethan Mollick"
author: ["Hoover Institution"]
publisher: "Hoover Institution (YouTube) — EconTalk; host Russ Roberts; guest Ethan Mollick (Wharton School, University of Pennsylvania; co-director of the Generative AI Labs at Wharton; author of Coexistence: The Next Phase of AI)"
url: "https://www.youtube.com/watch?v=ZFyQkwF73ak"
date_published: 2026-12-21
date_ingested: 2026-12-22
length: "~1:10:07 (transcript 546 ASR lines; 9 chapters)"
raw: "../../raw/videos/the-bittersweet-lesson-of-ai-with-ethan-mollick.md"
tags: [hoover-institution, econtalk, russ-roberts, ethan-mollick, wharton, coexistence, writing-with-ai, ai-fact-checking, metr, task-horizon, model-deprecation, model-personality, jagged-frontier, transcendence, emergence, copyright, consumer-surplus, delegation, management-as-meta-skill, research-taste, bitter-lesson, rich-sutton, alphazero, agent-swarms, self-organizing-agents, vibe-coding, personal-software, proactive-agents, ai-companionship, cultural-collapse, ai-welfare, claude-constitution, ai-governance, industrial-revolution-analogy, universal-tutor, active-learning, news-politics]
dynamic_capabilities:
  - digital-transforming/redesigning-internal-structures
  - digital-transforming/improving-digital-maturity
  - contextual/external-triggers
relationships:
  - type: supports
    target: 2026-10-09-mollick-hbr-how-ai-is-changing-strategy-four-skills
    via: "Same speaker, ten weeks apart, repeating the same claims: AI skills look like management skills, the Anthropic study in which managers out-coded coders, self-organizing agent swarms he did not expect, and the 2-18 weeks of work figure. EconTalk adds the bitter-lesson framing of the swarm surprise."
    confidence: 0.75
  - type: supports
    target: 2026-06-16-mollick-simon-sinek-ai-skills-experience-edge
    via: "Same speaker on writing with AI: AI prose has one voice ('Claude-speak'), so he keeps drafting himself and uses AI as a critic, as persona readers and as a fact-checker of his own text."
    confidence: 0.7
  - type: supports
    target: 2026-04-28-dellacqua-jagged-technological-frontier
    via: "A co-author retells where the jagged-frontier term came from and argues the jaggedness persists in late-2026 models; he recalls the consultant study finding that AI filled each person's weakest skills."
    confidence: 0.65
  - type: supports
    target: 2026-03-12-oreilly-steve-yegge-wants-you-to-stop-looking-at-your-code
    via: "Both apply Sutton's bitter lesson to daily practice and both have stopped reading the code agents write. Yegge: hand-written heuristics put you on the wrong side of the lesson. Mollick: management theory he thought agent swarms would need turned out to be unnecessary."
    confidence: 0.65
  - type: supports
    target: 2026-05-11-huber-chroma-rag-is-dead-agentic-search
    via: "The bitter lesson applied to the scaffolding around models. Huber: stop hand-engineering context and let agents figure it out. Mollick: stop hand-designing how agents coordinate, because large swarms organized themselves."
    confidence: 0.55
  - type: supports
    target: 2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering
    via: "Vibe coding raises the floor: the host, not a programmer, builds his own Hebrew vocabulary app by describing what he wants, and Mollick writes code in languages he does not know. Both call the models jagged."
    confidence: 0.6
  - type: contradicts
    target: 2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees
    via: "Whether to treat AI like a person. Mollick: 'the only way to make them work is to treat them like people'. Kropp et al.: framing agents as employees cut personal accountability and errors caught in a randomised experiment. Mollick means how you instruct the model; Kropp et al. mean how the organisation assigns responsibility."
    confidence: 0.55
  - type: supports
    target: 2026-10-06-kropp-bcg-so-what-lessons-from-an-all-ai-company
    via: "What is left for the human: deciding what to work on. Mollick: AI research taste is bad, and his intuition for interesting problems keeps him in the loop. Kropp: his agents executed well but were 'not good at … understanding what to do'."
    confidence: 0.55
  - type: supports
    target: 2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic
    via: "Working with agents becomes management. Mollick calls management 'the meta skill' of agentic work; inside Anthropic, 20% of surveyed staff describe their role shifting to managing Claudes and meta-work rose from 10% to 22% of sessions."
    confidence: 0.65
  - type: supports
    target: 2026-12-21-stapleton-researchers-using-gemini-still-hallucinates
    via: "AI as a research fact-checker and experimenter. Mollick's book fact-check found errors in the papers he cited, and an agent ran an original crime-data study for him; Stapleton shows a citation checker verifying 69 references and 129 claims, with a hallucination warning Mollick does not give."
    confidence: 0.6
---

# Mollick on EconTalk: the bittersweet lesson of AI (Hoover Institution, Dec 2026)

> What's left for humans when AI can do the research, write the code, and ask better questions than we can? Wharton's Ethan Mollick, author of Coexistence, joins EconTalk's Russ Roberts to explore that question as AI races ahead. They discuss AI's "jagged frontier," why directing AI agents looks a lot like managing people, and the "bitter lesson" that raw computing power keeps beating hard-won human expertise. Along the way, they cover an AI fact-checker that found errors in the papers Mollick cited, a vibe-coded Hebrew vocabulary app, and AI pop star Claudia. Ultimately, Mollick argues that AI is a human creation, not an alien force, and we still get to decide what we want it to be.
>
> — channel description, Hoover Institution (links, subscribe lines and disclaimer omitted)

## TL;DR

A 70-minute episode of **EconTalk** on the **[[Hoover Institution]]** YouTube channel, published 21 December 2026 and recorded on 30 November 2026. Host **Russ Roberts** talks with **[[Ethan Mollick]]** about his new book *Coexistence: The Next Phase of AI*, which came out about six weeks before the recording. Roberts is a heavy Claude user and says so often; Mollick is the more cautious of the two. The captions are auto-generated.

1. **Writing with AI, and AI that checks the sources.** Mollick still writes his own first drafts. The AI writes well, but in one voice (*"Claude-speak"*), and he worries more about anchoring: *"you start to anchor on its ideas"*. He uses it after drafting, as a critic, as naive and expert readers, and to fact-check. *"Not only did they spot errors in the book, but they spotted errors in the academic sources I was citing … Like table two has an error in this paper"* (2:01).
2. **A yardstick for how fast things move.** Citing [[METR]]: when his previous book came out, GPT-4 could do about four minutes of complex human work at a 50% success rate. When he handed in this draft in April 2026, the figure was 17 hours, *"and then we lost track like the benchmark no longer works"* (4:20). Some measures now suggest two to 18 weeks of work.
3. **The frontier stays jagged, but that may stop mattering.** *"There's a difference between won't be jagged anymore and the jaggedness won't matter to you"* (11:04). If a model is superhuman on both sides of a jag, the jag is academic. He also says the maximalist forecasters have been right so far.
4. **Delegating to agents is management.** Agents turned prompting into writing instructions for *"an outside team"*: the goal, what good looks like, how to test the result, when to report back. He cites an Anthropic study in which *"managers actually end up with better code much of the time than coders do"*, so *"management becomes the sort of meta skill"* (24:29).
5. **The bitter lesson, applied to himself.** Rich Sutton's 2019 essay: hand-built systems full of expert knowledge (chess engines with opening books) lose to learning systems that use brute computation (AlphaZero). Mollick, an organizational theorist, expected that coordinating thousands of agents would need management theory. Instead, swarms of tens of thousands of agents organized themselves (38:37).
6. **Vibe coding and proactive agents.** Roberts describes the Hebrew vocabulary app Claude built for him, which he changes by asking. Mollick has written *"millions of lines of code"* in languages he does not know, and companies tell him *"one coder is doing the work that 300 people were doing before and they don't know what to do about that"* (45:56). His personal agents now act unasked: one read his accountant's PDF, found an error and drafted an email for him to approve.
7. **AI is a human creation, so it is ours to shape.** Both reject the humans-against-aliens framing. Mollick worries that many people *"sit out"* the period, focus only on catastrophic risk, and leave the decisions about use to others. He wants regulation for externalities (*"the labs cannot moderate themselves"*), more democratic say, and far more building of public goods: a universal tutor, a universal second opinion in health care.

## The bitter lesson, and its bittersweet side

Mollick's version of Sutton's argument (35:59–39:16):

> *"The beautiful handcrafted system based on thousands of years … of human experience is less good than a learning system that just throws brute force at this. And we keep learning this bitter lesson over and over again."*

His own case. *"I thought that if we wanted to get AI to work in groups … we would have to use everything we've learned in management schools for this. We'd have to teach an AI about spans of control and boundaries and … boundary objects between organizations and how we do handoffs."* Then, he says, AI companies used swarms of *"tens of thousands, hundreds of thousands of agents"* on the Navier-Stokes problem, and the swarms organized themselves; he recently ran a swarm of thousands of agents that coordinated *"without me giving them any instructions"* (the ASR reads "Fable 52,000 agents": probably the Claude Fable 5.2 model, with a count the captions garble). His rule: *"If you're sufficiently bitter lesson[-pilled], you will challenge that assumption every time you have it."*

The bittersweet part is Roberts's. He calls this *"the best moment of AI"* for a researcher, with Claude as *"the colleague you wish you had"*, but expects losses: mathematicians whose *raison d'être* may be gone, and perhaps songs and poems better than any human's, which would leave him *"sad"*. Mollick agrees that *"gains will come with losses"*: proof-finding was only part of what made mathematics valuable, and chess is still played though machines win it. His own song experiment shows the worst case. Claude wrote the lyrics and the video, and his only job was pasting lyrics into Suno: *"my job was moving a mouse around for the AI … on its instructions, which is … sort of the nightmare scenario for what work looks like"* (40:08).

## What still keeps the human in the loop

- **Research taste.** *"Thank goodness the AI's research taste is bad … what keeps me in the loop right now is I have an intuition for interesting problems. I can easily check the results … I can explain them to people better than the AI can. Those … may not be durable skills"* (32:20).
- **The AI researcher.** He gave an agent a question for a social-media post: did the new Grand Theft Auto reduce crime, as earlier violent games may have? It checked the literature, downloaded new crime statistics and came back with *"a really good … strongly identified argument"*: a reduction in some countries but not in others. *"I have infinite number of like superpowered PhDs"* (32:04).
- **Better questions.** Opus 5.5 is *"really good at … what questions am I not asking"*. Fed his book, it found that an implication of chapter 2 contradicted one in chapter 8: *"No one has ever spotted this"* (30:09).
- **Humans are jagged too.** In his first consultant study, AI *"was often used to fill in the blanks where people were worse."* Managers need the big picture, not every skill (26:46).

## Other claims

- **Why AI beats the average answer.** Two concepts. *Emergence*: models gain abilities they were not trained for. *Transcendence*: LLMs *"often act like a poll of experts"*, pulling answers from the expert part of the data rather than the internet's average (18:19).
- **Models you cannot keep.** Labs retire models without notice. *"My early academic papers on AI are written about GPT-4. You cannot access GPT-4 anymore … There is no way to replicate those findings"* (7:14). The products are *"slapdash coded together"*: *"if the LLMs themselves were not so effective … this would be like product crime everywhere"* (8:43).
- **Copyright.** Roberts declined to join the authors' suit against Anthropic over training on books; his consumer surplus from Claude is worth far more than the payout. Mollick sees both sides: the outrage of artists trained on to be replaced, and his own gain when AI recommends an obscure book he wrote.
- **What people use chatbots for.** Roberts quotes a September 2025 usage study from the book: companionship and emotional support under 3% of messages, programming just over 4%, and nearly 80% in practical guidance, information seeking and writing. The study is not named on air.
- **Treating models as people.** *"The only way to make them work is to treat them like people. The more you treat them like machines, the worse off you are"* (48:37).
- **AI content and cultural collapse.** Much AI content is rehashed because people have few new ideas for prompts: *"we do kind of fall into a little bit of a cultural collapse"* (50:32). Claude-made art is strongest on Claude topics such as consciousness and replacing humans.
- **AI welfare.** He does not think current systems are conscious. He lists three possible obligations: to the AI if it is conscious, to ourselves so we do not practise cruelty, and out of fear, since *"we're in the training data"* (54:07).
- **Governance and the Industrial Revolution.** Living through the Industrial Revolution *"was kind of rough"*. Citing Alex Imas, now an AGI economist at Google DeepMind, he says governments have more macroeconomic policy tools than in the 1800s and should use them, plus certification and safety rules even at an efficiency cost.
- **Education.** GPT-4 was already a good tutor, and *"190 models better than GPT-4 … 19 of those can run on your phone"* (1:08:58). Active learning beats lectures, but students in a Harvard experiment *"think they've learned less"* because they *"expose their ignorance"*. His lab released an open-source, agent-based simulation tool for teachers the week before.

## Dynamic-capabilities reading

- **`digital-transforming/redesigning-internal-structures`**: work with agents becomes management of an outside team, and firms where one coder does the work of 300 *"don't know what to do about that"*. He asks how to *"shape organizations so that AI is … reinforcing what humans can do well"*.
- **`digital-transforming/improving-digital-maturity`**: the individual playbook (draft yourself, then use AI as critic, persona reader and fact-checker; ask it what it can build for you) and the education agenda (a universal tutor, active learning).
- **`contextual/external-triggers`**: the capability jump from four minutes to 17 hours of work in two years, agents arriving about a year before the recording, and self-organizing swarms.

## How it connects

- [[jagged-frontier]]: one of the term's authors on its persistence and on *"undiscovered jaggedness"* such as research taste, for which we lack words.
- [[bitter-lesson]]: the episode's centrepiece; Mollick extends it from features and context to the organization of agent swarms.
- [[agent-oversight-and-delegation]]: instructions as management; a proactive agent that drafts an email and asks before sending; a user who no longer reads the code.
- [[multi-agent-failure-modes]]: his claim that swarms self-organize sits against that page's finding that most multi-agent failure is organisational.
- [[vibe-coding]]: Roberts's personal app, and code as the engine behind AI research tasks.
- [[durable-skills]]: research taste, checking and explaining, which Mollick doubts will last.
- [[automation-vs-augmentation]]: the human as the AI's mouse-mover, against organizations designed so AI reinforces people.
- [[responsible-ai]]: retired models, copyright, AI welfare, labs that cannot moderate themselves.
- [[ai-in-research]]: AI as fact-checker of his book and runner of an original study, and his worry that drafting with AI makes *"your ideas become its."*
- [[ai-employment-effects]]: the Industrial Revolution analogy and Imas on policy tools.

## Related in this wiki

- [[2026-10-09-mollick-hbr-how-ai-is-changing-strategy-four-skills|Mollick on HBR IdeaCast (Oct 2026)]] makes the same management, swarm and Anthropic-study points to a leadership audience; [[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Mollick on A Bit of Optimism (June 2026)]] covers the same writing advice.
- [[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua et al.]], the study that named the jagged frontier, which Mollick co-wrote.
- [[2026-03-12-oreilly-steve-yegge-wants-you-to-stop-looking-at-your-code|Yegge (O'Reilly)]] applies the bitter lesson *"five times a day"* and argues for not looking at agent code; [[2026-05-11-huber-chroma-rag-is-dead-agentic-search|Huber (Chroma)]] applies it to context engineering.
- [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy (Sequoia)]] names vibe coding as raising the floor; Roberts's Hebrew app is a case.
- [[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|Kropp et al. (HBR)]] measure a cost of anthropomorphizing agents that Mollick's *"treat them like people"* does not address; [[2026-10-06-kropp-bcg-so-what-lessons-from-an-all-ai-company|Kropp's all-AI company]] found agents poor at deciding what to do, close to Mollick's point about research taste.
- [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Wilmers et al. (Anthropic)]] measure the shift to managing agents inside one firm.
- [[2026-12-21-stapleton-researchers-using-gemini-still-hallucinates|Stapleton]], in this batch, shows AI citation checking at work, and its hallucination rate.
- [[2026-12-14-mastroianni-econtalk-desire-ai-future-of-work|Mastroianni on EconTalk]], recorded twelve days earlier with the same host, argues the labour side: displacement forecasts deserve a steep discount.

## What was actually ingested

The full episode (1:10:07, `length_seconds: 4207`) from YouTube's auto-generated English captions via the transcript panel: 546 timestamped lines in nine chapters. Quotes are cleaned for ASR errors: *Ethan Malik* → Mollick, *Econ Talk* → EconTalk, *clawed speak* → Claude-speak, *GPD4/GBD4* → GPT-4, *Opus 55* and *five opus 5.5* → Opus 5.5, *reman hypothesis* → Riemann hypothesis, *Gary Caspro* → Garry Kasparov, *Sunno/Puno* → Suno, *Alex Emis* → Alex Imas, *Tyler Cowan* → Tyler Cowen, *Nicholas Boston* → Nick Bostrom, *general lab* → Generative AI Lab. Filler words are dropped and elisions marked. The swarm count (*"Fable 52,000 agents"*) is ambiguous in the ASR and is paraphrased, not quoted. **No stills**: a two-person video conversation with no slides, charts or on-screen references in the narration. A hand-checked grid of frames at 30-second intervals (2026-12-22, no Gemini call) found only the two speakers.

## Linked entities and concepts

- [[Ethan Mollick]], guest; updated in this ingest.
- [[Hoover Institution]], channel; promoted to an entity in this ingest (second source, with [[2026-12-14-mastroianni-econtalk-desire-ai-future-of-work|the Mastroianni episode]]).
- [[Anthropic]] (Claude, the cited managers-as-coders study, the copyright suit, the constitution), [[OpenAI]], [[Google]] (the three-way model race), [[Google DeepMind]] (Alex Imas; AlphaZero), [[METR]] (the task-horizon yardstick).
- Concepts: [[jagged-frontier]], [[bitter-lesson]], [[agent-oversight-and-delegation]], [[multi-agent-failure-modes]], [[vibe-coding]], [[durable-skills]], [[automation-vs-augmentation]], [[responsible-ai]], [[ai-employment-effects]], [[dynamic-capabilities]].

**Dangling** (single-source mention, deferred): Russ Roberts (host of both EconTalk episodes; a host, not an author), Rich Sutton, Alex Imas, Tyler Cowen, Suno, Claudia (AI pop act), Coexistence (the book), Generative AI Labs at Wharton.

## Scope and reliability

A conversation between two enthusiasts. Roberts is openly a fan of Claude and says so repeatedly; Mollick is the more measured voice but makes several claims without sources: the Anthropic managers-as-coders study, swarms solving the Navier-Stokes problem, AI *"solves the Riemann hypothesis"*, 300-to-one coder productivity, and the 190 models better than GPT-4. These are his statements, not checked here. The managers-as-coders study is probably [[2026-06-16-anthropic-economic-index-agentic-coding-returns-to-expertise|Hitzig et al. (Anthropic Economic Index, June 2026)]], where management occupations scored slightly above software engineers on verified success in code-producing sessions; that report treats the gap as small and possibly a measurement artefact, which is weaker than *"better code much of the time."* The METR figures are consistent with what the wiki holds on [[METR]]. The managers-as-coders study and the 2–18 weeks figure also appear, equally unsourced, in [[2026-10-09-mollick-hbr-how-ai-is-changing-strategy-four-skills|his HBR episode]]. Two tensions are worth noting: transcendence (*"a poll of experts"*) sits uneasily beside his own *"cultural collapse"* point, and *"treat them like people"* sits against Kropp et al.'s experiment. The episode was recorded three weeks before publication; model names refer to late November 2026.
