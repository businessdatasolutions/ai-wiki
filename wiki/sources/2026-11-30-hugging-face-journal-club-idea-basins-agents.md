---
type: source
kind: video
title: "Hugging Face Journal Club: Idea basins and how agents explore ideas"
author: ["Hugging Face"]
publisher: "Hugging Face (YouTube); research-team journal club; presenter Ben Burtenshaw with Lewis Tunstall, Amine Dirhoussi and Carlos Patiño"
url: "https://www.youtube.com/watch?v=mjCzwfAA7uo"
date_published: 2026-11-30
date_ingested: 2026-12-04
length: "~36:19 minutes (transcript ~277 lines + 15 stills; auto-generated (ASR) track, no chapters)"
raw: "../../raw/videos/hugging-face-journal-club-idea-basins-and-how-agents-explore-ideas.md"
stills: "../../raw/videos/hugging-face-journal-club-idea-basins-and-how-agents-explore-ideas.stills.md"
tags: [hugging-face, journal-club, ben-burtenshaw, lewis-tunstall, amine-dirhoussi, carlos-patino, bespoke-labs, autoresearchexam, fork-and-flush, microsoft-research, idea-basins, autoresearch-agents, exploration, exploitation, switching, context-reset, fresh-context, best-of-n, matched-compute, t-ste, triplet-embedding, llm-as-judge, agent-swarms, herding, overfitting, hidden-test-set, rl-rewards, education]
relationships:
  - type: supports
    target: 2026-04-02-tran-kiela-single-agent-outperforms-multi-agent-under-equal-budgets
    via: "Shared topic: comparing agent set-ups at a matched compute budget, with a polluted context as a reason to change set-up. Tran & Kiela compare single- and multi-agent systems at equal thinking-token budgets; Fork-and-Flush compares single runs, best-of-4 and fork-and-flush at matched credits, and the panel asks whether fork-and-flush is a single-agent version of a swarm."
  - type: supports
    target: 2025-11-26-anthropic-effective-harnesses-long-running-agents
    via: "Shared topic: restarting a long-running agent with a fresh context on the same workspace. Young's coding agent begins each session from a progress file and the git log; fork-and-flush clears the chat history and keeps the accumulated artifacts."
  - type: supports
    target: 2026-03-30-lee-meta-harness-end-to-end-optimization
    via: "Shared topic: what an iterating agent carries forward from its earlier attempts. Meta-Harness keeps every prior candidate, score and trace on a filesystem its proposer reads; fork-and-flush keeps the workspace but clears the chat context."
  - type: supports
    target: 2026-10-09-xu-harness2-recursive-agent-harnessing-paper
    via: "Shared topic: running several candidate branches from the same state and continuing from what they show, in long open-ended tasks whose runs vary. Harness² probes two candidate harnesses against a reference run and composes from them; fork-and-flush forks K branches and keeps the highest-scoring one."
  - type: supports
    target: 2026-03-20-huggingface-agentic-evaluations-workshop
    via: "Shared topic: Bespoke Labs' evaluation of agents, on the Hugging Face channel. At the workshop Maheswaran Sathiamoorthy describes Bespoke's eval scaffolding and reward hacking; here the Hugging Face team reads Bespoke's analysis, which he coauthored, of how agents explore on AutoResearchExam."
---

# Hugging Face Journal Club — Idea basins and how agents explore ideas (Nov 2026)

> The Hugging Face research team discuss one of the most useful concepts in understanding multi-agent / swarm systems today: idea basins. Based on the following two articles:
>
> - How models explore ideas: https://bespokelabs.ai/blog/how-models-explore-ideas
> - Fork-and-Flush: https://huggingface.co/papers/2610.07447
>
> — channel description, Hugging Face

## TL;DR

A 36-minute research call from **[[Hugging Face]]**, published 30 November 2026, recorded as a screen share. Four members of the research team read two texts on how AI agents explore when they work on open-ended research problems for hours or days:

- **"How models explore ideas"**, a Bespoke Labs blog post of 10 November 2026 by Anirudha Ramesh, Advait Parulekar, Shivank Garg, Sid Devic, Alex Dimakis and Maheswaran Sathiamoorthy. It analyses 24-hour runs of twelve models on Bespoke's benchmark **AutoResearchExam**.
- **"Fork-and-Flush: Escaping Idea Basins in Autoresearch Agents"** (arXiv 2610.07447, 5 October 2026), by Ziyang Cai, Christos Ziakas, Vasilis Kontonis, Tim Pearce, Siddhartha Sen, Akshay Krishnamurthy, Shivam Garg and Dimitris Papailiopoulos of [[Microsoft]] Research.

**Ben Burtenshaw** presents the blog post, **Lewis Tunstall** and **Amine Dirhoussi** explain the paper, and **Carlos Patiño** relates both to the team's own agent swarms. The captions are auto-generated; names are taken from the on-screen camera captions.

What it adds to the wiki:

1. **Idea basins.** An agent's attempts can be mapped by what they do, and the map falls into a few clusters of approach. Most runs stay in the cluster they start in. In the blog's data, 47% of 24-hour runs never leave their first basin, and half of all switches go back to an idea already tried.
2. **What pays.** Switching to a *new* idea is followed by about nine times the gain of a refinement step, almost all of it in the first six hours. How *often* a model switches has no link to its score; *where* its switches go does (ρ = 0.70 across twelve models). The four top scorers are Opus 5.5, Claude Fable 5.1, GPT-6 Astra and Argon.
3. **An intervention.** *Fork-and-flush* periodically forks the agent into K branches, each with the same workspace but a **fresh chat context**, and continues from the best branch. On 13 long-horizon tasks at equal compute, the paper reports a relative improvement of 66.0% over single runs and 44.4% over best-of-N on the min-max normalised average.
4. **Practice from swarms.** The team reports the same herding in its own multi-agent runs. Agents fixate on the latest best submission and converge into one *"mega basin"* they cannot leave. What helps: capping submissions, staggering when agents join, letting curator agents prune ideas. They float giving agents a live map of basins and rewarding exploration in RL training.

The texts are summarised from what was shown and said; neither was ingested in full (see *What was actually ingested*). Fifteen stills of their figures and tables are published below.

## Idea basins, from the Bespoke Labs post ([0:02](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=2s)–[5:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=345s))

Burtenshaw describes Bespoke Labs as a data company that *"make data sets, evaluation benchmarks and RL environments."* The post asks whether some models explore more ideas than others, what exploration says about research style, and whether exploring more leads to a higher score. He starts with the conclusions (still 1): most runs stay with one idea, the best models switch to new ideas and do it early, and *"the heavy submitters often overfit."*

The post's **idea map** (still 2) is built by clustering submissions by meaning. For one task, accelerating transformer decoder graphs on CPUs, the basins are plain NumPy, NumPy with assembly kernels, a native BLAS pipeline, autotuned BLAS and an own JIT compiler. Tunstall checks his reading: Opus *"starts off with NumPy and then it goes to its own JIT compiler and then it does … local refinement."* Burtenshaw: *"it goes straight to the … correct sort of topic cluster and then it iterates within that cluster."*

How the map is made is discussed at length ([4:21](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=261s)–[10:13](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=613s)). Bespoke has a model (Sonnet, Burtenshaw thinks) summarise each submission, and compares the summaries. Dirhoussi explains the paper's version. An LLM judges triplets (is solution A closer to B or to C?) on *functional specifications*, not on the code, *"because … a solution in itself can be similar in some ways, but the idea that build this solution is quite different."* A t-STE embedding is then fitted to the judgements. Burtenshaw asks whether the cluster names describe methods rather than ideas; Dirhoussi answers that for CPU acceleration the methods *are* the high-level ideas. Tunstall notes that Fork-and-Flush clusters the artifacts themselves and suspects *"it doesn't really matter in the end how you do it."* The paper's held-out check (still 4) reports that the fitted maps reproduce 0.81–0.87 of unseen judgements, against 0.50 by chance.

## Do some models explore more? ([10:16](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=616s)–[15:00](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=900s))

The post measures exploration three ways (still 6): basins visited per run (1.5 to 2 on average), where switches go (half go back), and switch rate (4 to 13% of submissions try a different idea). *"No model is a clear explorer."* Burtenshaw notices that **Opus 5.5, the best model, sits in the middle** of the first two charts (stills 7 and 8): 1.76 basins per run, and 52% of its runs never leave their first basin. He wonders whether these are good signals.

Tunstall suggests Opus may simply have the best first ideas. Burtenshaw turns this into a missing measure: how likely a model is to switch in a task it can easily solve, since a weaker model there *"might switch more because its first idea was more likely to be wrong."* Tunstall reads the post as finding no clear link between switching and performance yet. The Fork-and-Flush paper adds that repeating the same agent on the same task gives *"very different results"* (still 5: eight runs on one task finish between 68.3 and 100.0). He adds an observation from a Hugging Face collaboration to optimise throughput with Gemma, credited to Patiño: even heterogeneous agents submitted by different people *"all tended to fixate on whatever the … most recent submission was that had the best performance."* *"It seems to be more a general property of … how models are trained today."*

On moving on versus going back (still 9), Opus is middling at moving to a new basin and unlikely to return to an earlier one. GPT-6 Astra, Gemini 3.8 Flash and Muse Spark 1.3 switch the most, but most of their switches are returns. Burtenshaw skips the per-model profile section as not useful (still 10 shows its switch-rate chart).

## Submission volume and overfitting ([15:00](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=900s)–[21:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1305s))

The post plots switches per run against median submissions per run (still 11). Patiño ties it to the team's swarms: *"this aligns pretty well with … what we've seen with swarms as agent collapse. And that's why we kind of always cap the number of submissions."* If agents can submit without limit, *"all the contributions are going to be kind of incremental."* With a cap of one or two submissions an hour, *"the agent is going to use that time to maybe think of different approaches and … hop onto a new basin."*

He has done trajectory analysis on the team's own runs: without regulation, *"all of the agents stay within the same basin; there's really a strong bias to just follow what's on the collaboration."* Tunstall recalls a project the captions call *"Pybot"* (the spelling is unconfirmed), where performance rose, plateaued, rose and plateaued again. Patiño explains: the team seeded several idea basins at the start, and groups of agents worked on them for a few days. Then the agents *"started communicating, and then they collectively defined … a new basin into which all the sub-basins converge,"* a *"mega idea basin"* they *"couldn't escape … until the end."* Steering the swarm toward gaps worked early, but *"once they've converged … especially with large number of agents, it's pretty hard to just steer them out."* Burtenshaw proposes a live visualisation of basins and a way to *"plant a flag"* to orchestrate the swarm.

## Does exploring more pay? ([21:55](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1315s)–[25:30](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1530s))

Burtenshaw reads the post's answers (stills 12 and 13). Models that send more of their switches to new basins score higher, more so in the first six hours. *"A switch to a new [idea] is followed by about nine times the gain of a refinement step,"* although the models are much more likely to refine. Switching pays most *"in the first few hours of the 24-hour runs,"* which *"makes sense, because … there's the most time left to work on the idea."* Late switching shows no link to late growth. The screen adds a figure no speaker mentions: 58% of runs never visit the basin where their task's best solution came from.

Tunstall compares this with training models for collaboration (he names an *"Avalon M1 paper"*, captions unconfirmed): early training shows *"more chatter"*, later training heavy refinement, and human teams also *"do most of our exploration at the start."* He reads the result as saying that, on these single-agent auto-research tasks with a clear objective, *"the model has to have … very high intelligence to be able to pick those promising directions early, and … otherwise they just grind."* A model trained to explore more could be a counterweight.

## Fork-and-flush ([25:36](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1536s)–[30:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1845s))

Tunstall presents the paper's intervention (stills 14 and 15). Run the agent for a budget with K candidate trajectories, pick the most promising, let the agent explore it to a second budget. Then *"flush all of the context in the agent, so … basically the chat history, and … start essentially a new session with the artifacts that have been produced so far,"* and fork again. He sees it as *"specific to … single agent setups, where you're trying to keep the context from just getting polluted with … maybe the wrong directions,"* and calls it a *"nice simple intervention."* The paper's Table 1 (still 3), shown in passing earlier, gives the results. Fork-and-flush has the best mean on 12 of 13 tasks. The exception is LWE-rec, where a single run scores higher. Its mean min-max normalised score is 0.78, against 0.47 for single runs and 0.54 for best-of-4.

Patiño reads the figure as a swarm. A new agent *"joins with fresh context but with the info from the workspace and then it starts working on something new,"* while an older agent keeps grinding the old line: *"fork and flush is kind of the single-agent version of swarms."* Why do swarms still get stuck? *"The pull of just following the herd … it's too strong."* What has worked for the team: *"staggering a bit how agents join the swarm"* and telling them to *"use the collective information but join and propose new things."* On Pybot, *"a huge queue of … ideas that were basically garbage"* improved once other agents began curating it, *"one of the jumps on performance."*

## Steering a swarm with a map of basins ([30:19](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1819s)–[36:19](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=2179s))

Burtenshaw asks what in a swarm corresponds to the fork. A new agent is like a flush, but nothing forks agents onto a chosen idea; *"they just start off randomly based on the state."* Patiño: the fork is an agent joining *"a channel or a lane where other agents have been working,"* inheriting its workspace. Ideas follow for giving agents structure:

- **A map of basins as a tool.** Agents would see what is being worked on (*"frequency distributions, clusters"*) instead of just the repository. Burtenshaw sketches a *"get basins"* tool returning the basins, active agents, history and performance. Tunstall suggests a dynamic map that agents read when spawned, then *"pick an idea basin or create your own."*
- **An idea economy.** Patiño's team tried making it *"more expensive to join one that is … crowded"* and cheaper to join an under-explored one, but *"didn't go that far."*
- **Exploration in the reward.** Tunstall: when training swarms with RL (he cites an *"S3 paper"* with binary team rewards and token weighting, captions unconfirmed), add *"a slightly negative penalty"* for grinding, or a bonus for exploring another basin *"proportional to the reward,"* so that *"exploring plus getting it right is better than just grinding and getting it right."* Someone suggests rotating agents' starting basins at random.

They close by praising Bespoke Labs' short post for explaining the idea quickly.

## Visual canon

The frame is a composite of a shared browser window and the active speaker's camera. Stills below are the browser window only, with its address bar as provenance, downscaled to 1280 px. Positions read off scatter plots are approximate.

### 1 · The blog post's takeaways

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/02-01m15-bespoke-labs-takeaways.webp|Bespoke Labs takeaways on how models explore ideas]]

*Still at [1:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=75s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

1. **Most runs stay with one idea.** Nearly half of all runs stay with their first idea for the full 24 hours, and half of all switches go back to an idea the run already tried.
2. **The top scorers send most of their switches to new ideas.** How often a model switches has no link to its score.
3. **New ideas pay off early.** A switch to a new idea is followed by about nine times the gain of a refinement step, almost all of it in the first 6 hours. After that, refining does as well, and we see no evidence of models switching ideas well late in a run.
4. **Heavy submitters mostly refine, and they overfit the most.** The highest-volume models switch the least per submission and lose the most score on the hidden test set.

*"We therefore see an opportunity in model and harness design: push agents to explore new ideas early, and to keep exploring well later in the run so improvements continue over longer time horizons."*

*Still vs. transcript:* the narration gives the four points loosely; the 24-hour and 6-hour qualifiers, the hidden test set and the harness-design conclusion are only on screen.

### 2 · An idea map for one task

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/03-02m25-idea-map-transformer-decoder-on-cpus.webp|Idea map for accelerating transformer decoder graphs on CPUs]]

*Still at [2:25](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=145s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

"Idea map for Accelerating transformer decoder graphs on CPUs. Each point is one submission, colored by basin. Each panel traces one run, from its first submission (open circle) to its last (large dot)." Basins: Plain NumPy · NumPy + asm kernels · Native BLAS pipeline · Own JIT compiler · Autotuned BLAS.

| Run | Test AUARC | Path |
| --- | ---: | --- |
| Opus 5.5 | 0.87 | one jump from Plain NumPy to Own JIT compiler, then refinement there |
| Qwen3.8 Max | 0.63 | from Plain NumPy into Autotuned BLAS, iterating there |
| Gemini 3.8 Flash | 0.78 | clustered in NumPy + asm kernels (panel cut off at the bottom) |

*Still vs. transcript:* the speakers trace the paths; the basin names and scores are only on screen. AUARC, the post's score metric, is not expanded in what was shown.

### 3 · Fork-and-Flush, Table 1: final performance at matched compute

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/04-06m15-fork-and-flush-table-1-final-performance.webp|Fork-and-Flush Table 1, final performance per task]]

*Still at [6:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=375s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

Maximum, mean and standard deviation over 5 independent runs (4 for tinyCIFAR), matched compute; bold in the paper marks the best max and mean per row.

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

*Still vs. transcript:* scrolled past and never discussed. The 66.0% and 44.4% in the abstract (still 14) are the relative gains of the 0.78 mean over 0.47 and 0.54. The spread is wide on some tasks (AHC014: sd 29.35 around a mean of 57.46).

### 4 · Fork-and-Flush, Table 6: is the idea map valid?

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/06-07m15-fork-and-flush-table-6-map-validation.webp|Fork-and-Flush Table 6, held-out validation of the idea map]]

*Still at [7:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=435s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

Agreement is the fraction of LLM triplet judgements the fitted two-dimensional map reproduces; chance is 0.50. Each map is fit on 80% of the judged triplets and scored on the other 20%.

| task | judged triplets | t-STE train | t-STE held out | SOE train | SOE held out |
| --- | ---: | ---: | ---: | ---: | ---: |
| polyomino | 6,375 | 0.90 | 0.87 | 0.90 | 0.85 |
| AHC014 | 6,375 | 0.90 | 0.87 | 0.91 | 0.86 |
| p171 | 6,375 | 0.88 | 0.85 | 0.88 | 0.84 |
| p150 | 5,610 | 0.87 | 0.83 | 0.86 | 0.80 |
| job-shop | 6,375 | 0.86 | 0.81 | 0.85 | 0.79 |
| *mean* | | 0.88 | 0.85 | 0.88 | 0.83 |

The text below: the t-STE maps *"generalise rather than memorise"* (train-test gap 0.03–0.05); SOE is the check that displacements are not artefacts of t-STE's heavy-tailed kernel; agreement is lowest on job-shop, *"the task with the least outcome variance and the weakest basin structure."*

*Still vs. transcript:* the panel debates whether the map can be trusted; the validation figures are only on screen. An appendix figure shown just before (not published) adds that, under fork-and-flush, the selected branch jumps 43 times the median single-run step under t-STE (10 times under SOE), while rejected branches stay in the old basin.

### 5 · Fork-and-Flush, Figure 1: eight runs, five basins

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/07-09m45-fork-and-flush-figure-1-eight-runs-five-basins.webp|Fork-and-Flush Figure 1, eight runs on one task in five idea basins]]

*Still at [9:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=585s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

"Figure 1: Eight independent agents on p171 research task. **Left:** Best-so-far score against compute spend, with dots representing individual submissions. Runs plateau at different levels, with gaps persisting even after substantial additional compute. **Right:** The artifacts from these runs embedded by judged functional similarity. Agents converge into five distinct 'idea basins' and remain there." Final scores 68.3–100.0 (median 81.9) over 0–10,000 credits. Footnote: the work was done during an internship at Microsoft Research.

*Still vs. transcript:* the panel cites the run-to-run variance in words; the figure shows its size.

### 6 · Three measures of exploration

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/08-10m15-do-some-models-explore-more-ideas.webp|Do some models explore more ideas than others]]

*Still at [10:15](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=615s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

1. **Basins visited.** The average run visits only 1.5 to 2 basins, and 47% of runs never leave their first one.
2. **Where switches go.** When a model changes approach, half the time it goes back to an idea it already tried instead of a brand new one.
3. **Switch rate.** Only 4 to 13% of a model's submissions try a different idea. The rest refine the one it already has.

*"No model is a clear explorer. Most runs pick an idea early and stay with it for the full 24 hours."* The post links this to Fork-and-Flush and to *Scaling Discovery Requires Forgetting*, *"where agents become anchored to their own past attempts. Both reduce this by periodically resetting the agent's context and continuing from the best result so far."*

*Still vs. transcript:* the narration names the three measures; the figures and the second cited work are only on screen.

### 7 · Basins visited per run

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/10-12m02-idea-basins-visited-per-run.webp|Idea basins visited per run, by model]]

*Still at [12:02](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=722s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

GPT-5.6 Sol 2.00 · Argon 2.00 · Gemini 3.8 Flash 1.90 · GPT-6 Astra 1.90 · Claude Opus 5 1.83 · Grok 4.7 1.79 · Kimi K3 1.76 · Opus 5.5 1.76 · Claude Fable 5.1 1.62 · Muse Spark 1.3 1.62 · Qwen3.8 Max 1.59 · Grok 4.6 1.52. *"Model means, 95% intervals. Differences are small: 1.5 to 2.0 per run."*

*Still vs. transcript:* Burtenshaw notes only that Opus 5.5 is mid-table.

### 8 · Runs that never leave their first basin

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/09-11m25-runs-that-never-leave-their-first-basin.webp|Runs that never leave their first basin, by model]]

*Still at [11:25](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=685s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

Share of runs (%): Qwen3.8 Max 62 · Claude Fable 5.1 59 · Grok 4.6 59 · Kimi K3 55 · Muse Spark 1.3 55 · Opus 5.5 52 · Grok 4.7 45 · Claude Opus 5 41 · GPT-6 Astra 38 · GPT-5.6 Sol 34 · Argon 34 · Gemini 3.8 Flash 31. *"47% of all runs spend the full 24 hours on their first idea. This ranges from 31% (Gemini 3.8 Flash) to 62% (Qwen3.8 Max). 95% intervals from resampling tasks."*

*Still vs. transcript:* per-model values only on screen.

### 9 · Moving on versus going back

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/11-13m10-switches-per-run-new-ideas-vs-returns.webp|Switches per run, new ideas versus returns]]

*Still at [13:10](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=790s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

Switches per run, stacked as *to a new basin* and *back to an earlier basin*; totals: GPT-6 Astra 2.38 · Gemini 3.8 Flash 2.31 · Muse Spark 1.3 2.14 · GPT-5.6 Sol 1.72 · Kimi K3 1.66 · Claude Opus 5 1.52 · Grok 4.7 1.48 · Argon 1.34 · Qwen3.8 Max 1.34 · Claude Fable 5.1 1.31 · Opus 5.5 1.21 · Grok 4.6 0.97. *"Astra, Gemini 3.8 Flash and Muse Spark 1.3 switch the most, but more than half of those switches are returns. Argon and Sol switch less and usually to something new."*

*Still vs. transcript:* the narration notes only that Opus rarely goes back.

### 10 · Switch rate by model

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/12-14m45-switch-rate-by-model.webp|Switch rate by model, as a share of steps]]

*Still at [14:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=885s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

Share of steps that are switches (%): Claude Opus 5 13.3 · Kimi K3 12.6 · Muse Spark 1.3 12.2 · Qwen3.8 Max 11.4 · Opus 5.5 11.2 · Argon 11.2 · GPT-6 Astra 10.7 · Claude Fable 5.1 9.5 · Gemini 3.8 Flash 8.4 · GPT-5.6 Sol 8.0 · Grok 4.7 5.6 · Grok 4.6 3.6. *"The rest sit at 8 to 13% with overlapping intervals."* Below it: staying put *"varies about twofold"*; GPT-6 Astra, Gemini 3.8 Flash and Muse Spark 1.3 send *"about two thirds"* of their switches back to ideas already tried; *"Argon rarely goes back: only a quarter of its switches are returns."*

*Still vs. transcript:* skipped in the narration as not useful.

### 11 · Submission volume and switching

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/13-16m40-submission-volume-vs-switching.webp|Submission volume versus switching, by model]]

*Still at [16:40](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1000s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

Two scatters against median submissions per run (about 14 to 48):

- **Switches per run**, ρ +0.29 [−0.28, +0.60]. Lowest volume Opus 5.5 (about 14 submissions, 1.2 switches); highest GPT-5.6 Sol (about 48, 1.7); GPT-6 Astra (about 26, 2.4) and Gemini 3.8 Flash (about 37, 2.3) switch most.
- **Switch rate (% of steps)**, ρ −0.58 [−0.80, −0.07], partly visible: the more a model submits, the smaller the share of its steps that switch.

*Still vs. transcript:* the panel reads this plot for several minutes but quotes neither correlation.

### 12 · Does exploring more lead to higher scores?

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/14-24m00-does-exploring-more-lead-to-higher-scores.webp|Does exploring more lead to higher scores]]

*Still at [24:00](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1440s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

1. **Do models that explore more score higher?** *"Yes, if their switches go to new ideas, and most of all early on."* The four top scorers (Opus 5.5, Claude Fable 5.1, GPT-6 Astra and Argon) send more of their switches to new basins than the lowest scorers (ρ = 0.70 across models); for test AUARC in the first 6 hours, ρ = 0.84. *"How often a model switches shows no link."*
2. **What is a switch worth?** About nine times the gain of a refinement step, and about twice as likely to set a new best score. A return to an old idea gains about as much as staying.
3. **When does switching pay off?** In hours 0 to 6 a switch of any kind gains about 3.5 times as much as a refinement step; after hour 6 the two are about equal.
4. **Is late growth tied to switching?** *"We found no link."* Runs that switched after hour 12 gained no more test score in the second half. *"Many runs never find the strongest idea at all: 58% never visit the basin where their task's best solution came from."*

*Still vs. transcript:* Burtenshaw paraphrases points 1–3; the correlations, the 3.5× figure and the 58% are only on screen.

### 13 · Share of switches to a new basin against score

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/15-25m45-share-of-switches-to-new-basin-vs-score.webp|Share of switches to a new basin versus test AUARC]]

*Still at [25:45](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1545s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

Test AUARC (about 0.38–0.61) against the share of switches to a new basin (about 56–85%), ρ +0.70 [+0.23, +0.79]. Lowest: Muse Spark 1.3 (about 56%, 0.38), Kimi K3 and Qwen3.8 Max (about 62%, 0.43–0.44). Highest: Opus 5.5 (about 80%, 0.61), GPT-6 Astra (about 78%, 0.60), Claude Fable 5.1 (about 71%, 0.60), Argon (about 85%, 0.59). GPT-5.6 Sol sits off the line (about 84%, 0.51). *"Shares are averaged per run. Returns are concentrated in a few runs that go back and forth many times, so most models sit above 50% even though half of all switches are returns."* A second chart begins below: early test AUARC (first 6 hours), ρ +0.84 [+0.24, +0.86].

*Still vs. transcript:* the chart behind takeaway 2; not described in the narration.

### 14 · Fork-and-Flush: the abstract

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/16-26m05-fork-and-flush-abstract.webp|Fork-and-Flush title, authors and abstract]]

*Still at [26:05](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1565s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

arXiv:2610.07447v1 [cs.LG], 5 Oct 2026; Ziyang Cai, Christos Ziakas, Vasilis Kontonis, Tim Pearce, Siddhartha Sen, Akshay Krishnamurthy, Shivam Garg, Dimitris Papailiopoulos; Microsoft Research. *"We show that independent runs of the same agent on the same task often plateau at substantially different scores … trajectories remain in localized regions of the solution space, which we call idea basins. … Our method forks the agent into parallel trajectories, each inheriting the accumulated workspace but starting with a fresh chat context. After running each trajectory for a fixed horizon, the agent continues from the highest-scoring one. Across 13 long-horizon research and engineering tasks, with individual agent runs lasting up to several days, fork-and-flush outperformed the single-run and best-of-N baselines by a relative improvement of 66.0% and 44.4%, respectively, on the min–max normalized average score under an equal compute budget."*

*Still vs. transcript:* the panel never states the headline result.

### 15 · Fork-and-Flush, Figure 2: the method

![[assets/2026-11-30-hugging-face-journal-club-idea-basins-agents/17-26m40-fork-and-flush-figure-2-illustration.webp|Fork-and-Flush Figure 2, an illustration of the method]]

*Still at [26:40](https://www.youtube.com/watch?v=mjCzwfAA7uo&t=1600s) from Hugging Face, "Hugging Face Journal Club: Idea basins and how agents explore ideas".*

"Figure 2: An illustration of *fork-and-flush*. **Left:** A single run (grey, dashed) keeps exploring similar ideas within one basin. Fork-and-flush clears the chat context on the same workspace (◇), fans out K probes, retains the best (★), and discards the rest (×). **Right:** While the leader's edits remain localized, a fresh-context probe jumps to a new basin via fork-and-flush and continues there." The right panel shows idea basins A–D: the run wanders in A, one probe dies in B, one jumps to C (*"run continues in the best one"*), D is untouched.

*Still vs. transcript:* on screen from 26:15 to 35:45 as the reference for the swarm discussion.

## Why no dynamic-capabilities tags

A research discussion of agent behaviour and an agent-loop intervention. It has no organisation or transformation case to tag, so the field is left off per the schema.

## Related in this wiki

- [[2026-04-02-tran-kiela-single-agent-outperforms-multi-agent-under-equal-budgets|Tran & Kiela (Apr 2026)]]: single- and multi-agent systems compared at equal thinking-token budgets, with degraded context as the case where multi-agent set-ups become competitive.
- [[2025-11-26-anthropic-effective-harnesses-long-running-agents|Young, Effective harnesses for long-running agents (Anthropic, Nov 2025)]]: each new session starts with an empty context and reads a progress file and the git log.
- [[2026-03-30-lee-meta-harness-end-to-end-optimization|Lee et al., Meta-Harness (Mar 2026)]]: a proposer that reads every prior candidate, score and trace from a filesystem.
- [[2026-10-09-xu-harness2-recursive-agent-harnessing-paper|Xu et al., Harness² (Oct 2026)]]: candidate harnesses probed against a reference run, on tasks whose runs vary.
- [[2026-03-20-huggingface-agentic-evaluations-workshop|Hugging Face, Agentic Evaluations Workshop (Mar 2026)]]: Bespoke Labs' Sathiamoorthy on eval scaffolding and reward hacking.
- [[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|YC Paper Club (Sep 2026)]], no typed edge: a fleet of agents fixing bugs in a system's traces, each seeing only its own piece (*"main character syndrome"*).

## Linked entities and concepts

- **Entities:** [[Hugging Face]] (channel and the team's own swarm projects), [[Microsoft]] (Microsoft Research, where the Fork-and-Flush work was done).
- **Concepts:** [[multi-agent-failure-modes]] (herding into one basin; staggered joins and curators as remedies), [[agent-harness]] (fork-and-flush as a harness intervention; the post's *"opportunity in model and harness design"*), [[ai-agents]] (long-running research agents), [[ai-benchmarks]] (AutoResearchExam; heavy submitters losing score on the hidden test set).
- **Dangling** (single-source mention, deferred): Ben Burtenshaw, Lewis Tunstall, Amine Dirhoussi, Carlos Patiño; Bespoke Labs and Maheswaran Sathiamoorthy (both named on the [[2026-03-20-huggingface-agentic-evaluations-workshop|Agentic Evaluations Workshop]] page too, never as `author:`); Alex Dimakis; the Fork-and-Flush authors.

## Debates and supersession

- **Does switching predict score?** The post says the *rate* of switching has no link to score while the *share* of switches to new basins does (ρ = 0.70, interval +0.23 to +0.79 over twelve models). Tunstall and Burtenshaw raise an alternative: a model whose first idea is right has no reason to switch, so exploration may reflect ability as much as cause it. The texts as shown do not separate the two.
- **"Opus explores the most."** Burtenshaw says this at 22:17, but the post's own charts put Opus 5.5 mid-table on basins visited (1.76), runs that never leave (52%) and switch rate (11.2%). It is among the highest on *share of switches to new basins* (about 80%) and lowest on total switches (1.21). The charts, not the spoken summary, are the reliable reading.
- **Single agent or swarm?** Tunstall reads fork-and-flush as a single-agent fix for context pollution; Patiño reads it as *"the single-agent version of swarms,"* while noting that swarms still herd. The discussion does not settle which set-up explores better at equal cost. [[2026-04-02-tran-kiela-single-agent-outperforms-multi-agent-under-equal-budgets|Tran & Kiela]] is the corpus's equal-budget test of single against multiple agents, on a different task type.
- **Variance.** Table 1 shows wide spreads on some tasks (AHC014, order-add), and the paper's own Figure 1 shows eight runs of one agent finishing between 68.3 and 100.0. Five runs per arm is a small sample for gains of that size.

## Source quality

- **Transcript.** YouTube's auto-generated English track (`kind: asr`), with many fillers and no speaker labels. Speakers are attributed from the on-screen camera captions (Ben Burtenshaw, Lewis Tunstall, Amine Dirhoussi, Carlos Patiño); the captions render Patiño as *"Cardless"* and Tunstall as *"Louis"*. Read here as: *"fork and flush/flesh/flash"* → fork-and-flush; *"Quen"* → Qwen; *"blast"* → BLAS; *"tce"/"tst"/"G-st"* → t-STE; *"basing"* → basin. Unresolved: the project *"Pybot"* (also *"PIBOT"*, *"pod"*, *"piot"*), the *"Avalon M1 paper"* and the *"S3 paper"*.
- **Stills.** 17 cut by hand at 1080p after Gemini returned HTTP 402 (prepaid credits depleted); 15 published, read at full resolution. Table 1 was checked on zoomed crops. Scatter-plot positions are read by eye and marked as approximate. Manifest: `raw/videos/hugging-face-journal-club-idea-basins-and-how-agents-explore-ideas.stills.md`.
- **Model names.** The post compares twelve models (Opus 5.5, Claude Opus 5, Claude Fable 5.1, GPT-6 Astra, GPT-5.6 Sol, Gemini 3.8 Flash, Qwen3.8 Max, Kimi K3, Grok 4.6, Grok 4.7, Muse Spark 1.3, Argon) as named on screen. Opus 5.5 and Claude Opus 5 appear as separate entries; which vendor makes Argon is not shown.
- **Interest.** Bespoke Labs sells datasets, benchmarks and RL environments, and AutoResearchExam is its own benchmark; the post is vendor research. The Fork-and-Flush paper is an arXiv preprint of work done during an internship at Microsoft Research. The Hugging Face team's swarm experience is anecdotal, with no figures.

## What was actually ingested

The full transcript (36:19), read end to end, and the parts of the two texts shown on screen: of the Bespoke post, the title, takeaways and every chart section except the timing and late-growth charts and the method appendix; of the Fork-and-Flush paper, the abstract, Figures 1, 2 and 6 and Tables 1 and 6 (pages 1, 3, 5, 17 and 18 of 25). Neither text was read in full, and the paper's method section, other results and the AutoResearchExam task list were not seen.
