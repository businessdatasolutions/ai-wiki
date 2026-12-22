---
type: concept
aliases: ["AI deskilling", "ai-deskilling", "task composition shift", "deskilling"]
tags: [deskilling, task-composition, ai-employment-effects, occupations]
confidence: 0.95
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 55
relationships:
  - type: instance-of
    target: ai-employment-effects
    via: "task-composition shift is one specific mechanism within broader employment effects"
  - type: contradicts
    target: durable-skills
    via: "deskilling = which skills get hollowed out by AI; durable-skills = which skills resist substitution. Inverse measurement frames of the same labour-economics question"
quality_score: 0.99
quality_notes: ['1 near-empty section(s)']
---

# AI Deskilling

A specific mechanism by which AI changes work: **the task composition of a job shifts toward lower-education-content tasks because higher-education-content tasks are AI-handled**. The job persists; its content changes.

This is distinct from **displacement** (the job goes away) and from **wage compression** (pay narrows). Deskilling can occur even when employment and wages are stable.

## Working definition

Deskilling, in the [[Anthropic Economic Index]] sense ([[2026-04-28-anthropic-economic-index-q4-2025|fourth report]]):

- For each occupation, predict the education content of every constituent task.
- Identify which tasks are already covered by AI (using Claude.ai as a proxy).
- Compute what the *remaining* task mix looks like if AI-covered tasks are removed.
- If the average education content of remaining tasks is *lower* than the original average, the job is deskilled on this measure.

## Key claims

### First-order deskilling, on average ([[2026-04-28-anthropic-economic-index-q4-2025|Anthropic Economic Index, 4th report]])

- Tasks covered by Claude average **14.4 years** of predicted education (≈ U.S. associate's degree).
- All tasks economy-wide (employment-weighted) average **13.2 years**.
- Removing the AI-covered portion of jobs would, as a first-order effect, lower the education content of what remains — hence "deskilling."

### Most-affected occupations (per the report's worked examples)

- Technical writers
- Travel agents
- Teachers

### Counter-examples

- **Real estate managers** — move the *opposite* direction (AI covers their lower-education tasks; remaining tasks skew higher).

### Author caveat

> "We're not necessarily predicting that this deskilling will occur: it's possible that even if AI fully automated the tasks it currently supports, the labor market would dynamically adjust in ways that this analysis doesn't account for."

The report frames the analysis as a *useful first-order signal*, not a labor-market forecast.

## First-person developer worked example: Pia Torian ([[2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs|Thompson 2026 (NYT The Daily)]])

The wiki's first **first-person developer self-report** of measurable deskilling, surfaced in [[2026-04-14-thompson-the-daily-workers-letting-ai-do-their-jobs|Thompson 2026]]'s 75-developer survey:

- **Pia Torian** — *"reasonably newer developer"*; early-job employers required heavy [[Microsoft]] Copilot use; *"hundreds of prompts a day for months"*. Her self-report: *"this is actually degrading my own knowledge of code. I feel like I'm losing my ability to code."*

The senior-developer vantage Thompson surfaces is the **inter-generational worry**:

> *"They would tell me that it's great for us to have the AI agents because if they produce something wrong or flabby, we have the experience to look at that and go, 'That's not good. Do it again.' And they would all say, 'Well, what about the next generation? Are we going to discover 5 or 10 years from now that the next generation of software developers, you know, just simply don't have that deep code sense that lets them be really, really good engineers?'"*

The structural concern: code-review-of-AI-output competence depends on having previously developed *code sense* by writing code by hand. If new developers never go through that phase, the corrective-review skill never develops — leaving the team without anyone who can catch subtle bad-pattern AI output. This is **selection-instrument decay** at the human-capital layer: the senior developers who can spot bad AI work are also the developers who learned to code in the pre-AI era; their cohort is non-renewable.

Convergent with Sternfels' *"durable leadership skills"* framing (judgment, discontinuous-leap thinking) from a hiring vantage, and with [[2026-05-06-bockeler-engineering-of-ai-agents-context-harnessing-autonomy|Böckeler's]] *"you have to be this tall to ride the roller coaster"* — the skill required to *safely reduce supervision* is the skill agentic engineering is potentially eroding.

## The open question raised by the open-education vantage ([[2026-05-06-mit-ocw-future-of-mit-open-education|MIT OCW panel, May 2026]])

The final audience question of the [[2026-05-06-mit-ocw-future-of-mit-open-education|MIT OCW Future of Open Education panel]] (6 May 2026) raised the cognitive-impact concern directly at the supply-side institutional leadership:

> *"Several studies from MIT have shown that using AI to supplement learning can sometimes actually hinder those learning faculties in the brain. So my question is, how do you decide how much AI is enough?"*

The audio cuts off as Bertsimas begins his response — the wiki holds only the *question* with no first-party answer from MIT OpenLearning leadership.

The question's structural significance for this concept: it is the wiki's first articulation of de-skilling as an *open question MIT institutional leadership is being asked to resolve* — not merely a worker-side or industry-side worry. The Pia Torian first-person concern (Thompson 2026) and the senior-vs-junior inter-generational concern (Thompson 2026) now have an institutional-pedagogy-leadership counterpart. Open primary-source target: the underlying MIT studies on AI-as-pedagogical-supplement-vs-cognitive-load.

Convergent with the wiki's [[durable-skills]] concept from the *educational-supply-side* vantage: if AI tutors (AskTIM, personalised learning, AI translation) supply the floor-raised skills that vibe-coding-era developers will need, but also hinder the cognitive faculties needed to evaluate AI output, the open-education program inherits the de-skilling risk it is trying to mitigate. The question is unresolved in the wiki as of May 2026.

## The engineering-leadership countermeasure: "productive struggle" ([[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean 2026]])

[[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren and Macvean]] (Google I/O 2026 / Google's Developer Intelligence team) name **deliberate friction-preservation** as the engineering-leadership response to the deskilling concern. Their phrase is *"productive struggle"* — *"we have to carve out dedicated time during work hours so our devs can learn these tools and understand the systems they're building. Encourage them to manually do architectural walkthroughs or experiment with a new tool or approach so they can learn how tools handle different problems differently. **If you don't give them the space to build shared mental models, your team will drown in cognitive debt.**"*

Three practices the talk explicitly recommends as deskilling-counter-measures, all friction-preserving by design:

- **Re-implementation as a learning tool.** Don't accept the AI's first draft — instruct the AI to tear it down and reimplement, with documented reasoning for the different approach. Surfaces missing context and forces engineers to engage with multiple solution shapes rather than habituating to the first acceptable one.
- **Walkthroughs of "alien code".** Engineers explain code or system designs *they did not write*. Whiteboarding is *at a premium*; **analog approaches work incredibly well here** because they build the shared mental models AI generation alone doesn't produce. The senior-vs-junior code-sense concern Thompson surfaces (above) is addressed structurally: the whole team — not just the seniors — performs explanation work over AI output.
- **Skill files / rules files / agent profiles, version-controlled.** Codify team practices, expectations, institutional knowledge into agents reliably. *"Being forced to consistently reflect on what is a good behavior from an agent, that is a good way to remain sharp in your core engineering skills."* The deliberate-reflection mechanism converts agent-rule curation into ongoing tacit-to-explicit conversion.

The talk's framing is structurally important: deskilling is treated as a **leadership-managed cognitive-load problem**, not an inevitable consequence of AI adoption. *"You can't mandate a T-shaped developer inside a broken system."* The DORA-grounded **amplifier-and-mirror** framing carries through: AI doesn't deskill teams — *broken systems amplified by AI* deskill teams; well-aligned teams that preserve productive struggle hold their skill base.

Convergent with the wiki's [[durable-skills]] page (same source — Forsgren/Macvean appears in both as the **engineering-role-evolution vantage**), with [[2026-05-06-mit-ocw-future-of-mit-open-education|the MIT OCW]] *"how much AI is enough"* question, and with Sternfels' *aptitude-to-learn-novel-stuff* hiring shift — three different vantages (corporate-research / educational-leadership / consulting) converging on **deliberate-friction-preservation** as the deskilling countermeasure.

## The inverse frame: durable skills ([[2026-05-07-globerson-et-al-scalable-measurement-durable-skills|Globerson et al. 2026]])

If deskilling tracks *which skills get hollowed out by AI*, [[durable-skills]] tracks *which skills resist substitution* — the same labor-economics question viewed from the other side. The two frames carve up the labor-skill space:

- **Codified-and-AI-substitutable** — what deskilling depletes (information retrieval, formulaic generation, well-defined procedural tasks).
- **Open-ended-and-AI-resistant** — what durable-skills measures (collaboration, creativity, critical thinking; skills requiring grounding in social/contextual reality).

[[2026-05-07-globerson-et-al-scalable-measurement-durable-skills|Globerson et al. (Google Research 2026)]] provide the **first scalable operational measurement** for the durable-skills side via the Vantage / Executive LLM platform — large-N validation (188 participants, 373 conversations, Pearson 0.88 with human experts on creativity tasks). Without this measurement methodology, claims about which skills "should" be retained as AI handles more codified work were prescriptive without empirical anchoring. With it, the deskilling-vs-durable-skills carve becomes empirically tractable.

## Singapore governance + *"protect the junior learning path"* as active anti-deskilling discipline ([[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen / AWS London Exec Forum 2026]])

Jonathan Allen's AWS keynote names *"deskilling prevention"* as one of the explicit policy categories in the **Singaporean AI governance model announced at Davos 2026** — the only government governance framework Allen rates as adoptable. The framework's four principles (assess and bound risks up front, human accountability, technical controls across lifecycle, end-user responsibility) operationalise the anti-deskilling stance at the policy layer; **policy-as-code** is the implementation layer Allen prescribes for locking it down.

Paired with Allen's organisational counter-prescription: *"audit your seniority mix. Be prepared to bridge the gap from juniors to seniors, and protect that junior learning path."* This is the wiki's first AWS-vendor-altitude framing of **active anti-deskilling discipline** at the firm level — distinct from the [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|productive-struggle]] discipline at the individual-developer level. Allen's claim is structural: if firms cut the junior layer (the empirical anchor: 73% European-tech entry-hiring collapse, see [[ai-employment-effects]]), the senior layer cannot reproduce itself in 5–10 years. Deskilling-prevention via *junior-pipeline-protection* is therefore not an HR nicety but a multi-year-horizon firm-survival prescription.

## *AI brain fry* — cognitive-load deskilling as a second causal mechanism ([[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|Kropp et al. / BCG, HBR May 2026]])

The wiki has previously held [[2026-04-28-anthropic-economic-index-q4-2025|deskilling-via-task-composition-shift]] as the primary causal mechanism. [[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|Kropp et al.]] reference a prior BCG study naming a **second causal mechanism**: *AI brain fry* — *"mental fatigue from excessive use or oversight of AI tools beyond one's cognitive capacity."* Workers experiencing brain fry score **11% higher on minor-error frequency** and **39% higher on major-error frequency** than those not experiencing it. The Kropp et al. paper adds the *AI-employee framing* extension: when managers feel less need to fully engage in the cognitive burden of review (because *"Kevin"* drafted it, not a human colleague), scrutiny drops further — turning *over-reliance on AI* into a deskilling pathway through diminished review-engagement rather than task-composition shift. This is structurally distinct from the [[2026-04-28-anthropic-economic-index-q4-2025|Anthropic Economic Index]] *task-composition* mechanism — same outcome (skills decay), different upstream driver (over-engagement vs. task migration). Worth tracking as the wiki accumulates more cognitive-load-on-managers-of-agents evidence. *Open follow-up:* ingest the underlying BCG *AI brain fry* study directly.

## The Peron radiologist-training-on-normal-images gap ([[2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care|Peron / MIT SMR May 2026]])

The wiki's first **clinical-domain instance** of a *training-pipeline deskilling gap* — distinct from the task-composition mechanism (Anthropic Economic Index) and from the cognitive-load mechanism (Kropp et al. / BCG). The mechanism: when AI handles the *exemplar-of-normal* training-data class, downstream specialists lose the calibration-against-normal previously developed through volume practice.

The question Peron raises (from a recent radiologist-society meeting; currently unresolved):

> *"A few weeks ago I was with one of the radiologist medical societies and they were talking about — what if we could have AI defining all normal images and then radiologists will be looking at only abnormal? And someone in the audience raised their hand and said — well, how are we going to get the radiologist trained in what is abnormal if they are not going to be seeing normal?"*

The structural anchor: radiology has a clean *normal-vs-abnormal* binary that maps directly to a training-pipeline gap. New radiologists historically calibrate against *normal* by seeing many normals; if the AI-augmented workflow funnels them only to *abnormal* cases (the efficiency argument), the calibration-baseline they need for abnormal-detection erodes. **A third causal mechanism for deskilling**: training-pipeline class-imbalance under AI-assisted triage. Distinct from (a) [[2026-04-28-anthropic-economic-index-q4-2025|task-composition shift]] (the work *content* changes); (b) [[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|BCG AI-brain-fry]] (the *cognitive engagement* drops); (c) Peron's clinical-training-pipeline gap (the *exemplar distribution* in the training data downstream specialists see shifts).

Open follow-up: is this generalisable beyond radiology? Plausible candidates for the same pattern — security-operations analysts (if AI flags only true positives, analysts lose calibration against benign noise); fraud-review specialists (same logic); content-moderation reviewers (if AI bulk-removes obviously-violating content, reviewers see only edge-cases, losing calibration on what *clearly* violates). Worth tracking as the wiki accumulates evidence on whether the radiology pattern is domain-specific or domain-general.

## *AI-linked skill erosion* as an executive prescription ([[2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs|Giles / WP Intelligence May 2026]])

The wiki's first **executive-readership-altitude prescription** on deskilling-prevention. Giles names *Beware of AI-linked skill erosion* as one of the five executive recommendations at the close of his WP Intelligence report:

> *"As employees rely more heavily on agentic AI — Gartner says agents could handle a third of business decision-making by 2028 — they may eventually lose the know-how required to police agents effectively, and to spot ways to improve automated processes. To avoid this, companies can take a range of steps, from offering bonuses to workers to keep practicing skills such as coding to insisting on regular manual checks of key agentic systems."*

Two concrete counter-measures Giles names: (a) **bonuses for keeping practising load-bearing skills** (coding cited as the worked example) — pays workers to retain skills they would otherwise let atrophy under AI substitution; (b) **regular manual checks of key agentic systems** — periodic forced-disengagement of the AI to maintain human know-how on the underlying operations.

Convergent with [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen / AWS]]'s *protect the junior learning path* discipline and [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean]]'s *productive-struggle* discipline — Giles supplies the executive-readership news-survey altitude framing of the same anti-deskilling principle. The *Gartner agents-handling-one-third-of-business-decisions-by-2028* anchor is the forecast that makes the prescription feel urgent; if true, the *who-can-still-police-the-agents?* gap becomes a load-bearing firm-survival question by 2028-2030.

## The verification-discipline countermeasure: *everyone becomes a manager* ([[2026-06-12-argenti-hbr-thrive-alongside-ai-mindset-not-skillset|Argenti / HBR June 2026]])

[[2026-06-12-argenti-hbr-thrive-alongside-ai-mindset-not-skillset|Argenti]] (CIO, [[Goldman Sachs]]) sits on *both sides* of the deskilling tension — and that is what makes him a useful anchor here. On one hand he *prescribes* shedding execution habits (the banker should stop "producing every single line of content in a pitch deck"); on the other he names the discipline that prevents the shed from becoming erosion:

> *"Resist the temptation of taking AI output at face value. Check the sources, supervise, and verify outputs, or learn to do so if, until now, you have only relied on the product of your own work. An agentic future requires everyone to turn into a manager of sorts."*

The deskilling risk Argenti implicitly accepts (delegated execution atrophies execution skill) is bounded by a **new load-bearing skill**: source-checking, supervision, and output-verification — the "manager of sorts" competence. His **garbage-in/garbage-out** warning sharpens the stakes — *AI "makes garbage output look plausible,"* so the verification skill is harder, not easier, than checking human work. This is the *individual-habit* complement to Giles's *executive-prescription* framing above: Giles tells the firm to mandate manual checks; Argenti tells the worker the verification posture *is* the new job.

## *The apprenticeship model just broke* — the talent-pipeline mechanism ([[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Mollick / A Bit of Optimism June 2026]])

[[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Ethan Mollick]] supplies the cleanest general-audience statement of deskilling's **talent-pipeline mechanism** — the same concern Thompson's senior developers raise (above), elevated to a 4,000-year framing: *"We've trained specialists … via apprenticeship — juniors do grunt work, prove themselves, learn the ropes. That just broke."* The mechanism: every junior "knows less than ChatGPT," so juniors would rather use AI than do the grunt work, and managers would rather delegate to AI than to "a flawed human who takes forever" — "so everyone's just doing AI work to each other," and the org risks **losing the talent pipeline**. This is the *upstream-of-the-firm* version of the [[2026-04-28-anthropic-economic-index-q4-2025|task-composition]] mechanism: not only does the remaining task mix lose education content, the *path by which juniors acquire that content in the first place* erodes. Mollick stresses the problem is solvable ("we know the pedagogy — in-class testing, AI tutors, the calculator precedent") but requires "radical change in how we think about talent pipelines." Consistent with [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen's]] *protect the junior learning path* prescription and the [[durable-skills]] *experience-beats-AI-native* finding (the seniors who can evaluate AI output are a non-renewable cohort if the pipeline breaks). Per the [Lifecycle rules](../../CLAUDE.md#lifecycle) this single popularisation does not lift the concept's confidence; its value is naming the pipeline mechanism vividly.

## The consulting-panel restatement: obsolete-skills vs. durable-judgment ([[2026-06-24-mckinsey-ai-supercharging-software-development|McKinsey panel, June 2026]])

[[2026-06-24-mckinsey-ai-supercharging-software-development|Palaniappan, Harrysson & Linderman]] (McKinsey) name the deskilling question directly for software engineering, without introducing a new causal mechanism beyond the page's existing task-composition frame: as agents absorb spec-to-code implementation, **routine and boilerplate coding skills lose relevance**, while **problem framing, architecture decisions, prioritization, and business-context judgment** remain load-bearing — the video's title ("humans determine its impact") frames this retained judgment as the lever that decides whether AI's organizational effect is positive. This is a popular-consulting restatement of the same obsolete-vs-durable carve [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean]] make via DORA research (the evolved T-shaped engineer; "delegate tasks, not judgment") and Thompson's developer self-reports document empirically. Per [Lifecycle rules](../../CLAUDE.md#lifecycle) this single qualitative panel discussion does not lift the page's confidence; its value is a second, independent (McKinsey-consulting rather than Google-DORA) vantage naming the same obsolete/durable split specifically for the software-engineering discipline.

## Two August-2026 statements of the erosion risk, and an unresolved disagreement about schooling ([[2026-08-01-bbc-ai-decoded-why-isnt-ai-working-for-your-company|BBC AI Decoded]] + [[2026-07-31-collison-yc-startup-school-is-ai-breaking-the-lean-startup-playbook|Collison]])

**Dr Stephanie Hare**, on the BBC's *AI Decoded* panel, states the deskilling worry in its developmental form — and the disagreement it produced on air is more useful than either position alone. Her argument against a new England policy to teach 14-year-olds about AI used by local companies:

> *"These are really powerful tools that affect the cognitive abilities of adults with PhDs who were raised in an analog era. So if we put them onto children whose brains are still forming, who don't have that reading habit built in, who aren't used to writing and learning how to express ideas and thinking, they won't have what we all have — which is **decades of muscle memory and critical expertise to be able to look at an AI response and know it's wrong, know it's hallucinating.**"*

The mechanism she names is the one this page tracks under verification-competence: the ability to catch a wrong answer is a *residue* of having done the work manually, so it cannot be taught alongside the tool that removes the manual work. Her framing of the sequencing — "I would really like to see us get kids reading books the way they need to be before we start having them mess around with AI" — makes it an ordering claim rather than a prohibition.

**James Kuht separates the two questions** rather than disputing the mechanism: "you cannot shortcut expertise and developing critical thinking. I think that is separate from whether young people entering the workforce should be proficient at using AI." His composite target: "an 18-year-old who leaves school with good critical thinking skills, who is developing expertise, but who is also AI fluent is going to be extraordinary. And unfortunately, there's not many of them." The disagreement is left unresolved on air, and the wiki holds it that way — it is a genuine open question about *sequencing under a time constraint*, not a contradiction about the underlying effect.

[[2026-07-31-collison-yc-startup-school-is-ai-breaking-the-lean-startup-playbook|Patrick Collison]] supplies the same tension in miniature, from the practitioner side, and is unusually candid about not knowing the answer. Asked whether a prolific 16-year-old should still write their own Lisp dialect rather than prompting a model to do it: *"I don't know. I wonder a lot."* His analogy cuts toward acceptance — "it used to be really fun to write all this assembly and machine code and to optimize your instructions… and now we don't have to do that anymore. Compilers do it for us. **We don't mourn it too much.** And so maybe in the same way we shouldn't mourn source code" — before he declines to follow it: "but emotionally I miss it." His countervailing argument is the [[durable-skills|cognitive-L1-cache]] one: retrieval from an agent is far slower than retrieval from memory, and firms still pay "an enormous premium on cognitive ability," so "renouncing that before there's evidence that we've saturated those benefits would be premature."

Neither source is empirical — one is a broadcast panel disagreement, the other a founder's stated uncertainty — so neither moves this page's confidence. Their value is naming the **sequencing question** the page's empirical sources ([[2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care|Peron's]] radiologists trained without normal images, [[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Mollick's]] broken apprenticeship) imply but do not pose directly: if verification competence is a residue of manual practice, at what point in a career or an education can the manual practice safely stop?

**A national answer to the sequencing question (added 2026-11-16).** [[2026-11-15-reuters-china-nationwide-ai-education-2030|Reuters (Nov 2026)]] reports China's target of universal AI literacy in schools by 2030, with children introduced to basic concepts by age 6 and older pupils taught to *"understand AI logic, identify misinformation"* and use it in projects. China has no widely adopted framework for measuring pupils' AI literacy. A 13-year-old at a Beijing private school has his own rule, in the narrator's paraphrase: solve coding problems himself first, and ask AI for hints *"rather than complete answers."* The report measures neither learning nor its loss.

## The expertise-collapse trap — where the knowledge came from in the first place ([[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity|Brynjolfsson, August 2026]])

This page's most consequential addition, because it names a *managerial inference* that actively destroys the capability the technology depends on. From Brynjolfsson's own call-centre research: "**the less-skilled workers got the biggest boost from the LLMs**, and they were now performing almost as well as the most skilled workers." The reaction he encountered:

> *"Some of the folks [said] — 'oh, that's great, now we don't have to hire as many of those most skilled workers any more, because the less skilled workers are doing almost as well.' **And that's a very short-sighted approach, because where does that knowledge come from in the first place? It came from the most skilled workers.** In some ways they're even more valuable now, because they're not only answering a question for their own client, they're answering a question that **then gets replicated throughout the organisation.**"*

The structure is a stock-and-flow error: the model distributes a *stock* of expertise, and the firm reads the resulting levelling as licence to stop funding the *flow* that replenishes it. His prescription requires a firm "sufficiently forward-looking that they understand that and **don't just reward them on what they're doing today, but also how their knowledge creates value in the future.**" He generalises the same logic to content and copyright — incentives must keep human creators creating "so the LLMs can continue to become better and better," while over-rewarding creation starves downstream use, so "we need to rebalance the way we reward creation versus use."

This is the sharpest version on this page of the mechanism [[2026-05-31-peron-mit-smr-me-myself-and-ai-philips-interoperability-health-care|Peron's]] radiologists-trained-without-normal-images case and [[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Mollick's]] broken apprenticeship describe — and the first to locate the failure in an explicit *staffing decision* rather than in a training side effect.

## Two answers to the sequencing question ([[2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era|Brown / WEF-PwC]] + [[2026-07-13-haghighi-stanford-cs547-toward-ontological-multiplicity-in-ai|Haghighi, July 2026]])

[[2026-07-22-brown-wef-meet-the-leader-entry-level-jobs-in-an-ai-era|Brown]] reports a countermeasure from the WEF–PwC report that directly addresses the page's open sequencing question — *at what point can manual practice safely stop?* A large technology company still develops new coders in "**fundamental coding experience before they're sort of letting them loose into the AI world**… because they want coders who have got that **human judgment** — because at the end of the day, it's the humans that will be making the decisions, not the technology." Deliberate manual practice first, tooling second, on the explicit rationale that verification competence is what is being built. Against that he sets the pressure running the other way: employers now demand **7× more "seniorized" skills** at entry, i.e. exactly the competences that used to take three to four years of practice to form.

[[2026-07-13-haghighi-stanford-cs547-toward-ontological-multiplicity-in-ai|Nava Haghighi]] supplies a subtler variant that this page has not previously held. Her worry is not that people lose skills but that they lose *the awareness that a boundary is negotiable*: end-user authorship, including via vibe coding, does not automatically escape a system's built-in assumptions, because "**although ontological boundaries are questionable, people don't always know that they can question them.**" Her probe study found the entry point itself shaped what participants could conceive of categorising — nobody who started from the raw signal created categories for anything with fuzzy edges. Read onto this page: the deskilling risk includes *losing the disposition to interrogate the tool's framing*, which is upstream of losing the skill to check its output.

## Related concepts

- [[expert-generalist]] — a counter-case: [[2025-07-02-joshi-venkatraman-fowler-expert-generalists|Fowler et al.]] argue that practitioners who hold tool-independent fundamentals and *interrogate* AI output (rather than accept it) resist hollowing-out — the habit is "exactly the behavior needed to overcome the unreliability inherent in LLM-given advice."
- [[ai-employment-effects]] — broader labor-market consequences (displacement, hiring, wages, age effects)
- [[durable-skills]] — the inverse frame: which skills humans should retain and how to measure them
- [[automation-vs-augmentation]] — deskilling overlaps with automation when entire tasks are removed
- [[enterprise-ai-adoption]] — organizational decisions about which tasks to delegate

## Mentioned in

```dataview
LIST
FROM "wiki/sources"
WHERE contains(file.outlinks, this.file.link) OR contains(tags, "deskilling") OR contains(tags, "task-composition")
SORT file.name ASC
```

## Open questions

- Single-source coverage so far. A second source measuring task-composition shift via different methodology would strengthen the concept.
- How does deskilling interact with within-role equalizing effects observed in [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|customer-support productivity studies]]? Different units of analysis (across-task education content vs. within-occupation worker skill); a synthesis page may become warranted with a third source.

## Extraction without atrophy: the skill-file argument (added 2026-09-09)

[[2026-08-06-garry-tan-own-your-intelligence|Tan's keynote]] raises a risk adjacent to this page's usual subject but structurally different, and the difference is the point. This page mostly tracks **atrophy** — capability lost because it stopped being exercised. Tan describes **capture**: capability that remains fully intact in the worker and is simultaneously extracted, versioned and executable without them.

The mechanism is the skill file. *"A skill file is not a document. It's a piece of your cognition — how you do the thing, extracted from your head, written down, and executable. Every skill you teach an agent is you externalised."* The worked case is deliberately mundane: Maya, a support engineer, spends two years teaching her agents 40 skills — how to triage a P0 at two in the morning, how to de-escalate a customer about to churn, how to write a postmortem that prevents the next incident. Same 40 files, two futures:

> *"Version one: those files live in Maya's repo. She changes jobs. They go with her. Day one at a new company, she's operating with years of compounded judgment on tap… Version two: those files live in the company's repo under the company's IT policy. Maya leaves with nothing. The company keeps running her judgment without her. 40 files executing forever, and her name isn't even in the commit history. She didn't have a career. She had an extraction."*

The historical framing is the load-bearing part: *"Craftsmen own their tools. That's what made them free. The factory broke that — the loom belonged to the mill. The knowledge workers assumed we were safe because our tools lived in our heads where nobody could confiscate them. Skill files end that. For the first time in history, your cognition can be extracted, stored, versioned, and owned. The only question is by whom?"* His prescription — *"own your skills, because if you don't, your job becomes a skill file"* — is addressed to founders.

**Two reasons to hold this carefully.** First, it is an argument, not a finding: no measurement, and the speaker's audience is people who own their repos by default. Second, and more substantively, **the prescription may not be available to the worker it is addressed to.** Whether an employee can retain skill files developed on company time and company systems is a work-for-hire question the talk does not raise. If the answer is generally no, then the argument identifies a real asymmetry and offers a remedy only the already-advantaged can take — which is the more uncomfortable version, and the one this page should carry alongside the quotable one.

The connection to atrophy is worth stating too: a captured procedure that runs without its author is also a procedure its author stops performing. The two mechanisms are not alternatives; capture plausibly *causes* atrophy on a lag.

## Access versus acquisition — the question three 2026 sources ask and none answer (added 2026-09-15)

Three sources landed in one ingest, each arriving at the same unresolved question from a different method. Worth stating as a single open problem because the corpus is now accumulating restatements of it rather than answers.

**The experiment.** [[2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork|Dell'Acqua et al.]] found AI dissolving functional silos: commercial professionals produced technically balanced proposals, R&D professionals produced commercially balanced ones, each alone and each matching what a cross-functional pair achieved. The authors then ask the question themselves:

> *"Does AI-enabled boundary spanning foster genuine knowledge growth, or merely facilitate temporary access to existing expertise?"*

**The labour-market study.** [[2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy|Tambe]] documents algorithmic expertise dispersing into domain occupations and markets paying for it — but states plainly that his data *"does not distinguish between deep technological expertise and interactional expertise."* Employers are hiring for a bundle whose depth nobody has measured.

**The design study.** [[2025-04-26-wang-aideation-human-ai-collaborative-ideation-concept-designers|Wang et al.]] put a generative ideation tool into four commercial studios, where two kept using it in production afterwards. The paper never asks what a year of it does to a junior concept designer — in a craft where the apprenticeship *is* the career path.

**The shape of the problem.** Deskilling debates usually concern a skill someone had and lost. This is the harder case: a capability displayed **without ever being acquired**. A professional producing competent out-of-domain work has a real output and possibly no transferable knowledge, and nothing distinguishes the two states from the outside — including, plausibly, from the inside. [[2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork|The same experiment]] supplies the reason to worry about introspection here: its participants' self-assessment was **decoupled** from their measured performance.

No source in the corpus measures skill retention after AI-assisted boundary spanning. Until one does, treat "AI makes everyone a generalist" as a claim about **output**, never about **capability** — see [[expert-generalist]].

## Debates and supersession

Added 2026-09-15 — the page had accumulated five sections of tension without ever consolidating them, which the quality scorer was right to flag.

- **Atrophy versus capture versus never-acquired.** The page now tracks three distinct mechanisms that its own sections reached separately, and they are not the same phenomenon. **Atrophy** is capability lost because it stopped being exercised (the page's original subject). **Capture** ([[2026-08-06-garry-tan-own-your-intelligence|Tan]]) is capability fully intact in the worker and simultaneously extracted into an executable artifact. **Access without acquisition** ([[2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork|Dell'Acqua et al.]], [[2025-07-07-tambe-reskilling-workforce-for-ai-domain-expertise-algorithmic-literacy|Tambe]]) is competent output in a domain the worker never learned. They likely interact — capture plausibly causes atrophy on a lag — but a source measuring one says nothing about the others, and the page should stop treating "deskilling" as one thing.
- **Nobody has measured retention.** Every mechanism above is inferred from output or from labour-market composition. No source in the corpus tests what a professional can still do *without* the tool after sustained AI-assisted work. Until one does, every claim on this page is about capability display, not capability. *Partly answered (2026-12-04):* [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al. (PNAS, 2025)]] test it in high-school students. After practising with an unrestricted GPT-4 tutor, students scored 17% lower on a closed-book exam taken in the same session. This is a short-term result in a school, not after sustained work, so for professionals the bullet stands.
- **Introspection will not settle it.** The natural fallback — ask people whether they still have the skill — is undercut by the same experiment that raises the question: [[2026-06-12-dellacqua-cybernetic-teammate-field-experiment-genai-teamwork|Dell'Acqua et al.]] found self-assessment **decoupled** from measured performance, and [[ai-coding-productivity-evidence]] records that the decoupling runs in both directions depending on context. Self-report is not available as an instrument here. [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al.]] add a school case: students who practised with an unrestricted GPT-4 did not think they had learned less, and students with the guardrailed tutor thought they had done better on the exam, which they had not.
- **The equalising results and the deskilling results have not been reconciled.** Carried over from Open questions and still open: within-role productivity studies show AI compressing the gap between weak and strong performers, which reads as upskilling at the bottom. Whether that is durable capability or borrowed capability is exactly the access-versus-acquisition question, one unit of analysis down. One test now exists (2026-12-04): in [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al.]], both GPT-4 tutors narrowed the spread of grades during practice, and the spread on the exam without AI did not change. [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|Brynjolfsson, Li & Raymond]] found support agents still more efficient during AI outages, which they read as learning. See *Outages versus a closed-book exam* below.
- **No supersession events on this page.** No source here has been retired; the additions are accumulating mechanisms, not replacing claims.
- **A retention result, reported but not ingested (added 2026-10-08).** [[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Karunakaran]] summarises a new Autor et al. study in which junior attorneys lost much more performance than seniors when AI was taken away after about 90 days. If the paper says what he reports, it is the test the *"Nobody has measured retention"* bullet above asks for. That bullet stands until the paper itself is in the wiki. *Citation found (2026-12-12):* the [[2026-12-01-wef-future-of-jobs-report-2027|Future of Jobs Report 2027]] cites what is probably this paper (endnote 99): Autor, Rodchenko, Martin, Iscenko, Strand, Pearl and Ferere, *Does AI assistance enhance or erode expertise? Evidence from a three-month field experiment in patent drafting* (NBER Working Paper 35720, 2026). A patent task and three months match Karunakaran's account. The paper is an acquisition target; the bullet stands.
- **Built or eroded? (added 2026-11-07)** [[2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers|Bevilacqua et al. (2025)]] find executives describing problem framing and output filtering as skills they are developing. [[2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce|Goel (BCG, 2026)]] finds C-suite leaders seeing the same skills erode. Both rest on what executives say, and neither measures the skill. The difference may be one of level: executives building their own judgment while their organisations lose it lower down. **Open.**
- **Apprenticeship: broken or kept?** (added 2026-12-04) [[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Mollick]] says the apprenticeship model *"just broke"*, because juniors and managers delegate to AI instead of to each other. Goldman's CIO and HR head say theirs is *"still very much in play"*, with juniors learning by supervising agents ([[2026-12-02-argenti-arthur-goldman-sachs-exchanges-ai-workplace|Goldman Sachs Exchanges, Dec 2026]]). One is a general claim, the other a firm describing itself without data.
- **A learning-loss result cited second-hand (added 2026-12-04).** [[2026-11-24-nyt-dealbook-future-of-work-and-purpose|Ng on the DealBook panel]] cites an unnamed Penn study in which students who used AI chatbots did better on homework and 17% worse on the final exam. Checked the same day against the paper, now in the wiki as [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al. (2025)]]. The 17% is the arm with an unrestricted GPT-4. A second GPT-4 tutor that gave hints instead of answers showed no significant loss. The practice was in class, not homework, and the exam came at the end of the same session, not a final exam.
- **Outages versus a closed-book exam (added 2026-12-04).** Two experiments ask whether a gain made with AI remains once the AI is gone, and they report opposite outcomes. [[2026-04-28-brynjolfsson-li-raymond-generative-ai-at-work|Brynjolfsson, Li & Raymond]]: customer-support agents with months of AI suggestions stayed more efficient during software outages. [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al.]]: students who practised for 90 minutes with an unrestricted GPT-4 did worse on an exam without it. The settings differ in who learns, for how long, and in what the AI did: suggested replies to agents, or worked answers to students. **Open.**
- **Expert atrophy, reported again (added 2026-12-22).** [[2026-12-09-bailey-stanford-cs193t-staying-sharp-ai-for-learning|Bailey]] relays industry engineers who forgot routine coding after a year of AI use. Like the Autor et al. result Karunakaran summarises, it points to retention loss that is larger for novices but present in experts; unlike that result, it is anecdote. The *"Nobody has measured retention"* bullet stands.

## A retention test reported second-hand, and "judgment comes from execution" (added 2026-10-08)

[[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Arvind Karunakaran at a Stanford HAI seminar (Sep 2026)]] cites two studies that bear on gaps this page records. Neither paper is in the wiki; what follows is his summary.

- **Retention.** *"A new paper by David Autor and colleagues"*: on a patent-redlining task, AI raised junior attorneys' productivity more than seniors'. When the AI was taken away after about 90 days, the juniors made many more mistakes and could not apply the foundational knowledge they should have had; seniors' performance fell much less. This is the kind of test *Debates* says no source has run, and it bears on the equalising-versus-deskilling tension: the juniors' gain was real and did not survive removal of the tool.
- **Interdependent tasks.** A Berkeley PhD student and physician studied radiation oncologists whose peripheral tasks were handed to AI so they could focus on contouring. Speed and quality on the core task fell, because the tasks depend on each other. The page has not held this mechanism: losing performance on the core task by removing *adjacent* work.

His summary of both: *"If AI makes execution cheaper… the importance is just about judgment and verification and taste… but where does judgment come from? Where does taste come from? Comes from execution."* It is the expertise-collapse trap ([[2026-08-01-brynjolfsson-mckinsey-talks-talent-biggest-ai-opportunity|Brynjolfsson]]) stated as a constraint on job design. **Open:** ingest the Autor et al. paper. Until then the retention result is a speaker's report, and confidence is unchanged.

## Distributed de-skilling, and who stops learning (added 2026-11-04)

- [[2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce|Goel (BCG, The So What, Nov 2026)]]: BCG's name for skill loss spread thinly across a whole workforce is *distributed de-skilling*. *"We're not talking about support of cognition here. We are talking about substitution of cognition."* In a study of 70 C-suite leaders, more than half already see it and 60% expect a material business impact within a few years; 90% report overreliance on AI output that is not stress-tested; more than half see juniors building skills too slowly, and more than a third see mentorship slowing. The skills most at risk: problem framing and judgment. His counters are AI-free zones (an Indian bank's AI-free Friday sessions, a US telco's three-day AI-free hackathons, both unnamed), a code of conduct, and skill building reinforced by managers in daily work.
- [[2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai|Lakhani on Silicon Valley Girl (Oct 2026)]]: of the three ways consultants worked with AI, *"in terms of learning, self-automators do the worst because they have stopped thinking."* His rule for learners, credited to Stephen Wolfram: do the first integrals by hand to understand them, then let the machine do the next hundred and learn by watching it.
- Neither source measures skill loss: Goel's figures are leaders' perceptions, Lakhani's an observation from the BCG experiment.

## The skills executives are told to build are the ones at risk (added 2026-11-07)

[[2025-12-02-bevilacqua-ai-strategic-leadership-skills-top-managers|Bevilacqua et al. (Journal of Business Research, Dec 2025)]] interviewed 23 senior executives about the skills AI requires of top managers. One of the four they name, the **AI strategic co-thinker**, is built on what they call *filtering the AI outputs*: *"The quality of the AI response depends on how well you define the problem"*; *"We always ask: does this make sense in our context? Could it be misleading? What's missing?"*; *"AI can show you ten options, but only experience helps you pick the one that works in this environment."*

These are the two skills [[2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce|Goel (BCG)]] reports as most at risk from distributed de-skilling: problem framing and judgment. The paper treats them as executive skills to develop, through bootcamps, simulations and reverse mentoring. Goel treats them as skills that daily AI use erodes. The last quote relies on experience, which is the expertise-collapse question this page already holds: if juniors no longer build experience by doing the work, it is unclear where the next generation of executives gets the judgment to filter AI output. The paper does not ask it.

## Physicians' own concern (added 2026-11-07)

In the AMA's 2026 physician survey, 88% of US physicians say they are concerned about loss of skills, with early-career physicians the focus; 92% want AI training and 27% have had none ([[2026-03-12-ama-physicians-ai-survey|AMA survey]], read from secondary coverage because ama-assn.org was blocked).

## Cognitive surrender, and junior jobs that changed (added 2026-11-16)

[[2026-11-08-covington-slaney-mckinsey-strategy-room-agentic-transformation|Covington (McKinsey, Nov 2026)]] uses *cognitive surrender* for staff who *"let the AI chatbot do your job,"* which he has seen in junior colleagues and in clients, and expects people presenting agent-drafted decks to not *"really know what they're saying."* On headcount he reports the junior roles kept but changed: *"Does this mean we no longer need all these junior people?… Nope,"* with less time on decks and data irregularities and more on coaching initiative owners. The episode also hands to agents the consistency audit, *"where the most junior people on the TO spend the most of their time."* It does not say how juniors build judgment once that detective work moves to agents, the question [[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Karunakaran]] puts as *"where does judgment come from?… Comes from execution."*

## AI100 names de-skilling a systemic risk (added 2026-11-22)

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] returns to de-skilling four times:
- **SQ10** lists *"the long-term consequences of widespread AI use leading to the de-skilling of humanity"* among systemic risks, citing Shukla et al. (2025) on cognitive offloading.
- **The introduction** names the fear *"that smart machines will ultimately lead to a dumber human race."*
- **SQ8** says take-home essays, exams and programming assignments no longer assess students, and SQ9 worries that junior programmers will not reach senior level.
- **The conclusions** list *"preventing the de-skilling of students and workers"* among the challenges ahead.

SQ3 asks the design question: *"Can AI tutoring systems be designed to enhance human skill acquisition over time rather than creating dependency?"*

## Redesign early-career roles, do not automate them (added 2026-11-22)

[[2026-09-16-microsoft-becoming-a-frontier-firm-second-edition|Microsoft's Frontier Playbook, second edition (Sept 2026)]] takes a stated position on the pipeline problem: *"The temptation to simply automate junior work is strong. The consequence is hollowing out the apprenticeship pipeline that produces senior talent. We are doing the opposite."* Its PRAISE programme (*Preceptorship for AI in Software Engineering*) pairs new engineers with experienced mentors for two-way learning: *"the senior teaches craft; the junior teaches AI fluency."* It also puts learning prompts into daily work, for example through a Skill Advisor agent for engineers. It is an employer's statement of intent, with no data on how juniors fare.

## "I don't think I would have learned that if I didn't struggle" (added 2026-11-23)

An academic at [[2026-11-19-raimondo-holcomb-harvard-iop-managing-unemployment-ai-economy|Harvard's Institute of Politics (Nov 2026)]] asks what to tell students who ask why they should write an essay an AI can write. Gina Raimondo answers from her own economics degree: working through problem sets was *"how I learned to like think like an economist… I don't think I would have learned that if I didn't struggle through all those problem sets."* One person's recollection, offered as advice; it states the access-versus-acquisition question this page tracks from the learner's side.

## Juniors and seniors as one workforce (added 2026-11-23)

[[2026-11-22-mansour-lennys-podcast-everyone-becoming-a-builder|Sherif Mansour (Atlassian) on Lenny's Podcast (Nov 2026)]]: *"Juniors are not great at identifying AI slop because they don't have the domain expertise,"* while seniors *"can pick AI slop a mile away because they know the domain really well."* Atlassian hires more juniors than seniors and aims for *"a complementary workforce between the juniors and the seniors."* In its AI builder weeks, juniors show demos and tools while seniors *"focus on identifying slop, evals, quality problems."* The division of labour matches [[2026-09-16-microsoft-becoming-a-frontier-firm-second-edition|Microsoft's PRAISE programme]] in *Redesign early-career roles* above (*"the senior teaches craft; the junior teaches AI fluency"*). Neither source says how juniors acquire the domain judgment that lets seniors spot slop.

## The tacit curriculum: skills that are never formed (added 2026-12-04)

[[2026-01-28-liu-wang-wijma-business-school-genai-entry-level-graduate-jobs|Liu, Wang & Wijma (January 2026)]] describe the pre-career side of de-skilling. When AI does the routine entry-level tasks, graduates lose *"the countless micro-decisions (e.g., when to trust a number, how to handle ambiguity, and how to push back on a client request)"* that they used to learn under supervision. On this page the skill is lost before it is ever formed, not eroded in someone who had it. They add a behavioural risk: students who fear AI *"may either avoid experimentation or uncritically rely on tools, both of which undermine learning"*.

## Learning by supervising agents, and the talent-hole question (added 2026-12-04)

On [[2026-12-02-argenti-arthur-goldman-sachs-exchanges-ai-workplace|Goldman Sachs Exchanges (Dec 2026)]], host Allison Nathan asks: *"If AI is doing more of the doing, where will the learning take place?"* and *"are we setting ourselves up for a talent hole of senior roles?"* CIO [[Marco Argenti]] answers by redefining *doing*. Working with agents is *"by far not fire and forget"*; the chef with sous chefs is fully engaged *"even if they don't physically cut the carrots."* AI is *"the ultimate compression algorithm of time,"* so juniors iterate faster and must apply judgment more often: with *"a swarm of 10, 15 agents… multiple times per minute."* HR head Jacqueline Arthur sets a condition: *"when we're accelerating productivity, we're also accelerating capability."* Managers must explain *"why is the work changing? What was the judgment and context they applied?"* Host George Lee raises a second risk: compression gives the most ardent adopters *"more experiences per unit of time,"* which *"has the potential of creating divergences in performance."* The firm offers no data on how its juniors are developing.

## A 17% learning loss, cited without a name (added 2026-12-04)

On [[2026-11-24-nyt-dealbook-future-of-work-and-purpose|the DealBook panel (Nov 2026)]], [[Andrew Ng]] says *"AI chat bots are terrible for learning"* and cites *"a recent study from Penn"* showing a *"17% learning loss among students that use AI chatbots. You do better on the homeworks, worse on the final exam,"* because of *"cognitive offloading… have AI think for you."* Compounded over a school career or a working life, he fears *"catastrophic learning loss."* He does not name the study. Its description matches a field experiment by Hamsa Bastani and colleagues (Wharton, University of Pennsylvania): Turkish high-school maths students who practised with an unrestricted GPT-4 scored about 17% lower on the exam taken without it, while a tutoring version designed not to hand over answers showed no such loss. Checked the same day: it is that paper, now in the wiki as [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al. (2025)]]; see the next section. Ng runs an AI education company and, on the same panel, expects *"AI for learning"* to help close the gap.

## Measured: an exam taken without the tool (added 2026-12-04)

[[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al. (PNAS, June 2025)]] is the first paper in the wiki to measure what people can do once the AI is taken away, the gap the *Debates* section records. Karunakaran's account of the Autor et al. attorney study, above, is second-hand. The study is a preregistered field experiment at a Turkish high school in fall 2023, with nearly 1,000 students in about fifty maths classes.
- **Design.** In four 90-minute sessions, classes practised with textbook and notes only, with a ChatGPT-like GPT-4 tutor (*GPT Base*), or with a GPT-4 tutor whose prompt held the teacher's solution and hints and forbade giving the full solution (*GPT Tutor*). Then everyone took a closed-book exam on matched problems.
- **Practice scores** rose 48% (GPT Base) and 127% (GPT Tutor).
- **Exam scores without AI:** GPT Base students scored **17% lower** than control, and GPT Tutor students the same as control.

The authors' mechanism is the *"crutch"*. GPT Base students mostly asked for the answer and copied it. GPT-4's errors lowered their practice scores but did not carry over to the exam. Their engagement stayed at about two messages per problem across the sessions, while GPT Tutor students sent more over time and attempted more answers themselves. Two further results bear on this page:
- **Students did not notice.** GPT Base students did not think they had learned less.
- **The gap between weak and strong students** narrowed during practice; on the exam the AI arms showed no such narrowing.

The guardrails removed the harm without producing a gain. The study measures a same-day exam in one school and one subject, not skill after months of work, and its authors name these limits. The design answer to AI100's question (*"Can AI tutoring systems be designed to enhance human skill acquisition over time rather than creating dependency?"*, in *AI100 names de-skilling a systemic risk* above) is therefore partial: a tutor that withholds answers avoided the loss in the short term.

## Employers see skill erosion, and few act on it (added 2026-12-12)

[[2026-12-01-wef-future-of-jobs-report-2027|Future of Jobs Report 2027]] asked 1,568 large employers how they expect to handle four AI risks by 2032. Workforce skill erosion stands apart: 53% expect to observe it without addressing it, and 29% to mitigate it actively. For employee misuse the active share is 47%, and for unreliable outputs 43%. In every industry more employers observe skill erosion than mitigate it, and the gap is widest in electricity (71% against 14%). The report adds that whether AI builds or erodes unaided skill depends on prior expertise and on how AI is used. It cites Autor and co-authors, *Does AI assistance enhance or erode expertise? Evidence from a three-month field experiment in patent drafting* (NBER w35720, 2026). That is probably the study [[2026-09-30-lenk-karunakaran-stanford-hai-industry-conversation-instacart|Karunakaran]] describes, a patent task with the AI removed after about 90 days. On the [[2026-12-09-gimbel-hart-wef-road-to-davos-future-of-jobs-2027|companion podcast]], Coursera's CEO gives the mitigation share as 18%; the report's figure is 29%. The figures are employer perceptions, not measurements of skill.

## Different reps, more reps (added 2026-12-12)

Asked whether leaders will lean too hard on AI decision tools, a guest on [[2026-12-10-banholzer-lacroix-stumpner-mckinsey-strategy-room-always-on-strategy|Inside the Strategy Room (Dec 2026)]], not named at the handover, says AI does not replace the critical decisions and can *"open up decision points that you wouldn't be having without it."* Not seeing a signal is *"also… an implicit decision."* So *"the human loop will still be needed… you're still getting those decision reps, if you will. They're just different reps."* Another voice adds: *"more reps even potentially."* The claim is about senior decision makers, not juniors forming skills, and the episode does not test it. On the same show [[2026-11-08-covington-slaney-mckinsey-strategy-room-agentic-transformation|Covington]] named the opposite risk, cognitive surrender (above), and [[2025-06-25-bastani-generative-ai-without-guardrails-can-harm-learning|Bastani et al.]] measured a practice gain that disappeared once the tool was taken away. Whether "different reps" keep the judgment the episode wants to protect is open.

## Removed from the work that built the skill (added 2026-12-22)

[[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|The Anthropic Institute's report on Anthropic (Oct 2026)]], on [[Anthropic]]'s own staff: employees *"are continually automating their own tasks away. In some roles, they are increasingly removed from the object-level work that originally built their skills."* Junior technical hiring fell at the same time (27% to 9% of hires), so the firm both hires fewer people who would learn by doing and moves incumbents away from the doing. The report names the problem; it does not measure skill.

## Same use, different risk, and a log to track it (added 2026-12-22)

[[2026-12-09-bailey-stanford-cs193t-staying-sharp-ai-for-learning|Bailey (Stanford CS193T, December 2026)]], a computing-education researcher, gives learners a method, not a measurement.

- **Risk scales with inexperience.** She and a first-time learner each log five uses of Claude Code in a week for the same kind of code; she has written it hundreds of times and taught it to more than 10,000 students. *"Responsible use of AI is a moving target that changes as your experience level changes."* This fits the junior-versus-senior retention result Karunakaran reports (above).
- **Experts forget too.** Friends and former students in industry, *"after a whole year of using AI to code,"* found they had *"kind of forgot how to do that."* Second-hand, but it describes atrophy in people who had the skill, which this page mostly infers.
- **The hidden work in old assessments.** Writing your own practice exam forced analysis, evaluation and creation. Asking AI for practice exams with solutions keeps a student at Bloom's *understand* and *apply* levels while looking like responsible use. It is the access-versus-acquisition problem (above) in a classroom: the output looks like mastery, and the learner may believe it is.
- **Countermeasures for one person:** an **AI dependency log**, reviewed for skills that may be atrophying, skills not developing and Bloom's levels not reached; **no-delegation zones** chosen from career goals, an individual version of Goel's AI-free zones; and the rule that AI use should make a learner work harder and struggle more. Together they are one learner-side answer to the MIT OCW panel's unanswered *"how much AI is enough?"* (above).
