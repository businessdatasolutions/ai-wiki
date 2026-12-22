---
type: concept
aliases: ["vibe coding", "Vibe coding", "vibe-coding", "vibe-code", "v-coding"]
tags: [vibe-coding, agentic-engineering, software-3.0, ai-agents, accessibility, hobbyist-coding, karpathy, pm-tooling, prototype-as-influence-tool, december-2025-phase-change, replit, ai-native-builders, post-prompting]
confidence: 0.95
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 44
relationships:
  - type: instance-of
    target: software-3.0
    via: "vibe coding is the floor-raising mode of Software 3.0 — same substrate, no quality bar"
  - type: contradicts
    target: agentic-engineering
    via: "vibe coding raises the floor; agentic engineering preserves the ceiling — same artifact, opposite goals"
  - type: supports
    target: 2026-04-25-masad-replit-ceo-only-two-jobs-left
    via: "Replit was the first commercial vibe-coding product (September 2024) — predates Karpathy's December-2025 phase-change framing by ~3 months on the platform side; Masad refines the audience claim from PMs to all tech-adjacent non-developers and domain experts"
quality_score: 0.99
quality_notes: ['1 near-empty section(s)']
---

# Vibe Coding

The **intuitive, exploratory mode of writing code with an AI agent** — coined by [[Andrej Karpathy]] in 2024 and widely adopted as practitioner vocabulary through 2025–26. Karpathy's working framing in the [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia AI Ascent interview]] (29 April 2026):

> *"Vibe coding is about raising the floor for everyone in terms of what they can do in software. The floor rises, everyone can vibe code anything, and that's amazing — incredible."*

Vibe coding is the **democratisation half of [[software-3.0]]**: it makes software-creation accessible to people who don't have classical software-engineering backgrounds. Its complement — [[agentic-engineering]] — is the *professionals' half*, where the same substrate is wielded with quality discipline. The wiki holds both as **two complementary modes of the same Software 3.0 substrate**, not opposites.

## Working definition

A **vibe-coding session** is one in which the human:

- Has a goal in mind (build a thing, try an idea, scratch an itch).
- Describes the goal to an agent in natural language, often without rigorous specification.
- Iterates by *feel* — looks at the output, asks for changes, accepts what works.
- Does *not* take responsibility for production-grade properties (security, scalability, maintainability, code aesthetics).

The *vibe* in vibe coding refers to the **mood/feel-driven iteration loop**, in contrast to the *spec-and-test-driven* iteration loop of traditional software engineering.

## Key claims

### The "December 2025 phase change" — vibe coding tipped from useful to trustworthy

[[Andrej Karpathy]]'s [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|first-person account]] of the moment vibe coding stabilised:

> *"I've been using agentic tools like [Claude] code and adjacent things for a while, maybe over the last year as it came out, and it was very good at chunks of code and sometimes it would mess up and you have to edit them. December was this clear point where for me — I was on a break, so I had a bit more time, I think many other people were similar — and I just started to notice that with the latest models the chunks just came out fine. And then I kept asking for more and it just came out fine. And then I can't remember the last time I corrected it. And I just trusted the system more and more. And then I was vibe coding."*

The structural claim: a single-month phase change in late 2025 when **the correction overhead dropped to ~zero** for a sufficiently broad class of tasks. This is not just "models got better" — it's the threshold at which the *iteration loop* changes shape (from generate → review → edit → retry to generate → accept).

Two consequences Karpathy notes:

1. **"My side projects folder is extremely full"** — when the friction drops to zero, the volume of personal experimentation explodes.
2. The shift was **not visible at the typical user's distance** — most people experienced AI in 2024 as "ChatGPT-adjacent thing." Karpathy stresses on Twitter/X that you have to *look again* in late 2025 because the agentic-coherent-workflow has changed fundamentally.

### Vibe coding raises the floor

The democratisation claim is the load-bearing operational outcome:

- People who could not previously write code can now build working software.
- Engineers who were intimidated by an unfamiliar stack (frontend if they're backend; mobile if they're web; etc.) can now ship across stacks.
- Side-project velocity for individual operators goes up multiple orders of magnitude.

The wiki's [[enterprise-ai-adoption]] page tracks the *organisational* analogue of this; vibe coding is the *individual* analogue.

### What vibe coding is *not*

Karpathy is explicit that vibe coding is **not the same as professional software engineering at agent speed**:

> *"Agentic engineering is about preserving the quality bar of what existed before in professional software. You're not allowed to introduce vulnerabilities due to vibe coding. You're still responsible for your software just as before."*

The danger in conflating them: vibe-coded artifacts shipped to production *as if* they were agentic-engineered carry risks (security, correctness, maintainability) that the vibe-coding loop didn't validate. The wiki tracks this as an open hazard — see [[agentic-engineering]] for the quality-discipline complement.

## When vibe coding is the right tool

- **Side projects.** Personal experiments, weekend builds, hobbyist apps. The Karpathy [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Menu Gen]] story is a vibe-coded artifact; he then *reasoned about* it through an [[agentic-engineering]] lens (and concluded most of it was spurious).
- **Throwaway scripts.** Glue code, one-off data transformations, ad-hoc analysis.
- **Proof-of-concept demos.** Where the goal is to learn *whether* something is possible, not yet to ship it reliably.
- **Education and exploration.** Learning a new framework or library by having an agent walk you through a working example.
- **Stakeholder-influence prototypes for non-engineers.** Per [[2025-12-01-marily-nika-pms-who-use-ai-will-replace-those-who-dont|Nika 2025]], the canonical PM use of v0 / Lovable / Google AI Studio is to turn a PRD into a clickable prototype *before* asking for engineering allocation, then take the prototype into a product review where stakeholders can touch / feel / move-around the vision. The prototype is **a communication and influence-engineering tool**, not a design artifact. This is vibe coding's *first-class non-engineer professional use* — the floor-raising claim made operational for the PM audience specifically.

## When vibe coding is the wrong tool

- **Production systems handling third-party data, money, or identity.** Karpathy's email-matching-Stripe-and-Google-accounts bug is a vibe-coding-shipped-to-production failure mode.
- **Code that other engineers will maintain.** Vibe-coded code is often *bloaty, copy-paste-heavy, awkward in its abstractions, brittle* (Karpathy's own description) — fine for a one-off, expensive to inherit.
- **Anything that requires correctness verification.** Vibe coding's iteration loop trusts the model's output; for verifiable domains, the more rigorous [[agentic-engineering]] loop (with formal contracts and adversarial testing) is the right pattern.
- **Anything safety-critical.** Same reason as above — the vibe loop doesn't validate against an explicit quality bar.

## Convergence with other wiki claims

| Source | What it adds to vibe coding |
|---|---|
| [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering\|Karpathy 2026]] | Original coinage + December 2025 phase change + the floor-vs-ceiling contrast with [[agentic-engineering]] |
| [[2026-04-28-dellacqua-jagged-technological-frontier\|Dell'Acqua et al. 2026]] | The empirical underbelly: vibe-coded output *inside* the [[jagged-frontier]] is genuinely good; *outside* it can degrade performance even relative to the un-AI-assisted baseline |
| [[2026-05-07-anthropic-economic-index-5-learning-curves\|AEI 5]] | Capacity-ceiling caveat: vibe coding works at single-task scale; once tasks compose (multi-step, long-horizon) the ceiling becomes load-bearing, and you need [[agentic-engineering]] |
| [[2025-12-01-marily-nika-pms-who-use-ai-will-replace-those-who-dont\|Nika 2025 (How I AI)]] | The **PM-side worked example** + the **earliest contemporary primary source** for the December 2025 phase change. A Google AI Product Lead, on camera in late November / early December 2025, doing the workflow live (Perplexity → custom GPT → v0 → Veo/Sora → NotebookLM) and treating the tool stack as already-trustworthy. Substantiates *floor-raising* with a non-engineer professional (PM) audience: vibe coding's clickable-prototype pattern as **stakeholder influence engineering**, not just hobbyist iteration. *"PMs that use AI are the ones that are going to take over the role of people that don't use AI."* |
| [[2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy\|Böckeler 2026 (Thoughtworks at QCon London)]] | **Conference-circuit timeline anchor**. Böckeler's year-on-year QCon retrospective dates *"the term vibe coding was about 2 months old"* at QCon London 2025, anchoring the term's coinage to early 2025 from an independent observer (consultancy practitioner). Frames vibe coding as one end of an autonomy spectrum the broader [[agent-harness]] discipline now attempts to widen *safely* — directly compatible with Karpathy's floor-vs-ceiling split |
| [[2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs\|Thompson 2026 (NYT / The Daily)]] | **75-developer field-report anchor**. The wiki's first cross-industry survey of working software developers — Thompson reports *"a majority outsourcing day-to-day programming to AI"*, with **small startups at ~100% AI-written code** (full-day features now ~30 min, ~20x faster) and **Google at ~40-50%** AI-written code with ~10% overall speedup. Dates the developer-side phase change to *"last 6 months, accelerating in the last 3"* — i.e. November 2025 → February 2026, ~4 months behind Nika's PM-side December-2025 phase change. Vibe coding observed in production at the small-startup floor; the consultant-observer + journalist-observer + vendor-engineer + practitioner vantages now all align on the same transition |
| [[2025-05-06-jassy-amazon-agility-ai-strategy-changing-role-of-managers\|Jassy 2025 (Amazon CEO on HBR IdeaCast)]] | **Pre-coinage CEO anchor for the floor-raising thesis** — the wiki's earliest vendor-CEO statement of the natural-language-coding democratisation prediction. Jassy in May 2025: *"the number of people who are going to be able to be software developers is going to go up exponentially. Because you're going to have these coding apps that allow you to use natural language to describe what you want to go build. And it's going to be very empowering."* Predates [[Andrej Karpathy]]'s vibe-coding coinage by ~12 months and Nika's December-2025 PM-side worked example by ~7 months. The qualifying *"but"* clause (US-education-quality concern: *"30 out of 35 developed countries in efficacy of education"*) anticipates the wiki's [[ai-deskilling]] / [[durable-skills]] concern that floor-raising democratisation depends on a baseline of human capability that may itself be eroding |
| [[2026-04-24-hu-yc-how-to-build-a-company-with-ai-from-the-ground-up\|Hu 2026 (YC Partner / Startup School)]] | **Company-scale extension of the floor-raising thesis**. Hu: *"Everyone comes to meetings with working prototypes not pitch decks. Everyone builds and ops support sales."* Vibe-coding as an *organisational norm* rather than just an individual skill — extends Nika's PM-side worked example into a cross-function expectation. The startup-edge claim — *"design your systems, workflows and culture around AI from the start and operate thousand times faster than the incumbents"* — applies the floor-raising thesis at the firm-formation level. Adds the **YC-partner observer vantage** to the wiki's growing cluster on the prediction-and-its-materialisation arc (Jassy May 2025 prediction / Nika December 2025 worked-example / Karpathy April 2026 coinage / Thompson April 2026 75-developer survey / Hu April 2026 company-scale prescription) |
| [[2026-04-25-masad-replit-ceo-only-two-jobs-left\|Masad 2026 (Replit CEO / YC Founder Firesides)]] | **Vendor-CEO platform-launch anchor + audience refinement**. Masad: *"September 2024, Replit became the first like what's called vibe-coding product where we abstracted away code entirely."* Replit's commercial vibe-coding launch **predates Karpathy's December-2025 phase-change framing by ~3 months on the platform side** — the floor-raising transition required infrastructure to materialise, and Replit shipped that infrastructure before the broader phase change. Two further refinements: (a) **Traditional developers don't get the most value** — *"developers like the pain... It's sort of like a craftsperson liking to build their own tools. People that are getting the most value tend to be the more tech-adjacent ones — PMs, designers, entrepreneurs"*; the audience-pipeline framing now generalises beyond Nika's PM-side anchor to *all tech-adjacent non-developers* + domain experts (physical therapists, pool-business operators, sports-club ops, parents tracking rare conditions). (b) **Post-prompting product direction** — *"I actually think we're headed to a post-prompting world... at some point Agent 5 or maybe sooner, you should be able to tell Replit, 'every day build me a SaaS company and try to market it and see what works.'"* Marks the wiki's first identification of a *post-prompting* trajectory inside vibe-coding-as-platform. Also names the **vibe-coding-resident team** — a generalist team with deliberately vague mission *"go around the company and make it better"* deputising agents — as an organisational pattern materialised inside Replit itself. Pair with Hu's *"everyone builds and ops support sales"* (the day before): same idea, founder-CEO worked example |
| [[2026-04-23-tan-yc-how-to-make-claude-code-your-ai-engineering-team-gstack\|Tan 2026 (YC President / GStack)]] | **Live demo of vibe-coding-with-discipline at YC-president scale**. Tan walks through *idea → adversarial review → design mockups → code → QA* in a single Claude Code session — the entire ~10-min demo *is* a worked example of the floor-raising thesis materialised. Closing peroration: *"the barrier to building just collapsed. The only question left is what are you going to build? It's time to let it rip. Go make something people want."* GStack as the **packaged toolkit that turns the floor-raising-into-a-discipline transition** into a one-CLI-install workflow. With Hu the day before, the **YC-batch-context anchor pair** (Tan 23 April + Hu 24 April) frames vibe-coding-as-organisational-baseline from the platform that funds the floor-raised cohort |
| [[2026-05-13-jha-emergent-democratizing-app-building-with-claude\|Jha 2026 (Emergent CEO / Anthropic Applied AI interview)]] | **Strongest 2026 named-company anchor on the floor-raising thesis materialised at scale**. **7M users in 190 countries; 70–80% have never written a line of code; $100M ARR in 8 months.** The audience refinement Masad named at Replit (*tech-adjacent non-developers + domain experts*) is operationalised here as *small businesses and domain experts as the primary user class* — the wiki's clearest 2026 vignette is **Christy, a clinical psychologist and equestrian coach in Alaska**, who had paid $50K to a Nova Scotia dev shop for an app that didn't work, switched to Emergent and shipped *"Equ"* on the App Store with hundreds of users. Jha's framing of *zero marginal cost serving million niches of SMB / domain-expert needs* (*"70% of employment, 50% of GDP"*) is the wiki's compactest statement of vibe-coding-as-economic-democratisation. With [[2026-04-25-masad-replit-ceo-only-two-jobs-left\|Masad / Replit]], the wiki now holds **two named-CEO 2026 anchors** for the natural-language-to-production-app platform category — distinct technical architectures (Replit on own Agent N stack; Emergent on Claude + own multi-agent harness on Kubernetes), shared user-class thesis |
| [[2026-02-06-figma-make-prompts-to-prototypes-with-claude\|Figma Make customer story 2026]] | **Incumbent-design-tool-vendor expression** of the floor-raising thesis. *"I don't code. One of the best innovations of the past couple of years is that I really don't have to in order to create the things I want to do."* Same first-person *"I don't have to code"* claim as Karpathy / Nika / Replit-users but from inside a design-tool incumbent, with the discriminator *"every single person who has taste can just enact it all that easier"* — taste as the load-bearing human contribution, Claude as the *enactment* layer. Adds the **design-tool-vendor vantage** to the wiki's vibe-coding anchors alongside Replit / Emergent (general-purpose vibe-coding platforms) and the YC-batch context (Tan / Hu) |
| [[2025-12-22-randell-gousset-microsoft-agentic-devops-in-real-life\|Randell & Gousset / Microsoft Dec 2025]] | **The "can you vibe debug it?" security caveat, with a worked failure**. Randell: *"you can vibe code, but can you vibe debug it?"* — then narrates vibe-coding a Chrome bookmark-manager extension with [[Anthropic\|Claude]], having [[OpenAI\|Codex]] review Claude's code (*"looked good"*), pushing to [[GitHub]] — and [[GitHub]] Advanced Security still catching a **URL-injection vulnerability multiple times**. *"Two smart AI agents still screwed up and GitHub had my back."* The wiki's cleanest vendor-keynote articulation of the *vibe-coding-needs-a-safety-net* corollary: floor-raising is real, but shipping vibe-coded output to production without scanning/review is the failure mode — directly compatible with the floor-vs-[[agentic-engineering\|ceiling]] split and the [[responsible-ai]] human-in-the-loop default |
| [[2026-06-11-kilpatrick-sequoia-model-eats-the-harness\|Kilpatrick 2026 (Sequoia / Google DeepMind)]] | **Platform-scale floor-raising datum + the personal-software thesis**. AI Studio saw **350,000 Android apps built in one week** — *"apps that probably no one was going to build before,"* many personal/single-user. Kilpatrick: *"building software to solve your personal problem is very real right now."* Most-built AI Studio categories: ~20% finance/crypto, games (was ~20%), personal productivity, gen media. Extends the Emergent/Replit *domain-expert audience* claim onto the **Android-app-on-AI-Studio surface**, with Android framed as *"the platform for builders."* The same interview's *model-eats-the-harness* thesis also reinforces the [[agent-harness]] note below: vibe coding runs on a thin/absent harness because the model absorbs the scaffolding |
| [[2026-06-19-chou-yc-lightcone-40-year-old-solo-founder\|Chou / YC Lightcone 2026]] | **The "anti-slop" opinionated-vibe-coding-platform anchor + domain-expert audience.** Bryant Chou (Webflow → Ploy) builds vibe-coded *award-winning* sites but explicitly frames Ploy as the *anti-slop* counter to generic vibe-coding output: a **deterministic "design slurper"** that extracts a consistent design system from an existing site (no 10 header-font variants) plus a curated **lookbook of ~3,500 web-design prompts** that gives the model *inspiration, not copies* — "if it was AI slop, that wouldn't have worked." The **Andy-Warhol-factory** framing (models are "the factories for human creativity") and the *"you need an opinion about how websites should be made"* line make the floor-vs-[[agentic-engineering\|ceiling]] split concrete *inside a vibe-coding product*: the platform supplies opinionated discipline so non-experts clear the quality bar. Extends the Replit/Emergent *domain-expert audience* claim and pairs the vibe-coding floor-raising thesis with the [[durable-skills\|taste/expertise]] differentiator |
| [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer\|Forsgren & Macvean / Google I/O 2026]] | **The corporate-research ceiling-side negative claim**. *"Our top engineers are **not** vibe coding. They are not prompting for code. What they're doing is designing environments, setting the guardrails, creating the systems so that agents and humans can work together toward a goal and a broader purpose."* The cleanest Google-Research articulation of the floor-vs-ceiling split — vibe coding raises the floor (acknowledged elsewhere in the talk via the Search-org PM story); but at the ceiling, top engineers explicitly do *not* vibe code, they practise [[agentic-engineering]]. With DORA's amplifier-and-mirror framing: *"if you lack deep engineering understanding... AI can run the risk of generating technical and cognitive debt at an incredibly fast rate"* — the published-by-Google operationalisation of the *"why vibe-coding-shipped-to-production is the wrong tool"* claim |

| [[2026-06-18-ramaswamy-mckinsey-every-company-software-company\|Ramaswamy / Snowflake (McKinsey Podcast) 2026]] | **The floor-raising thesis inside an enterprise, from the CEO chair.** Ramaswamy's sales reps *"don't think twice about shipping a new visualization dashboard or honestly a new application … all they have to do is describe what they want done in English."* He frames the **conversational interface** as the new natural interface for software — replacing *"bespoke web interfaces … stylized to serve the masses"* — and the learning loop as ask → explain → ask-differently → debate. Pairs the non-engineer-shipping-software claim (Replit/Emergent/Figma vantages) with a **public-data-company-CEO vantage**; the floor-raising and the [[agentic-engineering\|ceiling]] ("uber programmers 50–100×") are named in the same breath |

| [[2026-06-19-lopopolo-ai-native-devcon-harness-engineering\|Lopopolo / AI Native DevCon 2026]] | **Vibe coding as an enabler of the group-tech-lead operating mode** (from the coiner of *harness engineering*). *"I think vibe coding is a big part of what it takes to be successful here, because there's a ton of guardrails that only affect my local development process. This code can be gross, but it brings into possibility this idea that I don't need to care about some parts of the software production function."* The payoff: operating *"like a group tech lead or an org lead where I don't have visibility into every single engineer's activity on the keyboard"* — caring about invariants/interfaces, not keystrokes. He also **vibes guardrails into place** (100% coverage + table-driven tests, migrate the codebase in one go) and vibes up an Xvfb+ffmpeg rig to record reproduction videos. The clearest statement that the floor-raising mode is a *load-bearing tool inside the [[agent-harness\|ceiling]] discipline*, not opposed to it |

## Debates and supersession

- **Is "vibe coding" a derogatory term or a legitimate mode?** When the term first spread on Twitter/X in 2024–25, some practitioners used it dismissively (*"that's just vibe coding, not real engineering"*). Karpathy's [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia framing]] resolves this: vibe coding is a *legitimate mode* (floor-raising democratisation) — the dismissive framing is misplaced because it conflates vibe coding with agentic engineering. The wiki adopts Karpathy's resolution.
- **Does the December 2025 phase change generalise beyond Karpathy's experience?** ~~No second source has yet ingested a parallel first-person account.~~ *Partially answered* by [[2025-12-01-marily-nika-pms-who-use-ai-will-replace-those-who-dont|Nika 2025]] — a Google AI Product Lead doing the workflow live on camera in late November / December 2025, contemporary with Karpathy's named pivot. This isn't a survey or controlled study, but it is a second independent practitioner whose tool-stack is already trustworthy by the date Karpathy retroactively names. The remaining open question is whether a *population-level* signal (survey / empirical study) confirms it across professional audiences; the wiki now holds *two* practitioner anchors at the engineer (Karpathy) and PM (Nika) ends.
- **Will vibe coding always need an [[agentic-engineering]] complement, or will model improvements close the gap?** Karpathy's view: *"I'm hoping that improves… there's nothing fundamental preventing it. It's just the labs haven't done it yet."* If labs add aesthetics-as-RL-reward and agent code stops being *bloaty / awkward / brittle*, the gap between vibe coding and agentic engineering narrows substantially. Open question.
- **Does AI-built software replace bought SaaS? (added 2026-10-30)** [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare Connect, Oct 2026)]] and [[2026-10-07-ramineni-browserbase-fireflies-gives-software-away-free|Ramineni]] disagree, though Skidmore's cases are internal tools and Ramineni's is a system of record. [[2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai|Van der Voort (Remote) on BNR (Oct 2026)]] adds a 2,000-person firm whose CEO says it *"basically doesn't buy software any more"* (added 2026-11-04); his examples are internal tools on one database, so the system-of-record case stays open. Recorded as a `contradicts` edge to Ramineni.

## Related concepts

- [[software-3.0]] — the substrate; vibe coding is the floor-raising mode of Software 3.0.
- [[agentic-engineering]] — the discipline complement; same substrate, professional quality bar.
- [[ai-agents]] — the *intern entities* you vibe-code with.
- [[agent-harness]] — vibe coding can happen with a thin or absent harness; [[agentic-engineering]] requires a substantial one.
- [[jagged-frontier]] — vibe coding inside the frontier is genuinely good; outside it, the iteration loop trusts model output that may be wrong.

## Open questions

- **Empirical measurement of the December 2025 phase change.** Karpathy's account is first-person; a population-level signal would lift this concept's confidence.
- **The vibe-coding-to-agentic-engineering boundary in practice.** When does a vibe-coded side project earn promotion to agentic engineering? Karpathy's Menu Gen example was vibe-coded then *replaced entirely* by a Software 3.0 prompt — a rarer pattern than gradual hardening. Worth tracking which trajectory dominates.
- **Will vibe coding remain the *individual* mode or become the *team* mode too?** Currently it's framed for solo operators. If teams adopt vibe-coding loops collectively (with each member trusting the agent's output without review), the safety implications change substantially. Open.
- **Tooling specialisation.** Will vibe-coding-specific IDEs/tools emerge that are explicitly *not* agentic-engineering-grade (lower friction, weaker guardrails)? The pet-vibe-coding tools that exist today (Replit's Agent, Cursor's vibe modes) hint at this; second sources documenting the trajectory would be useful.

## Related pages and sources

- [[2026-04-25-masad-replit-ceo-only-two-jobs-left|Masad (Replit)]] — the strongest vendor-side statement of vibe coding's reach, and the `supports` edge recorded in this page's frontmatter.

## What the output looks like at scale (added 2026-08-30)

[[ai-generated-code-quality]] collects the measurements this page's quality caveats previously gestured at: **45% of AI-generated samples introduce OWASP Top 10 flaws** with performance flat across model generations; **205,474 unique hallucinated package names** as a supply-chain surface; and **22.7% of AI-introduced issues still present at the latest repository revision** across 302.6k AI-authored commits. The failure mode is less "the code doesn't work" than "the maintainability debt has no forcing function and is never paid down."

## The two-regime split, stated by a practitioner (added 2026-09-16)

This page's [§When vibe coding is the right tool](#when-vibe-coding-is-the-right-tool) / [§When vibe coding is the wrong tool](#when-vibe-coding-is-the-wrong-tool) division is mostly assembled by the wiki from sources that argue one side. [[2026-07-06-google-cloud-agent-factory-intent-driven-development|YK Sugi]] states both sides in one breath, as his answer to the Hacker News craft-and-technical-debt backlash:

> *"If it's like a one-time vibe-coding kind of casual project, like the game I built, that's totally fine. **You don't have to check the code.** But if it's more of a serious production code base that you want to really be secure and safe about, then I say, create a draft PR, make sure it's good, review it manually or with AI."*

Two things this settles, at least as far as one practitioner's position goes.

**Not-reading-the-code is the defining property, and it is regime-scoped rather than wrong.** He grants the critics their premise — models over-generate, his own tip 38 says so — and refuses their conclusion: *"don't produce it then, don't push it… you're responsible for the output."* The floor-raising mode is legitimate precisely where nobody inherits the artifact, and the discipline that separates it from [[agentic-engineering]] is a **commit filter**, not a different prompting style.

**The counterweight comes from the vendor in the same conversation.** [[Lydia Hallie]] (Anthropic) declines the fully-democratised reading: *"I still feel like having a software engineering background does help refine your prompts, and you can tell Claude a lot better what you actually want it to do."* That is an Anthropic advocate, on a Google channel, telling the audience that the abstraction has risen without the expertise requirement disappearing — which lands on this page's standing open question about who the floor is actually raised for, and points the same way as [[2026-06-16-anthropic-economic-index-agentic-coding-returns-to-expertise|the returns-to-expertise finding]].

Both are assertions in a vendor co-marketing episode with no measurements attached. What they add is a clean articulation of the boundary, from the two sides of it, in the same room.

## Why it breaks at scale, in one sentence (added 2026-09-19)

[[2026-05-26-kmiecik-deepsense-spec-driven-development-reliable-ai-coding|Kmiecik (deepsense.ai, May 2026)]] draws the same boundary as the section above — vibe coding is *"a great tool for quick prototypes, some scripts and fast PoCs"* and *"breaks down at scale"* — and adds a diagnosis the page did not have:

> *"The AI did exactly what it was asked to, but what it was asked kept changing over time."*

The problem is placed in usage, not in the model: the specification was never fixed, so each prompt redefined the target. That diagnosis points to a specific remedy rather than a general call for discipline, and the remedy now has its own page, [[spec-driven-development]]. His opening line gives the aggregate symptom: *"teams produce code faster but they create software slower."*

The claim that vibe-coded quality gets *"worse and worse"* at scale cites unnamed studies and is not evidence on its own. The [[ai-generated-code-quality]] page holds the measured version.

## "You can't vibe code a CRM": a SaaS founder's answer (added 2026-10-12)

[[2026-10-07-ramineni-browserbase-fireflies-gives-software-away-free|Ramineni (Fireflies, Oct 2026)]] answers the replacement question from the vendor side. He cites *"the bloodbath in the public markets for SaaS companies"* and the view that *"a lot of this is just going to be replaced by some vibe-coded software"*, then: *"I don't think you can vibe code a CRM."* His analogy is storage: if that were true, *"a company like Dropbox or Box wouldn't exist because everyone would say, 'Oh, I'm just going to use an S3 storage bucket.'"* What is hard to replace, he says, is *"how much workflow business logic … needs to exist."* He leaves one case open: whether homebrew software is viable *"in the SMB or mid-market."*

The corpus now holds three sources on this question. [[2026-07-07-sinofsky-amble-a16z-software-in-the-age-of-agents|Sinofsky (a16z)]] places the difficulty in undocumented exception handling, [[2026-09-08-gauch-bcg-so-what-will-ai-agents-replace-your-crm|Gauch (BCG)]] in the data backbone, regulation and security, and Ramineni in business logic. [[2026-07-06-sevilla-emarketer-custom-ai-coded-apps-trim-saas-expenses|Sevilla (EMARKETER)]] reports small firms that did replace Salesforce. The firm-size line that Sevilla draws is the same one Ramineni leaves open. Ramineni sells SaaS, so his answer is not neutral.

## Personal software, and who owns it (added 2026-10-30)

- [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare Connect, Oct 2026)]]: *"we've now entered … a world of essentially personal software,"* and *"you can build it"* is almost always true, but a company of a thousand gets *"a thousand versions of slightly different but kind of the same software."* His grid has two buy cells and two build cells, and his answer on tech debt is that a tool may only need to last six months. *"Building got cheap, but owning it is still kind of a problem for now."* His case sits on the other side of the [[2026-10-07-ramineni-browserbase-fireflies-gives-software-away-free|Ramineni]] answer above.
- [[2026-10-26-schwaibold-epstein-yc-new-full-stack-designer|Schwaibold (Shopify) on YC's Design Review, Oct 2026]]: a designer's weekend projects run to 91 prompts on one carousel, in a playground that is not production code. *"It can write code, but it doesn't know what looks good."*

## A whole company building its own tools, and 900 MBA students (added 2026-11-04)

- [[2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai|Van der Voort (Remote) on BNR (Oct 2026)]]: every Remote employee may build internal apps with Claude Code inside a scaffold called Labs, which goes through partly automated code review and inherits permissions. All apps point at one shared database. *"Why don't you just change the app so it works for you? It's an internal app. You can do that yourself."* This is Skidmore's *"thousand versions"* problem answered with one data layer.
- [[2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai|Lakhani on Silicon Valley Girl (Oct 2026)]]: Harvard Business School replaced the final exam of its required AI course with projects that all 900 MBA students vibe coded; executives build an application in 90 minutes.

## Vibe-coded agents and confidential data (added 2026-11-16)

[[2026-11-08-covington-slaney-mckinsey-strategy-room-agentic-transformation|Slaney (McKinsey, Nov 2026)]]: people who built transformation materials by hand left out anything marked confidential, but *"that control is not necessarily built into any… vibe coded agent that somebody's come up with."* Tech teams were trained on guardrails and risk control; *"as this is being more democratized and we're seeing everybody vibe code from every function,"* that risk mindset *"has not caught up."* McKinsey's own answer is apps on its Wave platform that work on the data in place, without weekly extracts, and set visibility to the audience. Remote's Labs scaffold in [[2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai|Van der Voort's]] account, above, also has internal apps inherit permissions.

## A consensus report's verdict (AI100, added 2026-11-22)

SQ9 of the [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] credits Karpathy with the term and gives a split verdict. Vibe coding *"works remarkably well for routine tasks, for demos, prototypes, and exploratory research. For production software, it has demonstrably increased developer productivity but can have a negative net impact on maintainability."* *"The next generation of tools will have to show they can create verified, validated, maintainable code, not just move fast."*

It lists agent-specific risks (insecure dependencies, exposed credentials, undertested code, prompt injection) and the concern that juniors will not become seniors. In [[2026-11-19-wooldridge-stanford-hai-ai-goes-mainstream-ai100-seminar|Wooldridge's seminar]], Wooldridge calls the output *"software slop which hasn't been properly tested that nobody actually understands."*

## A town of one-person companies (added 2026-11-27)

[[2026-11-23-afra-wang-odd-lots-town-of-vibecoders-chinese-economy|Afra Wang on Odd Lots (Nov 2026)]] reports from a town outside Hangzhou (read here as Liangzhu). Laid-off big-tech workers and new graduates live there cheaply as one-person companies and independent vibe coders. Most apps are whimsical and have single-digit users; five to ten are fortune-telling apps, and one of them is profitable. Many vibe coders make their money by selling AI classes rather than apps.

## Unread code in a production system, made safe by an oracle (added 2026-12-04)

This page treats not reading the code as fine for throwaway work and wrong for a serious production codebase. [[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse (Nov 2026)]] gives a case between the two: the API layer that serves every Claude token. In its rewrite from Python to Rust, *"80% of the pull requests that got opened by agents, they didn't like deeply read through"*, according to the team. What replaced reading was an oracle: shadow traffic compared the Rust system's output with the Python system's on live requests until the difference was *"near perfect"*. *"As long as you can really boil something down to… make it verifiable… you don't have to look at every single line."* The figure is the team's estimate, and the oracle existed because a working system was being replaced.

## Slop as a moving target, judged in a student demo session (added 2026-12-12)

At [[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|AI@GSB (Nov 2026)]] three Stanford MBA students showed tools built with Claude in their own time: an emotion-painting journal, a morning dashboard over WhatsApp groups, the Canvas course system, email and calendar, and an agent-to-agent privacy prototype. Steinberger judged the design more than the function. Of the dashboard, built with Opus 5.5: *"How did you get Opus 5.5 to make something with such an ugly design?"* It was *"one more prompt away"* from not looking like slop, for instance by dragging in screenshots the builder likes. His point is that slop moves: a site an agent built a year ago would have amazed people, *"but now, because we've seen it so much, we degraded it to slop."* Taste stays with the builder, and *"it's hard to explain taste to an agent."* Readers notice: *"as soon as my brain registers, 'Oh, this reads like AI,' I will downgrade it."* He named the hardest skill in fast building as *"saying no"* to features.

## Ops and finance build the company's analytics database (added 2026-12-12)

[[2026-12-09-mayhew-how-i-ai-metaview-ai-adoption-dashboard|Mayhew (Metaview) on How I AI (Dec 2026)]] describes non-engineers building shared infrastructure, not personal tools. Metaview's internal data used to live in a master spreadsheet *"run by one person who knew all the SQL."* Its ops team and head of finance moved the data into a database *"built almost entirely by non-engineers"* with Claude Code. *"The engineering team was able to consult."*

The head of finance, hired about four months earlier, pushed to *"do it all through agentic coding tools"*. Per the episode description, the head of finance has since started shipping PRs. People who build financial models already know the idea of *"a single source of truth"*. *"You give them Opus and it can be that translator."*

Mayhew does not claim it went cleanly (*"people like making bad SQL"*), and Metaview *"built guard rails and systems so that engineers can monitor."* [[Claire Vo]] describes the engineers' new job as designing *"a system by which anybody can be successful in this codebase."* Compare Remote's Labs scaffold in [[2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai|Van der Voort]], where all internal apps share one database.

## A host's vocabulary app, and code behind every research task (added 2026-12-22)

[[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk (Dec 2026)]]: the host, Russ Roberts, is not a programmer. He told Claude he could not remember the Hebrew words in the book he was reading and got a vocabulary app that he changes by asking: a speed slider, sentences read in phrases with the English, new words previewed before each sentence. *"I built so many … apps that changed my life."* Mollick says the research he delegates is *"all vibe coding"* underneath (code to download data, run analyses and render images), and that companies tell him *"one coder is doing the work that 300 people were doing before and they don't know what to do about that."* Both are floor-raising cases in [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy's]] sense. Neither discusses quality or maintenance.

## A platform sold for the internal apps, and the manifesto's line 20 (added 2026-12-22)

- **The ownership problem as a market.** [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|Ubl (Vercel, Dec 2026)]] gives a third answer to Skidmore's *"thousand versions"* problem above, after Remote's shared database: sell the governance. An enterprise platform head who wanted nothing two years ago told him this spring: *"I have 100 people wanting to deploy an app on my platform. I can only do 10 a year,"* each on a Kubernetes cluster costing *"$500 a week to operate that app that has 0.3 users."* Vercel added *"a governance layer on top"* and calls it its fastest-growing new revenue stream. A vendor's anecdote and claim, without figures.
- **Unreviewed is not the same as slop.** The No AI Slop Manifesto's line 20, read by its editor Philip Kiely on [[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show (Dec 2026)]]: *"unreviewed output isn't always bad. One-shot prompts and vibe coding are high leverage tools."* It is YK Sugi's two-regime split above, from a manifesto whose subject is slop, and it scales review to *"the importance of the thing being reviewed."*
- **A prediction to check in December 2027.** The same show: *"2027 will be the year where more code is shipped by non-developers than developers."*
