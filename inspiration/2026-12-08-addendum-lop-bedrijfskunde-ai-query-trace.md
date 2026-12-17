---
type: query-trace
question: "Conceptaddendum LOP Bedrijfskunde AI (nov 2026): balans AI-geletterdheid/brede vermogens, scherpte bekwaamheden, bruikbaarheid bijlage, aannames vs praktijk"
date: 2026-12-08
language: nl
trace: "2026-12-08-addendum-lop-bedrijfskunde-ai-query-trace.json"
pages_used: 12
pages_ignored: 156
---

# Query trace — conceptaddendum LOP Bedrijfskunde: AI en toekomstbestendig handelen

## 1. Question

- **Original:** Zie bijlage Kun je de volgende vragen beantwoorden op basis van wat je in de ai-wiki aan relevante informatie hierover vind: 1. Is de balans tussen AI-geletterdheid en bredere, toekomstbestendige bedrijfskundige vermogens juist? 2. Zijn de bekwaamheden van docent en startbekwame professional voldoende scherp, herkenbaar en passend bij het niveau van een landelijk opleidingsprofiel? 3. Helpt de bijlage om het gesprek over onderwijs, toetsing en professionalisering concreet te maken? Welke praktijkopgaven ontbreken of verdienen aanscherping? 4. Komen de aannames en visies in de addendum overeen met wat er in de praktijk gebeurt en wordt gedacht?
- **Attachment:** *Conceptaddendum AI en toekomstbestendig bedrijfskundig handelen*, aanvulling op het LOP Bedrijfskunde (2024), conceptversie november 2026 (4 pagina's tekst + bijlage-tabel). Gelezen uit het bericht van de gebruiker; geen wikipagina.
- **Restated:** Wat zegt de ai-wiki over de inhoudelijke houdbaarheid van het Conceptaddendum 'AI en toekomstbestendig bedrijfskundig handelen' (LOP Bedrijfskunde, nov 2026): de balans tussen AI-geletterdheid en duurzame vermogens, de scherpte van de bekwaamheden, de bruikbaarheid en volledigheid van de praktijkopgaven, en de juistheid van de aannames over werk en organisaties?
- **Facets:** 1) Balans: AI-geletterdheid tegenover duurzame vermogens (oordeel, kritisch denken, blijven leren) in onderzoek en werkgeverspraktijk 2) Scherpte en niveau: meetbaarheid van de bekwaamheden, ontbrekende bekwaamheden (delegeren aan agenten), docentprofessionalisering 3) Bijlage: welke praktijkopgaven en toetsvormen het bewijs steunt, welke ontbreken of aanscherping verdienen 4) Aannames vs. praktijk: entry-level banen, managementrollen, AI-agenten/adoptie, menselijk oordeel, oefenen met en zonder AI

## 2. Paths explored

Retrieval: `node scripts/wiki-retrieve.mjs --json -n 12 "<query>"`, vier keer (hops 1, k_rrf 60, graph_w 0.5, fusion rrf). Graph available in every run. Ledgers samengevoegd per slug (hoogste fused score).

| Run | Query | qmd hits | candidates |
|---|---|---|---|
| M | AI-geletterdheid en toekomstbestendige bedrijfskundige vermogens in het hoger onderwijs: bekwaamheden van docent en startbekwame professional, toetsing en professionalisering, aannames over entry-level banen en praktijk | 11 | 87 |
| F1 | AI literacy versus durable skills: critical thinking, judgement, ethical reasoning, learning to learn, expert generalist, deskilling of students | 10 | 56 |
| F2 | education and assessment with generative AI: students learning with and without AI, tutors, oral exams, process evidence, teacher professional development | 11 | 53 |
| F3 | new graduate work in practice: managing AI agents, delegation, verification, AI governance, management roles and decision rights in organisations | 10 | 100 |

Na samenvoegen: **168 unieke kandidaten**, waarvan 28 minstens één keer qmd-hit.

**qmd hits** (relevance stream)

| Page | type | qmd rank (run) | fused | verdict |
|------|------|----------------|-------|---------|
| `wiki/concepts/durable-skills.md` | concept | 1 (F1), 6 (F2), 4 (F3) | 0.964 | **USE W1** |
| `wiki/concepts/agent-oversight-and-delegation.md` | concept | 1 (F3) | 0.964 | **USE W4** |
| `wiki/concepts/ai-deskilling.md` | concept | 3 (M), 3 (F1), 3 (F2), 5 (F3) | 0.949 | **USE W2** |
| `wiki/concepts/ai-employment-effects.md` | concept | 2 (F1) | 0.948 | **USE W3** |
| `wiki/sources/2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs.md` | source | 1 (M), 4 (F2), 2 (F3) | 0.940 | **USE W7** |
| `wiki/sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning.md` | source | 10 (M), 2 (F2) | 0.925 | **USE W8** |
| `wiki/sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark.md` | source | 5 (M), 10 (F1), 5 (F2) | 0.882 | **USE W12** |
| `wiki/sources/2026-05-07-globerson-et-al-scalable-measurement-durable-skills.md` | source | 5 (F1), 11 (F2) | 0.882 | **USE W10** |
| `wiki/sources/2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy.md` | source | 6 (F1) | 0.869 | **USE W9** |
| `wiki/concepts/enterprise-ai-adoption.md` | concept | 9 (M), 9 (F3) | 0.866 | **USE W5** |
| `wiki/sources/2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents.md` | source | 7 (F3) | 0.856 | **USE W11** |
| `wiki/concepts/automation-vs-augmentation.md` | concept | 1 (F2) | 0.964 | IGNORE |
| `wiki/sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era.md` | source | 2 (M) | 0.925 | IGNORE |
| `wiki/sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026.md` | source | 4 (M) | 0.896 | IGNORE |
| `wiki/sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai.md` | source | 4 (F1) | 0.896 | IGNORE |
| `wiki/concepts/ai-benchmarks.md` | concept | 7 (F1) | 0.877 | IGNORE |
| `wiki/sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026.md` | source | 6 (M) | 0.869 | IGNORE |
| `wiki/concepts/ai-agents.md` | concept | 8 (F3) | 0.864 | IGNORE |
| `wiki/concepts/agent-fleet-management.md` | concept | 3 (F3) | 0.859 | IGNORE |
| `wiki/sources/2025-04-26-wang-aideation-human-ai-collaborative-ideation-concept-designers.md` | source | 7 (F2) | 0.856 | IGNORE |
| `wiki/sources/2026-05-07-ransbotham-augmented-learners.md` | source | 8 (M), 8 (F1) | 0.843 | IGNORE |
| `wiki/sources/2026-05-11-blank-mit-6s191-three-laws-of-ai.md` | source | 8 (F2) | 0.843 | IGNORE |
| `wiki/concepts/agent-harness.md` | concept | 10 (F3) | 0.840 | IGNORE |
| `wiki/sources/2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork.md` | source | 9 (F1), 10 (F2) | 0.831 | IGNORE |
| `wiki/sources/2026-06-01-lf-state-of-tech-talent-europe-2026.md` | source | 7 (M) | 0.819 | IGNORE |
| `wiki/sources/2026-11-29-ft-working-it-plan-for-a-job-that-doesnt-exist.md` | source | 11 (M) | 0.808 | IGNORE |
| `wiki/entities/IMDA.md` | entity | 6 (F3) | 0.800 | IGNORE |
| `wiki/syntheses/organizational-frameworks-for-ai-adoption.md` | synthesis | 9 (F2) | 0.797 | IGNORE |

**graph neighbours** (`--hops 1`, typed-edge stream)

| Page | reached via | hops | fused | verdict |
|------|-------------|------|-------|---------|
| `wiki/concepts/expert-generalist.md` | concepts/durable-skills --supports--> | 1 | 0.482 | **USE W6** |
| `wiki/concepts/agentic-pull-requests.md` | concepts/agent-oversight-and-delegation --uses--> | 1 | 0.482 | IGNORE |
| `wiki/concepts/responsible-ai.md` | concepts/agent-oversight-and-delegation --part-of--> | 1 | 0.474 | IGNORE |
| `wiki/concepts/ai-coding-productivity-evidence.md` | concepts/automation-vs-augmentation --part-of--> | 1 | 0.472 | IGNORE |
| `wiki/sources/2026-04-28-brynjolfsson-canaries-coal-mine.md` | sources/2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs --depends-on--> | 1 | 0.470 | IGNORE |
| `wiki/sources/2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce.md` | sources/2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs --supports--> | 1 | 0.462 | IGNORE |
| `wiki/sources/2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs.md` | concepts/durable-skills --supports--> | 1 | 0.462 | IGNORE |
| `wiki/concepts/reward-hacking.md` | concepts/agent-oversight-and-delegation --depends-on--> | 1 | 0.457 | IGNORE |
| `wiki/sources/2026-04-03-bcg-emerson-kropp-ai-will-reshape-more-jobs-than-it-replaces.md` | sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports--> | 1 | 0.455 | IGNORE |
| `wiki/sources/2026-04-25-masad-replit-ceo-only-two-jobs-left.md` | concepts/durable-skills --supports--> | 1 | 0.455 | IGNORE |
| `wiki/concepts/jagged-frontier.md` | concepts/automation-vs-augmentation --supports--> | 1 | 0.452 | IGNORE |
| `wiki/sources/2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity.md` | sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --contradicts--> | 1 | 0.448 | IGNORE |
| `wiki/sources/2026-05-06-mit-ocw-future-of-mit-open-education.md` | concepts/durable-skills --supports--> | 1 | 0.448 | IGNORE |
| `wiki/concepts/micro-productivity-trap.md` | concepts/automation-vs-augmentation --contradicts--> | 1 | 0.445 | IGNORE |
| `wiki/sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services.md` | sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports--> | 1 | 0.441 | IGNORE |
| `wiki/sources/2026-05-07-singhal-stanford-cs153-product-management-in-ai-era.md` | concepts/durable-skills --supports--> | 1 | 0.441 | IGNORE |
| `wiki/concepts/agentic-engineering.md` | concepts/agent-fleet-management --part-of--> | 1 | 0.439 | IGNORE |
| `wiki/sources/2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai.md` | sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --contradicts--> | 1 | 0.434 | IGNORE |
| `wiki/concepts/multi-agent-failure-modes.md` | concepts/agent-fleet-management --contradicts--> | 1 | 0.432 | IGNORE |
| `wiki/sources/2026-10-01-dw-news-estonia-young-people-entry-level-jobs.md` | sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports--> | 1 | 0.428 | IGNORE |
| `wiki/sources/2026-11-04-stanford-hai-confronting-our-ai-future-business-of-ai.md` | sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports--> | 1 | 0.422 | IGNORE |
| `wiki/sources/2026-11-19-raimondo-holcomb-harvard-iop-managing-unemployment-ai-economy.md` | sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports--> | 1 | 0.416 | IGNORE |
| `wiki/sources/2026-03-20-huggingface-agentic-evaluations-workshop.md` | concepts/automation-vs-augmentation --supports--> | 1 | 0.416 | IGNORE |
| `wiki/sources/2026-12-02-argenti-arthur-goldman-sachs-exchanges-ai-workplace.md` | sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports--> | 1 | 0.410 | IGNORE |
| `wiki/concepts/ai-washing.md` | concepts/ai-employment-effects --part-of--> | 1 | 0.406 | IGNORE |
| `wiki/sources/2026-03-25-russell-bradley-mgi-race-takes-off-next-big-arenas.md` | concepts/ai-employment-effects --supports--> | 1 | 0.404 | IGNORE |
| `wiki/sources/2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity.md` | sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning --supports--> | 1 | 0.404 | IGNORE |
| `wiki/sources/2026-04-28-reitz-higgins-spacious-thinking.md` | sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports--> | 1 | 0.398 | IGNORE |
| `wiki/sources/2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work.md` | sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning --contradicts--> | 1 | 0.393 | IGNORE |
| `wiki/sources/2026-02-09-sternfels-mckinsey-survive-ai-and-reinvent-consulting.md` | sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports--> | 1 | 0.393 | IGNORE |
| `wiki/sources/2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer.md` | sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning --supports--> | 1 | 0.390 | IGNORE |
| `wiki/sources/2026-04-28-dellacqua-jagged-technological-frontier.md` | sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning --supports--> | 1 | 0.387 | IGNORE |
| `wiki/sources/2026-05-13-jha-emergent-democratizing-app-building-with-claude.md` | concepts/automation-vs-augmentation --supports--> | 1 | 0.383 | IGNORE |
| `wiki/syntheses/ai-worker-maturity-levels.md` | concepts/durable-skills --supports--> | 1 | 0.383 | IGNORE |
| `wiki/sources/2026-06-16-mollick-simon-sinek-ai-skills-experience-edge.md` | sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning --supports--> | 1 | 0.382 | IGNORE |
| `wiki/sources/2026-02-09-hubspot-customer-success-with-claude.md` | concepts/automation-vs-augmentation --supports--> | 1 | 0.382 | IGNORE |
| `wiki/sources/2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart.md` | sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning --supports--> | 1 | 0.377 | IGNORE |
| `wiki/sources/2026-05-02-dutt-chatterji-ai-experimentation-to-transformation.md` | sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports--> | 1 | 0.377 | IGNORE |
| `wiki/sources/2026-02-18-lyft-customer-support-with-claude.md` | concepts/automation-vs-augmentation --supports--> | 1 | 0.377 | IGNORE |
| `wiki/sources/2025-05-06-ibm-ceo-study-2025.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports--> | 1 | 0.372 | IGNORE |
| `wiki/sources/2026-05-02-schoening-lennys-podcast-cultivating-agency-ai-era.md` | sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports--> | 1 | 0.372 | IGNORE |
| `wiki/sources/2025-11-24-sadun-wood-worklab-hard-to-become-ai-first-organization.md` | sources/2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents --supports--> | 1 | 0.368 | IGNORE |
| `wiki/sources/2026-10-26-rendtorff-smith-chin-bcg-creating-ai-value-adoption.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports--> | 1 | 0.363 | IGNORE |
| `wiki/sources/2026-06-29-raman-wood-worklab-job-titles-dont-matter-2026.md` | sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports--> | 1 | 0.363 | IGNORE |
| `wiki/sources/2026-05-21-allen-aws-london-exec-forum-agentic-team-structures.md` | sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports--> | 1 | 0.360 | IGNORE |
| `wiki/sources/2026-09-24-kpmg-ai-pulse-q3-2026.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --contradicts--> | 1 | 0.358 | IGNORE |
| `wiki/concepts/agent-development-lifecycle.md` | concepts/ai-agents --part-of--> | 1 | 0.358 | IGNORE |
| `wiki/sources/2026-11-24-price-mckinsey-talks-talent-employees-more-ready-for-ai.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports--> | 1 | 0.354 | IGNORE |
| `wiki/sources/2025-07-02-joshi-venkatraman-fowler-expert-generalists.md` | sources/2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy --supports--> | 1 | 0.354 | IGNORE |
| `wiki/sources/2026-09-03-hbs-ai-institute-think-youre-a-good-leader-try-leading-an-ai-team.md` | sources/2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents --depends-on--> | 1 | 0.354 | IGNORE |
| `wiki/sources/2026-01-20-yuan-aseri-ramasubbu-backfiring-ai-deployment-workplace.md` | sources/2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy --contradicts--> | 1 | 0.350 | IGNORE |
| `wiki/concepts/foundation-models.md` | concepts/ai-benchmarks --uses--> | 1 | 0.350 | IGNORE |
| `wiki/sources/2026-04-28-carroll-sorensen-strategy-analogy.md` | sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --supports--> | 1 | 0.345 | IGNORE |
| `wiki/sources/2026-08-06-garry-tan-own-your-intelligence.md` | sources/2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy --supports--> | 1 | 0.345 | IGNORE |
| `wiki/entities/Deloitte.md` | sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --published-by--> | 1 | 0.342 | IGNORE |
| `wiki/sources/2024-12-01-csaszar-ketkar-kim-ai-strategic-decision-making.md` | sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --supports--> | 1 | 0.339 | IGNORE |
| `wiki/sources/2026-04-30-ai-index-report-2026.md` | sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --contradicts--> | 1 | 0.337 | IGNORE |
| `wiki/concepts/generative-ai.md` | concepts/ai-agents --instance-of--> | 1 | 0.336 | IGNORE |
| `wiki/concepts/react-reasoning-acting.md` | concepts/ai-agents --uses--> | 1 | 0.335 | IGNORE |
| `wiki/sources/2026-09-30-demaree-onebrief-ai-military-planning.md` | sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --supports--> | 1 | 0.333 | IGNORE |
| `wiki/sources/2026-10-28-williams-harvard-first-proof-ai-math.md` | sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --supports--> | 1 | 0.330 | IGNORE |
| `wiki/sources/2025-12-11-deloitte-2026-global-health-care-outlook.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> | 1 | 0.326 | IGNORE |
| `wiki/concepts/agentic-web.md` | concepts/ai-agents --depends-on--> | 1 | 0.326 | IGNORE |
| `wiki/sources/2026-03-09-rivm-monitor-digitale-zorg-2025.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> | 1 | 0.322 | IGNORE |
| `wiki/concepts/small-language-models.md` | concepts/ai-benchmarks --supports--> | 1 | 0.321 | IGNORE |
| `wiki/sources/2025-05-05-poon-jamia-health-system-ai-adoption.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> | 1 | 0.319 | IGNORE |
| `wiki/entities/MIT Sloan Management Review.md` | sources/2026-05-07-ransbotham-augmented-learners --published-by--> | 1 | 0.319 | IGNORE |
| `wiki/concepts/graph-engineering.md` | concepts/agent-fleet-management --contradicts--> | 1 | 0.319 | IGNORE |
| `wiki/sources/2026-05-12-techlatest-hacker-search-engines-osint-tools-2026.md` | concepts/ai-agents --uses--> | 1 | 0.319 | IGNORE |
| `wiki/concepts/ai-in-health-care.md` | concepts/enterprise-ai-adoption --instance-of--> | 1 | 0.317 | IGNORE |
| `wiki/sources/2025-07-15-european-commission-ai-deployment-healthcare-final-report.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> | 1 | 0.315 | IGNORE |
| `wiki/sources/2026-04-09-dinakaran-yc-luminai-automating-americas-biggest-hospitals.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> | 1 | 0.312 | IGNORE |
| `wiki/sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise.md` | sources/2026-05-07-ransbotham-augmented-learners --supports--> | 1 | 0.312 | IGNORE |
| `wiki/concepts/industry-4-0.md` | concepts/ai-agents --uses--> | 1 | 0.310 | IGNORE |
| `wiki/sources/2026-04-28-mit-sloan-ai-maturity.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> | 1 | 0.308 | IGNORE |
| `wiki/sources/2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care.md` | sources/2026-05-07-ransbotham-augmented-learners --supports--> | 1 | 0.308 | IGNORE |
| `wiki/entities/David Kiron.md` | sources/2026-05-07-ransbotham-augmented-learners --authored-by--> | 1 | 0.306 | IGNORE |
| `wiki/sources/2026-10-07-from-conversations-to-an-executive-learning-architecture-ep-22.md` | sources/2026-05-07-ransbotham-augmented-learners --supports--> | 1 | 0.305 | IGNORE |
| `wiki/concepts/dynamic-capabilities.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.303 | IGNORE |
| `wiki/sources/2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs.md` | sources/2026-06-01-lf-state-of-tech-talent-europe-2026 --supports--> | 1 | 0.302 | IGNORE |
| `wiki/concepts/ai-sovereignty.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.302 | IGNORE |
| `wiki/entities/Berkeley Function Calling Leaderboard.md` | concepts/ai-benchmarks --uses--> | 1 | 0.302 | IGNORE |
| `wiki/entities/Sam Ransbotham.md` | sources/2026-05-07-ransbotham-augmented-learners --authored-by--> | 1 | 0.300 | IGNORE |
| `wiki/sources/2026-02-27-cui-demirer-generative-ai-high-skilled-work-three-field-experiments.md` | sources/2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork --supports--> | 1 | 0.296 | IGNORE |
| `wiki/concepts/industrial-ai-agents.md` | concepts/ai-agents --instance-of--> | 1 | 0.296 | IGNORE |
| `wiki/sources/2026-05-01-lf-state-of-tech-talent-global-2026.md` | sources/2026-06-01-lf-state-of-tech-talent-europe-2026 --supports--> | 1 | 0.292 | IGNORE |
| `wiki/sources/2026-09-18-bodnar-flanagan-hubspot-unbound-ai-broke-marketing-playbook.md` | sources/2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork --supports--> | 1 | 0.287 | IGNORE |
| `wiki/sources/2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai.md` | sources/2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork --supports--> | 1 | 0.284 | IGNORE |
| `wiki/concepts/open-source-ai.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.280 | IGNORE |
| `wiki/concepts/ai-knowledge-hiding.md` | concepts/enterprise-ai-adoption --instance-of--> | 1 | 0.279 | IGNORE |
| `wiki/concepts/technology-adoption-theories.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.274 | IGNORE |
| `wiki/concepts/answer-engine-optimization.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.273 | IGNORE |
| `wiki/sources/2026-04-24-hu-yc-how-to-build-a-company-with-ai-from-the-ground-up.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.270 | IGNORE |
| `wiki/concepts/systems-thinking.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.270 | IGNORE |
| `wiki/sources/2026-05-11-ognibeni-ai-agents-cool-demos-vs-real-revenue-china.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.268 | IGNORE |
| `wiki/syntheses/dynamic-capabilities-and-the-frontier-firm.md` | syntheses/organizational-frameworks-for-ai-adoption --supports--> | 1 | 0.268 | IGNORE |
| `wiki/concepts/document-intelligence.md` | concepts/enterprise-ai-adoption --part-of--> | 1 | 0.267 | IGNORE |
| `wiki/sources/2026-05-12-mgi-virtual-event-race-takes-off-next-big-arenas.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.265 | IGNORE |
| `wiki/concepts/strategic-foresight.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.264 | IGNORE |
| `wiki/sources/2026-05-14-price-dfi-retail-asia-reinventing-how-it-sells.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.261 | IGNORE |
| `wiki/concepts/knowledge-graphs.md` | concepts/agent-harness --part-of--> | 1 | 0.260 | IGNORE |
| `wiki/concepts/founder-led-sales.md` | concepts/enterprise-ai-adoption --supports--> | 1 | 0.252 | IGNORE |
| `wiki/concepts/llm-wiki.md` | concepts/agent-harness --part-of--> | 1 | 0.247 | IGNORE |
| `wiki/entities/Claude Code.md` | concepts/agent-harness --instance-of--> | 1 | 0.245 | IGNORE |
| `wiki/concepts/software-3.0.md` | concepts/agent-harness --depends-on--> | 1 | 0.234 | IGNORE |
| `wiki/entities/Antigravity.md` | concepts/agent-harness --instance-of--> | 1 | 0.232 | IGNORE |
| `wiki/sources/2024-12-19-anthropic-building-effective-agents.md` | concepts/agent-harness --uses--> | 1 | 0.229 | IGNORE |
| `wiki/sources/2025-05-06-jassy-amazon-agility-ai-strategy-changing-role-of-managers.md` | concepts/agent-harness --supports--> | 1 | 0.228 | IGNORE |
| `wiki/syntheses/harness-thinning-what-persists.md` | syntheses/organizational-frameworks-for-ai-adoption --supports--> | 1 | 0.227 | IGNORE |
| `wiki/entities/Cursor.md` | concepts/agent-harness --instance-of--> | 1 | 0.227 | IGNORE |
| `wiki/sources/2025-06-27-guthrie-braintrust-evals-101-ai-engineer-worlds-fair.md` | concepts/agent-harness --supports--> | 1 | 0.226 | IGNORE |
| `wiki/concepts/spec-driven-development.md` | concepts/agent-harness --uses--> | 1 | 0.224 | IGNORE |
| `wiki/sources/2025-07-31-wang-agentspec-runtime-enforcement-llm-agents.md` | concepts/agent-harness --uses--> | 1 | 0.224 | IGNORE |
| `wiki/entities/Langfuse.md` | concepts/agent-harness --part-of--> | 1 | 0.222 | IGNORE |
| `wiki/sources/2025-09-28-husain-ai-evaluations-clearly-explained-50-min.md` | concepts/agent-harness --supports--> | 1 | 0.222 | IGNORE |
| `wiki/entities/LiteLLM.md` | concepts/agent-harness --part-of--> | 1 | 0.221 | IGNORE |
| `wiki/sources/2025-11-26-anthropic-effective-harnesses-long-running-agents.md` | concepts/agent-harness --uses--> | 1 | 0.221 | IGNORE |
| `wiki/sources/2026-02-17-langchain-improving-deep-agents-harness-engineering.md` | concepts/agent-harness --uses--> | 1 | 0.219 | IGNORE |
| `wiki/entities/Agent Development Kit.md` | concepts/agent-harness --instance-of--> | 1 | 0.217 | IGNORE |
| `wiki/sources/2026-03-05-lou-deepmind-autoharness-code-harness-synthesis.md` | concepts/agent-harness --uses--> | 1 | 0.217 | IGNORE |
| `wiki/sources/2026-03-10-trivedy-langchain-anatomy-of-an-agent-harness.md` | concepts/agent-harness --uses--> | 1 | 0.216 | IGNORE |
| `wiki/sources/2026-11-21-dw-news-which-jobs-are-still-safe-from-ai.md` | sources/2026-11-29-ft-working-it-plan-for-a-job-that-doesnt-exist --supports--> | 1 | 0.212 | IGNORE |
| `wiki/sources/2026-03-26-pan-natural-language-agent-harnesses.md` | concepts/agent-harness --uses--> | 1 | 0.212 | IGNORE |
| `wiki/sources/2026-12-03-imas-deepmind-podcast-ai-jobs-future-of-economy.md` | sources/2026-11-29-ft-working-it-plan-for-a-job-that-doesnt-exist --supports--> | 1 | 0.211 | IGNORE |
| `wiki/sources/2026-03-30-lee-meta-harness-end-to-end-optimization.md` | concepts/agent-harness --uses--> | 1 | 0.211 | IGNORE |
| `wiki/sources/2026-04-09-oceanbase-ex-brain-knowledge-base-that-thinks.md` | concepts/agent-harness --supports--> | 1 | 0.209 | IGNORE |
| `wiki/sources/2026-04-16-raju-rag-isnt-dead-karpathys-llm-wiki-explained.md` | concepts/agent-harness --supports--> | 1 | 0.208 | IGNORE |
| `wiki/entities/Devin.md` | concepts/agent-harness --instance-of--> | 1 | 0.207 | IGNORE |
| `wiki/sources/2026-04-23-tan-yc-how-to-make-claude-code-your-ai-engineering-team-gstack.md` | concepts/agent-harness --supports--> | 1 | 0.206 | IGNORE |
| `wiki/sources/2026-04-27-liu-rag-llm-wiki-or-gbrain-how-your-agent-remembers.md` | concepts/agent-harness --supports--> | 1 | 0.205 | IGNORE |
| `wiki/entities/Financial Times.md` | sources/2026-11-29-ft-working-it-plan-for-a-job-that-doesnt-exist --published-by--> | 1 | 0.204 | IGNORE |
| `wiki/sources/2026-04-27-surrealdb-knowledge-graphs-for-ai-agents-practical-guide.md` | concepts/agent-harness --supports--> | 1 | 0.203 | IGNORE |
| `wiki/sources/2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy.md` | concepts/agent-harness --supports--> | 1 | 0.202 | IGNORE |
| `wiki/entities/Cline.md` | concepts/agent-harness --instance-of--> | 1 | 0.199 | IGNORE |
| `wiki/sources/2026-05-11-huber-chroma-rag-is-dead-agentic-search.md` | concepts/agent-harness --supports--> | 1 | 0.199 | IGNORE |
| `wiki/sources/2026-05-11-karten-zhang-continual-harness-online-adaptation.md` | concepts/agent-harness --uses--> | 1 | 0.198 | IGNORE |
| `wiki/sources/2026-05-18-wolfe-agent-evaluation-detailed-guide.md` | concepts/agent-harness --supports--> | 1 | 0.196 | IGNORE |
| `wiki/sources/2026-07-14-wang-shi-harness-handbook-behavior-localization.md` | concepts/agent-harness --uses--> | 1 | 0.195 | IGNORE |
| `wiki/syntheses/is-rag-dead.md` | concepts/agent-harness --supports--> | 1 | 0.149 | IGNORE |
| `wiki/syntheses/knowledge-architectures-for-llm-agents.md` | concepts/agent-harness --supports--> | 1 | 0.148 | IGNORE |

**index.md / gap-expansion** (Step 5)

| Page | why added |
|------|-----------|
| — (none added) | grep van `wiki/` op AI-geletterdheid, AI literacy, npuls, opleidingsprofiel, hogeschool, hbo, business school: geen pagina over het LOP, AI-GO/npuls, de LOOBK-synthese of de 9D-lens. Gillespie (KPMG), Reuters (China) en Microsoft Frontier Playbook gevonden, maar al gedekt via W5, W2 en W1. |

## 3. Ignore policy applied

- `below-threshold` (104×) — lage fused score, alleen via de graaf bereikt, en geen facet heeft de pagina nodig.
- `redundant` (26×) — dekt dezelfde claim als een geselecteerde USE-pagina; de sterkere pagina blijft, de echo gaat eruit (welke pagina staat per rij).
- `wrong-granularity` (15×) — entiteitskaart terwijl het facet een claim of cijfer vraagt; de gekoppelde concept- of bronpagina is gebruikt.
- `off-facet` (7×) — door qmd of de graaf binnengehaald, maar beantwoordt geen van de vier facetten.
- `decayed` (4×) — effective confidence < 0,5 en een frissere pagina dekt hetzelfde facet.
- **Afwijking van de richtlijn:** de USE-set telt 12 pagina's, boven de richtlijn van 4–8, omdat de vraag uit vier onafhankelijke deelvragen bestaat; elk facet rust op 3–4 pagina's.
- **Graph-only USE:** `concepts/expert-generalist` kwam alleen via de graaf binnen en is toch gebruikt (bijlage-rij *Employability en identiteit*, quantum-citaat); daarom handmatige `accessed_at`-bump.

## 4. Information ignored

| Page | reason-class | one-line reason |
|------|--------------|-----------------|
| `wiki/concepts/automation-vs-augmentation.md` | redundant | its education point (same GPT-4, opposite learning result by prompt) is read at the source, W8 |
| `wiki/sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era.md` | redundant | its WEF–PwC figures (2× human-skill demand, 7× 'seniorized' skills, 25% hiring increase) reach the answer via W1, W2 and W3 |
| `wiki/sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026.md` | redundant | enterprise adoption survey; adoption depth and the Dutch figures are covered by W5 |
| `wiki/sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai.md` | off-facet | self-regulation under uncertainty (neuroscience popularisation); not needed for any facet |
| `wiki/concepts/ai-benchmarks.md` | off-facet | benchmark methodology; the two measurement papers that matter (W10, W12) were read directly |
| `wiki/sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026.md` | off-facet | Dutch hospital AI monitor; health-care sector, not business-education competences |
| `wiki/concepts/ai-agents.md` | off-facet | technical agent concept; facet needs the delegation/oversight skill (W4) |
| `wiki/concepts/agent-fleet-management.md` | redundant | delegation and oversight are covered by W4; the fleet-leadership link by W11 |
| `wiki/sources/2025-04-26-wang-aideation-human-ai-collaborative-ideation-concept-designers.md` | off-facet | ideation tool in design studios; not about business-education competences |
| `wiki/sources/2026-05-07-ransbotham-augmented-learners.md` | redundant | organisational-learning battery summarised on W1; no facet needed more |
| `wiki/sources/2026-05-11-blank-mit-6s191-three-laws-of-ai.md` | off-facet | MIT lecture on general laws of AI; no competence-profile or assessment content |
| `wiki/concepts/agent-harness.md` | off-facet | runtime engineering around models; not a competence question |
| `wiki/sources/2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork.md` | redundant | its access-vs-acquisition question and decoupled self-assessment are cited via W2 and W6 |
| `wiki/sources/2026-06-01-lf-state-of-tech-talent-europe-2026.md` | redundant | the −3% European entry-level figure is cited via W3 |
| `wiki/sources/2026-11-29-ft-working-it-plan-for-a-job-that-doesnt-exist.md` | redundant | Susskind, employer skill lists and the quantum-centre quote reach the answer via W1, W3 and W6 |
| `wiki/entities/IMDA.md` | wrong-granularity | catalogue card; the IMDA governance framework reaches the answer via W4 |
| `wiki/syntheses/organizational-frameworks-for-ai-adoption.md` | redundant | organisational adoption frameworks; adoption practice for facet 4 is covered by W5 |
| `wiki/concepts/agentic-pull-requests.md` | below-threshold | graph-only neighbour (fused 0.482) via concepts/agent-oversight-and-delegation --uses-->; no facet needs it |
| `wiki/concepts/responsible-ai.md` | below-threshold | graph-only neighbour (fused 0.474) via concepts/agent-oversight-and-delegation --part-of-->; no facet needs it |
| `wiki/concepts/ai-coding-productivity-evidence.md` | below-threshold | graph-only neighbour (fused 0.472) via concepts/automation-vs-augmentation --part-of-->; no facet needs it |
| `wiki/sources/2026-04-28-brynjolfsson-canaries-coal-mine.md` | redundant | Canaries figures and their 2026 update are cited via W3 |
| `wiki/sources/2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce.md` | redundant | distributed de-skilling and blame-shift figures cited via W2 and W4 |
| `wiki/sources/2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs.md` | redundant | developer deskilling testimony summarised on W2 |
| `wiki/concepts/reward-hacking.md` | below-threshold | graph-only neighbour (fused 0.457) via concepts/agent-oversight-and-delegation --depends-on-->; no facet needs it |
| `wiki/sources/2026-04-03-bcg-emerson-kropp-ai-will-reshape-more-jobs-than-it-replaces.md` | redundant | rising thresholds and AI fluency as tenure complement cited via W1 |
| `wiki/sources/2026-04-25-masad-replit-ceo-only-two-jobs-left.md` | below-threshold | graph-only neighbour (fused 0.455) via concepts/durable-skills --supports-->; no facet needs it |
| `wiki/concepts/jagged-frontier.md` | below-threshold | graph-only neighbour (fused 0.452) via concepts/automation-vs-augmentation --supports-->; no facet needs it |
| `wiki/sources/2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity.md` | redundant | fleet-of-agents and pyramid→diamond statements cited via W1 and W3 |
| `wiki/sources/2026-05-06-mit-ocw-future-of-mit-open-education.md` | redundant | 'how much AI is enough' question summarised on W2 |
| `wiki/concepts/micro-productivity-trap.md` | below-threshold | graph-only neighbour (fused 0.445) via concepts/automation-vs-augmentation --contradicts-->; no facet needs it |
| `wiki/sources/2026-08-03-mckinsey-agentic-ai-and-the-future-of-global-business-services.md` | below-threshold | graph-only neighbour (fused 0.441) via sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports-->; no facet needs it |
| `wiki/sources/2026-05-07-singhal-stanford-cs153-product-management-in-ai-era.md` | below-threshold | graph-only neighbour (fused 0.441) via concepts/durable-skills --supports-->; no facet needs it |
| `wiki/concepts/agentic-engineering.md` | below-threshold | graph-only neighbour (fused 0.439) via concepts/agent-fleet-management --part-of-->; no facet needs it |
| `wiki/sources/2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai.md` | redundant | three candidate causes of the entry-level slowdown cited via W3 |
| `wiki/concepts/multi-agent-failure-modes.md` | below-threshold | graph-only neighbour (fused 0.432) via concepts/agent-fleet-management --contradicts-->; no facet needs it |
| `wiki/sources/2026-10-01-dw-news-estonia-young-people-entry-level-jobs.md` | below-threshold | graph-only neighbour (fused 0.428) via sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports-->; no facet needs it |
| `wiki/sources/2026-11-04-stanford-hai-confronting-our-ai-future-business-of-ai.md` | below-threshold | graph-only neighbour (fused 0.422) via sources/2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era --supports-->; no facet needs it |
| `wiki/sources/2026-11-19-raimondo-holcomb-harvard-iop-managing-unemployment-ai-economy.md` | redundant | advice to students summarised on W1 and W2 |
| `wiki/sources/2026-03-20-huggingface-agentic-evaluations-workshop.md` | below-threshold | graph-only neighbour (fused 0.416) via concepts/automation-vs-augmentation --supports-->; no facet needs it |
| `wiki/sources/2026-12-02-argenti-arthur-goldman-sachs-exchanges-ai-workplace.md` | redundant | delegation-from-day-one and accountability quotes cited via W4 |
| `wiki/concepts/ai-washing.md` | below-threshold | graph-only neighbour (fused 0.406) via concepts/ai-employment-effects --part-of-->; no facet needs it |
| `wiki/sources/2026-03-25-russell-bradley-mgi-race-takes-off-next-big-arenas.md` | below-threshold | graph-only neighbour (fused 0.404) via concepts/ai-employment-effects --supports-->; no facet needs it |
| `wiki/sources/2025-07-10-becker-metr-early-2025-ai-experienced-developer-productivity.md` | below-threshold | graph-only neighbour (fused 0.404) via sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning --supports-->; no facet needs it |
| `wiki/sources/2026-04-28-reitz-higgins-spacious-thinking.md` | below-threshold | graph-only neighbour (fused 0.398) via sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports-->; no facet needs it |
| `wiki/sources/2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work.md` | redundant | the outage result is cited via W2 |
| `wiki/sources/2026-02-09-sternfels-mckinsey-survive-ai-and-reinvent-consulting.md` | below-threshold | graph-only neighbour (fused 0.393) via sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports-->; no facet needs it |
| `wiki/sources/2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer.md` | redundant | productive struggle summarised on W2 |
| `wiki/sources/2026-04-28-dellacqua-jagged-technological-frontier.md` | redundant | jagged-frontier result summarised on W8 and W12 |
| `wiki/sources/2026-05-13-jha-emergent-democratizing-app-building-with-claude.md` | below-threshold | graph-only neighbour (fused 0.383) via concepts/automation-vs-augmentation --supports-->; no facet needs it |
| `wiki/syntheses/ai-worker-maturity-levels.md` | below-threshold | graph-only neighbour (fused 0.383) via concepts/durable-skills --supports-->; no facet needs it |
| `wiki/sources/2026-06-16-mollick-simon-sinek-ai-skills-experience-edge.md` | redundant | broken apprenticeship summarised on W2 |
| `wiki/sources/2026-02-09-hubspot-customer-success-with-claude.md` | below-threshold | graph-only neighbour (fused 0.382) via concepts/automation-vs-augmentation --supports-->; no facet needs it |
| `wiki/sources/2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart.md` | below-threshold | graph-only neighbour (fused 0.377) via sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning --supports-->; no facet needs it |
| `wiki/sources/2026-05-02-dutt-chatterji-ai-experimentation-to-transformation.md` | below-threshold | graph-only neighbour (fused 0.377) via sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports-->; no facet needs it |
| `wiki/sources/2026-02-18-lyft-customer-support-with-claude.md` | below-threshold | graph-only neighbour (fused 0.377) via concepts/automation-vs-augmentation --supports-->; no facet needs it |
| `wiki/sources/2025-05-06-ibm-ceo-study-2025.md` | below-threshold | graph-only neighbour (fused 0.372) via sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports-->; no facet needs it |
| `wiki/sources/2026-05-02-schoening-lennys-podcast-cultivating-agency-ai-era.md` | below-threshold | graph-only neighbour (fused 0.372) via sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports-->; no facet needs it |
| `wiki/sources/2025-11-24-sadun-wood-worklab-hard-to-become-ai-first-organization.md` | below-threshold | graph-only neighbour (fused 0.368) via sources/2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents --supports-->; no facet needs it |
| `wiki/sources/2026-10-26-rendtorff-smith-chin-bcg-creating-ai-value-adoption.md` | below-threshold | graph-only neighbour (fused 0.363) via sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports-->; no facet needs it |
| `wiki/sources/2026-06-29-raman-wood-worklab-job-titles-dont-matter-2026.md` | below-threshold | graph-only neighbour (fused 0.363) via sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports-->; no facet needs it |
| `wiki/sources/2026-05-21-allen-aws-london-exec-forum-agentic-team-structures.md` | below-threshold | graph-only neighbour (fused 0.36) via sources/2026-05-13-storoni-hbr-ideacast-redefining-efficiency-age-ai --supports-->; no facet needs it |
| `wiki/sources/2026-09-24-kpmg-ai-pulse-q3-2026.md` | below-threshold | graph-only neighbour (fused 0.358) via sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --contradicts-->; no facet needs it |
| `wiki/concepts/agent-development-lifecycle.md` | below-threshold | graph-only neighbour (fused 0.358) via concepts/ai-agents --part-of-->; no facet needs it |
| `wiki/sources/2026-11-24-price-mckinsey-talks-talent-employees-more-ready-for-ai.md` | below-threshold | graph-only neighbour (fused 0.354) via sources/2026-01-21-deloitte-state-of-ai-in-the-enterprise-2026 --supports-->; no facet needs it |
| `wiki/sources/2025-07-02-joshi-venkatraman-fowler-expert-generalists.md` | below-threshold | graph-only neighbour (fused 0.354) via sources/2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy --supports-->; no facet needs it |
| `wiki/sources/2026-09-03-hbs-ai-institute-think-youre-a-good-leader-try-leading-an-ai-team.md` | below-threshold | graph-only neighbour (fused 0.354) via sources/2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents --depends-on-->; no facet needs it |
| `wiki/sources/2026-01-20-yuan-aseri-ramasubbu-backfiring-ai-deployment-workplace.md` | below-threshold | graph-only neighbour (fused 0.35) via sources/2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy --contradicts-->; no facet needs it |
| `wiki/concepts/foundation-models.md` | below-threshold | graph-only neighbour (fused 0.35) via concepts/ai-benchmarks --uses-->; no facet needs it |
| `wiki/sources/2026-04-28-carroll-sorensen-strategy-analogy.md` | below-threshold | graph-only neighbour (fused 0.345) via sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --supports-->; no facet needs it |
| `wiki/sources/2026-08-06-garry-tan-own-your-intelligence.md` | below-threshold | graph-only neighbour (fused 0.345) via sources/2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy --supports-->; no facet needs it |
| `wiki/entities/Deloitte.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2024-12-01-csaszar-ketkar-kim-ai-strategic-decision-making.md` | redundant | idea-level strategy result bounded by W12, which cites it |
| `wiki/sources/2026-04-30-ai-index-report-2026.md` | below-threshold | graph-only neighbour (fused 0.337) via sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --contradicts-->; no facet needs it |
| `wiki/concepts/generative-ai.md` | below-threshold | graph-only neighbour (fused 0.336) via concepts/ai-agents --instance-of-->; no facet needs it |
| `wiki/concepts/react-reasoning-acting.md` | below-threshold | graph-only neighbour (fused 0.335) via concepts/ai-agents --uses-->; no facet needs it |
| `wiki/sources/2026-09-30-demaree-onebrief-ai-military-planning.md` | below-threshold | graph-only neighbour (fused 0.333) via sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --supports-->; no facet needs it |
| `wiki/sources/2026-10-28-williams-harvard-first-proof-ai-math.md` | below-threshold | graph-only neighbour (fused 0.33) via sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark --supports-->; no facet needs it |
| `wiki/sources/2025-12-11-deloitte-2026-global-health-care-outlook.md` | below-threshold | graph-only neighbour (fused 0.326) via sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports-->; no facet needs it |
| `wiki/concepts/agentic-web.md` | below-threshold | graph-only neighbour (fused 0.326) via concepts/ai-agents --depends-on-->; no facet needs it |
| `wiki/sources/2026-03-09-rivm-monitor-digitale-zorg-2025.md` | below-threshold | graph-only neighbour (fused 0.322) via sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports-->; no facet needs it |
| `wiki/concepts/small-language-models.md` | below-threshold | graph-only neighbour (fused 0.321) via concepts/ai-benchmarks --supports-->; no facet needs it |
| `wiki/sources/2025-05-05-poon-jamia-health-system-ai-adoption.md` | below-threshold | graph-only neighbour (fused 0.319) via sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports-->; no facet needs it |
| `wiki/entities/MIT Sloan Management Review.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/concepts/graph-engineering.md` | decayed | effective confidence 0.305; fresher USE pages cover the facet |
| `wiki/sources/2026-05-12-techlatest-hacker-search-engines-osint-tools-2026.md` | below-threshold | graph-only neighbour (fused 0.319) via concepts/ai-agents --uses-->; no facet needs it |
| `wiki/concepts/ai-in-health-care.md` | below-threshold | graph-only neighbour (fused 0.317) via concepts/enterprise-ai-adoption --instance-of-->; no facet needs it |
| `wiki/sources/2025-07-15-european-commission-ai-deployment-healthcare-final-report.md` | below-threshold | graph-only neighbour (fused 0.315) via sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports-->; no facet needs it |
| `wiki/sources/2026-04-09-dinakaran-yc-luminai-automating-americas-biggest-hospitals.md` | below-threshold | graph-only neighbour (fused 0.312) via sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports-->; no facet needs it |
| `wiki/sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise.md` | below-threshold | graph-only neighbour (fused 0.312) via sources/2026-05-07-ransbotham-augmented-learners --supports-->; no facet needs it |
| `wiki/concepts/industry-4-0.md` | below-threshold | graph-only neighbour (fused 0.31) via concepts/ai-agents --uses-->; no facet needs it |
| `wiki/sources/2026-04-28-mit-sloan-ai-maturity.md` | below-threshold | graph-only neighbour (fused 0.308) via sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports-->; no facet needs it |
| `wiki/sources/2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care.md` | below-threshold | graph-only neighbour (fused 0.308) via sources/2026-05-07-ransbotham-augmented-learners --supports-->; no facet needs it |
| `wiki/entities/David Kiron.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2026-10-07-from-conversations-to-an-executive-learning-architecture-ep-22.md` | below-threshold | graph-only neighbour (fused 0.305) via sources/2026-05-07-ransbotham-augmented-learners --supports-->; no facet needs it |
| `wiki/concepts/dynamic-capabilities.md` | below-threshold | graph-only neighbour (fused 0.303) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/sources/2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs.md` | below-threshold | graph-only neighbour (fused 0.302) via sources/2026-06-01-lf-state-of-tech-talent-europe-2026 --supports-->; no facet needs it |
| `wiki/concepts/ai-sovereignty.md` | below-threshold | graph-only neighbour (fused 0.302) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/entities/Berkeley Function Calling Leaderboard.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/entities/Sam Ransbotham.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2026-02-27-cui-demirer-generative-ai-high-skilled-work-three-field-experiments.md` | below-threshold | graph-only neighbour (fused 0.296) via sources/2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork --supports-->; no facet needs it |
| `wiki/concepts/industrial-ai-agents.md` | below-threshold | graph-only neighbour (fused 0.296) via concepts/ai-agents --instance-of-->; no facet needs it |
| `wiki/sources/2026-05-01-lf-state-of-tech-talent-global-2026.md` | redundant | LF global figures summarised on W3 |
| `wiki/sources/2026-09-18-bodnar-flanagan-hubspot-unbound-ai-broke-marketing-playbook.md` | below-threshold | graph-only neighbour (fused 0.287) via sources/2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork --supports-->; no facet needs it |
| `wiki/sources/2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai.md` | below-threshold | graph-only neighbour (fused 0.284) via sources/2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork --supports-->; no facet needs it |
| `wiki/concepts/open-source-ai.md` | below-threshold | graph-only neighbour (fused 0.28) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/concepts/ai-knowledge-hiding.md` | below-threshold | graph-only neighbour (fused 0.279) via concepts/enterprise-ai-adoption --instance-of-->; no facet needs it |
| `wiki/concepts/technology-adoption-theories.md` | below-threshold | graph-only neighbour (fused 0.274) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/concepts/answer-engine-optimization.md` | below-threshold | graph-only neighbour (fused 0.273) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/sources/2026-04-24-hu-yc-how-to-build-a-company-with-ai-from-the-ground-up.md` | below-threshold | graph-only neighbour (fused 0.27) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/concepts/systems-thinking.md` | below-threshold | graph-only neighbour (fused 0.27) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/sources/2026-05-11-ognibeni-ai-agents-cool-demos-vs-real-revenue-china.md` | below-threshold | graph-only neighbour (fused 0.268) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/syntheses/dynamic-capabilities-and-the-frontier-firm.md` | below-threshold | graph-only neighbour (fused 0.268) via syntheses/organizational-frameworks-for-ai-adoption --supports-->; no facet needs it |
| `wiki/concepts/document-intelligence.md` | below-threshold | graph-only neighbour (fused 0.267) via concepts/enterprise-ai-adoption --part-of-->; no facet needs it |
| `wiki/sources/2026-05-12-mgi-virtual-event-race-takes-off-next-big-arenas.md` | below-threshold | graph-only neighbour (fused 0.265) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/concepts/strategic-foresight.md` | below-threshold | graph-only neighbour (fused 0.264) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/sources/2026-05-14-price-dfi-retail-asia-reinventing-how-it-sells.md` | below-threshold | graph-only neighbour (fused 0.261) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/concepts/knowledge-graphs.md` | below-threshold | graph-only neighbour (fused 0.26) via concepts/agent-harness --part-of-->; no facet needs it |
| `wiki/concepts/founder-led-sales.md` | below-threshold | graph-only neighbour (fused 0.252) via concepts/enterprise-ai-adoption --supports-->; no facet needs it |
| `wiki/concepts/llm-wiki.md` | below-threshold | graph-only neighbour (fused 0.247) via concepts/agent-harness --part-of-->; no facet needs it |
| `wiki/entities/Claude Code.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/concepts/software-3.0.md` | below-threshold | graph-only neighbour (fused 0.234) via concepts/agent-harness --depends-on-->; no facet needs it |
| `wiki/entities/Antigravity.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2024-12-19-anthropic-building-effective-agents.md` | below-threshold | graph-only neighbour (fused 0.229) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/sources/2025-05-06-jassy-amazon-agility-ai-strategy-changing-role-of-managers.md` | below-threshold | graph-only neighbour (fused 0.228) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/syntheses/harness-thinning-what-persists.md` | decayed | effective confidence 0.289; fresher USE pages cover the facet |
| `wiki/entities/Cursor.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2025-06-27-guthrie-braintrust-evals-101-ai-engineer-worlds-fair.md` | below-threshold | graph-only neighbour (fused 0.226) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/concepts/spec-driven-development.md` | below-threshold | graph-only neighbour (fused 0.224) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/sources/2025-07-31-wang-agentspec-runtime-enforcement-llm-agents.md` | below-threshold | graph-only neighbour (fused 0.224) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/entities/Langfuse.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2025-09-28-husain-ai-evaluations-clearly-explained-50-min.md` | below-threshold | graph-only neighbour (fused 0.222) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/entities/LiteLLM.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2025-11-26-anthropic-effective-harnesses-long-running-agents.md` | below-threshold | graph-only neighbour (fused 0.221) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/sources/2026-02-17-langchain-improving-deep-agents-harness-engineering.md` | below-threshold | graph-only neighbour (fused 0.219) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/entities/Agent Development Kit.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2026-03-05-lou-deepmind-autoharness-code-harness-synthesis.md` | below-threshold | graph-only neighbour (fused 0.217) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/sources/2026-03-10-trivedy-langchain-anatomy-of-an-agent-harness.md` | below-threshold | graph-only neighbour (fused 0.216) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/sources/2026-11-21-dw-news-which-jobs-are-still-safe-from-ai.md` | redundant | entry-level report summarised on W3 |
| `wiki/sources/2026-03-26-pan-natural-language-agent-harnesses.md` | below-threshold | graph-only neighbour (fused 0.212) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/sources/2026-12-03-imas-deepmind-podcast-ai-jobs-future-of-economy.md` | redundant | three-scenario reading summarised on W3 |
| `wiki/sources/2026-03-30-lee-meta-harness-end-to-end-optimization.md` | below-threshold | graph-only neighbour (fused 0.211) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/sources/2026-04-09-oceanbase-ex-brain-knowledge-base-that-thinks.md` | below-threshold | graph-only neighbour (fused 0.209) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/sources/2026-04-16-raju-rag-isnt-dead-karpathys-llm-wiki-explained.md` | below-threshold | graph-only neighbour (fused 0.208) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/entities/Devin.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2026-04-23-tan-yc-how-to-make-claude-code-your-ai-engineering-team-gstack.md` | below-threshold | graph-only neighbour (fused 0.206) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/sources/2026-04-27-liu-rag-llm-wiki-or-gbrain-how-your-agent-remembers.md` | below-threshold | graph-only neighbour (fused 0.205) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/entities/Financial Times.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2026-04-27-surrealdb-knowledge-graphs-for-ai-agents-practical-guide.md` | below-threshold | graph-only neighbour (fused 0.203) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/sources/2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy.md` | below-threshold | graph-only neighbour (fused 0.202) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/entities/Cline.md` | wrong-granularity | entity catalogue card; facets need claims, which the USE concept/source pages carry |
| `wiki/sources/2026-05-11-huber-chroma-rag-is-dead-agentic-search.md` | below-threshold | graph-only neighbour (fused 0.199) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/sources/2026-05-11-karten-zhang-continual-harness-online-adaptation.md` | below-threshold | graph-only neighbour (fused 0.198) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/sources/2026-05-18-wolfe-agent-evaluation-detailed-guide.md` | below-threshold | graph-only neighbour (fused 0.196) via concepts/agent-harness --supports-->; no facet needs it |
| `wiki/sources/2026-07-14-wang-shi-harness-handbook-behavior-localization.md` | below-threshold | graph-only neighbour (fused 0.195) via concepts/agent-harness --uses-->; no facet needs it |
| `wiki/syntheses/is-rag-dead.md` | decayed | effective confidence 0.317; fresher USE pages cover the facet |
| `wiki/syntheses/knowledge-architectures-for-llm-agents.md` | decayed | effective confidence 0.317; fresher USE pages cover the facet |

## 5. Information used

| Anchor | Page | type | effConf | contribution |
|--------|------|------|---------|--------------|
| W1 | `wiki/concepts/durable-skills.md` | concept | 0.909 | Definitie duurzame vaardigheden; WEF–PwC 2× vraag; Ng oordeelstaken; Susskind; AI-vaardigheid als leerbare vaardigheid (3–4 pp); BCG oordeel + AI-vaardigheid; Microsoft 'scope and delegate'; Brynjolfsson vloot agenten; meetprobleem; Richardson |
| W2 | `wiki/concepts/ai-deskilling.md` | concept | 0.950 | Volgordevraag (eerst basis, dan AI); 7× 'seniorized' skills; zelfrapportage onbetrouwbaar; AI100 over toetsen; toegang vs verwerving; 90% overreliance (Goel); outages vs toets |
| W3 | `wiki/concepts/ai-employment-effects.md` | concept | 0.909 | Entry-level bewijs en tegenbewijs (Canaries 13→16–17%, LF Europe −3%, RaboResearch NL, Canaries-update 2024, Hatzius, oorzakendebat); piramide→diamant; 'managers on day one'; AI-natives minder managers |
| W4 | `wiki/concepts/agent-oversight-and-delegation.md` | concept | 0.909 | Delegeren vanaf dag één (Argenti); vertrouwen per taak, onomkeerbaar × extern zichtbaar, preview; rubber-stamping, schuld naar AI, toezicht als kostenpost; beslisrechten omlaag; eigenaarschap blijft bij team |
| W5 | `wiki/concepts/enterprise-ai-adoption.md` | concept | 0.950 | AI-geletterdheid als 'cross-cutting enabler'; schaduw-AI (70% publieke tools, 34% beleid); toegang zonder gebruik (5–10%); bereidheid ≠ implementatie (Cimino); CBS 33%, 25%→73% naar grootte; outputs vs outcomes |
| W6 | `wiki/concepts/expert-generalist.md` | concept | 0.909 | AI levert interdisciplinaire output zonder verworven kennis (Dell'Acqua/Tambe); quantumcentrum zoekt domein + toepassing |
| W7 | `wiki/sources/2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs.md` | source | — | Hanze-perspectiefartikel: tacit curriculum, day-one fluency, procesbewijs (promptketens, verificatielogs, foutenbudget), AI-verbod in toetsen achterhaald, ervaringspijplijnen, hogescholen, docentontwikkeling, welzijn/gelijke toegang, roadmap 0–36 mnd |
| W8 | `wiki/sources/2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning.md` | source | — | PNAS-veldexperiment: +48% oefenen, −17% toets zonder AI; tutor met hints geen verlies; leerlingen merkten niets; GPT-4 51% correct; arbeidsintensief tutorontwerp door twee docenten |
| W9 | `wiki/sources/2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy.md` | source | — | AI-waarde groter als algoritmische vaardigheid bij domeinexperts zit (vacatures, personeelspanel, marktwaarde) |
| W10 | `wiki/sources/2026-05-07-globerson-et-al-scalable-measurement-durable-skills.md` | source | — | Meetprobleem duurzame vaardigheden; rubrics op 4 niveaus met gedragsindicatoren; kritisch-denkenrubric met AI-ondersteund verkennen en verifiëren |
| W11 | `wiki/sources/2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents.md` | source | — | 249 leiders; leiden van AI-agenten correleert 0,81 met leiden van mensen; vragen, beurtwisseling en 'we' voorspellen succes, hoeveelheid praten niet |
| W12 | `wiki/sources/2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark.md` | source | — | Strategiesimulatie: nieuwste modellen (medio 2025) onder lichtere modellen en MBA-studenten; exploitatiebias; vergelijking met studenten indicatief |
| A | *Concept Addendum LOP BK AI November 2026.pdf* (bijlage bij de vraag) | attachment | — | Tekst van het addendum: bekwaamheden, bijlage-tabel, aannames. Geen wikipagina. |

## 6. Answer-element map

| Anchor | Answer element (claim) | Wiki page(s) | Section / span used |
|--------|------------------------|--------------|---------------------|
| [W1] | Duurzame vaardigheden zijn open, contextgebonden en traag verouderend, tegenover gecodificeerde kennis | [[durable-skills]] | ## Working definition |
| [W1] | Vraag naar menselijke vaardigheden groeit 2× zo snel in AI-blootgestelde sectoren (WEF–PwC) | [[durable-skills]] | ## Human skills growing twice as fast, and evaluating a fleet as the terminal skill |
| [W1] | Ng: AI verbetert snel op controleerbare taken, veel langzamer op oordeelstaken | [[durable-skills]] | ## Judgment tasks, and hiring beginners for will |
| [W1] | Susskind: vaardigheden tien jaar vooruit benoemen is te moeilijk (Brits programmeerbesluit 2013) | [[durable-skills]] | ## Debates and supersession |
| [W1] | Ervaren Claude-gebruikers 3–4 pp hoger taaksucces; open vraag of AI-geletterdheid een vijfde duurzame vaardigheid is | [[durable-skills]] | ## Cross-source positioning (Anthropic Economic Index 5 bullet) |
| [W1] | BCG: oordeel + AI-vaardigheid als blijvende combinatie, soms voordeel voor junioren; frequente bijscholing | [[durable-skills]] | ## Rising skill thresholds + AI fluency as a tenure-complement |
| [W1] | Microsoft: 'the ability to scope and delegate work—including to agents' | [[durable-skills]] | ## A higher bar, sooner |
| [W1] | Brynjolfsson: bijna iedereen stuurt een vloot agenten aan; evalueren is doorslaggevend | [[durable-skills]] | ## Human skills growing twice as fast, and evaluating a fleet as the terminal skill |
| [W1] | Meetprobleem: uiteenlopende definities, groepsafhankelijkheid, schaars bewijs | [[durable-skills]] | ## The measurement problem |
| [W1] | Richardson: 'durable jobs… there's no such thing. But durable skills' | [[durable-skills]] | ## "Durable jobs… there's no such thing" |
| [W1] | Werkgevers vragen aantoonbare AI-vaardigheid (Goldman HR, Netflix, Grede) | [[durable-skills]] | ## Curiosity, agility…; ## AI fluency as a universal…; ## Judgment tasks… |
| [W2] | Volgordevraag: fouten herkennen is residu van zelf doen; tech-bedrijf laat eerst basisvaardigheid opbouwen | [[ai-deskilling]] | ## Two August-2026 statements…; ## Two answers to the sequencing question |
| [W2] | WEF–PwC: werkgevers vragen 7× vaker om 'seniorized' vaardigheden bij instap | [[ai-deskilling]] | ## Two answers to the sequencing question |
| [W2] | Zelfrapportage is geen betrouwbaar instrument | [[ai-deskilling]] | ## Debates and supersession (Introspection bullet) |
| [W2] | AI100: thuisopdrachten, tentamens en programmeeropdrachten toetsen niet meer | [[ai-deskilling]] | ## AI100 names de-skilling a systemic risk |
| [W2] | Goed resultaat met AI is nog geen verworven kennis (access vs acquisition) | [[ai-deskilling]] | ## Access versus acquisition |
| [W2] | Goel/BCG: 90% ziet overreliance op niet-getoetste AI-output | [[ai-deskilling]] | ## Distributed de-skilling, and who stops learning |
| [W2] | Klantenservicemedewerkers bleven efficiënter bij AI-uitval (tegenover Bastani) | [[ai-deskilling]] | ## Debates and supersession (Outages bullet) |
| [W3] | Canaries: −13% relatief voor 22–25 in meest blootgestelde beroepen, nu 16–17% | [[ai-employment-effects]] | ## The entry-level rung, measured two ways |
| [W3] | LF Europe: −3% technische instapfuncties | [[ai-employment-effects]] | ## The Linux Foundation not-a-jobs-crisis survey anchor… |
| [W3] | RaboResearch NL: 64% taken zakelijke dienstverlening hoog/potentieel; juniorvraag daalt | [[ai-employment-effects]] | ## The Netherlands sectoral vantage |
| [W3] | Canaries-update: daling pas in 2024 significant; eerder waarschijnlijk niet-AI | [[ai-employment-effects]] | ## Debates and supersession (Since late 2022, or since 2024?) |
| [W3] | Hatzius/Goldman: correlatie klein | [[ai-employment-effects]] | ## A chief economist reports finding almost nothing… |
| [W3] | Oorzaak omstreden: AI, uitgestelde werving, thuiswerken | [[ai-employment-effects]] | ## Three candidate causes for the entry-level slowdown… |
| [W3] | Piramide → diamant; 7× seniorized; ervaring liep via de verdwijnende instapbanen | [[ai-employment-effects]] | ## The entry-level rung, measured two ways |
| [W3] | EY: 'managers on day one' | [[ai-employment-effects]] | ## "Managers on day one" |
| [W3] | AI-natives: minder managers, omgekeerde piramide (zonder data) | [[ai-employment-effects]] | ## AI natives' org charts |
| [W4] | Argenti: tijd tot delegeren en toezicht 'almost like day one' | [[agent-oversight-and-delegation]] | ## Delegation from day one |
| [W4] | Vertrouwen per taak; goedkeuring bij onomkeerbaar × extern zichtbaar; preview vóór toestemming; n=20 | [[agent-oversight-and-delegation]] | ## Three findings…; ## Debates and supersession |
| [W4] | Controles verworden tot stempel; schuld naar AI; toezicht weggehaald als winst | [[agent-oversight-and-delegation]] | ## Oversight decay…; ## Accountability that drifts…; ## Oversight and value are structurally opposed |
| [W4] | Beslisrechten schuiven omlaag (Nadeau) | [[agent-oversight-and-delegation]] | ## A diamond of overseers, and decision rights moved down |
| [W4] | Eigenaarschap blijft bij het team / tools nemen verantwoordelijkheid niet over | [[agent-oversight-and-delegation]] | ## Claude takes the first page…; ## Delegation from day one |
| [W5] | AI-geletterdheid als 'cross-cutting enabler'; 70% publieke tools, 34% beleid, vertrouwen daalt | [[enterprise-ai-adoption]] | ## Use outruns governance, and what to measure instead |
| [W5] | 5–10% van engineers gebruikt agent-tools effectief | [[enterprise-ai-adoption]] | ## Access without use |
| [W5] | Bereidheid zonder implementatie: geen significant economisch effect (Cimino, 210 startups) | [[enterprise-ai-adoption]] | ## Readiness is not adoption |
| [W5] | CBS: 33% van bedrijven (10+) gebruikt AI in 2025; 25% → 73% naar grootte | [[enterprise-ai-adoption]] | ## Official statistics, and a hospital monitor: the Dutch picture |
| [W5] | Outputs vs outcomes (Rohrer) | [[enterprise-ai-adoption]] | ## Five August-2026 sources on why adoption stalls |
| [W6] | AI-output over vakgrenzen heen is nog geen verworven kennis | [[expert-generalist]] | ## The empirical leg this page was missing |
| [W6] | Quantumcentrum zoekt domeinkennis + toepassingsbegrip | [[expert-generalist]] | ## Specialists where trust matters… |
| [W7] | Perspectiefartikel (Hanze), voorstellen niet getest | [[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs]] | ## TL;DR; ## What was ingested and source quality |
| [W7] | Tacit curriculum; day-one fluency | [[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs]] | ## TL;DR |
| [W7] | Procesbewijs: promptketens, verificatielogs, foutenbudget; marketingpilot | [[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs]] | ### Curriculum (section 4); ### Assessment (section 5) |
| [W7] | Toetsen die AI verbieden raken achterhaald | [[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs]] | ### Assessment (section 5) |
| [W7] | Sprints 2–4 weken, betaalde micro-residencies, co-design instapfuncties; hogescholen in korte cycli | [[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs]] | ### Experiential pipelines; ### University-industry co-design |
| [W7] | Docentontwikkeling; studenten verzetten zich bij dubbele standaard; welzijn, gelijke toegang; roadmap | [[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs]] | ### Well-being, staff, concerns, roadmap |
| [W8] | +48% oefenen, −17% toets zonder AI; tutor met hints geen verlies; leerlingen merkten niets | [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning]] | ## TL;DR; ## Main results (Table 1) |
| [W8] | GPT-4 51% correct; oefenscores dalen waar het model fout zit | [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning]] | ## Mechanism: asking for the answer |
| [W8] | Tutorprompts per opgave door twee parttime docenten; arbeidsintensief | [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning]] | ## Design |
| [W9] | AI-waarde groter als algoritmische vaardigheid bij domeinexperts zit | [[2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy]] | ## TL;DR; ## Three findings, three datasets |
| [W10] | Meetprobleem; rubrics op 4 niveaus met gedragsindicatoren; AI-ondersteund verkennen/verifiëren in kritisch denken | [[2026-05-07-globerson-et-al-scalable-measurement-durable-skills]] | ## The measurement problem; ## What was assessed |
| [W11] | 249 leiders; 0,81 correlatie AI-test/mensen; vragen, beurtwisseling en 'we' voorspellen succes | [[2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents]] | ## TL;DR; ### Exploratory: how good leaders talk |
| [W12] | Nieuwste modellen onder lichtere modellen en MBA-studenten; exploitatiebias; vergelijking indicatief | [[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark]] | ## TL;DR; ## Debates and supersession |
| [A] | Waarnemingen over de tekst van het addendum zelf (bekwaamheden, kolommen, ontbrekende thema's, tekstpunten) | attachment: Concept Addendum LOP BK AI November 2026.pdf | p.1 §2 (zes bullets bij 'vijf'), p.2 §3–4, p.3 §5, p.4 bijlage |

## 7. Final answer

**Vooraf: wat de wiki wel en niet kan zeggen.** De wiki bevat niets over het LOP Bedrijfskunde (2024), het AI-GO-raamwerk van npuls, de LOOBK-werkgroepsynthese of de 9D-lens. Of de formuleringen passen bij de conventies en het niveau van een landelijk hbo-profiel, kan ik daarom niet uit de wiki toetsen. De wiki bevat wel onderzoek en praktijkverslagen over duurzame vaardigheden, deskilling, leren en toetsen met en zonder AI, delegeren aan AI-agenten, AI-adoptie in organisaties en de arbeidsmarkt voor starters. Het stuk dat het dichtst bij dit addendum ligt, is een artikel van drie onderzoekers van de International Business School van de Hanzehogeschool. Zij beschrijven wat een business school kan doen nu AI startfuncties overneemt. Het is een perspectiefartikel: de voorstellen zijn niet getest [W7]. Uitspraken over de tekst van het addendum zelf staan als [A].

### 1. De balans tussen AI-geletterdheid en bredere vermogens

**De richting klopt met de wiki.** De wiki definieert duurzame vaardigheden als open, contextgebonden en traag verouderend, tegenover gecodificeerde kennis die modellen overnemen [W1]. Werkgevers en onderzoekers noemen steeds dezelfde groep: oordeel, probleemoplossing, kritisch denken en samenwerking. Volgens een WEF–PwC-rapport groeit de vraag ernaar in AI-blootgestelde sectoren twee keer zo snel [W1]. Andrew Ng geeft er een technische reden bij: AI wordt snel beter in taken met een controleerbaar goed antwoord, en veel langzamer in oordeelstaken [W1]. Tambe vindt in vacature- en personeelsdata dat AI meer waarde oplevert wanneer de algoritmische vaardigheid bij domeinexperts zit dan bij een centrale IT-afdeling [W9]. Dat steunt de keuze van het addendum om AI te verweven met strategie, HRM, finance en processen, zonder aparte AI-leerlijn. De econoom Susskind waarschuwt dat niemand tien jaar vooruit kan zeggen welke vaardigheden waardevol blijven. Zijn voorbeeld is het Britse besluit uit 2013 om alle leerlingen te leren programmeren [W1]. Dat pleit voor de nadruk op blijven leren.

**Op één punt legt de wiki het gewicht anders.** Het addendum beschrijft AI-geletterdheid vooral als begrijpen en beoordelen, en stelt dat het beheersen van tools niet centraal staat [A]. In de wiki is werken met AI ook een praktische, leerbare vaardigheid met meetbaar rendement. Ervaren Claude-gebruikers halen 3 tot 4 procentpunt meer taaksucces dan nieuwe gebruikers, na correctie voor taaktype en model [W1]. BCG ziet oordeel plus AI-vaardigheid als de combinatie die stand houdt, en die combinatie geeft soms jonge medewerkers een voorsprong op ervaren collega's [W1]. Werkgevers verwachten volgens Liu, Wang & Wijma *"day-one fluency with AI-augmented workflows"* [W7]. Microsoft noemt *"the ability to scope and delegate work—including to agents"* als verwachting voor iedereen [W1]. Dat gaat over werkwijze en past dus binnen de lijn van het addendum, dat specifieke tools niet centraal stelt. Het staat er alleen niet expliciet in.

**Kanttekening.** De wiki laat open of AI-geletterdheid een vijfde duurzame vaardigheid is of de vaardigheid die de andere mogelijk maakt [W1]. Het addendum kiest het tweede, en dat is verdedigbaar. Een enquête in 47 landen noemt AI-geletterdheid de *"cross-cutting enabler"*: wie meer van AI weet, gebruikt het vaker en kritischer [W5].

**Oordeel:** de balans is in grote lijnen juist. Aanscherping: maak het werken met AI zichtbaar in het studentprofiel (opdracht formuleren, delegeren, uitkomst controleren, verantwoorden). Nu ligt de nadruk op beoordelen.

### 2. Scherpte en herkenbaarheid van de bekwaamheden

**Meetbaarheid.** Een deel van de formuleringen beschrijft houdingen, zoals *"toont een kritisch-open houding en veerkracht"* en *"toont agency en stewardship"* [A]. De wiki laat zien waarom zulke vaardigheden lastig te toetsen zijn: definities lopen uiteen, in groepswerk is de individuele bijdrage moeilijk te scheiden, en in echte situaties duurt het lang voordat het gedrag zich voordoet [W1][W10]. Recent onderzoek laat ook zien dat toetsen met waarneembare gedragsindicatoren wel werkt:
- In een experiment met 249 leiders was leiderschap goed te meten. Goede leiders stelden meer vragen, lieten vaker anderen aan het woord en zeiden vaker "we"; hoeveel ze praatten, voorspelde niets. Wie AI-agenten goed aanstuurde, stuurde ook mensen goed aan (gecorrigeerde correlatie 0,81) [W11].
- Google meet samenwerking, creativiteit en kritisch denken met rubrics op vier niveaus, met gedragsindicatoren per niveau. De rubric voor kritisch denken telt het gebruik van AI om te verkennen en te verifiëren mee [W10].
- Liu e.a. maken oordeel toetsbaar met procesbewijs: promptketens, verificatielogs en een expliciet foutenbudget [W7].

Voor een landelijk profiel hoeft dat niet in elke bekwaamheid te staan. De kolom *"Student: aantonen"* in de bijlage is de plek om per bekwaamheid een of twee waarneembare indicatoren te geven [A].

**Wat in het studentprofiel ontbreekt: delegeren aan en toezicht houden op AI-agenten.** Het addendum opent met de opkomst van AI-agenten, maar het profiel van de startbekwame bedrijfskundige noemt het aansturen ervan niet [A]. In de wiki komt dit steeds terug. De CIO van Goldman Sachs zegt dat de tijd tot delegeren, toezicht en leidinggeven *"almost like day one"* is geworden, omdat een starter een eigen set agenten moet instrueren en bewaken [W4]. EY verwacht dat nieuwe medewerkers *"managers on day one"* zijn van een werkkracht van agenten [W3]. Brynjolfsson verwacht dat bijna iedereen een vloot agenten gaat aansturen, en dat het beoordelen van hun werk de doorslaggevende vaardigheid wordt [W1]. Het leiderschapsexperiment [W11] laat zien dat dit dezelfde vaardigheid is als leidinggeven aan mensen. Het past dus onder *"Verbindt en verandert"* of *"Toont agency en stewardship"*, zonder aparte AI-leerlijn.

**Niveau.** Het profiel legt de lat hoog: zelfstandig beoordelen, verbinden en complexe vraagstukken aanpakken [A]. Dat sluit aan bij wat werkgevers vragen. Volgens het WEF–PwC-rapport vragen werkgevers bij instapfuncties zeven keer vaker om vaardigheden die vroeger in de eerste drie à vier werkjaren ontstonden [W2][W3]. De wiki noemt ook de keerzijde: juist die instapbanen waren de plek waar starters die ervaring opdeden [W3]. Een hoog eindniveau vraagt dus om een antwoord op de vraag waar studenten die ervaring nu opdoen (zie vraag 3).

**De docent.** De wiki bevestigt dat professionalisering van docenten een eigen pijler moet zijn. Liu e.a. noemen het een van de zeven onderdelen van hun plan. Docenten nemen AI snel maar ongelijk op, en studenten verzetten zich *"if educators restrict AI for learners while using it themselves"* [W7]. Bastani e.a. laten zien hoeveel vakmanschap *"ontwerpt bewust leeractiviteiten met én zonder AI"* vraagt. Voor hun AI-tutor die hints geeft en het antwoord achterhoudt, schreven twee parttime ingehuurde wiskundedocenten de prompts per opgave; de auteurs noemen dat arbeidsintensief [W8]. Die ontwerpvaardigheid, een AI-hulpmiddel zo inrichten dat het leren ondersteunt, kan in het docentprofiel concreter.

**Tekstpunten** (uit het addendum zelf, niet uit de wiki): de docenttekst spreekt van vijf bekwaamheidsgebieden en noemt er zes; de kop *"Betekenisvol toetst"* loopt grammaticaal niet; *"Handelt vanuit waarden en verantwoordelijkheid"* en *"stewardship"* overlappen [A].

### 3. Maakt de bijlage het gesprek concreet? Wat ontbreekt?

**Ja, en een deel van de casussen sluit goed aan bij bewijs in de wiki.**
- *Zelfstandig denken en taal* (eerst zonder AI, dan AI-tegenargumenten, dan een mondelinge verdediging) past bij het sterkste experiment in de wiki. Middelbare scholieren die wiskunde oefenden met onbeperkte GPT-4, scoorden 48% hoger op de oefenopgaven en 17% lager dan de controlegroep op een toets zonder AI aan het eind van dezelfde les. Een tutorversie die alleen hints gaf, leidde niet tot verlies. De leerlingen merkten zelf niet dat ze minder hadden geleerd [W8]. Dat laatste pleit voor de mondelinge verdediging en het CGI: zelfrapportage is als bewijs onbetrouwbaar [W2][W8].
- *Toetsing en bewijs* past bij het advies om procesbewijs (probleemdefinitie, verificatie, governance) naast het product te beoordelen [W7]. Het AI100-rapport stelt dat thuisopdrachten, tentamens en programmeeropdrachten studenten niet langer betrouwbaar toetsen [W2].
- *AI en informatiekwaliteit* lijkt op een pilot die Liu e.a. voor marketing voorstellen, waarin studenten een AI-synthese toetsen aan primaire bronnen [W7]. In het Bastani-experiment gaf GPT-4 op de oefenopgaven in 51% van de gevallen het goede antwoord. De oefenscores van leerlingen daalden waar het model fout zat, dus ze controleerden de antwoorden kennelijk niet [W8].

**Praktijkopgaven die ontbreken:**
1. **Delegeren aan en toezicht houden op AI-agenten.** Bijvoorbeeld: ontwerp een werkproces waarin een agent een deel uitvoert, en bepaal per stap wat zelfstandig mag en waar een mens goedkeurt. De wiki geeft daar een toetsbaar criterium voor. Mensen willen vooral goedkeuren bij handelingen die onomkeerbaar en voor anderen zichtbaar zijn, zoals een mail aan een klant, en een preview vooraf werkt beter dan toestemming vooraf (een kleine studie, n=20) [W4]. Neem ook de bekende valkuilen mee: controles die na verloop van tijd tot een stempel verworden, en fouten die men op *"de AI"* afschuift [W4].
2. **Van pilot naar waarde.** Dit is de kern van bedrijfskunde, en de bijlage raakt het nauwelijks. In de praktijk is er wel toegang en weinig gebruik: in grote organisaties gebruikt naar schatting 5 tot 10% van de engineers agent-tools effectief [W5]. In een studie onder 210 Italiaanse startups had de bereidheid om AI te gebruiken geen significant effect op economische prestaties, en de mate van implementatie wel [W5]. In Nederland gebruikte in 2025 33% van de bedrijven met tien of meer werkzame personen AI, van 25% bij de kleinste tot 73% bij de grootste [W5]. Een opgave: onderzoek waarom een AI-pilot in een mkb-organisatie niet doorschaalt, en ontwerp uitkomstmaten in plaats van gebruiksmaten [W5].
3. **Schaduw-AI, beleid en vertrouwen.** 70% van de werknemers gebruikt gratis publieke tools, en 34% zegt dat er een AI-beleid is. Het gebruik stijgt, het vertrouwen daalt [W5]. Een opgave: stel een AI-gebruiksbeleid op samen met de mensen die het moeten naleven.
4. **Strategische besluiten met AI** (aanscherping van *Management en macht* of *Verandering en onzekerheid*). In een strategiesimulatie over acht jaar scoorden de nieuwste modellen van medio 2025 lager dan lichtere modellen van begin 2025 en lager dan MBA-studenten. Ze beschermden het kernbedrijf en investeerden te weinig in de nieuwe technologie. De auteurs noemen de vergelijking met studenten indicatief [W12]. Een opgave: laat studenten een strategieadvies van AI over meerdere perioden toetsen op die neiging. Zo wordt *"de epistemische autoriteit blijft bij de mens"* iets wat studenten oefenen.
5. **Vervanging van de eerste sport.** Volgens Liu e.a. leerden starters in instapbanen het *"tacit curriculum"*: wanneer je een getal vertrouwt, hoe je met onduidelijkheid omgaat, wanneer je een klant tegenspreekt [W7]. Hun voorstellen zijn korte sprints van twee tot vier weken voor mkb en publieke organisaties, betaalde micro-residencies van drie tot zes maanden, en instapfuncties die opleiding en werkgevers samen ontwerpen. Hogescholen kunnen dat volgens hen in korte cycli doen, binnen bestaande structuren voor werkplekleren en werkgeversnetwerken [W7]. De bijlage zegt niet hoe de opleiding deze leerfunctie overneemt, terwijl het addendum zelf aanneemt dat startfuncties verdwijnen [A].
6. **Welzijn en gelijke toegang.** Studenten die bang zijn voor AI experimenteren minder of vertrouwen er juist blind op. Liu e.a. vragen gelijke toegang tot tools en betaalde stages [W7]. Dit thema ontbreekt in de bijlage.

**Opgaven die aanscherping verdienen:**
- *Employability en identiteit* ("combineer verschillende domeinen"). In een veldexperiment leverden professionals met AI voorstellen die ook buiten hun eigen vakgebied evenwichtig waren. De wiki waarschuwt dat een goed resultaat nog geen verworven kennis is [W2][W6]. Toets dus ook wat de student zonder hulpmiddel van het andere domein weet.
- *AI en informatiekwaliteit*: voeg een foutenbudget en een verificatielog toe, zodat de correctienotitie te beoordelen is [W7].
- *Lerende organisatie*: de docentkant kan concreter met een tijdpad zoals Liu e.a. voorstellen. Jaar 1: richtlijnen, docentontwikkeling en een eerste module. Jaar 2: in elk kerngebied een getoetste activiteit waarvoor AI nodig is [W7].

### 4. Kloppen de aannames met wat er in de praktijk gebeurt?

| Aanname in het addendum | Wat de wiki laat zien | Oordeel |
|---|---|---|
| Entry-level banen verminderen; startfuncties worden steeds vaker geautomatiseerd | In de meest AI-blootgestelde beroepen daalde de werkgelegenheid van 22- tot 25-jarigen relatief met 13%, inmiddels 16 à 17% [W3]. In Europa krompen technische instapfuncties met 3% [W3]. Volgens RaboResearch heeft 64% van de taken in de zakelijke dienstverlening een hoog of potentieel automatiseringspotentieel, en daalt de vraag naar junioren in accountancy, advocatuur en consultancy [W3]. Daartegenover: met de breedste controles wordt de daling pas in 2024 significant, en eerdere dalingen komen waarschijnlijk door andere factoren [W3]. Goldman Sachs vindt nauwelijks verband tussen AI-blootstelling en werkgelegenheid [W3]. De oorzaak (AI, uitgestelde werving door onzekerheid, thuiswerken) is omstreden [W3]. | Deels. De richting klopt voor blootgestelde beroepen; omvang en oorzaak staan ter discussie. Formuleer voorzichtiger. |
| Managementrollen veranderen | De piramide wordt een diamant [W3]; AI-native bedrijven hebben minder managers [W3]; beslisbevoegdheid schuift omlaag [W4]. Het zijn vooral verslagen van bestuurders, zonder data [W3]. | Ondersteund. |
| AI-agenten rukken op; organisaties heroverwegen hoe ze werken | De adoptie is breed en ondiep: wel toegang, weinig gebruik; bereidheid is iets anders dan implementatie; in Nederland sterk afhankelijk van bedrijfsgrootte [W5]. | De richting klopt; de diepgang in de praktijk is lager dan de tekst doet vermoeden, zeker in het mkb. |
| Technologie neemt oordeel en verantwoordelijkheid niet over; de epistemische autoriteit blijft bij de mens | Bedrijven zeggen hetzelfde: het team dat een systeem beheert, blijft aanspreekbaar [W4]. Bij strategische keuzes over meerdere perioden blijft menselijk oordeel nodig [W12]. In de praktijk staat het principe onder druk: controles worden een stempel, toezicht verdwijnt omdat het weghalen ervan juist de winst is, en meer dan de helft van 70 bestuurders ziet de schuld naar *"de AI"* verschuiven [W4]. 90% ziet medewerkers te veel vertrouwen op AI-output die niet is getoetst [W2]. | Gedeeld als norm, onder druk in de praktijk. Behandel het als vaardigheid die je ontwerpt en oefent. |
| Oefenen met én zonder AI | Sterk gesteund door het Bastani-experiment [W8], en door bedrijven die eerst basisvaardigheid laten opbouwen [W2]. Nuance: toetsen die AI verbieden, raken achterhaald als het beroep AI gebruikt [W7]. In een studie bij klantenservicemedewerkers bleven die juist efficiënter werken toen de AI uitviel [W2]. | Ondersteund, met de nuance dat "zonder AI" vooral het leren dient, terwijl het beroepsproduct AI-gebruik veronderstelt. |
| Duurzame vermogens gaan voor toolbeheersing; employability boven employment | Gesteund: *"durable jobs… there's no such thing. But durable skills"* [W1]; BCG verwacht frequente bijscholing [W1]. Werkgevers vragen wel aantoonbare AI-vaardigheid [W1][W7]. | Ondersteund. |
| Paragraaf 5: AR/VR/XR, quantum, singulariteit | De wiki heeft hier vrijwel niets over. Eén werkgever, een Brits quantumcentrum, zoekt mensen die een toepassingsdomein kennen en weten wat quantumcomputing daarin kan bijdragen [W6]. | Niet te toetsen. De bijlage werkt deze paragraaf ook niet uit [A]. |

**Samengevat.** Het addendum volgt de lijn die ook in de wiki zichtbaar is: duurzame vermogens centraal, AI ingebed in het vak, oefenen met en zonder AI, toetsen op het proces. De vijf belangrijkste aanscherpingen op basis van de wiki:
1. Neem delegeren aan en toezicht houden op AI-agenten op in het studentprofiel en in de bijlage [W1][W4][W11].
2. Voeg een praktijkopgave toe over AI-adoptie en waardecreatie in organisaties [W5].
3. Beschrijf hoe de opleiding de leerfunctie van verdwijnende startfuncties overneemt [W7].
4. Geef per bekwaamheid waarneembare indicatoren [W10][W11].
5. Formuleer de aanname over entry-level banen voorzichtiger [W3].

**Bronnen achter de ankers**

- [W1] [[durable-skills|durable skills]]
- [W2] [[ai-deskilling|AI deskilling]]
- [W3] [[ai-employment-effects|AI employment effects]]
- [W4] [[agent-oversight-and-delegation|agent oversight and delegation]]
- [W5] [[enterprise-ai-adoption|enterprise AI adoption]]
- [W6] [[expert-generalist|expert generalist]]
- [W7] [[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs|Liu, Wang & Wijma 2026]]
- [W8] [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al. 2025]]
- [W9] [[2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy|Tambe 2025]]
- [W10] [[2026-05-07-globerson-et-al-scalable-measurement-durable-skills|Globerson et al. 2026]]
- [W11] [[2025-08-05-weidmann-xu-deming-measuring-leadership-skills-ai-agents|Weidmann, Xu & Deming 2025]]
- [W12] [[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark|Allen & McDonald 2026]]
- [A] het conceptaddendum zelf (bijlage bij de vraag), geen wikipagina

## 8. Trace artifact

Machine-readable provenance: [`2026-12-08-addendum-lop-bedrijfskunde-ai-query-trace.json`](2026-12-08-addendum-lop-bedrijfskunde-ai-query-trace.json)
