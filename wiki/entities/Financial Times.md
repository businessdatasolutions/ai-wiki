---
type: entity
kind: organization
aliases: ["Financial Times", "FT", "FT Film", "FT Working It"]
tags: [financial-times, ft, news, journalism, ft-film, ft-working-it, documentary]
website: "https://www.ft.com"
confidence: 0.8
last_confirmed: "2026-12-13"
accessed_at: "2026-12-13"
source_count: 4
relationships:
  - type: published-by
    target: 2026-06-25-the-ai-factory-the-rewiring-of-indias-tech-industry
    via: "FT Film documentary reported by Krishn Kaushik on AI, data annotation and India's IT-services sector (June 2026)"
  - type: published-by
    target: 2026-10-25-ft-working-it-infinite-career-why-we-cant-retire
    via: "FT Working It film presented by Isabel Berwick on midlife workers, longer working lives and ageism in hiring (October 2026)"
  - type: published-by
    target: 2026-11-29-ft-working-it-plan-for-a-job-that-doesnt-exist
    via: "FT Working It film presented by Isabel Berwick on how young people can plan careers when future jobs are unknown (November 2026)"
---

# Financial Times

The London-based business newspaper. In this wiki it appears as the publisher (and frontmatter `author:`) of films on its YouTube channel: *FT Film* documentaries and the *FT Working It* series, the FT's brand on management and the workplace, edited by Isabel Berwick. Promoted to an entity on 2026-12-04, when two *FT Working It* films brought it to three sources as author. Other pages cite FT reporting in passing (for example a rating story in [[2026-11-03-damodaran-anthropic-valuation-feedback-loop|Damodaran's follow-up on Anthropic]]); those are not counted as sources here.

## Appears in this wiki via

- [[2026-06-25-the-ai-factory-the-rewiring-of-indias-tech-industry|The AI factory: the rewiring of India's tech industry (Jun 2026)]]: a 20-minute *FT Film* documentary reported by Krishn Kaushik, on whether data annotation and robot training are a step up the value chain for India as AI threatens its IT-services outsourcing model.
- [[2026-08-24-ft-working-it-are-graduates-prepared-for-the-ai-era|Are graduates prepared for the AI era? (Aug 2026)]]: the earliest *FT Working It* film in the wiki, on whether schools and universities prepare young people for an AI-era labour market. It visits Neath College, Google's London AI Campus in Camden, the University of Southampton (whose compulsory AI course sorts students as human, centaur or cyborg) and PwC's *Flying Start* degree, and shows a NatCen chart of falling confidence in a degree's value. 2 stills.
- [[2026-10-25-ft-working-it-infinite-career-why-we-cant-retire|The infinite career: why we can't retire (Oct 2026)]]: an *FT Working It* film on people in midlife who expect to work into their 70s. It covers longer working lives (Lynda Gratton), readers' reports of *"algorithmic ageism"* in hiring (Claer Barrett), Japan's shrinking labour force (Leo Lewis) and the ability to learn at any age. 6 stills.
- [[2026-11-29-ft-working-it-plan-for-a-job-that-doesnt-exist|Can you plan for a job that doesn't exist? (Nov 2026)]]: an *FT Working It* film on young people planning careers. It covers the UK's NEET share (about 13% of 16-24-year-olds, per an ONS chart), Daniel Susskind's case that future-proofing is *"too hard to do now"*, apprenticeships and human skills, and growth sectors such as space and quantum computing. 6 stills.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(author, "Financial Times")
SORT file.name DESC
```
