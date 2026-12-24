---
type: concept
aliases: ["AI in research", "AI for science", "AI in science", "AI and scientific research", "AI research tools"]
tags: [ai-in-research, ai-for-science, research-frontier, idea-correlation, novelty, citation-checking, literature-review, fact-checking, verification, research-productivity, breakthrough-innovation]
confidence: 0.75
last_confirmed: "2026-12-24"
accessed_at: "2026-12-24"
source_count: 8
relationships:
  - type: supports
    target: micro-productivity-trap
    via: "research is a domain where individual gains (more papers, faster checks, better average ideas) need not raise the aggregate (a field's best ideas); Liang's model makes the gap formal and shows it can turn negative"
quality_score: 1
---

# AI in Research

How AI changes the production of research: what it does for an individual researcher, and what it does to a field's output as a whole. The wiki's sources split cleanly along that line, and the two levels can point in opposite directions.

This page was created on 2026-12-22, when one batch brought in a theory paper on AI and the research frontier, a creator's survey of Gemini research tools, and an economist's account of AI checking his own work. Four sources already in the wiki treated parts of the question.

## Working definition

AI used inside the research process: finding and reviewing literature, checking references and claims, generating ideas, writing and running experiments, analysing data and communicating results. Distinct from [[ai-benchmarks]], which measure AI on research-like tasks, and from AI research, which builds AI.

## The individual researcher: faster checks, more output

- **References and claims.** [[2026-12-21-stapleton-researchers-using-gemini-still-hallucinates|Stapleton (December 2026)]] shows [[Antigravity]]'s science plugins: a literature review writer and a Citation Checker that tests each attributed claim against the paper cited. Google's testimonial: 69 references and 129 claims verified in minutes. A 16-line deep research skill sends parallel sub-agents to primary sources and returns a cited report.
- **Fact-checking and questioning.** [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk (December 2026)]]: fact-checking his book, the latest models found errors in the academic sources he cited, and they find contradictions between chapters that no reader had spotted. He still writes his own first draft, because working with AI anchors you on its ideas until *"your ideas become its."*
- **Experiments.** Stapleton relays Gemini 4 Neon reimplementing a neural cellular automata paper and training it in about 23 minutes, and writing a reinforcement learning algorithm from scratch.
- **Measured at model level.** The [[2026-04-30-ai-index-report-2026|AI Index 2026]] (chapter 5) finds frontier models beating human chemists on average on ChemBench while scoring under 20% on astrophysics replication and 33% on Earth observation questions, and small domain models (111M and 200M parameters) beating far larger ones. The capability is jagged; see [[jagged-frontier]].

## The field: more ideas, not necessarily better best ideas

- **Theory.** [[2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas|Liang (Stanford Digital Economy Lab, December 2026)]]: if AI makes ideas cheaper and better on average but more correlated, and a field's value comes from its best ideas, then with Gaussian idea quality AI access lowers the frontier to a fixed fraction of its no-AI level in large communities and leaves every researcher worse off. With a power-law tail, an index weighing extra ideas against lost independence decides the sign. Her takeaway: *"go beyond individual level measures of AI's impact on science."*
- **Field evidence on novelty.** [[2026-04-29-boussioux-crowdless-future|Boussioux et al. (2024)]]: GPT-4-assisted solutions were higher in quality and value but lower in novelty than a human crowd's, 7.9 percentage points less likely to reach top novelty, with fewer extreme outliers. A *differentiated search* prompt that tells the model to tackle a different problem each time kept novelty close to the crowd's.
- **The long trend.** [[2026-08-05-frey-bloomberg-trumponomics-why-ai-isnt-boosting-productivity|Frey (August 2026)]]: patents and publications are up while research productivity and breakthrough innovation are down, *"we're getting less transformational output."* He describes a trend of decades, not an effect of generative AI; Liang's model gives one way AI could deepen it.
- **The bottleneck is judgment.** [[2026-05-21-jones-stanford-gsb-ai-and-our-economic-future|Jones (May 2026)]]: with 100 million times the transistors he is not 100 million times more productive at research, because *"I have to figure out what data to put in those matrices, or what questions to ask, what theory to test. It's a weak-link problem."*

## Verification as the binding constraint

The tool sources end on checking. Google's own caveat for Citation Checker is that judging whether a nuanced claim is supported by its reference *"is often a fuzzy task that requires domain judgment."* The report Stapleton reads has Gemini 4 Neon hallucinating more than lighter models because it declines to answer less often (see [[responsible-ai]]). Frey's *verification tax* puts the same constraint at the level of the economy: AI saves production time minus checking time. In the Liang seminar's Q&A, a questioner citing Weitzman notes that when ideas become cheap, the constraint moves to judging them, which her model leaves out. Mollick's case runs the other way: AI as the checker of human work.

## Debates and supersession

- **Does AI correlate ideas or diversify them?** Liang assumes correlation and says it is not yet measured. Boussioux measures lower novelty in one setup and shows a prompt that largely avoids it. In the Liang Q&A, AlphaFold and AI-enabled newcomers ("lost Einsteins") are offered as cases where AI could widen the search. **Open**; the sign of Liang's result depends on it.
- **Individual measures against field measures.** The corpus holds many individual productivity claims and no field-level measure of AI-assisted research, such as the similarity of papers over time. Every claim that AI accelerates science is, so far, a claim about individuals.
- **Most tool evidence is vendor or creator testimony.** The Citation Checker figure is a testimonial without an error rate; the hallucination figures come from an unnamed report and are unclear in the audio.
- **A model lab's forecast (added 2026-12-24).** [[Jared Kaplan]], Anthropic's chief science officer, closes [[2026-12-22-kaplan-penn-claude-building-for-the-next-model|a founder panel on the Claude channel]] with *"the engine of … progress of the last few hundred years is science,"* advising founders to *"build for scientists"* *"because models are going to be able to move science a lot faster."* He also expects formal verification of code, *"in the next year or two,"* because the models *"are extremely good at math and at coding."* Both are forecasts by the maker of the models, given without evidence, and both are about speed; neither addresses the field-level question this page raises.
- **Confidence held at 0.75.** The page's central tension rests on one theory paper and one field study; the tool side rests on testimony.
- No supersession events.

## Related concepts

- [[micro-productivity-trap]] — the general gap between individual gains and aggregate value; research is the case where the aggregate is the best ideas.
- [[generative-ai]] — the *sea of sameness* in markets, and its research form.
- [[jagged-frontier]] — uneven AI capability across science tasks.
- [[responsible-ai]] — abstention, verification and disclosure of AI use in research.
- [[document-intelligence]] — grounding outputs in sources; citation checking runs it in reverse.
- [[agent-harness]] — research capability delivered as skills and plugins in a harness.

## Open questions

- Is AI-assisted research output in a given field becoming more similar? It is measurable from publication text, and nothing in the wiki measures it.
- Is idea quality in a given field closer to Gaussian or to power-law? Liang's result turns on it.
- What are the error rates of AI citation checkers against careful human checking?
- Do research incentives (novelty rewards, selection committees) offset correlation, as the Liang Q&A suggests?
