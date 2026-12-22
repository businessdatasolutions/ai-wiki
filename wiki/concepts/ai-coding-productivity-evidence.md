---
type: concept
title: AI coding productivity — the evidence
aliases: ["AI coding productivity", "AI developer productivity", "developer productivity evidence", "productivity paradox in coding", "throughput vs stability"]
confidence: 0.90
last_confirmed: "2026-12-22"
source_count: 19
accessed_at: "2026-12-22"
tags: [rct, productivity, metr, copilot, dora, throughput, delivery-stability, perception-gap, heterogeneity, seniority, measurement]
relationships:
  - type: part-of
    target: automation-vs-augmentation
  - type: supports
    target: micro-productivity-trap
  - type: contradicts
    target: ai-generated-code-quality
    via: "productivity studies score completed tasks and delivery throughput; the code-quality literature scores what those completions leave behind — 22.7% of AI-introduced issues never fixed, 45% of samples carrying OWASP flaws. The activity is the same; the ledgers are different, and only one of them is usually reported"
    confidence: 0.75
quality_score: 1
---

# AI coding productivity — the evidence

What randomised and population-scale studies actually find when AI is put in front of software developers. The corpus contains two RCTs with **opposite signs**, and reconciling them is more useful than picking one.

## The two randomised results

| | [[2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity\|METR (2025)]] | [[2026-02-27-cui-demirer-generative-ai-high-skilled-work-three-field-experiments\|Cui et al. (2026)]] |
| --- | --- | --- |
| Design | RCT, task-level randomisation | 3 field experiments, pre-registered |
| N | **16 developers**, 246 tasks | **4,867 developers** |
| Population | Experienced OSS maintainers, ~5 years on their own repos | Microsoft, Accenture, a Fortune 100 firm |
| Outcome | Completion **time** | Completed **tasks** |
| Result | **+19% time — slower** | **+26.08% tasks — faster** (SE 10.3%) |

**These are compatible, and the reconciling variable is stated in Cui et al.'s own heterogeneity result: less experienced developers adopted more and gained more.** METR studied the far tail of the experience distribution — maintainers who already hold the model of the system in their heads — which is exactly where this paper's gradient predicts the smallest gain. The synthesis is a **gradient claim**: *assistance is worth most where the marginal work is acquiring context, and least — possibly negative — where the developer already has it.*

Two cautions before either number is quoted. Cui et al.'s **standard error of 10.3%** puts the 95% interval roughly from +6% to +46%: the finding is "positive and probably substantial," not "26%." And METR's tooling vintage is **February–June 2025 Cursor Pro + Claude 3.5/3.7 Sonnet in an IDE** — not the cloud-agent parallelism the 2026 practitioner material is about.

## The perception gap runs both ways (revised 2026-09-15)

The wiki held this as a one-directional finding for three months. It is not one.

[[2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork|Dell'Acqua et al. (2026)]] — preregistered, N=791, at Procter & Gamble — found AI users performing **measurably better** (+0.37 SD, p<0.01) while being **9.2 percentage points *less* likely** to expect a top-10% placement (p<0.05). Objectively better, subjectively less confident: the mirror image of METR.

Both results are sound and they point opposite ways. So the transferable claim is narrower than "AI use inflates self-assessment":

> **Self-assessment decouples from performance under AI, in a direction that is not predictable from the technology alone.**

The operational consequence for an organisation is unchanged and arguably strengthened — **do not measure AI's effect by asking people** — but the direction of the correction cannot be assumed. A team reporting that AI is not helping may be outperforming; a team reporting a speed-up may be slower. Only the *decoupling* replicates.

## The perception gap, which is the finding with the widest reach

METR's participants forecast **−24%** before, estimated **−20%** after finishing, and were measured at **+19%**. **After personally doing the work, they were wrong by ~39 points, in a consistent direction.** Economics experts predicted −39%; ML experts −38%.

This is not a curiosity. It invalidates the instrument most organisations use. [[2025-09-23-dora-2025-state-of-ai-assisted-software-development|DORA 2025]] reports that **>80% of ~5,000 respondents believe AI increased their productivity** — a belief METR shows to be systematically wrong for experienced developers. DORA's *delivery* metrics are behavioural and survive this; its *perception* metrics should not be read as productivity evidence.

## The population signal, and its split

[[2025-09-23-dora-2025-state-of-ai-assisted-software-development|DORA 2025]]: **90% AI adoption** (up from 76% in 2024), **70% trust** in AI-generated code — meaning **30% do not trust the tool they are using**.

| Relationship with AI adoption | 2024 | 2025 |
| --- | --- | --- |
| Delivery **throughput** | negative (~1.5% drop per 25% adoption rise) | **positive** |
| Delivery **stability** | negative (~7.2% drop per 25% adoption rise) | **still negative** |

> "AI adoption does continue to have a negative relationship with software delivery stability."

**Throughput turning positive means the authoring constraint has been relieved. Stability staying negative means the delivery system's absorptive capacity — review, testing, rollback, observability — has not moved with it.** DORA's central thesis follows: *"AI doesn't fix a team; it amplifies what's already there."*

## What the productivity ledger leaves out

A completed-task count is a gross measure. Against it:

- **46.41% of agent-proposed fixes are rejected** ([[2026-06-11-abujadallah-rejection-of-agentic-pull-request-fixes]]) — consuming review, CI and tokens on discarded work
- **22.7% of AI-introduced issues are never fixed** ([[2026-03-30-liu-debt-behind-the-ai-boom]])
- **45% of AI-generated samples introduce OWASP Top 10 flaws**, flat across model size and vintage ([[2025-07-30-veracode-2025-genai-code-security-report]])
- **Context files raise inference cost >20% for no measured success gain** ([[2026-02-12-gloaguen-evaluating-agents-md-repository-level-context-files]])

None of these refutes the productivity findings. They are **different points in the same pipeline**, and only the first one is flattering — which is why it is the one that gets cited.

## The practical position

The defensible reading of the whole corpus: **AI coding tools reliably increase output volume; whether they increase delivered value depends on the receiving system.** That is DORA's amplifier thesis, METR's context gradient, and [[2026-08-24-carson-vo-how-i-ai-manage-15-ai-agents-solo-founder|Carson's own anti-thesis]] — *"I don't get multiples of quality off of multiples of output"* — all saying the same thing from three different methodologies.

## Related concepts

[[concepts/automation-vs-augmentation|automation-vs-augmentation]], [[concepts/micro-productivity-trap|micro-productivity-trap]], [[concepts/ai-generated-code-quality|ai-generated-code-quality]], [[concepts/agentic-pull-requests|agentic-pull-requests]], [[concepts/jagged-frontier|jagged-frontier]], [[concepts/ai-employment-effects|ai-employment-effects]], [[concepts/enterprise-ai-adoption|enterprise-ai-adoption]].

## Debates and supersession

- **METR vs Cui et al.** — reconciled above as a context gradient. That reconciliation is this wiki's inference; neither paper makes it. **Open:** a study that randomises across the experience distribution within one setting.
- **Vendor proximity.** Two of Cui et al.'s three sites are Microsoft (which owns GitHub) and a large systems integrator. Randomisation and pre-registration mitigate this; they do not eliminate it.
- **No study measures net value.** Every design here scores volume (tasks, time, throughput). **Nobody has measured AI-assisted development against a value or defect-adjusted outcome.** This is the largest gap in the concept.
- **Everything is pre-agentic.** METR measures IDE assistance; Cui et al. measure Copilot. **No RCT in the corpus measures cloud agent fleets**, which is what the 2026 practitioner material is about.
- **The ~100% claim (2026-10-04).** [[2026-09-30-singh-botha-bloomberg-flow-engineering-ai-hardware-design|Singh (Flow Engineering), September 2026]]: *"nearly a 100% of code in Silicon Valley is written by AI,"* with design cycles *"from two weeks to two hours."* Stated without a source, by a founder selling the hardware version of that shift, in a fundraising interview. It belongs with the practitioner self-reports on this page, not with the measured studies, and like them it says nothing about value or defects.
- **The first agentic measurement, with selection (added 2026-12-22).** The *"everything is pre-agentic"* and *"no study measures net value"* gaps above are narrowed, not closed, by [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Anthropic's internal event study]]: agentic tools in 2026 and defect proxies, but self-selected adoption and an outcome that is still volume. Its 5× commits sit against [[2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity|METR's]] 19% slowdown. The settings differ on almost every axis (agents against IDE assistants, 2026 against early 2025, volume against time, a frontier lab against open-source maintainers), so it does not test the gradient reading above.

## A maximal practitioner self-report, and why it belongs here anyway (added 2026-09-09)

[[2026-08-06-garry-tan-own-your-intelligence|Tan's Startup School keynote]] offers one of the largest individual productivity claims in the corpus, and — unusually — discounts it on stage. The baseline: ~**14 useful lines of code a day** in 2013, which he notes is *"dead on median"* against the programmer-productivity literature. The claim: roughly **400×** that today, running YC full-time with a 5pm school pickup. The self-discount: *"apply the most pathological verbosity penalty you can stomach and assume the agent writes bloated code. Assume half of it is scaffolding. Assume I'm flattering myself, which is always a live possibility. **It's still 8x at the absolute floor**."*

This page should record it as **self-report, not measurement**, and the reason is structural rather than sceptical: the metric being multiplied is lines of code, which the speaker simultaneously invokes and disowns (*"you don't trust the raw lines of code. Fine."*), so the 8× floor is a discount applied to an unmeasured quantity rather than a lower bound on a measured one. The gap between this and the page's controlled studies — where measured effects land far below practitioner self-report, and in at least one case go negative — is the page's central finding and this source widens rather than narrows it.

The organisational evidence offered alongside is more interesting and comes with its own caveat, stated by the speaker: a quarter of the W25 batch had codebases that were **95% AI-generated**, and that batch is *"on track to becoming one of the fastest growing, most profitable batches in the history of YC."* He then says the right thing: *"I know what a correlation is… I cannot prove that the AI generated code and everything else caused the growth."* What he claims instead is a behavioural difference — *"the fastest growing founders we fund are not treating AI as autocomplete. They are treating it as a workforce"* — which is a hypothesis this page has no instrument to test, from a sample selected on success.

Worth holding against [[2026-08-05-frey-bloomberg-trumponomics-why-ai-isnt-boosting-productivity|Frey]] and the wider return-gap cluster: vivid individual gains coexisting with absent aggregate productivity growth is precisely the pattern those sources exist to explain, and this source is a data point *inside* that puzzle rather than a refutation of it. See [[micro-productivity-trap]].

**A second organisational multiple, described as measured (added 2026-10-03).** [[2026-09-30-demaree-onebrief-ai-military-planning|Grant Demaree, CEO of Onebrief, at YC Root Access (Sept 2026)]] reports *"about a 45x increase in the rate of feature delivery to customers"* across *"our best teams"*, *"from January of this year to present"* (about nine months), after *"transforming our own company into agentic"*. It differs from Tan's figure in two ways: the metric is features delivered to customers rather than lines of code, and he says *"we measured"*. What was measured is not described: no definition of a feature, no baseline, no count of teams or account of how the best were chosen, no defect or quality measure, and no separation of the company's own changes from the model releases of the same months. It belongs with self-report for the same structural reason as Tan's: one firm's before-and-after figure on a selected subset, with no published method. The consequence he describes is the more concrete claim: the delivery pipeline broke under 180,000-line pull requests (see [[agentic-pull-requests]]).

## Output indicators at population scale, and two costed rebuilds (added 2026-09-19)

[[2026-06-09-cloudflare-investor-day-2026|Cloudflare Investor Day 2026]] supplies a set of **output** indicators the randomised studies above do not measure. Year on year to mid-2026:

- **new websites** +34% (Verisign gTLD registrations);
- **new iOS apps** +68% (SensorTower);
- **merged GitHub PRs in public repositories** +153% (GitHub Search API, January 2022 to May 2026).

Cloudflare's own figures point the same way: 5.5M+ developers on its platform, up from 350,000 in 2021, and its Wrangler CLI downloads up 942%. The deck calls this *"an explosion in coding productivity."*

It is more precisely **an explosion in output**, and the page's ledger applies. More merged PRs is exactly what [[2025-09-23-dora-2025-state-of-ai-assisted-software-development|DORA's]] positive throughput predicts. None of these indicators speaks to DORA's still-negative stability, [[2026-03-30-liu-debt-behind-the-ai-boom|Liu et al.'s]] never-fixed defects, or what share of the new websites and apps anyone uses. Counts of things shipped are the flattering end of the pipeline.

Two **costed single cases** from the same deck add a data point the corpus mostly lacks: the price of a large AI-built artefact.

- **vinext.** A senior director reimplemented Next.js on Vite with coding agents in **under a week for about $1,100 in tokens**, with claimed builds up to 4× faster.
- **EmDash.** One PM and one engineer rebuilt WordPress, a 23-year-old platform, in TypeScript in **two months**.

The deck's economic conclusion, *"it's now cheaper to rebuild a legacy app from scratch with AI than to migrate it"*, is a strong claim resting on these two greenfield rewrites by the vendor's own staff. Neither has yet shown whether the rewrite carries its predecessor's edge cases.

## Two October-2026 usage figures: under 10% effective, and 3.5 to 10 days a month (added 2026-10-08)

- [[2026-10-06-kropp-bcg-so-what-lessons-from-an-all-ai-company|Kropp (BCG X)]] estimates that in large organisations in 2026 *"less than 10%, usually it's more like 5%, of engineers are actually effectively using agent coding tools to write code"*; the rest use them as a search engine or for menial tasks. An estimate from BCG engagements, without a method.
- [[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Lenk (Instacart Economics)]] measures use in one firm's engineering and data-science teams with free access: regular agentic-AI use rose from about 3.5 to about 10 days a month over 2025. Teams whose first heavy user emerged earlier produced more experiments, with about 30% of experimental output attributed to agentic AI, launches rising in proportion, and a lower share of unresolved tickets. Output is counted in experiments and tickets, not in time saved or code quality.

Both describe low effective use despite access, which limits how far the productivity effects on this page reach in practice. Confidence unchanged.

## A reported reversal, and review waits (added 2026-10-30)

- [[2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age|McKinsey's CEO agenda (Inside the Strategy Room, Oct 2026)]]: Lari Hämäläinen says developers at organisations he works with measured −20%, then +20% this February, the same group, with many then refusing to work without AI. He attributes it to a new model; Tanguy Catlin adds that *"the system is adjusting,"* and says redesigned workflows go well above 20%. No study is named. The −20% is close to [[2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity|METR (2025)]], but the episode does not make that link.
- [[2026-10-24-skidmore-cloudflare-connect-build-not-buy|Skidmore (Cloudflare Connect, Oct 2026)]]: median wait for a first review at Cloudflare went from *"hours"* to *"minutes"*, self-reported and with no before-and-after numbers.

## A CEO's 100% and a consultancy's 45% (added 2026-11-04)

- [[2026-10-29-van-der-voort-bnr-remote-builds-everything-with-ai|Van der Voort (Remote) on BNR (Oct 2026)]]: AI-written share of Remote's code from about 40% to 100% within 2026; per-person productivity 2 to 5 times year on year, 10 to 100 times for some. All self-estimated: *"it's very hard to measure."*
- [[2026-10-30-houssard-kordestani-liu-lundberg-mckinsey-ma-ai-value-creation|McKinsey on M&A (Inside the Strategy Room, Oct 2026)]]: in software development, *"upwards of 45% productivity gains and 70% reduction"* in the end-to-end life cycle, stated without a source.
- [[2026-11-04-stanford-hai-confronting-our-ai-future-business-of-ai|Bosworth (Meta CTO) at Stanford HAI, Oct 2026]]: an in-house coding tool launched three weeks earlier is *"now the way the majority of code is written"* at Meta, and a team of 200 surpassed in eight months what 1,200 people had built over four or five years. Self-reported, with no measure of output or quality. In the same company he also describes *"very conventional business processes where you're just trying to get 5% faster."*
- All three belong with the self-reports on this page, not with the measured studies.

## A rewrite in five to six months, against two years (added 2026-12-04)

[[2026-11-25-lesse-pragmatic-engineer-how-anthropic-builds-software|Lesse (Nov 2026)]] puts Anthropic's Python-to-Rust rewrite of its API layer at five to six months with a small core team. She says it is the kind of project *"we would have in the past said… is like a two-year effort"*. Managed Agents, including a full rebuild after its beta, also took five to six months. Both counterfactuals are estimates. The episode does not give team size beyond *"a few people"* plus the owning teams, and it does not count defects. A costed self-report, like the rebuilds already on this page.

## A within-person design on agents, with a defect check (added 2026-12-22)

[[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute's report on Anthropic (Oct 2026)]] follows 192 engineers who adopted coding agents and 74 who did not, with person and calendar-month fixed effects. Treatment starts in the first month with at least five agentic sessions. Code added rises by about 1 to 1.9 log points in the months after adoption. In the same person, month and directory, agent-written code does not differ from the person's own on lines deleted within 90 days, deletions by bug fixes, reverts, lint suppressions, TODO/FIXME notes or flaky-test markers. Indexed output per engineer reached 5.1× its December 2025 level by spring 2026, with gains also in legal (3.1× contracts), sales (1.7× deals) and accounts payable (1.4× invoices).

Three limits keep it out of the RCT table above. Adoption is chosen, and adopters of fully autonomous agents were already on a rising trend before they adopted. The outcome is code volume, which the report itself separates from *"business impact."* And the firm measures its own product on its own engineers with its newest models. It is still the first source in the corpus to put **agentic** tools, a within-person comparison and a defect measure in one design.
