---
type: source
kind: video
title: "Don't Train the Model, Evolve the Harness"
author: ["Hugging Face"]
publisher: "Hugging Face (YouTube channel); a walk-through of Joel Niklaus's Hugging Face Space post of the same name (published 1 July 2026). The presenter is not Niklaus; the description's 'Connect with me' links point to Alejandro AO."
url: "https://www.youtube.com/watch?v=yZS9o1nhwBw"
date_published: 2026-12-06
date_ingested: 2026-12-12
length: "~15:58 minutes (transcript ~133 lines + 10 stills; probably the human-written English track, 7 chapters)"
raw: "../../raw/videos/dont-train-the-model-evolve-the-harness.md"
stills: "../../raw/videos/dont-train-the-model-evolve-the-harness.stills.md"
tags: [hugging-face, joel-niklaus, alejandro-ao, harness-optimization, meta-harness, legal-agent-benchmark, lab, lab-aa, harvey, artificial-analysis, legal-ai, open-weight-models, frozen-weights, deepseek-v4-pro, deepseek-v4-flash, nemotron-3-ultra, claude-code, proposer-agent, pooled-criterion-pass-rate, all-pass-rate, dev-test-split, held-out-test, leakage-audit, promotion-gate, deliverable-landing, matter-fidelity, loop-robustness, prompt-playbooks, cross-model-transfer, cost-per-task, mismanaged-geniuses-hypothesis, task-decomposition, recursive-language-models, claude-fable-5, education]
dynamic_capabilities:
  - digital-seizing/balancing-digital-portfolios
relationships:
  - type: depends-on
    target: 2026-07-01-niklaus-hugging-face-dont-train-the-model-evolve-the-harness
    via: "The video is a walk-through of Niklaus's post by a colleague: its figures, numbers and argument come from the post, shown on screen and narrated."
    confidence: 0.95
  - type: depends-on
    target: 2026-03-30-lee-meta-harness-end-to-end-optimization
    via: "The video presents Niklaus's study as the Meta-Harness loop applied to Harvey's LAB ('here is exactly the same loop as I described in the Meta-Harness section'), and the description calls it 'an automated Meta-Harness loop': a proposer reads earlier results and traces and edits the harness of a fixed model."
    confidence: 0.75
  - type: supports
    target: 2026-10-09-xu-harness2-recursive-agent-harnessing-paper
    via: "Shared topic: optimizing the harness around a fixed model on Harvey's LAB, with a 24-task development set, a 100-task test set, a Sonnet judge and a per-criterion pass rate. The Harness² paper runs Meta-Harness as a baseline and its own per-task method on GLM-5 and Gemini 3.5 Flash; Niklaus runs a Meta-Harness-style loop on DeepSeek V4 Pro."
    confidence: 0.7
  - type: supports
    target: 2026-11-20-saedi-odd-lots-chinese-open-weight-models
    via: "Shared topic: open-weight models compared with closed frontier models on cost per completed task rather than price per token. Saedi judges Minerva's model mix that way; Niklaus's Figure 1 plots all-pass rate on LAB against estimated agent-run cost per task."
    confidence: 0.55
  - type: supports
    target: 2026-11-30-hugging-face-journal-club-idea-basins-agents
    via: "Shared topic: an agent iterating against a visible score while a held-out test is kept apart. The journal club reads Bespoke Labs' finding that heavy submitters overfit the visible score; Niklaus's loop picks its frontier only on a 24-task dev set, rejects any iteration that touched the held-out split, and reports a 100-task test set. Both on the Hugging Face channel."
    confidence: 0.55
  - type: uses
    target: agent-harness
---

# Niklaus (Hugging Face): don't train the model, evolve the harness

> What if you could make a small open model competitive with frontier models without touching its weights? This video walks through Joel Niklaus's research at Hugging Face: an automated Meta-Harness loop that rewrites only the harness (code, tool definitions, prompts) around a frozen open model like DeepSeek V4 Pro, lifting it from a 0% all-pass rate on Harvey's Legal Agent Benchmark (LAB) to the level of closed frontier models. We cover the Mismanaged Geniuses Hypothesis, how the optimization loop works, and which harness changes actually mattered.
>
> Links: Don't Train the Model, Evolve the Harness (Joel Niklaus), huggingface.co/spaces/joelniklaus/harness-optimization · The Mismanaged Geniuses Hypothesis, alexzhang13.github.io/blog/2026/mgh/ · Meta-Harness paper, arxiv.org/abs/2603.28052 · Harvey's Legal Agent Benchmark, harvey.ai · Harvey LAB-AA leaderboard (Artificial Analysis).
>
> *— Channel description, Hugging Face (abridged: topics and timestamps omitted)*

## TL;DR

A 16-minute video on the [[Hugging Face]] channel, published 6 December 2026. The post itself has been a source since the same day this page was written: [[2026-07-01-niklaus-hugging-face-dont-train-the-model-evolve-the-harness|Niklaus, Don't Train the Model, Evolve the Harness (Jul 2026)]], read in full with its figure data. The presenter walks through Joel Niklaus's post *Don't Train the Model, Evolve the Harness*, a Hugging Face Space published on 1 July 2026, and detours through three related pieces: Alex L. Zhang's *mismanaged geniuses* blog post, the [[2026-03-30-lee-meta-harness-end-to-end-optimization|Meta-Harness paper]] and Harvey's Legal Agent Benchmark (LAB). The study keeps an open model's weights fixed and lets an automated loop rewrite only the [[agent-harness|harness]] around it: code, tool definitions and prompts. The post's introduction, on screen at [1:13](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=73s), gives the result:

> *"A frozen open model that solves 0% of Harvey's Legal Agent Benchmark (LAB) end to end is not as weak as that score looks. We left its weights alone and let an automated loop rewrite only the code around it. On a held-out test set the loop never saw, whole-task success went from 0% to 5.0% and criterion pass rate from 63.4% to 80.1%, putting the open model between Sonnet 4.6 and Opus 4.6 on LAB's headline metric. Zero model weights changed."*

Five points:

1. **LAB grades all or nothing.** A task fails if any rubric criterion fails, such as a misnamed file. Frontier models finish few tasks end to end, so the loop optimizes the *pooled criterion pass rate* and reports both numbers.
2. **The loop.** [[Claude Code]] proposes one change to the current best harness. The candidate is self-checked, run three times on a 24-task dev set and promoted through a blended gate. A *leakage audit* rejects any iteration that touched the held-out test split.
3. **The gains came mostly from code.** Landing the deliverable where the judge looks gave the largest step. A runtime check against drafting about the wrong matter became the final frontier. Prompt playbooks helped early and then stopped. *"Five of the top six harnesses are deterministic code, not prompt edits."*
4. **Transfer stops at the model family.** The DeepSeek-tuned harness adds 13.5 points to DeepSeek V4 Pro and 14.4 to DeepSeek V4 Flash on the held-out test, but 0.4 to Nemotron-3 Ultra 550B. The presenter says the prompt changes do not transfer.
5. **The comparison is a cost comparison.** Niklaus's Figure 1 plots all-pass rate against estimated cost per task. The tuned open models sit at roughly $0.25 to $0.90 per task, against roughly $3 to $18 for the labelled closed models, and $5 or more for each closed model that scores above the best tuned one (approximate readings).

## Who presents, and what was actually shown

The person on camera is not Niklaus. *"Just for the record, this is not my work. This is Joel's work, okay?"* ([1:02](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=62s)). He closes by announcing *"a follow-up to this video with Joel, who's the author of this paper, who's joining us right here on the channel in a few days"* ([15:24](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=924s)). He does not say his own name. The channel description's *Connect with me* links point to the handles `_alejandroao` (X) and `alejandro-ao` (LinkedIn), which is the only evidence for naming him Alejandro AO. He says *"we"* throughout, as in *"what we did"*, while describing work he says is Niklaus's.

The post's header, on screen at [0:40](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=40s), reads *Author: Joel Niklaus · Affiliation: Hugging Face · Published: Jul. 1, 2026*. The video is a screen recording of the post with a camera inset, cut with frames from Zhang's blog, the Meta-Harness PDF, Harvey's LAB page and the Artificial Analysis leaderboard. The wiki has not read the post itself, only what the video shows of it (see *What was actually ingested*).

## The argument, in the video's order

### Why LAB ([1:02](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=62s)–[2:58](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=178s); [7:54](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=474s)–[10:13](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=613s))

Harvey's benchmark is *"known for being surprisingly difficult for language models to solve."* On the Artificial Analysis leaderboard for LAB-AA v1.1 (still 2), a legal model, Astra for Law 6.2, leads at 20.8%, while Opus 5.5 on maximum reasoning scores *"only 4.2%, which is crazy."* That gap, he says, *"created a very exciting opportunity for open models."* A LAB task (still 6) is a partner request plus a data room of contracts and background files. The agent must find its way around the files and deliver a finished report under an exact filename. *"If the agent misnamed or mislabeled one file, then the entire activity score is zero"* ([9:37](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=577s)), because in legal work *"if you have a tiny error, it doesn't matter that you, oh, you won the case by 95%."* The post's text (still 5) gives the measurement choice: the pooled criterion pass rate *"is dense and moves smoothly, so we optimize it."* The all-pass rate *"is LAB's headline number and the one that matters in practice, but on a small set it is sparse and noisy."*

### The mismanaged geniuses hypothesis ([2:59](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=179s)–[5:13](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=313s))

The motivation comes from a blog post by Alex L. Zhang. The presenter dates it to April 2026 and names its authors as *"Zhang, Li, and Khattab"*; the frames show only Zhang's site. Its claim, as he puts it: language models *"are already capable of solving these things, but we are managing them terribly,"* and this includes *"small language models and open-source models."* He reads one consequence as an aside: a coordinator that breaks a task down and delegates to sub-agents solves it better than one agent doing all of it.

Zhang's own page goes further than the video does. On screen at [4:50](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=290s), it posits that *"modern LMs are so good yet so expensive to further train, that directly learning the operator to compose LMs is a significantly more efficient strategy for reaching these OOD tasks than continuing to scale current LMs."* Its example: *"while RLM(Qwen3-4B-Instruct) solves nearly 0% of the tasks, it gets 100% after only RL training on a significantly simpler setting (32k context, 1 needle)"* on MRCRv2 with 1M context and 8 needles. So Zhang's route is to train models to decompose. The presenter states the difference: *"the direction that we took right here is actually not fine-tuning or training the agent further, is keeping the agent as it is"* and moving the mismanagement idea to the harness.

### The Meta-Harness loop ([5:22](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=322s)–[7:50](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=470s))

He sketches the loop by hand: the harness solves tasks, the benchmark evaluates them, and *"the file system logs, the agent traces, and the results of all the previous tasks"* go to a proposer LLM that suggests harness changes. Then run again, and repeat *"until you have the harness that is completely optimized for the benchmark."* What changes is *"the tool definitions, maybe the prompts, the places where the results are positioned, or are delivered, maybe the format in which those deliverables are created."* He describes Meta-Harness's own experiments as improving harnesses *"for coding benchmarks"* (still 4 shows one of them is text classification).

### The loop on LAB ([10:13](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=613s)–[11:58](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=718s))

*"Here is exactly the same loop as I described in the Meta-Harness section."* It starts from the frontier harness. A proposer, *"in this case, with a Claude subscription,"* and later *"another proposition by Claude Code,"* proposes a change. The candidate harness runs *"over three different trials, just to reduce noise,"* and is promoted only if the result is *"statistically significant"* on the pass rate. Still 7 adds what the narration leaves out: a self-validation step, a *blended* promotion gate, and two guardrails, a leakage audit and auto-resume. Still 8 shows the run: 22 iterations, a pooled criterion pass rate on the dev set rising from about 63% to 83.3%, with most of the climb in a few steps.

### What changed, and what transferred ([11:58](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=718s)–[15:16](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=916s))

The post sorts the candidates into four families. The presenter reads them; the post's own wording is on screen at [13:05](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=785s) and [14:10](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=850s):

| Family | Mechanism | The post's description |
| --- | --- | --- |
| Deliverable landing and delivery | code | *"The largest gain came from putting files where the judge expects them. The judge only loads files at the top level of `output/` under the exact requested name, and the model often leaves the deliverable misplaced, misnamed, chunked, or in a scratch folder. A deterministic post-solve step lands the right file with zero extra model tokens and turns a near-zero score into a scored result."* |
| Matter fidelity | code | *"On long-context tasks, the workspace can contain a distractor matter, and the model sometimes drafts a strong answer about the wrong dispute. A runtime check detects that wrong-matter draft and forces a redraft; with a small best-of-N vote, `matter_audit_allwork` became the final frontier."* |
| Loop robustness | code | *"Repair provider-corrupted tool calls (`toolcall_json_repair`) and break repetition loops. These changes were few, but they helped other model families too because they fix execution failures rather than DeepSeek-specific behavior."* |
| Prompt playbooks | prompt | *"Work-type methodology in the system prompt, for analysis, drafting, and redlining. The first prompt playbooks entered the frontier early; later prompt-only candidates did not beat the code-heavy frontier."* |

The post's summary: *"Five of the top six harnesses are deterministic code, not prompt edits. For a weak agent, a lot of 'capability' is I/O discipline the scaffold can guarantee. Harvey's own harness-engineering write-up landed on the same idea, with stop hooks that validate deliverables before a run ends (Artificial Lawyer, 2026)."* By task, the gains are *"far from uniform"*: drafting and multi-deliverable tasks *"sit near zero until the file-landing fix or matter audit arrives, then jump in one step."*

On transfer, the presenter keeps to prompts: gains from prompt improvements tuned for DeepSeek V4 Pro *"are not transferred to the other models. So prompts are very much model specific, but that does not mean that you should not also optimize the prompts"* ([14:13](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=853s)). The post's Figure 11 (still 9) tests one mid-lineage harness, `deliverable_landing_gate`, run unchanged on three models. Its caption: *"Within the same model family the harness transfers almost fully; across families it is roughly flat."* The post's contents list has a section titled *"Code fixes transferred; prompt playbooks did not,"* which the video does not show.

He ends on the final frontier, *"which gave us a 4.2 all-pass rate and a pooled 43% pass rate, which put this open source model at the level of closed source models just by changing the harness"* ([14:56](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=896s)). The tooltip on screen at that moment ([15:00](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=900s)) reads *"matter_audit_allwork · matter audit (best-of-N vote) on draft+analyze+review · pooled 83.3% · all-pass 4.2% · 2.17M tokens · blended 0.843 · code · frontier."* These are dev-set figures. On the 24-task dev set, 4.2% is what one fully passed task gives (the wiki's arithmetic). The held-out figures are 80.1% pooled and 5.0% all-pass. The transcript's *"43%"* matches nothing on screen; read it as 83%.

### Conclusion ([15:16](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=916s)–end)

Harness optimization is *"a very active area of research."* The announced follow-up with Niklaus will cover *"Agent Swarms, how agent optimization currently works, and the best harnesses with a leaderboard that he actually published."*

## Where the narration and the screen differ

- **The final score.** Spoken *"pooled 43%"*; on screen *pooled 83.3%* (dev). The held-out result is 80.1%.
- **Which all-pass.** The spoken *"4.2 all-pass"* is the dev figure; the post's headline is 5.0% on the held-out test.
- **Which leaderboard.** The presenter's opening numbers (Astra for Law 20.8%, Opus 5.5 4.2%) come from Artificial Analysis's *hallucination-gated* all-pass on LAB-AA v1.1, viewed in December 2026. Niklaus's Figure 1 combines his own test-split runs of the tuned open models with closed-model all-pass figures (Fable 5, Opus 4.7, Sonnet 4.6, Opus 4.6) that match Gabe Pereyra's post on the state of the art (corrected 2026-12-12 from the [[2026-07-01-niklaus-hugging-face-dont-train-the-model-evolve-the-harness|post's data]]; this line first said all of them came from his own 100-task run). The two are different metrics on different versions at different dates. Both happen to contain a 4.2% figure, for different models.
- **"Small" models.** The narration and the description call the tuned models small. The cross-model chart names Nemotron-3 Ultra 550B, and no size is given for DeepSeek V4 Pro. What separates them from the closed models in Figure 1 is cost per task.
- **Meta-Harness's benchmarks.** *"For coding benchmarks"*: the figure he shows pairs TerminalBench-2 with a text-classification search.

## Transcript provenance

From the transcript panel, 133 lines with the video's seven chapters. The video lists both an auto-generated and a human-written English track. The panel does not say which it served. The text is punctuated and spells product names correctly (*Meta-Harness*, *DeepSeek V4*, *SWE-bench Verified*, *Astra for Law 6.2*), so it is probably the human-written track. It still contains the *"43%"* error above and the garbled title *"end-to-end optimization model harness"*.

## Visual canon

Stills were picked by hand, because Gemini returned HTTP 402 (prepaid credits used up). The orchestrator merged 192 frames sampled every 5 seconds into 129 tiles, picked 15 candidates and cut them at 1080p from a local copy. Ten are published. Left out: the post's title graphic, the presenter's hand-drawn loop (the narration says what it shows), Zhang's MRCRv2 chart (bars without values; the text is quoted above) and two frames of prose, quoted in the table above.

### 1 · All-pass against estimated cost per task

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/02-00m52-all-pass-vs-agent-run-cost.webp|All-pass vs estimated agent-run cost, Figure 1 of the post]]

*Still at [0:52](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=52s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

Niklaus's Figure 1, **All-pass vs estimated agent-run cost**: all-pass rate (0–15%) against estimated agent-run cost per task (log scale, $0.25–$20). Legend: closed model; our optimized open model; our vanilla 0%. The points carry names but no values. The readings below are the wiki's, taken from the axes, and approximate, except DS V4 Pro's 5.0%, which the post's introduction states.

| Model | Kind | All-pass (approx.) | Cost per task (approx.) |
| --- | --- | ---: | ---: |
| Fable 5 | closed | ~13% | ~$18 |
| Opus 4.7 | closed | ~7% | ~$9 |
| Sonnet 4.6 | closed | ~5.5% | ~$5.40 |
| Opus 4.6 | closed | ~4% | ~$9 |
| GPT-5.5 | closed | ~2% | ~$9 |
| Gemini 3.5 Flash | closed | under 1% | ~$2.75 |
| GPT-5.4 | closed | under 1% | ~$4.60 |
| DS V4 Pro | open, optimized (vanilla 0%) | 5.0% | ~$0.80 |
| Nemotron | open, optimized (vanilla 0%) | ~3% | ~$0.90 |
| DS V4 Flash | open, optimized (vanilla 0%) | ~2% | ~$0.25 |

Three more closed-model points sit unlabelled at 0%. A dashed arrow from DS V4 Pro to Sonnet 4.6 is labelled **"7x more expensive"**. The note under the chart: *"Estimated agent-rollout cost per task, using the same 175M input token trace spread over 100 tasks for every model. Excludes the shared Sonnet judge cost, caching, long-context surcharges, and model-specific verbosity."* The caption begins: *"Figure 1 · Our optimized open model lands near the closed frontier on all-pass while staying far cheaper to run."*

*Still vs. transcript:* the narration says the open models reached a pass rate *"comparable to the most powerful state-of-the-art models at the time."* The chart shows that cost is what sets them apart, and that the cost is an estimate from one shared token trace, not a measured bill.

### 2 · Harvey LAB-AA v1.1 on Artificial Analysis

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/03-01m49-harvey-lab-aa-leaderboard.webp|Harvey LAB-AA v1.1, hallucination-gated all-pass rate on Artificial Analysis]]

*Still at [1:49](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=109s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

**Harvey LAB-AA v1.1: Hallucination-Gated All-Pass Rate.** *"Average over tasks of the share of the judge panel finding every rubric criterion passed, with a task zeroed on any material hallucination · Independently benchmarked by Artificial Analysis."* Tabs for Criterion Pass Rate and All-Pass Rate sit beside it. 27 of 49 models are shown. Markers: *Integrated legal search index* (Astra for Law 6.2) and *No publicly available API* (Muse Wonder Full).

Astra for Law 6.2 (max) 20.8%; GPT-6.2 Astra (max) 15.0%; Muse Wonder Full (max) 13.1%; GPT-6.2 Sol (max) 11.1%; Muse Wonder (max) 10.0%; Grok 4.7 (xhigh) 9.4%; Qwen4 Max 9.4%; Muse Spark 1.3 (max) 8.9%; GPT-6 Astra (max) 8.6%; Claude Fable 5.2 (max) 7.2%; GPT-6.1 Sol (max) 6.9%; Claude Fable 5.1 (max) 6.4%; Gemini 4 Neon (xhigh) 5.8%; Kimi K3 (max) 5.3%; Claude Opus 5.5 (max) 4.2%; ERNIE 5.5 Flash Preview 3.9% (label partly under the cursor); Gemini 4 Carbon (high) 3.9%; Gemini 4 Argon (high) 3.9%; GPT-6 Sol (max) 3.6%; GPT-6 Luna (max) 3.3%; Mistral Large 4 Preview 3.1%; Claude Sonnet 5.5 (max) 2.8%; DeepSeek V4.1 Flash (max) 1.7%; GLM-5.3-Flash (max) 0.8%; Ling-3.2-air 0.8%; Claude Haiku 5.5 (max) 0.6%; GLM-5.3 (max) 0.3%.

*Still vs. transcript:* the narration quotes two bars. The chart shows that the metric is gated on hallucination, that the leader has a legal search index, and that the best open-weight entry shown, Qwen4 Max at 9.4%, is level with Grok 4.7. These are December 2026 models, newer than those in Niklaus's July study.

### 3 · The "mismanaged geniuses" hypothesis

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/04-03m40-mismanaged-geniuses-hypothesis.webp|The mismanaged geniuses hypothesis, Figure 1 of Alex L. Zhang's blog post]]

*Still at [3:40](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=220s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

Alex L. Zhang's hand-drawn figure. A small core, *tasks a "genius" frontier LM can solve*, inside a red ring, *continued scaling of current frontier LMs ("mismanaged")*, inside a large blue area, *tasks properly "managed" LMs can solve, i.e. through composition*. A purple fringe is marked *AGI, RSI, etc.*, with a note outside: *other, generally non-practical tasks (e.g. adversarially hard tasks)*. Caption: *"The 'mismanaged geniuses' hypothesis posits that current ways of using LMs ('geniuses') remain far from unlocking their full potential because current systems built to 'manage' them (e.g. human-engineered agents) are suboptimal. We propose that instead of continuing to scale frontier LMs using current methods (in red), we should focus on the 'management' or decomposition aspect itself. We believe that training LMs to learn to decompose is a significantly more efficient path towards expanding LM capabilities (in blue) … a key determining factor of the success of this approach is the space of decompositions that 'manager' LMs have access to and the language in which they are expressed."* The next heading reads *"You and I are not good managers."*

*Still vs. transcript:* the narration takes from the hypothesis that models are under-managed. The caption's remedy is to train models to decompose, which is not what Niklaus's study does.

### 4 · Meta-Harness, Figure 1

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/07-07m28-meta-harness-figure-1.webp|Meta-Harness Figure 1, search progress and TerminalBench-2 results]]

*Still at [7:28](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=448s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

From the paper's first page (MIT, Stanford; project page yoonholee.com/meta-harness; optimized harness at github.com/stanford-iris-lab/meta-harness-tbench2-artifact). **Left, Harness Optimizer Search Progress:** best performance (%) against harness evaluations (0–40). Meta-Harness climbs highest; TTT-Discover, OpenEvolve and ACE plateau lower; few-shot and zero-shot baselines lower still. **Right, TerminalBench-2 Harness Performance**, pass rate (%): Meta-Harness (ours, model-optimized) 37.6; Goose 35.5; Terminus-KIRA 33.7; Mini-SWE-Agent 29.8; Terminus-2 28.3; Claude Code 27.5. Caption: *"(Left) On text classification, Meta-Harness outperforms the best prior hand-designed harnesses (ACE) and existing text optimizers (TTT-Discover, OpenEvolve), matching the next-best method's final accuracy after just 4 evaluations. (Right) On TerminalBench-2, Meta-Harness outperforms all reported Claude Haiku 4.5 harnesses."*

*Still vs. transcript:* the narration says coding benchmarks. The left panel is text classification. The figures match the wiki's [[2026-03-30-lee-meta-harness-end-to-end-optimization|Meta-Harness page]].

### 5 · Claude Fable 5 across its launch benchmarks

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/08-08m14-fable-5-launch-benchmarks.webp|Claude Fable 5 across its launch benchmarks, Figure 2 of the post]]

*Still at [8:14](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=494s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

Figure 2 of the post, *Claude Fable 5 score (self-reported)*:

| Benchmark | Fable 5 |
| --- | ---: |
| SWE-bench Verified | 95% |
| SWE-bench Pro | 80% |
| Humanity's Last Exam (tools) | 64.5% |
| Blueprint-Bench 2 | 38.6% |
| GDP.pdf | 29.8% |
| AutomationBench | 17.4% |
| **Legal Agent Benchmark** | **13.3%** |

Text around it: *"An LLM judge grades the deliverable against a long rubric. It only reads files left at the top level of `output/`, under the exact requested filename."* Anthropic's June 2026 launch of Fable 5 was, *"as far as we know, the first frontier release to put a legal agent benchmark in its headline comparison. LAB was Fable 5's weakest result by a wide margin."* And: *"Apart from Fable 5 (13.3%, not shown here, and pulled from general availability soon after launch), the strongest model finishes only about 7% of tasks end to end. Most of the field sits near zero. That is why harness changes are interesting."*

*Still vs. transcript:* the narration gives 13.3% as *"the best model at the time"*. The figure places it among Fable 5's own results, 80 points below its SWE-bench Verified score, and the text adds that the judge reads only one file location, the rule the largest gain later targets.

### 6 · Anatomy of a LAB task

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/09-09m05-lab-task-anatomy.webp|Anatomy of a LAB task, from Harvey's benchmark page]]

*Still at [9:05](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=545s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

| Input component | What the agent sees | What the agent must do |
| --- | --- | --- |
| Partner request | *"Review the attached acquisition data room and prepare a comprehensive deal-team report."* | Infer the expected work product: issue spotting, contract analysis, risk ranking, financial computation, and synthesis. |
| Deal context | Aquisition Memo.pdf (sic) | Use the memo's facts to decide whether contract provisions are triggered, then locate where they apply across the deal. |
| Core material contracts | Asset Purchase Agreement; Credit Facility; Master Services Agreement; Customer License Agreement; Employment Agreement — CEO; Employment Agreement — CFO; Reseller Agreement; Commercial Lease | Find DOC definitions, assignment clauses, consent waivers, termination rights, and payment obligations. |
| Broader deal-room material | Disclosure Schedules.pdf; Side Letter — 2023.pdf; Draft Bid Letter.docx; Engagement Letter.pdf; Term Sheet — v3.pdf; Deal Team Bios.pdf | Separate the core assignment from background material, while still surfacing facts from the periphery that affect the analysis. |
| Request output | coc-analysis-report.dox (sic) | Produce finished work-product that a supervising lawyer could review — not a list of bullet points or extracted facts. |

*Still vs. transcript:* the narration says the agent gets *"a bunch of different files."* The table shows a change-of-control review across eight contracts and six background files, ending in one named deliverable.

### 7 · One iteration of the loop

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/10-10m16-one-iteration-of-the-loop.webp|One iteration of the loop, Figure 7 of the post]]

*Still at [10:16](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=616s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

**START** Frontier harness → **PROPOSE** Proposer (Claude, subscription) → **WRITE** Candidate harness → **CHECK** Self-validation → **EVAL** Dev gate eval (3 trials) → **GATE** Blended promotion gate → **PROMOTE** Promote, then repeat. Two dashed guardrails: *Leakage audit* and *Auto-resume / clean stop*. The leakage audit is selected: *"Rejects any iteration that read the held-out test split or selected a test task id, even via vendor files. The frontier is only ever chosen on dev."* Code reference: `_touched_test()`. Caption: *"The dashed steps are guardrails that protect the search from itself."*

*Still vs. transcript:* the narration describes propose, run three times and promote if significant. The figure adds a self-check before evaluation, a promotion gate that blends more than one score, and an audit that keeps the search away from the test split.

### 8 · The dev frontier, iteration by iteration

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/11-12m22-dev-frontier-iteration-by-iteration.webp|The dev frontier, iteration by iteration, Figure 8 of the post]]

*Still at [12:22](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=742s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

Pooled criterion pass rate on the 24-task dev set over 22 optimization iterations, read-out *"iteration 22 · frontier 83.3%"*. Filled dots were promoted; hollow dots were evaluated but not promoted. Promoted points sit at iterations 0, 4, 8, 10, 13, 14, 17 and 19. The post's title graphic labels the first seven 63.1%, 69.0%, 72.8%, 79.2%, 78.7%, 80.6% and 82.7%. The largest steps come at iterations 4 and 10. Caption: *"Filled dots were promoted to the frontier; hollow dots were evaluated but not promoted. Hover any dot for the mechanism it added."*

*Still vs. transcript:* the narration says a harness was promoted *"when the harness improved the pooled criterion pass rate."* The chart shows one promotion at a lower dev score than the frontier before it (78.7% after 79.2%) and a hollow dot at iteration 22 level with the frontier. Promotion follows the blended score, which the video does not define.

### 9 · Cross-model transfer on the held-out test

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/14-14m22-cross-model-transfer.webp|Cross-model transfer on the held-out test, Figure 11 of the post]]

*Still at [14:22](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=862s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

Pooled criterion pass rate on the held-out test (100 tasks), vanilla baseline against + optimized harness (`deliverable_landing_gate`, *"the mid-lineage `deliverable_landing_gate`, untouched on each model and on the same held-out split"*):

| Model | Vanilla | + optimized harness | Change |
| --- | ---: | ---: | ---: |
| DeepSeek V4 Pro | 63.4% | 76.9% | +13.5pp |
| DeepSeek V4 Flash | 64.6% | 79.0% | +14.4pp |
| Nemotron-3 Ultra 550B | 63.8% | 64.2% | +0.4pp |

Note: *"On the tuned model, the full frontier `matter_audit_allwork` reaches 80.1% pooled / 5.0% all-pass. GLM-5.2 is omitted: effectively unevaluable (two flaky providers, roughly half of hard tasks re-fail on retry)."* Caption: *"Vanilla baseline vs the V4-Pro-optimized harness, run untouched on each model. Within the same model family the harness transfers almost fully; across families it is roughly flat."*

*Still vs. transcript:* the narration names prompts as the part that does not transfer. The figure shows a harness whose largest gain is a code change also staying flat on a model from another family.

### 10 · Every candidate, by cost and score

![[assets/2026-12-06-niklaus-hugging-face-evolve-the-harness/15-14m47-every-candidate-by-cost-and-score.webp|Every candidate by cost and score, Figure 9 of the post]]

*Still at [14:47](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=887s) from Hugging Face, "Don't Train the Model, Evolve the Harness".*

Dev pooled criterion pass rate (55–85%) against mean tokens per run (cost, 1.5M–3.5M). Colour is the mechanism (code, prompt, mixed, baseline), bubble size the all-pass rate, a ring the final frontier. Code bubbles cluster in the upper band at about 2.0M–2.2M tokens; the baseline sits near 62–63% at about 1.4M; one prompt candidate sits near 57% at about 3.5M (approximate readings). At [15:00](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=900s) the ringed frontier's tooltip reads *"matter_audit_allwork · matter audit (best-of-N vote) on draft+analyze+review · pooled 83.3% · all-pass 4.2% · 2.17M tokens · blended 0.843 · code · frontier."* Caption: *"Each bubble is a harness; size is its whole-task (all-pass) rate, the ring marks the final frontier. Color is the mechanism type. Hover for the blended promotion score. The strong candidates cluster toward the top, and most of them are code."*

*Still vs. transcript:* the narration says each bubble is a harness, coloured by kind of change. The chart adds the cost axis. The best candidates do not use the most tokens, and the frontier's tooltip gives the figures the spoken summary garbles.

## Dynamic-capabilities reading

- **`digital-seizing/balancing-digital-portfolios`**: balancing internal and external options. The choice the study prices is between renting a closed frontier model per task and running an open model with a harness optimized in-house. Figure 1 puts both on one cost-per-task axis, under the post's stated exclusions.

## Linked entities and concepts

- [[Hugging Face]]: channel, and Niklaus's affiliation on the post.
- [[Claude Code]]: the proposer in the loop.
- [[Harvey]] and [[Legal Agent Benchmark]]: the benchmark and its publisher (entity pages proposed in this ingest).
- [[agent-harness]]: the object being optimized, with the model fixed.
- [[ai-benchmarks]]: LAB's all-or-nothing grading, and the two metrics it is reported in.
- [[reward-hacking]]: the leakage audit, and a largest gain that comes from meeting the judge's file-location rule.
- [[open-source-ai]]: open-weight models brought near closed ones on one benchmark by harness work, priced per task.
- [[dynamic-capabilities]]: the cell tagged above.

**Dangling** (single-source mention, deferred): Joel Niklaus, Alejandro AO, Alex L. Zhang, Artificial Analysis, DeepSeek V4 Pro, DeepSeek V4 Flash, Nemotron-3 Ultra, Astra for Law, Claude Fable 5.

## Related sources

- [[2026-03-30-lee-meta-harness-end-to-end-optimization|Lee et al., Meta-Harness]]: the loop this study applies (`depends-on`). A proposer reads earlier candidates and traces from a filesystem and edits the harness; the video shows its Figure 1 (still 4).
- [[2026-10-09-xu-harness2-recursive-agent-harnessing-paper|The Harness² paper (Google Research)]]: harness optimization on LAB with Niklaus's own split, which the paper says it follows (24-task development set, 100-task test set), a Sonnet 4.6 judge and a per-criterion pass rate. It runs Meta-Harness as one of its baselines, on GLM-5 and Gemini 3.5 Flash.
- [[2026-11-20-saedi-odd-lots-chinese-open-weight-models|Saedi (Minerva) on Odd Lots]]: a buyer's case for open-weight models judged by *"cost per completed task."* Figure 1 here plots that quantity on LAB. Saedi also raises the durability of a fine-tune across model releases, which this study avoids by not training.
- [[2026-11-30-hugging-face-journal-club-idea-basins-agents|Hugging Face's journal club on idea basins]]: agents that submit repeatedly against a visible score and lose most on a hidden test set. Here the loop scores on a dev set, audits for test leakage and reports a held-out test.
- [[2026-07-10-hugging-face-ceo-companies-done-renting-their-ai|Delangue (Hugging Face CEO) on Equity]]: the company's argument that firms move production work to open models when frontier costs bite. Same company; no typed edge.
- [[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|Ryan's CS329Z lecture]]: also shows Meta-Harness's Figure 1, and demonstrates `dspy.RLM`, the recursive-language-model approach whose RL-trained result Zhang's post reports.

## What was actually ingested

The full video (15:58, `length_seconds: 958`), transcript and 15 candidate stills, of which 10 are published, each checked against its pixels. Three frames of on-screen text are quoted, not published: the post's header and introduction (0:40, 1:13), Zhang's MRCRv2 passage (4:50) and the four candidate families with the *five of the top six* paragraph (13:05, 14:10). The tooltip at 15:00 was read from a 1080p frame cut during Process.

**Not read at the time:** Niklaus's post beyond what the video shows (its baseline sections, including one titled *"General agent harnesses were worse than vanilla LAB"*, its heatmap, appendix and PDF). The post was ingested in full the same day: [[2026-07-01-niklaus-hugging-face-dont-train-the-model-evolve-the-harness]]. Still not read: Zhang's blog post beyond two screens, Harvey's LAB announcement, the Artificial Analysis methodology, and the *Artificial Lawyer* article on Harvey's stop hooks.

## Scope and reliability

A presenter explaining a colleague's study on the employer's channel, and Hugging Face distributes open models. The figures are Niklaus's own, from one optimization run on one model, with no independent replication in what the video shows. The dev set has 24 tasks, so dev all-pass moves in steps of about 4 points. Each candidate is run three times. The promotion gate's blend is not defined on screen. The cost axis in Figure 1 is an estimate from one shared token trace, and excludes the judge, caching, long-context surcharges and model-specific verbosity. The held-out test and the leakage audit are what make the 63.4% → 80.1% result more than a dev-set climb. The post was published in July 2026 and the video in December, so the closed models it is compared with are not the ones on the leaderboard the video opens with.
