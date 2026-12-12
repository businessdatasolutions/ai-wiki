---
type: source
kind: video
title: "CMU AI Agents (Fall 2026) | Lecture 6: Agents for Coding and Software Development"
author: ["CS Learn at Carnegie Mellon"]
publisher: "CS Learn at Carnegie Mellon (YouTube); Carnegie Mellon 11-768 AI Agents, Fall 2026, lecture 6, taught by Daniel Fried and Graham Neubig; speaker Graham Neubig (identified from the transcript)"
url: "https://www.youtube.com/watch?v=qqJQcYUjOQs"
date_published: 2026-12-10
date_ingested: 2026-12-12
length: "~77:21 minutes (transcript ~469 lines; human-edited caption track, no chapters, no stills)"
raw: "../../raw/videos/cmu-ai-agents-fall-2026-lecture-6-agents-for-coding-and-software-development.md"
tags: [cs-learn, carnegie-mellon, cmu-11-768, ai-agents-course, graham-neubig, daniel-fried, coding-agents, code-llms, pre-training, tokenization, mid-training, long-context, fill-in-the-middle, incoder, starcoder, code-llama, qwen-coder, code-evaluation, codebleu, codebertscore, humaneval, pass-at-k, rl-with-verifiable-rewards, localize-edit-verify, agentless, mini-swe-agent, edit-formats, search-and-replace, unified-diff, swe-bench, swe-gym, swe-rebench, swe-smith, mutation-testing, multi-harness-training, nemotron, swe-bench-multimodal, programbench, commit0, swt-bench, inner-loop-outer-loop, education]
relationships:
  - type: supports
    target: 2023-10-10-jimenez-swe-bench-real-world-github-issues
    via: "Shared topic: how SWE-bench is built and graded. The wiki holds the paper's abstract only; the lecture describes the construction (issue, repository state before the fixing PR, the tests that came with it) and the fail-to-pass and pass-to-pass test subsets used because a full test suite can take five to ten minutes per example."
  - type: supports
    target: 2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph
    via: "Shared topic: the harness changing a fixed model's score, taught in a graduate agents course. Ryan shows a Terminal-Bench 2 chart of three harnesses on four models and describes mini-SWE-agent as bash-only; Neubig describes the same bash-only agent and gives edit-format mismatch as one cause of the gap, with training on several harnesses as the providers' response."
  - type: supports
    target: 2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model
    via: "Shared topic: the same weights performing differently in different harnesses. YC Paper Club reports an 18% gap between two harnesses on the same weights; Neubig says models do worse in harnesses whose edit format they were not trained on, and that Gemini did until recently."
  - type: supports
    target: 2026-08-03-chowdhery-mirhoseini-stanford-cs329a-self-improving-agents-part-1
    via: "Shared topic: verifiable rewards as the reason coding improved. Chowdhery: RL with verifiable rewards works in code and math. Neubig: coding succeeds with reasoning models because, like math, the result can be verified, models are trained by RL over test results, and writing tests with few false positives and false negatives is now the hard part."
  - type: supports
    target: 2026-05-21-sinclair-ivers-benitez-sei-cmu-ai-native-software-engineering
    via: "Shared topic: agent-written code becoming harder to maintain over many changes. The SEI speakers say AI generates technical debt as fast as code; Neubig, in passing, calls making 'a huge mess of the code base' across successive issues 'a big problem with some coding agents', which the SWE Milestone benchmark is meant to measure."
---

# Neubig — Agents for coding and software development (CMU 11-768 AI Agents, lecture 6, Fall 2026)

> Explains how coding models are trained, from pre-training data and tokenization to longer contexts and fill-in-the-middle objectives, and how generated code is evaluated by running tests. Then turns to agentic coding: the localize, edit and verify loop, shell tools and diff formats, issue-resolution benchmarks, training environments built by injecting bugs, frontend work, and broader software tasks.
>
> Agents for Coding and Software Development: lecture 6 of AI Agents (Carnegie Mellon 11-768), Fall 2026, taught by Daniel Fried and Graham Neubig.
>
> — channel description, CS Learn at Carnegie Mellon (links, course boilerplate and enrolment notice omitted)

## TL;DR

A 77-minute lecture in Carnegie Mellon's graduate course **11-768 AI Agents** (Fall 2026), published by the university's **CS Learn** channel on 10 December 2026. The description names two instructors, Daniel Fried and **[[Graham Neubig]]**. The speaker is not named in the captions, but he refers to *"Daniel"* in the room as the expert on InCoder and StarCoder (*"you can ask Daniel for more details"*, [10:52](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=652s)), so the lecture is Neubig's. It is the first lecture of this course in the wiki.

The lecture has two halves. The first is about **the model**: what it takes to train a language model that writes code, and how its output is graded. The second is about **the agent**: the loop, the tools, the benchmarks, and how benchmarks became training environments. Five points carry most of the weight:

1. **Tests are the training signal, and the weak point.** Coding works with reasoning models because, like math, the result *"you can easily verify, or at least somewhat easily verify"* ([3:57](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=237s)). Creating tests with few false positives and few false negatives is *"one of the biggest problems in training coding agents nowadays"* ([34:45](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=2085s)).
2. **Edit format is a harness choice with large effects.** One bash tool is enough in theory. In practice agents add a file-editing tool, usually search and replace without line numbers. A model trained on one edit format does worse in harnesses that use another: Gemini *"performed quite poorly on a number of harnesses"* until recently for this reason ([55:55](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=3355s)).
3. **Providers now train on many harnesses.** *"So now it is very common for language model providers to train on multiple harnesses"* ([1:06:58](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=4018s)). His example is NVIDIA's Nemotron, trained on *"five or more"*.
4. **Benchmarks are now training environments.** SWE-bench-style tasks give RL a reward. SWE-Gym, SWE-rebench and SWE-smith make more of them, the last by injecting bugs into working code and keeping the tests.
5. **Coding is a small share of software work.** A 2019 Microsoft survey he cites found developers spent 15% of their time coding. The rest (review, deployment, maintenance, planning) is harder to define and to find training data for.

## 1 · A model that can write code (0:05–4:15)

He sets out three settings: a one-off program from a prompt, changes to a repository across several files, and the rest of software development. He covers the second and third, because prompting was treated in earlier lectures. A coding model needs three abilities: knowing the programming language, **editing** (*"that is not something that comes for free from language models. You need to train it into the model"*), and reasoning. *"Recently every language model is a coding model. So there are no language models that don't know how to write code"* ([4:24](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=264s)).

## 2 · Pre-training: data, licences, tokens (4:15–18:19)

- **Data mix.** Web text plus technical prose, math, source code and documentation. Whitespace normalisation, once routine, breaks Python. File boundaries and code blocks inside text must survive.
- **Cleaning.** Remove auto-generated code, wrong encodings, forks, vendored libraries, near-duplicate files and copied solutions. He takes most of this from the StarCoder paper (*"Start Coder"* in the captions), on which he believes Fried worked.
- **Licences and secrets.** Training on proprietary code risks a claim later; *"U.S. copyright law is a little bit vague about whether you should care about that or not"* ([11:48](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=708s)). Opt-outs and filtering of leaked API keys (TruffleHog is named) belong here too.
- **Tokens.** Byte-pair encoding tuned for code, for example runs of indentation merged into one token. Tokenizing across whitespace would compress better but *"can break things in weird ways"*: *import numpy as np* as one token would hurt autocomplete.
- **Language bias.** Ask for an app and you get Python; ask for a dashboard and you get React. He converted a data pipeline to Rust, and the model kept running Python: *"I had to say in Rust, in Rust, in Rust, in Rust every time until finally it did it"* ([16:03](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=963s)). His three reasons: ease of writing, popularity, and RL that was probably run with a Python interpreter.

## 3 · Mid-training: code mixtures, long context, infilling (18:19–29:14)

- **More code, not only code.** Code Llama took Llama 2 and trained on 500 billion more tokens. Qwen2.5-Coder found that training on 100% code hurt math and question answering, while a mix of code, text and math kept them with *"a tiny drop"* in coding. *"Nobody's going to use a model just for coding nowadays"* ([20:01](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=1201s)).
- **Long context.** Most real repositories exceed the one million tokens that the longest models are trained to; Google's is *"allegedly like billions of lines long"*. Training sequences are built from a directory or by following the dependency graph. Qwen2.5-Coder went from 8k to 128k context with YaRN.
- **Infilling.** Fried's **InCoder** trained on a fill-in-the-middle objective: move a masked span to the end, so an ordinary left-to-right model learns to fill holes. That covers completion inside a file, type inference, comments and variable renaming, without losing plain completion. Span counts and lengths are sampled from a long-tailed distribution.
- **Other free supervision.** Commit diffs with their messages (learn to edit); broken code plus the error message (learn to repair), with public CI histories on GitHub as *"a very rich version of this sort of test data"*; and execution traces from instrumented programs.

## 4 · Evaluating generated code (29:14–45:31)

- **Similarity to a reference.** BLEU counts token overlap, which misses that `>` and `>=` behave differently and that different code can do the same thing. CodeBLEU compares syntax trees and data flow; CodeBERTScore (his group's, 2023) matches token embeddings.
- **Running tests**, now the standard: pass all tests, score 1; otherwise 0. It accepts any correct implementation, but *"this is really hard to create really good unit tests"* ([33:42](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=2022s)). *"For every famous benchmark that you will find, there is a paper complaining about how bad the unit tests are"*: false positives (tests too loose) and false negatives (the task does not tell the agent everything the tests check, such as a button's background colour). Dependencies are another failure: *"the versions get upgraded, the tests die, and you're giving a newer model a lower score just because the tests are out of date"* ([35:52](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=2152s)).
- **Benchmarks.** HumanEval (written by hand at OpenAI, he thinks; now saturated) and Code Contests (Codeforces-style, needs extensive reasoning). The 2021 Codex paper's pass@1 and pass@k; he notes the name clash with today's Codex.
- **Efficiency.** For single-step code it was *"mostly not factored into training"*; NoFunEval is an exception that also scores runtime, resources, maintainability and security. Agentic tasks consider efficiency more often.
- **RL over test results.** Sample, run the tests, update. This is what makes large reasoning models possible for coding. DeepCoder trained at 16k, then 32k, and reported at 64k context.
- **Why models write so many comments** (student question, [42:47](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=2567s)). *"I only have hypotheses here"*: training code has comments; comments may buy thinking tokens; providers now add a code-quality judgement to the reward. Someone in the room adds that post-training often collects readability judgements from human annotators for the reward model.

## 5 · Agentic coding: localize, edit, verify (45:31–57:43)

- **The loop.** Localize the code to change and reproduce the behaviour; edit it; verify by running the tests; use the failures to guide the next step ([46:02](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=2762s)). See [[react-reasoning-acting]] for the general loop.
- **Agentless**, the non-agentic alternative (by a new CMU assistant professor, rendered *"Stephen Shaw"* in the captions): predict files, then classes and functions, then lines, then generate one patch. It was *"for a short time, frustratingly effective"*, because models *"were trained very heavily to be good at single-step code resolution, and they were not trained very heavily to be good at agentic tool calling and verification loops"* ([48:56](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=2936s)). *"Typically now everybody uses agents."*
- **One tool: bash.** **mini-SWE-agent**, from the SWE-bench authors, uses only a bash tool: grep, ripgrep, cat and find to localize; sed, patch or a Python one-off to edit; pytest to check. *"At least in theory, this is all that you need."* A student gives the reason it is not ideal: most calls are reads, searches and edits, so a dedicated tool does them better. sed with many backslashes is his example.
- **The file-editing tool.** Competitive agents add at least one: write a whole file, or search and replace. Unified diffs with line numbers fail because agents *"mess up the lines all the time"*. Most agents use a diff-like block without line numbers; its weakness is an ambiguous match, which the agent fixes by including more lines.
- **Format matters.** On Aider's code-editing benchmark, *"GPT-4 Turbo was just a lot better at unified diff format, because it had seen more of that in its training data"* ([55:25](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=3325s)). Gemini *"was trained on its own edit format that was different than everybody else's"*; he thinks that was fixed in the past few months. *"This can be a major, major, major bottleneck to getting agents to work well if it's not done properly."*
- **Finding code.** ripgrep is the most popular search tool. LocAgent gives the agent a tool for following dependency paths. *"From my experience, it's hard to make this sort of approach work better than the simpler stuff"* ([57:33](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=3453s)).

## 6 · Benchmarks as training environments (57:43–1:07:33)

- **SWE-bench.** Built from GitHub issues: the issue is the task, the code base before the fixing PR is the start state, and the tests added with the PR check the patch. *"Harness here means actually something different than, you know, what an agentic harness means. It means, like, the test harness"* ([59:01](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=3541s)). Full suites on repositories like Django or NumPy can take five to ten minutes per example, so grading uses a subset: **fail-to-pass** tests (fail before the PR, pass after; they test the fix) and **pass-to-pass** tests (they catch regressions). A runnable task needs a start state with dependencies, a test command, the requested behaviour and the checks.
- **Evaluation as the bottleneck.** *"Evaluation is one of the biggest problems in making better agents. Because if you can generate lots of evaluations, you can actually perform reinforcement learning"* ([1:00:46](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=3646s)).
- **SWE-Gym** (his group's): extra training environments in SWE-bench format. A model at about 11% improved with as few as 500 examples, and re-ranking many outputs added inference-time scaling.
- **SWE-rebench** keeps making SWE-bench environments from new PRs, December 2024 to 30 June 2026 so far, with a training and a development set: *"probably the best example of large-scale publicly available coding agent data in the format of SWEbench"* ([1:02:59](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=3779s)).
- **SWE-smith** needs no pull requests. It mutates working code and keeps the tests that now fail, an idea related to mutation testing. *"You can generate a nearly infinite amount of data"*, but the bugs *"are not necessarily natural"* ([1:05:39](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=3939s)). Multi-SWE-bench and SWE-bench Multilingual extend the format to other languages.
- **Multi-harness training.** *"If the edit format is very different between what a language model expects and what the harness expects, most language models will perform worse on the harnesses that they're not trained on"* ([1:06:42](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=4002s)). Providers therefore train on several, such as OpenHands, OpenCode and Codex; the [[NVIDIA]] Nemotron reports describe training on *"five or more"* harnesses on purpose.

## 7 · Beyond issue resolution (1:07:33–1:17:00)

- **Front end.** SWE-bench Multimodal covers front-end bug fixes. Verification is either a GUI agent that looks at the result, or a script (Playwright is named) that tests the page. GLM 5.2, *"not a multimodal model"*, reached number one on a front-end design arena *"a couple months ago"*, which *"shook my assumptions"* ([1:10:14](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=4214s)).
- **Inner and outer loop.** The inner loop is fixing, testing and iterating. The outer loop is code review, deployment and monitoring, maintenance, planning and requirements, which are *"harder to define and also harder to find training data for"*. In a 2019 [[Microsoft]] survey of its developers, *"how much of your time do you spend coding? And the answer was 15%"*: 25% went to meetings and email, 14% to debugging and 8% to running tests ([1:11:39](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=4299s)). *"This might be different than it is now."*
- **Other tasks and benchmarks.** CodeScout (his group's RL approach to localization, suggested as a tractable student project with smaller models); Vibench (*"vibe coding in general"*, hard because it needs good verifiers); commit0 and ProgramBench for whole libraries, the latter by reverse-engineering a binary, *"very long horizon"*; SWE Milestone for many issues in sequence without *"making a huge mess of the code base"*, *"a big problem with some coding agents"* ([1:14:48](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=4488s)); SWT-Bench for test generation, built on mutation testing. On tests: *"if you can write really good tests to validate that the issue is solved. You've kind of solved half of the battle"* ([1:15:15](https://www.youtube.com/watch?v=qqJQcYUjOQs&t=4515s)). For deployment, *"I don't think there's … really, really good benchmarks for this yet"*; he points to a JetBrains example.
- **Unfinished.** SWE-Playground and Hybrid Gym (CMU work, including his and Fried's) generate benchmarks for other software tasks. Code world models are left for office hours.

## Transcript provenance

The raw file lists two English tracks: an auto-generated one and a manual *"English - English"* one, read from YouTube's transcript panel. The text reads as the human-edited track: student turns are bracketed (*"[Student] …"*, *"[student audio removed]"*) and benchmark names are mostly spelled right. Two editing notes were left in the text (*"sui-bench => SWE-bench"* at 1:02:33, *"suibench multilingual => SWE-bench Multilingual"* at 1:06:06). Some names are still misheard: *"Start Coder"* (StarCoder), *"Code Force's"* (Codeforces), *"SWTBench"* (SWT-Bench), *"competitive coding agencies"* at 53:04 (agents, from context), *"Google model repo"*, and the Agentless author as *"Stephen Shaw"*, which the wiki has not checked. Two figures are garbled and not used here: the InCoder results at 24:45 and *"I and Hugging Face"* at 12:27.

## Why no dynamic-capabilities tags

The lecture teaches graduate students how coding models and agents are trained and evaluated. It has no organisational use case attached, which is the *When not to tag* case in CLAUDE.md (LLM internals and methodological sources). The Microsoft time-use figure is a single cited survey, not a transformation argument.

## Related sources

- [[2023-10-10-jimenez-swe-bench-real-world-github-issues|Jimenez et al., SWE-bench (Oct 2023)]]: the benchmark section 6 describes. The wiki holds its abstract only; the lecture adds the construction and the fail-to-pass and pass-to-pass test subsets.
- [[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|Ryan, Stanford CS329Z lecture 5 (Oct 2026)]]: another graduate agents course. It also describes mini-SWE-agent as bash-only and shows the same model scoring differently across harnesses.
- [[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|YC Paper Club, Why the harness matters more than the model (Sep 2026)]]: the gap between harnesses on the same weights.
- [[2026-08-03-chowdhery-mirhoseini-stanford-cs329a-self-improving-agents-part-1|Stanford CS329A, Self-Improving AI Agents, part 1 (Aug 2026)]]: RL with verifiable rewards in code and math, and verification as the bottleneck.
- [[2026-05-21-sinclair-ivers-benitez-sei-cmu-ai-native-software-engineering|Sinclair, Ivers and Benitez, CMU SEI (May 2026)]]: technical debt from AI-generated code, from Carnegie Mellon's Software Engineering Institute.
- Same speaker, different topic: [[2026-03-23-geng-neubig-caid-asynchronous-software-engineering-agents|Geng and Neubig, CAID (Mar 2026)]], on asynchronous multi-agent software engineering, evaluated in part on commit0, which the lecture names in section 7. The lecture does not discuss multi-agent coding.

## Linked entities and concepts

- **Entities:** [[Graham Neubig]] (speaker), [[OpenAI]] (HumanEval and the 2021 Codex model; today's Codex as a harness), [[NVIDIA]] (Nemotron trained on several harnesses), [[Microsoft]] (the 2019 developer time-use survey).
- **Concepts:** [[ai-benchmarks]] (SWE-bench's construction, test quality, benchmarks as training environments), [[agent-harness]] (bash-only versus a file-editing tool, edit formats, multi-harness training, the two meanings of *harness*), [[react-reasoning-acting]] (the localize, edit, verify loop; Agentless as the non-agentic alternative), [[ai-generated-code-quality]] (efficiency, comments and readability in training; maintainability across many changes), [[micro-productivity-trap]] (coding as 15% of developer time in the cited survey), [[agentic-engineering]] (inner and outer loop).
- **Dangling** (single-source mention, deferred): **Daniel Fried** (co-instructor, named in the description; InCoder and StarCoder work); **CS Learn at Carnegie Mellon** (channel; first source); StarCoder, InCoder, Code Llama, Qwen2.5-Coder, DeepCoder, Agentless, mini-SWE-agent, LocAgent, SWE-Gym, SWE-rebench, SWE-smith, CodeScout, ProgramBench, SWE Milestone, SWT-Bench, OpenHands, OpenCode and GLM 5.2 have no entity pages.

## Debates and supersession

- **Hedged claims.** Why models write many comments (*"I only have hypotheses"*); that Gemini's edit-format problem is fixed (*"I think they fixed it in the past few months or something"*); that LocAgent-style tools rarely beat simpler search (*"from my experience"*, with the promised examples not reached).
- **Dated figures.** The Microsoft survey is from 2019 and he says it may differ now. SWE-rebench's range ends 30 June 2026 and he expects an update *"in October or so"*, which suggests the lecture was recorded before October 2026; the recording date is not stated.
- **One result against his own assumption.** GLM 5.2's first place on a front-end arena without image input is reported from memory, with no score or arena named beyond *"front-end design arena"*.
- No supersession.

## What was actually ingested

The full transcript, 469 caption lines over 0:05–1:17:00 of 1:17:21, from the human-edited English track. There are no creator chapters; the section headings above follow the lecture's own sequence. No stills were taken: the slides are referred to (*"this is tiny down here"*, the equation, the example diffs) but not read, so tables and figures on them are not in this page. The cited papers (StarCoder, InCoder, Code Llama, Qwen2.5-Coder, NoFunEval, DeepCoder, Agentless, LocAgent, SWE-Gym, SWE-rebench, SWE-smith, the Nemotron reports, the Microsoft survey) were not read.
