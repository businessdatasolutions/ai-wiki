---
video_id: 9oNvKMd7xJo
url: https://www.youtube.com/watch?v=9oNvKMd7xJo
transcript: raw/videos/how-anthropic-builds-software-in-2026-with-katelyn-lesse.md
stills_dir: raw/images/how-anthropic-builds-software-in-2026-with-katelyn-lesse
stills_count: 17
extractor:
  method: hand-picked (no Gemini call)
  reason: Gemini returned HTTP 402 (prepaid credits depleted)
  sampling: 664 frames at 360p, one every 10 s over 1:50:45, merged to 656 tiles and read as eleven 8x8 contact sheets; scene detection (threshold 0.3) found 419 cuts, 147 shots shorter than 10 s, so a second pass scored every frame at 1 fps (6,645 frames) for colour warmth (the studio set is warm brown, inserted graphics and the host's solo set are neutral) and for white text in the lower band (the channel's definition captions); every flagged run was read on 1-fps window sheets (0:50-1:30, 22:15-22:27, 33:44-33:53, 42:24-42:44, 1:24:16-1:24:26)
  frames: yt-dlp stream URL (<=1080p, format 616) seeked with ffmpeg, no download
acquired: '2026-12-04'
---

# Stills manifest (hand-picked)

A two-person studio podcast filmed with three cameras on a warm wooden set, with an intro, two sponsor reads (1:13–3:06 and 28:41–31:10) and an outro recorded by the host on a separate grey set. There are no slides, charts or diagrams about the episode's subject. The channel's editors add three kinds of on-screen text: **definition captions** (a term in large capitals with a one-line gloss, bottom right, 5–10 s each), **name lower-thirds**, and four full-screen inserts (a clip card for an earlier episode, a quote card, an X post and a book cover). The sponsor segments show product screens for Entire, Antithesis and turbopuffer; they were reviewed and not cut.

All 17 cuts were read at 1080p: the five full frames below marked *full frame*, the definition captions and lower-thirds as full-resolution crops of the lower band. The 1-fps scan found no insert that the 10-s grid had not already shown except the Alice Ryhl clip card (22:19–22:23), the MCP-server caption (33:46–33:51), the token-hot-path and GA captions (42:26–42:42) and the Felix Rieseberg lower-third (1:24:18–1:24:23).

Seen on the 360p sheets and not cut: the cold-open kinetic text (*"We've phased out"*, *"Why does this thing matter?"*, *"Agents will do it eventually."*, *"And I think the point is..."*, 0:21–0:56); the channel card *The Pragmatic Engineer, presented by turbopuffer* (0:56–1:03); the topic cards *How a small team rewrote Anthropic's whole API layer from Python to Rust in five months' time*, *Why Anthropic stopped doing coding interviews, and what has replaced them*, *Katelyn's advice to engineers who feel like they have an identity crisis because they no longer write code by hand* (1:14–1:29); biographical glosses **Betterment** (*robo-advisor for investing and retirement savings*, 3:44), **Stripe Capital** (*Stripe's lending business*, 6:12) and **Michael Hartl** (*author of the Ruby on Rails Tutorial*, 37:53); the *Project Hail Mary* cover by Andy Weir (1:47:31); a closing name card (1:48:14) and the channel's subscribe screen (1:50:33).

## 01 · 1:11 · Title card: Katelyn Lesse
- File: `01-01m11-title-card-katelyn-lesse.png` · [1:11](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=71s) · *full frame*
- **Katelyn Lesse** / HEAD ENGINEER / FOR CLAUDE PLATFORM AT ANTHROPIC / HER TEAM OWNS THE API THAT SERVES / EVERY SINGLE TOKEN COMING FROM CLAUDE / POWERS THE INFRASTRUCTURE / BEHIND CLAUDE CODE AND CLAUDE DESKTOP. Built up line by line from 1:04; this is the full state. **Not published:** the host says the same words at 1:00–1:09. Used to correct the ASR's *"Caitlyn"*, *"cloud"* and *"entropic"*.

## 02 · 3:23 · Lower-third: Katelyn Lesse
- File: `02-03m23-lower-third-katelyn-lesse.png` · [3:23](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=203s)
- **KATELYN LESSE** / HEAD OF ENGINEERING FOR CLAUDE PLATFORM. **Not published:** name only. The title card says *Head Engineer*, this caption *Head of Engineering*, the description *"leads platform engineering"*.

## 03 · 8:31 · Definition: Messages API
- File: `03-08m31-gloss-messages-api.png` · [8:31](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=511s)
- **MESSAGES API** / ANTHROPIC'S CORE API. EVERY CLAUDE APP AND EVERY API CUSTOMER GOES THROUGH IT. **Not published:** Lesse says it at 8:17–8:26 (*"every token that Claude serves runs through the messages API"*).

## 04 · 18:07 · Definition: borrow checker
- File: `04-18m07-gloss-borrow-checker.png` · [18:07](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1087s)
- **BORROW CHECKER** / RUST'S COMPILE-TIME CHECK OF OWNERSHIP AND LIFETIMES, WHICH GIVES MEMORY SAFETY WITHOUT A GARBAGE COLLECTOR. **Not published:** a general definition of a Rust feature.

## 05 · 22:21 · Clip card: Alice Ryhl, "Why Rust is different"
- File: `05-22m21-clip-card-alice-ryhl-why-rust-is-different.png` · [22:21](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1341s) · *full frame*
- **Why Rust is different** / Rust for Android team at Google, Rust language team advisor / — ALICE RYHL, with her photo. On screen 22:19–22:23 while the host cites his earlier guest. **Not published:** navigation to another episode. Used to correct the ASR's *"Alice Alice real"*.

## 06 · 24:42 · Definition: shadow traffic
- File: `06-24m42-gloss-shadow-traffic.png` · [24:42](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1482s)
- **SHADOW TRAFFIC** / LIVE REQUESTS ALSO RUN THROUGH THE NEW SYSTEM; OUTPUTS ARE COMPARED, NEVER SERVED. **Not published:** Lesse describes the method in more detail at 24:16–27:26; the gloss is transcribed on the source page.

## 07 · 33:48 · Definition: MCP server
- File: `07-33m48-gloss-mcp-server.png` · [33:48](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2028s)
- **MCP (MODEL CONTEXT PROTOCOL) SERVER** / STANDARDIZED BRIDGE THAT LETS AI AGENTS SAFELY READ DATA AND RUN TOOLS ON EXTERNAL SYSTEMS. **Not published:** a general definition.

## 08 · 42:28 · Definition: token hot path
- File: `08-42m28-gloss-token-hot-path.png` · [42:28](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2548s)
- **TOKEN HOT PATH** / THE CORE REQUEST PATH, FROM THE API DOWN TO INFERENCE AND BACK. **Not published:** glosses Lesse's term; transcribed on the source page.

## 09 · 42:39 · Definition: general availability
- File: `09-42m39-gloss-general-availability.png` · [42:39](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2559s)
- **GENERAL AVAILABILITY (GA)** / RELEASE STAGE, WHERE SOFTWARE IS STABLE. **Not published:** a general definition.

## 10 · 54:33 · Definition: two-pizza team
- File: `10-54m33-gloss-two-pizza-team.png` · [54:33](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3273s)
- **TWO-PIZZA TEAM** / A TEAM SMALL ENOUGH TO BE FED BY TWO PIZZAS (~5–10 PEOPLE), CONCEPT POPULARIZED BY AMAZON. **Not published:** Lesse gives the size herself (*"five 10 people"*, 54:27–54:34).

## 11 · 1:10:55 · Definition: prompt caching
- File: `11-70m55-gloss-prompt-caching.png` · [1:10:55](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4255s)
- **PROMPT CACHING** / REUSING AN ALREADY-PROCESSED PROMPT PREFIX, FOR LOWER COST AND LATENCY. **Not published:** a general definition; Lesse states the cost and latency benefit at 1:10:50.

## 12 · 1:19:17 · Definition: Scion
- File: `12-79m17-gloss-scion-version-control.png` · [1:19:17](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4757s) · *full frame*
- **SCION** / ANTHROPIC'S IN-HOUSE VERSION CONTROL SYSTEM, BUILT TO REPLACE GIT FOR ITS MONOREPO. Wide two-shot of host and guest; caption bottom right, on screen 1:19:14–1:19:20. **Published.** The narration names Scion only as *"the new source control"* that a developer-acceleration team built (ASR: *"Scion that we talked about recently"*). The caption adds that it replaces Git and that it serves a monorepo.

## 13 · 1:24:20 · Lower-third: Felix Rieseberg
- File: `13-84m20-lower-third-felix-rieseberg.png` · [1:24:20](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5060s)
- **FELIX RIESEBERG** / MEMBER OF TECHNICAL STAFF AT ANTHROPIC. **Not published:** name only. Used to correct the ASR's *"Felix Reeseburg"*.

## 14 · 1:33:38 · Quote card: Lesse on the identity crisis
- File: `14-93m38-quote-card-lesse-identity-crisis.png` · [1:33:38](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5618s) · *full frame*
- In quotation marks: THIS IS FOR THE ENGINEERS FEELING AN IDENTITY CRISIS BECAUSE THEY THINK THEIR KNOWLEDGE AND SKILLS WON'T BE IMPORTANT EVEN THOUGH YOUR SKILLS CAN BE THE DIFFERENCE IN WHETHER OR NOT THESE COMPLEX PROBLEMS WILL BE TACKLED. On screen 1:33:33–1:33:42. **Not published:** the host reads it aloud (1:33:29–1:33:43); the card corrects the ASR's *"compass problems"* to *"complex problems"*. No source or date for Lesse's writing is shown.

## 15 · 1:38:01 · X post by Thariq (@trq212)
- File: `15-98m01-post-thariq-technical-people-are-sad.png` · [1:38:01](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5881s) · *full frame*
- **Thariq** (verified) **@trq212**: *"very weird thing happening rn / technical people are sad, they think their skills are now useless / non-technical people are desperately wishing they were more technical so they could use agents better"*. 4:39 PM · Oct 28, 2026 · 1.9M Views; 1.5K replies, 3K reposts, 36K likes, 5.1K bookmarks. On screen 1:37:57–1:38:06. **Not published:** the host reads the post word for word, and the screenshot carries a personal photo; the author, handle, date and view count are recorded on the source page instead. Used to correct the ASR's *"Tutaric"*.

## 16 · 1:44:02 · Definition: MCP, created on Lesse's team
- File: `16-104m02-gloss-mcp-created-on-lesse-team.png` · [1:44:02](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6242s)
- **MCP (MODEL CONTEXT PROTOCOL)** / CREATED BY ENGINEERS ON KATELYN'S TEAM AT ANTHROPIC. **Not published:** Lesse says it at 1:43:52 (*"a few of the engineers on my team created MCP"*).

## 17 · 1:44:12 · Definition: Model Hardware Standard
- File: `17-104m12-gloss-model-hardware-standard.png` · [1:44:12](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=6252s)
- **MODEL HARDWARE STANDARD (MHS)** / A PROPOSED STANDARD FOR AGENTS TO WORK WITH LAB EQUIPMENT AND ROBOTICS. **Not published:** Lesse says the same at 1:44:04–1:44:19; the caption confirms the ASR's *"MHS, the uh model hardware standard"* and adds the word *proposed*.
