---
type: concept
title: Forward-deployed engineering
aliases: ["forward-deployed engineering", "forward-deployed engineer", "forward-deployed engineers", "forward deployed engineer", "forward deployed engineers", "FDE", "FDEs"]
tags: [forward-deployed-engineer, fde, embedded-engineering, implementation, consulting, systems-integration, change-management, workflow-redesign, enterprise-ai-adoption, palantir, quantumblack, generalist-skills, ai-labs, services]
confidence: 0.8
last_confirmed: "2026-12-24"
accessed_at: "2026-12-24"
source_count: 10
relationships:
  - type: part-of
    target: enterprise-ai-adoption
    via: "embedding engineers in the client's systems and teams is one route by which firms turn general-purpose models into working, used systems"
  - type: instance-of
    target: expert-generalist
    via: "the FDE skill profile (engineering, business understanding, people skills, fast learning) is the expert generalist written as a job description"
  - type: supports
    target: micro-productivity-trap
    via: "the role exists because tools handed over without workflow and people change produce token spend but no bottom-line impact"
quality_score: 1
---

# Forward-deployed engineering

## Working definition

A **forward-deployed engineer (FDE)** is an engineer who works inside a client's (or a business unit's) systems, data and teams to make a technology produce an outcome there, rather than building a product in a lab and shipping it. The term is credited to Palantir ([[2026-05-07-singhal-stanford-cs153-product-management-in-ai-era|Singhal at Stanford CS153]]). In the 2026 corpus it names the people who adapt general-purpose AI to one firm's problem and change how its people work, so it sits inside [[enterprise-ai-adoption]] as one route from a model to a used system.

[[2026-10-24-mckinsey-what-is-a-forward-deployed-engineer|McKinsey's Explainer (Oct 2026)]] gives the fullest description: the FDE works *"directly at client systems, you don't work in a lab, you work with the real problem,"* and the aim is that the system reaches *"the right people to do the job in a different way."* A working AI system needs a model, a data layer, *"some understanding of the organization,"* *"some kind of harness"* and a changed workflow; the FDE supplies the last four.

## What the sources agree on

- **Why the role is in demand now.** Off-the-shelf AI does not fit one firm's problem. Without tailoring, *"you will see token spend going up, but you won't see any bottom line impact"* (McKinsey), which is the [[micro-productivity-trap]] stated as a cost. [[2026-05-31-benedict-evans-rational-conversation-on-where-ai-is-actually-going|Evans]] gives the staffing reason: redesigning workflows is a project that *"needs like five or 10 people to sit down and spend a month or two working it out,"* and doing it is another, and *"you don't have a bunch of people sitting around not doing anything,"* so *"the most cutting-edge AI labs are the ones most investing in these folks."*
- **Supply is short.** [[2026-04-03-bcg-emerson-kropp-ai-will-reshape-more-jobs-than-it-replaces|BCG]] names FDEs and systems integrators as an emerging job category and a key bottleneck on adoption. McKinsey's Nick Robson reports *"the longest wait list I've ever seen"* for QuantumBlack's engineers.
- **The work starts beside the people doing the task.** McKinsey's FDEs first sit with, for example, a supply-chain planning team to learn *"who makes what decisions,"* because much of it is undocumented. [[2026-05-20-tan-hu-stanford-cs153-ai-native-company-1000x-engineer|Diana Hu]] gives founders the same advice: *"go inside deep into the customers, and you basically become the forward-deploy engineer,"* shadowing or taking a job in the industry.
- **Build in days, iterate with the user.** [[2026-05-05-nishar-nohria-end-of-one-size-fits-all|Nishar & Nohria]] make provider FDEs one of four ways to source enterprise software (*Collaborate*): bespoke systems in weeks rather than an ERP's months or years. McKinsey reports a supply-chain tool working after *"a day and a half."*
- **The skill mix.** Technical enough to build, plus business understanding, customer-facing skill and change management ([[2026-06-17-ng-langchain-interrupt-future-of-ai-agents|Ng]]: *"deep technical judgment"*); *"a multisport athlete"* whose most important trait is *"the ability to learn really quickly"* (McKinsey). This is the [[expert-generalist]] profile as a job. [[2026-07-08-foxwell-ai-native-devcon-reinvention-of-the-dev-team|Foxwell]] separates it from sales engineering: an empowered engineer embedded with users who can fix the product directly.

## The same pairing inside one company (added 2026-12-24)

[[2026-12-18-naga-cherny-claude-running-agents-across-uber|Uber's CTO on the Claude channel (Dec 2026)]] describes *"AI-first engineers"* paired with a functional expert in finance and other non-engineering teams, to study a workflow and automate it together. One weekly task went from about 15 hours to about 30 minutes; scaling the experiment is the next step. Naga does not use the term *forward-deployed engineer*, and the engineers work for the same company as the experts, not for a supplier.

## Debates and supersession

- **Is it new?** Three sources deflate it. Evans: *"like an Accenture outsourced software developer who lives in San Francisco."* [[2026-09-02-github-podcast-demystifying-ai-terms-loop-engineering-squads-harness|The GitHub Podcast]]: *"you're literally a solutions engineer that uses AI."* McKinsey's Holger Hürtgen, with 20 years in the job: *"maybe a bit of a buzzword; the concept however is more relevant than ever."* BCG treats it as a new job category. A reading consistent with all four: the work (embedded implementation) is old; what is new is that general-purpose models make tailoring and workflow change the whole job, and that agentic coding shortens the build to days.
- **FDE or consultant?** McKinsey's own three speakers disagree. Martin Harrysson separates them by incentive: the consultant makes a recommendation, the FDE implements technology that changes the work. Holger Hürtgen says the FDE leaves software where the consultant leaves *"something on paper"*. Nick Robson says *"the roles are merging"* and *"a really good consultant makes a really good forward deploy engineer."*
- **Embedded or in-house?** Ng expects most firms to have *many* in-house engineers and a *smaller* embedded FDE team, and calls FDEs *"slightly over-hyped."* McKinsey's case of a sceptic who asked for his whole team to be taught *"to become … forward deployed engineers"* points the same way: the capability is meant to move in-house.
- **Two meanings.** Provider-side FDEs (Palantir, labs, consultancies) work for a client. The founder-as-FDE of Tan & Hu is a startup's go-to-market wedge. The sources do not always say which they mean.
- **Will AI shrink the role?** [[2026-05-07-singhal-stanford-cs153-product-management-in-ai-era|Singhal]] says FDEs help pull out customer insight, but agents that summarise every customer signal now *"move a step beyond that."* No source tests this.
- **Interest and evidence.** McKinsey sells FDE services; a16z, YC and the labs fund them; BCG is a consultancy. No source measures whether FDE engagements produce more value, use or durability than other routes. Every claim on this page is testimony.

## Related concepts

- [[enterprise-ai-adoption]] — the larger question this role is one answer to.
- [[micro-productivity-trap]] — why tools alone do not produce value; the FDE premise.
- [[expert-generalist]] — the skill profile.
- [[agentic-engineering]] — how FDEs now write code themselves: agentic, specification-first.
- [[technology-adoption-theories]] — the people side: experts who revert, converts who teach.
