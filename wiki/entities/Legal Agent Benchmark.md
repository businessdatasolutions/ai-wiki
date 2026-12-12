---
type: entity
kind: benchmark
aliases: ["Legal Agent Benchmark", "LAB", "Harvey LAB", "Harvey's Legal Agent Benchmark", "LAB-AA"]
tags: [legal-agent-benchmark, lab, lab-aa, harvey, ai-benchmarks, legal-ai, professional-work, llm-as-judge, all-pass-rate, criterion-pass-rate, artificial-analysis, harness-optimization]
confidence: 0.8
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 4
relationships:
  - type: part-of
    target: ai-benchmarks
    via: "a professional-work benchmark for agents doing legal tasks, on the ai-benchmarks roster since the Harness² paper"
  - type: published-by
    target: Harvey
    via: "Harvey's legal agent benchmark; Artificial Analysis runs an independent leaderboard on a version called LAB-AA"
---

# Legal Agent Benchmark (LAB)

**LAB** is [[Harvey]]'s benchmark for agents doing legal work. A task is a partner's request plus a data room of contracts and background files. The agent must find its way around the files and deliver finished work product under an exact filename. An LLM judge grades the deliverable against a long rubric. It sits on the [[ai-benchmarks]] roster beside JobBench and WorkBuddy-Bench as one of the professional-work benchmarks that harness studies use.

The wiki has not read Harvey's own description of the benchmark. Everything below comes from two studies that use it and from the frames of Harvey's and Artificial Analysis's pages shown in one video.

## What it measures

- **Size and judge.** The [[2026-10-09-xu-harness2-recursive-agent-harnessing-paper|Harness² paper]] uses a 100-task test set drawn from 1,251 tasks, judged by Claude Sonnet 4.6. Meta-Harness, one of its baselines, searches on a 24-task development set. [[2026-12-06-niklaus-hugging-face-evolve-the-harness|Niklaus's study]] uses the same split sizes with a Sonnet judge.
- **A task, by example.** A change-of-control review: an acquisition memo, eight core contracts, six background files, and one requested deliverable (`coc-analysis-report`). The table on Harvey's page, as shown in the video, says the work product must be something *"a supervising lawyer could review — not a list of bullet points or extracted facts."*
- **No official split.** Harvey does not publish its train/test split. [[2026-07-01-niklaus-hugging-face-dont-train-the-model-evolve-the-harness|Niklaus]] built one over the 1,251 public tasks: a 24-task dev set (one per practice area) and a 100-task test set, balanced and seeded with the hardest case on each dimension. The Harness² paper follows it.
- **A mechanical rule.** Per Niklaus's post, the judge *"only reads files left at the top level of `output/`, under the exact requested filename."*

## Three scores under one name

| Score | Definition | Where |
| --- | --- | --- |
| All-pass | share of tasks where every rubric criterion passes; LAB's headline number | Niklaus's study |
| Pooled criterion pass rate (*Partial*) | share of all rubric criteria passed | Harness² paper; Niklaus's optimization target |
| Hallucination-gated all-pass | all-pass with a task zeroed on any material hallucination, on version LAB-AA v1.1 | Artificial Analysis leaderboard |

Reported results, each in its own metric:

- **Harness² paper (Partial):** GLM-5 from 59.6 to 71.4 and Gemini 3.5 Flash from 79.9 to 81.9 under OpenCode after one refinement step.
- **Niklaus (held-out test):** a frozen DeepSeek V4 Pro from 63.4% to 80.1% pooled and from 0% to 5.0% all-pass after harness optimization. With the same model, general agent harnesses scored 45.4% (Pi), 23.2% (Goose) and 3.5% (mini-swe-agent) pooled.
- **Anthropic's Fable 5 launch (self-reported all-pass):** 13.3%, its weakest result, against 95% on SWE-bench Verified. Per Niklaus's post, Fable 5 was pulled from general availability soon after launch, and the next-best model finished *"only about 7% of tasks end to end."*
- **Artificial Analysis, December 2026 (hallucination-gated):** Astra for Law 6.2, a legal model with its own search index, at 20.8%; Claude Opus 5.5 at 4.2%.

## Reading a LAB number

State which of the three scores it is, which version, which judge and which date. The scores differ by an order of magnitude on the same runs: 80% pooled against 5% all-pass. A deliverable saved under the wrong name scores zero on all-pass however good its content, so harness changes that fix file handling move all-pass most. See [[reward-hacking]].

## Appears in this wiki via

- [[2026-10-09-xu-harness2-recursive-agent-harnessing-paper]]: protocol and the four LAB result rows.
- [[2026-10-08-xu-google-research-harness2-readme]]: the README's headline gain on LAB's partial pass rate (up to 11.8 points).
- [[2026-12-06-niklaus-hugging-face-evolve-the-harness]]: the task anatomy, the three scores, and a harness-evolution study on LAB.
- [[2026-07-01-niklaus-hugging-face-dont-train-the-model-evolve-the-harness]]: the study itself, with the split, the external-harness baselines and the cost table.
