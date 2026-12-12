---
type: entity
kind: organization
aliases: ["CNBC International", "CNBC", "Managing Asia", "The Tech Download"]
tags: [cnbc, cnbc-international, managing-asia, business-news, broadcaster, asia]
website: "https://www.cnbc.com/world/"
confidence: 0.8
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 3
relationships:
  - type: employs
    target: Christine-Tan
    via: "anchor and presenter of Managing Asia, interviewer on the two Managing Asia sources in the wiki"
---

# CNBC International

The international business-news arm of CNBC. In this wiki it appears as the publisher (and frontmatter `author:`) of videos from its YouTube channel, two episodes of *Managing Asia*, a CEO-interview programme presented by [[Christine Tan]], and one episode of the podcast *The Tech Download*, hosted by Arjun Kharpal. Promoted to an entity on 2026-11-23, on its second source as author.

## Appears in this wiki via

- [[2026-05-14-price-dfi-retail-asia-reinventing-how-it-sells|How One of Asia's Biggest Retailers Is Reinventing the Way It Sells (May 2026)]]: Tan interviews Scott Price, CEO of DFI Retail Group, on portfolio pruning, the Yuu loyalty platform and agentic AI as a threat to the retailer's customer relationship.
- [[2026-11-20-liu-cnbc-managing-asia-foxconn-beyond-iphone|How Foxconn is moving beyond Apple's iPhone empire with AI (Nov 2026)]]: Tan interviews Young Liu, chairman of Foxconn, at Hon Hai Tech Day on AI servers, NVIDIA, no overcapacity, EVs and satellites.
- [[2026-11-30-gu-cnbc-tech-download-xpeng-ev-makers-become-ai-companies|China's EV Makers Are Becoming AI Companies (Nov 2026)]]: on *The Tech Download*, Arjun Kharpal interviews Brian Gu, president of Xpeng, on China's EV adoption, Xpeng's own Turing chip, vision-only autonomy, robotaxis and the Iron humanoid.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(author, "CNBC International")
SORT file.name DESC
```
