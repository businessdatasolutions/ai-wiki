---
type: entity
kind: organization
aliases: ["Google", "Google LLC", "Alphabet (operating subsidiary)", "Google for Developers", "Google Cloud Tech", "Google Cloud"]
tags: [google, big-tech, hyperscaler, ai-lab, foundation-models, gemini, google-cloud, google-research, google-brain, gemini-api, file-search, multimodal-rag, notebooklm, flow, veo, ai-product-management, bfloat16, coral-edge-tpu, tensorflow, edge-ml]
since: 1998
confidence: 0.95
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 52
relationships:
  - type: published-by
    target: 2026-06-12-mcveety-hormati-google-cloud-open-knowledge-format
    via: "Google Cloud Data Cloud / Data Analytics Blog — introduces the Open Knowledge Format (OKF) v0.1; Google Cloud's Knowledge Catalog updated to ingest OKF"
  - type: published-by
    target: 2026-04-22-cheung-ippolito-secchi-google-agents-cli
    via: "Google Developers Blog announcement of Agents CLI in Agent Platform"
  - type: published-by
    target: 2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer
    via: "Google for Developers YouTube channel, Google I/O 2026 Professional Development track"
  - type: published-by
    target: 2026-06-10-google-cloud-tech-ai-agents-explained-first-agent
    via: "Google Cloud Tech YouTube channel — ADK first-agent tutorial built on the ReAct loop"
  - type: published-by
    target: 2026-07-16-baugues-thurium-google-cloud-what-is-an-agentic-harness
    via: "Google Cloud Tech YouTube channel, *AI Builder Essentials* series — the harness/interface definitional explainer with Greg Baugues and Tilde Thurium"
---

# Google

Big-tech platform company; operating subsidiary of Alphabet. Within this wiki Google appears primarily in three roles: **AI lab** (Gemini family of foundation models, ADK harness framework), **cloud hyperscaler** (Google Cloud Platform and the Agent Platform that hosts agent-runtime infrastructure), and **research publisher** ([[Google Research]] preprints and reports). The wiki holds a small but growing primary-source footprint on Google as of May 2026 — see *Mentioned in* below for current edge count.

## Sub-organizations and brands appearing in the wiki

- [[Google Research]] — research arm; producer of the Gemini model family; anchor of the durable-skills measurement work ([[2026-05-07-globerson-et-al-scalable-measurement-durable-skills|Globerson et al. 2026]] / Vantage / Executive LLM platform).
- **Google Cloud / Google Cloud Platform** — hyperscaler division. Surfaces in this wiki via Cloud Run, GKE, Agent Runtime, Cloud Build, Cloud Trace / Logging / Monitoring as deployment, CI/CD, and observability substrates for agents. Sponsor of the Agents CLI announcement. Also the publisher of the **Open Knowledge Format (OKF) v0.1** ([[2026-06-12-mcveety-hormati-google-cloud-open-knowledge-format|McVeety & Hormati 2026]]) — an open spec formalizing the [[llm-wiki|LLM Wiki]] pattern, with Google Cloud's Knowledge Catalog updated to ingest it. OKF is a **second instance of the Bfloat16 pattern** noted below — a Google-built data/knowledge format proposed as an open industry standard.
- **Google Cloud Tech** — Google Cloud's developer-relations YouTube channel, and by mid-2026 the wiki's second-most-cited Google publishing surface. Two sources: the [[2026-06-10-google-cloud-tech-ai-agents-explained-first-agent|ADK first-agent tutorial]] (June 2026) and the [[2026-07-16-baugues-thurium-google-cloud-what-is-an-agentic-harness|*What is an Agentic Harness?*]] explainer (July 2026, *AI Builder Essentials* series, with **Greg Baugues** and **Tilde Thurium**). Carried as an `aliases:` entry on this page rather than as a separate entity — it is a channel of Google, not a distinct organisation, and treating it as one would fragment the Google footprint. The harness explainer matters disproportionately for its length: it is the corpus's **cross-vendor ratification of the [[agent-harness]] construct**, with Baugues defining *"the harness is everything after the LLM"* and adopting [[Simon Willison]]'s agent definition on camera, while naming a competitor's product (Claude Code) first among his harness examples.
- **Google Developers** — developer-relations division publishing the Google Developers Blog; the channel for the [[2026-04-22-cheung-ippolito-secchi-google-agents-cli|Agents CLI]] announcement.
- **Gemini Enterprise** — enterprise distribution surface for agents registered via the Agents CLI. (Single-source mention; promote on second-source coverage.)
- **Google Brain** — Google's ML research division (subsumed into Google DeepMind / Google Research over time). Surfaces in this wiki as the **originator of Bfloat16** — the ML-bespoke 16-bit floating-point format (1 sign + 8 exponent + 7 mantissa) that won the training-precision war over IEEE 754 FP16 (1+5+10) because the extra exponent bits give wider *dynamic range* at the cost of mantissa precision. Bfloat16 is named in [[2025-05-17-turc-llms-low-precision-quantization-fundamentals|Turc 2025]] as *"introduced by Google Brain, hence the B, specifically for machine learning ... important for training models where we want the ability to represent very low numbers in the vicinity of zero."* The wiki's first **vendor-built-data-format-becomes-industry-standard** example.

## Edge ML hardware

- **Coral Edge TPU** — Google's low-power processor for IoT devices (sensors, smart cameras, on-device ML). Named in [[2025-05-17-turc-llms-low-precision-quantization-fundamentals|Turc 2025]] as the example of edge-ML hardware that *"doesn't even support floating-point operations at all"* — making INT8 quantization not an optimisation but a *prerequisite* for deployment. The wiki's first **Google edge-ML hardware mention**, and the wiki's first concrete anchor for the bottom-end of the [[2026-04-28-ftsg-convergence-outlook-2026|FTSG]] *edge-AI convergence* claim.

## ML frameworks

- **TensorFlow** — Google's open-source ML framework. Named in [[2025-05-17-turc-llms-low-precision-quantization-fundamentals|Turc 2025]] as having **built-in quantization support** alongside Meta's PyTorch; both abstract the integer-only-arithmetic / fixed-point-multiplication machinery from end-user model developers. *The framework-level companion to the Coral hardware-level edge-ML deployment story.*

## Platform / product engineering

- **Agent Platform** — Google Cloud's umbrella for agent-runtime infrastructure.
  - **Agents CLI in Agent Platform** — released 22 April 2026 as the unified programmatic backbone for the [[agent-development-lifecycle|Agent Development Lifecycle (ADLC)]]; bundles **seven specialized skills** (Workflow / ADK Code / Scaffold / Evaluation / Deployment / Publish / Observability); two-mode design (Agent Mode for AI coding agents, Human Mode for deterministic CLI use). See [[2026-04-22-cheung-ippolito-secchi-google-agents-cli]].
  - **Agent Runtime / Cloud Run / GKE** — three deployment substrates the CLI targets via `agents-cli deploy`.
  - **agent-eval** — an evaluation toolkit in Google's Professional Services repository: a CLI walkthrough of the Vertex AI GenAI Evaluation Service for ADK agents (`setup` once per shell, `init` once per agent, `run` every iteration). In [[2026-09-30-zamora-feroz-why-your-ai-agent-fails-in-production|Google Cloud Tech's *AI Agent Clinic* (September 2026)]] it is adapted to a LangGraph agent through an OpenInference trace converter. On-screen note: its scripts *"are expected to be integrated into the Agents CLI eval module by the end of this year"*, a vendor roadmap statement.
- **ADK (Agent Development Kit)** — Google's open-source agent-engineering framework. Listed in [[2026-05-07-kokane-agent-harness-vs-systems-design|Kokane's]] Layer 2 harness-frameworks alongside LangChain, Microsoft Agent Framework, LlamaIndex, CrewAI, Haystack, DSPy. The Agents CLI's **ADK Code** skill is the Python-API reference surface for ADK. The [[2026-06-10-google-cloud-tech-ai-agents-explained-first-agent|Google Cloud Tech first-agent tutorial]] (June 2026) is the wiki's first **hands-on ADK build**: a self-correcting multi-agent blog-writer using `LlmAgent` / `LoopAgent` / root-agent-with-tools, framed explicitly on the [[react-reasoning-acting|ReAct]] loop.
- **A2A / A2UI / MCP integration** — Google Cloud names A2A and A2UI alongside MCP as the agent-integration protocols the platform supports natively.
- **AI Hypercomputer and agent runtimes (added 2026-11-16).** In [[2026-11-09-vahdat-lohmeyer-google-cloud-future-of-ai-infrastructure|The Future of AI Infrastructure (Google Cloud Tech, Nov 2026)]], Google presents its own stack for agents; the descriptions and figures are Google's claims about its products. As presented: four eighth-generation TPU systems (8T for training, 8i for low-latency inference, and the newly announced 8TX for confidential inference and 8i Max for very long contexts); TorchTPU, *"built with a PyTorch team at Meta,"* TPU support in vLLM and SGLang, and llm-d 1.0 in GKE Inference Gateway; [[NVIDIA]] Vera Rubin GPUs on Google Cloud; **Agent Compute Engine**, microVM sandboxes that pause and resume with their memory and disk state, on which Google says its own Gemini agents run; **Agent Substrate**, an open-source agent runtime on Kubernetes APIs that Google is donating to the CNCF; and a governance layer for agents (Agent Gateway, Agent Registry, Agent Identity, Agent Observability). Google reports a fleet-wide power usage effectiveness of 1.09 and says **Project Suncatcher** has run TPU inference on a prototype satellite in low Earth orbit.

## Models referenced in this wiki

- **Gemini family** — the Google Research foundation-model line referenced as the autorater substrate in [[2026-05-07-globerson-et-al-scalable-measurement-durable-skills|Globerson et al. 2026]] (Pearson r = 0.88 vs human experts on creativity assessment).
- **Gemini CLI** — Google's coding-agent CLI; named as an Agents-CLI consumer alongside Claude Code and Cursor in the [[2026-04-22-cheung-ippolito-secchi-google-agents-cli|Agents CLI]] announcement.
- **Gemini API File Search** — hosted RAG primitive on the Gemini API. May 2026 update added multimodal support (via **Gemini Embedding 2**), custom metadata filters, and page-level citations. See [[2026-05-05-google-gemini-file-search-multimodal]].
- **Gemini Embedding 2** — Google's multimodal embedding model (text + images), powering File Search as of May 2026.
- **`gemini-3-flash-preview`** — generation model demonstrated in the File Search code sample.
- **NotebookLM** (notebooklm.google) — Google's note-taking / multi-source-research tool with **audio-overview** and (newer) video-overview features. Surfaces in [[2025-12-01-marily-nika-pms-who-use-ai-will-replace-those-who-dont|Nika 2025]] as an unconventional **AI-as-judge** pattern: upload all student-pitch audio recordings into one notebook, prompt the audio-overview hosts with judging criteria, generate a live interactive radio-podcast that announces winners. Two-way interactive mode allows audience call-ins.
- **Flow** (Google Labs, labs.google/flow) — text-to-video creator app, powered by Veo. Used in [[2025-12-01-marily-nika-pms-who-use-ai-will-replace-those-who-dont|Nika 2025]] for the smart-fridge promotional clip generation.
- **Veo** — Google's video-generation model, the engine behind Flow. Also referenced in passing as a tool a PM can prompt directly with PRD-derived content.
- **Google AI Studio (prototyping)** — named in [[2025-12-01-marily-nika-pms-who-use-ai-will-replace-those-who-dont|Nika 2025]] alongside v0 and Lovable as a vibe-coding-class prototyping tool. Not deeply demonstrated.

## People at Google referenced in this wiki

- **Marily Nika** — AI Product Lead at Google; founder of the AI Product Academy (separate from her Google role). First wiki source mention by name in [[2025-12-01-marily-nika-pms-who-use-ai-will-replace-those-who-dont|Nika 2025]] (How I AI). Per the [author-entity-promotion rule](../../CLAUDE.md#author-entity-promotion), do not promote on a single source.
- **James Manyika** — see [[James Manyika]] entity (already in the wiki).
- **Jaana Dogan** — engineering leader on Gemini API, surfaced via [[2026-05-07-kiron-schrage-compound-benefits|Kiron-Schrage 2026]]'s anchor anecdote (*"It's not perfect and I'm iterating on it."*). Single-source first mention; not yet promoted.
- **Ivan Solovyev / Kriti Dwivedi** — Gemini File Search team members; see [[2026-05-05-google-gemini-file-search-multimodal|Solovyev & Dwivedi 2026]].
- **Nicole Forsgren** — lead, Developer Intelligence team at Google; founder of the **DORA (DevOps Research and Assessment)** programme; lead author of *Accelerate* (2018). Speaker at Google I/O 2026 in *[[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Build core skills to thrive as an AI-era developer]]*. The talk explicitly cites the DORA research for both the productivity-paradox claim (individual gains, team-level losses — the engineering-team correlate of [[micro-productivity-trap]]) and the **AI-as-amplifier-and-mirror** framing. First-mention; promote on second-source coverage.
- **Andrew Macvean** — lead, Developer Intelligence team at Google; co-presenter with Forsgren at Google I/O 2026. First-mention; promote on second-source coverage.
- **Amin Vahdat** — SVP and Chief Technologist of AI and Infrastructure; presented the hardware half of [[2026-11-09-vahdat-lohmeyer-google-cloud-future-of-ai-infrastructure|The Future of AI Infrastructure]] (Google Cloud Tech, Nov 2026). First-mention; promote on second-source coverage.
- **Mark Lohmeyer** — VP and GM, AI and Computing Infrastructure, Google Cloud; presented the software and agent-runtime half of the same livestream. First-mention; promote on second-source coverage.
- **Maria Biggs** — engineering director, Project Suncatcher; gave a short update on TPUs in orbit in the same livestream. First-mention; promote on second-source coverage.
- **Aron Eidelman** — see [[Aron Eidelman]] entity (Security Advocate, Google Cloud; promoted 2026-11-23 on his second appearance).

## Internal teams referenced in this wiki

- **Developer Intelligence team** — Google's in-house engineering-research team studying how Google engineers work with AI. Anchor for [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean 2026]]. The talk's data points — *"~3/4 of all code at Google is now written by AI"* and *"no measurable increase in outages or decrease in system reliability"* — are this team's research output.
- **DORA (DevOps Research and Assessment)** — Forsgren-led research programme running annual State of DevOps reports since 2013; the empirical backbone for [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean 2026]]'s productivity-paradox and amplifier-and-mirror claims. First-mention as a wiki referent; promote to its own entity page on second-source coverage.

## Inside-Google engineering practices referenced in this wiki

The [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren/Macvean 2026]] talk anchors several concrete Google practices worth tracking as discrete referents:

- **Search-org PM platforms.** Internal platforms that let PMs ship features all the way through to live production experiments without explicitly authoring each line of code — the Google-side empirical exemplar for [[2026-05-07-singhal-stanford-cs153-product-management-in-ai-era|Singhal's PM-as-product-builder thesis]].
- **Code-review agent stack.** Three-layer agent system used at fleet scale: **Code Review Agents** (functionality / reliability / performance / usability / security / maintainability), **Shepherding Agents** (guide changes through CI/CD; trigger reviewers multiple times), **Risk Assessor Agents** (scan in-flight changes; flag high-risk for human review).
- **TensorFlow migration three-agent architecture.** A planner / orchestrator / coder triad with product-specific playbooks (YouTube-specific style for YouTube-area migrations). Cited as Google's canonical multi-agent-system exemplar.
- **Quality Agent.** Stress-tests requirements and looks for logical collisions before execution begins. Single-mention as of this ingest; promote on second-source coverage.

## Google DeepMind

The combined Google AI research org (formed via DeepMind / Google Brain merger). Surfaces here as the publishing org for [[2026-05-05-google-gemini-file-search-multimodal|the Gemini File Search multimodal announcement]] (Solovyev's team affiliation). Distinct from [[Google Research]] (the older Research arm), though boundaries are not always clear in public-facing communications. Promote to its own entity page on second-source mention if the editorial distinction becomes load-bearing.

## Predicted frontier survivor (added 2026-09-21)

- [[2026-09-18-swisher-lafrance-atlantic-festival-tech-economy-is-ai-reshaping-america]] — Kara Swisher names Google as the first of the *two* frontier labs she expects to survive consolidation. Opinion.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "google") OR contains(tags, "google-cloud")
SORT file.name ASC
```

## Open questions

- **Cross-product coherence.** Two Google primaries in the wiki within ten days (Globerson et al. 2026 from Google Research; Cheung et al. 2026 from Google Developers) hint at a broader Google agent-platform thesis. Whether Google's positioning is *Gemini-as-substrate + agent-platform-as-runtime + assessment-as-product* or something looser will become clearer with more sources.
- **ADK as concept page.** ADK is referenced from three sources but currently treated as a brand mention on this entity. If a primary ADK technical-deep-dive lands, ADK could justify its own concept (or product-entity) page.
- **Gemini family entity.** The wiki has [[Anthropic]]'s Claude family enumerated explicitly (Sonnet 4.5 / Opus 4.5 / Opus 4.6) but does not yet have the parallel for Gemini. Worth filling on second-source coverage.

## Security review with agents (added 2026-10-25)

[[2026-10-20-pettit-eidelman-galloway-google-cloud-security-review-with-agents|Pettit, Eidelman & Galloway (Google Cloud Tech, Oct 2026)]]: a Google Cloud Tech livestream with three Google engineers on **Mantis**, Google's agent framework for security review (open-sourced with a reference harness on the Agent Development Kit); **CodeMender**, a managed review-and-fix agent in gated preview; and Antigravity with skills and hooks. Every code change in Google Cloud is now scanned by Mantis.

## Agent memory, and a healthcare customer (added 2026-11-04)

- [[2026-10-28-wang-google-cloud-tech-agent-memory-architecture|Wang (Google Cloud Tech, Oct 2026)]]: [[Annie Wang]] on long-term memory for multimodal agents: facts in Cloud SQL, understanding in a vector store or Vertex AI Agent Engine's Memory Bank, extraction kept off the live path.
- [[2026-10-20-parikh-google-cloud-hippocratic-ai-voice-agents-healthcare|Hippocratic AI on the Google Cloud channel (Oct 2026)]]: a customer story; voice agents for patient outreach on GKE, with Google's open Gemma models running millions of automated evaluations. The Google Cloud channel is added as an alias of this page so that its videos resolve here.

## Dual-class shares, and a stake in Anthropic (added 2026-11-16)

[[2026-10-28-damodaran-anthropic-ipo-valuation|Damodaran (Oct 2026)]] dates the spread of dual-class shares among US tech listings to Google's 2004 IPO, with ten votes per founder share. Until then, in his account, new US listings had one share class; institutional investors did not push back, and Facebook and other tech companies followed. In his reading of [[Anthropic]]'s IPO prospectus, Alphabet will hold non-voting Class N shares in Anthropic, with a share of profits and cash flows.

## A four-layer blueprint for coding agents, from Google Cloud DevRel (added 2026-11-23)

[[2026-11-23-google-cloud-tech-why-agent-demos-break-in-production|Why your AI agent demo breaks in production (Google Cloud Tech, Nov 2026)]]: host [[Smitha Kolan]] and five Google Cloud presenters set out Learn, Guard, Review and Score around a coding agent's loop. It covers Agent Skills and the Google Cloud Developer plugin (*"over 150 Google Cloud skills"*), deterministic gates ([[Aron Eidelman]]), review of large AI-generated PRs ([[YK Sugi]]) and four evaluation patterns ([[Annie Wang]]). On screen are two model names the corpus has no other source on, **Gemini 4 Hydrogen** and **Gemini 4 Carbon**, and an internal test in which Hydrogen caught 26 of 33 UI bugs against 23 for Gemini 3.8 Flash. First mentions: **Logan Hennessy** (DevRel, Google Cloud) and **Remigiusz Samborski** (Lead Developer Relations Engineer, Google Cloud); promote on second-source coverage.

## Mentioned in December 2026 (added 2026-12-04)

Gemini is one of the three assistants on McKinsey's 2026 banking consumer slide: 74% of consumers who use AI for banking reach it through ChatGPT, Claude or Gemini ([[2026-12-03-mckinsey-global-banking-annual-review-ai-disruption-dividend|McKinsey Live, Dec 2026]]).

## The London AI Campus in Camden (added 2026-12-13)

[[2026-08-24-ft-working-it-are-graduates-prepared-for-the-ai-era|FT Working It's film on graduates (Aug 2026)]] visits the **London AI Campus**, a pilot after-school programme in Somers Town that Google supports with Camden's local education authority, near its King's Cross office. It teaches AI literacy and prompt engineering to students from one of London's most deprived areas, with mentors from tech and large local employers. The campus director, Laura Flynn-Coley: *"It should never be determined by postcode."* A student at Neath College in the same film revises with Google's NotebookLM.
## The year in AI coding, by Google Cloud (added 2026-12-22)

[[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show (Dec 2026)]], a new series on the Google Cloud Tech channel hosted by Luke Schlangen and [[Smitha Kolan]], recaps Google's 2026 in AI coding:

- **Gemini 4**: Argon (October), Carbon (10 November; long migrations and security audits), Hydrogen (fast everyday model) and Neon (18 November; default for paid plans). Sundar Pichai is quoted as saying Neon reached 100 trillion API tokens in its first two weeks; his post, on screen in the episode, says this was *"50% faster than any of our prior models"* and that Google AI Ultra paid subscriptions had more than doubled since Gemini 4 launched.
- **Nano Banana 3** (preview; targeted edits, layers, editable SVG output), and the **Gemini agent** rolling out to businesses, with *minis*: team agents with their own identity and email address.
- **[[Antigravity]]**'s first year, and **Firebase AI Logic** joining on-device Gemini Nano, Apple's Foundation Models and cloud Gemini in one SDK.
- **Gemma 4** (26B) cited by a guest as an open model good enough to run on a laptop.

All launch figures are Google's own.

## Research tools on Gemini 4 (added 2026-12-22)

- [[2026-12-21-stapleton-researchers-using-gemini-still-hallucinates|Stapleton (December 2026)]]: researchers using Gemini 4 Neon, Carbon and Hydrogen through [[Antigravity]]'s science plugins, including a citation checker described in a Google DeepMind post, and a 16-line deep research skill Google published on GitHub that runs parallel sub-agents. A report he reads puts Neon's hallucination rate above the lighter models', because it declines to answer less often.
