---
type: source
kind: report
title: "De impact van AI op beroepen: wat we nu weten"
author: ["Frank Eskes", "Joselyn Faber", "Freek Kalkhoven", "Frank Verduijn"]
publisher: "UWV (Uitvoeringsinstituut Werknemersverzekeringen), afdeling Arbeidsmarktinformatie en -advies"
url: "https://www.uwv.nl/assets-kai/files/0d270a28-fb80-4a4d-8b2a-a34c47e49c8b/impact-van-ai-op-beroepen-wat-we-nu-weten.pdf"
landing_page: "https://www.uwv.nl/nl/arbeidsmarktinformatie/trends-ontwikkelingen/invloed-van-ai-al-zichtbaar-in-sommige-beroepen"
press_release: "https://www.uwv.nl/nl/nieuws/uwv-effecten-van-ai-nu-al-zichtbaar-op-nederlandse-arbeidsmarkt"
date_published: 2026-12-09
date_ingested: 2026-12-09
length: "15 pages, read in full (text converted with PyMuPDF; the 10 charts read from the rendered pages, values approximate) + the same-day press release + NOS coverage (notes)"
raw: "../../raw/reports/2026-12-09-uwv-impact-van-ai-op-beroepen.md"
license: "Reuse allowed with attribution (colofon: 'Alles uit deze uitgave mag worden overgenomen, echter uitsluitend met bronvermelding')"
tags: [uwv, netherlands, government-agency, ww-uitkeringen, unemployment-benefits, vacancies, ai-employment-effects, occupational-exposure, ilo-gmyrek, customer-contact, financial-occupations, creative-occupations, translators, graphic-designers, marketing, ict-occupations, lawyers, administrative-occupations, starters, entry-level, post-editing, attribution, freelancers]
dynamic_capabilities:
  - digital-sensing/digital-scouting
  - digital-transforming/improving-digital-maturity
  - contextual/external-triggers
relationships:
  - type: supports
    target: 2026-06-25-raboresearch-ai-it-zakelijke-dienstverlening
    via: "the same ILO/Gmyrek occupational-exposure index applied to Dutch occupations: RaboResearch estimates automation potential for IT and business services, UWV reports realised WW, vacancy and employment figures for the most-exposed occupations; both describe executing and junior tasks declining while advisory and specialist work holds"
    confidence: 0.75
  - type: supports
    target: 2026-10-21-stanford-del-canaries-dashboard
    via: "most- vs less-exposed occupations diverging from 2024 onwards: US payroll employment by exposure quintile (Dashboard, with the authors' 2024 timing) and Dutch WW claimant counts for the 40% most-exposed occupations against the rest (UWV); both say their series are correlational"
    confidence: 0.65
  - type: contradicts
    target: 2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai
    via: "unemployment by AI exposure: a US CPS difference-in-differences finds no statistically significant gap since ChatGPT; Dutch WW claimant counts rise faster for the 40% most-exposed occupations from early 2024 (index ~133 vs ~101 by July 2026). Different country, outcome (unemployment rate vs benefit-claimant count index) and exposure index (Eloundou/observed vs ILO)"
    confidence: 0.6
---

# De impact van AI op beroepen: wat we nu weten (UWV, December 2026)

> **UWV's own framing (press release lead, 9 December 2026):** *Als het gaat om de effecten van AI op de arbeidsmarkt bleef het tot nu toe vooral bij toekomstbespiegelingen. UWV heeft nu voor het eerst onderzoek gedaan naar de ontwikkeling van WW-uitkeringen, vacatures en werkgelegenheid in een aantal beroepen over de voorbije jaren. Vooral bij klantcontactmedewerkers, financiële specialisten, reclame- en marketingspecialisten en verschillende creatieve beroepen ziet UWV duidelijke signalen van veranderende arbeidsvraag. Tegelijkertijd blijven de grote ontslaggolven waar soms voor wordt gevreesd vooralsnog uit.*

## TL;DR

The Dutch employee-insurance agency **UWV** looked for the first time at whether generative AI is visible in Dutch labour-market data rather than forecasts. It took the **40% of occupations most exposed to AI** on the ILO index (Gmyrek et al. 2025). It then compared their **WW benefit claims** (unemployment insurance), vacancies and, where available, employment with the other occupations, and interviewed 13 trade and professional bodies to interpret the figures. It is the wiki's first source built on Dutch administrative data about AI and work.

1. **A divergence from early 2024.** WW claims in the most-exposed group grow faster than in the rest from the start of 2024. By July 2026 the index reads about **133 against about 101** (January–March 2023 = 100, read from Figure 1). UWV calls this an indication, not proof.
2. **Three categories of occupation.**
   - *Clearly affected:* customer-contact staff, controllers, financial analysts, creative occupations (translators, authors, photographers, designers) and advertising and marketing specialists.
   - *AI plausible but mixed with other causes:* transport planners, secretaries up to mbo-3, lawyers other than advocaten (juristen), accountants, financial advisers and ICT occupations. Here AI looks like *"eerder een versneller dan een veroorzaker."*
   - *No visible effect where one was expected:* data entry, general and financial administrative staff, payroll administrators, specialised secretaries and advocaten. UWV's explanation is that digitalisation had already removed much of this work before generative AI.
3. **No mass layoffs.** *"Een massale AI-ontslaggolf is absoluut geen sprake."* The main effect is a **shift of tasks within occupations**, which can widen existing mismatches.
4. **Starters: signals, not data.** Trade bodies in finance, creative work, marketing and ICT report junior functions disappearing. UWV's own figures give *"geen eenduidig bewijs"* that young people are hit disproportionately.

## What was actually ingested

- **The full report**, 15 pages: summary, method, seven occupation-group sections, appendix 1 (the occupation selection, 49 rows, though the text says 48), appendix 2 (organisations consulted) and colofon. Converted with PyMuPDF, and all 29 footnotes kept with their link targets.
- **The ten figures are charts without data tables.** Values on this page were read from the rendered pages and are approximate; they are marked *(chart)*.
- **The press release** ([raw](../../raw/articles/2026-12-09-uwv-effecten-van-ai-nu-al-zichtbaar-op-nederlandse-arbeidsmarkt.md)), the URL this ingest started from. It summarises the report, and its quotes are from co-author Frank Verduijn. It does not link the report, which is linked from UWV's background page *Invloed van AI al zichtbaar in sommige beroepen* (same day).
- **NOS coverage** of the same day, kept as notes with short quotes ([raw](../../raw/articles/2026-12-09-nos-uwv-ziet-minder-werk-door-ai-notes.md)), for an outside researcher's reading (see *Reception*).
- **Not read:** the sources the report cites, including the SIEPR policy brief, the ESB article by RaboResearch on young workers, the AWVN member survey, UWV's 2025 forecast and its employer survey, the Boekmanstichting study and BCG 2023.

## Method

- **Exposure measure.** The ILO's refined global index of occupational exposure to generative AI (Gmyrek et al. 2025), following earlier work by RaboResearch. The 40% of ISCO unit groups with the highest scores were selected: **158 occupations**. A high score means the tasks *could* be done by AI, not that they are.
- **Narrowing.** From other research and sector knowledge, UWV judged an AI effect plausible for **48** of the 158. Some of these were dropped for lack of data (appendix 1 marks them *"Te weinig arbeidsmarktdata beschikbaar"*). Others showed *"Geen zichtbaar arbeidsmarkteffect"*: bookkeepers, credit staff, librarians, receptionists, travel agents, journalists, PR specialists and two kinds of sales representative.
- **Data.** UWV's own WW figures are the main measure, on the assumption that AI displacing jobs should show up as rising WW in those occupations. Vacancies and employment (CBS, including custom tables) are added where relevant, and **employment counts are used for creative occupations** because most there are freelancers (zzp'ers) without WW cover.
- **Interviews.** Where the figures stood out, UWV spoke with the occupation's trade or professional body: BNO, VIA, Auteursbond, Digitaal Talent Nederland, Nldigital, Landelijk WerkgeversServicepunt, NGTV, KSF, Rabobank, NJV, Evofenedex, Dupho and De Kunners.
- **Caveats UWV states.**
  - WW data say nothing about *why* someone claims.
  - AI can change work without changing employment.
  - Other explanations exist for every divergence.
  - For ICT, a high claimant growth on a fast-grown base partly reflects the base.
- **A gap the report does not close.** The report puts total WW growth at **+26%** (start of 2023 to summer 2026, juristen section) and **+30%** (January 2023 to July 2026, ICT section). In Figure 1 the least-exposed group ends near 101 and the most-exposed near 133 on a January–March 2023 base. The report does not say how the totals relate to the two groups, for example through claimants without a coded occupation.

## Findings by occupation group

| Group | WW / vacancies / employment | What the trade bodies say | UWV's reading |
| --- | --- | --- | --- |
| **Customer contact** (Fig. 3) | WW rises relatively strongly from 2024; ≈145 by July 2026 against ≈133 for the exposed group *(chart)*. Vacancies fall above average from mid-2024. | KSF: AI summarises calls, suggests answers, routes questions and handles standard ones. Complex, emotional cases stay with people. | Clearly affected. Fewer staff needed at mbo level; more hbo/wo and new specialist roles. Cost pressure also drives offshoring, and AI translation can help offshoring. |
| **Financial analysts** (Fig. 7) | WW ≈240 by July 2026 *(chart)*, driven by risk managers and treasurers. Vacancies fall. | Confirmed by the field. | Clearly affected. |
| **Accountants and controllers** (Fig. 7) | WW ≈165 *(chart)*, the bulk among controllers. Vacancies fall from mid-2024. | De Kunners: the process from financial administration to control is being taken over by AI, mainly at large firms. Accountants' signing and advisory work holds. | Controllers clearly affected; accountants in the mixed group. |
| **Financial advisers** (Fig. 7) | WW ≈115 *(chart)*. Investment advisers and bank business advisers rise strongly; private-client advisers fall. | Cost-cutting is the main stated reason; AI, mergers and branch closures play a part. | Mixed group. Advisory work is less exposed. |
| **Creative occupations** (Fig. 4, 5) | Employment 2022/23 → 2024/25: authors **−8%**, photographers **−10%**, translators and interpreters **+1%**, all occupations **+2%** *(chart)*. WW of graphic designers rose by more than half from June 2022 to February 2024. | NGTV: translators lose work to clients using AI, especially business clients, and *post-edit* AI output at lower rates; interpreters less affected (privacy). Auteursbond: copywriters and subtitlers hit. Dupho: clients make their own images with AI. BNO: execution automated, design shifts to concept and strategy, school-leavers struggle. Boekmanstichting: almost 20% of freelancers report less income from generative AI. | Clearly affected. Earlier UWV forecasts *"goeddeels"* coming true. |
| **Advertising and marketing specialists** (Fig. 8) | WW **more than doubled** since end 2022 (≈208, *chart*) against +37% for the ILO's most-exposed occupations; vacancies down by more than a fifth. | VIA: junior media planners, marketers, marketing managers and storyboard makers hit; repetitive, executing work declines. | Clearly affected. The report frames the shift as one from *augmentation* to *automation* as AI reaches the creative core. |
| **ICT occupations** (Fig. 9, 10) | Employment +40% (2020–2023, 158,000 more), then +5% (27,000) to mid-2026. WW claimants **3,310 → 6,420** (Jan 2023 → Jul 2026, **+94%**) against +30% for all WW. Vacancies stable and high. | Digitaal Talent Nederland: AI raises productivity but does not replace ICT staff; under-25s find it harder; seniors get extra checking and integration work. | Mixed group. Other causes include the post-COVID hiring boom, reorganisations in 2025, and a persistent skills mismatch. |
| **Juristen (non-advocaten)** (Fig. 6) | WW **+80%** from early 2023 to summer 2026, against +26% for all WW. | NJV does not recognise large job losses; generic legal roles may be more exposed; budget cuts in higher education also play a part. | Mixed group. |
| **Advocaten** (Fig. 6) | Slight WW rise in line with the total; under-35s not hit harder than over-35s. Demand rising since 2023. | — | No visible effect. |
| **Transport planners** (Fig. 2) | WW **+60% to 445** (mid-2023 to mid-2026), the only administrative occupation with a clear rise. | Evofenedex: consolidation, diesel prices and stagnating productivity; long-running digitalisation, with predictive AI on top. | Mixed group. |
| **Secretaries** | No above-average WW. Employment of the broad secretarial group fell sharply 2022–2023 (**−17%**) after a long decline; specialised secretaries (mbo-4/hbo) grow. | — | mbo-2/3 mixed; specialised: no effect. |
| **Data entry, administrative, financial-administrative, payroll** (Fig. 2) | WW claimants for data entry fell from almost 1,000 (H1 2016) to just over 300; the occupation is shrinking. Financial-administrative employment fell >16% (2022–2025), but WW stays well below average. | — | No visible effect. *"Het grootste digitaliseringseffect lijkt hier al te hebben plaatsgevonden voordat generatieve AI werd geïntroduceerd."* |

## Starters and young workers

The report is careful here. Its own data give *"geen eenduidig bewijs"* that young people are *"het kind van de rekening"*. It lists other research without settling it:
- a SIEPR policy brief (2026) finding indications that young people in exposed occupations find work harder;
- RaboResearch (in ESB, 2026) finding declining employment for Dutch young people in the most-exposed occupations;
- the employers' association AWVN, where only **12%** of member respondents saw fewer vacancy opportunities for starters than a year earlier.

The signals come from the field. Finance reports intake roles in controlling and analysis under pressure; creative bodies report young translators, copywriters and designers struggling to get a first job; marketing and ICT report junior functions disappearing while senior ones hold. In ICT WW data, the share of 25–35 and 35–45-year-olds rises sharply from end 2022 while the share of over-55s falls *(chart: 55+ from about 40% in 2019 to about 27% in 2026)*. UWV notes this could be firms not renewing young workers' contracts, possibly because of AI, or *last in, first out* in reorganisations.

## Shift of work, and productivity

- **Within occupations.** AI takes routine and executing tasks; work moves toward complex, specialist and strategic tasks. Customer contact moves to exceptions and complaints. Graphic design moves to concept and strategy. In ICT, checking, adapting and integrating AI-generated code gains on writing it. In finance, work moves toward advice and interpretation.
- **Skills.** Employers look for people who can use AI *and* have specialist knowledge. The release adds *"menselijke vaardigheden zoals analyse, creativiteit, communicatie en oordeelsvermogen."* Verduijn: *"De grote uitdaging voor de komende jaren is niet zozeer het verdwijnen van banen, maar het veranderen van beroepen."*
- **Productivity gains shrink as the frame widens.** Digitaal Talent Nederland's summary of studies, mostly on software developers:
  - +30–50% in small experiments;
  - +3–20% in larger studies of realistic work settings;
  - +2–4% in studies of firms and occupations with high exposure.
  
  The report reads this as AI making ICT staff more productive without replacing them. This is a second-hand summary; the underlying studies are not named.
- **Adoption.** Citing UWV's employer survey, 32% of Dutch employers used AI to a reasonable or large extent at the end of 2025, double the year before. Results measured in autumn 2026 are due in Q1 2027.

## Attribution

UWV separates AI from other causes throughout, and its middle category exists for that purpose. Two details bear on attribution:
- Reorganisations are sometimes announced *"om geld vrij te maken om te kunnen investeren in AI,"* and AI can serve as a stopgap until a scarce candidate is found, *"en daarmee aanleiding zijn om iemand die niet volledig voldoet niet aan te nemen."*
- WW data do not record why someone claims. Employers can give AI as a reason in collective-dismissal notifications under the WMCO, and **in Q3 2026 no employer did.**

## Reception

[NOS](../../raw/articles/2026-12-09-nos-uwv-ziet-minder-werk-door-ai-notes.md) quotes **Femke Cnossen** (Rijksuniversiteit Groningen): *"We zien nu voor het eerst wat er echt op beroepsniveau gebeurt."* Her caveat concerns the design: *"Het gaat vooral om mensen die hun baan verliezen. Wat je daarin niet ziet, zijn de jonge mensen die nog niet aan hun eerste baan zijn gekomen."* Her own study of whether graduates found work found no large effects in most fields except marketing, sales and business economics; NOS gives no reference for it. Verduijn calls UWV *"een beetje mythbusters"* for the occupations where the expected effect is absent.

## Dynamic-capabilities reading (Warner & Wäger)

Tagged against three [[warner-wager-process-model|W&W process-model]] cells:

- **`digital-sensing/digital-scouting`**: the report scans the labour market for the trend signal of a new technology, occupation by occupation, which is the scouting activity at national rather than firm level. Its readers are employers, policy makers and job seekers sizing up the trend.
- **`digital-transforming/improving-digital-maturity`**: its conclusion concerns workforce maturity. Employers recruit for AI use plus specialist knowledge, part of the workforce has experience in shrinking tasks, and the report asks how the Dutch workforce stays *"wendbaar"*.
- **`contextual/external-triggers`**: for translators, designers, photographers and copywriters, the trigger is clients changing behaviour and doing the work themselves with AI. The trade bodies describe this as the main cause of lost commissions.

## Source-to-source relationships

- **supports → [[2026-06-25-raboresearch-ai-it-zakelijke-dienstverlening|RaboResearch: Hoe AI de sectoren IT en zakelijke dienstverlening verandert]]**. Both apply the ILO/Gmyrek exposure index to Dutch occupations. RaboResearch measures automation *potential* by task and function; UWV measures realised WW, vacancy and employment figures for the most-exposed occupations. UWV says its occupation selection follows RaboResearch's approach (citing RaboResearch's ESB article, which is not in the wiki).
- **supports → [[2026-10-21-stanford-del-canaries-dashboard|Stanford DEL Canaries Dashboard]]**. Both compare most- and less-exposed occupations over time. The Dashboard uses US payroll employment by exposure quintile; with the broadest controls, its authors date the significant decline to 2024. UWV uses Dutch WW claimant counts, where the gap opens *"vanaf begin 2024"*. Both call their series correlational.
- **contradicts → [[2026-03-05-massenkoff-mccrory-anthropic-labor-market-impacts-ai|Massenkoff & McCrory / Anthropic: Labor market impacts of AI]]**. Both measure unemployment by AI exposure. Massenkoff and McCrory's US CPS difference-in-differences finds the gap change *"statistically indistinguishable from zero"*. UWV's claimant counts for the most-exposed occupations rise faster from early 2024. The measures differ: an unemployment rate against a count index of benefit claims; Eloundou-based observed exposure against the ILO index; the US against the Netherlands. Data periods also differ.
- *Considered, no typed edge:*
  - [[2026-04-28-brynjolfsson-canaries-coal-mine|Canaries in the Coal Mine]]: UWV does not test the age cut and says its data cannot settle it.
  - [[2026-03-01-humlum-vestergaard-still-waters-rapid-currents-nber-w33777|Humlum & Vestergaard]]: Danish register data on earnings and hours, a different outcome.
  - [[2026-09-08-hatzius-gs-macro-impact-of-ai-gdp-productivity-jobs|Hatzius / Goldman]]: occupation-level US correlations, method not shown.
  - [[2026-04-03-bcg-emerson-kropp-ai-will-reshape-more-jobs-than-it-replaces|BCG: AI will reshape more jobs than it replaces]]: a shared headline (*shift, not disappearance*), not a shared measurement.

## Related in this wiki

- [[2026-02-10-cbs-ict-gebruik-bij-bedrijven-2025|CBS, ICT-gebruik bij bedrijven 2025]]: AI use by Dutch firms with 10+ employed persons (33% in 2025), from the harmonised EU enterprise survey. UWV's 32% comes from its own employer survey.
- [[2026-06-01-lf-state-of-tech-talent-europe-2026|Linux Foundation, State of Tech Talent Europe 2026]]: an employer survey of European entry-level technical hiring.
- [[2026-10-01-dw-news-estonia-young-people-entry-level-jobs|DW News on Estonia]]: European youth unemployment, with AI one of five named causes.
- [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|Brynjolfsson, Li & Raymond: Generative AI at Work]]: productivity of customer-support agents with an AI assistant, the occupation UWV finds most clearly affected.
- [[ai-employment-effects-measurement-dispute]]: the open thread on why measurements of AI's employment effect disagree; it lists non-US evidence as missing.

## Linked entities and concepts

- **Concepts:** [[ai-employment-effects]], [[automation-vs-augmentation]], [[micro-productivity-trap]], [[durable-skills]], [[ai-washing]], [[warner-wager-process-model]].
- **Dangling** (single-source, deferred per the second-source promotion rule): the four authors, Frank Eskes, Joselyn Faber, Freek Kalkhoven and Frank Verduijn (arbeidsmarktadviseur, the contact named in the colofon). Also **UWV** as publisher, **Femke Cnossen** (RUG; quoted in reception, not an author), and **Gmyrek et al. / ILO**, which appears here and as RaboResearch's method but has no page.

## Provenance

Fetched 2026-12-09 from uwv.nl with plain curl (HTTP 200): the press release, the background page that links the report, and the PDF (415,042 bytes, 15 pages, created 9 December 2026). The PDF is kept locally beside its markdown (`raw/reports/2026-12-09-uwv-impact-van-ai-op-beroepen.pdf`, gitignored). Under the colofon's licence, the full text is reproduced in the committed raw markdown with attribution.
