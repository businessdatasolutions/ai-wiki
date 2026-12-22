---
type: entity
kind: product
aliases: ["Antigravity", "Anti-gravity", "Google Antigravity"]
tags: [antigravity, agent-harness, google-deepmind, gemini, windsurf, ide, cli, agent-sdk, vibe-coding, through-line]
since: 2026
confidence: 0.75
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 9
relationships:
  - type: part-of
    target: Google
    via: "Google's agent harness, built by the Windsurf team that joined Google; powers search, the Gemini app, Cloud, and AI Studio"
  - type: instance-of
    target: agent-harness
    via: "Antigravity is a concrete agent harness — an ecosystem of IDE, web agent surface, CLI, SDK, and a Gemini-API managed agent"
---

# Antigravity

Google's **single agent harness**, built by the **Windsurf** team that joined Google. Per [[Logan Kilpatrick]] in the [[2026-06-11-kilpatrick-sequoia-model-eats-the-harness|Sequoia interview]], it is "a lot of things" — a core IDE, an agent-first web surface, a CLI, an SDK, and a managed agent available through the Gemini API — designed to "meet developers wherever they are."

## Why it matters to the wiki

- **The new through line for Google.** The *same* Antigravity harness powers search, the Gemini app, [[Google]] Cloud, and AI Studio — taking over the connective-tissue role that the Gemini *model/API* used to play across Google's ~50 products. A concrete instance of the [[agent-harness]] concept at hyperscaler scale.
- **Coding harness → general-purpose harness.** Kilpatrick: "coding has proved to be the general-purpose agent harness." ~80% shared base, specialized per use case (vibe coding vs. a 24/7 consumer agent).
- **Named as a harness, by Google, in Google's own harness explainer.** In [[2026-07-16-baugues-thurium-google-cloud-what-is-an-agentic-harness|*What is an Agentic Harness?*]] (July 2026), Greg Baugues lists it among *"the most popular agentic harnesses today — so like a Claude Code or an Antigravity or a Codex"* — and the point he makes with the list is the **harness/interface decoupling**: each of the three carries several interfaces over one runtime, so the product name is not the unit of analysis. Note the ordering: Google's own DevRel names a competitor's harness first.
- **In an evaluation role, not a coding one.** In [[2026-09-30-zamora-feroz-why-your-ai-agent-fails-in-production|Google Cloud Tech's *AI Agent Clinic* (September 2026)]], Antigravity reads a LangGraph agent's source and traces, draws its architecture as a Mermaid diagram, runs the agent on three more repositories to generate test scenarios, writes the trace converter that lets Google's ADK-built eval toolkit read the agent, and drafts the eval metrics. The developer reviews the metrics; no check of the judges against human labels is shown.
- **In a research role (added 2026-12-22).** [[2026-12-21-stapleton-researchers-using-gemini-still-hallucinates|Stapleton (December 2026)]] shows Antigravity's plugin section of *science skills*: a scientific literature review writer and **Citation Checker**, which audits a bibliography and checks each attributed claim against the paper it cites. Google's announcement quotes a researcher who verified 69 references and 129 claims in minutes. Google's own caveat comes with it: judging whether a nuanced claim is supported by its reference *"is often a fuzzy task that requires domain judgment."* The figures are a vendor testimonial, relayed by a creator who sells a course on AI for academics.
- **Already in the corpus.** Named ("Anti-gravity") alongside Claude Code, Cursor, and OpenCode in [[2026-05-04-rethinking-agents-harness-is-all-you-need]] as one of the harnesses that drives same-model performance variance.
- **Year one, by Google's own count (added 2026-12-22).** [[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show (Dec 2026)]]: Antigravity launched as *"an agent manager sitting next to your IDE"* and turned one on 18 November 2026. From version 2.0 (May 2026) it ran as *"10 surfaces, sharing one harness"*: a desktop app, a CLI, a Python SDK and extensions for Eclipse, JetBrains, Visual Studio, VS Code, Xcode and Zed. The desktop app added a browser, a PDF viewer, scheduled background automations and a plugin marketplace (Figma, Linear, Notion, Stripe, Vercel); the team shipped 51 releases in November. Its orchestrator routes Gemini 4 Neon to plan and Hydrogen to execute, and it offers five multi-agent modes (subagents, Boost, dynamic workflows, Swarm, Teamwork). The headline claim: Neon fixes 12.8% of bugs on a benchmark the show calls SWE-sweep in a bare wrapper and 39% in Antigravity. All figures are Google's.

Built within [[Google DeepMind]]; the *model-eats-the-harness* tension (Kilpatrick's own thesis) applies to Antigravity as much as to any harness.

## A plugin marketplace and a CLI (added 2026-11-23)

In [[2026-11-23-google-cloud-tech-why-agent-demos-break-in-production|Google Cloud Tech's four-layer video (Nov 2026)]], Antigravity's app has a *Customizations* marketplace of Google plugins and skill collections: Google Cloud Developer, Google Developer Knowledge, Science, Dart and Flutter, Data Agent Kit, Google Maps Platform, Gemini API, Android CLI, Chrome DevTools, Firebase and others. Samborski stresses that the Google Cloud Developer plugin and its skills also work with Claude Code and Codex. The review demo runs in *Antigravity CLI 1.5.9* with *Gemini 4 Carbon (Low)* and a 1M-token context; a banner introduces *Gemini 4 Hydrogen* as *"our daily driver for rapid coding and dependable agentic execution."*
