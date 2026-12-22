---
type: concept
title: Agent experience
aliases: ["agent experience", "AX", "agent-native infrastructure", "agent-first design", "designing for agents", "agents as users"]
tags: [agent-experience, ax, agent-native-infrastructure, agents-as-users, developer-platforms, cli, mcp, markdown-for-agents, error-messages, docs-for-agents, token-efficiency]
confidence: 0.75
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 5
relationships:
  - type: part-of
    target: agentic-web
    via: "the product side of the agentic web: once agents do the fetching and choosing, the firms they use redesign docs, interfaces and errors for them"
  - type: depends-on
    target: software-3.0
    via: "Karpathy's agent-native infrastructure is the precondition Software 3.0 names; agent experience is the practice of meeting it"
quality_score: 1
---

# Agent experience

## Working definition

**Designing a product, its documentation, interfaces and error messages for software agents as the primary user**, with people as observers. The term echoes *developer experience*; [[Andrej Karpathy]] calls the goal *agent-native infrastructure*, which [[software-3.0]] lists as a precondition for programming by prompt. It differs from [[answer-engine-optimization]], which is about being cited in AI answers, and from the publisher side of [[agentic-web]], which is about being crawled and paid. Here the agent is a customer that uses the product.

## Key claims

1. **For some products the agent is already the majority user.** [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|Ubl (Vercel, Dec 2026)]]: vercel.com is *"predominantly agent traffic"*; *"nobody reads docs anymore."* Cloudflare puts bots at 66% of HTML page requests ([[2026-10-25-tremante-cloudflare-connect-open-agentic-internet|Tremante, Oct 2026]]). Vercel gives no figure, and Cloudflare's count includes crawlers as well as agents acting for a user.
2. **Interfaces are ranked by what agents use.** Google built its Agents CLI *"first for AI coding agents"* and second for people, with bundled skills so agents stop *"wasting time and tokens ingesting massive amounts of documentation"* ([[2026-04-22-cheung-ippolito-secchi-google-agents-cli|Cheung et al., Apr 2026]]). Ubl reviews the CLI and MCP server before the UI and wraps all of them on one API, so the agent surfaces can change freely.
3. **Docs and errors are written for the model.** Karpathy wants *"the thing I should copy-paste to my agent"* in place of click-through instructions, and tests infrastructure by whether *"build Menu Gen"* deploys without him touching anything ([[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy, Apr 2026]]). Vercel's authentication pages now tell the model how to get a token; Cloudflare serves signed bots markdown at `/crawl`, and Tremante calls agent optimisation *"the new SEO."*
4. **The internal version: make the organisation legible to agents.** *"From the agent's point of view, anything it can't access in-context while running effectively doesn't exist"* ([[2026-02-11-lopopolo-codex-harness-engineering|Lopopolo, Feb 2026]]). At Anthropic a lawyer moved to *"SEO for legal advice, you need to write frameworks that [clients'] agents discover"* ([[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Wilmers et al., Oct 2026]]).
5. **Agents give the feedback.** Vercel asks its agents to report on each session, added a feedback command to its CLI (hundreds of reports), and runs evals to *"hill climb performance … given a fixed model."* The aim is to be the platform agents prefer.
6. **Safety moves into the product.** If agents operate the product, mistakes must be reversible by design: Vercel's *"no destructive actions"* (new infrastructure per deploy, database branches).

## Debates and supersession

- **Rebuild for agents, or teach agents the human web?** [[2026-09-14-klein-browserbase-navigate-2026-keynote-agents-will-use-the-internet|Klein (Browserbase, Sep 2026)]]: *"Waymo didn't have to rebuild the roads for AI."* Agent experience is the other bet, and it is open only to products whose owners can afford to rebuild. Both views come from vendors whose products depend on the answer. **Open.**
- **All vendor evidence.** Agent traffic shares, feedback counts and adoption claims come from the firms selling to agents. No source measures whether agent-first design changes outcomes (task success, cost, errors) against a human-first baseline. Ubl's internal evals would, but none are published. **Open.**
- **Does agent preference become lock-in?** If agents choose tools by token efficiency and familiarity, products in the training data and with the cheapest interfaces win. Ubl concedes that even Vercel's frameworks matter partly *"even if it's just training data."* No source examines the competitive effect. **Open.**

## Related concepts

[[agentic-web]], [[software-3.0]], [[answer-engine-optimization]], [[agent-harness]], [[agentic-engineering]].
