---
type: entity
kind: organization
aliases: ["Amazon", "Amazon.com", "Amazon.com Inc"]
tags: [retail, cloud, ai-infrastructure, hyperscaler-parent, big-tech]
ticker: "AMZN"
website: "https://www.amazon.com"
confidence: 0.83
last_confirmed: "2026-12-17"
accessed_at: "2026-12-17"
source_count: 14
---

# Amazon

**Amazon.com, Inc.** is a US-headquartered retail + cloud + media conglomerate. Founded 1994 by Jeff Bezos. CEO **Andy Jassy** since July 2021 (succeeded Bezos; previously founded and led [[Amazon Web Services]] from 2003).

The wiki holds Amazon as parent of [[Amazon Web Services]] and as one of the **target firms** through which the wiki's enterprise-AI-adoption literature is operationalised. Two angles surface across the ingested sources:

## Role in the wiki

### 1. As a target firm operating-the-trap-escape ([[2025-05-06-jassy-amazon-agility-ai-strategy-changing-role-of-managers|Jassy 2025]])

Andy Jassy's May-2025 HBR IdeaCast interview is the wiki's first first-party-CEO source for Amazon. Substantive operational datapoints surfaced:

- **+15% IC-to-manager ratio target** (Q1 2025, already beaten by report date) — Amazon's flatten-management initiative.
- **No-bureaucracy email alias** mechanism — 1,000+ emails received, **375 processes changed** in response.
- **5-day return-to-office mandate** — Jassy's stated rationale: invention works better in-person (collaboration density, ad-hoc whiteboarding, cultural apprenticeship). Acknowledges the measurement difficulty (*"it's very hard to measure how well you're inventing"*).
- **Three-layer AI stack framing**: infrastructure (Trainium / SageMaker) → orchestration (Bedrock with guardrails / RAG / agentic capabilities) → applications (Q / Rufus / 1,000+ internal GenAI apps).
- **Rufus** — Amazon's GenAI shopping assistant; designed to reproduce the in-store-salesperson question-narrowing pattern.
- **Foundation model for brand-sizing comparison** — apparel use case.
- **Two-way-door vs one-way-door** decision taxonomy (Bezos-era vocabulary) — Jassy uses it as the rationale for IC-level decision-making.
- **May-2025 vibe-coding prediction**: *"the number of people who are going to be able to be software developers is going to go up exponentially. Because you're going to have these coding apps that allow you to use natural language to describe what you want to go build."* The wiki's earliest vendor-CEO articulation of the floor-raising thesis — ~12 months before [[Andrej Karpathy]] coined [[vibe-coding]].

### 2. As an exemplar in the Octopus-Organization framework ([[2026-04-28-werner-lebrun-octopus-organization|Werner & Le-Brun 2025]])

Amazon is one of the named exemplars in the Werner-Le-Brun *Octopus Organization* framework (Tin Man vs. Octopus org-design contrast). Stephen Brozovich's late-2000s Amazon-internal visual-image-search tool is cited as an organic-utility-spreads-without-mandate example. The Octopus framing reads as AWS-aligned (the authors are AWS Executives in Residence); Amazon-as-exemplar is consistent with Jassy's own *"operate like the world's largest startup"* framing of the parent firm.

## People at Amazon (listed across the wiki)

- **Andy Jassy** — CEO since 2021; founder of [[Amazon Web Services]] (2003 → CEO until 2021). Currently Dangling first-mention (per author-entity-promotion rule); promote on second-source mention.
- **Jeff Bezos** — Founder; CEO until 2021 → Executive Chair. Currently Dangling; coined the two-way-door vocabulary that Jassy continues to use.
- **Stephen Brozovich** — Amazon engineer (~2005) who built an internal visual-image-search tool that spread organically. Dangling first-mention from [[2026-04-28-werner-lebrun-octopus-organization|Werner & Le-Brun]].

## Notable AI products (Amazon-side)

- **[[Amazon Web Services]]** — wholly-owned subsidiary; cloud infrastructure; entity page separately maintained.
- **Trainium** — Amazon's custom AI training chip (Dangling).
- **SageMaker** — Amazon's model-building service (Dangling).
- **Bedrock** — Amazon's frontier-model orchestration platform with guardrails / RAG / agentic capabilities (Dangling).
- **Q** — Amazon's AI coding assistant (Dangling).
- **Rufus** — Amazon's GenAI shopping assistant (Dangling).

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "amazon")
SORT file.name ASC
```

## Open questions

- **Updated bureaucracy-reduction numbers** — Jassy's May-2025 *"1,000+ emails / 375 processes changed"* is a snapshot. Any Amazon disclosure or shareholder-letter update would let the wiki track the trap-escape velocity.
- **IC-to-manager ratio actuals** — Jassy named +15% target with Q1 2025 already-beaten; the actual delta is undisclosed.
- **Trainium economics** — Jassy's *"save a lot of money relative to what the cost has been to date"* claim is unquantified. Open primary-source target.
- **Rufus engagement metrics** — first-party data on session-conversion lift or shopping-assistant adoption rate.

## An early executive's view: slow diffusion, and discipline category by category (added 2026-10-17)

[[2026-10-15-lin-stanford-ai-club-building-in-the-ai-era|Alfred Lin (Sequoia), formerly chairman, COO and CFO of Zappos, which Amazon acquired]], at the Stanford AI Club in October 2026:

- **Diffusion.** In the 1990s he predicted that Amazon would kill Walmart. Walmart is now *"30 times larger than it was in 1997,"* and *"Amazon last year was the first year that they had more revenue than Walmart."* His explanation is the gap between what a technology makes possible and its diffusion to people.
- **Fire and ice.** Amazon made books profitable before moving to music, then each next category, until it became *"the everything store"*: discipline in one category funds the next.

## Blocking outside shopping agents (added 2026-10-18)

[[2026-10-17-roth-verge-websites-closing-doors-to-ai-agents|Roth (The Verge, Oct 2026)]]: Amazon banned Perplexity's agentic shopping feature and sued in 2025, saying it had *"repeatedly requested"* that Perplexity stop and that agents buying for customers *"should operate openly and respect service provider decisions whether or not to participate."* Perplexity said Amazon wants human eyes on its ads. A judge ordered Perplexity to stop; an appeals court overturned the order in August 2026, and Amazon has filed an amended complaint. In October 2026 Amazon said Meta's agent Muse's *"continued access"* violates its site policies; xAI's Grok, OpenAI's Dots and Instinct are reported unable to use the site as well. See [[agentic-web]].

## Buy for Me: the same move, outward (added 2026-11-07)

[[2025-10-16-weill-cisr-business-models-ai-era|MIT CISR (Oct 2025)]] cites Amazon's beta *Buy for Me* feature as an emerging example of its **Orchestrator** business model. The customer taps a button on a product page, and Amazon's agent buys the product from the brand's own website when Amazon does not sell it. Set beside the section above, Amazon runs an agent on other merchants' sites while blocking outside agents from its own. The briefing predates the lawsuit and does not discuss access.

## A non-voting stake in Anthropic (added 2026-11-16)

In [[2026-10-28-damodaran-anthropic-ipo-valuation|Aswath Damodaran's reading of Anthropic's IPO prospectus (Oct 2026)]], Amazon and Alphabet will hold non-voting Class N shares in [[Anthropic]], with a share of profits and cash flows. The S-1 itself is not in the wiki.

## Job cuts and datacenter borrowing in two newspapers (added 2026-12-17)

- [[2026-12-16-mansoor-guardian-laid-off-in-the-ai-boom-still-betting-on-tech|The Guardian (Dec 2026)]] lists Amazon first among the tech companies that *"axe jobs and invest in AI"* in 2026. The article gives no Amazon figures.
- [[2026-10-29-waterval-trouw-hoe-ai-alles-in-de-economie-verdringt|Trouw (Oct 2026)]] names Amazon with Microsoft and Meta as hyperscalers borrowing so much from investors for datacenters that the US government must offer higher interest to raise money.
