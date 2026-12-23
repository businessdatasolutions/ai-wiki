---
type: source
kind: video
title: "Why is AI moving so fast?"
author: ["Claude"]
publisher: "Claude (Anthropic's YouTube channel); presenter Hilary Gridley, Education, Anthropic; linked to the Claude Academy course AI capabilities and limitations"
url: "https://www.youtube.com/watch?v=a3H2yuIFMCg"
date_published: 2026-12-22
date_ingested: 2026-12-23
length: "~4:02 minutes (transcript ~35 lines + 7 stills; human-written English captions, no chapters)"
raw: "../../raw/videos/why-is-ai-moving-so-fast.md"
stills: "../../raw/videos/why-is-ai-moving-so-fast.stills.md"
tags: [claude, anthropic, claude-academy, hilary-gridley, ai-progress, explainer, task-reliability, compounding-error, multi-step-tasks, time-horizon, task-length, exponential-growth, linear-thinking, ai-literacy, experimentation]
relationships:
  - type: supports
    target: 2026-10-24-skidmore-cloudflare-connect-build-not-buy
    via: "the length of software task an AI system completes, charted over time in minutes and hours; this video shows Claude at about 4 minutes (2024), 1 hour (early 2025) and nearly 5 hours (late 2025), Skidmore's slide shows METR's Time Horizon 1.1 from GPT-4 at 4 minutes to Claude Opus 4.6 at 12 hours"
    confidence: 0.65
  - type: supports
    target: 2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age
    via: "the length of task AI can complete; both put a threshold of about five hours in autumn 2025 (this video: 'by late 2025, nearly five hours'; McKinsey: about five hours crossed 'last autumn', about 10 hours 'this year'), and neither names its source"
    confidence: 0.6
  - type: supports
    target: 2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai
    via: "the length of task AI completes at 50% success, tracked over time: this video from about 4 minutes (early 2024) to nearly 5 hours (late 2025) for Claude; Mollick, citing METR, from about 4 minutes for GPT-4 to 17 hours by April 2026"
    confidence: 0.6
  - type: supports
    target: 2026-09-17-rashad-pydata-production-ready-agentic-harness
    via: "per-step success rates multiply over a multi-step task: this video's 100 links at 95% almost never finish, at 99.9% nine times in ten; the audience example in Rashad's Q&A has a 96%-accurate step seven layers deep giving about 75%"
    confidence: 0.6
---

# Gridley (Claude) — why is AI moving so fast?

> Why does AI seem to be moving so fast? Hilary from Anthropic explains why AI progress feels sudden, and why each step forward has been bigger than the last.
>
> Almost any useful task is a chain of small steps, and it only succeeds if every step holds. So a small gain in reliability can suddenly unlock work AI couldn't do before. In early 2024, the edge of what Claude could do was software tasks that take a skilled person about four minutes. By late 2025, it was nearly five hours.
>
> Learn more in our course, AI capabilities and limitations: https://academy.claude.com/courses/ai-capabilities-and-limitations
>
> (The channel's description.)

## TL;DR

A four-minute studio explainer on the **Claude** channel, published 22 December 2026, presented by **Hilary Gridley** (on-screen caption: *"Education, Anthropic"*; she introduces herself only as Hilary). It closes on a [[Anthropic]] Claude Academy card and points to the course *AI capabilities and limitations*. It gives two reasons why AI progress *"feels so sudden"* and two pieces of advice.

1. **Tasks are chains.** *"Almost any useful task is like a chain... the whole task is only successful if every link successfully holds."* A 100-link task at 95% per link *"would almost never finish"*; at 99.9% per link it finishes *"nine times out of 10."* So a small gain in per-step reliability can make a task that never worked suddenly work. The worked example is a team searching for a battery material, a loop of *"read the research, pick a material, run a simulation, check the result"* run *"thousands of times"*: the chain breaks with the first AI and again with a better model, and with the next model *"the whole chain holds."*
2. **The steps keep getting bigger.** *"One way outside researchers track that"* is to give AI systems software tasks of different lengths and find *"the longest tasks the AI gets right about as often as it gets wrong."* For Claude that edge was about **4 minutes in early 2024, about an hour a year later, and nearly 5 hours by late 2025**: *"The first step added less than an hour. The second added nearly four hours."*
3. **Linear intuition.** Thirty one-metre steps take you down the street; thirty steps that each double take you *"to the moon and back. I checked that three times, because I didn't believe it either."* The graphics draw both walks on the same 30-metre axis: the doubling walker reaches the end of the ordinary walk with its fifth step (stills 4 to 6 in the [visual canon](#visual-canon)).
4. **Advice.** *"If AI couldn't do something the last time you tried, don't assume it still can't."* And because AI *"will continue to change,"* *"adaptability and comfort with change are important... I recommend keeping an experimental mindset."* The on-screen card condenses this to *"Expect AI to get better"* and *"Keep experimenting."*

## The numbers, checked

The video gives figures without sources. The wiki's own checks:

| Claim in the video | Check | Result |
| --- | --- | --- |
| 100 links at 95% each: the AI *"would almost never finish"* | 0.95¹⁰⁰ | **0.6%**, about 6 in 1,000. Holds. |
| 100 links at 99.9% each: *"nine times out of 10"* | 0.999¹⁰⁰ | **90.5%**. Holds. |
| 30 doubling steps take you *"to the moon and back"* | The still at 2:54 sets the first step at 1 metre. 2³⁰ − 1 m ≈ **1.07 million km**; Earth–Moon round trip ≈ 768,800 km (2 × 384,400). | Holds, with room to spare: about 1.4 round trips. The Step 30 still (3:06) draws it that way: after the round trip a third arrow sets out from Earth again. |
| The edge for Claude: ~4 min (early 2024), ~1 h (a year later), nearly 5 h (late 2025) | Not checkable from the video. The researchers, the task set, the success threshold and the Claude models are not named; the chart (2:34) has no source line. | The measure described, the task length at which the model succeeds about half the time, is the 50% time horizon that [[METR]] publishes. That the figures are METR's is the wiki's inference, not the video's statement. |

The chain graphics illustrate rather than compute: the drawn chains have about 49 links, not 100 (see the [manifest](../../raw/videos/why-is-ai-moving-so-fast.stills.md)).

**The latest data point is a year old.** The video was published in December 2026 and its chart stops at late 2025. Other pages in this wiki record later time-horizon figures: [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore's slide]] (Claude Opus 4.6 at 12 hours on METR's Time Horizon 1.1, later models *"not measured"*), the [[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|CS329Z lecture]] (Opus 4.6 just under 16 hours), [[2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age|McKinsey's CEO agenda]] (*"about 10 hours"* this year, unsourced) and [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk]] (17 hours by April 2026, citing METR, *"and then we lost track"*).

## Visual canon

Seven stills, hand-picked from 2-second contact sheets because the Gemini scan could not run, then read at 1080p. Stills 5 and 6 were added on 2026-12-23 after review. The first selection kept only the ordinary walk (still 4), which missed the comparison the sequence is built on. Both were cut from a 10-frames-per-second pass over 2:58 and 3:06. Title cards, the presenter's name caption and the end card are in the [manifest](../../raw/videos/why-is-ai-moving-so-fast.stills.md), with two candidates that were checked and not published.

### 1 · Nine headlines of new AI abilities

![[assets/2026-12-22-gridley-claude-why-is-ai-moving-so-fast/01-00m10-nine-headlines-of-new-ai-abilities.webp|Nine headline cards about new AI abilities beside the presenter]]

*Still at [0:10](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=10s) from Claude, "Why is AI moving so fast?".*

In order of appearance (three are partly covered in this frame; their text was read on earlier frames):
- AI plans a rover's drive on Mars
- AI writes code for hours on its own
- AI solves olympiad-level math problems
- AI reads handwritten documents from centuries ago
- AI can use your computer while you step away
- AI robot beats elite table tennis players
- AI helps read a burned ancient scroll
- AI helps disprove a decades-old math idea
- AI agents haggle over real goods in a pilot

*Still vs. transcript:* the narration says only that *"every week there's news that AI is able to do something it couldn't do before."* The cards are the examples; none is dated or sourced.

### 2 · Each link right 95% of the time

![[assets/2026-12-22-gridley-claude-why-is-ai-moving-so-fast/02-00m41-each-link-right-95-percent-of-the-time.webp|Five chains, each link right 95 percent of the time, none finishes]]

*Still at [0:41](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=41s) from Claude, "Why is AI moving so fast?".*

**Each link right 95% of the time.** Five chains, each broken part-way (dark: links completed; grey: links never reached). Badge: **0 of 5 finish**.

*Still vs. transcript:* the narration gives the per-link rate; the graphic shows it as a run of five attempts, none finishing. The next graphic (not published) repeats it at 99.9% with nine of ten chains finishing, as narrated.

### 3 · Tasks AI can finish, in a skilled person's time

![[assets/2026-12-22-gridley-claude-why-is-ai-moving-so-fast/03-02m34-tasks-ai-can-finish-in-a-skilled-persons-time.webp|Bar chart, tasks AI can finish in a skilled person's time, 2024 to late 2025]]

*Still at [2:34](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=154s) from Claude, "Why is AI moving so fast?".*

**Tasks AI can finish, in a skilled person's time** (y-axis 0 to 5 hr)

| Bar | Height |
| --- | --- |
| 2024 | a sliver (the narration: about four minutes) |
| Early 2025 | 1 hour |
| Late 2025 | at the 5-hour line; the part above 1 hour is coloured as the increment |

*Still vs. transcript:* the chart labels the first bar "2024" where the narration says "early 2024", and draws the last bar at 5 hours where the narration says "nearly five hours". It names no source, no task set and no model.

### 4 · 1 meter each step

![[assets/2026-12-22-gridley-claude-why-is-ai-moving-so-fast/04-02m54-one-meter-each-step.webp|Footprints along an axis, one meter each step, thirty meters at step thirty]]

*Still at [2:54](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=174s) from Claude, "Why is AI moving so fast?".*

**1 meter each step**: footprints from 0 to **30 meters**, ending at a building. Badge: Step 30.

*Still vs. transcript:* the narration never gives the step length; the still does, which is what makes the moon claim checkable (see the table above). This is the first half of a comparison: the next two stills put the doubling walk on the same axis.

### 5 · Each step is twice as long as the one before

![[assets/2026-12-22-gridley-claude-why-is-ai-moving-so-fast/05-02m58-each-step-twice-as-long-as-the-one-before.webp|The doubling walk on the same axis, already at the thirty-meter mark]]

*Still at [2:58](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=178s) from Claude, "Why is AI moving so fast?".*

**Each step is twice as long as the one before.** The same axis as still 4, from 0 to **30 meters**. The footprints sit at about 0, 1, 3, 7 and 15 metres, then at the 30-metre mark. The arc of the next step runs off the right edge. Badge: Step 6.

*Still vs. transcript:* the narration goes straight from *"30 steps... down the street"* to *"where are you after 30 of those steps?"*. The graphic shows what lies between. On the same axis, the doubling walker covers the ordinary walk's 30 metres in five steps (1 + 2 + 4 + 8 + 16 = 31 m), and its sixth step (32 m) is longer than the whole ordinary walk. It is the narration's later line in one frame: *"The first few steps feel slow. And then suddenly, you've made a lot of progress."*

### 6 · Step 30: to the Moon and back

![[assets/2026-12-22-gridley-claude-why-is-ai-moving-so-fast/06-03m06-step-30-to-the-moon-and-back.webp|Arrows from Earth to the Moon and back, and a third arrow setting out again]]

*Still at [3:06](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=186s) from Claude, "Why is AI moving so fast?".*

Earth on the left, the Moon on the right. One arrow runs from Earth to the Moon and one from the Moon back to Earth. A third, shorter arrow leaves Earth again and ends about halfway. Badge: Step 30. Between the previous still and this one (Steps 7 to 29, 2:58 to 3:06), the picture zooms out from the street to the curve of the Earth and then into space.

*Still vs. transcript:* the narration says *"You've gone to the moon and back."* The drawing shows a little more: the third arrow starts a second trip, which is what the arithmetic gives (about 1.4 round trips; see the table above). It is not to scale: the third arrow reaches about halfway to the Moon, where the arithmetic puts the walker about four-fifths of the way. With stills 4 and 5 it shows the contrast the narration only states: 30 ordinary steps reach the end of the street, and 30 doubling steps reach the Moon and back.

### 7 · Two things to keep in mind

![[assets/2026-12-22-gridley-claude-why-is-ai-moving-so-fast/07-03m36-expect-ai-to-get-better-keep-experimenting.webp|Two bullets beside the presenter, expect AI to get better and keep experimenting]]

*Still at [3:36](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=216s) from Claude, "Why is AI moving so fast?".*

- Expect AI to get better
- Keep experimenting

*Still vs. transcript:* the video's own short form of the two pieces of advice.

## Related in this wiki

- **Task length over time.** [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare Connect)]] charts METR's Time Horizon 1.1 on a slide; [[2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age|McKinsey's CEO agenda]] quotes task lengths of about five and ten hours without a source; [[2026-04-28-anthropic-economic-index-q4-2025|Anthropic's Economic Index (Q4 2025)]] reports METR's ~2 hours for Claude Sonnet 4.5 next to its own usage-based estimate. See [[ai-benchmarks]].
- **Per-step reliability over long tasks.** In the Q&A of [[2026-09-17-rashad-pydata-production-ready-agentic-harness|Rashad's PyData talk]], a 96%-accurate step seven layers deep gives about 75% (0.96⁷ ≈ 0.75); Rashad's answer is to model each component's failure rate from runs.
- **The same channel.** [[2026-05-08-running-an-ai-native-engineering-org|Fung, "Running an AI-native engineering org"]] is an earlier talk on the Claude channel, for engineering leaders; this video is aimed at a general audience.

## Linked entities and concepts

- **Entities:** [[Anthropic]] (the channel's owner and the presenter's employer); [[METR]] (whose 50% time horizon matches the measure described; not named in the video).
- **Concepts:** [[ai-benchmarks]] (time horizons as a capability measure).
- **Dangling** (single-source mention, deferred): Hilary Gridley (presenter; not an `author:`), Claude Academy.

No `dynamic_capabilities:` tag: the video explains the pace of AI capability for a general audience and does not address how an organisation senses, seizes or transforms.

## Source quality

- **Human-written captions.** The transcript matches the channel's human-written English track word for word (655 words), so no ASR cleanup was needed.
- **A vendor explainer about its own product's progress.** Every capability figure is about Claude, given without the evaluation behind it. The arithmetic in the chain and doubling examples is correct (see the table); the time-horizon figures are unsourced in the video.
- **The headline cards are unsourced and undated.** Several echo events reported elsewhere, but the video gives no reference for any of them, and the wiki has not traced them.
- **Advice, not evidence.** The two closing recommendations are the presenter's, offered without data.

## What was ingested

The full transcript (4:02, 35 lines) and the channel description, plus 121 frames sampled every 2 seconds and 14 scene cuts, of which seven stills are published above. Stills 5 and 6 come from a second pass at 10 frames per second over 2:58 and 3:06. Not read: the Claude Academy course the description links to.
