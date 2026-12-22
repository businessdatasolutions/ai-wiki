---
type: concept
title: AI infrastructure
aliases: ["AI infrastructure", "AI data centres", "AI data centers", "data centre build-out", "data center build-out", "AI capex", "compute infrastructure"]
tags: [ai-infrastructure, data-centres, power, grid, cooling, liquid-cooling, time-to-power, time-to-token, permitting, skilled-trades, ai-capex, semiconductors, community-opposition, social-permission, china, energy]
confidence: 0.8
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 11
relationships: []
quality_score: 1
---

# AI infrastructure

## Working definition

The physical and financial base under AI: data centres, the chips in them, the power that runs them, the cooling that keeps them running, and the capital that pays for them. The corpus treats it from four angles: **scale** (how much is being built), **constraints** (power, permitting, labour, local consent), **engineering** (how a data centre is designed for AI loads) and **money** (whether the spending pays back). This page collects them; the users of the compute are on [[enterprise-ai-adoption]] and [[foundation-models]].

## Scale

- [[2026-04-30-ai-index-report-2026|AI Index 2026]]: **5,427** US data centres, more than ten times any other country; AI data-centre power capacity of **29.6 GW**, *"comparable to New York state at peak demand"*; almost every leading AI chip made by one foundry, TSMC.
- [[2026-09-08-hatzius-gs-macro-impact-of-ai-gdp-productivity-jobs|Hatzius (Goldman Sachs, Aug 2026)]]: AI investment of about **$600 billion in the US and $1 trillion globally**, peaking at 2.5–3% of US GDP around 2027–28, *"within the range of past technological revolutions"* (19th-century railway booms reached about 5%). It adds only about a tenth of a point to measured US GDP growth, because the equipment is largely imported and semiconductors count as intermediate inputs.
- [[2026-10-04-chu-liu-dw-the-dip-how-china-is-viewing-the-ai-race|Chu & Liu (DW, Oct 2026)]]: China powers data centres with renewables, builds generation beside them and routes training to Inner Mongolia, Xinjiang and Gansu; Liu says the US may invest *"over 10 trillion"* across AI-related industry by 2030, China less, to avoid stranded assets.

## Constraints

- **Power, at the peak.** [[2026-10-16-sivaram-shandal-bcg-pitching-progress-emerald-ai-flexibility|Sivaram (Emerald AI, BCG Pitching Progress)]]: the grid is truly stressed *"on the order of 1% per year or less,"* and *"100 gigawatts of existing stranded capacity"* could serve years of data-centre growth if data centres can ramp down at those moments. BCG's Stevan Jovanovic: about 1,200 GW installed in the US at 40–50% average utilisation, against 80–100 GW of new data-centre demand.
- **Execution.** [[2026-07-30-hines-pierce-mckinsey-ai-physical-world-more-valuable|Hines-Pierce (The McKinsey Podcast)]]: *"we are not capital constrained … What we are is execution constrained"*: sourcing, permitting, bringing power. *"We're not producing enough electricians,"* so it *"shows up in increased costs"*; $1.5 trillion of funded US projects await permits.
- **Pacing items, not ceilings.** [[2026-12-14-albertazzi-mckinsey-vertiv-next-phase-of-ai-infrastructure|Albertazzi (Vertiv)]]: power, permitting and skilled labour on site pace the industry's growth, but *"none has turned into a ceiling."*
- **The next chip bottleneck.** [[2026-06-09-cloudflare-investor-day-2026|Cloudflare's Investor Day]] argues that the CPU for running agents, not the GPU, is *"the next bottleneck to AI adoption"*: a billion knowledge workers with ten agents each would need about a billion CPUs, some 20 times current global server-CPU production.

## Engineering

[[2026-12-14-albertazzi-mckinsey-vertiv-next-phase-of-ai-infrastructure|Albertazzi]] describes the design problem from the equipment side. Denser loads make liquid cooling mainstream, but it is one link in a thermal chain with air cooling (*"it will never be 100%"* liquid) and heat rejection, and sites are built for loads nobody can yet specify. The goal is *"time to token"*: prefabricated modules, reference designs and digital twins that turn *"a construction business"* into *"a manufacturing business,"* and a design in which *"you really cannot afford to waste a single electron or a molecule"* of constrained grid or behind-the-meter power. Sivaram's equivalent is *time to power*: a 200 MW site connected a year earlier and upsized to 230 MW is worth *"a 15% NPV uplift."* Both say speed of deployment, not running cost, is where the value lies. [[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella]] calls the same economics *"electrons to tokens."*

## Consent

Local opposition recurs. [[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella]] says a data centre must show its community concrete benefits (tax base, schools, water, electricity prices), or the industry loses *"social permission."* Sivaram reports the perception that a data centre raises neighbours' power bills. Albertazzi calls opposition *"a pacing element"* answered when developers *"take the time to explain"* the benefits; [[2026-12-14-hoffman-a16z-how-ai-will-reach-the-rest-of-the-economy|Hoffman]] places the data-centre dispute inside a wider US distrust of AI that he blames partly on the industry's messaging. [[2026-09-18-swisher-lafrance-atlantic-festival-tech-economy-is-ai-reshaping-america|Swisher]] reads the anger as *"a proxy for the anger regular people know and feel"* about concentrated power.

## Debates and supersession

- **Ceiling or pacing item?** Albertazzi says no constraint has become a ceiling; Hines-Pierce calls the industry execution-constrained, with costs rising because trades cannot be trained fast enough; Sivaram says the power constraint is a few peak hours and could be relieved by flexibility rather than new build. They agree on the list of constraints, not on how binding it is.
- **Does the spending pay back?** [[2026-08-18-covello-gs-new-models-ai-investment-landscape|Covello (Goldman Sachs)]]: so far *"all of the economic value is accrued to the semiconductor companies,"* which is *"completely unsustainable."* Hatzius: the peak share of GDP is within historical range. [[2026-10-15-lin-stanford-ai-club-building-in-the-ai-era|Lin (Sequoia)]]: circular money is normal; *"the bigger concern actually is just the amount of debt companies are taking on."* Three different questions (value capture, scale, financing), not yet set against one another.
- **How to read local opposition.** A communication problem to be met with explained benefits (Albertazzi, Hoffman), a demand for concrete local benefits (Nadella), or a political response to concentrated power (Swisher). Recorded as a `contradicts` edge between the Hoffman and Swisher source pages.
- **Interest.** Vertiv sells cooling and power systems, Emerald AI sells flexibility software, Hines sells powered land, Cloudflare sells CPU-based agent execution. Each source's account of the bottleneck matches its product. The AI Index and Hatzius are the only sources here without a product in the build-out.

## Related concepts

- [[foundation-models]] — what the compute is built to train and serve.
- [[enterprise-ai-adoption]] — the demand side.
- [[ai-sovereignty]] — where countries ask who owns the data centres and chips.
- [[open-source-ai]] — cheaper models as one way to need less of it.
