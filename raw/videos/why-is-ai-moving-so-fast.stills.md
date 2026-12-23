---
video_id: a3H2yuIFMCg
url: https://www.youtube.com/watch?v=a3H2yuIFMCg
transcript: raw/videos/why-is-ai-moving-so-fast.md
stills_dir: raw/images/why-is-ai-moving-so-fast
stills_count: 7
extractor:
  method: hand-picked (no Gemini call)
  reason: extract_stills.py returned HTTP 402 from Gemini (prepayment credits depleted), so the Find step was done by hand
  sampling: 121 frames from a 360p copy, one every 2 s, read as 6x5 contact sheets; plus ffmpeg scene detection (threshold 0.2, 14 cuts) because this is an edited explainer with short graphics. Second pass (stills 05 and 06) 2:54-3:08 at 2 fps, then 2:57.9-2:58.6 and 3:06.0-3:06.9 at 10 fps, all from the 1080p stream
  frames: yt-dlp stream URL (<=1080p) seeked with ffmpeg, no download of the full-resolution video
acquired: '2026-12-23'
revised: '2026-12-23'
---

# Stills manifest (hand-picked)

The video is a 4-minute studio explainer with animated graphics between shots of the presenter. Each candidate was chosen from the contact sheets and then read at 1920x1080. Animated graphics were cut at their last complete state.

**Revision (2026-12-23).** Review found that the first selection published only the ordinary walk (04) and so missed the point of the sequence: the comparison with the doubling walk on the same axis. Stills 05 (2:58, Step 6) and 06 (3:06, Step 30) were added, and the former 05 (3:36) was renumbered 07. The doubling sequence runs from 2:55 to 3:06.9, about half a second per step.

## 01 · 0:10 · Nine headlines of new AI abilities
- File: `01-00m10-nine-headlines-of-new-ai-abilities.png` · [0:10](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=10s)
- Cards pile up beside the presenter while she says "every week there's news that AI is able to do something it couldn't do before". In the final frame three cards are partly covered; their full text was read on frames at 6.5, 7.5, 8.3 and 9.0 s. In order of appearance: "AI plans a rover's drive on Mars"; "AI writes code for hours on its own"; "AI solves olympiad-level math problems"; "AI reads handwritten documents from centuries ago"; "AI can use your computer while you step away"; "AI robot beats elite table tennis players"; "AI helps read a burned ancient scroll"; "AI helps disprove a decades-old math idea"; "AI agents haggle over real goods in a pilot". **Published.**

## 02 · 0:41 · Each link right 95% of the time
- File: `02-00m41-each-link-right-95-percent-of-the-time.png` · [0:41](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=41s)
- Five chains; each breaks part-way (dark links completed, grey links never reached). Badge: "0 of 5 finish". The drawn chains are shorter than the narrated 100 links (a full chain in the next graphic has about 49 links), so the picture illustrates the idea rather than the arithmetic. **Published.**

## – · 0:50 · Each link right 99.9% of the time
- File: not kept (cut at 0:50.5 for checking)
- Ten chains of about 49 links; nine finish (green), one breaks about two-thirds of the way. The "9 of 10 finish" badge appears just after this frame. The narration says "nine times out of 10". **Not published**: the narration says the same.

## – · 1:11 · The battery search loop
- File: not cut (read on the contact sheet)
- "Read the research → Pick a material → Run a simulation → Check the result", drawn as a loop around a battery icon; then "AI model", "Better AI model" and "New model" labels with the chain breaking twice and holding the third time. **Not published**: the narration lists the same steps word for word.

## 03 · 2:34 · Tasks AI can finish, in a skilled person's time
- File: `03-02m34-tasks-ai-can-finish-in-a-skilled-persons-time.png` · [2:34](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=154s)
- Bar chart, y-axis 0 to "5 hr" in 1-hour steps. Bars: "2024" (a sliver, about 4 minutes), "Early 2025" (1 hour), "Late 2025" (reaching the 5-hour line). In this final build state the part of the Late 2025 bar above 1 hour is coloured orange: the increment. An earlier build state (2:31) colours the Early 2025 bar pink instead. No source is named on the chart. **Published.**

## 04 · 2:54 · 1 meter each step
- File: `04-02m54-one-meter-each-step.png` · [2:54](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=174s)
- "1 meter each step": footprints on an axis from 0 to "30 meters", ending at a building; badge "Step 30". The narration says "30 steps... down the street" but never gives the step length. **Published.**

## 05 · 2:58 · Each step is twice as long as the one before
- File: `05-02m58-each-step-twice-as-long-as-the-one-before.png` · [2:58](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=178s) (frame at 2:58.3)
- "Each step is twice as long as the one before", on the same 0 to "30 meters" axis as 04. Footprints at about 0, 1, 3, 7 and 15 m, then at the 30-metre mark (measured against the axis ticks: 39 px per metre at 1080p); the arc of the next step leaves the right edge. Badge "Step 6". The badge turns from "Step 5" to "Step 6" at about 2:58.3, when the walker lands at 30 m; from 2:58.5 the axis starts to zoom out. **Published**: the narration never shows the two walks side by side. Five doubling steps (1 + 2 + 4 + 8 + 16 = 31 m) cover the 30 m of the ordinary walk. (Added in the revision; the first pass had not listed it as a candidate.)

## 06 · 3:06 · Step 30, to the moon and back
- File: `06-03m06-step-30-to-the-moon-and-back.png` · [3:06](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=186s) (frame at 3:06.5)
- Steps 7 to 29 (2:58.5 to 3:05.5) zoom out from the street to the curve of the Earth and into space. Final state: Earth left, Moon right; an arrow from Earth to the Moon, one from the Moon back to Earth, and a third, shorter arrow leaving Earth again and ending about halfway (48% of the Earth-Moon distance in the drawing). Badge "Step 30". From 3:06.7 the cut to the presenter shows at the bottom edge. **Published** (first marked not published because the narration says "You've gone to the moon and back"): the drawing shows more than one round trip, as the arithmetic gives (2^30 - 1 m ≈ 1.07 million km, about 1.4 round trips), and with 04 and 05 it carries the comparison.

## 07 · 3:36 · Two things to keep in mind
- File: `07-03m36-expect-ai-to-get-better-keep-experimenting.png` · [3:36](https://www.youtube.com/watch?v=a3H2yuIFMCg&t=216s) (renumbered from 05 in the revision)
- Bullets beside the presenter: "Expect AI to get better" and "Keep experimenting". The narration gives the longer forms ("if AI couldn't do something the last time you tried, don't assume it still can't"; "keeping an experimental mindset"). **Published**: the video's own condensed wording.

## Dropped at the contact-sheet stage
- 0:11–0:13 title card "Why does AI progress feel so sudden?" and 3:41–3:43 "Why is AI moving so fast?" (navigation).
- 0:15–0:19 name caption "Hilary Gridley / Education, Anthropic" (recorded in the transcript's `notes:`).
- 3:55–4:01 end card "Claude Academy · claude.com/learn".
