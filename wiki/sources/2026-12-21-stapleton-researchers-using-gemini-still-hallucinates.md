---
type: source
kind: video
title: "Researchers Are Using Gemini for Wild Things Now (And It Still Hallucinates)"
author: ["Andy Stapleton"]
publisher: "Andy Stapleton (YouTube channel) — presenter Andy Stapleton, who sells the Academia Insider course and community on AI for academic research"
url: "https://www.youtube.com/watch?v=86Aa8KxxnAY"
date_published: 2026-12-21
date_ingested: 2026-12-22
length: "~9:13 minutes (transcript 71 ASR lines; 8 chapters)"
raw: "../../raw/videos/researchers-are-using-gemini-for-wild-things-now-and-it-still-hallucinates.md"
tags: [andy-stapleton, academia-insider, gemini-4, gemini-neon, gemini-carbon, gemini-hydrogen, antigravity, agent-skills, science-plugins, citation-checker, literature-review, deep-research, sub-agents, computational-experiments, neural-cellular-automata, scientific-visualisation, hallucination, abstention, effort-levels, human-in-the-loop, ai-in-research, creator-commercial-interest]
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
4. **Where it still fails.** A report he shows puts Neon's hallucination rate above Carbon's and well above the lightweight Hydrogen's, because *"Neon more often answers directly and less often chooses not to answer"* (6:57–7:19). In a patch-review test, a model *"accepted 10% of the wrong patches"* but also *"rejected 33% of the correct ones"* (8:07–8:24). He closes on Google's own caveat that human-agent collaboration and domain expertise are what make these tools safe.

## The limitations, as stated

This is the part of the video with the most wiki value, and the part least clear in the audio.

- **Hallucination rate.** As heard: *"Neon hallucinated at a rate of 14.4% higher than the carbon and uh much higher than the lightweight models hydrogen 8.5"* (7:03). The likeliest reading is that Neon's rate is 14.4%, Carbon's is lower, and Hydrogen's is 8.5%, but the ASR cannot settle whether 14.4% is Neon's rate or a gap. The report, whose source is not named (a person he calls *"Penchan"* is credited with the observation), says *"this rate is still low."* The explanation is the useful part: the stronger model declines to answer less often, so it hallucinates more.
- **More effort is not automatically better.** *"Going with the assumption that a lot of people do which is more effort is better … and also if we say the leading model is better quite often we're sort of lulled … into this false sense of security"* (7:42–8:07). The patch-review figures come next, but he introduces them as *"a test of a different model"* and then names Neon. The description attributes them to the effort setting. Which model and which setting the 10% and 33% belong to is unclear.
- **Google's caveat.** He reads Google's guidance for Citation Checker: *"verifying whether a nuanced claim is genuinely supported by a cited reference is often a fuzzy task that requires domain judgment"* (8:40–8:57). His own conclusion: *"we are in a stage right now where it's still agent and human collaboration that actually makes these really powerful"* (9:06). Earlier: *"in science and research, the hallucination stuff is so damaging if it gets into your published research"* (7:26).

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

ASR corrections in quotes and prose: *anti-gravity* is Antigravity; *biographies* in *"audits scientific biographies"* is read as bibliographies (the description says bibliography); *neuroscellular automata* is neural cellular automata; *subc cable* is subsea cable; *tearown* is teardown; *swore spawning* is spawning. At 0:16 a user is quoted as having tried *"wave of astros and fables"* without success; this probably names other frontier models, but the words cannot be recovered and the phrase is not used.

**Stills: a targeted search would help; a full scan would not.** The video is a screen recording: tweets, Google's announcement, the GitHub skill, the globe and engine demos, and a results table (*"this person said,"* *"down here,"* *"this is what it looks like,"* *"this report says"*). Most of it the narration reads out. The exception is the limitations segment (6:46–8:24): the hallucination table and the patch-review figures are on screen, the narration garbles both, and only the pixels can say which number belongs to which model and setting. A `search_stills.py` query for that table and chart, with the report's source visible, is worth running before relying on the figures. No stills were extracted: the stills scripts need a Gemini credential, and none is configured on this machine (checked 2026-12-22).

## Linked entities and concepts

- [[Google]] — maker of Gemini 4 and Antigravity; Citation Checker is described in a Google DeepMind blog post. Updated in this ingest.
- [[Antigravity]] — the environment the science plugins run in. Updated in this ingest.
- [[Google DeepMind]] — named in the description as the source of the Citation Checker post.
- [[concepts/responsible-ai|responsible-ai]], [[concepts/document-intelligence|document-intelligence]] — updated in this ingest.
- [[concepts/agent-harness|agent-harness]], [[concepts/ai-benchmarks|ai-benchmarks]] — linked.

**Dangling** (single-source mention, deferred): Andy Stapleton, Academia Insider, Citation Checker, Gemini 4 Neon, Gemini 4 Carbon, Gemini 4 Hydrogen.

## Scope and reliability

A short creator video by someone with a commercial interest in the topic: Stapleton sells a course and community on AI for academics, advertises it in the middle of the video, and offers a free *"AI setup … (stops fake citations)"* in the description. The interest runs both ways: the enthusiasm (*"give it a go right now,"* *"Brilliant"*) promotes the tools, and the hallucination warnings promote a course sold as *"the antidote to AI slop."* Nearly every claim is second-hand: unattributed social posts, a Google testimonial, demos built by others, and a report whose source is not named. The video tests nothing itself. The 69-reference figure is a vendor testimonial with no error rate. The hallucination and patch-review numbers are the most useful content and the least reliable as heard; treat them as pointers to their source, not as data. Not tagged with `dynamic_capabilities:`: the video is about individual researchers' tools, not organisational capability.
