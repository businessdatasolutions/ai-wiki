---
type: entity
kind: organization
aliases: ["Coursera"]
tags: [coursera, online-learning, micro-credentials, skills-data, ai-literacy, reskilling]
website: "https://www.coursera.org/"
confidence: 0.8
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 3
---

# Coursera

An online learning platform. In this wiki it appears in three roles: as a **data partner** of the WEF's *Future of Jobs Report 2027*, through its CEO **Greg Hart** on the WEF podcast about that report, and as the publisher of a *Job Skills Report* cited second-hand. [[Andrew Ng]] is a co-founder (per his entity page). Promoted on 2026-12-12, when two sources in one batch named it as a data source and as a speaker's employer.

**The interest to keep in view.** Coursera sells the reskilling whose demand it reports. Its figures describe its own learners, and on the podcast its CEO promotes its products (micro-credentials, the *AI series*).

## Appears in this wiki via

- [[2026-12-01-wef-future-of-jobs-report-2027|WEF, Future of Jobs Report 2027 (Dec 2026)]]: partner data in Boxes 3.2 and 3.3.
  - **Box 3.2.** AI literacy rose from under 0.3% of learning hours before 2023 to 2.6% (consumer) and 5.0% (enterprise) by the fourth quarter of 2025. Programming's enterprise share fell from about 25% (2020) to about 12%. Estimated time to skill: 7 hours to beginner AI literacy, 20 to advanced, 136 hours to beginner level in *AI, automation and data application*.
  - **Box 3.3.** Technology with human-centric skills is the most common pair among learners (22.8% of skill pairs, July 2023 to June 2026), against 14.9% of pairs bundled in courses.
- [[2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027|Road to Davos: the Future of Jobs 2027 (Dec 2026)]]: CEO Greg Hart as a guest. All his platform figures are self-reported and stated without method:
  - more than 40 enrolments a minute in AI content;
  - over 100% year-on-year growth in human-skills courses;
  - 87% of micro-credential graduates in a role in their field within 12 months;
  - 92% of employers preferring a micro-credential holder.

  Hart also misquotes the report's skill-erosion figure (18% for 29%).

## Also named in

- [[2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs|Giles / WP Intelligence (May 2026)]]: quotes Coursera's *2026 Job Skills Report* (more than 6 million learners, nearly 7,000 organisations; enrolments in critical-thinking courses up 120% year-on-year).
- [[2026-11-24-nyt-dealbook-future-of-work-and-purpose|NYT DealBook (Nov 2026)]]: Andrew Ng is introduced as Coursera's co-founder.
- In passing, without a link: [[2026-06-17-ng-langchain-interrupt-future-of-ai-agents|Ng at LangChain Interrupt (Jun 2026)]] (Ng as co-founder) and [[2026-05-06-mit-ocw-future-of-mit-open-education|MIT OCW (May 2026)]] (a speaker's view that edX and Coursera have *"exceptional content and extremely poor content"*).

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link)
SORT file.name DESC
```

## Open questions

- Coursera's *Job Skills Report 2026* is cited in the wiki only through Giles. Ingesting it would show the method behind the 120% figure, and whether its sample is the same learner base as the data in the Future of Jobs boxes.
- Greg Hart is a dangling single-source name. He gets an entity page on a second appearance.

## Related

- Concepts: [[durable-skills]], [[ai-deskilling]], [[enterprise-ai-adoption]].
- Entities: [[Andrew Ng]] (co-founder), [[World Economic Forum]] (the report Coursera contributes data to).
