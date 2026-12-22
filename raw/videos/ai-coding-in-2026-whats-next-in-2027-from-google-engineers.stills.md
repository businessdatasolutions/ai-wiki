---
video_id: osjUnYNjDwE
url: https://www.youtube.com/watch?v=osjUnYNjDwE
transcript: raw/videos/ai-coding-in-2026-whats-next-in-2027-from-google-engineers.md
stills_dir: raw/images/ai-coding-in-2026-whats-next-in-2027-from-google-engineers
stills_count: 10
extractor:
  method: hand-picked (no Gemini call)
  reason: no Gemini credential on this machine (no GEMINI_API_KEY, no repo .env), so extract_stills.py could not run
  sampling: edited show with inserted slides and post cards, so a 2 s pass over the whole video (360p, repeats merged, 14 contact sheets of 4x5); the sheet labels ran about 1 s early, so each cut was placed 1-5 s after its label, inside the display window
  frames: yt-dlp stream URL (<=1080p, H.264) seeked with ffmpeg, no download
acquired: '2026-12-22'
---

# Stills manifest (hand-picked)

Every still below was viewed at full resolution and the readings were checked against the pixels. The show narrates most of its slides, but three graphics carry figures the narration leaves out or states differently: a benchmark table shown for a few seconds at 0:40, Sundar Pichai's post, and the release timeline.

Seen on the sheets and not cut: title cards (Antigravity's first year, No Slop Manifesto, Top 5 changes in mobile AI coding, Gemini agent, @mention a mini), Nano Banana 3 demo images, the "We are past takeoff" curve, the "5 ways to run more than one agent" list (narrated in full), quote cards from the manifesto (read aloud), and the mobile diagrams (cloud models via a custom backend, Firebase AI Logic, on-device models, Hybrid AI, Customize your coding agent, agent swarms), all of which the narration describes.

## 01 · 0:42 · Benchmark table: Gemini 4 Neon, Claude Opus 5.5, GPT-6.2 Sol

- File: `01-00m42-gemini-4-neon-benchmark-table.png` · [0:42](https://www.youtube.com/watch?v=osjUnYNjDwE&t=42s)
- Table, Neon's column outlined and shaded where it leads; grey cells mark the leader where Neon does not lead.

  | Group | Benchmark | Measure | Gemini 4 Neon | Claude Opus 5.5 | GPT-6.2 Sol |
  | --- | --- | --- | ---: | ---: | ---: |
  | Capability indices | AA Index v5.0.1 | | 61 | 59 | 57 |
  | | Vals Index v2.2 | | 70.9% | 70.1% | 66.1% |
  | Agentic coding | CursorBench 4.1 | Score | 65.4% | 58.1% | — |
  | | Terminal-bench 4.1 | Cheating adjusted accuracy | 65.2% | 65.8% | 61.5% |
  | | FrontierCode 2.0 | Main score | 46.2% | 47.3% | 43.8% |
  | | SWE-sweep | Provider harness | 39.0% | 10.1% | 8.3% |
  | | SWE-sweep | Mini-SWE harness | 12.8% | 3.6% | 11.6% |
  | Knowledge work | AutomationBench | | 56.3% | 42.5% | 41.3% |
  | | Agents' Last Exam v1.1 | | 75.8% | 71.6% | 73.0% |
  | Science and math | RiemannBench | | 84.0% | 80.0% | 80.0% |
  | | Terminal-Bench-Science 0.1 | | 70.5% | 63.3% | 68.0% |
  | Reasoning | HLE-Diamond | | 71.3% | 67.9% | 64.0% |
  | Multimodal understanding | MKA | Climb WSR | 56.5% | 53.0% | 52.7% |
  | | Chartography | | 73.5% | 66.3% | 75.1% |

- **Published.** Not mentioned in the narration. It settles the harness segment's terms (*"Mini-SWE harness"* against *"Provider harness"*) and shows the rivals' rows: Claude Opus 5.5 rises from 3.6% to 10.1% in its provider's harness, GPT-6.2 Sol falls from 11.6% to 8.3%.

## 02 · 0:59 · Theo's post, "Gemini 4 Neon is an incredible model"

- File: `02-00m59-theo-post-neon.png` · [0:59](https://www.youtube.com/watch?v=osjUnYNjDwE&t=59s)
- Post by Theo - t3.gg (@theo), Nov 20: *"Gemini 4 Neon is an incredible model."* A video clip (at 32:13) of a line chart with a Pareto-line toggle and linear/log switch; legend from top: Fable 5.2, Gemini 4 Neon, Gemini 4 Carbon, Opus 5.5, GPT-6.2 Sol, Gemini 4 Hydrogen, GPT-6.1 Terra, Haiku 5.5, GPT-6 Luna. 258 replies, 407 reposts, 7.7K likes, 1.1M views.
- **Not published**: the chart has no readable axes, so it carries no figure. The view count (1.1M) matches the narration's *"over a million people saw that"*.

## 03 · 1:10 · Sundar Pichai's post on Neon's first two weeks

- File: `03-01m10-sundar-pichai-post-neon-tokens.png` · [1:10](https://www.youtube.com/watch?v=osjUnYNjDwE&t=70s)
- Post by Sundar Pichai (@sundarpichai), Dec 4: *"Seeing amazing momentum since launching Gemini 4 Neon two weeks ago. Neon crossed 100T cumulative tokens on our APIs, 50% faster than any of our prior models, and @Antigravity daily active users are now up over 60%+ and growing! / Since launching Gemini 4, Google AI Ultra paid subs have more than doubled and Gemini app usage is at all time highs. So glad so many of you are enjoying these models, thanks for the feedback, still more to come;)"* 2K replies, 2.5K reposts, 37K likes, 3.6M views.
- **Published.** The narration says *"more than 50% faster than any model launch before it"*; the post says 50% faster than any of Google's own prior models. The Antigravity and Ultra figures are on screen only.

## 04 · 4:55 · "Pick your surface"

- File: `04-04m55-pick-your-surface.png` · [4:55](https://www.youtube.com/watch?v=osjUnYNjDwE&t=295s)
- "10 surfaces, one harness". Desktop App, 15 releases in November: built-in browser, PDF viewer, background automations, plugin marketplace; Figma, Linear, Notion, Stripe, Vercel; synced with the CLI. Editor extensions, 6 editors: Eclipse, JetBrains, Visual Studio, VS Code, Xcode, Zed.
- **Not published**: the narration lists all of it, and the page already does.

## 05 · 5:46 · "Four weeks at full throttle"

- File: `05-05m46-four-weeks-at-full-throttle.png` · [5:46](https://www.youtube.com/watch?v=osjUnYNjDwE&t=346s)
- **51** releases in 30 days, across 10 surfaces. Bars: CLI 22, Desktop App 15, Editors + SDK 14. Chips: Dynamic workflows, Browser controls, Network retries, Tighter sandboxing. Timeline "28 days · one month of shipping", Oct 29 to Nov 26: "3 model releases in 3 days" (three pins), then "Gemini 4 Neon" and "Nov 18 · turns 1".
- Measured on the axis (970 px for 28 days), the three pins fall on 10, 11 and 12 November and the Neon pin on 18 November.
- **Published.** The per-surface split is on screen only, and the timeline explains the narration's *"three model releases in three consecutive days"*: three releases on 10–12 November, separate from Neon.

## 06 · 7:10 · "Models built with a mission"

- File: `06-07m10-models-built-with-a-mission.png` · [7:10](https://www.youtube.com/watch?v=osjUnYNjDwE&t=430s)
- Nov 10 · Carbon: #1 CursorBench 4.0; multi-hour migrations; under half the cost. Nov 12 · Hydrogen: 2.5× faster than previous Flash; everyday workhorse; Terminal-Bench 4.1: 57%. Nov 18 · Neon: #1 Coding Agent Index · 58.6; new daily default; dial thinking up or down.
- **Not published**: the narration states every figure, and the page's line-up table has them.

## 07 · 8:25 · "The harness triples the model"

- File: `07-08m25-the-harness-triples-the-model.png` · [8:25](https://www.youtube.com/watch?v=osjUnYNjDwE&t=505s)
- "Same model: Gemini 4 Neon". Minimal SWE wrapper 12.8% (red bar); Google Antigravity 39.0% (green bar); "3×". Footer: "Same model, different process, different results".
- **Published.** The slide the page's stills note asked for. It names the bare set-up *"Minimal SWE wrapper"*; with still 01 it shows that Antigravity is Neon's "provider harness" in the table.

## 08 · 11:33 · No AI Slop on Hacker News

- File: `08-11m33-no-ai-slop-hacker-news-comments.png` · [11:33](https://www.youtube.com/watch?v=osjUnYNjDwE&t=693s)
- Browser card, news.ycombinator.com/item?id=50488769. *"No AI Slop: A Manifesto (slopmanifesto.com)"*, 237 points by bankombinator | 140 comments. Comments: gwbas1c, *"My favorite bit: 'What shipped, who's using it, and how it's helping them matters FAR MORE than lines of code, prs merged, tokens spent…'"*; Syzygies, *"My favorite bit: 'Slop is when we put less effort into producing something than we ask the consumer to spend understanding it.'"*; courtcircuits, *"> Improving the system over patching the output / One way could be to ask the submitter to give their prompt as part of their contribution."*
- **Published.** The Hacker News reception (points, comments) is on screen only, and the commenter's quotation of the definition reads *"producing … consumer"* where the hosts say *"making … reader"*.

## 09 · 22:25 · "Top skills for Android"

- File: `09-22m25-top-skills-for-android.png` · [22:25](https://www.youtube.com/watch?v=osjUnYNjDwE&t=1345s)
- `jetpack-compose-performance`, `ios-to-android`, generate-design · Stitch, Firebase skills.
- **Not published**: matches the narration.

## 10 · 23:05 · "Top skills for iOS"

- File: `10-23m05-top-skills-for-ios.png` · [23:05](https://www.youtube.com/watch?v=osjUnYNjDwE&t=1385s)
- Official Apple skills, `swiftui-iphone-duo`, `AvdLee/SwiftUI-Agent-Skill`, `peterfriese/Stratos`, Firebase agent skills.
- **Published.** Two of the five are GitHub repositories named only on screen, one of them by the presenter, Peter Friese.
