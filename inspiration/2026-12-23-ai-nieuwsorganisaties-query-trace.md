---
type: query-trace
question: "Onderzoek wat de bronnen in de wiki zeggen over de betekenis van AI voor nieuwsorganisaties."
date: 2026-12-23
language: nl
trace: "2026-12-23-ai-nieuwsorganisaties-query-trace.json"
pages_used: 8
pages_ignored: 88
---

# Query trace — de betekenis van AI voor nieuwsorganisaties

## 1. Question

- **Original:** Onderzoek wat de bronnen in de wiki zeggen over de betekenis van AI voor nieuwsorganisaties.
- **Restated:** Wat zeggen de bronnen in de wiki over hoe AI het verdienmodel, het werk en de informatieomgeving van nieuwsorganisaties raakt, en wat ontbreekt?
- **Facets:** 1) F1 Verdienmodel en distributie: zoekverkeer, AI-crawlers, licenties en betaalmodellen voor uitgevers 2) F2 Journalisten als beroep: arbeidsmarkteffecten op journalistiek werk 3) F3 Informatie-ecosysteem: synthetische media, desinformatie, vertrouwen en de strijd om trainingsdata 4) F4 Lacunes: wat de wiki niet zegt over AI in nieuwsorganisaties (redactiegebruik, Nederlandse media)

## 2. Paths explored

One `wiki-retrieve.mjs --json -n 12` run on the verbatim Dutch question: 10 qmd hits, 78 ledger candidates, graph available (`--hops 1`, RRF, BFS). **None of the 78 candidates is about news organisations**: the Dutch phrasing pulled in Dutch-language monitors on healthcare and hospitals, and the graph stream fanned out from those seeds. The whole USE set therefore comes from one Step 5 expansion (bottom table).

**qmd hits** (relevance stream)

| # | Page | type | qmd score | fused | verdict |
|---|------|------|-----------|-------|---------|
| 1 | `wiki/sources/2026-03-09-rivm-monitor-digitale-zorg-2025.md` | source | 1 | 0.94 | IGNORE |
| 2 | `wiki/sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero.md` | source | 0.33 | 0.93 | IGNORE |
| 3 | `wiki/sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026.md` | source | 0.25 | 0.91 | IGNORE |
| 4 | `wiki/sources/2026-08-19-rohrer-goto-modern-enterprise-architecture-architecting-for-outcomes.md` | source | 0.17 | 0.90 | IGNORE |
| 5 | `wiki/sources/2026-12-01-wef-future-of-jobs-report-2027.md` | source | 0.14 | 0.88 | IGNORE |
| 6 | `wiki/entities/McKinsey & Company.md` | entity | 0.13 | 0.91 | IGNORE |
| 7 | `wiki/sources/2026-09-30-michael-miller-department-of-war-ai-adoption.md` | source | 0.11 | 0.86 | IGNORE |
| 8 | `wiki/sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler.md` | source | 0.10 | 0.81 | IGNORE |
| 9 | `wiki/entities/Y Combinator.md` | entity | 0.09 | 0.86 | IGNORE |
| 10 | `wiki/sources/2026-05-07-kiron-schrage-compound-benefits.md` | source | 0.08 | 0.80 | IGNORE |

**graph neighbours** (`--hops 1`, typed-edge stream)

| Page | reached via | hops | fused | verdict |
|------|-------------|------|-------|---------|
| `wiki/sources/2026-09-08-hatzius-gs-macro-impact-of-ai-gdp-productivity-jobs.md` | sources/2026-03-09-rivm-monitor-digitale-zorg-2025 --supports--> this | 1 | 0.47 | IGNORE |
| `wiki/sources/2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships.md` | sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero --supports--> this | 1 | 0.46 | IGNORE |
| `wiki/sources/2026-04-24-hu-yc-how-to-build-a-company-with-ai-from-the-ground-up.md` | sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero --supports--> this | 1 | 0.46 | IGNORE |
| `wiki/sources/2026-04-28-warner-wager-dynamic-capabilities-digital-transformation.md` | sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero --supports--> this | 1 | 0.45 | IGNORE |
| `wiki/sources/2026-05-24-erginbilgic-bloomberg-leaders-rolls-royce-turnaround-playbook.md` | sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero --supports--> this | 1 | 0.44 | IGNORE |
| `wiki/sources/2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook.md` | sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero --supports--> this | 1 | 0.43 | IGNORE |
| `wiki/sources/2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs.md` | sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero --supports--> this | 1 | 0.43 | IGNORE |
| `wiki/sources/2026-06-03-warren-yc-how-to-build-an-ai-native-services-company.md` | sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero --supports--> this | 1 | 0.42 | IGNORE |
| `wiki/sources/2025-12-11-deloitte-2026-global-health-care-outlook.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> this | 1 | 0.42 | IGNORE |
| `wiki/sources/2025-05-05-poon-jamia-health-system-ai-adoption.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> this | 1 | 0.41 | IGNORE |
| `wiki/sources/2025-07-15-european-commission-ai-deployment-healthcare-final-report.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> this | 1 | 0.40 | IGNORE |
| `wiki/sources/2026-04-09-dinakaran-yc-luminai-automating-americas-biggest-hospitals.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> this | 1 | 0.40 | IGNORE |
| `wiki/sources/2026-04-28-mit-sloan-ai-maturity.md` | sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026 --supports--> this | 1 | 0.39 | IGNORE |
| `wiki/sources/2025-07-02-joshi-venkatraman-fowler-expert-generalists.md` | sources/2026-08-19-rohrer-goto-modern-enterprise-architecture-architecting-for-outcomes --supports--> this | 1 | 0.39 | IGNORE |
| `wiki/sources/2026-08-14-blomfield-yc-building-structuring-ai-native-company.md` | sources/2026-08-19-rohrer-goto-modern-enterprise-architecture-architecting-for-outcomes --supports--> this | 1 | 0.38 | IGNORE |
| `wiki/sources/2026-05-21-allen-aws-london-exec-forum-agentic-team-structures.md` | sources/2026-08-19-rohrer-goto-modern-enterprise-architecture-architecting-for-outcomes --supports--> this | 1 | 0.37 | IGNORE |
| `wiki/sources/2026-08-24-ft-working-it-are-graduates-prepared-for-the-ai-era.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --supports--> this | 1 | 0.37 | IGNORE |
| `wiki/sources/2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --supports--> this | 1 | 0.37 | USE (promoted) |
| `wiki/sources/2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --supports--> this | 1 | 0.36 | IGNORE |
| `wiki/sources/2026-04-28-ftsg-convergence-outlook-2026.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --supports--> this | 1 | 0.36 | IGNORE |
| `wiki/sources/2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --supports--> this | 1 | 0.35 | IGNORE |
| `wiki/sources/2026-12-09-uwv-impact-van-ai-op-beroepen.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --supports--> this | 1 | 0.34 | USE (promoted) |
| `wiki/sources/2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --depends-on--> this | 1 | 0.34 | IGNORE |
| `wiki/sources/2026-05-01-lf-state-of-tech-talent-global-2026.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --supports--> this | 1 | 0.34 | IGNORE |
| `wiki/sources/2026-12-11-bloomberg-randstad-van-t-noordende-ai-at-scale-2027.md` | sources/2026-12-01-wef-future-of-jobs-report-2027 --supports--> this | 1 | 0.34 | IGNORE |
| `wiki/entities/Alex Singla.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.31 | IGNORE |
| `wiki/entities/Brooke Weddle.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.30 | IGNORE |
| `wiki/entities/Alexander Sukharevsky.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.30 | IGNORE |
| `wiki/entities/Bryan Hancock.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.30 | IGNORE |
| `wiki/entities/Chase Covington.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.29 | IGNORE |
| `wiki/sources/2026-06-24-mckinsey-ai-supercharging-software-development.md` | entities/McKinsey-&-Company --authored-by--> this | 1 | 0.29 | IGNORE |
| `wiki/sources/2026-07-01-bello-mckinsey-podcast-serial-builder-advantage.md` | entities/McKinsey-&-Company --authored-by--> this | 1 | 0.29 | IGNORE |
| `wiki/entities/Matt Banholzer.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.29 | IGNORE |
| `wiki/sources/2026-07-09-catlin-mckinsey-podcast-real-ai-advantage.md` | entities/McKinsey-&-Company --authored-by--> this | 1 | 0.28 | IGNORE |
| `wiki/entities/Lareina Yee.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.28 | IGNORE |
| `wiki/entities/Sean Brown.md` | entities/McKinsey-&-Company --employs--> this | 1 | 0.28 | IGNORE |
| `wiki/entities/Lucia Rahilly.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.28 | IGNORE |
| `wiki/entities/Rob Levin.md` | entities/McKinsey-&-Company --employs--> this | 1 | 0.28 | IGNORE |
| `wiki/sources/2025-11-05-mckinsey-state-of-ai-2025.md` | entities/McKinsey-&-Company --published-by--> this | 1 | 0.27 | IGNORE |
| `wiki/sources/2026-07-10-hugging-face-ceo-companies-done-renting-their-ai.md` | sources/2026-09-30-michael-miller-department-of-war-ai-adoption --supports--> this | 1 | 0.27 | IGNORE |
| `wiki/entities/McKinsey Global Institute.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.27 | IGNORE |
| `wiki/sources/2026-07-29-ng-washington-post-china-open-source-ai-competitiveness.md` | sources/2026-09-30-michael-miller-department-of-war-ai-adoption --supports--> this | 1 | 0.27 | IGNORE |
| `wiki/sources/2026-09-18-reuters-on-assignment-inside-chinas-ai-race.md` | sources/2026-09-30-michael-miller-department-of-war-ai-adoption --supports--> this | 1 | 0.27 | IGNORE |
| `wiki/sources/2026-09-30-yc-root-access-startup-industrial-base-dc.md` | sources/2026-09-30-michael-miller-department-of-war-ai-adoption --part-of--> this | 1 | 0.26 | IGNORE |
| `wiki/entities/Sebastien Lacroix.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.26 | IGNORE |
| `wiki/sources/2026-05-02-dutt-chatterji-ai-experimentation-to-transformation.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.26 | IGNORE |
| `wiki/entities/Michael Chui.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.26 | IGNORE |
| `wiki/sources/2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.26 | IGNORE |
| `wiki/sources/2026-06-11-mit-smr-agentic-ai-what-leaders-wish-they-knew-sooner.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-05-08-running-an-ai-native-engineering-org.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/entities/Roberta Fusaro.md` | entities/McKinsey-&-Company --employs--> this | 1 | 0.25 | IGNORE |
| `wiki/entities/Eric Lamarre.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-06-17-ng-langchain-interrupt-future-of-ai-agents.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-06-17-priest-atlantic-pwc-ai-agents-changing-business.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/entities/Kate Smaje.md` | entities/McKinsey-&-Company --part-of--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-06-18-dumra-mit-smr-dbs-everyone-an-innovator.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.25 | IGNORE |
| `wiki/sources/2026-07-08-de-smet-mckinsey-three-horizons-of-ai-transformation.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.24 | IGNORE |
| `wiki/sources/2026-11-19-george-hrncirik-ignite-becoming-a-frontier-firm.md` | sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler --supports--> this | 1 | 0.24 | IGNORE |
| `wiki/entities/Jared Friedman.md` | entities/Y-Combinator --part-of--> this | 1 | 0.24 | IGNORE |
| `wiki/entities/Sam Altman.md` | entities/Y-Combinator --part-of--> this | 1 | 0.23 | IGNORE |
| `wiki/sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise.md` | sources/2026-05-07-kiron-schrage-compound-benefits --supports--> this | 1 | 0.23 | IGNORE |
| `wiki/entities/MIT Sloan Management Review.md` | sources/2026-05-07-kiron-schrage-compound-benefits --published-by--> this | 1 | 0.23 | IGNORE |
| `wiki/sources/2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai.md` | sources/2026-05-07-kiron-schrage-compound-benefits --supports--> this | 1 | 0.22 | IGNORE |
| `wiki/sources/2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer.md` | sources/2026-05-07-kiron-schrage-compound-benefits --supports--> this | 1 | 0.22 | IGNORE |
| `wiki/entities/David Kiron.md` | sources/2026-05-07-kiron-schrage-compound-benefits --authored-by--> this | 1 | 0.22 | IGNORE |
| `wiki/entities/Pete Koomen.md` | entities/Y-Combinator --part-of--> this | 1 | 0.21 | IGNORE |
| `wiki/entities/Luther Lowe.md` | entities/Y-Combinator --part-of--> this | 1 | 0.21 | IGNORE |
| `wiki/entities/Tom Blomfield.md` | entities/Y-Combinator --part-of--> this | 1 | 0.20 | IGNORE |

**index.md / gap-expansion** (Step 5, one round)

Method: grep of wiki/index.md, then of wiki/sources, wiki/concepts, wiki/syntheses and wiki/threads, for journalis|newsroom|nieuwsredac|news organi|news industry|newspaper|news publisher|publishers|uitgever; a second pass for misinformation|disinformation|deepfake|nieman|Digital Trends|People Inc|news agent; a third for copyright|v. OpenAI|content farm|AI slop.

| Page | why added | verdict |
|------|-----------|---------|
| `wiki/concepts/agentic-web.md` | synthesis page for the publisher business-model shift: broken referral bargain, Google Zero, licensing market and its limits, evidence-quality debate (not in ledger) | USE [W1] |
| `wiki/sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet.md` | primary network-layer report: news hit first, 52% training crawls, Google's mixed-use crawler, 50+ publisher-AI deals, licensing will not replace lost revenue (not in ledger) | USE [W2] |
| `wiki/sources/2026-10-25-tremante-cloudflare-connect-open-agentic-internet.md` | crawl-to-referral ratios, Nieman Lab traffic table for ten tech titles, claim that most large news publishers have deals, payment options for small news players (not in ledger) | USE [W3] |
| `wiki/sources/2026-10-17-roth-verge-websites-closing-doors-to-ai-agents.md` | the only non-vendor source on the access side, written by a newsroom that also appears in W3's traffic table; licensing applied to agents, Amazon v. Perplexity (not in ledger) | USE [W4] |
| `wiki/sources/2026-11-10-ai100-ai-goes-mainstream-2026.md` | names journalism among fields AI disrupts; synthetic media ends photos/audio/video as trustworthy evidence; deepfakes +1,600%; training-data and copyright context (not in ledger) | USE [W7] |
| `wiki/concepts/responsible-ai.md` | 2024 election misinformation (traced by AFP Fact Check), public demand for laws against AI misinformation, data commons being priced (not in ledger) | USE [W8] |
| `wiki/sources/2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777.md` | journalists are one of 11 highly exposed occupations; precise null effects on earnings and hours in Danish registers (already in ledger as graph neighbour) | USE [W5] |
| `wiki/sources/2026-12-09-uwv-impact-van-ai-op-beroepen.md` | Dutch evidence: journalists listed under 'geen zichtbaar arbeidsmarkteffect', while adjacent creative occupations are clearly affected (already in ledger as graph neighbour) | USE [W6] |
| `wiki/concepts/answer-engine-optimization.md` | surfaced by the grep; the publishers-block / brands-unblock mirror is already stated in W1 §6 | IGNORE (redundant) |
| `wiki/sources/2026-06-09-cloudflare-investor-day-2026.md` | surfaced by the grep; upstream deck of W2; People Inc. deal case already in W1 §3; its media-vertical growth is Cloudflare revenue, not news-organisation data | IGNORE (redundant) |
| `wiki/sources/2025-04-28-gillespie-kpmg-trust-attitudes-and-use-of-ai-2025.md` | surfaced by the grep; its 87% demand for laws against AI misinformation is quoted in W8 | IGNORE (redundant) |
| `wiki/sources/2026-04-28-ai-index-report-2025.md` | surfaced by the grep; its election-misinformation case studies and C4 data-restriction figures are carried by W8 | IGNORE (redundant) |
| `wiki/sources/2026-11-19-wooldridge-stanford-hai-ai-goes-mainstream-ai100-seminar.md` | surfaced by the grep; companion seminar of W7; the talk skips synthetic media and deepfakes | IGNORE (redundant) |
| `wiki/concepts/generative-ai.md` | surfaced by the grep; the sea-of-sameness argument reaches the answer through W1 §5; its Trouw section is a newspaper reporting on the AI economy | IGNORE (redundant) |
| `wiki/concepts/ai-employment-effects.md` | surfaced by the grep; mentions journalists only as an observer vantage and one unsourced 'next-gen journalist' assertion | IGNORE (off-facet) |
| `wiki/concepts/durable-skills.md` | surfaced by the grep; NYT journalism appears only as an observer vantage on skills | IGNORE (off-facet) |
| `wiki/sources/2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs.md` | surfaced by the grep; NYT journalist reporting on software developers, not on newsrooms | IGNORE (off-facet) |
| `wiki/sources/2026-10-29-waterval-trouw-hoe-ai-alles-in-de-economie-verdringt.md` | surfaced by the grep; Dutch newspaper data story on AI and the economy; the paper is publisher, not subject | IGNORE (off-facet) |
| `wiki/sources/2026-09-18-swisher-lafrance-atlantic-festival-tech-economy-is-ai-reshaping-america.md` | surfaced by the grep; a tech journalist's power-and-accountability critique of the AI industry; nothing on news organisations' own position | IGNORE (off-facet) |
| `wiki/sources/2026-06-25-the-ai-factory-the-rewiring-of-indias-tech-industry.md` | surfaced by the grep; FT film on India's IT services; news organisation as publisher, not subject | IGNORE (off-facet) |

## 3. Ignore policy applied

- `off-facet` — semantically adjacent (qmd or grep pulled it in) but answers none of the four facets. Fired on all ten qmd hits, and on grep hits where a news organisation is the *publisher* of a source about AI elsewhere, not its *subject*.
- `below-threshold` — low `fused_score` (≤ 0.47) graph neighbours of off-facet seeds that no facet needs.
- `wrong-granularity` — person and organisation catalogue cards (McKinsey staff, YC partners, MIT SMR) reached via `part-of` / `employs` / `published-by` edges; no facet asks *who*.
- `redundant` — grep hits whose relevant claim is already carried by a stronger USE page; the page it duplicates is named.
- `decayed` and `superseded` did not fire: no candidate had `effective_confidence < 0.5` on a covered facet, and none carries `status: stale`.

## 4. Information ignored

| Page | reason-class | one-line reason |
|------|--------------|-----------------|
| `wiki/sources/2026-03-09-rivm-monitor-digitale-zorg-2025.md` | off-facet | Dutch monitor of digital care (healthcare); matched on Dutch 'monitor'/'organisaties' vocabulary, nothing on news |
| `wiki/sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero.md` | off-facet | Dutch print company rebuilt around AI; a business-media interview, not about news organisations |
| `wiki/sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026.md` | off-facet | AI monitor of Dutch hospitals; healthcare, not news |
| `wiki/entities/McKinsey & Company.md` | off-facet | consultancy catalogue card; no facet is about McKinsey |
| `wiki/sources/2026-08-19-rohrer-goto-modern-enterprise-architecture-architecting-for-outcomes.md` | off-facet | enterprise architecture talk; no news or publishing content |
| `wiki/sources/2026-12-01-wef-future-of-jobs-report-2027.md` | off-facet | broad global labour outlook; no journalism-specific finding on the wiki page (W5/W6 carry the occupation evidence) |
| `wiki/sources/2026-09-30-michael-miller-department-of-war-ai-adoption.md` | off-facet | AI adoption in US defence; off-topic |
| `wiki/entities/Y Combinator.md` | off-facet | accelerator catalogue card; off-topic |
| `wiki/sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler.md` | off-facet | AI-native organisation design in general; nothing on newsrooms |
| `wiki/sources/2026-05-07-kiron-schrage-compound-benefits.md` | off-facet | MIT SMR on compounding AI benefits in firms; nothing on news |
| `wiki/sources/2026-09-08-hatzius-gs-macro-impact-of-ai-gdp-productivity-jobs.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-03-09-rivm-monitor-digitale-zorg-2025; fused 0.47; about hatzius gs macro impact of ai gdp productivity jobs |
| `wiki/sources/2025-11-25-yee-mgi-agents-robots-and-us-skill-partnerships.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero; fused 0.46; about yee mgi agents robots and us skill partnerships |
| `wiki/sources/2026-04-24-hu-yc-how-to-build-a-company-with-ai-from-the-ground-up.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero; fused 0.46; about hu yc how to build a company with ai from the ground up |
| `wiki/sources/2026-04-28-warner-wager-dynamic-capabilities-digital-transformation.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero; fused 0.45; about warner wager dynamic capabilities digital transformation |
| `wiki/sources/2026-05-24-erginbilgic-bloomberg-leaders-rolls-royce-turnaround-playbook.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero; fused 0.44; about erginbilgic bloomberg leaders rolls royce turnaround playbook |
| `wiki/sources/2026-05-27-koomen-yc-lightcone-inside-yc-ai-playbook.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero; fused 0.43; about koomen yc lightcone inside yc ai playbook |
| `wiki/sources/2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero; fused 0.43; about giles wp intelligence new human machine workforce agentic ai jobs |
| `wiki/sources/2026-06-03-warren-yc-how-to-build-an-ai-native-services-company.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-27-scheffer-de-ondernemer-helloprint-ai-rebuild-from-day-zero; fused 0.42; about warren yc how to build an ai native services company |
| `wiki/sources/2025-12-11-deloitte-2026-global-health-care-outlook.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026; fused 0.42; about deloitte 2026 global health care outlook |
| `wiki/sources/2025-05-05-poon-jamia-health-system-ai-adoption.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026; fused 0.41; about poon jamia health system ai adoption |
| `wiki/sources/2025-07-15-european-commission-ai-deployment-healthcare-final-report.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026; fused 0.40; about european commission ai deployment healthcare final report |
| `wiki/sources/2026-04-09-dinakaran-yc-luminai-automating-americas-biggest-hospitals.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026; fused 0.40; about dinakaran yc luminai automating americas biggest hospitals |
| `wiki/sources/2026-04-28-mit-sloan-ai-maturity.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-03-16-mxi-ai-monitor-ziekenhuizen-2026; fused 0.39; about mit sloan ai maturity |
| `wiki/sources/2025-07-02-joshi-venkatraman-fowler-expert-generalists.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-08-19-rohrer-goto-modern-enterprise-architecture-architecting-for-outcomes; fused 0.39; about joshi venkatraman fowler expert generalists |
| `wiki/sources/2026-08-14-blomfield-yc-building-structuring-ai-native-company.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-08-19-rohrer-goto-modern-enterprise-architecture-architecting-for-outcomes; fused 0.38; about blomfield yc building structuring ai native company |
| `wiki/sources/2026-05-21-allen-aws-london-exec-forum-agentic-team-structures.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-08-19-rohrer-goto-modern-enterprise-architecture-architecting-for-outcomes; fused 0.37; about allen aws london exec forum agentic team structures |
| `wiki/sources/2026-08-24-ft-working-it-are-graduates-prepared-for-the-ai-era.md` | off-facet | FT film on graduates and AI in general; news organisation as publisher, not as subject |
| `wiki/sources/2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai.md` | redundant | aggregate US unemployment by exposure; the occupation-specific null for journalists is carried by W5 and W6 |
| `wiki/sources/2026-04-28-ftsg-convergence-outlook-2026.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-12-01-wef-future-of-jobs-report-2027; fused 0.36; about ftsg convergence outlook 2026 |
| `wiki/sources/2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-12-01-wef-future-of-jobs-report-2027; fused 0.35; about yotzov barrero bloom nber w34836 firm data on ai |
| `wiki/sources/2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027.md` | below-threshold | graph neighbour (depends-on) of off-facet seed sources/2026-12-01-wef-future-of-jobs-report-2027; fused 0.34; about gimbel hart wef road to davos future of jobs 2027 |
| `wiki/sources/2026-05-01-lf-state-of-tech-talent-global-2026.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-12-01-wef-future-of-jobs-report-2027; fused 0.34; about lf state of tech talent global 2026 |
| `wiki/sources/2026-12-11-bloomberg-randstad-van-t-noordende-ai-at-scale-2027.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-12-01-wef-future-of-jobs-report-2027; fused 0.34; about bloomberg randstad van t noordende ai at scale 2027 |
| `wiki/entities/Alex Singla.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/entities/Brooke Weddle.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/entities/Alexander Sukharevsky.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/entities/Bryan Hancock.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/entities/Chase Covington.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/sources/2026-06-24-mckinsey-ai-supercharging-software-development.md` | below-threshold | graph neighbour (authored-by) of off-facet seed entities/McKinsey-&-Company; fused 0.29; about mckinsey ai supercharging software development |
| `wiki/sources/2026-07-01-bello-mckinsey-podcast-serial-builder-advantage.md` | below-threshold | graph neighbour (authored-by) of off-facet seed entities/McKinsey-&-Company; fused 0.29; about bello mckinsey podcast serial builder advantage |
| `wiki/entities/Matt Banholzer.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/sources/2026-07-09-catlin-mckinsey-podcast-real-ai-advantage.md` | below-threshold | graph neighbour (authored-by) of off-facet seed entities/McKinsey-&-Company; fused 0.28; about catlin mckinsey podcast real ai advantage |
| `wiki/entities/Lareina Yee.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/entities/Sean Brown.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --employs-->; no facet is about who |
| `wiki/entities/Lucia Rahilly.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/entities/Rob Levin.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --employs-->; no facet is about who |
| `wiki/sources/2025-11-05-mckinsey-state-of-ai-2025.md` | below-threshold | graph neighbour (published-by) of off-facet seed entities/McKinsey-&-Company; fused 0.27; about mckinsey state of ai 2025 |
| `wiki/sources/2026-07-10-hugging-face-ceo-companies-done-renting-their-ai.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-09-30-michael-miller-department-of-war-ai-adoption; fused 0.27; about hugging face ceo companies done renting their ai |
| `wiki/entities/McKinsey Global Institute.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/sources/2026-07-29-ng-washington-post-china-open-source-ai-competitiveness.md` | off-facet | Washington Post interview on Chinese open-source AI: news organisation as publisher, not as subject |
| `wiki/sources/2026-09-18-reuters-on-assignment-inside-chinas-ai-race.md` | off-facet | a Reuters report about China's AI race: a news organisation reporting on AI elsewhere, not on its own sector |
| `wiki/sources/2026-09-30-yc-root-access-startup-industrial-base-dc.md` | below-threshold | graph neighbour (part-of) of off-facet seed sources/2026-09-30-michael-miller-department-of-war-ai-adoption; fused 0.26; about yc root access startup industrial base dc |
| `wiki/entities/Sebastien Lacroix.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/sources/2026-05-02-dutt-chatterji-ai-experimentation-to-transformation.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.26; about dutt chatterji ai experimentation to transformation |
| `wiki/entities/Michael Chui.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/sources/2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.26; about nadella hoffman possible ai future of the firm |
| `wiki/sources/2026-06-11-mit-smr-agentic-ai-what-leaders-wish-they-knew-sooner.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.25; about mit smr agentic ai what leaders wish they knew sooner |
| `wiki/sources/2026-05-08-running-an-ai-native-engineering-org.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.25; about running an ai native engineering org |
| `wiki/entities/Roberta Fusaro.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --employs-->; no facet is about who |
| `wiki/entities/Eric Lamarre.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/sources/2026-06-17-ng-langchain-interrupt-future-of-ai-agents.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.25; about ng langchain interrupt future of ai agents |
| `wiki/sources/2026-06-17-priest-atlantic-pwc-ai-agents-changing-business.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.25; about priest atlantic pwc ai agents changing business |
| `wiki/entities/Kate Smaje.md` | wrong-granularity | person/organisation card reached via entities/McKinsey-&-Company --part-of-->; no facet is about who |
| `wiki/sources/2026-06-18-dumra-mit-smr-dbs-everyone-an-innovator.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.25; about dumra mit smr dbs everyone an innovator |
| `wiki/sources/2026-07-08-de-smet-mckinsey-three-horizons-of-ai-transformation.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.24; about de smet mckinsey three horizons of ai transformation |
| `wiki/sources/2026-11-19-george-hrncirik-ignite-becoming-a-frontier-firm.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-06-02-architecting-ai-native-organizations-redesign-work-at-scale-joe-beutler; fused 0.24; about george hrncirik ignite becoming a frontier firm |
| `wiki/entities/Jared Friedman.md` | wrong-granularity | person/organisation card reached via entities/Y-Combinator --part-of-->; no facet is about who |
| `wiki/entities/Sam Altman.md` | wrong-granularity | person/organisation card reached via entities/Y-Combinator --part-of-->; no facet is about who |
| `wiki/sources/2025-11-18-ransbotham-kiron-mit-smr-bcg-emerging-agentic-enterprise.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-07-kiron-schrage-compound-benefits; fused 0.23; about ransbotham kiron mit smr bcg emerging agentic enterprise |
| `wiki/entities/MIT Sloan Management Review.md` | wrong-granularity | publisher catalogue card reached via a published-by edge |
| `wiki/sources/2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-07-kiron-schrage-compound-benefits; fused 0.22; about maza a16z kavak rebuilding a company around ai |
| `wiki/sources/2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer.md` | below-threshold | graph neighbour (supports) of off-facet seed sources/2026-05-07-kiron-schrage-compound-benefits; fused 0.22; about forsgren macvean build core skills thrive ai era developer |
| `wiki/entities/David Kiron.md` | wrong-granularity | person/organisation card reached via sources/2026-05-07-kiron-schrage-compound-benefits --authored-by-->; no facet is about who |
| `wiki/entities/Pete Koomen.md` | wrong-granularity | person/organisation card reached via entities/Y-Combinator --part-of-->; no facet is about who |
| `wiki/entities/Luther Lowe.md` | wrong-granularity | person/organisation card reached via entities/Y-Combinator --part-of-->; no facet is about who |
| `wiki/entities/Tom Blomfield.md` | wrong-granularity | person/organisation card reached via entities/Y-Combinator --part-of-->; no facet is about who |
| `wiki/concepts/answer-engine-optimization.md` | redundant | the publishers-block / brands-unblock mirror is already stated in W1 §6 (gap-expansion hit) |
| `wiki/sources/2026-06-09-cloudflare-investor-day-2026.md` | redundant | upstream deck of W2; People Inc. deal case already in W1 §3; its media-vertical growth is Cloudflare revenue, not news-organisation data (gap-expansion hit) |
| `wiki/sources/2025-04-28-gillespie-kpmg-trust-attitudes-and-use-of-ai-2025.md` | redundant | its 87% demand for laws against AI misinformation is quoted in W8 (gap-expansion hit) |
| `wiki/sources/2026-04-28-ai-index-report-2025.md` | redundant | its election-misinformation case studies and C4 data-restriction figures are carried by W8 (gap-expansion hit) |
| `wiki/sources/2026-11-19-wooldridge-stanford-hai-ai-goes-mainstream-ai100-seminar.md` | redundant | companion seminar of W7; the talk skips synthetic media and deepfakes (gap-expansion hit) |
| `wiki/concepts/generative-ai.md` | redundant | the sea-of-sameness argument reaches the answer through W1 §5; its Trouw section is a newspaper reporting on the AI economy (gap-expansion hit) |
| `wiki/concepts/ai-employment-effects.md` | off-facet | mentions journalists only as an observer vantage and one unsourced 'next-gen journalist' assertion (gap-expansion hit) |
| `wiki/concepts/durable-skills.md` | off-facet | NYT journalism appears only as an observer vantage on skills (gap-expansion hit) |
| `wiki/sources/2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs.md` | off-facet | NYT journalist reporting on software developers, not on newsrooms (gap-expansion hit) |
| `wiki/sources/2026-10-29-waterval-trouw-hoe-ai-alles-in-de-economie-verdringt.md` | off-facet | Dutch newspaper data story on AI and the economy; the paper is publisher, not subject (gap-expansion hit) |
| `wiki/sources/2026-09-18-swisher-lafrance-atlantic-festival-tech-economy-is-ai-reshaping-america.md` | off-facet | a tech journalist's power-and-accountability critique of the AI industry; nothing on news organisations' own position (gap-expansion hit) |
| `wiki/sources/2026-06-25-the-ai-factory-the-rewiring-of-indias-tech-industry.md` | off-facet | FT film on India's IT services; news organisation as publisher, not subject (gap-expansion hit) |

## 5. Information used

| Anchor | Page | type | effConf | contribution |
|--------|------|------|---------|--------------|
| [W1] | `wiki/concepts/agentic-web.md` | concept | 0.74 | synthesis page for the publisher business-model shift: broken referral bargain, Google Zero, licensing market and its limits, evidence-quality debate |
| [W2] | `wiki/sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet.md` | source | — | primary network-layer report: news hit first, 52% training crawls, Google's mixed-use crawler, 50+ publisher-AI deals, licensing will not replace lost revenue |
| [W3] | `wiki/sources/2026-10-25-tremante-cloudflare-connect-open-agentic-internet.md` | source | — | crawl-to-referral ratios, Nieman Lab traffic table for ten tech titles, claim that most large news publishers have deals, payment options for small news players |
| [W4] | `wiki/sources/2026-10-17-roth-verge-websites-closing-doors-to-ai-agents.md` | source | — | the only non-vendor source on the access side, written by a newsroom that also appears in W3's traffic table; licensing applied to agents, Amazon v. Perplexity |
| [W5] | `wiki/sources/2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777.md` | source | — | journalists are one of 11 highly exposed occupations; precise null effects on earnings and hours in Danish registers |
| [W6] | `wiki/sources/2026-12-09-uwv-impact-van-ai-op-beroepen.md` | source | — | Dutch evidence: journalists listed under 'geen zichtbaar arbeidsmarkteffect', while adjacent creative occupations are clearly affected |
| [W7] | `wiki/sources/2026-11-10-ai100-ai-goes-mainstream-2026.md` | source | — | names journalism among fields AI disrupts; synthetic media ends photos/audio/video as trustworthy evidence; deepfakes +1,600%; training-data and copyright context |
| [W8] | `wiki/concepts/responsible-ai.md` | concept | 0.94 | 2024 election misinformation (traced by AFP Fact Check), public demand for laws against AI misinformation, data commons being priced |

## 6. Answer-element map

| Anchor | Answer element (claim) | Wiki page(s) | Section / span used |
|--------|------------------------|--------------|---------------------|
| [W1] | Het web ruilde content voor vindbaarheid, vindbaarheid voor bezoekers en bezoekers voor inkomsten; die ruil is gebroken | [[concepts/agentic-web]] | ## Working definition (item 1) |
| [W2] | Content wordt nog gecrawld maar bezoekers komen niet terug; uitgevers plannen voor Google Zero | [[sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet]] | ## TL;DR; ### Part I — the change |
| [W2] | Nieuws werd als eerste geraakt; retail, software, IT en financiële dienstverlening volgen | [[sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet]] | ### Part I — the change ('It is no longer only media') |
| [W1] | Uitgevers plannen voor 'Google Zero' | [[concepts/agentic-web]] | ### 1. Discovery has moved from search to answers |
| [W3] | Tremante beheert een lokale nieuwssite en zag menselijk verkeer en advertentie- en abonnementsinkomsten dalen | [[sources/2026-10-25-tremante-cloudflare-connect-open-agentic-internet]] | ### The premise |
| [W3] | Crawl-to-referral: Perplexity 3.400:1, OpenAI 606,5:1, Anthropic 486,6:1, Google 4,4:1 | [[sources/2026-10-25-tremante-cloudflare-connect-open-agentic-internet]] | ## Visual canon, still 3 |
| [W3] | Nieman Lab-tabel: tien techtitels −30% tot −97% (Digital Trends −97%, The Verge −85%, CNET −47%) | [[sources/2026-10-25-tremante-cloudflare-connect-open-agentic-internet]] | ## Visual canon, still 2 |
| [W2] | Google levert ~88% van het verwijsverkeer met één crawler voor zoeken en AI | [[sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet]] | ## TL;DR; ### Part II — the Google convergence problem |
| [W2] | Standaardblokkade sinds juli 2025; schaarste, onderhandelingsmacht, licenties; 50+ deals sinds 2023; collectieve licenties | [[sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet]] | ### Part II — the market |
| [W3] | De meeste grote nieuwsuitgevers hebben volgens Tremante een deal; bewering niet onderbouwd | [[sources/2026-10-25-tremante-cloudflare-connect-open-agentic-internet]] | ## TL;DR item 3; ## Scope and reliability |
| [W3] | Betalen bij toegang (private beta) en per hergebruik (in ontwikkeling); een kleine nieuwsorganisatie kan toegang weggeven om te groeien | [[sources/2026-10-25-tremante-cloudflare-connect-open-agentic-internet]] | ### Getting paid; ### From the Q&A |
| [W2] | Licenties 'largely bespoke and unlikely to fully replace lost referral, advertising, and affiliate revenue'; waardering onopgelost | [[sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet]] | ### Part II — the market |
| [W1] | Geen bron zet de licentiemarkt af tegen wat wegvalt | [[concepts/agentic-web]] | ## Debates and supersession ('Does licensing replace referral revenue?') |
| [W1] | Generieke content verliest verkeerswaarde; alleen onderscheidende content heeft een prijs | [[concepts/agentic-web]] | ### 5. Adaptation on the publisher's side |
| [W2] | AI-bedrijven licentiëren 'differentiated and premium content' | [[sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet]] | ### Part II — the market |
| [W1] | Uitgevers blokkeren crawlers voor onderhandelingsmacht, merken laten ze toe om geciteerd te worden | [[concepts/agentic-web]] | ### 6. The brand side (mirror of section 3) |
| [W4] | Sites als Yelp, Amazon en banken weren AI-agenten om licentie- of veiligheidsredenen; Amazon procedeert tegen Perplexity | [[sources/2026-10-17-roth-verge-websites-closing-doors-to-ai-agents]] | ## TL;DR; ### Who is blocking, and why |
| [W1] | Bijna al het bewijs komt van Cloudflare, dat de producten verkoopt; causaliteit open; The Verge is de eerste onafhankelijke bron en meet geen verkeer; confidence 0,75 | [[concepts/agentic-web]] | ## Debates and supersession (first two bullets); frontmatter |
| [W2] | Cloudflare verkoopt de producten waarvoor het rapport pleit | [[sources/2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet]] | ## Scope and reliability |
| [W4] | The Verge-artikel is een nieuwsbericht zonder meting | [[sources/2026-10-17-roth-verge-websites-closing-doors-to-ai-agents]] | ## Scope and reliability |
| [W5] | Journalisten zijn een van elf sterk blootgestelde beroepen; precieze nul-effecten op inkomen en uren; effecten >2% uitgesloten | [[sources/2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777]] | ## TL;DR item 1; ## Method and definitions (Occupations) |
| [W6] | UWV: journalisten onder 'geen zichtbaar arbeidsmarkteffect' | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Method (Narrowing) |
| [W6] | Auteurs −8%, fotografen −10%, copywriters en ondertitelaars geraakt, WW reclame/marketing meer dan verdubbeld | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Findings by occupation group (Creative; Advertising and marketing) |
| [W6] | WW-data tonen geen starters zonder eerste baan; freelancers buiten de WW, daarom werkgelegenheidscijfers voor creatieve beroepen | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Method (Data); ## Reception |
| [W6] | Het UWV-rapport gaat over journalisten als beroep, niet over redacties | [[sources/2026-12-09-uwv-impact-van-ai-op-beroepen]] | ## Method (Narrowing) |
| [W7] | AI100 noemt journalistiek, muziek en retail als sectoren die AI ontwricht, zoals het web; de pagina geeft daar geen onderbouwing bij | [[sources/2026-11-10-ai100-ai-goes-mainstream-2026]] | ## The twelve key takeaways (KT2) |
| [W7] | Synthetische media maakte een einde aan foto, audio en video als betrouwbaar bewijs | [[sources/2026-11-10-ai100-ai-goes-mainstream-2026]] | ## The twelve key takeaways (KT8) |
| [W7] | Deepfake-beelden +1.600% (2023–2025); 'slop' woord van het jaar 2025 | [[sources/2026-11-10-ai100-ai-goes-mainstream-2026]] | **Dangers (SQ10)**; **The public (SQ6)** |
| [W8] | Verkiezingsdesinformatie 2024 in >12 landen op >10 platforms; AFP Fact Check traceerde AI-beelden in Zuid-Afrika; meetbaar effect onduidelijk | [[concepts/responsible-ai]] | ### RAI dimensions can trade off (2024 election misinformation case studies) |
| [W8] | 87% wil wetten tegen AI-gegenereerde desinformatie (enquête in 47 landen) | [[concepts/responsible-ai]] | ## Public demand for regulation and assurance (added 2026-10-11) |
| [W7] | Fair use gesuggereerd door Amerikaanse rechters (2025); Anthropic-schikking van $1,5 mrd; uitwijken naar gelicentieerde en eigen data | [[sources/2026-11-10-ai100-ai-goes-mainstream-2026]] | ## The scaling era (The race for data) |
| [W8] | Beperkingen op AI-training op actief onderhouden domeinen 5–7% → 20–33%; delen van de data-commons krijgen een prijs | [[concepts/responsible-ai]] | ### The data commons is shrinking |
| [W1] | Pew-studie naar doorklikgedrag als ingest-doel dat de confidence kan verhogen | [[concepts/agentic-web]] | ## Debates and supersession (first bullet) |

## 7. Final answer

**Kern.** De wiki bevat geen bron die nieuwsorganisaties zelf onderzoekt: geen studie naar AI op de redactie en geen enquête onder uitgevers. Wat de bronnen wel zeggen, valt in drie lijnen. AI ondergraaft het verdienmodel van uitgevers, omdat lezers het antwoord in een chatbot krijgen en niet meer doorklikken. Journalisten horen tot de sterkst blootgestelde beroepen, maar in Deense en Nederlandse arbeidsmarktdata is nog geen effect te zien. En synthetische media tasten een fundament van nieuws aan: beeld en geluid gelden niet meer vanzelf als bewijs.

### 1. Het verdienmodel: het verkeer verdwijnt, licenties vullen het gat maar deels

- Het open web draaide op een ruil: content voor vindbaarheid in zoekmachines, vindbaarheid voor bezoekers, bezoekers voor inkomsten. Die ruil is gebroken. Content wordt nog wel gecrawld en gebruikt, maar de bezoekers komen niet meer in verhouding terug [W1][W2]. Uitgevers plannen voor "Google Zero", een web met weinig of geen verwijzingen vanuit zoekmachines [W1][W2]. Bronnen: [[agentic-web|Agentic web]], [[2026-07-01-cloudflare-content-independence-day-one-year-on-agentic-internet|Cloudflare, Content Independence Day (jul 2026)]].
- Volgens Cloudflare werd nieuws als eerste geraakt; retail, software, IT en financiële dienstverlening laten inmiddels hetzelfde patroon zien [W2].
- Michael Tremante van Cloudflare beheert zelf de nieuwssite van zijn Italiaanse geboorteplaats en zag daar het menselijke verkeer en de advertentie- en abonnementsinkomsten dalen [W3]. Bron: [[2026-10-25-tremante-cloudflare-connect-open-agentic-internet|Tremante, Cloudflare Connect (okt 2026)]].
- De verhouding is scheef. Per doorverwezen bezoeker crawlt Perplexity 3.400 keer, OpenAI 606,5 keer en Anthropic 486,6 keer; bij Google is dat 4,4 keer [W3]. Een tabel van Nieman Lab toont tien technologietitels die 30 tot 97 procent van hun piekverkeer kwijt zijn, onder meer Digital Trends (−97%), The Verge (−85%) en CNET (−47%) [W3]. De tabel toont een daling, geen oorzaak.
- Google is een apart probleem. Het levert ongeveer 88 procent van het verwijsverkeer, maar gebruikt één crawler voor zoeken en AI. Wie in Google vindbaar wil blijven, levert dus ook materiaal aan Google's AI [W2].
- Uitgevers reageerden met blokkeren. Sinds juli 2025 blokkeert Cloudflare AI-trainingscrawlers standaard op nieuwe domeinen. Volgens het bedrijf leidde dat tot schaarste, schaarste tot onderhandelingsmacht en onderhandelingsmacht tot licenties: sinds 2023 zijn er meer dan 50 overeenkomsten tussen uitgevers en AI-bedrijven gesloten, en collectieve licenties komen op [W2]. Tremante zegt dat de meeste grote nieuwsuitgevers inmiddels een deal hebben met een aanbieder van frontiermodellen, openbaar of niet. Die bewering onderbouwt hij niet [W3].
- Voor kleinere uitgevers zijn betaalmechanismen in de maak: betalen bij toegang via HTTP 402 (private beta) en betalen per hergebruik (in ontwikkeling). Een kleine nieuwsorganisatie kan er ook voor kiezen toegang weg te geven om te groeien [W3].
- Licenties vervangen het verloren verkeer niet. Cloudflare noemt de deals "largely bespoke and unlikely to fully replace lost referral, advertising, and affiliate revenue", en hoe je content waardeert is nog onopgelost [W2]. Geen bron in de wiki zet de omvang van de licentiemarkt af tegen wat wegvalt [W1].
- Strategisch betekent dit dat generieke content zijn verkeerswaarde verliest en alleen onderscheidende content nog een prijs heeft [W1]. AI-bedrijven licentiëren vooral "differentiated and premium content" [W2]. Uitgevers blokkeren crawlers om te kunnen onderhandelen, merken laten ze juist toe om in AI-antwoorden genoemd te worden. Het verschil zit in de vraag of content het product is of de reclame [W1].
- Ook buiten de uitgeverij gaan deuren dicht. The Verge, zelf een van de titels in de verkeerstabel, beschrijft hoe Yelp, Amazon en banken AI-agenten weren om licentie- of veiligheidsredenen, en hoe Amazon tegen Perplexity procedeert [W3][W4]. Bron: [[2026-10-17-roth-verge-websites-closing-doors-to-ai-agents|Roth, The Verge (okt 2026)]].

*Kanttekening bij dit deel.* Bijna al het bewijs komt van Cloudflare, dat de blokkeer-, analyse- en betaalproducten verkoopt waarvoor het pleit [W1][W2]. Of het verkeersverlies door AI-antwoorden komt of er alleen mee samenvalt, is een open vraag: de data passen bij vervanging, maar ook bij seizoenseffecten en veranderingen in hoe bots worden ingedeeld [W1]. The Verge is de eerste onafhankelijke bron op dit onderwerp, en die meet geen verkeer [W1][W4]. De wiki houdt de confidence van het concept daarom op 0,75 [W1].

### 2. Journalisten als beroep: sterk blootgesteld, nog geen meetbaar effect

- Humlum en Vestergaard kozen journalisten als een van elf sterk blootgestelde beroepen in Denemarken, juist omdat effecten daar het eerst zichtbaar zouden moeten worden. Over die elf beroepen samen vinden ze in registerdata nul-effecten op inkomen en gewerkte uren; effecten groter dan 2 procent, twee jaar na ChatGPT, sluiten ze uit [W5]. De wikipagina geeft geen apart cijfer voor journalisten. Bron: [[2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777|Humlum en Vestergaard (NBER, 2026)]].
- UWV rekende journalisten tot de beroepen waar een AI-effect aannemelijk leek, maar vond in de cijfers "geen zichtbaar arbeidsmarkteffect" [W6]. Verwante creatieve beroepen zijn wel duidelijk geraakt: de werkgelegenheid van auteurs daalde 8 procent en die van fotografen 10 procent, volgens de Auteursbond verliezen copywriters en ondertitelaars werk, en de WW onder reclame- en marketingspecialisten is meer dan verdubbeld [W6]. Bron: [[2026-12-09-uwv-impact-van-ai-op-beroepen|UWV, De impact van AI op beroepen (dec 2026)]].
- WW-cijfers meten vooral baanverlies. Jongeren die nog geen eerste baan vonden, zie je er niet in, en freelancers vallen buiten de WW; voor creatieve beroepen gebruikte UWV daarom werkgelegenheidscijfers [W6].
- Het AI100-rapport van Stanford noemt journalistiek, naast muziek en retail, als sector die AI ontwricht zoals het web dat deed; inmiddels voegen creatieve sectoren, wiskunde en softwareontwikkeling zich in dat rijtje. De wikipagina geeft geen onderbouwing specifiek voor journalistiek [W7]. Bron: [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100, AI Goes Mainstream (nov 2026)]].

### 3. Het informatie-ecosysteem: beeld is geen bewijs meer

- Volgens AI100 heeft synthetische media een einde gemaakt aan de aanname dat foto's, audio en video betrouwbaar bewijs zijn [W7]. Niet-consensuele deepfake-beelden namen van 2023 tot 2025 met 1.600 procent toe, en "slop" werd het woord van het jaar 2025 van Merriam-Webster [W7].
- Bij de verkiezingen van 2024 dook AI-desinformatie op in meer dan twaalf landen en op meer dan tien platforms. In Zuid-Afrika traceerde AFP Fact Check, van persbureau Agence France-Presse, AI-beelden die een partij in diskrediet moesten brengen. Het meetbare effect bleef onduidelijk [W8]. In een enquête in 47 landen wil 87 procent van de ondervraagden wetten tegen AI-gegenereerde desinformatie [W8]. Bron: [[responsible-ai|Responsible AI]].
- Om trainingsdata wordt gestreden. Amerikaanse rechters suggereerden in 2025 dat trainen onder fair use kan vallen, Anthropic schikte een zaak over illegaal verkregen boeken voor 1,5 miljard dollar, en AI-bedrijven wijken uit naar gelicentieerde en eigen data [W7]. Het aandeel actief onderhouden websites dat AI-training beperkt, steeg in een jaar van 5–7 naar 20–33 procent. De gedeelde databron krimpt dus niet alleen; delen ervan krijgen een prijs [W8].

### Wat de wiki niet dekt

- Hoe nieuwsorganisaties AI zelf inzetten, voor productie, verificatie, vertaling of personalisatie, staat nergens in de wiki. De vele bronnen van nieuwsmedia in de wiki (NYT, FT, Bloomberg, BBC, Reuters, Trouw) gaan over AI elders, niet over hun eigen sector (zie §4 van deze trace).
- Over Nederlandse nieuwsmedia zegt de wiki niets. Het UWV-rapport gaat over journalisten als beroep, niet over redacties [W6].
- Een onafhankelijke meting van verwijsverkeer, zoals de Pew-studie naar doorklikgedrag die Cloudflare als anker noemt, is het ingest-doel dat het verhaal over het verdienmodel het meest zou versterken [W1].

## 8. Trace artifact

Machine-readable provenance: [`2026-12-23-ai-nieuwsorganisaties-query-trace.json`](2026-12-23-ai-nieuwsorganisaties-query-trace.json)
