---
type: entity
kind: person
aliases: ["Peter Steinberger", "P. Steinberger", "Steinberger", "steipete"]
tags: [peter-steinberger, openclaw, clawdbot, agent-harness, loop-engineering, agentic-engineering, open-source]
confidence: 0.8
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 3
---

# Peter Steinberger

Creator of **OpenClaw** — the always-on persistent agent the wiki has tracked since [[2026-02-03-loukides-radar-trends-february-2026|February 2026]], originally released as *Clawdbot* in November 2025, and characterised by [[Andrej Karpathy]] (via [[2026-03-03-loukides-radar-trends-march-2026|Loukides, March 2026]]) as *"the next layer on top of AI agents."* Promoted to an entity page on second named mention per the CLAUDE.md cross-page-presence rule. Since December 2026 the wiki also holds a first-person source: [[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|his AI@GSB conversation at Stanford GSB]]. He joined [[OpenAI]] earlier in 2026 to work on personal agents and supports OpenClaw on the side as a foundation; before that he led a document-technology company for about 13 years (host's introduction).

## Where the wiki has him on record

- [[2026-05-11-karten-zhang-continual-harness-online-adaptation]] — cited as **reference [19]** in Karten et al.'s *Continual Harness* paper, with the concrete project link (`github.com/psteinb/openclaw`, originally Clawdbot, November 2025). This is the wiki's first mention of him by name and the reason the academic harness literature treats OpenClaw as a citable artifact rather than a hobby project.
- [[2026-09-02-github-podcast-demystifying-ai-terms-loop-engineering-squads-harness|The GitHub Podcast, S02E02]] — named as one of two people whose public framing drove the *loop engineering* discussion: *"Peter Steinberger, who created OpenClaw, also said the same thing. He was just like, stop prompting your agents, you should be designing loops instead."* The hosts describe the tweet as having reached roughly **8 million views**, and offer that reach — not any technical argument — as the reason the term entered general circulation.
- [[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|AI@GSB, Stanford GSB (16 Nov 2026, published 8 Dec 2026)]] — first-person: an 81-minute conversation, feedback on three student demos, and audience Q&A. See the section below.

## Why he matters for the wiki's argument

Steinberger is the wiki's cleanest instance of a **vocabulary-propagation vector that is neither a vendor nor a researcher**. The corpus's account of how *harness* entered the language runs through two labs ([[2026-02-11-lopopolo-codex-harness-engineering|OpenAI Codex]] and [[2026-03-10-trivedy-langchain-anatomy-of-an-agent-harness|LangChain]]) and one popularising engineer ([[Addy Osmani]]). *Loop engineering* took a different route: an independent developer's viral post, which two Google Cloud advocates ([[2026-08-25-thurium-wang-google-cloud-four-ways-loop-engineering-fails|Thurium & Wang]]) and three GitHub advocates then had to define after the fact. The reach came before the definition, which is exactly the sequence the GitHub episode complains about.

His artifact matters on a second axis too: OpenClaw is the corpus's recurring worked example of a **persistent, always-on agent** — the reset-free regime [[concepts/agent-harness|agent-harness]] treats as structurally, not merely conveniently, different from session-scoped agents.

## In his own words: AI@GSB, November 2026 (added 2026-12-12)

The [[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|AI@GSB conversation]] puts on record what the wiki had only through others. He works on OpenAI's agent *Dots* and bets on one agent for many tasks over swarms of bots. He gives agents full access, calling prompt injection *"literally I would say to 99.9% solved"* with top-tier models, and relies on a second model (*Guardian*) to check risky actions; the wiki's security sources dispute the first claim. He says *"coding is more or less done"* at OpenAI, where about 30% of PRs now merge automatically. On OpenClaw: it *"was always meant for a very technical audience"*; the hype *"was really bad for the project"*; its second phase is an agent a whole team shares; and *"the biggest lesson I probably learned is that reliability is the product,"* so products for most people must be hosted. He does not use the *"design loops"* phrase the GitHub Podcast attributes to him; the nearest is his *"third generation"* of agent use, in which *"you give agents high-level goals and let them orchestrate."*

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(file.content, "Steinberger")
SORT file.name ASC
```

## Open questions

- **The "design loops" post itself.** A first-person source now exists ([[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|AI@GSB]]), but it does not contain the phrase the GitHub Podcast attributes to him. The viral post, or an OpenClaw design write-up, would still be the better anchor for that claim.
- **OpenClaw has no entity page.** It is named in about **thirty** source pages (29 before the 2026-12-12 ingest, by grep for openclaw or clawdbot in `wiki/sources/`) and has been the subject of a monthly-digest headline twice; it is the largest un-promoted entity the wiki currently carries. Promoting it needs a survey across those sources rather than a side-effect of this ingest.
- **The second name in the podcast's attribution is unresolved.** The GitHub hosts credit the same framing to a second person whose name the ASR renders *"Baris Turnier"* and whose pronunciation the speaker herself flags as a guess. Deliberately not matched to any person; see that source's *Loose ends*.
