---
type: query-trace
question: "Status, ontwikkelingen en scenario's van AI in bedrijfskundige functies, plus perspectief voor entry-level banen"
date: 2026-12-13
language: nl
trace: "2026-12-13-ai-bedrijfskunde-status-scenarios-entry-level-query-trace.json"
pages_used: 14
pages_ignored: 83
---

# Query trace — AI in bedrijfskundige functies: status, scenario's en instapbanen

## 1. Question

- **Original:** Onderzoek in de ai-wiki wat de huidige status en ontwikkelingen zijn rondom business management (operationele, commerciële, innovatie-, maatschappelijke/fiscale/juridische en supply-chainprocessen; thema's kwaliteit en risico, HRM, verandermanagement, projectmanagement) en wat de meest waarschijnlijke projecties/scenario's zijn. Aanvulling tijdens de run: doe ook onderzoek naar de prospects voor entry-level jobs binnen deze domeinen. Context: discussievraag week 5, waarom een bedrijfskundige financiële administratie en rekenkunde moet beheersen als AI het toch doet.
- **Restated:** Hoe ver is AI ingebed in de functies waar bedrijfskundigen werken, hoe verandert het werk daar, welke projecties en scenario's zijn het meest waarschijnlijk, en wat betekent dat voor instapfuncties?
- **Facets:** 1) F1 Huidige status: adoptie en inzet van AI in bedrijfskundige functies (NL, EU, wereldwijd) 2) F2 Ontwikkelingen per domein (finance/administratie, commercie, operations/supply chain, HRM, kwaliteit en risico, verandering) en wat dat zegt over de waarde van domeinkennis 3) F3 Projecties en scenario's tot ~2032 4) F4 Perspectief voor entry-level banen in deze domeinen (mid-turn toegevoegd door de gebruiker)

## 2. Paths explored

One `wiki-retrieve.mjs --json -n 12` run: 11 qmd hits, 90 ledger candidates, graph available. Retrieval query (English, to match the corpus): *What is the current status and expected development of AI in business management functions (operations, finance and accounting, commercial, supply chain, HRM, quality and risk, change and project management), and what are the most likely scenarios and projections?*

**qmd hits** (relevance stream)

| # | Page | type | qmd score | fused | verdict |
|---|------|------|-----------|-------|---------|
| 1 | `wiki/concepts/enterprise-ai-adoption.md` | concept | 1 | 0.98 | IGNORE |
| 2 | `wiki/sources/2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy.md` | source | 0.50 | 0.93 | IGNORE |
| 3 | `wiki/sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026.md` | source | 0.33 | 0.91 | IGNORE |
| 4 | `wiki/sources/2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025.md` | source | 0.25 | 0.90 | USE |
| 5 | `wiki/concepts/micro-productivity-trap.md` | concept | 0.20 | 0.92 | IGNORE |
| 6 | `wiki/sources/2025-11-05-mckinsey-state-of-ai-2025.md` | source | 0.17 | 0.87 | USE |
| 7 | `wiki/sources/2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers.md` | source | 0.13 | 0.86 | IGNORE |
| 8 | `wiki/sources/2025-06-15-cimino-ai-adoption-sustainable-growth-smes.md` | source | 0.11 | 0.84 | IGNORE |
| 9 | `wiki/sources/2025-09-30-bcg-widening-ai-value-gap-2025.md` | source | 0.10 | 0.83 | IGNORE |
| 10 | `wiki/sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise.md` | source | 0.09 | 0.82 | IGNORE |
| 11 | `wiki/threads/ai-maturity-measurement-comparison.md` | thread | 0.08 | 0.72 | IGNORE |

**graph neighbours** (`--hops 1`, typed-edge stream)

| Page | reached via | hops | fused | verdict |
|------|-------------|------|-------|---------|
| `wiki/concepts/ai-sovereignty.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.47 | IGNORE |
| `wiki/concepts/ai-in-health-care.md` | concepts/enterprise-ai-adoption --instance-of--> this | 1 | 0.46 | IGNORE |
| `wiki/concepts/automation-vs-augmentation.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.45 | IGNORE |
| `wiki/concepts/dynamic-capabilities.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.44 | IGNORE |
| `wiki/concepts/agentic-web.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.44 | IGNORE |
| `wiki/concepts/ai-employment-effects.md` | concepts/enterprise-ai-adoption --caused--> this | 1 | 0.43 | USE |
| `wiki/concepts/jagged-frontier.md` | concepts/enterprise-ai-adoption --uses--> this | 1 | 0.43 | USE |
| `wiki/sources/2026-03-25-russell-bradley-mgi-race-takes-off-next-big-arenas.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.40 | IGNORE |
| `wiki/concepts/open-source-ai.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.40 | IGNORE |
| `wiki/concepts/ai-knowledge-hiding.md` | concepts/enterprise-ai-adoption --instance-of--> this | 1 | 0.40 | IGNORE |
| `wiki/concepts/responsible-ai.md` | concepts/enterprise-ai-adoption --part-of--> this | 1 | 0.40 | IGNORE |
| `wiki/concepts/answer-engine-optimization.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.39 | IGNORE |
| `wiki/concepts/systems-thinking.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.39 | IGNORE |
| `wiki/concepts/generative-ai.md` | concepts/enterprise-ai-adoption --caused--> this | 1 | 0.38 | IGNORE |
| `wiki/concepts/strategic-foresight.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.38 | IGNORE |
| `wiki/concepts/document-intelligence.md` | concepts/enterprise-ai-adoption --part-of--> this | 1 | 0.38 | IGNORE |
| `wiki/concepts/technology-adoption-theories.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.37 | IGNORE |
| `wiki/sources/2026-04-24-hu-yc-how-to-build-a-company-with-ai-from-the-ground-up.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.36 | IGNORE |
| `wiki/sources/2026-04-25-masad-replit-ceo-only-two-jobs-left.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.36 | IGNORE |
| `wiki/sources/2026-05-06-mit-ocw-future-of-mit-open-education.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.35 | IGNORE |
| `wiki/sources/2026-05-11-ognibeni-ai-agents-cool-demos-vs-real-revenue-china.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.35 | IGNORE |
| `wiki/concepts/founder-led-sales.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.35 | IGNORE |
| `wiki/sources/2026-05-12-mgi-virtual-event-race-takes-off-next-big-arenas.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.34 | IGNORE |
| `wiki/sources/2026-05-14-price-dfi-retail-asia-reinventing-how-it-sells.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.34 | IGNORE |
| `wiki/syntheses/organizational-frameworks-for-ai-adoption.md` | concepts/enterprise-ai-adoption --instance-of--> this | 1 | 0.33 | IGNORE |
| `wiki/sources/2026-05-24-erginbilgic-bloomberg-leaders-rolls-royce-turnaround-playbook.md` | sources/2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy --supports--> this | 1 | 0.32 | IGNORE |
| `wiki/sources/2026-05-13-jha-emergent-democratizing-app-building-with-claude.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.32 | IGNORE |
| `wiki/syntheses/ai-worker-maturity-levels.md` | concepts/enterprise-ai-adoption --supports--> this | 1 | 0.32 | IGNORE |
| `wiki/sources/2026-08-10-banholzer-laberge-mckinsey-how-to-maximize-competitive-advantage.md` | sources/2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy --depends-on--> this | 1 | 0.32 | IGNORE |
| `wiki/sources/2026-09-08-west-lacroix-zimmerman-mckinsey-why-strategy-needs-mobilization.md` | sources/2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy --depends-on--> this | 1 | 0.32 | IGNORE |
| `wiki/sources/2026-10-09-mollick-hbr-how-ai-is-changing-strategy-four-skills.md` | sources/2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy --supports--> this | 1 | 0.31 | IGNORE |
| `wiki/sources/2026-10-30-houssard-kordestani-liu-lundberg-mckinsey-ma-ai-value-creation.md` | sources/2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy --supports--> this | 1 | 0.31 | IGNORE |
| `wiki/sources/2026-11-27-mckinsey-strategy-room-ai-value-gap.md` | sources/2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy --supports--> this | 1 | 0.30 | IGNORE |
| `wiki/syntheses/dynamic-capabilities-and-the-frontier-firm.md` | concepts/enterprise-ai-adoption --uses--> this | 1 | 0.30 | IGNORE |
| `wiki/sources/2025-05-06-ibm-ceo-study-2025.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports--> this | 1 | 0.30 | IGNORE |
| `wiki/sources/2026-10-26-rendtorff-smith-chin-bcg-creating-ai-value-adoption.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports--> this | 1 | 0.30 | IGNORE |
| `wiki/sources/2026-09-24-kpmg-ai-pulse-q3-2026.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --contradicts--> this | 1 | 0.29 | IGNORE |
| `wiki/entities/Deloitte.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --published-by--> this | 1 | 0.29 | IGNORE |
| `wiki/sources/2026-11-24-price-mckinsey-talks-talent-employees-more-ready-for-ai.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports--> this | 1 | 0.29 | IGNORE |
| `wiki/sources/2026-06-25-raboresearch-ai-it-zakelijke-dienstverlening.md` | sources/2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025 --supports--> this | 1 | 0.29 | USE |
| `wiki/sources/2026-11-04-eurostat-use-of-ai-in-enterprises.md` | sources/2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025 --supports--> this | 1 | 0.28 | USE |
| `wiki/sources/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms.md` | sources/2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025 --supports--> this | 1 | 0.28 | IGNORE |
| `wiki/sources/2025-05-06-jassy-amazon-agility-ai-strategy-changing-role-of-managers.md` | concepts/micro-productivity-trap --supports--> this | 1 | 0.28 | IGNORE |
| `wiki/entities/McKinsey & Company.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --published-by--> this | 1 | 0.28 | IGNORE |
| `wiki/concepts/ai-coding-productivity-evidence.md` | concepts/micro-productivity-trap --supports--> this | 1 | 0.27 | IGNORE |
| `wiki/sources/2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs.md` | concepts/micro-productivity-trap --supports--> this | 1 | 0.27 | IGNORE |
| `wiki/sources/2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy.md` | concepts/micro-productivity-trap --supports--> this | 1 | 0.27 | IGNORE |
| `wiki/sources/2026-05-07-singhal-stanford-cs153-product-management-in-ai-era.md` | concepts/micro-productivity-trap --supports--> this | 1 | 0.27 | IGNORE |
| `wiki/sources/2025-08-21-mit-cisr-grow-enterprise-ai-maturity.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --contradicts--> this | 1 | 0.26 | IGNORE |
| `wiki/sources/2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --supports--> this | 1 | 0.26 | USE |
| `wiki/sources/2026-01-19-pwc-global-ceo-survey-2026.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --supports--> this | 1 | 0.26 | IGNORE |
| `wiki/sources/2026-04-28-ai-index-report-2025.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --supports--> this | 1 | 0.26 | IGNORE |
| `wiki/sources/2026-04-30-ai-index-report-2026.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-07-08-de-smet-mckinsey-three-horizons-of-ai-transformation.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-11-16-pralong-mckinsey-strategy-room-gen-ai-outside-in-diligence.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-12-03-mckinsey-global-banking-annual-review-ai-disruption-dividend.md` | sources/2025-11-05-mckinsey-state-of-ai-2025 --supports--> this | 1 | 0.24 | IGNORE |
| `wiki/sources/2025-11-24-sadun-wood-worklab-hard-to-become-ai-first-organization.md` | sources/2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers --supports--> this | 1 | 0.24 | IGNORE |
| `wiki/sources/2026-03-28-nguyen-ai-adoption-toe-dynamic-capabilities.md` | sources/2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers --supports--> this | 1 | 0.24 | IGNORE |
| `wiki/sources/2026-06-12-argenti-hbr-thrive-alongside-ai-mindset-not-skillset.md` | sources/2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers --supports--> this | 1 | 0.24 | IGNORE |
| `wiki/sources/2026-06-18-dumra-mit-smr-dbs-everyone-an-innovator.md` | sources/2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers --supports--> this | 1 | 0.24 | IGNORE |
| `wiki/sources/2026-08-16-hill-bloomberg-leaders-ceo-skills-age-of-ai.md` | sources/2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers --supports--> this | 1 | 0.23 | IGNORE |
| `wiki/sources/2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce.md` | sources/2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers --supports--> this | 1 | 0.23 | IGNORE |
| `wiki/sources/2024-08-13-schwaeke-new-normal-ai-adoption-smes.md` | sources/2025-06-15-cimino-ai-adoption-sustainable-growth-smes --supports--> this | 1 | 0.23 | IGNORE |
| `wiki/sources/2026-04-28-anand-wu-genai-playbook.md` | sources/2025-06-15-cimino-ai-adoption-sustainable-growth-smes --supports--> this | 1 | 0.23 | IGNORE |
| `wiki/sources/2026-04-28-warner-wager-dynamic-capabilities-digital-transformation.md` | sources/2025-06-15-cimino-ai-adoption-sustainable-growth-smes --supports--> this | 1 | 0.23 | IGNORE |
| `wiki/sources/2026-08-01-bbc-ai-decoded-why-isnt-ai-working-for-your-company.md` | sources/2025-06-15-cimino-ai-adoption-sustainable-growth-smes --supports--> this | 1 | 0.22 | IGNORE |
| `wiki/sources/2025-07-25-albishri-breaking-barriers-genai-adoption.md` | sources/2025-06-15-cimino-ai-adoption-sustainable-growth-smes --contradicts--> this | 1 | 0.22 | IGNORE |
| `wiki/sources/2025-05-06-accenture-front-runners-guide-scaling-ai.md` | sources/2025-09-30-bcg-widening-ai-value-gap-2025 --supports--> this | 1 | 0.22 | IGNORE |
| `wiki/sources/2026-05-02-dutt-chatterji-ai-experimentation-to-transformation.md` | sources/2025-09-30-bcg-widening-ai-value-gap-2025 --supports--> this | 1 | 0.22 | IGNORE |
| `wiki/sources/2026-08-25-lukic-goydan-bcg-so-what-ai-costs-a-fortune.md` | sources/2025-09-30-bcg-widening-ai-value-gap-2025 --supports--> this | 1 | 0.22 | IGNORE |
| `wiki/sources/2026-10-20-beauchene-bcg-so-what-ai-strategy-more-than-rollout.md` | sources/2025-09-30-bcg-widening-ai-value-gap-2025 --supports--> this | 1 | 0.21 | IGNORE |
| `wiki/entities/Boston Consulting Group.md` | sources/2025-09-30-bcg-widening-ai-value-gap-2025 --published-by--> this | 1 | 0.21 | IGNORE |
| `wiki/sources/2025-10-14-cisco-ai-readiness-index-2025.md` | sources/2025-09-30-bcg-widening-ai-value-gap-2025 --supports--> this | 1 | 0.21 | IGNORE |
| `wiki/sources/2026-07-10-when-ai-becomes-common-organizational-capability-becomes-the-advantage-ep-16.md` | sources/2025-06-15-cimino-ai-adoption-sustainable-growth-smes --supports--> this | 1 | 0.21 | IGNORE |
| `wiki/sources/2026-09-30-bcg-applied-ai-index-2026.md` | sources/2025-09-30-bcg-widening-ai-value-gap-2025 --supports--> this | 1 | 0.21 | IGNORE |
| `wiki/entities/MIT Sloan Management Review.md` | sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise --published-by--> this | 1 | 0.21 | IGNORE |
| `wiki/sources/2026-05-07-ransbotham-augmented-learners.md` | sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise --supports--> this | 1 | 0.21 | IGNORE |
| `wiki/sources/2026-05-07-kiron-schrage-compound-benefits.md` | sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise --supports--> this | 1 | 0.20 | IGNORE |

**index.md / gap-expansion** (Step 5, one round)

| Page | why added |
|------|-----------|
| `wiki/sources/2026-12-09-uwv-impact-van-ai-op-beroepen.md` | F2/F3/F4: Dutch WW, vacancy and employment data by occupation; starters; task shift |
| `wiki/sources/2026-12-01-wef-future-of-jobs-report-2027.md` | F3/F2/F4: employer expectations to 2032, deployment models, new tasks, skill erosion, NL profile |
| `wiki/sources/2026-10-21-stanford-del-canaries-dashboard.md` | F4: early-career payroll series by exposure through Sep 2026 |
| `wiki/sources/2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs.md` | F4/education: tacit curriculum and business-school blueprint (Hanze) |
| `wiki/sources/2026-09-01-cfa-institute-agentic-ai-finance-workflows-governance.md` | F2: finance workflows, LLM bias mirroring investor bias, trust via evals |
| `wiki/sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services.md` | F2/F4: shared services 20-30% smaller, pyramid to diamond, continuous controls, entry-level training cycle |
| `wiki/concepts/ai-deskilling.md` | F2/discussion: Bastani 17% exam loss, juniors and AI slop, judgment from execution |

Considered in the same round but not promoted: sources/2026-04-28-brynjolfsson-canaries-coal-mine (its findings are carried by W5 and the newer W11 dashboard); sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era (summarised in W5 §entry-level rung); sources/2026-12-03-imas-deepmind-podcast-ai-jobs-future-of-economy (scenarios summarised in W5); concepts/durable-skills (WEF and MGI skill findings taken first-hand from W10 and W7); sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning (result summarised in W8).

## 3. Ignore policy applied

- `below-threshold` — low fused score, graph-only, and no facet needs the page.
- `off-facet` — semantically adjacent but answers none of F1-F4.
- `redundant` — same claim as a selected page (named in the row); the stronger or first-hand page is kept.
- `wrong-granularity` — entity catalogue cards where the facets need claims and figures.

No page was ignored as `decayed` or `superseded`: decayed pages (agentic-web, ai-knowledge-hiding, answer-engine-optimization, document-intelligence, founder-led-sales) were off-facet anyway, and no candidate carried `status: stale`.

## 4. Information ignored

| Page | reason-class | one-line reason |
|------|--------------|-----------------|
| `wiki/concepts/enterprise-ai-adoption.md` | redundant | 35k-word hub that aggregates the adoption surveys; the figures are taken first-hand from W1, W2, W3 |
| `wiki/sources/2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy.md` | off-facet | strategy-process podcast; not about AI in business functions, jobs or entry level |
| `wiki/concepts/micro-productivity-trap.md` | redundant | task- vs firm-level productivity gap is covered by W4 (RaboResearch Fig. 6) and W1 (EBIT) |
| `wiki/sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026.md` | redundant | second executive adoption survey; W1 covers the facet with function-level detail |
| `wiki/sources/2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers.md` | off-facet | top-manager skills; its link to judgment erosion is summarised in W8 |
| `wiki/sources/2025-06-15-cimino-ai-adoption-sustainable-growth-smes.md` | off-facet | dynamic-capability framework for SME adoption; no status, projection or job data |
| `wiki/sources/2025-09-30-bcg-widening-ai-value-gap-2025.md` | redundant | thin top tier (5% future-built) duplicates W1's ~6% high performers |
| `wiki/sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise.md` | redundant | agentic-enterprise survey; agent adoption covered by W1 |
| `wiki/threads/ai-maturity-measurement-comparison.md` | off-facet | methodological comparison of maturity instruments, not status by function |
| `wiki/concepts/ai-sovereignty.md` | off-facet | geopolitics of AI supply |
| `wiki/concepts/ai-in-health-care.md` | off-facet | health-care sector, not business-management functions |
| `wiki/concepts/automation-vs-augmentation.md` | redundant | the evidence used (automation share predicts decline; deployment models) is carried by W11 and W10 |
| `wiki/concepts/dynamic-capabilities.md` | off-facet | theoretical lens, no status or job data |
| `wiki/concepts/agentic-web.md` | off-facet | buyer discovery on the agentic web; also decayed (0.68) |
| `wiki/sources/2026-03-25-russell-bradley-mgi-race-takes-off-next-big-arenas.md` | off-facet | competitive arenas by industry, not business functions or jobs |
| `wiki/concepts/open-source-ai.md` | off-facet | model licensing |
| `wiki/concepts/ai-knowledge-hiding.md` | off-facet | knowledge hiding in teams; decayed (0.57) |
| `wiki/concepts/responsible-ai.md` | off-facet | governance concept; the governance points used come from W10 and W13 |
| `wiki/concepts/answer-engine-optimization.md` | off-facet | marketing search tactics; decayed (0.57) |
| `wiki/concepts/systems-thinking.md` | off-facet | skill concept; WEF's analytical-and-systems-thinking finding is taken from W10 |
| `wiki/concepts/generative-ai.md` | off-facet | technology definition |
| `wiki/concepts/strategic-foresight.md` | off-facet | foresight methods in general, not AI-and-business scenarios |
| `wiki/concepts/document-intelligence.md` | off-facet | document AI tooling; decayed (0.57) |
| `wiki/concepts/technology-adoption-theories.md` | off-facet | adoption theory, no status data |
| `wiki/sources/2026-04-24-hu-yc-how-to-build-a-company-with-ai-from-the-ground-up.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-04-25-masad-replit-ceo-only-two-jobs-left.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-05-06-mit-ocw-future-of-mit-open-education.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-05-11-ognibeni-ai-agents-cool-demos-vs-real-revenue-china.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/concepts/founder-led-sales.md` | off-facet | start-up sales practice; decayed (0.55) |
| `wiki/sources/2026-05-12-mgi-virtual-event-race-takes-off-next-big-arenas.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-05-14-price-dfi-retail-asia-reinventing-how-it-sells.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/syntheses/organizational-frameworks-for-ai-adoption.md` | off-facet | adoption frameworks, not status or projections |
| `wiki/sources/2026-05-24-erginbilgic-bloomberg-leaders-rolls-royce-turnaround-playbook.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-05-13-jha-emergent-democratizing-app-building-with-claude.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/syntheses/ai-worker-maturity-levels.md` | off-facet | individual AI-maturity levels |
| `wiki/sources/2026-08-10-banholzer-laberge-mckinsey-how-to-maximize-competitive-advantage.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-09-08-west-lacroix-zimmerman-mckinsey-why-strategy-needs-mobilization.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-10-09-mollick-hbr-how-ai-is-changing-strategy-four-skills.md` | off-facet | strategy-making skills |
| `wiki/sources/2026-10-30-houssard-kordestani-liu-lundberg-mckinsey-ma-ai-value-creation.md` | off-facet | M&A value creation |
| `wiki/sources/2026-11-27-mckinsey-strategy-room-ai-value-gap.md` | redundant | inverted talent pyramid summarised in W5 |
| `wiki/syntheses/dynamic-capabilities-and-the-frontier-firm.md` | off-facet | theory synthesis |
| `wiki/sources/2025-05-06-ibm-ceo-study-2025.md` | redundant | CEO survey; adoption covered by W1 |
| `wiki/sources/2026-10-26-rendtorff-smith-chin-bcg-creating-ai-value-adoption.md` | redundant | OECD size-gap figures duplicate W3 |
| `wiki/sources/2026-09-24-kpmg-ai-pulse-q3-2026.md` | redundant | its contradicts edge concerns Deloitte's agent figures, which this answer does not use; adoption covered by W1-W3 |
| `wiki/entities/Deloitte.md` | wrong-granularity | entity catalogue card (publisher); facets need claims and figures |
| `wiki/sources/2026-11-24-price-mckinsey-talks-talent-employees-more-ready-for-ai.md` | below-threshold | employee readiness; low fused score, no facet needs it |
| `wiki/sources/2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms.md` | redundant | JOLTS hiring finding summarised in W5 (§Budget Lab) |
| `wiki/sources/2025-05-06-jassy-amazon-agility-ai-strategy-changing-role-of-managers.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/entities/McKinsey & Company.md` | wrong-granularity | entity catalogue card (publisher); facets need claims and figures |
| `wiki/concepts/ai-coding-productivity-evidence.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-05-07-singhal-stanford-cs153-product-management-in-ai-era.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2025-08-21-mit-cisr-grow-enterprise-ai-maturity.md` | redundant | its contradicts edge with W1 (18% vs 7% top stage) is recorded on W1 itself and reflected in the answer |
| `wiki/sources/2026-01-19-pwc-global-ceo-survey-2026.md` | redundant | 56% no significant financial benefit is recorded on W1 |
| `wiki/sources/2026-04-28-ai-index-report-2025.md` | redundant | reprints the McKinsey survey series (W1) |
| `wiki/sources/2026-04-30-ai-index-report-2026.md` | redundant | reprints W1's 88%/79% and scaling phases |
| `wiki/sources/2026-10-27-catlin-durth-hamalainen-montard-mckinsey-ceo-agenda-agentic-age.md` | redundant | redesign-over-tool-deployment point covered by W1 |
| `wiki/sources/2026-07-08-de-smet-mckinsey-three-horizons-of-ai-transformation.md` | off-facet | transformation horizons, not function status or jobs |
| `wiki/sources/2026-11-16-pralong-mckinsey-strategy-room-gen-ai-outside-in-diligence.md` | off-facet | gen-AI use in M&A diligence |
| `wiki/sources/2026-12-03-mckinsey-global-banking-annual-review-ai-disruption-dividend.md` | off-facet | banking industry economics |
| `wiki/sources/2025-11-24-sadun-wood-worklab-hard-to-become-ai-first-organization.md` | off-facet | becoming AI-first; organisational change in general |
| `wiki/sources/2026-03-28-nguyen-ai-adoption-toe-dynamic-capabilities.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-06-12-argenti-hbr-thrive-alongside-ai-mindset-not-skillset.md` | off-facet | individual mindset advice |
| `wiki/sources/2026-06-18-dumra-mit-smr-dbs-everyone-an-innovator.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-08-16-hill-bloomberg-leaders-ceo-skills-age-of-ai.md` | off-facet | CEO skills |
| `wiki/sources/2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce.md` | redundant | distributed de-skilling figures summarised in W8 |
| `wiki/sources/2024-08-13-schwaeke-new-normal-ai-adoption-smes.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-04-28-anand-wu-genai-playbook.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-04-28-warner-wager-dynamic-capabilities-digital-transformation.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-08-01-bbc-ai-decoded-why-isnt-ai-working-for-your-company.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2025-07-25-albishri-breaking-barriers-genai-adoption.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2025-05-06-accenture-front-runners-guide-scaling-ai.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-05-02-dutt-chatterji-ai-experimentation-to-transformation.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-08-25-lukic-goydan-bcg-so-what-ai-costs-a-fortune.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-10-20-beauchene-bcg-so-what-ai-strategy-more-than-rollout.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/entities/Boston Consulting Group.md` | wrong-granularity | entity catalogue card (publisher); facets need claims and figures |
| `wiki/sources/2025-10-14-cisco-ai-readiness-index-2025.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-07-10-when-ai-becomes-common-organizational-capability-becomes-the-advantage-ep-16.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-09-30-bcg-applied-ai-index-2026.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/entities/MIT Sloan Management Review.md` | wrong-granularity | entity catalogue card (publisher); facets need claims and figures |
| `wiki/sources/2026-05-07-ransbotham-augmented-learners.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |
| `wiki/sources/2026-05-07-kiron-schrage-compound-benefits.md` | below-threshold | graph-only neighbour with low fused score; addresses none of F1-F4 more directly than a USE page |

## 5. Information used

| Anchor | Page | type | effConf | contribution |
|--------|------|------|---------|--------------|
| [W1] | `wiki/sources/2025-11-05-mckinsey-state-of-ai-2025.md` | source | – | F1: breadth vs depth (88% use, 7% fully scaled, 39% EBIT, ~6% high performers), agents per function |
| [W2] | `wiki/sources/2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025.md` | source | – | F1: official Dutch firm adoption 2023-2025 by sector and size |
| [W3] | `wiki/sources/2026-11-04-eurostat-use-of-ai-in-enterprises.md` | source | – | F1: EU baseline, NL position, use by business function, expertise barrier |
| [W4] | `wiki/sources/2026-06-25-raboresearch-ai-it-zakelijke-dienstverlening.md` | source | – | F1/F2: Dutch business-services automation potential by function (accounting 14% of tasks), task- vs firm-level productivity |
| [W5] | `wiki/concepts/ai-employment-effects.md` | concept | 0.95 | F3/F4: Canaries reading, entry-level two ways, alternative causes, Imas scenarios, Budget Lab tracker |
| [W6] | `wiki/concepts/jagged-frontier.md` | concept | 0.95 | F2/discussion: outside-frontier performance drop and false confidence |
| [W7] | `wiki/sources/2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships.md` | source | – | F3: 57% technical potential (not a forecast), archetypes, 72% shared skills |
| [W8] | `wiki/concepts/ai-deskilling.md` | concept | – | F2/discussion: Bastani 17% exam loss, juniors and AI slop, judgment from execution *(gap-expansion)* |
| [W9] | `wiki/sources/2026-12-09-uwv-impact-van-ai-op-beroepen.md` | source | – | F2/F3/F4: Dutch WW, vacancy and employment data by occupation; starters; task shift *(gap-expansion)* |
| [W10] | `wiki/sources/2026-12-01-wef-future-of-jobs-report-2027.md` | source | – | F3/F2/F4: employer expectations to 2032, deployment models, new tasks, skill erosion, NL profile *(gap-expansion)* |
| [W11] | `wiki/sources/2026-10-21-stanford-del-canaries-dashboard.md` | source | – | F4: early-career payroll series by exposure through Sep 2026 *(gap-expansion)* |
| [W12] | `wiki/sources/2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs.md` | source | – | F4/education: tacit curriculum and business-school blueprint (Hanze) *(gap-expansion)* |
| [W13] | `wiki/sources/2026-09-01-cfa-institute-agentic-ai-finance-workflows-governance.md` | source | – | F2: finance workflows, LLM bias mirroring investor bias, trust via evals *(gap-expansion)* |
| [W14] | `wiki/sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services.md` | source | – | F2/F4: shared services 20-30% smaller, pyramid to diamond, continuous controls, entry-level training cycle *(gap-expansion)* |

## 6. Answer-element map

| Anchor | Answer element (claim) | Wiki page(s) | Section / span used |
|--------|------------------------|--------------|---------------------|
| [W1] | 88% regular AI use in >=1 function; 7% of users fully scaled; 39% any EBIT impact; ~6% high performers redesign workflows 2.8x as often | [[sources/2025-11-05-mckinsey-state-of-ai-2025]] | ## TL;DR; ## Key data |
| [W1] | Agents: 23% scaling somewhere, <=10% in any single function | [[sources/2025-11-05-mckinsey-state-of-ai-2025]] | ## TL;DR item 3 |
| [W1] | Other instruments give other top-stage shares (MIT CISR 18% vs 7%) | [[sources/2025-11-05-mckinsey-state-of-ai-2025]] | relationships: contradicts MIT CISR; ## How it connects |
| [W1] | 64% of AI users say AI improved innovation (self-report) | [[sources/2025-11-05-mckinsey-state-of-ai-2025]] | ## Key data |
| [W2] | 33% of Dutch firms (10+) use AI in 2025, 23% in 2024, 14% in 2023; provisional, wider definition | [[sources/2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025]] | ## TL;DR; ## Scope and reliability |
| [W2] | Financial services 59%, specialist business services 55%, 500+ firms 73% | [[sources/2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025]] | ## TL;DR items 3 and 6 |
| [W3] | EU 19.95%; NL 33.21%; use for marketing/sales 34.7% and administration/management 31.1%; expertise barrier 70.9% | [[sources/2026-11-04-eurostat-use-of-ai-in-enterprises]] | ## TL;DR |
| [W4] | 64% of tasks in Dutch business services (partly) automatable; accounting/financial management 14% of tasks; logistics 2% | [[sources/2026-06-25-raboresearch-ai-it-zakelijke-dienstverlening]] | ## Automation potential; ## Where the potential sits, by business function |
| [W4] | Experiments +10% to >50%, firm-level studies near zero | [[sources/2026-06-25-raboresearch-ai-it-zakelijke-dienstverlening]] | ## In het kort; ## The productivity-gain spread |
| [W5] | Imas's three scenarios; 'not about likelihood but timing' | [[concepts/ai-employment-effects]] | ## Three scenarios instead of a forecast |
| [W5] | Budget Lab tracker: not consistent with large-scale disruption to date | [[concepts/ai-employment-effects]] | ## The Budget Lab's tracker |
| [W5] | Brynjolfsson: effect grew from 13% to 16-17%; pyramid to diamond | [[concepts/ai-employment-effects]] | ## The entry-level rung, measured two ways |
| [W5] | WEF-PwC: dire headlines not yet backed; 7x seniorized skills; 81% applied experience vs 34% degrees | [[concepts/ai-employment-effects]] | ## The entry-level rung, measured two ways |
| [W5] | Alternative causes: uncertainty/interest rates, remote work | [[concepts/ai-employment-effects]] | ## Three candidate causes for the entry-level slowdown; ## The Budget Lab's tracker |
| [W6] | Outside the frontier AI users 19 pp less likely correct, yet more confident/coherent | [[concepts/jagged-frontier]] | ## Key claims (Empirical anchor; Subjective coherence) |
| [W7] | 57% of US work hours technically automatable, explicitly not a forecast; adoption takes decades | [[sources/2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships]] | ## TL;DR |
| [W7] | Accountants in agent-centric archetype (30% of workforce); 72% of skills shared | [[sources/2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships]] | ## TL;DR (archetypes table; 72% finding) |
| [W8] | Unrestricted GPT-4 practice: 17% lower exam score without AI; students did not notice | [[concepts/ai-deskilling]] | ## Measured: an exam taken without the tool |
| [W8] | Juniors poor at spotting AI slop without domain expertise; judgment comes from execution | [[concepts/ai-deskilling]] | ## Juniors and seniors as one workforce; ## Cognitive surrender, and junior jobs that changed |
| [W9] | Controllers and financial analysts clearly affected (WW ~240 / ~165, chart values) | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Findings by occupation group |
| [W9] | De Kunners: financial administration to control taken over by AI, mainly at large firms; accountants' signing/advice holds | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Findings by occupation group |
| [W9] | No visible effect for data entry, (financial) administrative, payroll: earlier digitalisation | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## TL;DR item 2; ## Findings by occupation group |
| [W9] | Finance work moves to advice and interpretation; employers want AI use plus specialist knowledge | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Shift of work, and productivity |
| [W9] | Marketing WW more than doubled; junior media planners and marketers hit; customer contact clearly affected | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Findings by occupation group |
| [W9] | Transport planners WW +60%, mixed causes; AI accelerator not cause | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Findings by occupation group; ## TL;DR item 2 |
| [W9] | Juristen WW +80% mixed; advocaten no visible effect | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Findings by occupation group |
| [W9] | No mass layoff wave; 'niet zozeer het verdwijnen van banen, maar het veranderen van beroepen' | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## TL;DR item 3; ## Shift of work |
| [W9] | Starters: no unambiguous evidence in UWV data; trade bodies report junior roles disappearing; Cnossen caveat and study | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Starters and young workers; ## Reception |
| [W10] | AI 19M created / 18M displaced, net +0.4M; gross nearly doubled since 2025 | [[sources/2026-12-01-wef-future-of-jobs-report-2027]] | ## TL;DR item 2; ## 2. Jobs |
| [W10] | Largest decliners include customer service, accountants and auditors, administrative assistants | [[sources/2026-12-01-wef-future-of-jobs-report-2027]] | ## 2. Jobs |
| [W10] | 79% of roles mature AI by 2032: 40% augmentation, 38% automation; bookkeeping/payroll clerks at autonomous end | [[sources/2026-12-01-wef-future-of-jobs-report-2027]] | ## 5. Workforce strategies and AI (Figure 5.11) |
| [W10] | NL: 72% name AI; financial analysts -15%; administrative assistants -26% | [[sources/2026-12-01-wef-future-of-jobs-report-2027]] | ## The Netherlands profile |
| [W10] | 40% of core skills change; AI literacy top; 7 of top 10 non-technical | [[sources/2026-12-01-wef-future-of-jobs-report-2027]] | ## TL;DR item 4; ## 3. Skills |
| [W10] | New task group Assure 28%; skill erosion observed 53% vs mitigated 29% | [[sources/2026-12-01-wef-future-of-jobs-report-2027]] | ## 5. Workforce strategies and AI (new tasks; AI risks) |
| [W10] | 59% restructure jobs, 50% redeploy; only 26% see redesign as main productivity route | [[sources/2026-12-01-wef-future-of-jobs-report-2027]] | ## 5. Workforce strategies and AI |
| [W10] | Early-career talent pool 49%; degrees as skills signal 23% (45% in 2023) | [[sources/2026-12-01-wef-future-of-jobs-report-2027]] | ## 5. Workforce strategies and AI (talent pools; skills assessment) |
| [W11] | Ages 22-25 most-exposed quintile 87.7 vs 106.7-110.1; all-ages gap modest; customer service reps 80.8 | [[sources/2026-10-21-stanford-del-canaries-dashboard]] | ## TL;DR; ## Key data |
| [W11] | Automation share predicts decline, augmentation no clear relationship; correlational, significant from 2024 | [[sources/2026-10-21-stanford-del-canaries-dashboard]] | ## TL;DR items 4 and 6 |
| [W12] | Tacit curriculum lost alongside openings | [[sources/2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs]] | ## TL;DR (The diagnosis) |
| [W12] | Managing with AI module, process assessment, finance three-statement micro-pilot; untested proposals | [[sources/2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs]] | ## Curriculum; ## Assessment; ## What was ingested and source quality |
| [W13] | AI platform above Excel and Bloomberg; skill files without programming | [[sources/2026-09-01-cfa-institute-agentic-ai-finance-workflows-governance]] | ## TL;DR (interface inversion; access claim) |
| [W13] | LLM biases mirror investor biases (loss aversion); delegation does not remove bias; trust via evals | [[sources/2026-09-01-cfa-institute-agentic-ai-finance-workflows-governance]] | ## TL;DR (governance section) |
| [W14] | GBS 20-30% smaller but more productive; pyramid to diamond; agent force | [[sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services]] | ## TL;DR items 2 and 5 |
| [W14] | Continuous controls/audits; expansion into strategic procurement, workforce planning, supply-chain planning | [[sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services]] | ## TL;DR item 3 |
| [W14] | Practitioner estimates without sample or method | [[sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services]] | ## Source quality note |
| [W14] | Adoption failure from fear; people side as big or bigger | [[sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services]] | ## TL;DR item 7 |
| [W14] | Entry-level training cycle shortens; new training mechanisms needed | [[sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services]] | ## TL;DR item 6 |

## 7. Final answer

**Kort antwoord.** De wiki laat een duidelijk patroon zien. Bedrijven gebruiken AI breed, maar hebben het nog weinig diep ingebed. Het werk in bedrijfskundige functies verschuift van uitvoeren naar controleren, interpreteren en adviseren. De druk valt het eerst op uitvoerende instapfuncties in de domeinen waar bedrijfskundigen terechtkomen: finance en control, marketing, klantcontact en shared services. Voor de discussievraag is dat het sterkste argument. AI neemt vooral het routinematige verwerken en rekenen over, dus het werk dat overblijft vraagt dat je kunt beoordelen of de uitkomst klopt.

### 1. Huidige status: breed gebruik, weinig diepte

- **Nederland.** In 2025 gebruikte 33% van de bedrijven met 10 of meer werkzame personen AI, tegen 23% in 2024 en 14% in 2023. Het cijfer voor 2025 is voorlopig en de definitie is verruimd [W2]. In de financiële dienstverlening is dat 59%, in de specialistische zakelijke dienstverlening 55% en bij bedrijven met 500 of meer werkzame personen 73% [W2].
- **EU.** Het EU-gemiddelde is 19,95%; Nederland zit met 33,21% ruim daarboven [W3]. Bedrijven die AI gebruiken, zetten het vooral in voor marketing en verkoop (34,7%) en voor bedrijfsadministratie en management (31,1%). Bedrijven die AI overwogen maar niet gebruiken, noemen gebrek aan expertise als grootste drempel (70,9%) [W3].
- **Wereldwijd** (McKinsey, zelfrapportage door respondenten): 88% gebruikt AI in minstens één bedrijfsfunctie. Van de gebruikers is maar 7% *fully scaled*, 39% ziet enig effect op de EBIT, en de circa 6% *high performers* herontwerpen hun workflows 2,8 keer zo vaak als de rest [W1]. Agents staan aan het begin: 23% schaalt ergens een agentsysteem op, maar in geen enkele functie meer dan 10% [W1]. Andere meetinstrumenten geven voor de hoogste fase andere percentages. De cijfers hangen sterk af van definitie en steekproef [W1].
- **Potentieel in de Nederlandse zakelijke dienstverlening.** Volgens RaboResearch is 64% van de taken (deels) automatiseerbaar. Het grootste deel daarvan zit in boekhouding en financieel beheer: 14% van alle taken [W4]. Experimenten laten productiviteitswinst zien van ongeveer 10% tot ruim 50%. Studies op bedrijfsniveau komen dicht bij nul uit [W4].

### 2. Ontwikkelingen per domein

- **Financiële administratie en control.** UWV ziet in de Nederlandse WW-cijfers controllers en financieel analisten duidelijk geraakt. De WW-index voor financieel analisten staat rond 240, die voor accountants en controllers rond 165, met het grootste deel bij controllers (grafiekwaarden, bij benadering) [W9]. Volgens De Kunners neemt AI het proces van financiële administratie tot control over, vooral bij grote bedrijven. Het tekenen en adviseren door accountants houdt stand [W9]. Bij data-entry, (financieel-)administratief werk en salarisadministratie ziet UWV *geen* zichtbaar effect: eerdere digitalisering had dat werk al grotendeels weggehaald [W9]. Het werk in finance verschuift naar advies en interpretatie [W9].
- **Finance in de praktijk.** Bij beleggingsanalisten wordt het AI-platform de laag die boven Excel en de Bloomberg-terminal ligt. Workflows worden vastgelegd in *skill*-bestanden waarvoor geen programmeerkennis nodig is [W13]. Tegelijk spiegelen taalmodellen de bekende beleggersbiases, zoals verliesaversie. Delegeren aan AI haalt de bias dus niet weg. Vertrouwen moet worden opgebouwd met evaluaties over veel taken [W13].
- **Shared services (finance, inkoop, HR).** McKinsey-partners verwachten dat GBS-organisaties 20 tot 30% kleiner worden, maar veel productiever. Ze beschrijven een verschuiving van piramide naar diamant: minder transactioneel werk, meer analyse en oordeel, en nieuwe mensen die de *agent force* aansturen [W14]. Interne controles en audits kunnen continu draaien in plaats van steekproefsgewijs. GBS schuift op naar strategische inkoop, strategische personeelsplanning en supply-chainplanning [W14]. Dit zijn schattingen van adviseurs, zonder steekproef of methode [W14].
- **Commercie en klantcontact.** Klantcontactmedewerkers en reclame- en marketingspecialisten zijn in Nederland duidelijk geraakt. De WW bij marketing is sinds eind 2022 meer dan verdubbeld. De beroepsorganisatie noemt junior-mediaplanners en marketeers als eersten [W9].
- **Supply chain.** Bij transportplanners steeg de WW met 60%, maar UWV wijst ook op consolidatie, dieselprijzen en stagnerende productiviteit. AI is daar *"eerder een versneller dan een veroorzaker"* [W9]. In de zakelijke dienstverlening zit maar 2% van de automatiseerbare taken in logistiek [W4].
- **Juridisch.** Bij juristen (niet-advocaten) steeg de WW met 80%, met gemengde oorzaken. Bij advocaten ziet UWV geen zichtbaar effect [W9].
- **Kwaliteit, risico en HRM.** Werkgevers beschrijven nieuwe AI-taken in vier groepen. 28% valt onder *Assure*: output controleren en corrigeren, AI-gebruik auditen en besturen [W10]. 53% van de werkgevers ziet het risico dat vaardigheden afkalven, maar maar 29% doet er iets aan [W10]. 59% wil banen herstructureren en 50% wil medewerkers van krimpende naar groeiende rollen verplaatsen. Slechts 26% ziet het herontwerpen van structuren en workflows als belangrijkste route naar productiviteit [W10].
- **Verandermanagement.** In een McKinsey-voorbeeld mislukte een technisch sterke AI-toepassing voor klantorderbeheer op adoptie, omdat het salesteam bang was. De les van de partners: de mensenkant is even groot als de technologie, of groter [W14].
- **Waar de wiki dun is.** Over projectmanagement, innovatieprocessen en fiscale processen als functie bevat de wiki geen specifiek onderzoek. Wat er over innovatie is, is zelfrapportage: 64% van de AI-gebruikers zegt dat AI de innovatie verbeterde [W1].

### 3. Projecties en scenario's

- **Wat werkgevers tot 2032 verwachten (WEF, *Future of Jobs Report 2027*).** Generatieve en agentic AI levert 19 miljoen banen op en verdringt er 18 miljoen: netto +0,4 miljoen. De bruto omvang is sinds 2025 bijna verdubbeld [W10]. Bij de grootste dalers staan klantenservicemedewerkers, accountants en auditors en administratief assistenten [W10]. Werkgevers verwachten in 2032 in 79% van de rollen volwassen AI-inzet: 40% als ondersteuning onder menselijk toezicht, 38% als autonomere automatisering. Groeiende rollen neigen naar ondersteuning, krimpende naar automatisering. Boekhoud-, administratie- en salarismedewerkers noemt het rapport als voorbeeld van de meest autonome kant [W10]. In Nederland noemt 72% van de werkgevers AI als transformerende trend (wereldwijd 60%). Zij verwachten financieel analisten −15% (wereldwijd 0%) en administratief assistenten −26% [W10]. 40% van de kernvaardigheden verandert. AI-geletterdheid staat bovenaan, maar zeven van de tien belangrijkste vaardigheden zijn niet-technisch [W10].
- **Technisch potentieel is geen prognose.** McKinsey Global Institute rekent 57% van de Amerikaanse werkuren als technisch automatiseerbaar, maar noemt dat uitdrukkelijk geen voorspelling van banenverlies: adoptie duurt decennia [W7]. Accountants vallen in het archetype *agent-centric* (30% van de beroepsbevolking), waar het loonvoordeel onder druk staat [W7]. 72% van de huidige vaardigheden blijft nodig, maar wordt anders gebruikt [W7].
- **Drie scenario's.** Econoom Alex Imas (Google DeepMind) onderscheidt een mild scenario (beroepen blijven, taken veranderen), een gematigd scenario (beroepen verdwijnen, nieuwe banen vragen veel meer opleiding) en een transformatief scenario (arbeid raakt los van productie). Zijn punt: *"I don't think it's about likelihood. I think it's about timing."* [W5]
- **Wat op korte termijn het meest waarschijnlijk is.** De gemeten cijfers passen bij het milde scenario, met scherpe randen. UWV ziet geen massale ontslaggolf, wel taakverschuiving binnen beroepen: *"niet zozeer het verdwijnen van banen, maar het veranderen van beroepen"* [W9]. De tracker van The Budget Lab at Yale ziet tot nu toe geen grootschalige verstoring [W5]. Tegelijk zijn de effecten geconcentreerd in blootgestelde beroepen en bij starters (zie 4). Voor uitvoerend administratief en financieel werk is het gematigde scenario niet uitgesloten: juist daar verwachten werkgevers de meest autonome inzet [W10].

### 4. Perspectief voor entry-level banen

- **VS, salarisadministratiedata.** Werknemers van 22 tot 25 jaar in het meest AI-blootgestelde vijfde van de beroepen staan op 87,7 (november 2022 = 100), tegen 106,7 tot 110,1 in de minst blootgestelde groepen. Over alle leeftijden is het verschil klein [W11]. Klantenservicemedewerkers van 22 tot 25 staan op 80,8 [W11]. Beroepen waarin AI vooral automatiseert, laten daling zien; bij beroepen waarin AI vooral ondersteunt, is er geen duidelijk verband. Het dashboard noemt dit correlatie, significant vanaf 2024 [W11]. Brynjolfsson ziet het effect groeien van 13% naar 16 à 17%: *"the pyramid… is becoming more of a diamond, and that base isn't there any more"* [W5].
- **Tegengeluid.** Werkgeversonderzoek van WEF en PwC vindt de somberste krantenkoppen nog niet onderbouwd. Wel vragen werkgevers bij instap zeven keer zoveel *seniorized* vaardigheden, en 81% geeft voorrang aan praktijkervaring tegen 34% aan diploma's [W5]. Voor de instapdip zijn ook andere verklaringen: onzekerheid en rente, en minder leren op de werkvloer door thuiswerken [W5].
- **Nederland.** UWV vindt in de eigen cijfers *"geen eenduidig bewijs"* dat jongeren harder geraakt worden. Beroepsorganisaties in finance (instapfuncties in control en analyse), marketing, creatieve beroepen en ICT melden wel dat juniorfuncties verdwijnen [W9]. RUG-onderzoeker Femke Cnossen wijst erop dat WW-cijfers jongeren die nog geen eerste baan hebben niet laten zien. Haar eigen onderzoek onder afgestudeerden vond geen grote effecten, behalve bij marketing, sales en bedrijfseconomie; NOS geeft geen bron voor dat onderzoek [W9].
- **Werkgevers.** Starters zijn de talentgroep die werkgevers het vaakst belangrijker vinden worden (49%). Diploma's als bewijs van vaardigheden dalen naar 23% van de werkgevers (2023: 45%) [W10]. In shared services wordt de leertijd voor juniors korter en zijn nieuwe manieren van opleiden nodig [W14].
- **Wat het onderwijs kan doen.** Liu, Wang en Wijma (Hanzehogeschool) zien naast minder vacatures een tweede verlies: het *tacit curriculum*, de micro-beslissingen zoals wanneer je een getal vertrouwt en hoe je met onduidelijkheid omgaat [W12]. Ze stellen een verplichte eerstejaarsmodule *Managing with AI* voor, toetsing van het proces (verificatielogs, een *error budget*) en in finance een pilot waarin studenten delen van een driestatenmodel automatiseren en daarna de scenario's verdedigen [W12]. Het zijn voorstellen die niet getest zijn [W12].

### 5. Wat dit zegt over de discussievraag

- **Je kunt niet controleren wat je niet begrijpt.** In een experiment met 758 BCG-consultants presteerden mensen met AI bij taken buiten wat AI goed kan 19 procentpunt slechter dan zonder AI, terwijl hun antwoorden overtuigender oogden [W6].
- **Leren met AI als kruk.** Leerlingen die met een onbeperkte GPT-4 oefenden, scoorden 17% lager op een toets zonder AI en merkten zelf niet dat ze minder hadden geleerd [W8]. Juniors herkennen slechte AI-output minder goed, omdat ze de domeinkennis missen. Oordeel ontstaat door het werk zelf te doen [W8].
- **De arbeidsmarkt vraagt de combinatie.** Werkgevers zoeken mensen die AI kunnen gebruiken én specialistische kennis hebben [W9]. Nieuw werk zit in controleren, corrigeren en auditen [W10]. AI-uitkomsten in finance dragen menselijke biases mee [W13].
- **De paradox voor studenten.** De taken die AI overneemt, zoals boekhoudkundige verwerking en eerste analyses, zijn de taken waarop starters vroeger het vak leerden [W12, W14]. De bronnen samen wijzen erop dat wie alleen de routine beheerst met AI concurreert, en dat wie de logica begrijpt AI kan sturen en controleren [W9, W10].

## 8. Trace artifact

Machine-readable provenance: [`2026-12-13-ai-bedrijfskunde-status-scenarios-entry-level-query-trace.json`](2026-12-13-ai-bedrijfskunde-status-scenarios-entry-level-query-trace.json)
