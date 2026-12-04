---
type: entity
kind: organization
aliases: ["New York Times Events", "NYT Events", "DealBook Summit"]
tags: [new-york-times, nyt-events, dealbook, conferences, journalism]
website: "https://www.youtube.com/channel/UCtZNqEGzfQ6jO4SXWz51bRw"
confidence: 0.75
last_confirmed: "2026-12-04"
accessed_at: "2026-12-04"
source_count: 2
relationships:
  - type: published-by
    target: 2018-05-31-sinek-nyt-the-infinite-game
    via: "Simon Sinek's keynote on The Infinite Game at a New York Times event (May 2018)"
  - type: published-by
    target: 2026-11-24-nyt-dealbook-future-of-work-and-purpose
    via: "DealBook Summit round table on young people, work and purpose, moderated by Jodi Kantor (Nov 2026)"
---

# New York Times Events

The events arm of *The New York Times*, which runs conferences such as the *DealBook Summit* and publishes the talks and panels on its own YouTube channel. In this wiki it appears as the publisher (and frontmatter `author:`) of those videos. Promoted to an entity on 2026-12-04, on its second source as author.

## Appears in this wiki via

- [[2018-05-31-sinek-nyt-the-infinite-game|Simon Sinek — The Infinite Game (May 2018)]]: a 25-minute keynote that previewed Sinek's 2019 book, on finite and infinite games in business leadership.
- [[2026-11-24-nyt-dealbook-future-of-work-and-purpose|DealBook — The Future of Work and Purpose (Nov 2026)]]: an 80-minute round table moderated by Jodi Kantor with Chloe Malle, Ryan Gellert, Emma Grede, [[Andrew Ng]], Mike Rowe and Ramit Sethi, on the questions young adults face in the job market. Most of it is about the job search, college costs, the trades and social media; the AI parts are mostly Ng's.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(author, "New York Times Events")
SORT file.name DESC
```
