---
type: entity
kind: organization
aliases: ["Vercel", "Vercel Inc."]
tags: [vercel, developer-platform, cloud-platform, next-js, ai-sdk, eve, ui-sdk, v0, sandboxes, agent-infrastructure, internal-apps, malte-ubl]
confidence: 0.75
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 5
relationships: []
---

# Vercel

A cloud platform for web applications, and increasingly for agents: in its CTO's words, *"the place where modern software runs … front ends, backends, agents."* It makes the **Next.js** framework, the **AI SDK** for building agents in TypeScript, the **Eve** agent framework, the **UI SDK**, and the prototyping tool **v0**. CTO: Malte Ubl (formerly at [[Google]], where he worked on AMP).

## What the wiki holds

- **Agents as its main users.** [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|Ubl on AI Native Dev (Dec 2026)]], the main source: most traffic to vercel.com is agents; the CLI and MCP server come before the UI; error pages carry instructions for the model; infrastructure with *"no destructive actions"* (new infrastructure every deploy, database branching); sandboxes, a durable harness adapter, a harness-neutral message board for agents; and a governance layer for enterprise internal apps, which Ubl calls a fast-growing revenue stream.
- **The pain point it was named for.** [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Karpathy (Sequoia AI Ascent, Apr 2026)]]: most of the work on Menu Gen *"was deploying it in Vercel"*, wiring services and settings by hand, his example of infrastructure still written for humans.
- **Eve in use.** [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Vo (Aug 2026)]] built Merge Mommy on Vercel Eve in one Codex session: *"the simplest framework I've found for deploying AI agents in Slack and GitHub."*
- **v0 as a PM prototyping tool.** [[2025-12-01-marily-nika-pms-who-use-ai-will-replace-those-who-dont|Nika (Dec 2025)]] turns a PRD into a clickable prototype in v0.
- **Accepting signed agents.** [[2026-09-14-klein-browserbase-navigate-2026-keynote-agents-will-use-the-internet|Klein (Browserbase, Sep 2026)]] names Vercel, with Cloudflare and reCAPTCHA, as accepting Browserbase's Web Bot Auth traffic.
- **Next.js reimplemented by agents.** [[2026-06-09-cloudflare-investor-day-2026|Cloudflare's Investor Day deck]] reports a Cloudflare director rebuilding Next.js on Vite with agents in under a week for about $1,100 in tokens. Vercel is not named there.

## How to cite

Every claim about Vercel's traffic, adoption and revenue comes from its own CTO, without figures. Cite the page for Vercel's design decisions and for how a platform vendor reasons about agents as customers.

**Dangling** (single-source mention, deferred): Malte Ubl, Guillermo Rauch, AI SDK, Eve, UI SDK.
