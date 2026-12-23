---
type: concept
title: AI-generated code quality and security
aliases: ["AI-generated code quality", "AI code security", "slopsquatting", "package hallucination", "AI technical debt", "AI-introduced defects"]
confidence: 0.95
last_confirmed: "2026-12-23"
source_count: 14
accessed_at: "2026-12-23"
tags: [code-quality, security, owasp, slopsquatting, package-hallucination, technical-debt, code-smells, supply-chain, static-analysis, flat-scaling]
relationships:
  - type: part-of
    target: agentic-engineering
  - type: depends-on
    target: attack-surface-management
  - type: caused
    target: agentic-pull-requests
  - type: contradicts
    target: ai-coding-productivity-evidence
    via: "productivity studies measure completed tasks and delivery throughput; this concept measures what those completions leave behind. Neither refutes the other, but a productivity figure computed on task completion alone is incomplete by the amount of defect and debt that survives review"
    confidence: 0.75
quality_score: 1
---

# AI-generated code quality and security

What AI-written code is actually like once it exists — measured under test conditions and traced in production repositories. The corpus supports three claims here, and the third is the one that changes planning.

## 1. A large fraction is insecure, and it is not evenly distributed

[[2025-07-30-veracode-2025-genai-code-security-report]]: **100+ models**, **80 coding tasks**, four languages, each task designed so a secure and an insecure completion are both plausible. **45% of samples introduced OWASP Top 10 vulnerabilities.**

| Language | Failure rate |
| --- | ---: |
| **Java** | **72%** |
| C# | 45% |
| JavaScript | 43% |
| Python | 38% |

Nearly a two-fold spread within the same models on the same tasks — most plausibly training-corpus composition, since decades of public Java predate modern secure-coding norms. **The risk an agent carries depends on which language it is writing**, which is a variable almost no AI policy accounts for. By flaw class, **XSS (CWE-80) fails in 86% of relevant samples**; models do materially better on SQL injection and weak cryptography — the classes with the longest history of tooling and education, i.e. the ones where the public corpus was already cleaned up.

## 2. Hallucinated dependencies are a supply-chain attack surface

[[2025-06-12-spracklen-package-hallucinations-code-generating-llms]]: **16 models**, Python and JavaScript, **2.23 million code samples** in the USENIX camera-ready, of which **440,445 (19.7%)** contained at least one hallucinated package — **205,474 unique fictional package names**. Rates: **≥5.2% commercial models, 21.7% open-source.**

The mechanism is what matters. A one-off invented import is a harmless error. **The same model inventing the same name repeatedly** turns a random error into a predictable one — and a predictable name is one an attacker can register in advance. The authors call it *"a novel form of package confusion attack"*; the security community's name is **slopsquatting**, by analogy with typosquatting, except the developer never made a typo. 205,474 names is the size of the attack surface, and it is freely derivable by anyone who can run the same models.

Mitigations work: the authors show hallucination-reduction strategies that preserve code quality. The operational answer is available today and unglamorous — **verify every dependency an agent adds against the registry before it merges.**

## 3. The defects persist — this is debt, not error

[[2026-03-30-liu-debt-behind-the-ai-boom]] traces what happens after the code lands. **302.6k verified AI-authored commits** across **6,299 repositories**, five assistants, with static analysis run **before and after each change** to attribute issues precisely, then each issue tracked to the latest revision:

- **484,366 distinct issues** introduced
- **89.3% are code smells** (maintainability)
- **>15% of commits from every assistant** introduce at least one issue
- **22.7% of AI-introduced issues are still present at the latest revision**

**One in five defects is never fixed.** The 89.3% smell share cuts both ways: reassuring that most of it is maintainability rather than security, unreassuring because maintainability debt has **no forcing function** — nothing breaks, no test fails, no incident fires. That is the most plausible explanation for the survival rate, and it means the debt concentrates in the category least likely to be paid down voluntarily.

## The finding that governs planning

**Security is not on the capability curve.** Veracode's models spanned varying sizes, release dates and training sources over several years, and performance was **"flat, regardless of model size or training sophistication."** Newer and larger models were *"no better."* Spracklen et al. point the same way: the four-fold hallucination gap is between model **classes** (commercial vs open-source), not along a capability gradient.

Every other measure in this corpus improves with model generation — SWE-bench resolution ran from **1.96%** in [[2023-10-10-jimenez-swe-bench-real-world-github-issues|2023]] to **87.1%** in [[2026-06-25-jain-cursor-reward-hacking-swamping-model-intelligence-gains|2026]]. Security does not move. There is no version of *"wait for the next model"* that resolves this, because scaling optimises for benchmarks that do not price a vulnerability.

**The consequence: security and quality review are a permanent cost of agentic development, not a transitional one.** That is [[2025-09-23-dora-2025-state-of-ai-assisted-software-development|DORA's]] "fortify your safety nets" capability, [[2026-08-05-vo-lennys-merge-mommy-ai-code-review-bot|Merge Mommy's]] *data security* dimension, and the reason [[2026-04-13-branco-lgtm-auto-merged-llm-agentic-prs|mature repositories decline auto-merge policies]].

## Related concepts

[[concepts/attack-surface-management|attack-surface-management]], [[concepts/agentic-pull-requests|agentic-pull-requests]], [[concepts/agentic-engineering|agentic-engineering]], [[concepts/ai-coding-productivity-evidence|ai-coding-productivity-evidence]], [[concepts/responsible-ai|responsible-ai]], [[concepts/foundation-models|foundation-models]], [[concepts/vibe-coding|vibe-coding]].

## Debates and supersession

- **Vendor interest.** [[2025-07-30-veracode-2025-genai-code-security-report|Veracode]] sells application security testing, and "AI writes insecure code and always will" is good for that business. The flat-scaling finding is corroborated in shape by [[2025-06-12-spracklen-package-hallucinations-code-generating-llms|independent academic work]], which is the main reason to take it seriously. **Open:** an independent replication of the 45% figure.
- **Static analysis defines the defect.** The 484,366 figure is "issues a static analyser flags" — over-counting style, under-counting logic. And "verified AI-authored" depends on commit attribution, missing AI-assisted code committed under a human's name.
- **Model vintages are 2024–early 2025** across all three studies. The mechanisms should hold; the specific rates will have moved and nobody has re-measured. **Open.**
- **Is the flat security curve a capability limit or an incentive one?** Veracode's data cannot tell whether models are unable to generate secure code or simply were never trained to put it first. [[2026-09-10-alim-pydata-ai-security-paradox-asymmetric-threats|Alim]] argues the latter, on incentive grounds: *"secure by generation does not scale financially, but remediations do pay forever."* That is a claim about vendor motives with no pricing evidence behind it. But it predicts something checkable: security would move only if a buyer paid for it at generation time. **Open.**
- **No source here reports a human baseline.** 45% insecure and 22.7% unfixed are alarming, but the corpus contains no comparable measurement of human-authored code under the same instruments. **This is the single largest interpretive gap in the concept.**
- **A first human baseline (added 2026-12-22).** The gap named above, no comparable measurement of human-authored code, now has one data point. [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Anthropic's within-person comparison]] finds no difference between agent and human code on deletion, revert and code-smell proxies. It does not measure security, it covers one firm's internal repositories with its own 2026 models, and the firm sells the agent. It does not contradict the security rates on this page, which use other instruments, but it weakens the reading that AI code is generally worse than what the same engineer would have written.

## Over-generation as a practitioner's tip, and the commit filter (added 2026-09-16)

The evidence on this page concerns defects. [[2026-07-06-google-cloud-agent-factory-intent-driven-development|YK Sugi]] contributes a different failure mode, from the independent-practitioner side: **volume**. His `claude-code-tips` **tip 38 — *simplify overcomplicated code*** — rests on the observation that code-generation models *"have a bias towards writing more code than needed"*, with the qualifier that it *"really depends on the particular model."*

His remedy is not a prompt technique, and that is what makes it worth recording here:

> *"don't necessarily commit all the code that's generated. Make sure that you only commit and merge the ones that are important and valuable to your code base — and you need to be the decider of that."*

> *"If you generate 100,000 lines of code, you don't have to commit 100,000 lines of code… Just commit what you think is right."*

**The commit boundary is treated as the quality gate**, not the generation step. That is consistent with this page's finding that AI-introduced defects *persist* — debt rather than error — since anything that reaches the trunk is what will still be there later. It also reframes the throughput claims the corpus collects: lines generated and lines merged are different quantities, and practitioners who report the first are not reporting the second.

Two caveats on the source. It is **vendor co-marketing** with zero measurements, and Sugi's own demo is a greenfield toy game where he explicitly does *not* read the code — his two-regime split is that casual one-offs need no review ([[vibe-coding]]) and *"a serious production code base"* gets a draft PR and a manual or AI review. The discipline is asserted, not demonstrated.

## The view from inside a product-security team (added 2026-09-19)

[[2026-09-10-alim-pydata-ai-security-paradox-asymmetric-threats|Alim (PyData, Sep 2026)]] is the first source here from **a large software company's own security function** rather than a benchmark or a repository study. Ammar Alim leads product security engineering at Adobe. He adds three things to the measurements above.

**1. The flat curve, confirmed from practice.** *"We don't see any improvement in secure code generation,"* because models are *"trained on good code and bad code"* alike. That is the same mechanism Veracode proposes for the Java/Python spread, reported by someone who sees the output every day.

**2. The token tax: who pays for the loop.** The economic structure the measurements imply but do not state: the same vendors sell generation, then scanning, then AI-driven fixes, each billed in tokens. *"The disease and the cure are sold by the same hand … No one paid for the code to be secured at the same moment as generated."* Read together with [[2026-03-30-liu-debt-behind-the-ai-boom|Liu et al.'s]] 22.7% never-fixed residue, the loop does not close. His image is *"digging a hole in the sand."* This is his argument, not a pricing analysis; see *Debates*.

**3. Guidance competes for the context window, and loses.** The mitigation most teams reach for is to tell the agent to write secure code. Alim reports what happens when every function does the same thing:

> *"The SRE team has some guidance for the agent, the security team has guidance for the agent, the compliance team has guidance for the agent … So the main point of the agent building software is gone, because the agent is now focused on security, compliance, reliability, performance … if you put too much security guidance it dominates the context window and it degrades [other] aspects of the software."*

This is the organisational counterpart to [[2026-02-12-gloaguen-evaluating-agents-md-repository-level-context-files|Gloaguen et al.'s]] finding that repository context files raise cost by more than 20% without improving success, and it gives a cause the paper does not name. The guidance is written by **separate teams, each optimising its own concern**, so nobody owns the total. His conclusion is that prompt-level mitigation has a ceiling: *"we need models that generate as much secure code out of the box, not models that need a lot of babysitting."* If that is right, the **permanent cost** this page concludes with cannot be engineered away at the prompt layer either, only moved between review and context.

## Security tests before the code, and agents' side quests (added 2026-10-25)

[[2026-10-20-pettit-eidelman-galloway-google-cloud-security-review-with-agents|Pettit, Eidelman & Galloway (Google Cloud Tech, Oct 2026)]] describes how Google builds security into agent-written code as it is written. Aron Eidelman's loop: a threat model at planning, failing tests that include security edge cases (*"if I'm a normal user and not an admin and I try to access this admin endpoint, do I get a 403"*), and a skill that names the project's own helper methods so the agent does not go on *"side quests,"* rewriting helper libraries in code that *"pass[es] all the tests, but… creates more technical debt."* A deterministic hook scans every push (Semgrep and regex rules, for example for hard-coded API keys) before an agent review, and the agent that wrote code is never the one that reviews it. Asked naively to find vulnerabilities, agents return hundreds of findings of which *"maybe a few percent"* are real; Google's Mantis uses a threat model to remove the rest.

## Correct is not good, and a lint rule in place of a review comment (added 2026-11-16)

[[2026-11-14-tan-ugarte-yc-lightcone-rise-of-ai-coworkers|Lauren Tan (YC Lightcone, Nov 2026)]] separates two properties. An agent taught to run its code like a user, with CPU traces and performance metrics, can check its own work, which makes the code *"correct"* but possibly *"very slow or very resource inefficient."* Her remedy is to encode quality in the codebase: on an Electron app, a dependency-graph checker forbids imports between main-thread and renderer-thread code, and she says performance has *"stayed very consistent"* where majority-AI-written apps *"accumulate a lot of slop and performance problems."* No measurements are given. The studies above measure security flaws, hallucinated packages and static-analysis issues.

## AI100 on code nobody has scrutinised (added 2026-11-22)

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] states the concern at the level of the whole software stock: *"the next generation of software that we rely on every day will have never been subject to proper human scrutiny"* (SQ9). It adds that *"naively putting AI-generated code directly into production systems, without (time-consuming) verification, will lead to problems"* (SQ10), and that agent-driven development needs security checks of its own. Its scale figure is that 2025 industry surveys put AI-assisted or AI-generated code at 40–46% of professional output among users of the tools.

## Gates an agent cannot edit, and slopsquatting stopped at the lock file (added 2026-11-23)

[[2026-11-23-google-cloud-tech-why-agent-demos-break-in-production|Google Cloud Tech's four-layer video (Nov 2026)]] has Aron Eidelman restate, as one layer of a blueprint, the workflow he showed in [[2026-10-20-pettit-eidelman-galloway-google-cloud-security-review-with-agents|the October livestream]]. *"A prompt is just advice."* His deterministic checks: compilers, type checkers, tests with fixed inputs, lint rules, secret scanners, *"source component analysis"* and rule-based security tests, which are *"less expensive than using tokens"* and point to the exact file and line. Security is *"a part of quality"*: an agent that *"ignores helper functions you already have"* does harm without a vulnerability. On every commit he runs secret scanning and static analysis (*"SQL queries with string concatenation or unvalidated user input"*), and pins and scans new packages in lock files, which *"stops slopsquatting"*. The mechanism is measured in [[2025-06-12-spracklen-package-hallucinations-code-generating-llms|Spracklen et al.]]. A worked failure on screen: rule `tenant-filter-required` in `api/invoices.py` at line 87, failing `assert status == 403`, sent *"straight back to the agent"*, with three retries before a human takes over. The agent must never be able to edit gate configurations or hook scripts.

## What the training signal rewards (added 2026-12-12)

[[2026-12-10-neubig-cmu-11-768-agents-for-coding|Neubig (CMU 11-768, Dec 2026)]] explains code quality from the training side. Coding models are trained by reinforcement learning on whether tests pass, so the reward sees correctness and little else. Efficiency, for single-step code, was *"mostly not factored into training"*; NoFunEval, which also scores runtime, maintainability and security, is the exception he names. Asked why models write so many comments, he offers only hypotheses: training code has them, comments may buy thinking tokens, and providers now add a code-quality judgement to the reward. Someone in the room adds that readability judgements from human annotators feed reward models. The tests themselves are weak: loose tests pass wrong code, and tasks often leave out checks the tests make. On maintainability across many changes, he calls *"making a huge mess of the code base"* *"a big problem with some coding agents"*, the gap the SWE Milestone benchmark targets. The correct-is-not-good theme on this page has a training-time cause here: the signal rewards what the tests check.

## A human baseline inside a frontier lab (added 2026-12-22)

[[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute's report on Anthropic (Oct 2026)]] compares code written by a coding agent with code written directly by the same engineer, in the same month and directory. On six proxies (lines deleted within 90 days, deletions by bug fixes, explicit reverts, new lint suppressions, new TODO/FIXME/HACK notes, new flaky-test markers) the difference is not significant; every interval includes zero. The authors add that *"AI errors may be harder to identify than human ones."* The proxies catch defects that someone noticed and removed, not security flaws nobody flagged.

## Slop defined, and the reviewer turned around (added 2026-12-22)

The No AI Slop Manifesto, written by speakers at a November 2026 AI engineering conference and discussed by its editor Philip Kiely on [[2026-12-21-schlangen-kolan-google-cloud-ai-coding-2026-whats-next-2027|The Google Cloud Show (Dec 2026)]], gives the corpus a definition: *"Slop is when we put less effort into making something than we ask the reader to spend understanding it. And using AI isn't slop on its own."* It names a cost this page has only implied: low-effort output moves its cost to the reviewer, the problem [[2026-06-08-vincent-coderabbit-fixing-ai-slop-managing-agents-like-mit-interns|Vincent]] answered by rejecting about 94% of incoming pull requests.

Kiely also reports the direction of review reversing. In 2025 people combed model output for subtle bugs; *"now the models are being used to comb through the entire history of human-written software"* for security flaws in operating systems and networking code. It is an anecdote without figures, and it concerns finding flaws, not generating secure code, so it leaves the flat security curve above untouched. It does bear on the human-baseline gap: the code models are now auditing is human-written.

## A vendor's founder guide: debt that compounds, code that works but is not secure (added 2026-12-23)

[[2026-05-14-anthropic-founders-playbook-building-an-ai-native-startup|Anthropic's Founder's Playbook (May 2026)]] names two failure modes of an AI-built MVP and argues both from mechanism, with no figures. **Agentic technical debt:** ordinary MVP debt *"builds gradually and can be cleared over time or in a dedicated sprint. AI technical debt, however, compounds."* Without written specs and architecture, *"each session re-derives foundational decisions from scratch, and those decisions drift,"* leaving *"a codebase that has no coherent mental model behind it, not because any single piece is bad, but because the pieces were never designed to fit together."* Its remedy is the documents on [[spec-driven-development]]; at the Launch stage, when *"that debt starts accruing interest,"* it adds an architectural audit, targeted refactoring and *"a meaningful expansion of test coverage."* §3 above measures how long AI-introduced issues survive; the playbook's claim is about coherence across sessions, which §3 does not measure. **Insecure by inexperience:** *"agentic coding tools generate code that works, not code that is inherently secure,"* and *"Security vulnerabilities are invisible until they're exploited, which means there's no natural feedback loop to alert a first-time founder."* A review *"before any user touches your app or solution is the minimum responsible threshold."* Its brief for that review: authentication and session handling, data exposure in API responses, input validation and injection, and dependencies with known vulnerabilities, *"with human review for anything that touches authentication, secrets, or data handling."* Claude's first pass *"is not a substitute for security tooling, however, or, at higher stakes, a human reviewer."* The vendor of the tool writes both warnings.
