---
type: entity
kind: organization
aliases: ["NVIDIA", "Nvidia", "NVIDIA Omniverse"]
tags: [nvidia, gpu, semiconductors, nemotron, openshell, dgx, open-weight-models, jensen-huang, nvidia-research, small-language-models, slm]
since: 1993
confidence: 0.90
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 25
relationships:
  - type: supports
    target: small-language-models
    via: "NVIDIA Research authored the field's reference position paper arguing SLMs are the future of agentic AI — read alongside the CEO-level sovereign-AI argument, the company is on both sides of the how-much-compute-does-agentic-work-need question"
  - type: supports
    target: LangChain
    via: "joint Deep Agents + OpenShell blueprint (July 2026), pairing NVIDIA's Nemotron 3 Ultra model with LangChain's Deep Agents harness"
---

# NVIDIA

GPU and AI-accelerator maker founded 1993; led by founder and CEO **Jensen Huang**. Entered the wiki as a **central-subject first appearance** via [[2026-07-08-jensen-huang-why-companies-need-open-agent-systems|Huang's interview with Harrison Chase]] (LangChain YouTube channel, 8 Jul 2026), following the same first-appearance-as-central-subject precedent used for [[Khan Academy]] and [[PwC]]. NVIDIA had previously surfaced only in passing — named alongside AMD as general-purpose silicon in [[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella/Hoffman]] — before this substantive first-party source.

## Why NVIDIA matters in this wiki

NVIDIA's pitch, in Huang's words, is that **"most companies will be built on harnesses"** rather than business processes, and that every company's durable value is its own specialized, proprietary intelligence — which it must own and improve, not outsource. NVIDIA's role in that world is supplying the open substrate (models + runtime) enterprises specialize on top of, rather than owning the specialization itself. This positions NVIDIA as an **infrastructure/substrate vendor** in the wiki's [[agent-harness]] vocabulary — adjacent to, but distinct from, [[LangChain]]'s harness/framework layer.

## NVIDIA Research, and a tension inside the company (added 2026-09-04)

NVIDIA enters the wiki a second time from a different altitude: **NVIDIA Research** (with Georgia Tech) authored [[2025-06-02-belcak-nvidia-small-language-models-future-agentic-ai|*Small Language Models are the Future of Agentic AI*]] — the reference statement of the [[small-language-models|SLM position]], and the paper carried to practitioners in [[2026-08-25-sokolenko-pycon-de-demystifying-agentic-ai-small-language-models|Sokolenko's PyCon DE talk]]. Authors: Peter Belcak, Greg Heinrich, Shizhe Diao, Yonggan Fu, Xin Dong, Saurav Muralidharan, Yingyan Celine Lin (Georgia Tech), Pavlo Molchanov.

Held next to [[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai|Huang's sovereign-AI argument]], the two documents pull in opposite rhetorical directions and both are NVIDIA speaking. Research argues the industry over-provisions frontier LLMs for agentic work that a fine-tuned sub-10B model handles, and that the centralised-inference build-out (~USD 57bn) persists largely as inertia — its **barrier B1**. The CEO argues sovereign owners should build and own frontier-scale intelligence.

They are not strictly incompatible: one is about *which model serves each invocation*, the other about *who owns the stack*. And the commercial reading reconciles them — NVIDIA sells the accelerators for centralised frontier inference **and** the consumer/edge silicon that runs SLMs locally, so "more inference in more places" is the position both documents serve. Worth stating plainly whenever either is cited: **neither is a disinterested source on how much compute agentic work needs.**

## Products referenced in this wiki

- **Nemotron (Nemotron 3 Ultra)** — NVIDIA's open-weight large language model family. On an internal Deep Agents benchmark, Nemotron 3 Ultra scores 86% vs. Claude Opus's 87%, at roughly 10x lower cost than Opus — cited by Huang as evidence that open-weight models are reaching frontier performance at a fraction of the cost. Improved not just by scale but by harness-side tuning (prompts, tools) and, prospectively, by post-training the model *inside* the LangChain harness.
- **OpenShell** — a secure, open agent runtime; the deployment layer of the Deep Agents + OpenShell blueprint, providing sandboxing and access control so enterprise IT organizations can safely run agents.
- **The Deep Agents + OpenShell blueprint** — a joint NVIDIA + LangChain announcement (8 Jul 2026): running LangChain Deep Agents with Nemotron 3 Ultra inside OpenShell, packaging model + harness + runtime + acceleration stack as a reusable enterprise starting point for building domain-specific "super agents."
- **DGX Spark / DGX station** — NVIDIA hardware named as deployment targets for enterprise agent systems, alongside cloud and on-prem options.
- **Nemotron Coalition** — named as a founding-team collaboration between NVIDIA and LangChain on Nemotron Ultra; not yet substantively detailed in the wiki.
- **Nemotron-H** (2 / 4.8 / 9B) and **Hymba-1.5B** — the small end of the family, cited in NVIDIA Research's own SLM paper as evidence that hybrid Mamba–Transformer architectures reach 30B-class instruction-following and code generation at an order-of-magnitude fewer inference FLOPs.
- **NVIDIA Dynamo** — the distributed inference framework the SLM paper names as what reduces its barrier B1 (sunk investment in centralised LLM serving) *"to a mere effect of inertia"* by supporting high-throughput low-latency SLM inference in cloud and edge.
- **Vera Rubin and Blackwell on Google Cloud (added 2026-11-16).** In [[2026-11-09-vahdat-lohmeyer-google-cloud-future-of-ai-infrastructure|Google Cloud's AI-infrastructure keynote (Nov 2026)]], Google's Mark Lohmeyer says Google invests *"equally"* in its own TPUs and NVIDIA GPUs, that A5X instances on NVIDIA's Vera Rubin platform are generally available on Google Cloud, and that Google Distributed Cloud with NVIDIA Blackwell serves *"sovereign workloads"* on premise and air-gapped. These are Google's statements about its own offering.

## People

- **Jensen Huang** — Founder and CEO. Central subject of [[2026-07-08-jensen-huang-why-companies-need-open-agent-systems|the interview]] but **dangling** (single-source, deferred) per the person-entity second-source promotion rule — central-subject status on a first appearance does not itself trigger person promotion (precedent: Sal Khan on the Khan Academy source). Promote on a second substantive Huang-authored or Huang-centric source.

## Concepts NVIDIA touches in this wiki

- [[agent-harness]] — substrate/infrastructure vendor supplying the open model + runtime layers that harnesses like LangChain Deep Agents wrap.
- [[enterprise-ai-adoption]] — the "companies built on harnesses, not business processes" thesis and the specialize-after-frontier decision rule.
- [[dynamic-capabilities]] — `digital-transforming/redesigning-internal-structures` and `digital-seizing/rapid-prototyping` per the source page's W&W tags.
- [[small-language-models]] — NVIDIA Research is the origin of the position; see the tension noted above.
- [[foundation-models]] — the device-indexed definition of "small" that the SLM paper contributes to the page's size axis.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "nvidia")
SORT file.name ASC
```

## Open questions

- **NVIDIA's own harness/runtime engineering practices** beyond the LangChain partnership — the wiki holds only this one vendor-collaboration vantage.
- **Nemotron Coalition** — named but not substantively detailed; an open ingest target if NVIDIA or LangChain publish more about the collaboration structure.
- **Jensen Huang's independent voice** — this source is a fireside interview co-framed by Chase; a Huang solo keynote or NVIDIA-first-party essay would be a useful independent second source for promoting Huang himself.

## Power and money: two views from autumn 2026 (added 2026-10-17)

- **Power.** [[2026-10-16-sivaram-shandal-bcg-pitching-progress-emerald-ai-flexibility|Sivaram on BCG's Pitching Progress]] (uploaded October 2026, recorded about November 2025): NVIDIA leads **Aurora**, a 96 MW facility in Manassas, Virginia, announced as *"the world's first power-flexible AI factory"*, with Emerald AI's software built into **NVIDIA Mission Control** so the site can cut consumption when the local grid is stressed. The aim is a reference architecture for future AI factories. The host calls NVIDIA Emerald's *"big investor."*
- **Money.** [[2026-10-15-lin-stanford-ai-club-building-in-the-ai-era|Alfred Lin (Sequoia) at the Stanford AI Club, October 2026]]: NVIDIA investing in companies that then buy its GPUs is circular, but *"money has always been circular"*; Jensen Huang's reason is that *"he wants to empower the ecosystem."* Lin's concern is the debt others take on to build data centres. He also uses Huang as his example of patience: *"the first 20 years does not look like the last 10 years."*

## The scaling era's index (added 2026-11-22)

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] uses Nvidia as the measure of the scaling era. Its market cap reached $5 trillion in October 2025, *"arguably making it the most valuable company in human history"*, and Nvidia alone accounted for more than 15% of 2025 U.S. stock-market gains. A slide in [[2026-11-19-wooldridge-stanford-hai-ai-goes-mainstream-ai100-seminar|Wooldridge's HAI seminar on it]] updates the figure to about **$5.25 trillion on 28 October 2026** and adds *"solely because they build the GPUs of choice."* Wooldridge opens the talk with *"the Nvidia scandal"*, a story about the company's CEO that broke as the report came out and that he does not describe. He uses it to argue that only the scaling era explains why it became a geopolitical question. The report calls U.S. chip export controls *"arguably the most consequential governance surprise of the period."*

## Omniverse libraries for agents (added 2026-11-23)

On its Omniverse channel, NVIDIA hosted [[2026-11-19-falkor-nvidia-omniverse-ai-agents-industrial-operations|a livestream with Falkor, a Kongsberg company (Nov 2026)]]. Ganesh Sivaraman (Omniverse strategic partnerships) describes a *"strategic shift"*: NVIDIA has split the core Omniverse capabilities into separate libraries (ovstage, ovrtx, ovphysx, ovstream), which Falkor builds on. NVIDIA's own segment presents a Blender add-on that now runs natively on Windows, and *"real-time viewer skills"* that *"teach your agent how our libraries… interconnect."* Shashi Bhushan states NVIDIA's role as *"technology enablement… we're not providing the end application."* Falkor runs its larger simulations on NVIDIA RTX PRO 6000 GPUs in Microsoft Azure.

## A server maker's view: partner, not customer (added 2026-11-23)

[[2026-11-20-liu-cnbc-managing-asia-foxconn-beyond-iphone|Young Liu (Foxconn) on CNBC's Managing Asia, Nov 2026]]: NVIDIA is *"not our biggest customers. They're our biggest partner. We ship most systems directly to our customers like Microsoft or Oracle, but with Nvidia's chip inside of it. Nvidia is probably one of the largest supplier for us."* Foxconn adopts each year's NVIDIA platform early: *"By working with Nvidia, we know what's coming."* Its Hon Hai Tech Day booth (stills on the source page) shows Vera Rubin NVL72 racks and compute trays, a Vera CPU rack tray, an NVIDIA Groq 3 LPX compute tray, Spectrum-X photonics and NVLink switch trays, and Foxconn-made cooling parts for them.

## Blackwells per knowledge worker, and Reflection AI (added 2026-11-23)

In [[2026-11-20-saedi-odd-lots-chinese-open-weight-models|Saedi's Odd Lots interview (Nov 2026)]], the US stock of *"somewhere between 5 to 10 million"* Blackwell GPUs, against about 100 million knowledge workers, is the basis for his view that *"we're massively short"* of compute. He also says Reflection AI, *"probably the preeminent US open weight model company,"* trained its flagship on 12–14,000 Blackwells and is *"allegedly … being bought by Nvidia."* Both unsourced in the episode.

## Mentioned in December 2026 (added 2026-12-04)

On [[2026-12-03-ezra-klein-odd-lots-bottlenecks-ai-boom|Odd Lots (Dec 2026)]] Ezra Klein says Jensen Huang *"really thinks it's stupid"* that AI poses takeover risk, yet proposed labs spend 80% of capacity on safety and verification; a host says Trump *"rescued Jensen by reinstating him at Nvidia"*. The episode description mentions *"the Nvidia scandal"*; the corpus holds no source on it.
- In [[2026-12-10-neubig-cmu-11-768-agents-for-coding|Neubig's CMU lecture (Dec 2026)]] the Nemotron reports are the example of a model trained on "five or more" harnesses on purpose.
- On [[2026-11-30-gu-cnbc-tech-download-xpeng-ev-makers-become-ai-companies|CNBC's The Tech Download (Nov 2026)]], Xpeng's president says all Xpeng vehicles now run on its own Turing chip, which replaced the NVIDIA chips it used before; a third-party chip *"not built to fit your software"* wastes compute.
- [[2026-12-01-wef-future-of-jobs-report-2027]] — Inception programme data on AI-native startups (Box 1.1): more than 42,000 member startups, a self-selected programme, not a census.
