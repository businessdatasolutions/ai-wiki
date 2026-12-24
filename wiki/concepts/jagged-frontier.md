---
type: concept
aliases: ["jagged frontier", "jagged-frontier", "jagged technological frontier", "AI capability frontier", "jagged intelligence", "jagged skills", "jagged-intelligence", "animals vs ghosts", "ghosts not animals"]
tags: [jagged-frontier, jagged-intelligence, AI-capabilities, knowledge-work, productivity, automation, augmentation, verifiability, animals-vs-ghosts]
confidence: 0.95
last_confirmed: "2026-12-24"
accessed_at: "2026-12-24"
source_count: 34
relationships:
  - type: supports
    target: automation-vs-augmentation
    via: "per-task fit determines whether AI augments or harms — empirical mechanism"
  - type: instance-of
    target: generative-ai
    via: "characterizes the capability profile of GPT-class models specifically"
quality_score: 0.99
quality_notes: ['1 near-empty section(s)']
---

# Jagged Frontier

The boundary of what current AI systems can do well — described as **"jagged"** because tasks of similar perceived difficulty for humans can fall on opposite sides. Inside the frontier, AI assistance helps; outside, it harms. The frontier is **invisible** (workers can't easily tell which side a task sits on without inspection) and **moving** (it expands with model improvements).

## Working definition

Per [[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua et al. (2026)]], who introduced the term:

> "Tasks that appear to human knowledge workers to be of similar difficulty may be performed either better or worse by humans using AI. Within this jagged frontier, AI can complement human work. However, outside the frontier, AI output is inaccurate, is less useful, and can degrade human performance."

The "jagged" descriptor distinguishes it from a smooth, monotonic capability gradient: AI is unexpectedly good at some tasks (idea generation) and unexpectedly bad at others that look easy (e.g., basic math, multi-source triangulation requiring close reading).

## Key claims

### Empirical anchor: BCG field experiment ([[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua et al. 2026]])

- 758 [[Boston Consulting Group|BCG]] consultants, randomized into control / GPT-4 only / GPT-4 + overview, across two task arms (one inside-frontier, one outside-frontier).
- **Inside the frontier**: AI users +12.2% completion, +25.1% faster, +33.9% quality (Cohen *d* ≈ 0.96).
- **Outside the frontier**: AI users 19 percentage points *less* likely to be correct (84.5% control → 60.0% / 70.6% AI conditions).
- Same model (GPT-4), same elite users, same task domain — the jaggedness is a property of the *task-AI fit*, not user skill or model selection.

### Subjective coherence persists when correctness fails

- Outside-the-frontier AI users produced *more confident, more coherent* recommendations even when their answers were wrong (subjective coherence quality higher with AI in both correct- and incorrect-answer subgroups).
- Implication: AI improves *presentation* irrespective of *substance*, which can mask poor performance from supervisors and clients.

### Two adaptation patterns

The Dell'Acqua paper's qualitative analysis identifies two effective-user strategies:

- **Centaurs** — alternate between AI and human work, switching task-by-task.
- **Cyborgs** — deeply intertwine AI into the workflow with continuous human-AI co-production.

### Convergence with adjacent measurement frameworks

The jagged-frontier concept is consistent with and extended by:

- [[2026-04-28-anthropic-economic-index-q4-2025|Anthropic Economic Index]] — task-level success rate falls slightly with task complexity (70% → 66% from sub-HS to college-level), while speedup rises sharply; the speedup-times-success product is positive but uneven across tasks.
- [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|Brynjolfsson, Li & Raymond (2025)]] — within customer support, the AI declines to suggest when training data is insufficient, an explicit acknowledgement that the system has bounded reliability.
- [[ai-benchmarks]] — METR's task-horizon work measures the duration of tasks an AI can complete with 50% success, providing a related but methodologically distinct picture of capability scope.
- [[2026-04-29-boussioux-crowdless-future|Boussioux et al. (2024)]] — in creative ideation, HAI solutions occupy a more *incremental* search space proximal to existing ideas, while human-crowd solutions exhibit more variable search at both the bottom and top extremes of novelty. The paper attributes the pattern to LLMs' training-data confinement, formal-rationality bias, and convergence toward the statistical mean. This is one face of jaggedness: AI is strong on value/quality and weak on extreme-novelty.
- [[2026-04-30-ai-index-report-2026|AI Index 2026]] — the term "jagged frontier" is now part of the AI Index narrative (Top Takeaway #4). The report's anchoring example: **Gemini Deep Think wins gold at the IMO** while the top model reads analog clocks correctly only **50.1%** of the time. AI agents on **OSWorld** leapt from 12% → ~66% task success in one year, yet still fail roughly **1 in 3** structured-benchmark attempts. Robotic manipulation in software simulations (RLBench) reaches 89.4%, but real-world household-task success is only 12%.
- [[2025-10-05-patwardhan-et-al-openai-gdpval|GDPval (OpenAI 2025)]] — jaggedness **by occupation and modality**, measured on real deliverables: across 44 occupations, different models win on different file types (Claude Opus 4.1 stronger on `.pdf`/`.xlsx`/`.ppt` aesthetics; GPT-5 stronger on pure text and instruction-following), and the most common loss reason is *failing to fully follow instructions* — a frontier that is uneven not just across tasks but across **deliverable formats and competence dimensions**. GDPval also shows the frontier is *steerable*: more reasoning effort, context, and scaffolding move it (a self-check prompt cut PowerPoint formatting errors 86%→64%).
- [[2026-06-12-argenti-hbr-thrive-alongside-ai-mindset-not-skillset|Argenti (HBR 2026)]] — the practitioner restatement of the jaggedness *trajectory*: AI has gone "from pretty good at simple tasks and terrible at complex tasks to **excellent at simple tasks and pretty good at complex tasks**." The frontier is jagged *and moving outward*, which is why Argenti argues against anchoring one's value to any fixed "10% AI can't do."
- [[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Mollick (A Bit of Optimism, June 2026)]] — the **term's originator restating it for a general audience**. Ethan Mollick is a co-author of the [[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua et al.]] BCG study that introduced "jagged frontier"; in this podcast he uses it to argue *the demand for your labour rises where AI is bad* (your voice, getting a joke) and that the differentiator becomes **taste** as the rest commoditises. He pairs it with the [[durable-skills]] move (experience lets you know which side of the frontier a task sits on) and the *evaluation-not-generation-is-the-bottleneck* claim — the jagged frontier as the reason expertise still pays.
- [[2026-06-17-priest-atlantic-pwc-ai-agents-changing-business|Priest (PwC, June 2026)]] — practitioner corroboration from a different angle: rather than *which tasks* fall on which side of the frontier, Priest observes that *which users* extract the most value is also uneven — "the best talent gets the most from AI," across coding and (anecdotally) music-making, despite equal platform access. This user-level unevenness sits in tension with the "equalizing effect" documented on [[automation-vs-augmentation]] (low-skill workers gaining most in Brynjolfsson's controlled customer-support RCT) — see that page's Debates and supersession section for the open question this raises.

### Mechanism: the frontier is invisible

Workers cannot reliably tell ex ante which side of the frontier a given task sits on. Effective use therefore requires:

- Workflow-level inspection to identify deviations from human-only baselines.
- Meta-cognitive skill to assess AI fit task-by-task.
- Calibration against demonstrated performance, not perceived task similarity.

### Cause-of-jaggedness: verifiability + labs care ([[Andrej Karpathy]], [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia AI Ascent 2026]])

Where Dell'Acqua *describes* the jagged frontier (the *task-level observation*), [[Andrej Karpathy]]'s [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia AI Ascent interview]] (29 April 2026) supplies the **causal mechanism** at the training-process level — and renames the phenomenon **"jagged intelligence" / "jagged skills"** at the model side (vs. "jagged frontier" at the task side).

Karpathy's framing:

> *"Traditional computers can easily automate what you can specify in code, and this latest round of LLMs can easily automate what you can verify."*

The mechanism, as he describes it:

1. Frontier labs train these LLMs in **giant reinforcement-learning environments**. Models receive verification rewards.
2. Models **peak on verifiable domains** (math, code, adjacent areas) and stay rough elsewhere.
3. **Two factors** combine to make a domain "fly" or "struggle":
   - **Verifiable**: the domain has a check function (correctness can be scored automatically).
   - **Labs care**: the domain made it into the data distribution / RL environment mix because it was *commercially or strategically valuable to the labs.*
4. Without one of these, you're "out of the RL circuits" — your application has to pull a fine-tuning lever itself.

The **chess anecdote** Karpathy uses to make "labs care" concrete:

> *"From GPT-3.5 to GPT-4 people noticed that chess improved a lot, and a lot of people thought 'oh well, it's just a progression of capabilities.' But actually, a huge amount of chess data made it into the pre-training set. Someone at OpenAI decided to add this data, and now you have a capability that just peaked a lot more. So we are slightly at the mercy of whatever the labs are doing, whatever they happen to put into the mix."*

The implication: capability gains are **not uniform across domains** — they are *editorial* (decisions made by labs about what to include in training data and RL environments). A domain in 2024 that received no special attention might be added to the mix in 2025 and produce a step-change improvement; a different domain might never receive that attention and remain rough indefinitely.

#### The canonical 2026 jaggedness story (replacing "letters in strawberry")

Karpathy explicitly retires the older example (the model getting *"how many letters in strawberry"* wrong) — *"the models now patch this, I think"* — and replaces it with a 2026 version:

> *"Opus 4.7 will simultaneously refactor a 100,000-line codebase or find zero-day vulnerabilities, and yet tells me to walk to a 50-meter-away car wash because it's so close. This is insane. And to whatever extent these models remain jagged, it's an indication that number one maybe something's slightly off, or number two you need to actually be in the loop a little bit and you need to treat them as tools."*

The car-wash example is now the wiki's canonical jaggedness illustration. It captures the *qualitative* shape of the phenomenon better than benchmark statistics: simultaneous mastery of high-value verifiable domains and embarrassing failure on low-value reasoning the model wasn't optimised for.

#### Operational implications for builders

> *"You have to actually explore this thing that they give you that has no manual… you have to figure out which circuits you're in in your application. And if you're not in the circuits, then you have to really look at fine-tuning and doing some of your own work."*

- **Identify which RL circuits your application sits in.** Verifiable + labs care → flies; otherwise → struggles.
- **Build your own RL environments where labs aren't.** [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy 2026]]'s founder advice: *"If you are in a verifiable setting where you could create these RL environments or examples then that actually sets you up to potentially do your own fine-tuning and you might benefit from that. That is fundamentally technology that just works."*
- **Stay in the loop**, treat models as tools, do not over-trust capability transfer across "similar-looking" tasks. This restates the Dell'Acqua observation in cause-and-effect form.

- **A founder building the check function for a domain outside the circuits** (added 2026-10-03). [[2026-09-30-demaree-onebrief-ai-military-planning|Grant Demaree (Onebrief, YC Root Access, Sept 2026)]] makes the verifiability argument for military planning: *"what made that possible with AI was an error signal where you could tell is this code good or not through a fast feedback loop. That's generally missing in military operations. And our view is that the only way to get there is through simulation."* Onebrief's answer is a planet-scale, physics-based war-game simulation: AI-generated plans are played out in it, and an after-action review feeds the next version of the plan. The talk presents this as a loop for improving plans. It does not say whether models are trained or fine-tuned on it, and it reports no results. [[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark|Allen & McDonald]] use a simulation the other way, as a benchmark, and found the newest frontier models regressing on a business strategy simulation.
- **An operator's closed-loop account** (added 2026-11-16). [[2026-11-04-stanford-hai-confronting-our-ai-future-business-of-ai|Bosworth (Meta CTO) at Stanford HAI, Oct 2026]]: *"Coding is a weird cheat code inside of AI learning… AI loves a closed loop. It loves the ability to have a hypothesis and then an ability to immediately test that hypothesis against ground truth… Most things that we do don't have this property."* He adds that better coding also improves the models in adjacent kinds of reasoning, and that Meta engineers now find where models are weak at coding and supply examples of good work there.

### Cause-of-jaggedness: optimization vs satisficing — the cognitive-science floor ([[2026-06-25-guilbeault-stanford-gsb-what-ai-cant-do-and-why|Guilbeault / Stanford GSB 2026]])

Where Karpathy locates the jaggedness in the *training process* (verifiability + what labs reward), **Douglas Guilbeault** (Stanford GSB) offers a deeper, *cognitive-science* account of why the frontier may stay jagged in principle. His distinction: LLMs are **optimizers** — brute-force statistical prediction over massive data ("every sentence ever created on the internet" to fill one masked word) — whereas humans are **satisficers** (Herbert Simon) who "do a lot with a little," reaching good-enough models under heavy constraint and adapting in real time. The load-bearing limit-claim: human learning is characterized by **conceptual leaps** — a jump from a *random state to an ordered state* (his social-learning paper finds behavior that is random until a tolerance threshold, then suddenly converges) — plus non-statistical mechanisms (**metaphor/analogy**, an aesthetic "vibes" sense, harnessing disorder). LLMs "move step by step in a continuous way" within an already-understood space and are fed "highly structured data perfectly designed to be learned from" — a crutch humans never had. If correct, the jaggedness isn't only an artifact of *which* domains labs verify; it reflects a **structural mismatch** between optimization-over-clean-data and the human capacity to make meaning from genuine chaos. This is the wiki's first account locating the frontier's *cause* below the model-training level, in the nature of the learning problem itself. (Caveat: Guilbeault's own forthcoming results show LLMs replicating the *optimizer* pattern in his experiments — evidence for the floor, but the limit is a hypothesis the field "doesn't have a full theory for," not a settled result.)

### Animals vs ghosts ([[Andrej Karpathy]])

Within the jagged-intelligence framing, [[Andrej Karpathy]] adds a **mindset framing** for *what kind of intelligence* the wiki should treat LLMs as:

> *"We're not building animals; we are summoning ghosts. Jagged forms of intelligence shaped by data and reward functions, but not by intrinsic motivation or fun or curiosity or empowerment — things that came about via evolution."*

He explicitly discounts the framing's operational power as *"a little bit of philosophising"* — but it does change three things about how to work with these systems:

- **No anthropomorphic levers.** *"If you yell at them, they're not going to work better or worse — it doesn't have any impact."* Strategies that work on humans (motivation, encouragement, deadlines) don't transfer.
- **No assumption of intrinsic drive.** The LLM doesn't get bored, curious, or empowered. There is no inner motivation pushing it toward a goal you didn't explicitly specify.
- **Substrate awareness.** *"Statistical simulation circuits where the substrate is pre-training, like statistics, and then there's RL bolted on top."* The model is the sum of these — not an animal mind.

The animals-vs-ghosts framing is held in the wiki as a **mindset convention**, not a recipe. It belongs alongside the verifiability mechanism above because both are about *what kind of intelligence the jaggedness reveals* — patchy, discontinuous, statistically-shaped, no underlying continuous-self that smooths over discontinuities.

## Practical implications

- **Don't generalize AI capability across tasks** that "feel similar."
- **Centaur/Cyborg strategies are post-hoc descriptions of effective use**, not prescriptions; both can fail when applied indiscriminately.
- **Familiarity training can backfire**: in the Dell'Acqua experiment, the GPT + overview condition performed *worse than GPT-only* on outside-the-frontier correctness — more familiarity led to more over-reliance.
- **The practitioner-operational form: probability × impact × detectability**. [[2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy|Böckeler 2026]] (Thoughtworks at QCon London) offers a risk-assessment trio for *how much human supervision a given task warrants*: probability of AI error in *this* context (assessed by knowledge of the context given to the agent + experience using the tool for similar tasks + requirement clarity), impact if it errs (proof-of-concept vs critical-path), and detectability of the error (quality of feedback loops). Of the three, only the first is genuinely new — the other two are pre-existing engineering judgement applied to a new tool. Böckeler's framing: *"you have to be this tall to ride the roller coaster — you have to be this tall to reduce supervision"*. The trio is the practitioner's operational expression of the jagged-frontier insight: don't assume capability, *assess* it per-task.
- **The "skill we thought was ours" inversion** ([[2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs|Thompson 2026 (NYT The Daily)]]): the wiki's cleanest **expository** statement of jaggedness for a general audience. Thompson invokes the chess/speech historical inversion — *"Back in the '80s, it seemed like chess was so hard to play there was no way a computer was going to do it. But it seemed like speaking — that's easy. Surely a computer should be able to just speak. But it turned out that chess was actually easier for computers to do than to learn to speak."* — and generalises: *"things that we thought maybe were 'oh, this is my big skill' — yeah, that's not really your skill. Your skill lies elsewhere."* Operationally for working developers: the technical writing-the-code work they thought defined the craft is the more-automatable part; the communication, priority-setting and deciding-what-to-build work they took for granted is the less-automatable part. Direct convergence with the [[durable-skills]] frame and complementary to Dell'Acqua et al.'s controlled-experiment empirical anchor.
- **Methodological critique of percentage-of-job decomposition** ([[2026-05-31-benedict-evans-rational-conversation-on-where-ai-is-actually-going|Evans / Lenny's Podcast May 2026]]). Evans accepts the jagged-frontier concept (he names it explicitly) but rejects the methodology that decomposes a profession into percentage-automatable tasks: *"You can't look at a senior partner at a law firm and say, well 17% of their work could be automated. This is horseshit ... ironically this is the logical systems problem. The expert systems problem ... you start building up logical steps. So you make an edge detector and then you make a third detector and you make an eye detector and you make an ear detector and 15 years later you've got 700 steps and it doesn't work."* Evans's view is that the **frontier** is real and observable, but the analytical move from *frontier observation* to *X% of job Y is automatable* is the same fallacy expert-systems computer vision tried and abandoned. This is a methodological contradiction to the task-level decomposition that underlies Dell'Acqua, Brynjolfsson and O*NET-style analyses — not a contradiction to the empirical phenomenon. Pair with the [[automation-vs-augmentation]] **task-vs-job** distinction that Evans poses as the alternative analytical lever.
- **The frontier used to sort companies** (added 2026-11-16). [[2026-11-04-stanford-hai-confronting-our-ai-future-business-of-ai|Valentine (Stanford AI and Organizations Lab) at Stanford HAI, Oct 2026]] arranges the firms she studies *"along the jagged frontier"* by the problem they face: frontier labs building software agentically struggle with speed and alignment, legacy enterprises with *"integration and accuracy,"* and firms that hand licences to frontline workers give training that *"is like a little overfocused on prompting."* She describes her lab's mission as research across these frontiers. Here the term is applied to organisations, not tasks.

## Related concepts

- [[automation-vs-augmentation]] — fit determines whether AI substitutes or complements; the frontier is the empirical boundary.
- [[ai-employment-effects]] — the jaggedness explains why some occupations see employment declines while others see growth.
- [[generative-ai]] — the underlying technology whose capability frontier is jagged.
- [[ai-benchmarks]] — fixed-task benchmarks measure one slice of the frontier.
- [[software-3.0]] — Software 3.0 programs run on jagged interpreters; verifiability + labs care determine which programs run reliably.
- [[agentic-engineering]] — practitioners must know which RL circuits their work sits in; the discipline includes identifying when fine-tuning is needed.
- [[foundation-models]] — the substrate whose training-process editorial choices produce the jaggedness.

## The 2026 randomised evidence (added 2026-08-30)

The corpus's two coding RCTs are a jagged-frontier result in the cleanest available form: [[2026-02-27-cui-demirer-generative-ai-high-skilled-work-three-field-experiments|Cui et al.]] find **+26.08% completed tasks** across 4,867 developers, while [[2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity|METR]] finds **+19% completion time — slower** — for 16 experienced maintainers on their own mature repositories. Same technology, opposite signs, and the boundary runs through **how much of the work is acquiring context**. Cui et al.'s own heterogeneity result (juniors adopt more and gain more) marks the same edge from the other side. See [[ai-coding-productivity-evidence]].

METR also supplies the frontier's perceptual signature: developers who had just been slowed 19% estimated they had been sped up 20%. **The jaggedness is invisible from inside the task.**

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "jagged-frontier")
SORT file.name ASC
```

## Debates and supersession

- **Is the jaggedness fixable or structural?** Three causal accounts disagree on permanence. [[Andrej Karpathy]]: jaggedness tracks *verifiability + what labs choose to reward* — implying it shifts as labs build more RL environments (contingent, movable). [[2026-06-25-guilbeault-stanford-gsb-what-ai-cant-do-and-why|Guilbeault]]: the rough side reflects a *structural* mismatch between optimization-over-clean-data and the human capacity for conceptual leaps / meaning-from-disorder (a deeper, possibly permanent floor). These aren't mutually exclusive — verifiability may set the *near-term* shape, cognition the *asymptote* — but they predict different long-run trajectories.
- **A third answer: structural but irrelevant (added 2026-12-22).** [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick (EconTalk, Dec 2026)]] expects the jaggedness to persist but to stop mattering once both sides of each jag pass human level. [[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark|Allen & McDonald]] show a region where the notch deepened between model generations, the case in which jaggedness still matters to users.
- **Parity-on-bounded-tasks vs. ceiling-on-open-tasks.** [[2024-12-01-csaszar-ketkar-kim-ai-strategic-decision-making|Csaszar, Ketkar & Kim]] find LLMs reach *parity* with entrepreneurs/investors on realistic strategy tasks — evidence the frontier is *less* jagged on high-judgment work than feared. [[2026-06-25-guilbeault-stanford-gsb-what-ai-cant-do-and-why|Guilbeault]] argues the optimization approach has a *ceiling* on open-ended insight/social-learning. The tension resolves on **task scope**: bounded, well-structured judgment (where Csaszar measures) vs. open-ended leap-requiring tasks (where Guilbeault locates the limit) may simply be different regions of the same frontier.
- **The frontier moves.** Any specific jaggedness claim risks being superseded by the next model generation; longitudinal measurement (see Open questions) is the standing caveat on every task-level finding here.
- **Is abstract reasoning past the jag?** [[2026-12-10-lawrence-cambridge-next-chapter-of-ai-2027|Lawrence (Dec 2026)]] says *"almost any abstract deductive thinking process"* can now be done by a machine. The AI100 section above quotes the report's conclusion that *"current AI systems remain jagged"*: *"on one prompt they perform at expert level, on the next they exhibit factual errors, bias, or lack of commonsense reasoning."* [[2026-10-28-williams-harvard-first-proof-ai-math|Williams]] reports correct proofs with failing citations. Lawrence's is an unmeasured year-end view. Both can hold if "can be done" means what the best attempts reach rather than what is reliable on every prompt; the sources do not settle which he means.

## Open questions

- The frontier shifts with model improvements; longitudinal measurement is sparse. The [[Anthropic Economic Index]] is the closest current source for tracking shifts at population scale.
- The Centaur vs. Cyborg dichotomy comes from one paper's qualitative coding; replications across other domains and tools would strengthen it.
- **Karpathy's hinted "valuable RL environments not in the labs' mix"** — declined to name specifics on stage in [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia AI Ascent]]. If a follow-up writeup names the domains, that's a high-value second source for the cause-of-jaggedness section.
- **Aesthetics-as-RL-reward** — Karpathy specifically calls out that current code from agents is *"bloaty, copy-paste, awkward abstractions, brittle."* If labs add an aesthetic-quality reward signal, that closes one specific jaggedness gap; worth tracking which lab does this first.
- **Animals-vs-ghosts as primary mindset** — Karpathy himself called it "philosophising"; worth tracking whether subsequent practitioner writing gives it operational force or quietly drops it.

## The jag measured without a human in the loop — and not closing (added 2026-09-09)

[[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark|Allen & McDonald (*Strategy Science*, 2026)]] is this page's strongest empirical extension, and it changes the shape of the claim in two ways.

**First, it removes the human.** [[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua et al.]] located the frontier by measuring consultants *using* GPT-4 — the finding that BCG consultants were **19 percentage points less likely** to reach the correct recommendation on an out-of-frontier business case is a claim about a human–AI pair. Allen & McDonald run **34 models** through an eight-year strategy simulation with no human involved, and find the same jag in the same place. So the frontier's jaggedness is not an artifact of how people delegate; it is a property of the models on tasks with strategy's structure.

**Second, and more consequentially, the jag is not closing.** The implicit expectation behind most jagged-frontier discussion is that the notches fill in as models improve. Here they do not: **mid-to-late-2025 frontier models (GPT-5, o3, Gemini 2.5 Pro) score below both early-2025 models and MBA students**, while continuing to improve on GPQA Diamond and LM Arena. The correlation between the strategy score and GPQA is **positive through o4-mini and then negative**. On this measurement the frontier did not smooth — **the notch deepened.**

The failure has a name and a signature: a **systematic exploitation bias**, achieving high cumulative profit with very low emerging-technology revenue, visible in the models' own stated reasoning. This is the practical form the page's central advice should take: the jag is not randomly distributed, and the region where it bites is **forward-looking commitment under delayed feedback** — which is exactly the region where a manager is most tempted to delegate a judgment, and where headline benchmarks give the least warning.

## Two 2026 additions: the team-level test, and the frontier as a workflow boundary (added 2026-09-15)

**The same first author, measuring teams instead of individuals.** [[2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork|Dell'Acqua et al. (*Organization Science*, 2026)]] is the sequel to the BCG study that named this concept — a preregistered 791-person experiment at Procter & Gamble. It does not measure jaggedness directly, but it leaves the construct as an explicit open frontier: whether humans' mental models of AI *"track the technology's jagged capabilities"* is named as *"a critical frontier for effective human–AI collaboration."* The connection is the page's own logic — if the frontier is jagged and invisible, the decisive skill is knowing which side of it a task sits on, and that requires a theory of the AI's mind that may be systematically wrong.

**And a domain-level map of where the frontier actually runs in visual creative work.** [[2025-04-26-wang-aideation-human-ai-collaborative-ideation-concept-designers|Wang et al. (CHI '25)]] study professional concept designers for film, TV and games, and their result is jaggedness stated as a *workflow boundary* rather than a task-score distribution. AI wins decisively on **breadth** — reference gathering, variation generation, finding a direction when the brief is unclear — and fails on exactly the fine control needed to finish:

> *"The system covers 70-80% for client communication, but control over lighting, atmosphere, and camera angles is needed for the final 20%."* — P4

> *"Sometimes I just wanted to remove one element from the idea or adjust the composition, but the whole image changed."* — S4 (field study)

This is a useful shape to carry: in one professional domain, the jagged edge does not run between *tasks* but **between phases of a single task**, and it sits at the transition from exploration to refinement. Note the evidential tier — the CHI study's efficiency numbers are self-estimated counterfactuals, not measurements, so cite it for the boundary's location and not for the size of the gain.

## The frontier from one of its authors, two years on (added 2026-11-04)

[[2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai|Lakhani on Silicon Valley Girl (Oct 2026)]]: co-author Karim Lakhani on what the frontier means for a user. *"We have this intelligence available to us but the intelligence is not perfect but it talks really well."* The only way to find where it breaks is to use the frontier model on the hardest tasks and to re-test with each release. Centaurs, who divide work with the model, risk keeping a division that the moving frontier has made stale. He confirms the observation that GPT-4 argued harder when consultants pushed back, even when it was wrong, and recommends prompts that make the model argue against you first.

## Correct proofs, failing citations (added 2026-11-16)

[[2026-10-28-williams-harvard-first-proof-ai-math|Williams (Harvard, on First Proof, Oct 2026)]] reports unevenness inside single answers in mathematics, a domain [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy]] names as verifiable. Graders of research-level problems found *"mathematically correct solutions that had either massive problems with exposition or massive problems with citations,"* although the prompts had asked for full attributions. Her account of the trend: a year ago models were *"mostly quite bad at proving simple mathematical statements,"* and now *"an AI model has produced a proof of a Millennium Prize Problem"* (neither the problem nor the model is named). No scores are given.

## "Current AI systems remain jagged": AI100's conclusion (added 2026-11-22)

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] makes jaggedness a headline.
- **The cover art** evokes *"jagged intelligence"*.
- **SQ3** (machine reasoning, crediting Karpathy for the term): *"One minute they are producing flawless PhD-level research, the next they are unable to count the number of r's in the word 'strawberry.'"* An SQ1 caption shows the failure persisting in 2026.
- **The conclusions** (p. 114): *"on one prompt they perform at expert level, on the next they exhibit factual errors, bias, or lack of commonsense reasoning."*
- **Physical AI** gets the same word for the world itself: *"the sheer complexity and 'jaggedness' of the physical world."*
- **Dell'Acqua's BCG experiment** is cited for the cost of misjudging the boundary: consultants *"over-relied on the AI's outputs without recognizing the boundary."*
- **A new use of the term:** *"The Jagged Global Economy"* (Murugan et al. 2026) for frontier AI's uneven exposure of national economies.

## Digital ahead, physical behind (added 2026-12-04)

On [[2026-12-03-ezra-klein-odd-lots-bottlenecks-ai-boom|Odd Lots (Dec 2026)]] the jag is drawn between domains rather than tasks. Ezra Klein expects AI capable of *"solving all the abstract math"* in a world that *"doesn't look very different,"* and calls it a technology *"imbalanced in this way,"* revolutionising *"everything that does not have form"* while the physical world waits. A host puts the public version: *"the bots get to do art and write language and do ad targets, and we're still folding laundry and washing our own dishes."* The cause he gives is not model capability but how hard the physical world is to change.

## Errors the students did not check (added 2026-12-04)

[[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al. (PNAS, 2025)]] measured the jag on school maths and what users did with it. In fall 2023 GPT-4, asked *"What is the answer?"* ten times on each of 57 high-school practice problems, was right **51%** of the time. It made logical errors in 42% of answers and arithmetic errors in 8%, varying widely by problem: 16 problems drew no logical error, 7 drew one every time. Students using it as an unrestricted tutor scored lower on practice problems where it was more often wrong. Arithmetic errors, which students should catch most easily, hurt about as much as logical ones. The authors' reading: *"students are either unable to detect these failures or unwilling to spend the effort needed to check correctness."* A second tutor whose prompt contained the correct solution avoided the problem by design. This is the frontier's *invisible* side in a classroom: some problems lay outside it, and the practice scores show the errors went through.

## Abstract reasoning done, social intelligence not (added 2026-12-12)

[[2026-12-10-lawrence-cambridge-next-chapter-of-ai-2027|Neil Lawrence (Cambridge, Dec 2026)]] draws the line between kinds of intelligence rather than between tasks. His headline for 2026: *"almost any abstract deductive thinking process that humans have engaged in in the past can now be done by a machine."* But abstract thinking is *"only one aspect of our intelligence,"* and *"arguably not the most important one"*: *"How we relate to each other as social intelligence."* Machines doing better at chess-like or mathematical work *"is not a global crisis for us."* Like [[2026-12-03-ezra-klein-odd-lots-bottlenecks-ai-boom|Klein]]'s split above (the abstract and digital ahead, the physical behind), this puts the jag between domains. Lawrence offers no measurement, and his claim is broader than the evidence on this page. AI100 and [[2026-10-28-williams-harvard-first-proof-ai-math|Williams]] find failures inside reasoning tasks themselves (see *Debates*).

## Centaur and cyborg in a university induction course (added 2026-12-13)

[[2026-08-24-ft-working-it-are-graduates-prepared-for-the-ai-era|FT Working It's film on graduates (Aug 2026)]] shows the course behind the University of Southampton's compulsory AI training for undergraduates: *"The Cyborg Challenge: An Introduction to AI and Responsible Academic Use"*, seven modules over 100 minutes. Its last module, *"Human, Centaur or Cyborg?"*, sorts each student into four types: *Human (Just Me)*, *Human (Collaborative)*, *Centaur* and *Cyborg*. The centaur result on screen reads *"You decide when to work independently, when to use AI, and when to seek input from other people"*, and warns that this *"relies on making good decisions about when each approach is appropriate"*. The two AI types carry the names [[2026-04-28-dellacqua-jagged-technological-frontier|Dell'Acqua et al.]] gave to two working patterns they observed among consultants; the course screen does not cite the paper. Here the typology is a self-assessment for students, where the paper's coding described how experienced professionals worked.
## A hiring rule built on jaggedness (added 2026-12-22)

A hiring manager quoted in [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute's report on Anthropic (Oct 2026)]]: *"I expect models to continue to be jagged, so for my team I want them to be fungible across domains."* If the frontier keeps moving unevenly, the manager hires people who can move with it, not specialists in whatever the model cannot yet do.

## Persistent but irrelevant, and jaggedness without words (added 2026-12-22)

[[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk (Dec 2026)]], one of the term's authors, separates two claims: *"there's a difference between won't be jagged anymore and the jaggedness won't matter to you."* He expects AI to stay jagged. But if a model is superhuman on both sides of a jag, *"who cares that it's a worse writer when it's still better than any human writer?"* He says mathematics improved because of *"very particular decisions that the AI companies made"*, which fits the labs-care account above.

He adds two points. **Undiscovered jaggedness**: weaknesses such as research taste are hard to name because *"we have language for human descriptions of these things"*, not for a model's. **Humans are jagged too**: in his first consultant study AI *"was often used to fill in the blanks where people were worse."* Both are his statements; the first is not measured anywhere in the corpus.

## Finding the edges together, and misjudging the pace (added 2026-12-24)

On [[2026-12-22-kaplan-penn-claude-building-for-the-next-model|the Claude channel's founder panel (recorded Oct 2026)]], Dianne Penn describes how Anthropic maps a new model's frontier: as *"communal discovery"* in public channels, *"because it's not easy for one person to come up with all the fabulous ideas"* about what a new version can do, *"so we're all kind of figuring out the jagged edges … together."* She also names a timing error: *"we tend to overestimate capability jumps on like a weekly or one month basis and then we really underestimate capability jumps over a year."* Jared Kaplan gives one edge he tests on every model: a strategy written from everything on Slack and in Google Docs, at which models have been *"kind of abysmal"*, too generic and *"not really incisive or surprising"*, and where he now sees *"some of that judgment, some of that strategy."* Both are Anthropic staff describing their own models; neither gives a measurement.
