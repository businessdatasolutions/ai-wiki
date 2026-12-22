---
type: entity
kind: organization
aliases: ["AI Native Dev", "AI Native DevCon"]
tags: [ai-native-dev, ai-native-devcon, conference, harness-engineering, team-design]
confidence: 0.75
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 3
relationships:
  - type: authored-by
    target: 2026-06-19-lopopolo-ai-native-devcon-harness-engineering
    via: "Ryan Lopopolo's AI Native DevCon talk on harness engineering (technical-harness altitude)"
  - type: authored-by
    target: 2026-07-08-foxwell-ai-native-devcon-reinvention-of-the-dev-team
    via: "Hannah Foxwell's AI Native DevCon talk on team/organizational redesign (team-and-org altitude)"
---

# AI Native Dev

**AI Native Dev** is the YouTube channel publishing talks from **AI Native DevCon** (held June 2026), a conference focused on agentic software development practice. Promoted to a wiki entity page on 9 July 2026 on its **second source under this `author:` channel value** — the channel-as-entity promotion convention (cf. [[Lenny's Podcast]], [[DeepLearningAI]], [[Y Combinator]] / *YC Root Access*).

## AI Native DevCon (the conference)

The wiki holds two sources from the June 2026 edition, spanning two distinct altitudes on the same underlying shift:

| Source | Speaker | Altitude | Substantive contribution |
|---|---|---|---|
| [[2026-06-19-lopopolo-ai-native-devcon-harness-engineering]] | [[Ryan Lopopolo]] (OpenAI) | Technical harness layer | Named definition of harness engineering; three-phase context-delivery model; shift-right review discipline |
| [[2026-07-08-foxwell-ai-native-devcon-reinvention-of-the-dev-team]] | Hannah Foxwell | Team / organizational layer | Team-ratio experiments, forward-deployed/product-engineer role patterns, minimum-viable-human for sustainable on-call, code-review discipline shift |

Together these give the wiki its first two-source view of a single AI-engineering conference across both the *how agents execute* and *how humans reorganize around them* layers — a useful structural pairing distinct from [[DeepLearningAI]]'s AI Dev 26 (educator/keynote-plus-practitioner-track altitude) or [[Y Combinator]]'s Startup School (founder/accelerator altitude).

## The podcast, and who runs it (added 2026-12-22)

The channel also carries **The AI Native Dev**, a weekly podcast *"for developers and engineering leads at the cutting edge of AI and agentic coding,"* hosted by **Guy Podjarny** and **Simon Maple** and *"brought to you by Tessl, the package manager for Skills and Context"* (producer Tom Dowler). Tessl also hosts monthly meetups at its London office. The episode's ad gives the conference's run: a sold-out first London edition in June 2026, a second New York edition in November 2026, and London again on 7–9 June 2027. Source: the intro and outro of [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|the Malte Ubl episode]] (ASR; "AI Devcon" in the transcript is read as AI Native DevCon).

So the channel is a vendor-run outlet. Read its talks and interviews as practitioner content selected and framed by a company that sells tooling for agent context.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "ai-native-devcon")
SORT file.name ASC
```

## Open questions

- **Conference scale and curation** — the wiki has no first-party data on AI Native DevCon's size, format, or how speakers are selected; useful context for calibrating how representative its two ingested talks are of the broader event.
- **Organizer identity** — *answered 2026-12-22:* the channel, podcast and conference are run by Tessl; see *The podcast, and who runs it* above.
