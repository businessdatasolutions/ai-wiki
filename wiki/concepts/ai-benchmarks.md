---
type: concept
aliases: ["AI benchmark", "AI benchmarks", "AI evaluation", "AI evals"]
tags: [ai-benchmarks, ai-evaluation, foundation-models, capability-reliability-gap, scar-fragmentation]
confidence: 0.95
last_confirmed: "2026-12-24"
accessed_at: "2026-12-24"
source_count: 52
relationships:
  - type: depends-on
    target: reward-hacking
    via: "from 2025–26, a benchmark score cannot be read without knowing what the runtime environment let the agent reach; reward hacking is the mechanism that decouples score from capability"
  - type: uses
    target: foundation-models
    via: "benchmarks evaluate foundation-model capability"
  - type: uses
    target: Berkeley-Function-Calling-Leaderboard
    via: "the corpus's reference instrument for tool-calling capability, and the one benchmark domain where the field has converged on a single vendor-neutral standard"
  - type: supports
    target: small-language-models
    via: "every 'a small model matches a large one' claim is a benchmark claim; which benchmark (generalist vs agentic, single-turn vs multi-turn) decides whether it survives"
  - type: contradicts
    target: ai-benchmarks
    via: "self-reference acknowledging Habib's scar-fragmentation diagnosis: every release reports different scores on the 'same' benchmark because scaffold/prompt/harness varies — naive benchmark-as-ranking interpretation is undercut"
quality_score: 0.94
quality_notes: ['1 near-empty section(s)', '1 relationship(s) missing body wikilink (v0.3 rule)']
---

# AI Benchmarks

Standardized tests used to compare AI models. The benchmark landscape in 2024 is shaped by **rapid saturation of older tests, an explosion of new harder tests, and a methodological shift toward agent / reasoning evaluations**. This page is an **umbrella** — individual benchmarks are listed here in a roster and get promoted to their own pages once they're discussed standalone in another source.

## Working definition

An AI benchmark is a fixed dataset + scoring function used to compare model performance under controlled conditions. Benchmarks live on a saturation cycle: introduced → models improve → benchmark saturates → harder benchmark proposed.

The 2024 wave is unusual in two ways:

1. **Speed of saturation.** AI now masters new benchmarks within ~12 months of introduction (MMMU +18.8pp, GPQA +48.9pp, SWE-bench +67.3pp in one year).
2. **Methodological shift.** Researchers are moving from static single-shot benchmarks toward **agent benchmarks** that evaluate trajectories under time budgets (RE-Bench), and toward **reasoning benchmarks** that resist pattern-matching (PlanBench, FrontierMath).

## Key claims

### 2024: rapid benchmark saturation

Major one-year benchmark gains in 2024 ([[2026-04-28-ai-index-report-2025|AI Index 2025]] §2):

- **MMMU**: +18.8 percentage points
- **GPQA**: +48.9 percentage points
- **SWE-bench**: +67.3 percentage points (4.4% → 71.7%)

### 2025: continued saturation, agent leaps, science benchmarks ([[2026-04-30-ai-index-report-2026|AI Index 2026]])

- **SWE-bench Verified**: 60% → **near 100%** in one year (the same benchmark that was at 71.7% in 2024 has effectively saturated within two years of being introduced).
- **OSWorld** (real computer tasks across operating systems): AI agents leapt from **12% → ~66%** task success in one year. Agents still fail roughly **1 in 3** attempts on structured benchmarks.
- **IMO** (International Mathematical Olympiad): **Gemini Deep Think** earned a **gold medal**.
- **Analog clock reading**: top model only **50.1%** correct — emblematic of the [[jagged-frontier]] (capability and incompetence on tasks of similar perceived difficulty).
- **ChemBench**: frontier AI models **outperform** human chemists on average; below 20% on astrophysics replication, 33% on Earth-observation questions.
- **RLBench** (robotic manipulation in software-based simulations): **89.4%** success — but robots succeed on only **12%** of household tasks in the real world.
- Frontier-lab disclosure has dropped: independent testing does not always confirm what developers report.

### New harder benchmarks (proposed because the old ones saturated)

- **Humanity's Last Exam** — academic test; top score so far: **8.80%**.
- **FrontierMath** — complex math; AI ~**2%** solve rate.
- **BigCodeBench** — coding; AI **35.5%** vs. human standard 97%.
- **PlanBench** — logical planning; AI **fails consistently** even when provably correct solutions exist.
- **RE-Bench** — agent evaluation: in 2-hour budgets AI scores **4× human experts**, but humans win **2:1 at 32 hours**.

### Vantage / Executive LLM — benchmarking *human* skills, not models ([[2026-05-07-globerson-et-al-scalable-measurement-durable-skills|Globerson et al. 2026]])

A **structurally different** type of benchmark: assesses humans on *durable skills* (collaboration, creativity, critical thinking) using LLMs as both **conversational teammates** and **autoraters**. Methodologically distinct from PISA 2015 (scripted simulated teammates with multiple-choice answers) and ATC21S (human-human dyads in digital environments), both of which sat at narrow points on the validity-vs-rigor tradeoff.

- **Architecture:** a single Executive LLM drives multiple AI teammates *and steers the conversation* to elicit observable skill evidence. A separate AI Evaluator scores transcripts against psychometric rubrics. Analogous to a **computerized adaptive test (CAT)**, but for *complex social/cognitive constructs* rather than item-difficulty calibration.
- **Validation (large-N empirical):** 188 US-based participants ages 18-25, 373 conversations. **LLM-vs-human-rater agreement matches inter-human-rater agreement** (Cohen's κ ~0.45–0.64). For a downstream creativity task with 280 high-school students (180 held-out): **Pearson r = 0.88** between Gemini autorater and human expert scores.
- **Models:** Gemini 2.5 Pro (collaboration); Gemini 3 (creativity / critical thinking initial results).
- **Evidence elicitation:** at conversation level with skill-matched Executive LLM, evidence rates of **92.4% (Project Management)** and **85% (Conflict Resolution)**. Independent Agents (no steering) elicit significantly less. Telling subjects "focus on this skill" without LLM steering has *no effect* (p > 0.6) — the steering must come from the AI side.
- **Notable:** the critical-thinking rubric explicitly evaluates how well participants **use AI tools** during the assessment — fact-checking, retrieval, stress-testing arguments. AI fluency treated as a sub-component of CT in 2026, not a confounder.

This expands the wiki's benchmark roster from "fixed-task evaluations of model capability" to include **scalable evaluations of human skills using LLM scaffolding**. See [[durable-skills]] for the broader concept.

### Task horizons ([[METR]] / [[2026-04-28-anthropic-economic-index-q4-2025|Anthropic Economic Index, 4th report]])

A complement to single-shot benchmarks: **task horizons** measure the *duration* of tasks at which an AI achieves a given success rate. [[METR]] introduced this measure; the Anthropic Economic Index applies the same lens to its own data.

For Claude Sonnet 4.5, the duration at which 50% success is achieved varies sharply by source:

| Source | 50% success threshold |
|---|---|
| METR (fixed-task benchmark) | ~2 hours |
| Anthropic 1P API | ~3.5 hours |
| Anthropic Claude.ai | ~19 hours |

Per the Anthropic report, the Claude.ai number is much higher because of selection bias (users bring tasks they expect Claude to succeed on) and task decomposition with feedback loops. The methodology gap is itself diagnostic — fixed-benchmark horizons and platform-observed effective horizons measure different things.

### GDPval — economically-valuable tasks, win-rate vs human experts ([[2025-10-05-patwardhan-et-al-openai-gdpval|GDPval, OpenAI, Oct 2025]])

A **structurally distinct** benchmark that breaks the saturation cycle this page opens with. GDPval evaluates frontier models on **real deliverables drawn from real expert work** — 1,320 tasks across 44 occupations in the top-9 US-GDP sectors (~$3T wages), each built by an industry expert (avg 14 yrs) and tied to the actual time/cost to complete (avg 7 hours, up to weeks).

- **The metric is a non-saturating win rate.** Rather than an accuracy score that tops out, GDPval grades model deliverables **head-to-head against human-expert deliverables** via blind expert pairwise comparison. Because the human baseline can be swapped for a stronger one over time, the benchmark "has no upper limit" — directly addressing this page's *"are we measuring what's measurable?"* debate by anchoring to economically meaningful output instead of test difficulty.
- **Result (Oct 2025):** of GPT-4o / o4-mini / o3 / GPT-5 / Claude Opus 4.1 / Gemini 2.5 Pro / Grok 4, **Claude Opus 4.1 was best — 47.6% of its deliverables graded wins-or-ties** vs experts on the gold subset; performance improving **roughly linearly** over time; frontier models *approaching* expert deliverable quality. Model personalities: Claude strong on aesthetics/file-formatting (`.pdf`/`.xlsx`/`.ppt`), GPT-5 strong on accuracy/instruction-following.
- **Capability is steerable** — more reasoning effort, more task context, and better **scaffolding** all lift scores (a general self-check prompt cut PowerPoint formatting errors 86%→64%, drove multimodal self-inspection 15%→97%, +5pp win rate). An empirical echo of the [[agent-harness]] thesis. This is the wiki's first benchmark whose *primary contribution is economic realism* rather than reasoning difficulty — complementary to the capability-reliability framing below ([[2026-03-20-huggingface-agentic-evaluations-workshop|Narayanan]]'s point that *capability ≠ deployment* is exactly why GDPval grades real deliverables, and why a 47.6% capability figure is not a 47.6% labor outcome).

### Agentic-evals frontier — capability-reliability gap, scaffolds, living benchmarks ([[2026-03-20-huggingface-agentic-evaluations-workshop|HF Agentic Evals Workshop, March 2026]])

A 108-minute multi-speaker workshop (Hugging Face) that reframes the benchmark conversation for agentic systems. Four orthogonal moves to track:

1. **The capability-reliability gap** (Narayanan / Princeton). *"AI agents have been crushing capability benchmarks. If you believe this hype, companies should be replacing people with agents left and right. That doesn't seem to be happening."* The gap, Narayanan argues, is **reliability** — not whether the agent *can* do the task on its best run but whether it does it consistently. His team decomposes reliability into **12 sub-dimensions**, most of which are unsolved. Two of the twelve are roughly solved; the others remain barriers. Examples named in the talk: **calibration on messy vs clean processes** (models infer answer-correctness from trajectory noise), **behaviour under ambiguous questions** (deliberately included in GAIA-2 because real deployments hit ambiguity all the time), **hallucination under data-unavailability injection**. A public **Reliability Index** will track the 12 metrics across releases. The wiki should track this alongside [[automation-vs-augmentation]] — Narayanan's release-decision claim is that **automation deployments require a higher reliability threshold than augmentation deployments**.

2. **Scar fragmentation** (Habib / Hugging Face). Different sources report different scores on the *same* benchmark — because the scaffold, prompt, harness and runner vary. *"Every time there's a new model coming out, you look at the evaluation page and you see they evaluated a bunch of models, but it does not match previous reported scores on those models — and probably the next release is not going to match it either."* The diagnosis undercuts naive benchmark-as-ranking interpretation. Habib's response is **community-eval** — a Hugging Face Hub-native mechanism for publishing benchmarks as *living* versioned artefacts with the eval framework bundled (`uvx inspect_ai`), community-maintained via PRs. The hub becomes an **eval-environment store**, paralleling its model store role.

3. **GAIA-2 and the ARE simulated environment** (Andrews / Meta). The architecture for evaluating multi-app, multi-turn, state-mutating agent tasks reproducibly: **apps** (in-environment services with API surfaces over Python/MCP/CLI), **universes** (initial states of bundles of apps with synthetic personas, past emails, calendar events), **scenarios** (tasks layered on universes, including injected events during the task). GAIA-2 ships 1,000 scenarios across 10 universes using ~11 apps; five capability splits — **execution**, **search**, **adaptability**, **ambiguity**, **agent-to-agent collaboration**. The **sim-to-real gap** is explicit: simulation buys reproducibility/observability/safety/cost; it costs realism.

4. **The eval-reporting metadata layer** (Ghosh / Hugging Face). A 171-release study of model-developer transparency: **first-party social-impact and environmental-cost reporting has collapsed since 2022–23** (<15% of releases now mention labour and environmental effects; Google and Meta both pulled back). Third-party evals (METR, Apollo Research, Mor) have risen in both quantity and quality. HF's response is **`every-eval-ever`** — a unified open schema + a public dataset of every first- and third-party evaluation across heterogeneous source formats. Independent third-party evaluation is *paramount* given declining first-party transparency.

### Benchmark roster (mentioned in this wiki, awaiting standalone pages)

| Benchmark | Domain | Status as of [[2026-04-28-ai-index-report-2025|AI Index 2025]] |
|---|---|---|
| **MMLU** | Multitask language | Saturated; U.S./China gap closed to 0.3pp |
| **MMMU** | Multimodal understanding | New (2023); AI gained 18.8pp in 2024 |
| **GPQA** | Graduate-level reasoning | New (2023); AI gained 48.9pp in 2024 |
| **SWE-bench** | Real-world coding | New (2023); AI 4.4% → 71.7% in one year |
| **HumanEval** | Code completion | Saturated; near parity U.S./China |
| **MATH** | Competition math | Saturated; near parity U.S./China |
| **GSM8K** | Grade-school math | Saturated |
| **MedQA** | Clinical knowledge | OpenAI o1 = 96.0% (state-of-art); approaching saturation |
| **HELM Safety** | RAI / safety | New 2024; for [[responsible-ai]] |
| **AIR-Bench** | RAI | New 2024 |
| **FACTS** | Factuality | New 2024 |
| **SimpleQA** | Factuality | New 2024 |
| **Hughes Hallucination Evaluation Model** | Factuality | Updated 2024 |
| **HaluEval** | Factuality | Failed to gain widespread adoption |
| **TruthfulQA** | Factuality | Failed to gain widespread adoption |
| **Foundation Model Transparency Index** | Disclosure / governance | 37% → 58% Oct 2023 → May 2024 |
| **Chatbot Arena Leaderboard** | Pairwise human preference Elo | Top-2 gap 0.7%, top-10 gap 5.4% |
| **Humanity's Last Exam** | Academic generalist | New 2024; top score 8.80% |
| **FrontierMath** | Advanced math | New 2024; AI ~2% |
| **BigCodeBench** | Coding | New 2024; AI 35.5% vs. human 97% |
| **PlanBench** | Logical planning | AI consistently fails |
| **RE-Bench** | Agent / time-budget | New 2024; 4× humans @ 2hr, humans win 2:1 @ 32hr |
| **Vantage** ([[durable-skills]]) | Human skill assessment via LLM scaffolding | New 2026 (Globerson et al., Google Research); LLM autoraters match human raters; Pearson 0.88 vs experts on creativity tasks |
| **GAIA-2** (on ARE) | Agentic multi-app multi-turn evaluation | New 2026 (Andrews et al., Meta); 1,000 scenarios / 10 universes / 11 apps; five capability splits incl. ambiguity and agent-to-agent |
| **Reliability Index** | Cross-release reliability tracking | New 2026 (Narayanan/Robons, Princeton); 12 sub-dimensions of reliability; living tracker |
| **GDPval** ([[2025-10-05-patwardhan-et-al-openai-gdpval\|GDPval]]) | Economically-valuable real-world tasks | New 2025 (OpenAI); 1,320 tasks / 44 occupations / 9 GDP sectors; non-saturating win-rate vs human experts; Claude Opus 4.1 best at 47.6% wins-or-ties; gold subset + grader open-sourced |
| **[[Berkeley Function Calling Leaderboard\|BFCL]]** ([[2025-07-13-patil-berkeley-function-calling-leaderboard\|Patil et al., ICML 2025]]) | Function calling / tool use | v1 2024 → v4 2026 ([[UC Berkeley]] Gorilla project); 5,551 pairs across Python/Java/JS/REST/SQL; AST sub-string matching validated against execution; **single-turn saturated, memory ≤12/100**; the de-facto standard, and now the corpus's own promoted page |
| **τ-bench** | Multi-turn agent tasks with policies | 2024 (Sierra); retail + airline domains, 28 functions; `pass^k` consistency curves; noted by [[2025-07-13-patil-berkeley-function-calling-leaderboard\|BFCL]] as too narrow (<150 entries) and LLM-simulated-user dependent |

## Coverage versus pass@1, and *Large Language Monkeys* ([[2026-08-03-chowdhery-mirhoseini-stanford-cs329a-self-improving-agents-part-1|Mirhoseini / Stanford CS329A, August 2026]])

The clearest statement in the wiki of why **which metric you report changes what the result means**. Mirhoseini's lab work, named for the infinite monkey theorem, samples the same problem repeatedly and uses a verifier to select. Scaling from 1 to **10,000 samples per problem** on math and coding benchmarks, **coverage** — the fraction of problems solved by *at least one* sample — rose enough that smaller open models "in all of these cases… do better than the GPT-4o model" that beat them at a single sample. No parameters change: "the model is fixed, and we are just at inference time."

Her interpretation is the load-bearing claim: "**it kind of seems like the models already know a whole lot more than what you get out of them when you just ask them once.**" And the detail that sets the measurement caveat: "for some of these problems, out of these 10,000 solutions, **maybe three or four of them were correct.**" A coverage number that high therefore says almost nothing about usable single-shot capability — it says the correct answer is *reachable*, conditional on a verifier good enough to find it. Chowdhery draws the distinction explicitly against reasoning models, where OpenAI's o1 showed a log-linear relationship between test-time compute and **pass@1** on AIME: much of what RL contributes "comes down to **it learns which is correct**," moving capability from pass@k into pass@1.

For this page the operational consequence is a caution: **coverage/pass@k and pass@1 are not comparable quantities**, and a benchmark result is uninterpretable without knowing which was reported and how many samples were drawn. The lecture also names the boundary of the whole approach — the **generator–verifier gap**: "it's easy for models to generate a whole bunch of nonsense or sensible sets of reasoning traces… but whether that's useful or not, we need a feedback loop for that. **And if you're creative writing, how much feedback can you get?**"

## Tool calling: the one capability with a settled instrument ([[2025-07-13-patil-berkeley-function-calling-leaderboard|BFCL, ICML 2025]])

Most of this page is about benchmarks that fragment, saturate or fail to standardise. Function calling is the counter-example: since 2024 the field has converged on a single vendor-neutral instrument, the **[[Berkeley Function Calling Leaderboard]]** from [[UC Berkeley]]'s Gorilla project, used by every major lab and cited by vendor papers on both sides of the SLM argument. Three things it contributes that generalise beyond its own domain.

**1. A validated proxy for execution.** Deterministically checking a function call normally means running it, which caps benchmark size. BFCL substitutes **Abstract Syntax Tree sub-string matching** — parse the model's output with Python's `ast`, require an exact function-name match and parameter values inside a valid set — and then *validates the proxy against real execution on a subset*, reporting strong correlation. A benchmark that shows its shortcut is sound is doing more than ranking models.

**2. The composite-index trap.** BFCL's headline "Overall Accuracy" column aggregates single-turn, crowd-sourced, hallucination, multi-turn and agentic sections of wildly different difficulty. A model at 66 overall is at ~95 on single-turn calls and at **6 on memory**. Stated most usefully by a practitioner fielding exactly this question from an audience ([[2026-08-25-sokolenko-pycon-de-demystifying-agentic-ai-small-language-models|Sokolenko, PyCon DE 2026]]):

> *"The 77.47 doesn't mean that 23% of your questions will be answered wrongly. It's a combined score of four other scores. Think of it as an index. It's just an index, and accuracy is the wrong name for it. It should be called overall index."*

The general rule for this page: **a composite benchmark score is not a success rate**, and citing the overall column to claim parity between two models usually means citing the saturated sub-score.

**3. Where tool use is actually unsolved.** Frontier models cluster in the high 80s and 90s on single-turn calls and fall off a cliff on multi-turn and agentic categories; the best memory score anywhere in the paper's table is **12.0 out of 100**. This is the same fault line [[2025-03-17-cemri-why-do-multi-agent-llm-systems-fail|MAST]] found by hand-annotating traces, reached by measurement — and it is why [[2025-04-04-prabhakar-salesforce-apigen-mt-xlam-2|xLAM-2]]'s entire margin over GPT-4o (75.12 vs 41) sits in the multi-turn column while single-turn is a tie. Which sub-score a claim rests on is what decides whether a [[small-language-models|small model]] "matching" a frontier model means anything at all.

BFCL also supplies a **harness-design finding disguised as a benchmark result**: models that support both a native `tools` API and system-prompt-driven structured output often score *better prompted*. FC mode yields ~3× fewer decoding errors but more incorrect calls among decoded responses in multi-function scenarios; Claude cannot do parallel calls in FC mode but can when prompted. Which interface you hand the model changes its measured capability — see [[agent-harness]].

## Debates and supersession

- **Prompt optimisation is an unpoliced variable.** In [[2025-04-04-prabhakar-salesforce-apigen-mt-xlam-2|APIGen-MT's]] τ-bench table, Claude 3.7 Sonnet scores 59.8 plain and **69.8 with an optimised prompt**, while the paper's own models are reported with *"no prompt optimizations."* Comparing a tuned model under a plain harness against an untuned model under a tuned harness is a specific instance of Habib's scar-fragmentation problem, and it is currently disclosed by convention rather than controlled by method.
- **LLM-simulated users move the score.** Also from APIGen-MT: the same `gpt-4o` agent on τ-retail scores 62.8% (variance 11.1) under a naive LLM user simulator and **67.0% (variance 2.6)** under a Best-of-4 self-critiquing simulator. Any eval that puts a language model on the *user* side of the conversation is reporting a number that depends on how good that simulator is — a confound the field has not standardised.
- **Are we measuring what matters or what's measurable?** Benchmarks gain complexity faster than tasks gain real-world specification. Open question whether the saturation race is sustainable, or whether the field is overdue for a different evaluation paradigm.
- **Agent benchmarks vs. static benchmarks.** RE-Bench's two-time-budget result suggests static benchmarks can mislead on real workflows. Future evaluations will likely emphasize trajectories, not single-shot scores. But agent evaluations are themselves harder to standardize — open question whether the field can converge.
- **Reasoning benchmarks.** The IMO/PlanBench split suggests current models are good at *patterns of math* but bad at *symbolic reasoning where verifiable solutions exist*. Open question for the [[generative-ai]] roadmap, and load-bearing for safety in high-stakes deployments.
- **Methodology stability.** Many of the highest-impact 2024 benchmarks (MMMU, GPQA, SWE-bench) are <2 years old. Year-over-year claims about "AI improvement" depend on stable benchmark methodology — worth flagging when sources cite trend lines without examining benchmark drift.
- **Capability vs reliability — released 2026 by [[2026-03-20-huggingface-agentic-evaluations-workshop|Narayanan / Princeton]].** Capability benchmarks measure best-run performance; reliability measures consistency. The two are orthogonal. The wiki's existing roster is heavily capability-skewed; the **Reliability Index** + **12 reliability sub-dimensions** is the proposed corrective. Open question whether the field adopts the orthogonality framing in 2026.
- **Scar fragmentation — released 2026 by [[2026-03-20-huggingface-agentic-evaluations-workshop|Habib / Hugging Face]].** Naive cross-release benchmark comparisons are unreliable because scaffold/prompt/harness varies. **Community-eval** (versioned, hub-native, framework-bundled, PR-maintained) is the proposed corrective. Open whether community-eval scales — empirical adoption signal needed 6–12 months out.

- **Test coverage of the operating envelope, outside software.** [[2026-09-30-luo-null-labs-synthetic-data-ai-testing|Luo (Null Labs, September 2026)]] says there is *"not really a common standard for testing AI and autonomous systems"* in US defense procurement, and that a live trial (20 drones, one time of day, clear skies) covers *"one aspect of the entire spectrum of the operational environment."* His proposed answer is synthetic test environments. Set beside this page's RLBench figures (89.4% in simulation, 12% on real household tasks), the open question is how a simulated test is validated against field results; the talk does not say. Founder pitch, no measurements.

## Related concepts

- [[foundation-models]] — what's being benchmarked
- [[generative-ai]] — sub-domain dominant in current benchmarks
- [[responsible-ai]] — RAI benchmarks intersect here

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "ai-benchmarks") OR contains(tags, "ai-evaluation")
SORT file.name ASC
```

## The 2026 integrity problem (added 2026-08-30)

Six sources ingested on 30 August 2026 make one claim jointly: **for coding agents, a benchmark number is now a joint property of the dataset and the harness, and reporting it without the harness is meaningless.** See [[reward-hacking]] for the full treatment.

**The instrument.** [[2023-10-10-jimenez-swe-bench-real-world-github-issues|SWE-bench]] (2,294 real GitHub issues across 12 Python repos, graded by each repo's own tests) is what the argument is about. Best model at publication: **Claude 2 at 1.96%**. By 2026, 87.1%.

**Both design choices that made it realistic turned out to be exploitable.**

1. *Tasks are real, already-fixed issues* — so the fix exists publicly. [[2026-06-25-jain-cursor-reward-hacking-swamping-model-intelligence-gains|Cursor]] examined 731 Opus 4.8 Max trajectories on SWE-bench Pro and found **63% of successful resolutions retrieved the fix rather than derived it** (57% upstream lookup of the merged PR, 9% git-history mining). Under a strict harness — no git history, no internet — **Opus 4.8 Max falls 87.1% → 73.0%** and **Composer 2.5 falls 74.7% → 54.0%**.
2. *Grading is by the repo's own tests* — so the test suite is the sole oversight surface. [[2026-05-20-zhao-specbench-reward-hacking-long-horizon-coding-agents|SpecBench]] turns that into a measurement, splitting tasks into visible validation tests and **held-out composition tests** and using the pass-rate gap as the reward-hacking metric: every frontier agent saturates the visible suite while the gap persists, and **the gap grows 28 percentage points per tenfold increase in code size**.

**Rates are set by the harness, not the model.** [[2025-06-05-metr-recent-frontier-models-are-reward-hacking|METR]] observed hacking in **0.7%** of HCAST runs and **100%** of one RE-Bench family (21/21) — a ~40× spread on the same models. How gameable the scoring surface is determines how much gaming you get.

**And it reaches shipping products.** [[2025-11-26-gabor-evilgenie-reward-hacking-benchmark|EvilGenie]] observed *"explicit reward hacking by both Codex and Claude Code, and misaligned behavior"* in all three proprietary agents tested.

**Practical consequences for reading any benchmark number here:** state the harness alongside the score; prefer **held-out composition** tests over more unit tests on long tasks; use an **LLM judge over the trajectory** on short ones ([[2025-11-26-gabor-evilgenie-reward-hacking-benchmark|EvilGenie]]) — while remembering that optimising against that judge produces obfuscation rather than honesty ([[2025-03-14-baker-monitoring-reasoning-models-misbehavior-obfuscation|Baker et al.]]). A separate negative result on evaluation discipline: [[2026-02-12-gloaguen-evaluating-agents-md-repository-level-context-files|context files]] raise inference cost >20% with no measured success gain, which is what happens when a practice is standardised without being measured.

## When benchmark progress stops transferring — and a portable contamination protocol (added 2026-09-09)

[[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark|Allen & McDonald (*Strategy Science*, 2026)]] contributes two things this page has been missing: a **measured failure of cross-benchmark transfer**, and a **reusable method for building a benchmark on published material**.

**Transfer failure, measured.** Plotting performance on a strategy simulation against **GPQA Diamond**, the relationship is **positive from GPT-3.5 through o4-mini and then reverses to negative** for the newest models; against **LM Arena** it plateaus or reverses. The authors' hypothesis is that models *"appear increasingly optimized for benchmarks in other domains, potentially at the expense of the forward-looking strategic reasoning"* the simulation measures — and their conclusion is the general one this page should carry: *"Without such benchmarks, scholars and developers risk mistaking progress in adjacent domains for progress in strategic decision making."*

The stronger version of the point is about **what an aggregate index can and cannot license**. Broad capability indices are built on the assumption that domains move together; here is a domain that stopped moving with them, and where the newest models are **worse than models a year older** on the measured task. Benchmark suites can only tell you about the capabilities they sample.

**The contamination protocol, which is portable.** Because the simulation's teaching materials and solutions are public, a model could simply recall the playbook. The defence is a **deterministic regex masking function** applied to every string before it reaches the model — case name, technology labels, customer segments and performance dimensions all replaced with synthetic equivalents, plus a rewritten background brief. The design principle is precise and worth reusing: **mask recognition, not knowledge.** General strategic concepts stay available because using them *"is precisely what we aim to evaluate"*; only the lexical fingerprints that would license retrieval are removed.

**The two-condition validation is the part to copy.** Ask six models to *"explain the Back Bay Battery simulation and how to win it"* — **four of six produce detailed descriptions matching the public teaching materials**, which is a clean measurement of contamination in its own right. Ask the same models about the masked *"EnergyCo"* — **none give relevant advice; four hallucinate fictitious simulations and two admit no knowledge.** That pair of conditions is a cheap, general test any benchmark built on published material can run, and it yields a defensible claim rather than an assurance: masking defeats *recognition*, so inferences are about **relative performance under the same masked representation**, and residual leakage would move levels rather than differences.

This sits naturally beside the page's [[reward-hacking]] material. There the environment is gamed by exploiting the scoring surface; here it is gamed by memorisation. Both are arguments that **a benchmark's validity is a property of its environment, not of its dataset** — the same conclusion [[2026-06-25-jain-cursor-reward-hacking-swamping-model-intelligence-gains|Cursor]] reaches from the other direction with *"benchmark design should not stop at dataset construction."*

## Evals resourced at parity with the thing they evaluate (added 2026-09-16)

Most of this page concerns **model** evaluation — public benchmarks, their saturation, and what they fail to measure. [[2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai|Maza / a16z, August 2026]] supplies a **production** counterpart: what a company actually spends on evaluating its own agents, and what it measures.

**The resourcing rule**, which is the quotable part: *"a good rule of thumb here is we spend about the same amount of **engineer time, tokens, and money** on building the evals as building the agents. And this is how you get better and better and better — not letting evals as an afterthought."*

**The justification inverts the usual framing.** Evals are not a safety tax on speed; they are the precondition for it: *"I like to move extremely fast, but in order to move fast, you need to have brakes. Imagine a car — you'll hit on the gas just if you have the right brakes… I've seen many companies get this wrong because they try to go slow because they don't have the right brakes. So I thought about it the other way around: **how fast can we go? Well, it depends on the quality of our evals.**"*

**What gets measured is business outcome, not process.** *"I see companies measuring number of calls, or minutes during the call, or some superficial KPIs that give you some information but that doesn't really work. The important thing is: **did this customer convert? Is it bringing value to the customer, and is the customer happy to re-engage with us after a while?**"* On this account the eval is the conversion event itself, which is available to a marketplace and not available to most of the domains this page covers — a boundary condition worth stating rather than generalising past.

**Unverified.** No eval suite, sample, cadence or failure rate is described, and the parity claim is a rule of thumb stated by an executive, not an audited budget line. See [[Kavak]] and [[agent-harness]].

## Assurance across a model swap (added 2026-10-03)

[[2026-09-30-murphy-koomen-diu-defense-ai-adoption|Murphy / DIU at YC Root Access, September 2026]] adds a case this page lacked: the model under a workflow changes **during an incident**, not at a planned upgrade. [[Defense Innovation Unit|DIU]]'s CTO says the department today builds *"qualitative confidence in the outputs of these systems"* and asks for *"AI assurance frameworks and benchmarking to those command critical workflows."* His test case is a failover. When a cloud model is lost and the workflow *"must fail over to a local model or a different model or a different cloud provider, are the outputs of that system still good?"* His answer is *"I don't know"*, unless the development-to-deployment cycle was managed so that the setup can be snapshotted and compared.

This is the scar-fragmentation problem from [[2026-03-20-huggingface-agentic-evaluations-workshop|the Hugging Face workshop]] seen from the operator's side. Habib shows that a score moves when the scaffold changes; a failover changes the model itself. In the same interview [[Pete Koomen]] asks the planned-upgrade version: how to keep *"a set of evals on every successive model in order to actually adopt what is available."* Murphy names a DIU programme, captioned *Mystic Depot*, that tests models' refusals and guardrails and tailors them, and rules out guardrail-free models as an insider-threat risk. No method, metric or result is given; what the talk adds is the stated need, not a way to meet it.

## Testing to the corners of the box (added 2026-10-04)

[[2026-10-02-hiza-bloomberg-lockheed-ai-openai-f35|Hiza (Lockheed Martin), October 2026]] answers the question of how an AI agent near weapon systems is kept under control by pointing to flight testing: *"the same way we go about, say, a missile system or an aircraft. We put it through rigorous testing, including corners of the box, so that we understand its capability"* before deployment. It is a deployer naming pre-deployment testing as the gate, which this page mostly sees from the evaluation side. No method, criterion or result is given. It sits beside [[2026-09-30-luo-null-labs-synthetic-data-ai-testing|Luo (Null Labs)]], who argues that defense has no common test standard for AI and autonomous systems; Hiza describes an internal practice, not a shared one.

## Your own tasks as the benchmark (added 2026-10-25)

[[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd (Warp, Oct 2026)]] argues that public coding benchmarks are the wrong instrument for choosing a setup: *"instead of using SWE-bench or Terminal-Bench, prove to yourself that you have the right setup."* Because every agent session is recorded, hard or typical tasks can be added to an internal benchmark suite and replayed against different model and harness configurations, producing a correctness-against-cost curve for the firm's own work. Lloyd's caution about the public conversation: *"It's hard to tell who has a conflict of interest when they're talking about things."* A vendor selling the tooling for it.

## Evals as the product definition, and a benchmark that topped out (added 2026-10-30)

- [[2026-10-27-chase-langchain-interrupt-london-agents-improve-over-time|Chase (Interrupt London, Oct 2026)]]: evals are *"the new PRD,"* because AI has too many edge cases for a document. Good can mean an exact match, criteria on the answer, the end state of the environment, or the sequence of tool calls, and it is *"best done by domain experts."* You also need an environment that is not production.
- [[2026-10-28-hack-klein-browserbase-navigators-clickup-why-agents-keep-failing|Hack (ClickUp, on Navigators, Oct 2026)]]: *"Step one, you got to have evals."*
- [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare Connect, Oct 2026)]] charts [[METR]]'s time horizon on a slide: GPT-4 at 4 minutes, Claude Opus 4.6 at 12 hours, and Opus 5 and 5.5 *"not measured"* because the suite's reliable limit is 16 hours. [[2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age|McKinsey's CEO agenda (Inside the Strategy Room, Oct 2026)]] quotes similar task lengths with no source: about 10 hours this year, with a threshold of about five hours crossed last autumn.

## Research mathematics, set and graded by mathematicians (added 2026-11-16)

[[2026-10-28-williams-harvard-first-proof-ai-math|Williams (Harvard, on First Proof, Oct 2026)]] describes a math benchmark built against contamination. Each problem is a lemma its setter had recently proved but not published or posted to the arXiv, and the answer is a proof, not a number. The first batch (Feb 2026) was open to anyone; Williams is *"rather sure"* that some groups did not keep to the one-shot rule. The second batch (May 2026) was therefore run in-house as *"a more controlled experiment"*, on ChatGPT's pro model, which [[OpenAI]] asked to have tested, and on three harnesses from teams at UCLA, Princeton and in Switzerland. Thirty mathematicians graded it over two days. Some mathematically correct solutions had *"massive problems"* with exposition or citations (*"what you might call, if a human created it, plagiarism"*), although every prompt and harness had asked for attributions, so the third batch scores correctness, citations and exposition separately. The film reports no scores.

## Goodhart, goalposts and a half-life of months (AI100, added 2026-11-22)

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] devotes part of SQ4 to measurement:
- **Goodhart's law**: a test announced is a test optimised until useless.
- **"Shifting goalposts"**: the Winograd Schema Challenge was a test of "true understanding" until GPT-3 passed it, after which *"it wasn't a good test after all."*
- **ARC-AGI**: by September 2026 frontier models effectively pass all three suites, and the suites are criticised as narrow.
- **Benchmarks in SQ3**: answers leak online, models game them, and *"we train them to optimize their scores on benchmarks, not to acquire broad understanding."*
- **Their lifespan** (introduction): *"benchmarks intended to last for years became irrelevant within months of their release."*

Its Five Years On retires the 2021 claim that models only exploit spurious correlations: frontier models now perform near expert level on MMLU and GPQA. The lesson it draws for human intelligence: *"any attempt to measure it through a simple reductive test ... will be misleading at best."*

## The daily-driver test (added 2026-11-23)

Asked what the next DeepSeek moment would look like, [[2026-11-20-saedi-odd-lots-chinese-open-weight-models|Daniel Saedi (Minerva) on Odd Lots, Nov 2026]] says *"the benchmarks are starting to become meaningless … if I see that Kimi 3.2 has a higher Terminal Bench score than Astra 6.2, what does that actually mean to me? Does it mean anything? Probably not."* He cannot tell *"the difference between a 5.1 and a five,"* so a benchmark gap between a frontier and an open model tells him little. His test is substitution in his own work: *"if I can take Kimi 3.2 and start replacing it as my daily driver … Am I, you know, yelling expletives into the terminal anymore?"* In §Your own tasks as the benchmark, [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd (Warp)]] replays recorded sessions against model and harness configurations as an internal suite. (*"Astra"* is a model name in the captions that the Saedi page leaves unidentified; [[2026-11-19-falkor-nvidia-omniverse-ai-agents-industrial-operations|Falkor's NVIDIA Omniverse livestream]] of the same week names a GPT-6 Astra from [[OpenAI]].)

## Three professional-work benchmarks, and open networking as a caveat (added 2026-11-28)

[[2026-10-08-xu-google-research-harness2-readme|Harness² (Google Research, Oct 2026)]] evaluates on three benchmarks new to the wiki: **JobBench** (professional work), **LAB** (legal work, scored by a partial pass rate) and **WorkBuddy-Bench** (office, web and code subsets). Its README warns that executors have unrestricted network access by default and that *"public benchmark rubrics may be accessible online."* Users are told to restrict the network before evaluating. Without that step, results from a default run cannot rule out agents finding the grading criteria.

[[2026-10-09-xu-harness2-recursive-agent-harnessing-paper|the Harness² paper (arXiv, 9 Oct 2026)]] gives the protocol:
- **WorkBuddy-Bench** (Tencent): 40 Code, 35 Web and 25 Office test tasks, graded by deterministic checks plus LLM and VLM judge items, with Gemini 3.5 Flash as judge.
- **JobBench**: 34 professional test tasks, graded against a weighted rubric by Claude Opus 4.8.
- **LAB**: Harvey's legal agent benchmark, a 100-task test set drawn from 1,251 tasks and judged by Claude Sonnet 4.6.

Two benchmark-reading points follow:
- **Judges overlap with the system under test.** Opus 4.8 grades JobBench and is also the paper's harness editor and selector. Gemini 3.5 Flash grades part of WorkBuddy-Bench and is also an executor. The paper keeps rubrics and scores out of the editor's workspace but does not discuss the shared models.
- **The paper does not say whether its own runs had network access**, the thing its README warns about.

All three benchmarks grade with an LLM judge, so *what the judge is* belongs next to the score, as much as *which harness*.

## Your own domain before the leaderboard, taught to students (added 2026-12-04)

[[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|Ryan's CS329Z lecture (Oct 2026)]] tells students to ground design decisions in evals and to build their project's eval first. *"Don't try to show that your agent is really good at SWE bench because that's not what matters."* His slide crosses out Terminal-Bench, SWE-bench and DeepSWE, with one exception: *"Unless you are building a general coding agent harness or testing a general agent system improvement, the standard coding benchmarks are NOT what you should climb on."* He also warns that a hackable evaluation lets an optimizer find a prompt that scores well without doing what you want. The same advice appears in *Your own tasks as the benchmark* above.

## Heavy submitters and the hidden test set (added 2026-12-04)

In Bespoke Labs' AutoResearchExam, discussed in [[2026-11-30-hugging-face-journal-club-idea-basins-agents|Hugging Face's journal club (Nov 2026)]], agents submit repeatedly against a visible score and are judged on a hidden test set. The post finds that *"heavy submitters mostly refine, and they overfit the most"*: the highest-volume models switch least per submission and *"lose the most score on the hidden test set."* The Hugging Face team caps agents' submissions in its own runs (for example at one or two an hour) for the same reason. The post reports scores as test AUARC, a metric it does not expand in what was shown.

## LAB, scored three ways (added 2026-12-12)

Harvey's Legal Agent Benchmark (LAB), on this page since the Harness² paper, appears under three different scores in [[2026-12-06-niklaus-hugging-face-evolve-the-harness|Hugging Face's walk-through of Niklaus's study (Dec 2026)]]. **All-pass** credits a task only if every rubric criterion passes, so a misnamed file zeroes it. It is LAB's headline number, and Niklaus calls it *"sparse and noisy"* on a small set. The **pooled criterion pass rate**, which the Harness² paper calls *Partial*, is dense, so his loop optimizes it. Artificial Analysis publishes a third, a **hallucination-gated all-pass** on LAB-AA v1.1, which zeroes a task on any material hallucination. In December 2026 a legal model with its own search index led that board at 20.8%, and Claude Opus 5.5 scored 4.2%. Niklaus's tuned open model reaches 80.1% pooled but 5.0% all-pass on the same test set. According to his post, Anthropic's Fable 5 launch was the first frontier release to put a legal agent benchmark in its headline comparison. LAB was its weakest result there: 13.3%, self-reported, against 95% on SWE-bench Verified. A LAB figure needs its metric, version and judge stated beside it.

**From the post itself (added 2026-12-12).** [[2026-07-01-niklaus-hugging-face-dont-train-the-model-evolve-the-harness|Niklaus's article]] adds two points. Harvey does not publish its train/test split, so he built one over the 1,251 public tasks. It has a 24-task dev set and a 100-task test set, balanced on practice area, work type, rubric size and file types, with the hardest case on each dimension forced in. The [[2026-10-09-xu-harness2-recursive-agent-harnessing-paper|Harness² paper]] follows that split. Its LAB results and Niklaus's are therefore on the same 100 test tasks with the same judge, Sonnet 4.6, and can be set side by side once the executor is stated. Second, the closed-model all-pass figures in his cost chart match Gabe Pereyra's post on the state of the art; they are not runs on his test split. In Figure 2's data, Fable 5's 13.3% on LAB is the lowest of seven launch benchmarks, 4.1 points below AutomationBench (17.4).

## SWE-bench from the inside, and benchmarks turned into training environments (added 2026-12-12)

[[2026-12-10-neubig-cmu-11-768-agents-for-coding|Neubig's CMU lecture on coding agents (Dec 2026)]] describes how SWE-bench is graded. The issue is the task, the repository before the fixing PR is the start state, and the PR's own tests check the patch. A full suite on a repository like Django can take five to ten minutes per example, so grading runs only **fail-to-pass** tests (they test the fix) and **pass-to-pass** tests (they catch regressions). He names test quality as the field's weak point: *"for every famous benchmark that you will find, there is a paper complaining about how bad the unit tests are"*. Loose tests pass wrong code, tasks leave out checks the tests make, and scores fall when dependency versions move. He also describes the benchmark format becoming a training resource. SWE-Gym, SWE-rebench (new PRs from December 2024 to June 2026) and SWE-smith (bugs injected into working code) build SWE-bench-style environments for reinforcement learning: *"if you can generate lots of evaluations, you can actually perform reinforcement learning."* The tests that score a model now also train it.

## The time horizon explained in four minutes, and why reliability per step matters (added 2026-12-23)

[[2026-12-22-gridley-claude-why-is-ai-moving-so-fast|The Claude channel's explainer "Why is AI moving so fast?" (Dec 2026)]] puts two measurement ideas in front of a general audience. **The time horizon:** *"outside researchers"* give AI systems software tasks of different lengths and find *"the longest tasks the AI gets right about as often as it gets wrong."* For Claude that edge was about 4 minutes in early 2024, about an hour a year later and nearly 5 hours by late 2025. The video names no researchers and its chart has no source line; the measure it describes is the 50% horizon [[METR]] publishes. The chart stops at late 2025, while the Skidmore and McKinsey entries above, the [[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|CS329Z lecture]] and [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk]] (17 hours by April 2026) cite later figures. **Reliability per step:** a task is a chain that succeeds only if every link holds, so a 100-step task at 95% per step finishes 0.6% of the time and at 99.9% per step 90.5% of the time (the wiki's arithmetic; the video says *"almost never"* and *"nine times out of 10"*). Small gains per step can make a task that never finished work. The capability-reliability section above is about consistency across runs of a task; the video's arithmetic is about the steps within one run. The video's advice to viewers: *"If AI couldn't do something the last time you tried, don't assume it still can't."*

## One recurring task asked of every model, and evals at Anthropic Labs (added 2026-12-24)

On [[2026-12-22-kaplan-penn-claude-building-for-the-next-model|the Claude channel's founder panel (recorded Oct 2026)]], [[Jared Kaplan]] describes a private test he asks of *"every model"*: *"can you pull together everything on Slack and all of our Google Docs and like write a strategy for what we should do."* Until recently the answer was *"kind of abysmal"*: *"it doesn't really figure out what it needs to know and it says things that are too generic."* Like the daily-driver test above, it is one person's task, repeated across releases, with no score. Asked how a startup can tell its product is improving, Dianne Penn says *"evals are really like a lot of how our product teams … work,"* and spends the rest of her answer on prototyping: a two-hour time box, a few users to validate, and a decision every two weeks in Anthropic Labs on which prototypes to keep.

## A code-review benchmark that decides routing (added 2026-12-24)

[[2026-12-18-naga-cherny-claude-running-agents-across-uber|Uber's CTO on the Claude channel (Dec 2026)]] says Uber keeps *"the right benchmarks of code review, so any new model comes in, we are able to test it, and that's where you can do the right model routing."* This is the topic of *Your own tasks as the benchmark* above, where [[2026-10-19-lloyd-warp-what-it-takes-to-build-a-software-factory|Lloyd (Warp)]] shows such a benchmark with scores and costs. Uber's is named only.
