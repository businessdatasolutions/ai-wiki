---
video_id: mjCzwfAA7uo
url: https://www.youtube.com/watch?v=mjCzwfAA7uo
transcript: raw/videos/hugging-face-journal-club-idea-basins-and-how-agents-explore-ideas.md
stills_dir: raw/images/hugging-face-journal-club-idea-basins-and-how-agents-explore-ideas
stills_count: 17
extractor:
  method: hand-picked (no Gemini call)
  reason: Gemini returned HTTP 402 (prepaid credits depleted)
  sampling: 218 frames at 360p, one every 10 s over 36:19, consecutive repeats merged into 126 tiles, read as four contact sheets; scene detection (threshold 0.3) found only 6 cuts, because the shared screen sits at a fixed place in a composite frame (screen left, active speaker's camera right) and a scroll barely moves the whole-frame average
  dense_pass: 60 further frames at 360p, one every 2 s, over 10:50-12:50, where the presenter scrolls through three bar charts, to find a frame with each chart whole; webcam crops at 32 moments to attribute speakers from their name captions
  frames: yt-dlp stream URL (<=1080p) seeked with ffmpeg
  crop: the shared browser window occupies x 54-1428, y 88-994 of the 1920x1080 frame; published stills are that region (1374x906, with the address bar kept as provenance) downscaled to 1280 px wide, without the speaker's camera
acquired: '2026-12-04'
---

# Stills manifest (hand-picked)

A 36-minute Hugging Face research call recorded as a screen share. The frame is a composite: a browser window on the left and the active speaker's camera on the right, with a name caption. Two documents are on screen throughout: the Bespoke Labs blog post *"How models explore ideas"* (bespokelabs.ai/blog/how-models-explore-ideas, dated 10 November 2026) from 0:00 to 5:45, 10:13 to 25:50 and 35:50 to the end; and the arXiv PDF of *"Fork-and-Flush: Escaping Idea Basins in Autoresearch Agents"* (arxiv.org/pdf/2610.07447, 25 pages) from 5:50 to 10:10 and 25:55 to 35:45. Nothing else is shown. 17 stills were cut at 1080p and every one was read at full resolution. 15 are published. The figure readings below are from the pixels; positions on scatter plots are approximate and marked so.

Speakers, from the camera name captions: **Ben Burtenshaw** presents the blog post; **Lewis Tunstall** asks questions and presents the paper's method; **Amine Dirhoussi** explains the paper's embedding (5:47-10:13); **Carlos Patiño** describes the team's own agent swarms.

## 01 · 0:15 · Blog title card
- File: `01-00m15-bespoke-labs-blog-title-card.png` · [0:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=15s)
- Bespoke Labs blog, dated **Nov 10, 2026**. "How models explore ideas. A deep dive into how models explore ideas in AutoResearchExam." Authors: **Anirudha Ramesh, Advait Parulekar, Shivank Garg, Sid Devic, Alex Dimakis, Maheswaran Sathiamoorthy**. A banner above the site header reads "Launching Nimble models: #1 decision models outperforming Jev. Read more." **Not published:** title and authors only; recorded on the source page.

## 02 · 1:15 · Takeaways — **Published**
- File: `02-01m15-bespoke-labs-takeaways.png` · [1:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=75s)
- "Conclusion. Takeaways.
  1. **Most runs stay with one idea.** Nearly half of all runs stay with their first idea for the full 24 hours, and half of all switches go back to an idea the run already tried.
  2. **The top scorers send most of their switches to new ideas.** How often a model switches has no link to its score.
  3. **New ideas pay off early.** A switch to a new idea is followed by about nine times the gain of a refinement step, almost all of it in the first 6 hours. After that, refining does as well, and we see no evidence of models switching ideas well late in a run.
  4. **Heavy submitters mostly refine, and they overfit the most.** The highest-volume models switch the least per submission and lose the most score on the hidden test set.

  We therefore see an opportunity in model and harness design: push agents to explore new ideas early, and to keep exploring well later in the run so improvements continue over longer time horizons."
- The left rail lists the post's sections (Building the idea map; Do some models explore more ideas than others?; What does exploration tell us about research style?; Does exploring more lead to higher scores?; Takeaways; Appendix: Method details with Data, Map, All correlations). **Published:** the narration summarises the four points loosely; the qualifiers (24 hours, first 6 hours, hidden test set) and the harness-design sentence are only on screen.

## 03 · 2:25 · Idea map for one task — **Published**
- File: `03-02m25-idea-map-transformer-decoder-on-cpus.png` · [2:25](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=145s)
- "Idea map for Accelerating transformer decoder graphs on CPUs. Each point is one submission, colored by basin. Each panel traces one run, from its first submission (open circle) to its last (large dot)." Five basins, labelled: **Plain NumPy**, **NumPy + asm kernels**, **Native BLAS pipeline**, **Own JIT compiler**, **Autotuned BLAS**. Panels: **Opus 5.5, test AUARC 0.87** (one long jump from Plain NumPy across the map into Own JIT compiler, then a cluster of submissions there); **Qwen3.8 Max, test AUARC 0.63** (starts in the Plain NumPy basin and moves down into Autotuned BLAS, iterating there); **Gemini 3.8 Flash, test AUARC 0.78** (a cluster in NumPy + asm kernels; the panel is cut off at the bottom of the screen). **Published:** the narration describes the trajectories; the basin names and scores are only on screen.

## 04 · 6:15 · Fork-and-Flush, Table 1 — **Published**
- File: `04-06m15-fork-and-flush-table-1-final-performance.png` · [6:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=375s)
- Paper page 5 of 25. "Table 1: Final performance for *single-run*, *best-of-4*, and *fork-and-flush* (ours) agents evaluated under matched compute budgets. We report the maximum score, mean score, and standard deviation across 5 independent runs (4 for tinyCIFAR), with the highest max and mean per row highlighted in **bold**. The aggregate row reports the min–max normalized averages."

  | task | single-run max | mean | sd | best-of-4 max | mean | sd | fork-and-flush max | mean | sd |
  | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
  | *Benchmark tasks: 6,000–25,000 credits per run, hours to several days each* | | | | | | | | | |
  | polyomino | 94.31 | 88.56 | 4.95 | 94.66 | 90.73 | 3.90 | **95.29** | **94.41** | 0.64 |
  | job-shop | 10.36 | 9.66 | 0.87 | 10.27 | 9.91 | 0.24 | **10.92** | **10.33** | 0.59 |
  | AHC014 | 39.35 | 23.71 | 9.18 | 25.11 | 20.66 | 3.41 | **105.57** | **57.46** | 29.35 |
  | p150 | 130.80 | 123.47 | 4.90 | 133.25 | 123.47 | 5.99 | **135.37** | **129.74** | 4.43 |
  | p171 | **100.20** | 84.26 | 13.27 | 99.26 | 88.88 | 8.57 | 98.95 | **92.79** | 3.39 |
  | sphere-pack | 44.70 | 43.87 | 0.83 | 44.64 | 43.76 | 0.99 | **45.43** | **44.94** | 0.34 |
  | relay-lay | 72.73 | 72.59 | 0.12 | 72.77 | 72.74 | 0.04 | **72.82** | **72.81** | 0.02 |
  | LWE-rec | **158.0** | **155.3** | 2.37 | 146.00 | 141.14 | 10.30 | 153.00 | 144.60 | 9.34 |
  | LLM-SQL | **27.05** | 26.90 | 0.18 | **27.05** | 26.93 | 0.21 | **27.05** | **27.04** | 0.01 |
  | order-add | 30.29 | 24.60 | 4.45 | 27.23 | 26.23 | 1.16 | **66.78** | **49.52** | 13.60 |
  | Borden-inv | 79.55 | 64.62 | 18.12 | 86.28 | 76.45 | 9.47 | **93.90** | **85.85** | 5.54 |
  | *Real-world tasks: 31,000–100,000 credits per run, several days each* | | | | | | | | | |
  | kernel | 132.96 | 120.36 | 9.75 | 127.36 | 122.50 | 5.76 | **142.46** | **135.23** | 4.45 |
  | tinyCIFAR | 0.586 | 0.429 | 0.129 | 0.633 | 0.560 | 0.080 | **0.682** | **0.572** | 0.115 |
  | *min-max normalized avg.* | 0.75 | 0.47 | 0.26 | 0.73 | 0.54 | 0.21 | **0.98** | **0.78** | 0.16 |

  Below the table: "**Forking and Flushing.** Our method relies on two underlying mechanisms to escape idea basins. First, *forking* creates K parallel agents ℓ¹, …, ℓᴷ. Each branch inherits the current lineage and is allocated an exploration budget b_explore. Upon exhausting this budget, the highest-scoring branch ℓ* = arg max_k J(ℓᵏ) is selected, and the remaining branches are discarded. Forking places K probes into the search space simultaneously, allowing the selection mechanism to choose between basins rather than refining within just one. Second, *flushing* retains the accumulated workspace but…" (cut off). Small print checked on a zoomed crop. **Published:** shown for a few seconds while scrolling and never discussed; the numbers are only on screen.

## 05 · 6:45 · Fork-and-Flush, Figure 6
- File: `05-06m45-fork-and-flush-figure-6-t-ste-vs-soe.png` · [6:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=405s)
- Paper page 17. The SOE panel of Figure 6: a 2-D map (Dimension 1 × Dimension 2) with four shaded basins and a run's branch point, rejected branches (×) near it and the selected branch landing in basin 3 ("final 93.9"); beside it, step size (× median single-run step) against fraction of budget spent (0.3–1.0), with a single spike to about 10 just after 0.7. Caption: "Figure 6: Figure 3 under two embeddings of the same judged triplets. Top: t-STE, as in Figure 3. Bottom: SOE, aligned to the same frame, with basins recomputed on its coordinates; 99% of single-run artifacts keep their basin. In both, the rejected branches (×) stay in the branch point's basin and within about one median single-run step of it, while the selected branch lands in a different basin: 43× the median single-run step under t-STE and 10× under SOE, in each case more than twice the largest step any single run takes." Then: "In Section 6.1, we visualized idea basins using t-Distributed Stochastic Triplet Embedding (t-STE) (van der Maaten & Weinberger, 2012). To verify the robustness of our geometric findings, we refit the exact same LLM-judged triplets using Soft Ordinal Embedding (SOE) (Terada & von Luxburg, 2014)." **Not published:** an appendix robustness check, shown in passing while the panel discusses how the map is built; Table 6 (06) carries the validation numbers. The 43×/10× figures are recorded on the source page.

## 06 · 7:15 · Fork-and-Flush, Table 6 — **Published**
- File: `06-07m15-fork-and-flush-table-6-map-validation.png` · [7:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=435s)
- Paper page 18. "(iv) **Embedding.** We fit a two-dimensional t-STE embedding (van der Maaten & Weinberger, 2012) to the judged rankings, keeping the best of eight random restarts by training agreement. One in five judged triplets per anchor is held out and never used in fitting; Table 6 reports agreement on those held-out judgments."
  "Table 6: Held-out validation of the idea-space maps. Agreement is the fraction of LLM triplet judgments the fitted two-dimensional map reproduces; chance is 0.50. t-STE is the embedding used in the figures; SOE refits the same triplets with soft ordinal embedding."

  | task | judged triplets | t-STE train | t-STE held out | SOE train | SOE held out |
  | --- | ---: | ---: | ---: | ---: | ---: |
  | polyomino | 6,375 | 0.90 | 0.87 | 0.90 | 0.85 |
  | AHC014 | 6,375 | 0.90 | 0.87 | 0.91 | 0.86 |
  | p171 | 6,375 | 0.88 | 0.85 | 0.88 | 0.84 |
  | p150 | 5,610 | 0.87 | 0.83 | 0.86 | 0.80 |
  | job-shop | 6,375 | 0.86 | 0.81 | 0.85 | 0.79 |
  | *mean* | | 0.88 | 0.85 | 0.88 | 0.83 |

  "**Validation.** Each map is fit on 80% of the judged triplets and scored on the remaining 20%; agreement (Table 6) is the fraction of held-out judgments the two-dimensional coordinates reproduce, with chance at 0.50. The t-STE maps reach 0.81–0.87 (mean 0.85) with a train–test gap of 0.03–0.05, so they generalise rather than memorise. Refitting the same triplets with SOE, whose hinge loss does not inflate the gaps between clusters, gives 0.79–0.86 (mean 0.83): a slightly weaker fit, so t-STE is used for the figures and SOE as the check that the displacements are not artefacts of its heavy-tailed kernel. Agreement is lowest on job-shop, the task with the least outcome variance and the weakest basin structure." **Published:** the panel debates whether the map can be trusted (6:33-7:24); the validation figures are only on screen.

## 07 · 9:45 · Fork-and-Flush, Figure 1 — **Published**
- File: `07-09m45-fork-and-flush-figure-1-eight-runs-five-basins.png` · [9:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=585s)
- Paper page 1 (arXiv:2610.07447v1 in the margin). Left: best score so far (60–100) against compute spent (credits, 0–10,000) for eight runs s1–s8; they plateau at different levels ("Final scores 68.3–100.0 (median 81.9)"), with s3, s4 and s2 near the top and s7, s8 near 70. Right: the runs' artifacts on a 2-D map (Dimension 1 × Dimension 2) in five labelled basins (basin 1 to basin 5), each run's points clustered in one. Caption: "Figure 1: Eight independent agents on p171 research task. **Left:** Best-so-far score against compute spend, with dots representing individual submissions. Runs plateau at different levels, with gaps persisting even after substantial additional compute. **Right:** The artifacts from these runs embedded by judged functional similarity. Agents converge into five distinct 'idea basins' and remain there." Footnote: "This work was done during an internship at Microsoft Research." Emails at princeton.edu, imperial.ac.uk and microsoft.com. **Published:** the paper's central observation; the panel refers to it (at 12:40, run-to-run variance) without showing the numbers.

## 08 · 10:15 · Do some models explore more ideas than others? — **Published**
- File: `08-10m15-do-some-models-explore-more-ideas.png` · [10:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=615s)
- "We look at exploration three ways:
  1. **Basins visited.** The average run visits only 1.5 to 2 basins, and 47% of runs never leave their first one.
  2. **Where switches go.** When a model changes approach, half the time it goes back to an idea it already tried instead of a brand new one.
  3. **Switch rate.** Only 4 to 13% of a model's submissions try a different idea. The rest refine the one it already has.

  **No model is a clear explorer. Most runs pick an idea early and stay with it for the full 24 hours.** This matches Fork and Flush, where single runs mostly stay inside one basin for their whole budget, and Scaling Discovery Requires Forgetting, where agents become anchored to their own past attempts. Both reduce this by periodically resetting the agent's context and continuing from the best result so far." Below it, the top of the "Idea basins visited per run" chart (see 10). **Published:** the narration names the three measures; the figures and the two cited works are only on screen.

## 09 · 11:25 · Runs that never leave their first basin — **Published**
- File: `09-11m25-runs-that-never-leave-their-first-basin.png` · [11:25](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=685s)
- Bar chart, per model, with 95% intervals: Qwen3.8 Max 62 · Claude Fable 5.1 59 · Grok 4.6 59 · Kimi K3 55 · Muse Spark 1.3 55 · Opus 5.5 52 · Grok 4.7 45 · Claude Opus 5 41 · GPT-6 Astra 38 · GPT-5.6 Sol 34 · Argon 34 · Gemini 3.8 Flash 31 (x-axis: runs that never leave their first basin, %). Caption: "47% of all runs spend the full 24 hours on their first idea. This ranges from 31% (Gemini 3.8 Flash) to 62% (Qwen3.8 Max). 95% intervals from resampling tasks." Above it, the bottom four bars of 10. **Published:** Burtenshaw notes that Opus 5.5 sits mid-table here (11:02); the per-model values are only on screen.

## 10 · 12:02 · Idea basins visited per run — **Published**
- File: `10-12m02-idea-basins-visited-per-run.png` · [12:02](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=722s)
- Bar chart, per model, with 95% intervals: GPT-5.6 Sol 2.00 · Argon 2.00 · Gemini 3.8 Flash 1.90 · GPT-6 Astra 1.90 · Claude Opus 5 1.83 · Grok 4.7 1.79 · Kimi K3 1.76 · Opus 5.5 1.76 · Claude Fable 5.1 1.62 · Muse Spark 1.3 1.62 · Qwen3.8 Max 1.59 · Grok 4.6 1.52 (x-axis: idea basins visited per run, average over tasks, 0.0–2.0). Caption: "Model means, 95% intervals. Differences are small: 1.5 to 2.0 per run." The top half of 09 is below it. **Published:** values only on screen.

## 11 · 13:10 · Switches per run: new ideas vs. returns — **Published**
- File: `11-13m10-switches-per-run-new-ideas-vs-returns.png` · [13:10](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=790s)
- "Moving on vs. going back. Switches per run: new ideas vs. returns." Stacked bars, dark = to a new basin, red = back to an earlier basin; totals: GPT-6 Astra 2.38 · Gemini 3.8 Flash 2.31 · Muse Spark 1.3 2.14 · GPT-5.6 Sol 1.72 · Kimi K3 1.66 · Claude Opus 5 1.52 · Grok 4.7 1.48 · Argon 1.34 · Qwen3.8 Max 1.34 · Claude Fable 5.1 1.31 · Opus 5.5 1.21 · Grok 4.6 0.97 (switches per run, average over tasks). The split is not labelled numerically; by eye the red share is largest for Astra, Gemini 3.8 Flash and Muse Spark and smallest for Argon and GPT-5.6 Sol. Caption: "Astra, Gemini 3.8 Flash and Muse Spark 1.3 switch the most, but more than half of those switches are returns. Argon and Sol switch less and usually to something new." **Published:** the narration notes only that Opus rarely goes back (14:26-14:33).

## 12 · 14:45 · Switch rate by model — **Published**
- File: `12-14m45-switch-rate-by-model.png` · [14:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=885s)
- Bar chart, share of steps that are switches (%, average over tasks), with intervals: Claude Opus 5 13.3 · Kimi K3 12.6 · Muse Spark 1.3 12.2 · Qwen3.8 Max 11.4 · Opus 5.5 11.2 · Argon 11.2 · GPT-6 Astra 10.7 · Claude Fable 5.1 9.5 · Gemini 3.8 Flash 8.4 · GPT-5.6 Sol 8.0 · Grok 4.7 5.6 · Grok 4.6 3.6. Caption: "Grok 4.6 (4%) and Grok 4.7 (6%) switch least. The rest sit at 8 to 13% with overlapping intervals." Below, "What stands out by model": "**Staying put varies about twofold.** Qwen3.8 Max, Grok 4.6 and Claude Fable 5.1 never leave their first idea in about 60% of runs. For GPT-5.6 Sol, Argon and Gemini 3.8 Flash it is about a third." "**GPT-6 Astra, Gemini 3.8 Flash and Muse Spark 1.3** switch the most, but about two thirds of their switches go back to ideas they already tried. Argon rarely goes back: only a quarter of its switches are returns." **Published:** Burtenshaw skips this section as not useful (14:53); the figures are only on screen.

## 13 · 16:40 · Submission volume vs. switching — **Published**
- File: `13-16m40-submission-volume-vs-switching.png` · [16:40](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1000s)
- "Number of submissions. Submission volume vs. switching." Top scatter: switches per run (y, 1.0–2.5) against median submissions per run (x, about 14 to 48), **ρ +0.29 [−0.28, +0.60]**, with a dashed fit rising gently. Approximate positions: Opus 5.5 lowest volume (~14, 1.2), Argon (~16, 1.35), Claude Opus 5 (~19, 1.5), Claude Fable 5.1 (~20, 1.3), GPT-6 Astra (~26, 2.4), Qwen3.8 Max (~28, 1.35), Muse Spark 1.3 (~29, 2.15), Kimi K3 (~31, 1.65), Gemini 3.8 Flash (~37, 2.3), Grok 4.6 (~38, 1.0), Grok 4.7 (~43, 1.5), GPT-5.6 Sol highest volume (~48, 1.7). Bottom scatter, partly visible: switch rate (% of steps) against the same x, **ρ −0.58 [−0.80, −0.07]**, falling. **Published:** the panel reads this plot for several minutes (15:34-21:45); the correlations are only on screen.

## 14 · 24:00 · Does exploring more lead to higher scores? — **Published**
- File: `14-24m00-does-exploring-more-lead-to-higher-scores.png` · [24:00](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1440s)
- "1. **Do models that explore more score higher?** Yes, if their switches go to new ideas, and most of all early on. The four top scorers (Opus 5.5, Claude Fable 5.1, GPT-6 Astra and Argon) send more of their switches to new basins than the lowest scorers do (ρ = 0.70 across models). The link is even stronger for test AUARC in the first 6 hours (ρ = 0.84). How often a model switches shows no link.
  2. **What is a switch worth?** A switch to a new idea is followed by about nine times the gain of a refinement step, and it is about twice as likely to set a new best score. A return to an old idea gains about as much as staying.
  3. **When does switching pay off?** In the first few hours. In hours 0 to 6 a switch of any kind gains about 3.5 times as much as a refinement step. After hour 6 the two are about equal.
  4. **Is late growth tied to switching?** We found no link. Runs that switched after hour 12 gained no more test score over the second half than runs that stayed. Many runs never find the strongest idea at all: 58% never visit the basin where their task's best solution came from." (The last sentence is highlighted on screen.) Below, the top of 15. **Published:** Burtenshaw reads points 1-3 in paraphrase; the correlations, the 3.5× figure and the 58% are only on screen.

## 15 · 25:45 · Share of switches to a new basin vs. test AUARC — **Published**
- File: `15-25m45-share-of-switches-to-new-basin-vs-score.png` · [25:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1545s)
- "Exploration and score. Share of switches to a new basin vs. test AUARC." Scatter, test AUARC (y, 0.4–0.6) against share of switches to a new basin (x, %, about 56 to 86), **ρ +0.70 [+0.23, +0.79]**, dashed fit rising. Approximate positions: Muse Spark 1.3 (~56%, 0.38), Kimi K3 and Qwen3.8 Max (~62%, 0.43-0.44), Gemini 3.8 Flash (~70%, 0.49), Claude Fable 5.1 (~71%, 0.60), Grok 4.7 (~75%, 0.53), Claude Opus 5 (~76%, 0.58), Grok 4.6 (~78%, 0.50), GPT-6 Astra (~78%, 0.60), Opus 5.5 (~80%, 0.61), GPT-5.6 Sol (~84%, 0.51), Argon (~85%, 0.59). Caption (highlighted): "Shares are averaged per run. Returns are concentrated in a few runs that go back and forth many times, so most models sit above 50% even though half of all switches are returns." Below, the heading of a second chart: "Share of switches to a new basin vs. early test AUARC (first 6 hours)", "Early AUARC (first 6h) ρ +0.84 [+0.24, +0.86]". The metric AUARC is not expanded on screen. **Published:** the chart behind takeaway 2; not described in the narration.

## 16 · 26:05 · Fork-and-Flush, title and abstract — **Published**
- File: `16-26m05-fork-and-flush-abstract.png` · [26:05](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1565s)
- "Fork-and-Flush: Escaping Idea Basins in Autoresearch Agents" (window title), arXiv:2610.07447v1 [cs.LG] 5 Oct 2026. Authors: **Ziyang Cai\*, Christos Ziakas\*, Vasilis Kontonis, Tim Pearce, Siddhartha Sen, Akshay Krishnamurthy, Shivam Garg, Dimitris Papailiopoulos**, Microsoft Research. Abstract: "Autoresearch agents tackle open-ended problems by repeatedly proposing candidate solutions, evaluating them, and using feedback to guide subsequent experiments. We show that independent runs of the same agent on the same task often plateau at substantially different scores, with gaps that persist even after considerable additional compute. Embedding their candidate artifacts by functional similarity provides further evidence that trajectories remain in localized regions of the solution space, which we call *idea basins*. To help agents escape these basins, we study a simple periodic intervention, *fork-and-flush*. Our method forks the agent into parallel trajectories, each inheriting the accumulated workspace but starting with a fresh chat context. After running each trajectory for a fixed horizon, the agent continues from the highest-scoring one. Across 13 long-horizon research and engineering tasks, with individual agent runs lasting up to several days, *fork-and-flush* outperformed the single-run and best-of-N baselines by a relative improvement of 66.0% and 44.4%, respectively, on the min–max normalized average score under an equal compute budget." **Published:** the paper's own summary, with the headline result that the panel never states.

## 17 · 26:40 · Fork-and-Flush, Figure 2 — **Published**
- File: `17-26m40-fork-and-flush-figure-2-illustration.png` · [26:40](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1600s)
- Paper page 3. Left: score against compute; a single run (grey, dashed) flattens; at a diamond ("same workspace; reset chat context") the line fans into probes (×), the best (★) continues upward as "fork-and-flush". Right: four blobs, idea basins A-D; a run wanders inside basin A, one probe ("jump into a new basin") reaches basin C, where "run continues in the best one", another probe dies in basin B, basin D is untouched. Caption: "Figure 2: An illustration of *fork-and-flush*. **Left:** A single run (grey, dashed) keeps exploring similar ideas within one basin. Fork-and-flush clears the chat context on the same workspace (◇), fans out K probes, retains the best (★), and discards the rest (×). **Right:** While the leader's edits remain localized, a fresh-context probe jumps to a new basin via fork-and-flush and continues there." Stays on screen from 26:15 to 35:45 while the panel discusses swarms. **Published:** Tunstall describes the method in words (26:10-27:29); the figure is the reference for the rest of the discussion.
