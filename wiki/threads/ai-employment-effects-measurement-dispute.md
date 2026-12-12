---
type: thread
status: open
opened: 2026-09-16
tags: [ai-employment-effects, measurement, methodology, entry-level, labor-economics, cross-source-comparison, identification-strategy]
---

# Thread: Why do credible measurements of AI's employment effect disagree by an order of magnitude?

## The question

Two well-resourced empirical shops have looked for AI's effect on employment and reported findings that are hard to reconcile. **Brynjolfsson and co-authors**, from ADP payroll microdata, report a **13% decline** in employment for workers aged 22–26 in the most AI-exposed occupations, growing to *"16 or 17%"* by August 2026. **Jan Hatzius and Goldman's Global Investment Research**, looking across occupations, report that *"the correlation is quite small. And in many cases we don't find anything"* — with an economy-wide magnitude of **10,000–15,000 jobs per month**.

Both are credible. Both are recent. **Is this a genuine empirical disagreement, or are they measuring different things and being read as if they were measuring the same thing?**

This thread exists because [[ai-employment-effects]] is the wiki's largest concept page and it now carries three positions on this question without a way to adjudicate between them. The concept page records the disagreement; this thread is where the work of resolving it belongs.

## Why it matters

Nearly everything downstream in the corpus depends on which reading is right:

- If the Brynjolfsson reading holds, the entry-level rung is being removed now, and [[durable-skills]], [[2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era|the apprenticeship-pipeline argument]] and the [[micro-productivity-trap]] prescriptions are urgent.
- If the Hatzius reading holds, the labour-market story is a decade-scale adjustment comparable to ordinary technological change, and the current alarm is mostly narrative — which is roughly what [[ai-washing]] predicts we should expect to see.
- The policy and curriculum consequences differ completely, and this is the question the user's teaching work most directly touches.

## The three positions currently in the wiki

| | [[2026-04-28-brynjolfsson-canaries-coal-mine\|Canaries]] / [[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity\|Brynjolfsson]] | [[2026-09-08-hatzius-gs-macro-impact-of-ai-gdp-productivity-jobs\|Hatzius / Goldman]] | [[2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era\|Brown / WEF–PwC]] |
| --- | --- | --- | --- |
| **Finding** | 13% → 16–17% decline, ages 22–26, most-exposed occupations | Correlation *"quite small"*; often nothing. 10–15k jobs/month | Dire headlines *"not backed up by evidence and data"*; some employers hiring 25% more juniors |
| **Unit** | Age cohort **within** exposure quintile | Occupation-level aggregate | Employer intentions |
| **Data** | ADP payroll microdata, monthly, 3.5–5M workers | **Unstated** | WEF–PwC employer survey |
| **Nets out AI-driven job creation?** | No | **Yes** (data-centre construction cited) | N/A |
| **Method published?** | **Yes**, in a paper | **No** | Report not ingested |
| **Direction** | Effect is real and growing | Effect is small or absent | Effect is overstated |

## The leading hypothesis

**These are not contradictory findings; they are findings at different levels of aggregation, and the disagreement may dissolve under decomposition.**

An effect concentrated in one narrow cohort (22–26) inside one slice of the distribution (the top exposure quintile) can be simultaneously:

- large and statistically robust *within that cell*, and
- invisible in an occupation-level aggregate, because the cell is small relative to the occupation, and because Hatzius explicitly nets the loss against AI-driven job creation elsewhere (data-centre construction) while Canaries does not.

If that is right, **both numbers are correct and the dispute is about which question you asked.** *"Is AI removing entry-level jobs in exposed occupations?"* and *"Is AI moving the aggregate employment level?"* have different answers, and conflating them produces the appearance of a fight.

**Nothing currently in the corpus tests this.** It is the most plausible reconciliation, not an established one.

## A complicating third factor

[[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|Sundararajan]] adds a confound that neither measurement separates out: COVID-era remote restructuring independently lowered the return on junior hires, on the same timeline. *"It's one thing if you're in the organization 5 days a week absorbing from these senior people. It's another if you're in strategically two or three days a week."*

This matters for the identification strategy specifically: **AI-exposed occupations are disproportionately the ones that went remote.** An occupation-exposure design that compares exposed against less-exposed occupations may be partly picking up an attendance effect rather than an automation effect. Sundararajan does not claim this defeats the payroll finding, and neither does this thread — but no source in the corpus separates the two.

## What would resolve this

In rough order of how decisive each would be:

1. **The Goldman methodology.** Hatzius states results without showing any method — no data source, no specification, no sample. If GIR has published the underlying note, ingesting it would let the two designs be compared directly instead of compared through an interview. **This is the single highest-value acquisition for this thread.**
2. **A replication of Canaries at the occupation level.** Does the Brynjolfsson effect survive aggregation from the 22–26 cell to whole occupations? If the authors or anyone else has run this, it tests the leading hypothesis directly. **Partly answered 2026-11-04** by the Canaries Dashboard; see the evidence update below.
3. **A source that nets job creation the same way on both sides.** Hatzius offsets against data-centre construction; Canaries does not offset at all. A like-for-like comparison would isolate how much of the gap is the offset.
4. **Anything separating the remote-work confound from the AI confound.** A design exploiting variation in return-to-office policy within exposure level would do it. Nothing in the corpus attempts this.
5. **Non-US evidence.** **Partly answered 2026-12-09** by UWV's Dutch WW-claims series; see the evidence update below. Both measurements are US. [[2026-06-01-lf-state-of-tech-talent-europe-2026|The Linux Foundation's European survey]] and [[2026-06-25-raboresearch-ai-it-zakelijke-dienstverlening|RaboResearch's Netherlands sectoral work]] are in the corpus and use different instruments again; whether the disagreement replicates outside the US is untested.

## How this thread should resolve

Into a **synthesis page** if items 1 or 2 arrive and the decomposition hypothesis can be confirmed or rejected. The synthesis would state: what each design measures, at what unit, with what offsets, and under what conditions each number is the right one to quote.

If the evidence does not arrive, the thread stays open. **It should not be closed by picking the more congenial number**, which is the specific failure mode it exists to prevent — the corpus currently leans sceptical (Hatzius, Brown, [[2026-08-05-frey-bloomberg-trumponomics-why-ai-isnt-boosting-productivity|Frey]]) and the one source with a published method points the other way.

## Evidence update (2026-11-04): both levels in one sample

The [[2026-10-21-stanford-del-canaries-dashboard|Canaries Dashboard]] publishes the payroll series monthly, and it shows the occupation-level aggregate beside the age cells, from the same balanced ADP sample (September 2026, November 2022 = 100):

| | Least exposed fifth | Most exposed fifth | Gap |
| --- | ---: | ---: | ---: |
| Ages 22–25 | 108.4 | 87.7 | ~21 points |
| All ages | 108.2 | 103.9 | ~4 points |

Workers aged 22–25 were 7.4% of sample employment in November 2022. The dashboard itself calls the all-ages differences *"modest"*. **This is the decomposition the leading hypothesis predicted, now observed in one dataset with one method.** A large effect in a small cohort and a small effect in the aggregate are both there. Hatzius's *"quite small"* occupation-level correlation and Brynjolfsson's 16–17% cohort decline can both be right.

What it does not settle:

- **Offsets (item 3).** The all-ages series still nets nothing against AI-driven job creation elsewhere, and the balanced panel excludes firm entry and exit, so new AI-native firms are invisible to it.
- **Remote work (item 4).** Nothing here separates attendance from automation.
- **Causation and timing.** The dashboard calls its series correlational. It reports the authors' February 2026 update: with the broadest controls, the declines become statistically significant only in 2024, and *"the earlier declines are likely driven by non-AI factors."* The interest-rate confound is partly addressed there; the update itself is not yet in the wiki.

**Next acquisitions for this thread**, in order: the February 2026 update (*"Canaries, Interest Rates, and Timing"*) and the August 2026 revised paper (*"No Widespread Displacement, but the AI Employment Gap for Young Workers Has Widened to 19%"*), both linked from the dashboard; then the Goldman methodology (item 1), which is still missing.

**Status.** Still open. The leading hypothesis has moved from *plausible* to *observed for this dataset*. A synthesis needs items 1 or 3: Goldman's method, or a like-for-like treatment of offsets.

## Evidence update (2026-11-22): a consensus report holds both levels

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] does not treat the cohort effect and the aggregate null as a contradiction. Its SQ10 sets them side by side:
- Canaries for 22–25-year-olds, citing the **August 2026 revision's 19% gap**, the second acquisition this thread lists.
- Massenkoff and McCrory, and Humlum and Vestergaard, for null aggregate effects.
- Autor and Thompson against "exposure" as a predictor.

It concludes there are *"meaningful bottlenecks to job loss"* and that *"jobs do not disappear with productivity gains."* That is the decomposition this thread calls the leading hypothesis, stated by a twelve-author panel. It adds no method that could settle the question: the report cites the studies and runs no new analysis. Its Five Years On section adds an internal wrinkle, reading 2.7% U.S. productivity growth in 2025 as an early J-curve, while Key Takeaway 4 says AI is not yet visible in macro data. The 19% figure is now confirmed as the revision's headline, but the revision itself is still not in the wiki.

## Evidence update (2026-12-09): a first non-US administrative series

Item 5 asked whether the disagreement replicates outside the US. [[2026-12-09-uwv-impact-van-ai-op-beroepen|UWV's *De impact van AI op beroepen*]] is the first source in the wiki that measures AI exposure against Dutch administrative data. It uses WW benefit claims, vacancies and CBS employment for the 40% most-exposed occupations on the ILO index, with interviews to interpret outliers. What it adds to each position:

- **The cohort question (Canaries).** It does not test it. UWV says its own figures give *"geen eenduidig bewijs"* on young workers. Its one age cut, advocaten under and over 35, shows no difference. The ICT age shares point toward younger claimants, and the trade-body signals point the same way. A Groningen researcher quoted by NOS adds the structural reason the design cannot see it: WW counts job losers, not graduates who never got a first job. **This is the same blind spot as a separations-based design in the US**, and the Canaries paper attributes the US decline to *slowed hiring*, not separations. A benefit-claims series would miss the effect even if it were there.
- **The aggregate question (Hatzius, Massenkoff and McCrory).** It points the other way from the US nulls. Most-exposed occupations' WW claims diverge from the rest from early 2024, to roughly 133 against 101 by July 2026. That is a gap at **all ages**, in a **count of claimants**, not a rate. It is recorded as a `contradicts` edge against [[2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai|Massenkoff and McCrory]]. Two features weaken the comparison. ICT, the biggest mover, grew its workforce 40% before 2023, so claimant counts partly track the base. And the report gives total WW growth of +26% and +30% for nearly the same period, while its least-exposed line stays near 100. The report does not reconcile the two.
- **Timing.** The Dutch gap opens *"vanaf begin 2024"*, the year the Canaries authors' February 2026 update names for the US with the broadest controls. Two countries and two instruments show the same year. Neither series rules out the other causes it names: interest rates and reorganisations in the US update, reorganisations and economic headwinds in UWV's middle category.
- **Decomposition by occupation, not by age.** UWV's three-way split is itself a decomposition: *clearly affected*, *plausible among other causes*, and *no visible effect where one was expected*. Its third category is the most direct evidence in the corpus that exposure scores over-predict. Data entry, payroll and administrative staff top the exposure index and show nothing, because earlier digitalisation had already removed the work. That supports the Autor and Thompson objection to exposure as a predictor (cited in the AI100 update above) from administrative data rather than argument.

**What it changes.** The leading hypothesis was built on US data. In the Netherlands the *aggregate* gap is not small, but it is measured as claimant counts, so this does not yet contradict the hypothesis. A like-for-like test would need Dutch claimant *rates* by exposure, or Dutch payroll data by age. **New acquisition targets:** the ESB article by RaboResearch on Dutch young workers in exposed occupations (cited by UWV) and the SIEPR policy brief *What is really happening to jobs?* (cited twice). Item 5 is now **partly answered**: one non-US series, which supports the timing and the exposure split, and is silent on age.

## Evidence update (2026-12-12): a published-method aggregate, and a third unit

Two same-day publications by [[The Budget Lab at Yale]] bear on the *aggregate* side of the dispute.

- **The aggregate question.** The Lab's [[2026-12-01-yale-budget-lab-ai-labor-market-tracker|tracker]] compares AI-exposed with synthetic unexposed occupations in the CPS by synthetic difference-in-differences, a design documented in the Lab's own papers (not yet ingested). Employment-share and wage differences span zero in all 16 quarters since late 2022, and the Lab reads its results as *"not consistent with any large-scale disruption to date."* That gives the sceptical column a source with a published method, which the table above lacks for Hatzius. One panel does not fit the headline: the unemployment difference is positive in 15 of 16 quarters and excludes zero in 2023Q2–Q3 and 2025Q2–Q3 (2026Q3: +1.14, interval −0.19 to +2.48; unit ambiguous). The Lab's update does not discuss it.
- **The cohort question (Canaries).** Not tested. The tracker has no age-by-exposure cut. Its one view by age, the occupational dissimilarity between recent and older college graduates (annual means between 30.9 in 2022 and 33.6 in 2026 so far), measures occupational mix, is not split by exposure, and carries no reading from the Lab.
- **A third unit: the industry.** [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms|Kendall and Nunn]] set Census firm adoption against JOLTS hiring by industry. Hiring fell from 5.0% (2021Q4) to about 3.6% by late 2024 and has held since, while measured adoption rose from 6.5% to 25.5%, partly through a change of question wording. The authors name monetary-policy tightening as a likely cause of the low-hire, low-fire market. That is a second confound on the same timeline, beside Sundararajan's remote-work one, and neither the payroll design nor the exposure designs separate it. The wiki's per-industry correlations (on the source page) change sign in 10 of 15 series at the wording break, so they cannot carry a trend reading.

**What it changes.** Nothing in the leading hypothesis: an all-ages aggregate null without an age cut is what the decomposition predicts. It gives the sceptical side a published method. It also adds a US aggregate series whose unemployment panel leans positive; the [[ai-employment-effects]] Debates section records it beside Massenkoff and McCrory and UWV.

## Evidence update (2026-12-12): an employer forecast that separates gross from net

The [[2026-12-01-wef-future-of-jobs-report-2027|WEF's Future of Jobs Report 2027]] is a third kind of instrument beside payroll records and benefit claims: a survey of 1,568 large employers about 2027–2032, scaled to ILO employment counts. It belongs in the *employer intentions* column with Brown / WEF–PwC, but unlike that report it is read in full and states its method.

- **Gross against net.** Employers attribute 19 million created and 18 million displaced jobs to generative and agentic AI, net +0.4 million. The design shows how a large gross movement can coexist with a near-zero net. That is the aggregation point of the leading hypothesis, at a global scale rather than within an age cell. The report says its pattern *"matches"* firm-level evidence ([[2026-10-01-yotzov-barrero-bloom-nber-w34836-firm-data-on-ai|Yotzov et al.]]) and points the same way as the US and Danish nulls.
- **Age.** The report has no age breakdown. It cites the Canaries paper for entry-level declines and does not test it. Employers name early-career talent as the pool of rising importance most often (49%).
- **Netherlands.** Globally, employers expect data entry clerks to be among the steepest declines (−26%). UWV finds no visible effect for data entry and administrative staff in Dutch claims and attributes that to earlier digitalisation. One is a global expectation, the other a national outcome, so they do not test each other.
- **A voice on the cause.** On the [[2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027|companion podcast]], Martha Gimbel (The Budget Lab at Yale) says *"most economists feel there's something going on with entry-level jobs. It's really not clear that it's AI,"* and calls the Stanford study *"a subject of debate amongst researchers."* Her lab's [[2026-12-01-yale-budget-lab-ai-labor-market-tracker|tracker]], filed in the same batch, is the relevant measurement; see the update above.

**What it changes.** Nothing is resolved: an expectation to 2032 cannot confirm or reject a realised effect. It adds a published-method source to the *effect is small in net terms* side, and it decomposes gross and net explicitly, which item 3 asks for in another form.

## Related pages

- [[2026-12-01-yale-budget-lab-ai-labor-market-tracker]] — the Budget Lab's CPS-based tracker: churn and SDID comparisons, no age cut (2026-12-12 update).
- [[2026-12-01-kendall-nunn-yale-budget-lab-rapid-adoption-of-ai-by-firms]] — firm adoption against industry hiring, and the monetary-policy confound (2026-12-12 update).
- [[2026-12-01-wef-future-of-jobs-report-2027]] — the WEF employer survey: gross and net job effects to 2032, AI near net zero (2026-12-12 update).
- [[2026-12-09-uwv-impact-van-ai-op-beroepen]] — UWV's Dutch WW-claims series by AI exposure (2026-12-09 update).
- [[2026-10-21-stanford-del-canaries-dashboard]] — the monthly dashboard behind the 2026-11-04 evidence update.
- [[2026-11-10-ai100-ai-goes-mainstream-2026]] — the AI100 2026 report, which holds both levels together (2026-11-22 update).
- [[ai-employment-effects]] — the concept page carrying all three positions.
- [[ai-washing]] — the attribution-confound layer; relevant if the sceptical reading holds.
- [[automation-vs-augmentation]] — Hatzius's 25%-of-tasks decomposition (most exposure returns as time saved, 6–7% as elimination) is the augmentation reading of the same data.
- [[durable-skills]] — what the answer implies for what to teach.
- [[ai-maturity-measurement-comparison]] — the corpus's other open thread about instruments disagreeing; the same methodological lesson may apply to both.
