---
type: source
kind: video
title: "Researchers Are Using Gemini for Wild Things Now (And It Still Hallucinates)"
author: ["Andy Stapleton"]
publisher: "Andy Stapleton (YouTube channel) — presenter Andy Stapleton, who sells the Academia Insider course and community on AI for academic research"
url: "https://www.youtube.com/watch?v=86Aa8KxxnAY"
date_published: 2026-12-21
date_ingested: 2026-12-22
length: "~9:13 minutes (transcript 71 ASR lines + 4 stills; 8 chapters)"
raw: "../../raw/videos/researchers-are-using-gemini-for-wild-things-now-and-it-still-hallucinates.md"
stills: "../../raw/videos/researchers-are-using-gemini-for-wild-things-now-and-it-still-hallucinates.stills.md"
tags: [andy-stapleton, academia-insider, aa-omniscience, swe-bench-verified, code-review, gemini-4, gemini-neon, gemini-carbon, gemini-hydrogen, antigravity, agent-skills, science-plugins, citation-checker, literature-review, deep-research, sub-agents, computational-experiments, neural-cellular-automata, scientific-visualisation, hallucination, abstention, effort-levels, human-in-the-loop, ai-in-research, creator-commercial-interest]
relationships:
  - type: supports
    target: 2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai
    via: "both report AI checking claims against the papers they cite: Stapleton relays Google's Citation Checker testimonial (69 references and 129 claims verified in minutes), Mollick says the latest models fact-checked his book and found errors in the academic sources he cited"
    confidence: 0.6
  - type: supports
    target: 2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027
    via: "both present Gemini 4 Neon, Carbon and Hydrogen used through Antigravity, with plugins and skills as the unit of use: Google Cloud's engineers for coding, Stapleton for academic research, where he adds hallucination figures"
    confidence: 0.55
  - type: supports
    target: 2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark
    via: "the newest or highest-effort model is not reliably the better one: Allen & McDonald find later frontier models doing worse on a strategy simulation; Stapleton reports Neon hallucinating more than the lighter Gemini models and warns against assuming more effort is better"
    confidence: 0.5
  - type: supports
    target: 2026-07-24-turnbaugh-motherduck-context-layers-explained
    via: "abstaining keeps hallucination down: Turnbaugh wants an agent that says 'I don't know' instead of guessing; the report Stapleton reads attributes Neon's higher hallucination rate to answering directly more often and declining less"
    confidence: 0.5
---

# Stapleton: researchers are using Gemini for wild things now, and it still hallucinates

> Researchers are using Gemini for things that go way beyond chatting now, from checking every reference and claim in a paper to running their own computational experiments, and here's where it still hallucinates.
>
> Google's newest Gemini models (Neon, Carbon and a little bit of Hydrogen) are getting a strong reception from researchers, and a lot of that work runs through Antigravity, Google's agentic environment. Its science plugins add skills like a literature review writer and Citation Checker, which audits your bibliography and fact-checks each claim against the paper it cites. One researcher used it to verify 69 references and 129 scientific claims in minutes, a job that would have taken days by hand. I also show you Google's 16-line deep research skill on GitHub, which scopes out 3 to 5 angles, sends sub-agents to research them in parallel and comes back with a cited report built on primary sources.
>
> Then Gemini doing research itself. … Finally, the limitations: Neon hallucinates more than the lighter models because it answers directly more often instead of declining, turning the effort up isn't automatically better (in one patch-review test it accepted 10% of wrong patches and rejected 33% of correct ones), and Google's own advice is that human-agent collaboration and domain expertise are what make these tools safe for research.

## TL;DR

A nine-minute screen-recorded roundup on **Andy Stapleton**'s YouTube channel, published 21 December 2026. Stapleton, who sells a course and community on AI for academics under the name *Academia Insider*, walks through social-media posts, Google pages and a GitHub file showing how researchers use [[Google]]'s Gemini 4 models (Neon, Carbon, Hydrogen) and the [[Antigravity]] agent environment. Four parts:

1. **Checking a paper's references.** Antigravity has a plugin section of *science skills*. Two that he recommends: a **scientific literature review** writer and **Citation Checker** (`/citation-checker`), which *"audits scientific bibliographies and fact checks attributed claims against cited papers"* (2:22). Google's announcement quotes a researcher who verified **69 references and 129 scientific claims "in minutes"**, a job *"that would have … taken me days manually"* (1:22–1:38). His advice: *"Use that right now for any papers you're thinking about publishing"* (2:31).
2. **A 16-line deep research skill.** Published by Google on GitHub, it *"scopes out three to five angles to investigate and then has sub agents research them in parallel and comes back with verified sources"* (3:21–3:38).
3. **Gemini doing the research.** Neon wrote code for computational experiments and *"check[ed] a simpler task before attempting a larger one"* (4:18): it reimplemented a growing neural cellular automata paper and trained it in about 23 minutes (the lizard grew from one cell and regrew after being cut), and wrote a reinforcement learning algorithm from scratch, checked it on pole balancing, then trained a four-legged robot. For communicating science: a 3D globe of 714 real subsea cables in which cutting one reroutes traffic, and an engine teardown built with *"Gemini 4 Neon with high effort"* in 2 hours 35 minutes for $56 (5:33–6:25).
4. **Where it still fails.** A page he shows, citing Google's safety report, gives Neon a **14.4%** hallucination rate on the AA-Omniscience knowledge test (no internet, no lookups), against **11.4%** for the flagship Carbon and **8.5%** for the lightweight Hydrogen, because *"Neon more often answers directly and less often chooses not to answer"* (6:57–7:37). The patch-review figures come from a preregistered arXiv paper on AI code reviewers: **Gemini 4 Neon at high effort** accepted only 10% of wrong patches but rejected 33% of correct ones, and Claude Opus 5.5 at high effort accepted 41% of the wrong ones (8:01–8:24). He closes on Google's own caveat that human-agent collaboration and domain expertise are what make these tools safe. The screen settles the numbers the narration garbles; see [Visual canon](#visual-canon).

## The limitations, as stated

This is the part of the video with the most wiki value. The audio garbles it; the screen does not, and the figures below are read from the stills (verified 2026-12-22).

- **Hallucination rate.** As heard: *"Neon hallucinated at a rate of 14.4% higher than the carbon and uh much higher than the lightweight models hydrogen 8.5"* (7:03). On screen (7:37), a page headed "AI Lab" (the narration credits *"Penchan"*) reads: *"on the AA-Omniscience knowledge test, which runs with no internet and no lookups, Google's safety report measured Neon's hallucination rate at 14.4%, higher than the flagship Carbon (11.4%) and the lightweight Hydrogen (8.5%). The report says this rate is still low."* So 14.4% is Neon's own rate, not a gap, and Carbon's 11.4% is never said aloud. The original source is Google's safety report, read here second-hand. The explanation is the useful part: the stronger model declines to answer less often, so it hallucinates more.
- **More effort is not automatically better.** *"Going with the assumption that a lot of people do which is more effort is better … and also if we say the leading model is better quite often we're sort of lulled … into this false sense of security"* (7:42–8:07). The screen shows where the numbers come from (8:01): *More Effort or a Different Model? How AI Code Reviewers Handle Plausible-but-Wrong Patches* (Shen, Zhang, Zhang and Wang, arXiv:2611.33639, v2 of 6 December 2026, preregistered). It ran 1,800 reviews of 90 agent-written Django patches from SWE-bench Verified (51 wrong, 39 correct) by 20 reviewer settings: 12 models from 6 families at up to 4 effort levels, in Claude Code and Cursor. *"Neither guess held in full."* Effort helped *"only up to a point"*: Claude Opus 5.5 at high effort still accepted 41% of the wrong patches, high was not shown better than medium, and max caught no more than high. *"Claude reviewers are lenient but precise; Gemini and GPT are strict but trigger-happy: Gemini 4 Neon at high effort accepted only 10% of the wrong patches but rejected 33% of the correct ones. No setting was a reliable gate."* The 10% and 33% therefore belong to one model at one setting, and the paper's point is a trade-off between families, not that more effort backfires.
- **How well the Citation Checker itself does.** Not in the narration, but on screen twice. Google's announcement (1:13) gives Gemini 4 Carbon 74.1% precision and 90.8% recall for picking out the attributed claims, and 95.1% precision and 76.2% recall (86.0% accuracy) for judging whether the cited source supports each one. Google's guidance page (8:29) reports 90.2% precision and 70.1% recall with Gemini 4 Argon on 17 papers with 969 references, 74 of them problematic. Both are vendor figures on small samples; the recall figures mean roughly one problem in four or five goes unflagged.
- **Google's caveat.** He reads Google's guidance for Citation Checker: *"verifying whether a nuanced claim is genuinely supported by a cited reference is often a fuzzy task that requires domain judgment"* (8:40–8:57). His own conclusion: *"we are in a stage right now where it's still agent and human collaboration that actually makes these really powerful"* (9:06). Earlier: *"in science and research, the hallucination stuff is so damaging if it gets into your published research"* (7:26).

## Visual canon

Four stills, hand-picked (see *What was actually ingested*). Each one carries numbers the narration skips or garbles.

### 1 · Citation Checker, measured by Google

![[assets/2026-12-21-stapleton-researchers-using-gemini-still-hallucinates/02-01m13-citation-checker-metrics-and-testimonial.webp|Google's Citation Checker post with Gemini 4 Carbon metrics and a researcher testimonial]]

*Still at [1:13](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=73s) from Andy Stapleton, "Researchers Are Using Gemini for Wild Things Now (And It Still Hallucinates)".*

*"The claim entailment check is broken into two primitives:"*

| Step | What it does | Gemini 4 Carbon |
| --- | --- | --- |
| Attributed Claim Identification | *"Distilling the verbatim claims into verifiable attributed claims with context"* | 74.1% precision, 90.8% recall, 89.1% groundedness in the citing paper |
| Attributed Claim Verification | *"Determining whether each stated attributed claim is relevant or logically supported by the matched source material"* | 95.1% precision, 76.2% recall, 86.0% accuracy, *"reaching saturation with respect to inter-rater agreement"* |

Below it, the testimonial he reads: Eva Akurut, PhD student at the African Center of Excellence in Bioinformatics and Data-Intensive Sciences, Makerere University, used it on a paper evaluating 39 clinical trials for neoantigen discovery in small cell lung cancer, *"to analyze and accurately verify 69 references and 129 scientific claims in my paper in minutes, an undertaking that would otherwise take days manually."*

*Still vs. transcript:* the narration reads the testimonial only. The per-step precision and recall, the one measure of the tool's error rate on this page, are on screen only.

### 2 · "What it still can't do well"

![[assets/2026-12-21-stapleton-researchers-using-gemini-still-hallucinates/03-07m37-what-it-still-cant-do-well.webp|What it still can't do well, with Neon's hallucination rate on AA-Omniscience]]

*Still at [7:37](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=457s) from Andy Stapleton, "Researchers Are Using Gemini for Wild Things Now (And It Still Hallucinates)".*

A page headed "AI Lab", section *What it still can't do well*:

- *"Hallucination rate is a bit higher than the rest of the series: on the AA-Omniscience knowledge test, which runs with no internet and no lookups, Google's safety report measured Neon's hallucination rate at 14.4%, higher than the flagship Carbon (11.4%) and the lightweight Hydrogen (8.5%). The report says this rate is still low. It is higher than the other two models because Neon more often answers directly and less often chooses not to answer."*
- *Character modeling looks cartoonish*: compared with the unreleased Claude Opus 5.6 in Blender (a Tutankhamun mask).
- *Long tasks are expensive*: @ZryMiller's 2 hours 35 minutes at xhigh cost $56.55; Swarm uses up quota much faster than a single conversation.
- *Antigravity reads less at once*: Neon's context in Antigravity is up to 512K tokens, while the API allows 1,048,576.

*Still vs. transcript:* the narration garbles the rates into *"14.4% higher than the carbon"*. The screen shows that 14.4% is Neon's own rate, gives Carbon's 11.4%, which is never said aloud, and names the benchmark and Google's safety report as the source.

### 3 · More effort or a different model?

![[assets/2026-12-21-stapleton-researchers-using-gemini-still-hallucinates/04-08m01-more-effort-or-a-different-model-abstract.webp|arXiv abstract of More Effort or a Different Model, on AI code reviewers]]

*Still at [8:01](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=481s) from Andy Stapleton, "Researchers Are Using Gemini for Wild Things Now (And It Still Hallucinates)".*

*More Effort or a Different Model? How AI Code Reviewers Handle Plausible-but-Wrong Patches*, Zax Shen, Hanling Zhang, Wenhui Zhang, Zixu Wang. arXiv:2611.33639 (cs.AI), v1 25 Nov 2026, v2 6 Dec 2026; 12 pages, 6 figures, preregistered; CC BY. From the abstract:

| | |
| --- | --- |
| Design | 1,800 reviews of the same 90 agent-written Django patches from SWE-bench Verified by 20 reviewer settings: 12 models from 6 families at up to 4 effort levels, in Claude Code and Cursor |
| Ground truth | Against the official fix and the strengthened SWE-ABS tests, 51 patches are wrong and 39 correct |
| Effort | *"from low to high, every Claude model accepted fewer wrong patches, yet Claude Opus 5.5 at high effort still accepted 41% of them, high was not shown better than medium, and max caught no more than high"*; medium cost about 20% less than high, short of the preregistered 30% |
| Families | *"Claude reviewers are lenient but precise; Gemini and GPT are strict but trigger-happy: Gemini 4 Neon at high effort accepted only 10% of the wrong patches but rejected 33% of the correct ones. No setting was a reliable gate."* |
| Caveat | For 26 wrong patches the issue may not require what the failing test checks, and a little over half of the gains from effort and from stricter families lie there |

*Still vs. transcript:* the narration names neither the paper nor its design and leaves unclear which model and setting the 10% and 33% belong to. The abstract ties them to Gemini 4 Neon at high effort and frames them as a trade-off between model families.

### 4 · Google's guidance: human judgment, and a measured recall

![[assets/2026-12-21-stapleton-researchers-using-gemini-still-hallucinates/06-08m29-citation-checker-guidance.webp|Citation Checker guidance on human-agent collaboration and performance metrics]]

*Still at [8:29](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=509s) from Andy Stapleton, "Researchers Are Using Gemini for Wild Things Now (And It Still Hallucinates)".*

- The Citation Check Viewer *"highlights claims and references on the manuscript PDF and surfaces verbatim evidence to support the classification."* Reference existence is graded as a major or minor inconsistency; claims whose source is not open access or uploaded come back *'Inconclusive'*.
- *"Human-agent collaboration is key to effective use of the audit. Verifying whether a nuanced claim is genuinely supported by a cited reference is often a fuzzy task that requires domain judgment. … Rather than replacing human judgment, our goal is to help researchers work alongside the agent …"*
- **Performance metrics:** *"we sampled 17 papers (8 problematic flagged by GPTZero and 9 published ICLR 2026 controls) containing 969 total references (74 problematic + 895 valid). Using Gemini 4 Argon, our Citation Checker achieves 90.2% (± 0.7%) precision and 70.1% (± 1.8%) recall."*

*Still vs. transcript:* the narration reads the human-judgment caveat. The evaluation set and the 70.1% recall, which means about three problematic references in ten go unflagged, are on screen only.

## How it connects

- [[concepts/responsible-ai|responsible-ai]] — abstention as a hallucination control on the model side, and verification of claims against sources left to domain judgment.
- [[concepts/agent-harness|agent-harness]] — the useful units are plugins and skills in a harness (Antigravity's science skills, a 16-line skill that spawns parallel sub-agents), not the model alone.
- [[concepts/document-intelligence|document-intelligence]] — Citation Checker applies the grounding idea in reverse: instead of tying an extracted value to its source, it tests whether a human's claim is supported by the paper it cites.
- [[concepts/ai-benchmarks|ai-benchmarks]] — a hallucination rate and a patch-review test read from an unnamed report, and the warning that the newest, highest-effort setting is not reliably the best.
- [[concepts/ai-in-research|ai-in-research]] — the individual researcher's side: reference checks, literature reviews and experiments done faster, with the verification limits stated.

## Related in this wiki

- [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk]] — the same use from a researcher's own desk: fact-checking his book, the models *"spotted errors in the academic sources I was citing."*
- [[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|Google Cloud's AI coding year in review]] — Google's own account of the Gemini 4 releases (Carbon, Hydrogen, then Neon as default) and of Antigravity's first year, from the coding side.
- [[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark|Allen & McDonald, How Well Can AI Do Strategy?]] — the peer-reviewed version of "newer is not always better": later frontier models doing worse on a strategy simulation.
- [[2026-07-24-turnbaugh-motherduck-context-layers-explained|Turnbaugh on context layers]] — *"Say I don't know"* as a design requirement; Stapleton's report gives a model-level reason it matters.
- [[2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas|Liang at the Stanford Digital Economy Lab]] — the community-level question this video never asks: if every researcher uses the same tools, what happens to the field's best ideas?

## What was actually ingested

The whole video (9:13, `length_seconds: 553`) from the auto-generated transcript, 71 lines in 8 chapters. The chapter at 2:37–3:18 is an advertisement for the presenter's course. The description names two of his sources, a Google DeepMind blog post on citation verification with Antigravity and the deep research skill in Google's `google-gemini/demolab` repository on GitHub; neither was fetched. The social-media posts he reads are not attributed.

ASR corrections in quotes and prose: *anti-gravity* is Antigravity; *biographies* in *"audits scientific biographies"* is read as bibliographies (the description says bibliography); *neuroscellular automata* is neural cellular automata; *subc cable* is subsea cable; *tearown* is teardown; *swore spawning* is spawning. At 0:16 a user is quoted as having tried *"wave of astros and fables"* without success. The post on screen (0:11) is by Scott Armstrong, 16 November 2026: *"on my first ever Carbon prompt it solved a research problem we'd been throwing wave after wave of Astras and Fables at without success"*, so the garbled words are model names.

**Stills: 4 published of 6 cut, hand-picked.** No Gemini credential is configured on this machine, so the stills were found by hand: a 2-second pass over the whole video and a second one over the limitations segment, read as contact sheets, with candidates cut from the 1080p stream. The video is a screen recording, and most screens are read aloud; the four published stills are the ones whose numbers the narration skips or garbles. The posts, GitHub page and demo screens were left out. The manifest is `raw/videos/researchers-are-using-gemini-for-wild-things-now-and-it-still-hallucinates.stills.md`. The arXiv paper, Google's safety report and the Google DeepMind post were seen only as the video shows them, not fetched.

## Linked entities and concepts

- [[Google]] — maker of Gemini 4 and Antigravity; Citation Checker is described in a Google DeepMind blog post. Updated in this ingest.
- [[Antigravity]] — the environment the science plugins run in. Updated in this ingest.
- [[Google DeepMind]] — named in the description as the source of the Citation Checker post.
- [[concepts/responsible-ai|responsible-ai]], [[concepts/document-intelligence|document-intelligence]] — updated in this ingest.
- [[concepts/agent-harness|agent-harness]], [[concepts/ai-benchmarks|ai-benchmarks]] — linked.

**Dangling** (single-source mention, deferred): Andy Stapleton, Academia Insider, Citation Checker, Gemini 4 Neon, Gemini 4 Carbon, Gemini 4 Hydrogen.

## Scope and reliability

A short creator video by someone with a commercial interest in the topic: Stapleton sells a course and community on AI for academics, advertises it in the middle of the video, and offers a free *"AI setup … (stops fake citations)"* in the description. The interest runs both ways: the enthusiasm (*"give it a go right now,"* *"Brilliant"*) promotes the tools, and the hallucination warnings promote a course sold as *"the antidote to AI slop."* Nearly every claim is second-hand: unattributed social posts, a Google testimonial, demos built by others, and a report whose source is not named. The video tests nothing itself. The 69-reference figure is a vendor testimonial; the error rates Google gives for the tool (stills 1 and 4 below) come from its own small evaluations. The hallucination and patch-review numbers, garbled in the audio, are legible on screen; they are still second-hand, and the safety report and the arXiv paper are the sources to cite. Not tagged with `dynamic_capabilities:`: the video is about individual researchers' tools, not organisational capability.
