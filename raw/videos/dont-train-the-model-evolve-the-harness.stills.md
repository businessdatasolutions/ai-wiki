---
video_id: yZS9o1nhwBw
url: https://www.youtube.com/watch?v=yZS9o1nhwBw
transcript: raw/videos/dont-train-the-model-evolve-the-harness.md
stills_dir: raw/images/dont-train-the-model-evolve-the-harness
stills_count: 15
extractor:
  method: hand-picked (no Gemini call)
  reason: Gemini API returned 402 (prepayment credits depleted)
  sampling: 192 frames at 360p, one every 5 s, consecutive repeats merged (160x90 grayscale MAD < 1.5) into 129 tiles, read as 5x6 contact sheets
  frames: the yt-dlp stream URL returned 403 on seek, so the <=1080p video was downloaded once and frames were cut from the local copy with ffmpeg
acquired: '2026-12-12'
---

# Stills manifest (hand-picked)

Each still was chosen from the contact sheets and then read at full resolution. Unlike a Gemini manifest, the readings below were made by viewing the pixels; the source page carries the verified transcriptions of the published stills.

The video is a screen walk-through of a written post, Joel Niklaus's Hugging Face Space `joelniklaus/harness-optimization` ("Don't Train the Model, Evolve the Harness", published 1 Jul 2026), with a camera inset. It detours through Alex L. Zhang's blog post on the "mismanaged geniuses" hypothesis (`alexzhang13.github.io/blog/2026/mgh/`), the Meta-Harness paper (MIT/Stanford; already in the wiki as `2026-03-30-lee-meta-harness-end-to-end-optimization`), the Artificial Analysis leaderboard for Harvey LAB-AA v1.1 and Harvey's own LAB page. Chapter cards (01 What We Did, 02 Mismanaged Geniuses, 03 Meta-Harness, 04 Optimizing on LAB, 05 Results, 06 Conclusion) were not cut. Most figures in the post are interactive; each was cut in its fully built state.

## 01 · 0:20 · Title and headline result
- File: `01-00m20-title-and-headline-result.png` · [0:20](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=20s)
- The post's hero: a vine-like line through labelled points 63.1% (vanilla), 69.0%, 72.8%, 79.2%, 78.7%, 80.6%, 82.7%, with side shoots for rejected candidates; caption "An automated loop rewrites the scaffold around a fixed open model and lifts it 20 points on the Legal Agent Benchmark". **Not published:** decorative; still 11 shows the same run with axes.

## 02 · 0:52 · All-pass vs estimated agent-run cost (Figure 1)
- File: `02-00m52-all-pass-vs-agent-run-cost.png` · [0:52](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=52s)
- Scatter of all-pass rate (0-15%) against estimated agent-run cost per task (log scale, $0.25-$20). Closed models: Fable 5 (~13%, ~$18), Opus 4.7 (~7%), Sonnet 4.6 (~5.5%, ~$5), Opus 4.6 (~4%), GPT-5.5 (~2%), Gemini 3.5 Flash, GPT-5.4 (<1%). Optimized open models rise from vanilla 0%: DS V4 Flash (~2%, ~$0.25), DS V4 Pro (~5%, ~$0.80), Nemotron (~3%, ~$0.90). Annotation: DS V4 Pro to Sonnet 4.6 is "7x more expensive". Note: the same 175M input token trace spread over 100 tasks for every model; excludes the shared Sonnet judge cost, caching, long-context surcharges and model-specific verbosity. **Published.**

## 03 · 1:49 · Harvey LAB-AA v1.1 leaderboard
- File: `03-01m49-harvey-lab-aa-leaderboard.png` · [1:49](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=109s)
- Artificial Analysis bar chart, "Hallucination-Gated All-Pass Rate", 27 of 49 models shown: Astra for Law 6.2 (max) 20.8% (integrated legal search index), GPT-6.2 Astra (max) 15.0%, Muse Wonder Full (max) 13.1% (no public API), GPT-6.2 Sol 11.1%, Muse Wonder 10.0%, Grok 4.7 9.4%, Qwen4 Max 9.4%, ... down to GLM-5.3 0.3%. A cursor partly covers one x-label. **Published.**

## 04 · 3:40 · The "mismanaged geniuses" hypothesis
- File: `04-03m40-mismanaged-geniuses-hypothesis.png` · [3:40](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=220s)
- Alex L. Zhang's hand-drawn Figure 1: a small core "tasks a 'genius' frontier LM can solve", a red ring "continued scaling of current frontier LMs ('mismanaged')", a large blue area "tasks properly 'managed' LMs can solve, i.e. through composition", and a purple fringe "AGI, RSI, etc." with "other, generally non-practical tasks". The caption is legible in full. **Published.**

## 05 · 4:50 · Performance on MRCRv2, 1M context, 8 needles
- File: `05-04m50-mrcrv2-performance.png` · [4:50](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=290s)
- Bar chart at the bottom of the page: RLM(Qwen3-4B-Instruct) ~0.02, the same trained on MRCRv2 ~1.0, Gemini 3 Pro ~0.26, Opus 4.6 ~0.76; the text above says the RL-trained small model goes from nearly 0% to 100%. **Not published:** the bars carry no value labels, the chart is cut off at the frame edge, and the text gives the claim.

## 06 · 6:20 · The harness-optimization loop
- File: `06-06m20-harness-optimization-loop.png` · [6:20](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=380s)
- Hand-drawn cycle: "harness solves tasks" → "tasks eval" → (file system, logs, results) → "LLM explores and suggests harness changes" → back. **Published.**

## 07 · 7:28 · Meta-Harness, Figure 1
- File: `07-07m28-meta-harness-figure-1.png` · [7:28](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=448s)
- Left: Harness Optimizer Search Progress, best performance (%) against harness evaluations (0-40): Meta-Harness climbs to ~57; TTT-Discover ~45; OpenEvolve ~43; ACE ~41; few-shot and zero-shot baselines lower. Right: TerminalBench-2 harness performance (pass rate %): Meta-Harness (ours, model-optimized) 37.6, Goose 35.5, Terminus-KIRA 33.7, Mini-SWE-Agent 29.8, Terminus-2 28.3, Claude Code 27.5. Caption: matches the next-best method's final accuracy after just 4 evaluations; outperforms all reported Claude Haiku 4.5 harnesses. **Published.**

## 08 · 8:14 · Claude Fable 5 across its launch benchmarks (Figure 2)
- File: `08-08m14-fable-5-launch-benchmarks.png` · [8:14](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=494s)
- Horizontal bars, self-reported: SWE-bench Verified 95%, SWE-bench Pro 80%, Humanity's Last Exam (tools) 64.5%, Blueprint-Bench 2 38.6%, GDP.pdf 29.8%, AutomationBench 17.4%, Legal Agent Benchmark 13.3% (highlighted). Text below: apart from Fable 5, the strongest model finishes only about 7% of tasks end to end. **Published.**

## 09 · 9:05 · Anatomy of a LAB task (Harvey)
- File: `09-09m05-lab-task-anatomy.png` · [9:05](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=545s)
- Three-column table from Harvey's LAB page (Input component / What the agent sees / What the agent must do): partner request, deal context (acquisition memo), core material contracts (eight agreements), broader deal-room material (six files), request output (`coc-analysis-report.dox`, sic). **Published.**

## 10 · 10:16 · One iteration of the loop (Figure 7)
- File: `10-10m16-one-iteration-of-the-loop.png` · [10:16](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=616s)
- START Frontier harness → PROPOSE Proposer (Claude, subscription) → WRITE Candidate harness → CHECK Self-validation → EVAL Dev gate eval (3 trials) → GATE Blended promotion gate → PROMOTE Promote, then repeat; guardrails: leakage audit, auto-resume / clean stop. The leakage-audit step is selected and explained. **Published.**

## 11 · 12:22 · The dev frontier, iteration by iteration (Figure 8)
- File: `11-12m22-dev-frontier-iteration-by-iteration.png` · [12:22](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=742s)
- Step chart of pooled criterion pass rate on the 24-task dev set over 22 optimization iterations, from ~63% at iteration 0 to 83.3% at iteration 22; big steps at iterations 4 and 10; filled dots promoted, hollow dots evaluated but not promoted. Animation at its end state. **Published.**

## 12 · 13:05 · The four candidate families
- File: `12-13m05-four-candidate-families.png` · [13:05](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=785s)
- Body text: deliverable landing and delivery (code), matter fidelity (code), loop robustness (code), prompt playbooks (prompt). **Not published:** prose, not a figure; the four families are transcribed under still 15.

## 13 · 14:10 · Five of the top six harnesses are code
- File: `13-14m10-five-of-top-six-are-code.png` · [14:10](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=850s)
- Body text after Figure 9: "Five of the top six harnesses are deterministic code, not prompt edits. For a weak agent, a lot of 'capability' is I/O discipline the scaffold can guarantee." **Not published:** prose; quoted on the source page.

## 14 · 14:22 · Cross-model transfer, held-out test (Figure 11)
- File: `14-14m22-cross-model-transfer.png` · [14:22](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=862s)
- Pooled criterion pass rate on the 100-task held-out test, vanilla vs + optimized harness (`deliverable_landing_gate`): DeepSeek V4 Pro 63.4% → 76.9% (+13.5pp), DeepSeek V4 Flash 64.6% → 79.0% (+14.4pp), Nemotron-3 Ultra 550B 63.8% → 64.2% (+0.4pp). Note: the full frontier `matter_audit_allwork` reaches 80.1% pooled / 5.0% all-pass on the tuned model; GLM-5.2 omitted as unevaluable. **Published.**

## 15 · 14:47 · Every candidate, by cost and score (Figure 9)
- File: `15-14m47-every-candidate-by-cost-and-score.png` · [14:47](https://www.youtube.com/watch?v=yZS9o1nhwBw&t=887s)
- Bubble chart: dev pooled criterion pass rate (55-85%) against mean tokens per run (1.5M-3.5M); colour = mechanism (code, prompt, mixed, baseline), size = all-pass rate, ring = frontier. Code bubbles cluster at the top near 2.0-2.2M tokens; the ringed frontier sits at ~84%. **Published.**
