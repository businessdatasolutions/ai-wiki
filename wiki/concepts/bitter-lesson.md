---
type: concept
aliases: ["bitter lesson", "The Bitter Lesson", "Sutton's bitter lesson", "bitter-lesson-pilled"]
tags: [bitter-lesson, rich-sutton, scaling, compute, hand-engineering, context-engineering, agent-scaffolding, multi-agent-coordination, agent-harness]
confidence: 0.75
last_confirmed: "2026-12-24"
accessed_at: "2026-12-24"
source_count: 5
quality_score: 1
---

# Bitter Lesson

**General methods that scale with computation beat methods that build in human knowledge, and researchers keep having to relearn this.** The phrase comes from Rich Sutton's 2019 essay *The Bitter Lesson*. The essay is not in the wiki; every source here cites it from memory and applies it to its own layer of the AI stack.

## Working definition

[[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick (EconTalk, Dec 2026)]] gives the standard chess telling. From the 1970s, chess engines combined fast search with human knowledge: books of openings and endgames, and grandmasters as advisers. That is how the machine that beat Garry Kasparov worked. In 2017 AlphaZero learned chess only by playing itself and was soon better than any player. *"The beautiful handcrafted system based on thousands of years … of human experience is less good than a learning system that just throws brute force at this."* The lesson is bitter because it keeps coming back: *"AI can never do this … our skills and knowledge is really important, and then just more computing power solves a problem."*

In practice the sources use it as a test: if you are building something by hand that a model could learn or decide for itself, expect the next model to make your work unnecessary.

## The layers it is applied to

| Layer | Source | The hand-built thing that loses |
| --- | --- | --- |
| Code around the model | [[2026-03-12-oreilly-steve-yegge-wants-you-to-stop-looking-at-your-code\|Yegge (O'Reilly, Mar 2026)]] | heuristics, parsers and regexes written to make the AI smarter; he applies the lesson *"at least five times a day"* |
| Context and retrieval | [[2026-05-11-huber-chroma-rag-is-dead-agentic-search\|Huber (Chroma, May 2026)]] | hand-engineered chunking, retrieval and re-ranking: *"Stop hand engineering and as much as possible embrace the bitter lesson. Give agents great tools … and then just let the agents figure it out."* He expects context engineering to be *"folded back into the models"* |
| Retrieval, again | [[2026-10-28-hack-klein-browserbase-navigators-clickup-why-agents-keep-failing\|Hack (Browserbase Navigators, Oct 2026)]] | bespoke RAG pipelines; better to put good data in one place and let the agent decide what to fetch. He calls himself *"very bitter-lesson-pilled"* |
| Organization of many agents | [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai\|Mollick (EconTalk, Dec 2026)]] | management theory (spans of control, boundary objects, handoffs) that he expected agent swarms to need; swarms of tens of thousands of agents organized themselves |

Three sources describe the same move without the name. [[2026-06-11-kilpatrick-sequoia-model-eats-the-harness|Kilpatrick (Sequoia, June 2026)]] says scaffolding runs a few steps ahead of the model until *"the model eats the harness"* (see [[agent-harness]]). [[2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai|Maza (Kavak)]] dropped tens of thousands of function-decomposed agents when a new model arrived, because the lattice *"will constrain this level of intelligence"* (see [[multi-agent-failure-modes]]). [[2026-12-22-kaplan-penn-claude-building-for-the-next-model|Kaplan and Penn (Anthropic, on the Claude channel, Dec 2026)]] give it as advice to founders: build for a model three to six months out, and don't perfect the UI of an agent that *"can dramatically do something very different in two to three months"*; the moderator calls the shifting ground *"building on quicksand"*. They are listed here as instances, not as sources that use the term.

## What it implies for builders

- **Expect scaffolding to expire.** Harness code, retrieval pipelines and coordination structures are bets on what the current model cannot do. Plan for a short life and cheap removal.
- **Re-test "AI can't do this" at each release.** Mollick: *"If you're sufficiently bitter lesson[-pilled], you will challenge that assumption every time you have it."* The same advice appears on [[jagged-frontier]]: the frontier moves, so the map has to be redrawn. Penn (Anthropic) gives the timing: *"we tend to overestimate capability jumps on like a weekly or one month basis and then we really underestimate capability jumps over a year,"* so ideas that failed a year ago are worth trying again.
- **Prefer tools and guidance to fixed pipelines.** Huber and Hack both move the decision about what to retrieve from the pipeline to the agent.

## Related concepts

- [[agent-harness]]: its debate on whether harness gains are durable or transient is this page's question at the harness layer; the bitter lesson is the transient pole, and the page records sources on both.
- [[multi-agent-failure-modes]]: argues that most multi-agent failure is organisational and is fixed by designed structure, the opposite of Mollick's reading.
- [[software-3.0]]: programs moving into model weights, the same direction at the scale of software as a whole.
- [[jagged-frontier]]: where the lesson has not yet arrived, hand-built structure still pays.

## Debates and supersession

- **Hand-built structure still pays in production.** The [[agent-harness]] and [[multi-agent-failure-modes]] pages hold evidence, some of it measured, that specification, verification and orchestration improve agent systems today. The bitter-lesson sources offer no measurements: Yegge and Mollick give practice and anecdote, Huber and Hack are vendors whose products sit on the side of the lesson they recommend. The two positions fit if the lesson describes the direction of travel and the harness evidence describes the current state, but no source in the corpus tests that.
- **When does a structure become a constraint?** Maza dates the switch to one model release; Mollick dates his to the summer of 2026. Neither gives a method for telling in advance. Open question.
- **Work around now, or wait for the model? (added 2026-12-24)** The builders' bullets above say scaffolding expires. Kaplan, asked the question directly on [[2026-12-22-kaplan-penn-claude-building-for-the-next-model|the Claude channel's founder panel]], does not say wait: *"it just depends on value. But … we use a lot of workarounds,"* and clever workarounds at the level of prompts and transcripts are reasonable *"because … you don't want to wait to get your product working."* Penn draws the line at the interface instead: polish spent on pixels is the part most likely to be wasted. Both speak for the lab whose next model would make the work unnecessary.
- **The essay itself.** Sutton's essay is cited, never ingested. Mollick dates it to 2019 and links it to AlphaZero (2017). Ingesting it would let this page quote the original claim rather than its retellings.
