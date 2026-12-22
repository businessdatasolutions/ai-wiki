---
type: entity
kind: organization
aliases: ["Hoover Institution", "Hoover Institution at Stanford University", "HooverInstitution", "HooverInst"]
tags: [hoover-institution, stanford-university, think-tank, econtalk, russ-roberts, podcast, youtube-channel, economics]
confidence: 0.8
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 2
relationships:
  - type: published-by
    target: 2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai
    via: "EconTalk: Russ Roberts with Ethan Mollick on Coexistence, the jagged frontier, delegation as management, the bitter lesson, vibe coding and AI governance (recorded 30 November, published 21 December 2026)"
  - type: published-by
    target: 2026-12-14-mastroianni-econtalk-desire-ai-future-of-work
    via: "EconTalk: Russ Roberts with Adam Mastroianni on the lump of labor fallacy as a 'finite desires fallacy' and why AI displacement forecasts deserve a steep discount (recorded 18 November, published 14 December 2026)"
---

# Hoover Institution

A public policy research institution at Stanford University. The wiki knows it as the YouTube channel (`@HooverInstitution`) that publishes video of **EconTalk**, the long-running economics interview podcast hosted by **Russ Roberts**; audio episodes are at econtalk.org. The channel's footer places it at Stanford: *"© 2026 by the Board of Trustees of Leland Stanford Junior University"*, with the disclaimer that the views expressed *"do not necessarily reflect the opinions of the Hoover Institution or Stanford University."* Promoted to an entity on its second source appearance, both in the December 2026 batch.

## Coverage so far

Both sources are EconTalk episodes about AI and work, recorded twelve days apart with the same host:

- [[2026-12-14-mastroianni-econtalk-desire-ai-future-of-work|"Desire, AI, and the Future of Work"]] (Dec 2026), with psychologist Adam Mastroianni: the lump of labor fallacy as a *"finite desires fallacy"*, offshoring and radiologists as forecasts that did not come true, and why *"this time is different"* carries a debt. The labour-economics side of [[ai-employment-effects]].
- [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|"The Bittersweet Lesson of AI"]] (Dec 2026), with [[Ethan Mollick]]: the [[jagged-frontier]] two years on, delegating to agents as management, the [[bitter-lesson]] applied to agent swarms, [[vibe-coding]] and governance.

## Source-quality notes

- **Format.** Long two-person video conversations (about an hour each), YouTube category *News & Politics*, auto-generated captions only. Episodes are recorded three to four weeks before they are published.
- **The host's stance.** Roberts describes himself as *"a big friend of free markets and of capitalism generally"* and as a heavy, enthusiastic Claude user. Both episodes lean towards AI optimism and against displacement alarm; the opposing case is steelmanned by the guests rather than argued by a guest who holds it.
- **Numbers from the host.** Roberts brings many of the figures himself and sometimes flags their weakness: in the Mastroianni episode he says he took women's employment figures from Claude and *"didn't check it carefully."*

## Host

Russ Roberts is not given an entity page yet. He is the host of both episodes, not their `author:` (the channel is), and the wiki's precedent for a host with two appearances is to keep them on the Dangling line until a third (Katty Kay on [[BBC]]). Promote him if a third EconTalk source arrives.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "hoover-institution")
SORT file.name ASC
```
