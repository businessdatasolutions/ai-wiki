---
video_id: 86Aa8KxxnAY
url: https://www.youtube.com/watch?v=86Aa8KxxnAY
transcript: raw/videos/researchers-are-using-gemini-for-wild-things-now-and-it-still-hallucinates.md
stills_dir: raw/images/researchers-are-using-gemini-for-wild-things-now-and-it-still-hallucinates
stills_count: 6
extractor:
  method: hand-picked (no Gemini call)
  reason: no Gemini credential on this machine (no GEMINI_API_KEY, no repo .env), so extract_stills.py could not run
  sampling: edited screen recording, so a 2 s pass over the whole video (277 frames at 400 px, 158 after merging repeats, 8 contact sheets of 4x5) plus a second 2 s pass over 6:40-8:45, the limitations segment (63 frames, 39 kept)
  frames: yt-dlp stream URL (<=1080p) seeked with ffmpeg, no download
acquired: '2026-12-22'
---

# Stills manifest (hand-picked)

Every still below was viewed at full resolution and the readings were checked against the pixels. The video is a screen recording, and most screens are read aloud. The stills worth keeping are the ones whose numbers the narration skips or garbles.

## 01 · 0:11 · Scott Armstrong's post on Carbon

- File: `01-00m11-tweet-astras-and-fables.png` · [0:11](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=11s)
- Post by Scott Armstrong (@scottnarmstrong), 8:38 AM, 16 Nov 2026, 320.1K views: *"on my first ever Carbon prompt it solved a research problem we'd been throwing wave after wave of Astras and Fables at without success / impressed"*. "Carbon" is highlighted.
- Settles the transcript's *"wave of astros and fables"*: other model names, Astra and Fable.
- **Not published**: the narration reads the post out; only the two names were garbled, and the page records the correction in prose.

## 02 · 1:13 · Google's Citation Checker post: metrics and testimonial

- File: `02-01m13-citation-checker-metrics-and-testimonial.png` · [1:13](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=73s)
- Google's announcement, Find in Page on "129". *"The claim entailment check is broken into two primitives:"*
  - *"Attributed Claim Identification: Distilling the verbatim claims into verifiable attributed claims with context. Gemini 4 Carbon performance on this task was 74.1% precision and 90.8% recall, and 89.1% groundedness in the citing paper."*
  - *"Attributed Claim Verification: Determining whether each stated attributed claim is relevant or logically supported by the matched source material. Gemini 4 Carbon performance on this task was 95.1% precision and 76.2% recall, with 86.0% accuracy, reaching saturation with respect to inter-rater agreement."*
  - *"We have already seen researchers find value in our Citation Checker skill."*
- Testimonial, Eva Akurut, PhD Student, African Center of Excellence in Bioinformatics and Data-Intensive Sciences, Makerere University: *"My PhD work in cancer involves evaluating 39 clinical trials in WHO ICTRP and ClinicalTrials.gov to support prospective in silico neoantigen discovery for small cell lung cancer in East Africa. Citation Checker helped me analyze and accurately verify 69 references and 129 scientific claims in my paper in minutes, an undertaking that would otherwise take days manually. …"*
- **Published.** The narration reads only the testimonial; the per-step precision and recall are on screen only.

## 03 · 7:37 · "What it still can't do well"

- File: `03-07m37-what-it-still-cant-do-well.png` · [7:37](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=457s)
- A page headed "AI Lab" (the narration credits *"Penchan"*), section "What it still can't do well", Find in Page on "14.4%". First bullet: *"Hallucination rate is a bit higher than the rest of the series: on the AA-Omniscience knowledge test, which runs with no internet and no lookups, Google's safety report measured Neon's hallucination rate at 14.4%, higher than the flagship Carbon (11.4%) and the lightweight Hydrogen (8.5%). The report says this rate is still low. It is higher than the other two models because Neon more often answers directly and less often chooses not to answer."*
- Further bullets: character modelling looks cartoonish (compared with the unreleased Claude Opus 5.6 in Blender; a Tutankhamun mask); long tasks are expensive (@ZryMiller's 2 hours 35 minutes at xhigh cost $56.55; Swarm uses up quota much faster than a single conversation); Antigravity reads less at once (Neon's context in Antigravity is up to 512K tokens, while the API allows 1,048,576).
- **Published.** It settles the garbled figures: 14.4% is Neon's rate, Carbon's 11.4% is not said aloud, and the benchmark (AA-Omniscience, no lookups) and the original source (Google's safety report) are named only here.

## 04 · 8:01 · "More Effort or a Different Model?" (arXiv abstract)

- File: `04-08m01-more-effort-or-a-different-model-abstract.png` · [8:01](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=481s)
- arXiv abstract page, cs.AI. *More Effort or a Different Model? How AI Code Reviewers Handle Plausible-but-Wrong Patches*, Zax Shen, Hanling Zhang, Wenhui Zhang, Zixu Wang. Submitted 25 Nov 2026 (v1), revised 6 Dec 2026 (v2). arXiv:2611.33639. CC BY. *"12 pages, 6 figures. Preregistered"*.
- Abstract as on screen: *"AI coding agents write code faster than people can review it, so teams add AI reviewers and must pick a model and an effort level. Two guesses are tempting: more effort is better, and a leading model is better. We tested both in 1,800 reviews of the same 90 agent-written Django patches from SWE-bench Verified by 20 reviewer settings: 12 models from 6 families at up to 4 effort levels, in Claude Code and Cursor, part of it preregistered. Against the official fix and the strengthened SWE-ABS tests, 51 patches are wrong and 39 correct; every author checked all 90 labels. Neither guess held in full. Effort helped only up to a point: from low to high, every Claude model accepted fewer wrong patches, yet Claude Opus 5.5 at high effort still accepted 41% of them, high was not shown better than medium, and max caught no more than high. Medium cost about 20% less than high, short of the preregistered 30%, and narrowly failed the preregistered test of being as good as high. Model families differ more in tendency than in rank. Claude reviewers are lenient but precise; Gemini and GPT are strict but trigger-happy: Gemini 4 Neon at high effort accepted only 10% of the wrong patches but rejected 33% of the correct ones. No setting was a reliable gate. For 26 wrong patches the issue may not require what the failing test checks, and a little over half of the gains from effort and from stricter families lie there, about their share of the wrong patches."*
- **Published.** The narration names neither the paper nor the setup, and it blurs which model and setting the 10% and 33% belong to.

## 05 · 8:15 · The same abstract, zoomed

- File: `05-08m15-neon-high-effort-10-and-33-percent.png` · [8:15](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=495s)
- A zoom on the highlighted sentence of still 04 (*"Gemini 4 Neon at high effort accepted only 10% of the wrong patches but rejected 33% of the correct ones"*), with the page's edges cut off.
- **Not published**: still 04 shows the whole abstract at a readable size.

## 06 · 8:29 · Citation Checker guidance and performance

- File: `06-08m29-citation-checker-guidance.png` · [8:29](https://www.youtube.com/watch?v=86Aa8KxxnAY&t=509s)
- Google's Citation Checker page. The Citation Check Viewer *"highlights claims and references on the manuscript PDF and surfaces verbatim evidence to support the classification."* Reference Existence: Major and Minor inconsistency. Claim Entailment: 'Inconclusive' claims; full texts must be open access or uploaded.
- *"Human-agent collaboration is key to effective use of the audit. Verifying whether a nuanced claim is genuinely supported by a cited reference is often a fuzzy task that requires domain judgment. … Rather than replacing human judgment, our goal is to help researchers work alongside the agent …"*
- Performance: *"we sampled 17 papers (8 problematic flagged by GPTZero and 9 published ICLR 2026 controls) containing 969 total references (74 problematic + 895 valid). Using Gemini 4 Argon, our Citation Checker achieves 90.2% (± 0.7%) precision and 70.1% (± 1.8%) recall."*
- **Published.** The narration reads the human-judgment caveat; the evaluation set and its precision and recall are on screen only.
