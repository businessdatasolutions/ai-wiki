---
type: entity
kind: project
aliases: ["OpenClaw", "Clawdbot"]
tags: [openclaw, clawdbot, peter-steinberger, personal-agent, persistent-agent, always-on-agent, agent-harness, agent-memory, open-source, agent-security, delegation, one-person-company, china]
confidence: 0.9
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 26
relationships:
  - type: authored-by
    target: Peter Steinberger
    via: "creator; released as Clawdbot in November 2025, now run as a foundation he supports alongside his work at OpenAI"
  - type: instance-of
    target: agent-harness
    via: "a persistent, always-on personal-agent harness, named alongside Claude Code, Codex, Pi and Hermes as one of the popular single-player harnesses"
---

# OpenClaw

**An open-source personal agent created by [[Peter Steinberger]].** It runs on the user's own computer, stays on between conversations, keeps a memory in Markdown files and is reached through chat channels. [[2026-05-11-karten-zhang-continual-harness-online-adaptation|Karten et al.]] cite it as reference [19] and date its first release, as *Clawdbot*, to November 2025. By November 2026 it was run as a foundation, which Steinberger supports on the side of his work on personal agents at [[OpenAI]] ([[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|AI@GSB]]).

It is linked from 26 source pages, more than any other agent that had no page of its own. Most of them mention it in passing, as the example of an agent that is always on. Four describe it in detail: the CS329Z slide on its design, Steinberger's own talk, the delegation study that used it, and the security reporting on it. Promoted on 2026-12-12, after [[Peter Steinberger|the Steinberger page]] had listed it as the largest un-promoted entity in the wiki.

## How it is built

The fullest description is a slide in [[2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph|Stanford CS329Z]] (still 13), which compares it with Pi, Codex and [[Claude Code]]:

- **It wakes itself every 30 minutes.** A scheduled heartbeat turn runs, and the agent replies `NO_REPLY` when it has nothing to say.
- **One long-lived Gateway process** owns all the chat channels.
- **Its identity comes from Markdown files.** AGENTS.md, SOUL.md, IDENTITY.md, USER.md and MEMORY.md are injected into the system prompt.
- **It stores memories every night.** At 3 AM a background job reads the day's notes and moves what is worth keeping into MEMORY.md.

[[2026-02-03-loukides-radar-trends-february-2026|Loukides's February 2026 digest]], the wiki's first mention, describes it the same way in one line: it gives LLMs *persistent memory for always-on local agent operation*. Steinberger adds that an agent running on your own computer is harder for a large platform to block than an agent in the cloud ([[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|AI@GSB]], 3:39).

## Growth

- **February 2026.** [[2026-03-03-loukides-radar-trends-march-2026|Loukides's March digest]] opens on *"OpenClaw's explosive growth in February"*: agent-only social networks and games, security-focused clones, and [[Andrej Karpathy]] calling it *"the next layer on top of AI agents."*
- **GitHub.** At [[2026-06-09-cloudflare-investor-day-2026|Cloudflare's investor day]] (March 2026 data) it is *"the fastest-growing repository in GitHub history"*: what React reached in 13 years, OpenClaw passed in 3 months.
- **China.** On [[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|WEF Radio Davos]], Xin Guan says it *"went viral in China"* and that people use it to start one-person companies, each deploying several agents. The [[2026-11-23-afra-wang-odd-lots-town-of-vibecoders-chinese-economy|Odd Lots episode with Afra Wang]] opens on Chinese grandmothers *"obsessed with using OpenClaw."* An audience member at AI@GSB had taught OpenClaw set-up at Alibaba.
- **Heavy users.** Garry Tan's own OpenClaw has *"like 600 skills"* and costs *"like $100,000 a year"* ([[2026-12-02-babuschkin-yc-lightcone-betting-against-the-labs|Lightcone with Babuschkin]]). He gives it as the way to *"token max"* past the limits the labs set ([[2026-08-12-tan-a16z-new-rules-for-founders|a16z]]), and lists it as one of the harnesses in his model + context + harness formula ([[2026-08-06-garry-tan-own-your-intelligence|Own your intelligence]]). Yhangry's founder came back from maternity leave *"hooked on OpenClaw"* ([[2026-05-19-mittal-yhangry-private-chef-all-in-on-ai-agents|Mittal]]).
- **Reference lists.** The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] names it among the agent developments of the period, with MCP, Agent2Agent and Claude Code.

## As a reference harness

Practitioners name it when they need an example of an [[agent-harness|agent harness]] that keeps running and keeps context:

- **Single-player harness.** [[2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook|Koomen]] counts it with Claude Code, Codex, Pi and Hermes among the harnesses *"designed to be used by a single human running on a single machine,"* and calls the multiplayer harness unsolved. YC's own harness, QM, gives every employee *"an OpenClaw-like assistant"* in Slack, with a shared mode for channels ([[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|YC paper club]]). Steinberger describes OpenClaw's next phase as an agent a whole team shares.
- **Persistent agent.** [[2026-09-17-rashad-pydata-production-ready-agentic-harness|Rashad]] puts it with Hermes in the class of persistent agents that remember across sessions and improve their own skills. [[2026-05-20-tan-hu-stanford-cs153-ai-native-company-1000x-engineer|Tan and Hu]] use it, with Hermes and Claude Code, as the agent that reads every company artefact in a closed loop. [[2026-08-14-blomfield-yc-building-structuring-ai-native-company|Blomfield]] calls the result *"an AI employee,"* adding that *"we're at the very very early stages of this with something like OpenClaw."* [[2026-08-31-blum-how-i-ai-claude-cowork-pm-system|Blum]] wants OpenClaw-style execution that runs while his laptop is closed.
- **Memory.** GBrain is built *"for personal AI agents — specifically OpenClaw, Hermes, and Claude Code"* ([[2026-04-27-liu-rag-llm-wiki-or-gbrain-how-your-agent-remembers|Liu]]).
- **Harness engineering.** Talking to Harrison Chase, [[2026-07-08-jensen-huang-why-companies-need-open-agent-systems|Jensen Huang]] names Claude Code and OpenClaw as the harness engineering that, with better models, made agentic AI *"come together"* in the preceding six months.
- **Loops.** Claire Vo's [[2026-06-17-vo-how-i-ai-ai-agent-loops-claude-code-codex|loops episode]] takes its framing, *"prompts are out and loops are in,"* from a tweet by "Pete at OpenClaw". [[2026-09-02-github-podcast-demystifying-ai-terms-loop-engineering-squads-harness|The GitHub Podcast]] credits Steinberger, *"who created OpenClaw,"* with the same idea.
- **As a byword.** On [[2026-08-18-dalton-michael-how-to-find-consumer-startup-ideas|YC's consumer-ideas episode]], emails that read like *"someone's OpenClaw"* are bad for the person who receives them and for the person who sends them.

## Security and oversight

- **Exploits followed the growth.** The March digest lists HackMyClaw (a prompt-injection challenge), active credential theft from OpenClaw users, its sandbox limits, and IronClaw, an alternative with stronger sandboxing. April adds NanoClaw's Docker sandboxes ([[2026-04-07-loukides-radar-trends-april-2026|Loukides, April]]).
- **NanoClaw was built in reaction to it.** Gavriel Cohen connected frontier agents through OpenClaw *"to everything"* at the end of January 2026: *"It did the work of an employee,"* with *"major major security gaps"* ([[2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security|Smith and Cohen at Disrupt]]).
- **Delegation regret.** [[2026-05-14-pochampally-assistant-or-actor-delegation-regret|Pochampally et al.]] had 20 students do five daily tasks with OpenClaw. Trust was set per task, by privacy, stakes and reversibility, and *"a correct outcome does not repair an unauthorised action."*
- **The creator's view.** OpenClaw *"was always meant for a very technical audience"*; *"the amount of grifting and hype that happened. was really bad for the project"*; and *"reliability is the product,"* so a product for most people has to be hosted, which he did not want to do from a non-profit foundation ([[2026-12-08-steinberger-stanford-gsb-personal-ai-agents|AI@GSB]]).

## Debates and supersession

- **Prompt injection.** Steinberger calls it *"literally I would say to 99.9% solved"* with top-tier models. The March digest's credential-theft reports and Cohen's account of the gaps he found describe OpenClaw users being attacked in early 2026. The two claims are months apart and concern different model generations; neither side gives numbers.
- **The GitHub record is Cloudflare's claim**, made at an investor day with a growth story to tell. The wiki has not checked it against GitHub's own data.
- **The repository address.** Karten et al. give `github.com/psteinb/openclaw`. No source in the wiki has read the repository, so the address and the release history rest on that citation and on Steinberger's account.

## Mentioned in

Every source page above links here. Sources that only name it in a transcription note, where *openclaw* was an ASR mishearing of OpenCode, do not: [[2026-04-25-masad-replit-ceo-only-two-jobs-left|Masad]], [[2026-06-03-chopra-headroom-context-optimization-layer-for-llm-applications|Chopra]], and the ambiguous coinage in [[2026-05-05-stanford-ai-club-chamath-on-how-to-win-in-the-ai-era|Chamath's Stanford talk]].
