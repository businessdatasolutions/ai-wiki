---
type: source
kind: video
title: "Who’s actually using AI at work? Ask Claude Code"
author: ["How I AI"]
publisher: "How I AI (YouTube channel; podcast by ChatPRD), hosted by Claire Vo; guest Nick Mayhew, Member of Product Staff at Metaview, which builds AI agents for recruiters"
url: "https://www.youtube.com/watch?v=keqwPfcIDgU"
date_published: 2026-12-09
date_ingested: 2026-12-12
length: "~38:43 minutes (transcript ~300 lines; ASR auto-generated track, 14 chapters)"
raw: "../../raw/videos/whos-actually-using-ai-at-work-ask-claude-code.md"
tags: [how-i-ai, claire-vo, nick-mayhew, metaview, ai-adoption-measurement, adoption-dashboard, adoption-by-tool, claude-code, claude-cowork, claude-dashboards, mcp, analytics-database, sql, skill-files, semantic-layer, bitter-lesson, non-engineers, ops-team, head-of-finance, guardrails, token-leaderboard, ai-spend, cost-optimization, model-routing, rook, slack-agent, internal-coding-agent, build-vs-buy, claude-tag, opus-5-5, fable, recruiting-agents, podcast, people-blogs]
dynamic_capabilities:
  - digital-transforming/improving-digital-maturity
  - digital-transforming/redesigning-internal-structures
  - digital-seizing/balancing-digital-portfolios
  - strategic-renewal/organizational-culture
  - contextual/external-triggers
relationships:
  - type: supports
    target: 2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook
    via: "Shared topic: agents with SQL access to a company database, plus a little guidance on the schema, answering business questions in plain English for people without engineering backgrounds. Koomen describes agent tools that let YC's finance staff ask real questions, the first unlock being read-only SQL against YC's one Postgres database with information on how the schema is laid out; Mayhew describes an MCP that writes SQL against Metaview's analytics database, guided by skill files, on a database its ops team and head of finance built with Claude Code."
    confidence: 0.75
  - type: supports
    target: 2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai
    via: "Shared topic: staff outside engineering building internal tools with Claude Code on a shared company database, with engineers keeping the guardrails. Van der Voort describes Remote's Labs scaffold and one shared database; Mayhew describes Metaview's analytics database, built mostly by its ops team and head of finance with engineers consulting."
    confidence: 0.7
  - type: supports
    target: 2026-10-20-hamalainen-lala-takkar-mckinsey-economics-of-enterprise-ai
    via: "Shared topic: a push for AI usage followed by attention to cost, with spend traced to individual users. McKinsey describes a bank's AI spend rising from $3M to more than $25M a year and a control plane down to the user; Mayhew describes a $6,000 day of his own, per-user spend tracking for Metaview's finance team, and 2027 as 'the year of optimization of agents'."
    confidence: 0.7
  - type: supports
    target: 2026-05-11-nystrom-how-i-ai-spec-driven-development-notion
    via: "Shared topic: an internal coding agent that runs in the cloud and is called from the company's collaboration tool. Nystrom describes Notion's Boxy, invoked by mentioning Codex in a Notion task; Mayhew describes Metaview's Rook, invoked by tagging it in Slack. Both are How I AI episodes hosted by Claire Vo."
    confidence: 0.65
  - type: supports
    target: 2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers
    via: "Shared topic: an agent living in Slack and used across a company for more than coding. Lauren Tan and Roman Ugarte describe Grok Bot's team bots shared across functions; Mayhew describes Rook, a coding agent in Slack now also used for PDFs and analytics."
    confidence: 0.6
---

# Mayhew (How I AI): measuring who uses AI at Metaview, on a database ops and finance built

> Nick Mayhew is a Member of Product Staff at Metaview, which builds AI agents for recruiters. When he joined about two years ago, Metaview ran its internal tracking from one master spreadsheet that only one person really understood. Since then, Metaview's ops team and head of finance have used Claude Code to move that data into an analytics database wrapped in an MCP, so anyone can ask questions in plain English and get answers from live company data. In this episode, Nick demos a live query showing 88% weekly AI adoption and a week-by-week dashboard by team and tool, then shows Rook, Metaview's internal Slack coding agent with over 3,500 sessions and 1,600 merged PRs.
>
> *What you’ll learn:* 1. Why tracking AI use by tool tells you more than licenses · 2. How ops and finance built the analytics warehouse with Claude Code · 3. The MCP that lets anyone query company data in plain English · 4. How Metaview’s head of finance started shipping PRs · 5. Build vs. buy: what building Rook taught Metaview · 6. The October/November adoption jump and the Opus 5.5 moment · 7. Why 2027 is about agent cost optimization · 8. Why leaders need to build agents hands-on
>
> *— Channel description, How I AI (sponsors, chapter list and links omitted)*

## TL;DR

A 39-minute episode of [[How-I-AI|How I AI]], published 9 December 2026. [[Claire Vo]] interviews **Nick Mayhew**, a Member of Product Staff at **Metaview**, which builds AI agents for recruiters. Vo's premise: leaders tell her *"we bought them Claude"*, and she wants *"a little bit more fidelity than that"*. Per her introduction, Metaview went from *"sub 20% adoption of AI at the beginning of 2026 to nearly 90% weekly or daily active use in their entire company, not just engineering."*

What it adds to the wiki:

1. **Adoption measured by team and by tool.** A live query in Claude returns 88% of Metaview staff using at least one AI tool in the past week, 93% in engineering, and heavy use by SDRs, operations, talent and sales. Usage is broken down into Claude chat, Cowork and Claude Code from Anthropic's usage data.
2. **Non-engineers built the measuring system.** The ops team and the head of finance moved Metaview's data from a master spreadsheet into a database with Claude Code, and engineers consulted. The database sits behind an MCP that runs any SQL it needs, guided by skill files, with no semantic layer: *"embrace the bitter lesson."*
3. **An internal agent that won.** Rook, a Slack-based coding agent built by one engineer in January 2026, got *"almost immediate complete adoption"*. Building it, Mayhew says, taught Metaview how to build agents for its customers.
4. **Cost comes next.** Mayhew had a $6,000 day on models. He calls 2027 *"the year of optimization of agents"*, but warns against optimising before going *"through the frontier journey"*.

One employee demonstrating his own company's internal tools, with figures read from screens the wiki has not seen (see *Source quality*).

## From one spreadsheet to a database anyone can query (1:53–12:23)

When Mayhew joined about two years ago, Metaview ran its internal tracking from *"this master spreadsheet"* that he could see but *"didn't dare touch"*, because it was *"run by one person who knew all the SQL and all the little tricks"* ([2:51](https://www.youtube.com/watch?v=keqwPfcIDgU&t=171s)). The bar now, he says, should be: *"I should be able to wake up in the morning and ask the question I want to ask and get a response immediately."*

The data from Salesforce, Claude and ChatGPT now lives *"in this huge database that was built almost entirely by non-engineers by our ops team and that is wrapped in an MCP that acts as our translator"* ([4:05](https://www.youtube.com/watch?v=keqwPfcIDgU&t=245s)). *"It wasn't an engineering undertaking. The engineering team was able to consult."* The ops team and the head of finance *"knew the information they needed and where to get it."* An internal joke ([7:06](https://www.youtube.com/watch?v=keqwPfcIDgU&t=426s)): *"give someone Claude Code and you'll build whatever you want… if you give them an engineer you just get one feature."* He does not claim it went cleanly: *"I'm going to not claim… that we never had any issues with people like making bad SQL."* Metaview *"built guard rails and systems so that engineers can monitor"* and be looped in when needed ([7:39](https://www.youtube.com/watch?v=keqwPfcIDgU&t=459s)).

- **The head of finance.** Taylor, hired about four months before, pushed for *"let's do it all through agentic coding tools"* ([8:15](https://www.youtube.com/watch?v=keqwPfcIDgU&t=495s)). People who built financial models already know the principles behind databases (*"a single source of truth"*, *"querying off one bit that you know you trust"*); *"it just uses different terminology. So you give them Opus and it can be that translator."*
- **What engineering lost and kept.** Vo describes the old route, a finance person explaining needs to an engineer, as *"lossy communication"* in which *"no one's having fun on either side"* ([9:43](https://www.youtube.com/watch?v=keqwPfcIDgU&t=583s)). Engineers, she says, now design *"a system by which anybody can be successful in this codebase."* Mayhew: *"I feel like I'm never working more"*, minus *"the real drudgery"* of writing SQL joins.
- **What finance saw that engineering had not.** Tracking LLM spend not only from internal usage but *"from how every employee was using Claude, how every employee was using Codex or ChatGPT"* ([11:34](https://www.youtube.com/watch?v=keqwPfcIDgU&t=694s)). *"I hadn't thought about it from a head of finance perspective."*

## The connector: SQL plus skill files (12:23–16:38)

Mayhew asks Claude, with only Metaview's data-analytics connector switched on, for *"AI adoption in each team… across departments and per AI tool"*. Vo asks what is under the hood: a raw connector that runs SQL, or skills and a semantic layer as well? ([13:10](https://www.youtube.com/watch?v=keqwPfcIDgU&t=790s)). His answer ([13:44](https://www.youtube.com/watch?v=keqwPfcIDgU&t=824s)):

> *"We just write an MCP on top of this database that can run whatever SQL it feels is necessary. Uh we big believe is embrace the bitter lesson allow the agent to be more intelligent. So we just give it access to write SQLs and skill files."*

The skill files exist because *"you don't want your connector to have to relearn the database every time it's used"*; they give it *"that initial context… on what data is where."* Beyond that, *"allow the agent to do its thing and trust that as the models get better… your connector will get better."*

The result ([14:37](https://www.youtube.com/watch?v=keqwPfcIDgU&t=877s)): *"88% of people used at least one AI tool in the last week"*, in what he takes to be Thanksgiving week. Engineering is at 93%, and *"SDRs, operations, talent, sales"* are *"all using this all the time"*. He then asks a follow-up, which SDRs use Claude Code, and makes the point that a spreadsheet or dashboard cannot take one: *"I couldn't ask the follow-up questions which inevitably happen from every dashboard."* The SDRs using Claude Code are mostly in the UK office ([18:11](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1091s)), and the reason to know is *"then you can go have the conversation."*

## Where the usage data comes from (16:38–18:42)

The breakdown by product (Cowork, chat, Claude Code) comes from Anthropic's usage data: *"we have contracts with Anthropic… we are able to ask them for this data and pull it into our database on a regular basis"* through their APIs ([16:58](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1018s)). What he cannot show, and what matters more to finance, is *"where's the money pit"*: spend per user and per type of work. *"Spending on AI is an incredible investment but it can also be an incredible wasteful investment"* ([17:54](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1074s)).

## The week-by-week dashboard (18:42–22:28)

Metaview builds dashboards with Claude dashboards, to which it had early access; before that it made them as artifacts. Building one *"takes their time"*. A dashboard made before the recording shows AI adoption by team and tool, week by week ([19:47](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1187s)). Claude chat drove adoption through April and May, at *"over 50% of the company"*. The large expansion came in the last few weeks, when *"almost the laggards"* adopted, reaching *"87% adoption"*. Vo points at the October inflection: *"is that Opus 5.5?"* Mayhew: *"Opus was a moment I think for every engineer"*; it *"writes really well… not just code, but like my own writing"* ([20:57](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1257s)).

Vo then states the episode's advice ([21:22](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1282s)): *"you can aggressively drive adoption in your org if you put focused effort on it."* She asks leaders to look at adoption *"by function by individual"* and to *"build your token leaderboard not because you want to spend… $20 million with Anthropic every quarter but because it helps you have… conversations"* with those getting value and with those not getting *"leverage out of compute"*.

## Rook, an internal coding agent in Slack (22:28–24:48)

The tool he singles out is Rook, *"a Slackbased internal coding agent"* that one of Metaview's engineers built in January 2026. It got *"almost immediate complete adoption"* ([22:39](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1359s)). It started as a coding agent and is now also used for *"producing PDFs"* and *"understanding analytics data"*. Its web interface shows his own *"over 3,500 sessions"* and his spend, including *"a day in November where I may have accidentally spent $6,000 on LLMs"*, and *"1,600 PRs merged… over the last year"* ([23:23](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1403s)). Whether the 1,600 are his or the company's, the narration does not say. Adoption was fast *"because it lives in Slack"*. In a thread started before the recording, Rook checked his Google calendar, saw whom he was meeting, and briefed him on Vo's audience. Anthropic has Claude Tag, *"but we've never really adopted that… even after trying"* ([24:36](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1476s)).

## Build versus buy (24:48–30:12)

Vo, who says she is asked this constantly, asks why build ([24:48](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1488s)). Mayhew gives three answers:

1. **Fit to the workflow.** When Rook was built, Claude could not be tagged in Slack, and Slack is where Metaview works.
2. **It runs in the cloud.** Claude Code runs locally, so closing the laptop to go for a bike ride stops it.
3. **What building teaches.** Metaview sells recruiting agents: an *"endto-end recruiting agency run by agents"*, a sourcing agent and note-taking agents. *"Building Rook has been the key to us building agents for customers because if you buy it's great you get the adoption you don't have to worry about maintainability but you don't learn the hard lessons of building a coding agent"* ([27:09](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1629s)).

Vo agrees strongly: she begs executives to build agents, because *"your next wave of products are going to be agentic"* and you cannot imagine them without having built one ([27:30](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1650s)). Building teaches *"how you would solve multiplayer agent sessions"* and *"how you deal with latency on… complex tool calls"*. Mayhew compares it to moving from typewriters to PCs: *"you cannot comprehend how an agent will be able to do the work… unless you get hands-on"*, or you are *"offloading that intelligence and that skill to another company"* ([29:24](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1764s)). Vo: *"it is possible to build a coding agent. I've done it."*

## Cost: what changes in 2027 (30:12–33:48)

Vo notes the dashboard shows adoption but not cost. CFOs tell her *"they asked me to token max and then I did"*, and now they have *"Nick spending $6,000 a day"*. Mayhew ([30:57](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1857s)): *"I think the 2027 will be the year of optimization of agents."* The Opus 5.5 adoption jump *"came with a bill"*, while Kimi and DeepSeek are *"close on their tails"*. But *"people are making the mistake of trying to jump to the optimized version before you go through the frontier journey"* ([31:50](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1910s)): get adoption up first, then decide whether to route requests automatically to certain models, who chooses models, and whether people cap their own spend. *"The big drive in 2027 will be moving us all from defaulting to Fable to defaulting to something normal."*

Vo: the first lever for CFOs is the default model. Teams whose spend is *"40, 50% Fable"* are *"writing a lot of very expensive CSS"* ([32:42](https://www.youtube.com/watch?v=keqwPfcIDgU&t=1962s)). She cites Coinbase and Bending Spoons as cases that drove adoption, saw spend rise, then cut spend while adoption continued, and says *"almost every team that does this well"* follows that curve. The description links a Coinbase chart and Bending Spoons' Q3 2026 results; the wiki has not read either.

## Lightning round (33:48–38:43)

Mayhew uses Opus 5.5 to start blog posts and an agent to buy piano sheet music; Vo recommends a printer. Asked how he prompts when Claude will not cooperate: *"swearing, cursing"*. Rook *"will report to… the engineer who creates it every time you swear"*, who then texts him to ask if he is okay ([36:58](https://www.youtube.com/watch?v=keqwPfcIDgU&t=2218s)).

## Digital-capabilities reading

- **`digital-transforming/improving-digital-maturity`**: the episode is about identifying digital workforce maturity: adoption per team, per tool and per person, with follow-up queries to find who uses what and learn from them.
- **`digital-transforming/redesigning-internal-structures`**: ops and finance build the data system with Claude Code while engineers consult, set guardrails and design *"a system by which anybody can be successful in this codebase"*.
- **`digital-seizing/balancing-digital-portfolios`**: building Rook rather than adopting Claude Tag, as a deliberate internal-versus-external choice, and the coming choice of which model to default to for which work.
- **`strategic-renewal/organizational-culture`**: *"enable people to build"* rather than restrict building to engineers, a transparent adoption dashboard, and Vo's insistence that leaders build agents themselves.
- **`contextual/external-triggers`**: the October/November 2026 adoption jump that both speakers tie to the Opus 5.5 release.

## Linked entities and concepts

- **Concepts:** [[enterprise-ai-adoption]], [[vibe-coding]], [[knowledge-graphs]], [[micro-productivity-trap]], [[agentic-engineering]], [[dynamic-capabilities]].
- **Entities:** [[How-I-AI]] (author), [[Claire Vo]] (host), [[Claude Code]], [[Anthropic]], [[OpenAI]].
- **Dangling** (single-source mention, deferred): Nick Mayhew, Metaview (also on the [[2026-06-22-grinstead-how-i-ai-mozilla-firefox-agentic-security-harness|Grinstead page]], as a sponsor only), Rook, Taylor (Metaview's head of finance), Claude Tag, Claude dashboards, Bending Spoons, Coinbase, WorkOS and Auros (sponsors).

## Related sources

- *supports*: [[2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook|Koomen (YC Lightcone), May 2026]]: agents with read-only SQL access to YC's database and notes on its schema, which non-technical finance staff use to ask questions.
- *supports*: [[2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai|Van der Voort (Remote) on BNR, Oct 2026]]: every Remote employee may build internal apps with Claude Code, all on one shared database.
- *supports*: [[2026-10-20-hamalainen-lala-takkar-mckinsey-economics-of-enterprise-ai|McKinsey on the economics of enterprise AI, Oct 2026]]: usage first, then AI spend traced to team and person.
- *supports*: [[2026-05-11-nystrom-how-i-ai-spec-driven-development-notion|Nystrom (Notion) on How I AI, May 2026]]: Boxy, Notion's internal cloud coding agents, invoked from task comments.
- *supports*: [[2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers|The Rise of AI Coworkers (Lightcone, Nov 2026)]]: team bots in Slack, shared across functions.

## Source quality

- **Transcript.** YouTube's auto-generated English track (`kind: asr`, from the transcript panel), no speaker labels; Vo and Mayhew are told apart by content. Read, not corrected in the raw file: *"clawed"/"Cord"* → Claude, *"Medaview"/"MeteView"/"MESV"* → Metaview, *"Rup"* → Rook, *"open 55"/"Opus 55"* → Opus 5.5 (the description's spelling), *"co-work"* → Cowork, *"Kimmy"* → Kimi, *"Roman hypothesis"* → Riemann hypothesis. *"Fable"* is Anthropic's Claude Fable. **Not identified:** *"Instinct"*, the tool he uses for sheet music (a consumer agent of that name appears in [[2026-10-17-roth-verge-websites-closing-doors-to-ai-agents|The Verge's report]]; the captions do not say it is the same), and *"CXO.dev"*. Two sponsor reads (WorkOS, Auros) are left out.
- **Stills.** None reviewed. The query results, the dashboard and Rook's web interface are screen-shared; every figure here (88%, 93%, 87%, 3,500 sessions, $6,000, 1,600 PRs) is taken from the narration.
- **What the figures measure.** *"Used at least one AI tool in the last week"* is a breadth measure for one company of unstated size, in a holiday week, pulled from vendor usage data. The episode reports no cost or output figures beyond Mayhew's own, and Vo notes the dashboard has no cost view.
- **Interest.** Mayhew describes his own employer's tools, and Metaview has sponsored How I AI before (in the Grinstead episode). The build-versus-buy case is made by a company that sells agents. The Metaview blog post on Rook linked in the description (*"how we built one harness for every Metaview agent"*) has not been read.
