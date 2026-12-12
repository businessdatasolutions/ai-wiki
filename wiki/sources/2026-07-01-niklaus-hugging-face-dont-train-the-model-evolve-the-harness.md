---
type: source
kind: article
title: "Don't Train the Model, Evolve the Harness"
author: ["Joel Niklaus"]
publisher: "Hugging Face (a Hugging Face Space built on the research-article template)"
url: "https://huggingface.co/spaces/joelniklaus/harness-optimization"
date_published: 2026-07-01
date_ingested: 2026-12-12
length: "~6,100 words: six chapters including the appendix, full text (CC BY 4.0), plus the plotted data of 10 of its 13 figures; the released code and run artefacts were not read"
raw: "../../raw/articles/2026-07-01-niklaus-hugging-face-dont-train-the-model-evolve-the-harness.md"
license: "CC BY 4.0 (text and diagrams); third-party figures excluded"
tags: [joel-niklaus, hugging-face, harness-optimization, meta-harness, mismanaged-geniuses-hypothesis, legal-agent-benchmark, lab, harvey, legal-ai, open-weight-models, frozen-weights, deepseek-v4-pro, deepseek-v4-flash, nemotron-3-ultra, glm-5-2, claude-opus-4-8, claude-sonnet-4-6, claude-fable-5, proposer-agent, llm-as-judge, pooled-criterion-pass-rate, all-pass-rate, dev-test-split, held-out-test, leakage-audit, promotion-gate, blended-objective, deliverable-landing, matter-audit, toolcall-json-repair, prompt-playbooks, cross-model-transfer, pi-agent, goose, mini-swe-agent, cost-per-task, provider-reliability, three-trials, cc-by]
dynamic_capabilities:
  - digital-seizing/balancing-digital-portfolios
relationships:
  - type: depends-on
    target: 2026-03-30-lee-meta-harness-end-to-end-optimization
    via: "Meta-Harness is 'the framework we build on': a language-model proposer reads earlier harness code, traces and scores and proposes the next edit, around a fixed model. The study applies it to legal agent work and adds a blended promotion gate, a held-out split, provider failover and a caching judge."
    confidence: 0.9
  - type: supports
    target: 2026-03-05-lou-deepmind-autoharness-code-harness-synthesis
    via: "Shared topic: a language model writing deterministic code around a fixed model, where many failures break an external rule rather than reflect weak reasoning. AutoHarness's are illegal moves in games; Niklaus's are deliverables saved where LAB's judge does not look. Both price the result against larger closed models."
    confidence: 0.7
  - type: supports
    target: 2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph
    via: "Shared topic: one model scored under several harnesses. Ryan shows Terminal-Bench 2 with Pi, Codex and Claude Code on four Claude models; Niklaus runs DeepSeek V4 Pro on LAB under the optimized and stock LAB harnesses, Pi, Goose and mini-swe-agent (80.1% to 3.5% pooled)."
    confidence: 0.65
  - type: supports
    target: 2026-11-20-saedi-odd-lots-chinese-open-weight-models
    via: "Shared topic: open-weight models compared with closed ones on cost per completed task. Saedi judges Minerva's model mix that way; Niklaus's Figure 1 plots LAB all-pass against estimated agent-run cost for 100 tasks."
    confidence: 0.55
  - type: supports
    target: 2026-11-30-hugging-face-journal-club-idea-basins-agents
    via: "Shared topic: an agent iterating against a visible score while a test set is held apart. The journal club reads Bespoke Labs' finding that heavy submitters overfit the visible score; Niklaus's loop promotes on a 24-task dev set, rejects any iteration that read the 100-task test split, and reports the test."
    confidence: 0.55
  - type: uses
    target: agent-harness
---

# Niklaus (Hugging Face): don't train the model, evolve the harness

> *"A frozen open model that solves 0% of Harvey's Legal Agent Benchmark (LAB) end to end is not as weak as that score looks. We left its weights alone and let an automated loop rewrite only the code around it. On a held-out test set the loop never saw, whole-task success went from 0% to 5.0% and criterion pass rate from 63.4% to 80.1%, putting the open model between Sonnet 4.6 and Opus 4.6 on LAB's headline metric. Zero model weights changed."*
>
> *— Opening of the post*

## TL;DR

An article by Joel Niklaus of [[Hugging Face]], published on 1 July 2026 as a Hugging Face Space and licensed CC BY 4.0. He runs the [[2026-03-30-lee-meta-harness-end-to-end-optimization|Meta-Harness]] loop on [[Harvey]]'s [[Legal Agent Benchmark]] (LAB). The model, DeepSeek V4 Pro, stays frozen; a Claude proposer (Opus 4.8) rewrites only the [[agent-harness|harness]] around it. The wiki first met the study through [[2026-12-06-niklaus-hugging-face-evolve-the-harness|Hugging Face's video walk-through (6 Dec 2026)]], which shows parts of the post on screen. This page records the post itself, read in full, with the numbers taken from the data files behind its figures.

1. **The headline.** On a 100-task held-out test set: pooled criterion pass rate from 63.4% to 80.1%, all-pass from 0% to 5.0%. On the 24-task dev set the loop optimized: 63.1% to 83.3%, all-pass 4.2%. The loop evaluated about 20 candidates over 22 iterations.
2. **General agent harnesses did worse than the stock LAB harness.** With the same model, judge and tasks, Pi reached 45.4% pooled, Goose 23.2% and mini-swe-agent 3.5%, against 63.4% for the stock harness. Most of the gap is delivery: files of the wrong type, or no file, and timeouts.
3. **Code beat prompts.** The largest step put deliverables where the judge reads them (72.8% to 79.2% on dev). *"Five of the top six harnesses are deterministic code, not prompt edits."* Two prompt playbooks entered the frontier early; later prompt-only candidates did not.
4. **Transfer stops at the model family.** One mid-run harness, run unchanged on the test set, added 13.5 points to DeepSeek V4 Pro, 14.4 to DeepSeek V4 Flash and 0.4 to Nemotron-3 Ultra 550B. Code fixes such as tool-call repair helped Nemotron; the DeepSeek-tuned prompt playbooks hurt it.
5. **The method is mostly measurement.** The post spends as much space on keeping the score honest as on the loop: three trials per candidate, a one-point promotion margin, a leakage audit, provider failover, and a bug in which a stale weight promoted a worse harness.

## The setup

**The benchmark.** Each LAB task gives the agent a closed workspace of documents and asks for a deliverable such as a memo, an issue list, a redline or a draft. An LLM judge grades it against a long rubric. The judge reads only files at the top level of `output/`, under the exact requested name, so *"good work can score zero."* Two numbers are tracked:

- the **pooled criterion pass rate**: the share of all rubric criteria passed. It is dense, so it is what the loop optimizes;
- the **all-pass rate**: the share of tasks where every criterion passes. It is LAB's headline number, but sparse and noisy on a small set.

**The split.** [[Harvey]] does not publish its train/test split, so Niklaus built one over the 1,251 public tasks. It has two frozen parts:

- a **24-task dev set**, one task per practice area, which the loop optimizes against;
- a **100-task test set**, held out for reporting. A greedy algorithm balances it on practice area, work type, rubric size and file types. It then forces in the hardest case on each "more is harder" dimension: a 1.5M-token matter, 11 deliverables, 194 rubric criteria, 55 documents. Niklaus calls the headline numbers *"a lower bound"* for that reason.

The [[2026-10-09-xu-harness2-recursive-agent-harnessing-paper|Harness² paper]] (October 2026) uses this split. In its words: *"We follow the split of the harness-optimization study (Niklaus, 2026)."*

**Models and cost.** The optimized model is `deepseek-ai/DeepSeek-V4-Pro`, served through Hugging Face Inference Providers. The judge is Claude Sonnet 4.6, one call per rubric criterion: about 6,300 calls per 100-task test run. A test run costs about $120 to $160: $90 to $100 for the agent's rollouts and $30 to $60 for the judge. A three-trial dev evaluation costs about the same. Prompt caching cuts the judge's input cost five to eight times. The mean rollout is about 1.8M tokens.

**The loop.** The proposer copies the current best harness, adds exactly one mechanism, checks it on a few dev tasks, and writes a `pending_eval.json` with its hypothesis, changes, fix tasks, regression tasks and evidence (the post prints one). The outer loop, a plain Python scaffold, runs the candidate on all 24 dev tasks three times. It promotes the candidate only if its blended score beats the incumbent by at least one point:

```
score = pooled_criterion_rate + 0.5 * all_pass_rate - 0.005 * tokens_per_million
```

The proposer is a Claude command-line session on a subscription, one to three hours per iteration, with auto-resume. The judge runs on the metered API. Two rules bind the proposer: copy-and-adapt, one mechanism at a time, and *"no task-specific hints, and never read the test split."* A function `_touched_test()` rejects any iteration that read the held-out split.

## Same model, different harness

Held-out test, 100 tasks, DeepSeek V4 Pro, Sonnet judge (from `lab_external_harnesses.json`):

| Harness | Pooled | All-pass | Timeouts | Expected file type delivered |
| --- | ---: | ---: | ---: | ---: |
| Optimized LAB (final frontier, `matter_audit_allwork`) | 80.1% | 5.0% | — | — |
| Stock LAB | 63.4% | 0% | — | — |
| Pi | 45.4% | 0% | 25 | 75 of 100 |
| Goose | 23.2% | 0% | 73 | 26 of 100 |
| mini-swe-agent | 3.5% | 0% | 13 | 7 of 100 |

*"Same model, same judge, same tasks, five very different scores. That is the mismanaged-geniuses hypothesis in numbers."* (The hypothesis is Alex L. Zhang, Zhening Li and Omar Khattab's: capable models held back by brittle hand-built scaffolds.) Delivery explains much of it. Pi scored 56.8% on the 75 tasks where it produced the expected file type and 11.6% on the other 25. Timeouts count as failures. The external harnesses ran under the stock LAB contract, without the mechanisms the loop found. The post's own note on mini-swe-agent: *"bash-only SWE scaffold is a poor LAB fit."*

## What the loop found

The promoted lineage on the dev set (from `lab_frontier_climb.json`; three trials each):

| Iteration | Harness | Type | Dev pooled | Dev all-pass |
| ---: | --- | --- | ---: | ---: |
| 0 | stock LAB harness | baseline | 63.1% | 0% |
| 4 | `analysis_coverage_playbook` | prompt | 69.0% | 0% |
| 8 | `drafting_matter_repair` | prompt | 72.8% | 1.4% |
| 10 | `deliverable_landing_gate`: land deliverables at the top level of `output/` | code | 79.2% | 1.4% |
| 13 | `deliverable_finish_guard`: finish hook against an empty `output/` (promoted by the bug below) | code | 78.7% | 0% |
| 14 | `matter_fidelity_finish_guard` | code | 80.6% | 0% |
| 17 | `markup_loop_guard`: redline playbook plus repetition guard | mixed | 82.7% | 2.8% |
| 19 | `matter_audit_allwork`: matter audit by best-of-N vote on draft, analyze and review | code | 83.3% | 4.2% |

The candidates fall into four families:

- **Deliverable landing (code).** A deterministic step after the run lands the right file under the right name, at zero extra model tokens.
- **Matter fidelity (code).** In long workspaces the model sometimes drafts a good answer about a distractor matter. A runtime check catches the wrong-matter draft and forces a redraft.
- **Loop robustness (code).** `toolcall_json_repair` repairs tool calls the provider corrupted; a circuit breaker stops repeated identical calls.
- **Prompt playbooks (prompt).** Methodology per work type.

*"For a weak agent, a lot of 'capability' is I/O discipline the scaffold can guarantee."* Niklaus links this to Harvey's own harness work, reported by *Artificial Lawyer*: stop hooks that validate deliverables before a run ends.

**Where it stopped.** The top candidates cluster around 83% pooled, which the post reads as *"a local ceiling for the search we ran."* Two of the last three candidates scored slightly higher on pooled (83.4% and 83.6%) but lower on the blended score, and neither cleared the one-point margin, so the frontier stayed put. The remaining misses look substantive: the tax Section 382 task misses about 30 of 107 criteria on every trial, mostly quantitative depth and citation precision.

## Transfer to other models

The mid-run harness `deliverable_landing_gate`, run unchanged on the held-out test (from `lab_cross_model_transfer.json`):

| Model | Stock pooled | With harness | Change | All-pass with harness |
| --- | ---: | ---: | ---: | ---: |
| DeepSeek V4 Pro (tuned on) | 63.4% | 76.9% | +13.5 | 2% |
| DeepSeek V4 Flash | 64.6% | 79.0% | +14.4 | 2% |
| Nemotron-3 Ultra 550B | 63.8% | 64.2% | +0.4 | 3% |
| GLM-5.2 | 34.5% | — | marked not evaluable | — |

Nemotron's near-zero change hides two effects that cancel. Tool-call repair clears its tool-call crashes. The DeepSeek-tuned prompt playbooks hurt tasks it could already finish. *"Robustness and code mechanisms transfer across families; prompt playbooks are model-specific and can backfire."* The prose does not mention GLM-5.2; it appears only in the chart's data, without a reason.

## Cost against closed models

Figure 1 plots all-pass against estimated agent-run cost for 100 tasks (from `lab_allpass_comparison.json`). Every model is priced on the same token trace, DeepSeek V4 Pro's baseline run: 174.8M input and 1.5M output tokens. The estimate leaves out the judge, caching, long-context surcharges and differences in how verbose each model is.

| Model | All-pass | Est. cost, 100 tasks |
| --- | ---: | ---: |
| Claude Fable 5 | 13.3% | $1,823 |
| Claude Opus 4.7 | 7.1% | $912 |
| Claude Sonnet 4.6 | 5.4% | $547 |
| Claude Opus 4.6 | 4.2% | $912 |
| GPT-5.5 | 2.1% | $919 |
| Gemini 3.5 Flash | 0.8% | $276 |
| GPT-5.4 | 0.4% | $460 |
| Gemini 3.1 Pro, GPT-5.4 mini, Gemini 3 Flash, Gemini 3.1 Flash-Lite | 0% | $46 to $368 |
| **DeepSeek V4 Pro, final frontier** | **5.0%** | **$77** |
| Nemotron-3 Ultra, landing gate | 3.0% | $91 |
| DeepSeek V4 Flash, landing gate | 2.0% | $25 |

The closed models' all-pass figures match Gabe Pereyra's post on the state of the art, which the article reproduces as a figure (*"Source: Gabe Pereyra"*). The open models' figures are Niklaus's own runs on his test split.

**Fable 5.** Per the post, Anthropic's June 2026 launch of Claude Fable 5 was the first frontier release to put a legal agent benchmark in its headline comparison. Figure 2's data: SWE-bench Verified 95.0, SWE-bench Pro 80.0, Humanity's Last Exam (tools) 64.5, Blueprint-Bench 2 38.6, GDP.pdf 29.8, AutomationBench 17.4, LAB 13.3. Fable 5 was *"pulled from general availability soon after launch."*

## Keeping the measurement honest

- **Three trials.** On a 10-task dev slice, three single passes gave 72.9%, 76.2% and 74.9% pooled (standard deviation 1.4 points). Single tasks swing far more: one trial collapses to 0% while the others sit near 80%. Averaging three trials cuts the noise to about 0.8 points, just under the one-point margin. A three-point margin *"blocked genuine stacked gains of 1.5 to 1.8 points."*
- **A stale weight promoted a worse harness.** On 15 June 2026 the cost weight was lowered by hand from 0.02 to 0.01. The rule then compared the challenger, scored under the new weight, with the incumbent's stored score under the old one: 0.7672 against 0.7545, so `deliverable_finish_guard` won. Recomputed under the same weight, the incumbent led, 0.7733 to 0.7672. The fix, the same day, recomputes the incumbent from raw metrics. On 17 June the all-pass bonus (0.5) and the lower cost weight (0.005) were added, also by hand. *"These development changes did not make the objective part of the automated search."* The wrongly promoted mechanism stayed in the final frontier and did no lasting harm.
- **Provider failures looked like model failures.** Nemotron first scored about 1 out of 100, because the adapter did not retry a bare server error on the first turn. *"A one-line fix turned 'this model cannot do legal work' into a fair measurement."* Transient provider failures were re-run before the test numbers were reported.
- **The optimizer needs operations work.** Three iterations were lost to silent authentication failures before auto-resume and clean stops were added. A process-group kill prevents orphaned rollouts.

## Background and next steps

The post places itself among program and prompt evolution: AlphaEvolve and OpenEvolve evolve the solution program, ShinkaEvolve keeps a population, the Darwin Gödel Machine rewrites its own code, GEPA evolves prompts, and [[Andrej Karpathy]]'s *autoresearch* has an agent edit one file against an overnight metric. Niklaus's `SKILL.md` plays the role of autoresearch's `program.md`. *"The verifier is the hard part."* LAB's rubric is *"not perfect, but it is dense enough for search to climb."*

Next steps it proposes:

- a cheaper judge calibrated to Sonnet, which would allow a dev set ten times larger;
- other rubric-graded benchmarks (LEXam, PLawBench), then Humanity's Last Exam and CritPt, which already has a strong hand-built harness, PhysicsIntern (Louapre, Niklaus and Tunstall);
- a population of harnesses instead of one frontier;
- new tools: web search for legal research, and code for reconciling amounts, building timelines and parsing spreadsheets.

The LAB harness code is on GitHub, and the run artefacts, including proposer traces, are in a Hugging Face bucket. The acknowledgements thank Leandro von Werra, Lewis Tunstall and Luca Rolshoven.

## Dynamic-capabilities reading

- **`digital-seizing/balancing-digital-portfolios`**: balancing internal and external options. The post prices two ways to get legal-agent work done: renting a closed frontier model per task, or running an open model with a harness optimized in-house. Figure 1 puts both on one cost axis, under the exclusions listed above.

## Debates and supersession

- **Candidate counts differ between prose and data.** The prose says the loop evaluated *"4 prompt-only candidates, 14 code-only candidates, and 1 mixed candidate,"* and elsewhere *"22 evaluated iterations."* The climb chart's data holds 20 candidates (4 prompt, 15 code, 1 mixed) at iterations 1 and 4 to 22. The landscape chart's data holds 22 (5, 16, 1). The summary file gives `n_iterations: 21`. None of this changes a headline number.
- **"Weakest by a wide margin."** The post says LAB was Fable 5's weakest launch result *"by a wide margin."* In Figure 2's data it is the lowest of seven, 4.1 points below AutomationBench (13.3 against 17.4). The benchmarks use different metrics.
- **Two sources for one comparison.** *"Between Sonnet 4.6 and Opus 4.6"* compares Niklaus's 5.0% on his 100-task test split with closed-model all-pass figures taken from Pereyra's post. The task set behind Pereyra's figures is not stated in the article. The [[2026-12-06-niklaus-hugging-face-evolve-the-harness|video page]] said the closed models ran on *"his own 100-task run"*; the article does not say so.
- **One model, one run, the author's own numbers.** No independent replication. The dev set has 24 tasks, so dev all-pass moves in steps of about 1.4 points per trial.
- **The text may have changed after July.** The Space was last modified on 7 December 2026. This page records that revision (commit `8a542f4`); no earlier one was compared.

## Linked entities and concepts

- [[Hugging Face]]: the author's affiliation, the host, and the inference router the model was served through.
- [[Harvey]] and [[Legal Agent Benchmark]]: the benchmark, its publisher, and the unpublished official split.
- [[Anthropic]]: the proposer (Claude Opus 4.8), the judge (Claude Sonnet 4.6) and Fable 5's launch figures.
- [[Claude Code]]: the proposer runs as a Claude command-line session; the video names it Claude Code.
- [[NVIDIA]]: Nemotron-3 Ultra 550B, the cross-family transfer test.
- [[Andrej Karpathy]]: *autoresearch*, named as a neighbour.
- [[agent-harness]]: the object being optimized, with the model fixed.
- [[ai-benchmarks]]: LAB's two metrics, a split built because the official one is unpublished, and a judge that reads files by exact name.
- [[reward-hacking]]: the leakage audit, and a largest gain that comes from meeting the judge's file rule.
- [[open-source-ai]]: an open model brought near closed ones on one benchmark, priced per task.
- [[dynamic-capabilities]]: the cell tagged above.

**Dangling** (single-source mention, deferred): Joel Niklaus (first source as author; the video page lists him in its body), Alex L. Zhang, Zhening Li, Gabe Pereyra, Leandro von Werra, Lewis Tunstall, Luca Rolshoven, DeepSeek, Pi, Goose, mini-swe-agent, GLM-5.2.

## Related sources

- [[2026-12-06-niklaus-hugging-face-evolve-the-harness|Hugging Face's video walk-through (Dec 2026)]]: a colleague presents this post on camera, with ten stills of its figures and of Zhang's, Meta-Harness's and Harvey's. It `depends-on` this page.
- [[2026-03-30-lee-meta-harness-end-to-end-optimization|Lee et al., Meta-Harness]]: the loop applied here (`depends-on`).
- [[2026-10-09-xu-harness2-recursive-agent-harnessing-paper|The Harness² paper]]: follows this study's LAB split and runs Meta-Harness as a baseline. It `depends-on` this page.
- [[2026-03-05-lou-deepmind-autoharness-code-harness-synthesis|AutoHarness (Google DeepMind)]]: LLM-written code harnesses that stop illegal moves, a smaller model beating a larger one.
- [[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|Ryan's CS329Z lecture]]: Terminal-Bench 2 scores of one model under Pi, Codex and Claude Code.
- [[2026-12-10-neubig-cmu-11-768-agents-for-coding|Neubig's CMU lecture]]: explains mini-SWE-agent's bash-only design and why edit formats matter. No typed edge; it is the background to the 3.5% above.
- [[2026-05-11-karten-zhang-continual-harness-online-adaptation|Karten et al., Continual Harness]]: a harness adapted while the agent runs, not searched offline.
- [[2026-11-20-saedi-odd-lots-chinese-open-weight-models|Saedi on Odd Lots]] and [[2026-11-30-hugging-face-journal-club-idea-basins-agents|Hugging Face's idea-basins journal club]]: cost per completed task, and overfitting a visible score.

## What was actually ingested

All six chapters, from the Space's MDX source (commit `8a542f4`, accessed 12 December 2026), with the bibliography. The interactive figures are D3 embeds. Nine have JSON data files. Eight were saved beside the raw file, and the tables above are read from them; the per-task split composition was not saved. Two more figures (Fable 5's benchmarks, the stale-weight comparison) have their data inside the embed's HTML, also saved. Pereyra's state-of-the-art figure is a third-party image, excluded from the CC BY licence; it is kept locally and not published.

**Not read:** the LAB harness code on GitHub, the run artefacts and proposer traces in the Hugging Face bucket, the per-task split composition (`lab_split_composition.json`, re-fetchable), and the cited works themselves: Zhang et al.'s blog post, Harvey's LAB posts, Pereyra's post and the *Artificial Lawyer* article.

## Scope and reliability

A research write-up by one author at a company that distributes open models, published as a blog-style article, not peer-reviewed. The numbers come from one optimization run on one model. The post is unusually open about its own process: it gives the objective, its manual changes with commit links, the bug, the noise level and the failed external harnesses. The held-out split, the leakage audit and the re-run provider failures address the obvious objections to a dev-set gain. The cost comparison is an estimate from one token trace, and it mixes the author's runs with figures from a third party.
