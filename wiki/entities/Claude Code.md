---
type: entity
kind: product
aliases: ["Claude Code", "Claude Cowork", "Claude Co-work"]
tags: [claude-code, anthropic, coding-agent, agent-harness, agentic-engineering, cli, routines, goal-loop, hooks, subagents, agents-md, auto-mode, permission-classifier, dynamic-workflows, claude-cowork, vertex-ai]
affiliation: "Anthropic"
confidence: 0.9
last_confirmed: "2026-12-24"
accessed_at: "2026-12-24"
source_count: 39
relationships:
  - type: part-of
    target: Anthropic
    via: "Anthropic's coding-agent product / CLI"
  - type: instance-of
    target: agent-harness
    via: "a productised agent harness — the reference coding agent practitioners benchmark other harnesses against"
---

# Claude Code

**[[Anthropic]]'s coding agent** — a terminal/CLI-first agent (with a desktop "Claude Cowork" surface) that has become, across the wiki's 2026 sources, the **reference [[agent-harness|harness]] practitioners benchmark other tools against**. It is mentioned in ~45 wiki sources and is the named instantiation behind much of the [[agentic-engineering]] and [[agent-harness]] literature: [[2026-05-15-osmani-agent-harness-engineering|Osmani]] names it in the convergence observation (*top coding agents — Claude Code, Cursor, Codex, Aider, Cline — look more like each other than their underlying models do*); [[2026-06-19-chou-yc-lightcone-40-year-old-solo-founder|Chou]] cites it as the model of a purpose-built harness (*"Anthropic did it wonderfully for Claude Code"*).

Its harness primitives recur throughout the wiki: **AGENTS.md**-style instruction files, **hooks**, **subagents**, **skills**, and — per [[2026-06-17-vo-how-i-ai-ai-agent-loops-claude-code-codex|Vo's How I AI loops explainer]] — **"routines"** (scheduled loops) and the **`/goal`** primitive (a goal loop: run against a measurable outcome until validated or blocked), shipped at parity with [[OpenAI]] Codex's "automations."

## The first-party mechanical account (He, August 2026)

[[2026-08-19-he-databricks-anthropic-primitives-to-production-agents|Isabella He's meetup talk]] is the corpus's most concrete **vendor-side** description of how Claude Code works under the hood, from someone who works on its internals (compaction, tool-result clearing, the `/init` experience):

- **Tool count and composition.** *"Claude Code has access to about 14 or 15 tools, things like bash, edit, grep, glob. And these are actually tools that you all have at your disposal in your terminal as a developer as well."*
- **The retrieval-architecture choice, stated as a deliberate break with prior art.** *"What a lot of agents did before Claude Code was essentially semantic search over a particular file, which is looking for things like keyword phrasing, and you had to feed it a specific file to edit. But Claude Code instead essentially has the same set of tools that you have access to as a developer… You can run Claude Code on a codebase that is millions or hundreds of millions lines of code."* This is a first-party statement that **developer-grade navigation tools replaced embedding search** in the reference harness — relevant to [[syntheses/is-rag-dead|is-rag-dead]].
- **Model tiering inside the harness.** *"The Claude Code default subagent for the explore mode is a Haiku subagent"*, reporting back to Opus or Sonnet.
- **Claude Code as substrate for non-coding domains.** *"Claude Code could power a customer support agent. It could power an incident response agent"* — the same core primitives (code execution, file system, web search, to-do list) plus domain skills. The SRE demo in the same talk is that claim executed.
- **Auto mode**, offered as a throwaway aside but dated: *"we recently announced an auto mode as well in Claude Code… I haven't seen a permission prompt in a long time."*

## Auto mode and dynamic workflows, explained by the team (July 2026)

[[2026-07-06-google-cloud-agent-factory-intent-driven-development|Lydia Hallie]] — on the Claude Code team, interviewed on Google's own channel — supplies the mechanism behind two features the wiki previously carried as names.

**Auto mode is a classifier, not a preset.** He's throwaway aside above dated the feature; Hallie says what it does. The prior product offered two bad options — ask on everything, which produces what Hallie calls **permission fatigue** (*"after a while you're just like, yeah, go ahead. Whatever"*, and *"[you] won't read them as much anymore"*), or `--dangerously-skip-permissions`, where *"if it's about to delete your root file, there's no going back."* Auto mode

> *"sits in between your denial list and allow list. So auto mode runs a different classifier between all the tool calls."*

It triages each call by danger, reads the session so that an explicitly requested deletion is not treated as dangerous, and — as a side effect of interposition — catches prompt-injection attempts in tool results. The purpose is autonomy: *"this actually enables you to run Claude Code way more autonomously in these longer running sessions."* On Google's Agent Platform it is **off by default**, behind `CLAUDE_CODE_ENABLE_AUTO_MODE`. No calibration data is reported. See [[agent-oversight-and-delegation]].

**Dynamic workflows trades non-determinism for a generated program.** Hallie concedes the defect plainly — ad-hoc subagent spawning *"is very non-deterministic. Sometimes it might spin up four subagents, sometimes it might not even use subagents. The other time it uses 10 subagents"* — and describes the fix: Claude Code **writes a JavaScript file** describing the run (*"I didn't type this. This is all Claude"*), with parallel build agents inside sequentially-gated phases (build → integration → review → verify). The file is editable, including **per-subagent model choice**, and saveable as a named command that re-runs identically. Design target: *"hundreds of subagents… for tasks that takes hours or days."* On camera the feature was too slow to demo live. See [[agent-fleet-management]].

**Cowork is the same runtime.** Asked about the non-coding expansion, Hallie dates it to December 2025 — Anthropic staff using Claude Code for marketing and data-science work — and states the architecture: *"we wanted to build a better harness for these types of tasks… Cowork came out in a week… It still uses the Claude Code runtime underneath, so it can still do coding… but we just have better connectors and better system prompts in Cowork."* This confirms the alias at the top of this page as an architectural fact rather than a branding one, and corroborates [[2026-08-31-blum-how-i-ai-claude-cowork-pm-system|Blum's]] *"it's not Cowork in itself."*

**Distribution.** The episode demonstrates Claude Code running on **Google Cloud Vertex AI**, set up either by hand (`gcloud`, Vertex AI API, environment variables) or through a built-in `/setup-vertex` wizard that enumerates the available models and pins a working model and context window. Anthropic's coding agent shipping as a first-class citizen inside a competitor's platform, demonstrated on that competitor's channel.

Claude Code is also named first among example harnesses by a **competitor's** developer relations in [[2026-07-16-baugues-thurium-google-cloud-what-is-an-agentic-harness|Google Cloud Tech's harness explainer]] — *"so like a Claude Code or an Antigravity or a Codex"* — used there to make the harness/interface decoupling point.

## Appears in this wiki via

- [[2026-08-19-he-databricks-anthropic-primitives-to-production-agents]] — the first-party mechanical account above.
- [[2026-07-06-google-cloud-agent-factory-intent-driven-development]] — auto mode, dynamic workflows, Cowork's origin, Vertex AI distribution.
- [[2026-04-23-tan-yc-how-to-make-claude-code-your-ai-engineering-team-gstack]] — dedicated how-to: making Claude Code an AI engineering team.
- [[2026-06-17-vo-how-i-ai-ai-agent-loops-claude-code-codex]] — routines + `/goal` loop primitive; live build of a daily aging-PR review routine.
- [[2026-05-15-osmani-agent-harness-engineering]] — named in the cross-agent convergence observation.
- [[2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook]], [[2026-05-20-ng-deeplearningai-ai-dev-26-sf-future-of-software-engineering]], [[2026-04-11-nodus-labs-fix-karpathys-llm-wiki-knowledge-graph-infranodus]] — referenced as a candidate coding-agent / harness tool.

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "claude-code")
SORT file.name ASC
```

## Open questions

- `source_count` here counts inbound wikilinks; ~45 source pages mention Claude Code in prose without linking. Worth a future lint pass to convert prominent prose mentions to wikilinks now that the page exists.
- **Codex** ([[OpenAI]]'s coding agent) is the recurring sibling product and is referenced as a `[[Codex]]` wikilink without a page — a parallel promotion candidate if a second substantive source lands.

## As the hook for YC's "20x company" argument (added 2026-09-28)

[[2026-02-14-tan-yc-the-new-way-to-build-a-startup|The New Way To Build A Startup (YC, Feb 2026)]] opens: *"If you haven't tried Claude Code in the last month, it's time to give it another shot… It feels like AGI is here."*

## Every employee as a builder (added 2026-11-04)

[[2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai|Van der Voort (Remote) on BNR (Oct 2026)]]: Remote's staff build their own internal apps with Claude Code in a scaffold called Labs, on one shared database, and its compulsory AI course ends with each employee building something in Claude Code. The CEO's claim: AI wrote about 40% of Remote's code at the start of 2026 and 100% by October.

## Named by AI100 (added 2026-11-22)

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] names Claude Code twice. As agentic AI, it has *"shown the strong potential for agentic workflows in software development"*. With GitHub Copilot, Cursor and Codex it is one of the tools representing *"the state of the art in automated program synthesis."*

## Named by Google as a skills-compatible harness (added 2026-11-23)

In [[2026-11-23-google-cloud-tech-why-agent-demos-break-in-production|Google Cloud Tech's four-layer video (Nov 2026)]], Google lists Claude Code first among the harnesses that support the Agent Skills specification, and says Google's Cloud Developer plugin and skill catalogue work *"with Claude Code, Codex, or any other compatible agent."*

## A fixed-harness comparison point in the Harness² paper (added 2026-11-28)

In [[2026-10-09-xu-harness2-recursive-agent-harnessing-paper|the Harness² paper (arXiv, 9 Oct 2026)]], Gemini 3.5 Flash runs unchanged under four production harnesses on WorkBuddy-Bench: CodeBuddy, OpenCode, Codex and Claude Code. Claude Code scores highest of the four on Code and Office, and Codex on Web; no fixed harness leads everywhere. Claude Code here runs a non-Anthropic model, so the comparison is of the harness alone. Harness², starting from OpenCode at a budget of *k*=5, beats the strongest fixed harness by 4.6 to 5.8 points.

## The platform under it (added 2026-12-04)

[[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse (Nov 2026)]]: Claude Code on the web and on mobile runs on the same Managed Agents architecture as the API product. Its first version booted Claude Code inside a sandbox per session and was replaced before GA. Inside Anthropic, engineers use Claude Code and Cowork for human-in-the-loop work, and a customised system *"like Claude Tag"* for cloud agents in Slack.

## In a Stanford lecture and a McKinsey podcast (added 2026-12-04)

- In [[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|Ryan's CS329Z lecture]] (Nov 2026), Claude Code is one of three harnesses on a Terminal-Bench 2 chart. It is the best harness on Claude Fable 5 (75.6%) but not on Opus 4.8, Sonnet 4.6 or Haiku 4.5. It also serves as the example of passing a failed tool call back to the model.
- Levin (McKinsey) names *"chat and Claude Code"* rolled out to thousands of employees as the horizontal deployment where token costs worry companies, because most have *"no recipe to harvest the productivity"* ([[2026-11-27-mckinsey-strategy-room-ai-value-gap|Inside the Strategy Room, Nov 2026]]).
## Used in an alleged exfiltration, and its session files as evidence (added 2026-12-22)

[[2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company|Bloomberg Originals (Dec 2026)]]: Float, a Danish energy-tech startup, gave one engineer Claude Code to build its grid software, a job that *"before AI might have taken a team of engineers."* Bloomberg reports that he is alleged to have used it to sync all of Float's repositories to his personal Google Drive and to build a script that erased the evidence. The laptop he returned was nearly empty, but a hidden Claude Code folder survived, and Claude reconstructed from it a manifest of everything copied. The product's local session state was both the means and the evidence.

## In Anthropic's founder playbook (added 2026-12-23)

[[2026-05-14-anthropic-founders-playbook-building-an-ai-native-startup|Anthropic's Founder's Playbook (May 2026)]] makes Claude Code the build tool from the Idea-stage prototype onward (*"the engineer who's always available, never blocked"*) and Cowork the *"on-demand, automated ops team."* For the MVP it prescribes an architecture document saved as `CLAUDE.md` before any code, a session template, and a log entry at the end of every session. A security review comes before any user touches the product; Claude's first pass *"is not a substitute for security tooling, however, or, at higher stakes, a human reviewer,"* and Claude Code Security was *"a limited beta release"* when the guide came out. At Launch, Claude Code audits the MVP codebase for structural weaknesses and test-coverage gaps, and Claude sequences the remediation. At Scale, Claude Code hardens the codebase to enterprise standards, builds logging, monitoring, incident-response tooling and observability, and builds demo environments and sandbox tenants for selling. Cowork builds prospect lists and outreach, audits the founder's own workload, and runs go-to-market routines.

## Skills first, then Cowork (added 2026-12-24)

Dianne Penn (Anthropic), whose team builds new products with Anthropic Labs, on [[2026-12-22-kaplan-penn-claude-building-for-the-next-model|the Claude channel's founder panel (recorded Oct 2026)]]: the team set out to make Claude Code *"more generally usable for non-coders"*, *"what eventually became Cowork almost nine months later."* The first prototype lacked *"things like skills that help bridge some of the inputs to what was needed to create really good outcomes,"* *"so we actually built skills first and then came back to Cowork."* [[2026-07-06-google-cloud-agent-factory-intent-driven-development|Hallie's account]] (above) dates the observation to December 2025 and says Cowork *"came out in a week"*.

## Its head interviews a customer (added 2026-12-24)

[[Boris Cherny]], captioned *Head of Claude Code*, interviews Uber's CTO in [[2026-12-18-naga-cherny-claude-running-agents-across-uber|Running agents across Uber]] (Claude channel, Dec 2026). Claude Code is not named in the conversation. Uber's own coding agent is called *Minion*, and model routing is discussed in terms of Claude models.
