---
type: source
kind: video
title: "Annie Liang: AI and the Production of Ideas"
author: ["Stanford Digital Economy Lab"]
publisher: "Stanford Digital Economy Lab — lunch seminar hosted by Erik Brynjolfsson (director); speaker Annie Liang, Associate Professor at Northwestern University (economic theorist), presenting a paper with her Northwestern student Tylor Wu (spelled so on the title slide; heard as Tyler Woo)"
url: "https://www.youtube.com/watch?v=Z4BQQ7JGDBU"
date_recorded: 2026-12-14
date_published: 2026-12-15
date_ingested: 2026-12-22
length: "~59:53 minutes (transcript 458 ASR lines + 15 stills; 8 chapters)"
raw: "../../raw/videos/annie-liang-ai-and-the-production-of-ideas.md"
stills: "../../raw/videos/annie-liang-ai-and-the-production-of-ideas.stills.md"
tags: [stanford-digital-economy-lab, annie-liang, erik-brynjolfsson, economic-theory, ai-in-research, idea-production, research-frontier, idea-correlation, homogenisation, nash-equilibrium, collective-action, externality, gaussian, power-law, heavy-tails, returns-to-scale-index, pareto-welfare, economic-growth, idea-search, chad-jones, paradigms, novelty-rewards, seminar, theory-paper]
relationships:
  - type: supports
    target: 2026-04-29-boussioux-crowdless-future
    via: "Boussioux et al. find GPT-4-assisted solutions higher in mean quality but lower in novelty, 7.9 pp less likely to reach top novelty and with fewer extreme outliers; that is the pattern Liang's model assumes, and she shows why it matters when only the best ideas count"
    confidence: 0.65
  - type: supports
    target: 2026-08-05-frey-bloomberg-trumponomics-why-ai-isnt-boosting-productivity
    via: "Frey observes inventive output (patents, publications) rising while research productivity and breakthrough innovation fall; Liang gives a mechanism by which AI could produce that pattern: more ideas, and a lower frontier when ideas are correlated and thin-tailed"
    confidence: 0.6
  - type: supports
    target: 2026-05-21-jones-stanford-gsb-ai-and-our-economic-future
    via: "both temper the premise that AI raising research productivity must raise growth, Jones through weak links and Liang through correlated ideas; her dynamic extension sits in the idea-sampling growth literature Jones works in, and she says it answers a question left open in a recent paper by 'Chad'"
    confidence: 0.55
  - type: supports
    target: 2024-12-01-csaszar-ketkar-kim-ai-strategic-decision-making
    via: "Csaszar et al. warn that LLMs trained on past data reproduce conventional strategies, so advantage erodes if everyone generates comparable ones; Liang formalises the same convergence for research and states when it lowers the frontier"
    confidence: 0.5
  - type: supports
    target: 2026-01-20-yuan-aseri-ramasubbu-backfiring-ai-deployment-workplace
    via: "two equilibrium models in which AI that helps each individual lowers the aggregate through an externality individuals do not price: Yuan et al. through rank-order pay, Liang through correlated ideas"
    confidence: 0.55
  - type: supports
    target: 2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai
    via: "Mollick writes his own first draft because working with AI anchors you on its ideas until 'your ideas become its'; Liang models that correlation and shows what it does to a community's best ideas"
    confidence: 0.55
---

# Liang at the Stanford Digital Economy Lab: AI and the production of ideas

> On December 14, 2026, Annie Liang, Associate Professor at Northwestern University, stopped by the Lab to present "AI and the Production of Ideas."
>
> We study a model of research with artificial intelligence (AI). Researchers choose how much to rely on AI and how many ideas to produce. Greater reliance lowers production costs and raises expected idea quality up to a point, but makes ideas more correlated. Researchers earn private rewards for their own ideas and benefit from the research frontier, which we define as a weighted average of the community's best ideas. We compare Nash equilibria with and without AI in large research communities.
>
> When idea quality is Gaussian, we obtain a stark negative result: access to AI lowers the frontier by a nonvanishing proportion and makes everyone worse off. When idea quality has a power-law tail, a returns-to-scale index determines the comparison: AI raises the frontier and welfare when the index exceeds one, and lowers both when it is below one. We also extend the model to a dynamic economy and show that the same condition governs long-run GDP growth rates.

## TL;DR

A one-hour lunch seminar at the [[Stanford Digital Economy Lab]], introduced and moderated by [[Erik Brynjolfsson]], recorded 14 December 2026 and published the next day. **Annie Liang**, an economic theorist at Northwestern (and, per the introduction, an economist in residence at [[OpenAI]]), presents a new theory paper written with her student Tylor Wu (spelled so on the title slide; the audio sounds like *Tyler Woo*).

The question: if AI makes each researcher more productive and their ideas better on average, but also makes everyone's ideas more alike, what happens to the best ideas a research community produces? Her motivation is that in many fields value comes from the single best idea, not the average: *"maybe it's not useful for many people to get us 50% of the way towards a cure for a particular disease. … If some one person comes in and they really nail that, that is what has value"* (2:27).

Four points:

1. **Individual gains need not add up.** The model grants AI every benefit (cheaper ideas, better ideas on average, more ideas) and one cost (correlation). The answer *"is going to depend crucially on the assumptions that we make on the tail distribution of ideas"* (3:47).
2. **Gaussian ideas: a stark negative result.** In large communities, access to AI lowers the expected frontier to a fixed fraction (strictly below one) of its no-AI level, and every researcher is worse off.
3. **Power-law ideas: it depends on one index.** A returns-to-scale index θ weighs the added quantity of ideas against the lost independence. Above one, AI raises the frontier and makes everyone better off; below one, the negative result returns.
4. **The takeaway is about measurement.** *"If you are to take one sentence away from this talk, it should be that we need as a community to go beyond individual level measures of AI's impact on science"* (41:06). Whether and how much AI actually correlates ideas has not been measured, and she says so.

## The model

A game among N researchers. (The slides write n for the population, m for the number of ideas and Θ for the index; this page follows the talk's spoken N, M and θ, and the [Visual canon](#visual-canon) gives every slide's exact notation.) Each makes two choices: **AI reliance α** between 0 (*"the old-fashioned way five years ago"*) and 1 (idea generation handed entirely to AI), and **the number of ideas M** to produce (4:16–5:06).

**Idea quality** has three parts (5:13–6:34): a mean μ(α) that depends on reliance; a **common shock Z** that enters every idea in the community (*"we all read the same literature"*; now also *"we're using the same AI tools … trained on the same internet"*); and an **idiosyncratic shock ε**, the luck of the moment. Z and ε are independent with mean zero.

Two assumptions about AI:

- **Mean quality rises with reliance, up to a peak ᾱ > 0.** The peak can sit at α = 1, so the model includes a world where more reliance always means better ideas on average (6:34–8:28).
- **Reliance shifts weight from the idiosyncratic shock to the common one.** The weight on Z rises with α and the weight on ε falls, which correlates ideas across researchers (9:00–9:41). Asked why both weights are needed, she calls the Z term *"a bit of a red herring"*: lowering the weight on ε alone gives every result (11:18).

In the **Gaussian special case** the vector of idea qualities is jointly normal, and the correlation between any two researchers' ideas is ρ(α), increasing in reliance (11:43–13:07).

**The research frontier** is the expected weighted average of the community's L best ideas, for any fixed L and any fixed weights; L = 1 means only the best idea counts (13:11–14:29). **Payoffs** add a professional payoff (a reward per idea, increasing in its quality, minus a cost that rises with M and falls with α) to the frontier, with any strictly positive weight on the frontier (14:33–16:57): *"we're not just researchers, we're also people. So if somebody out there discovers a cure to cancer, we still benefit from that."*

The comparison is between Nash equilibria of this game and of a counterfactual game in which α is fixed at zero, *"rolling back time, right? 5 to 10 years"* (17:36). Equilibrium exists in both games (18:13).

## Results: what is a theorem and what is intuition

The talk presents formal results without proofs; the proofs are in the paper, which was not read for this page.

| Result | Setting | Status in the talk | What it says |
| --- | --- | --- | --- |
| Frontier ratio | Gaussian | Stated result (20:03–21:31) | Along any sequence of equilibria as N grows, expected frontier with AI ÷ without AI converges to a constant strictly below one. *"The best idea that is generated in a large research community with access to AI is only a fraction as good as it would have been … if those researchers were banned from using AI"* (21:06). The size of the loss depends on how far correlation rises, from ρ(0) to ρ(α\*), where α\* is the reliance a researcher picks when maximising only the professional payoff. |
| Welfare | Gaussian | Stated result (27:22–27:53) | In large populations every researcher's expected payoff is lower with AI access: worse off in the Pareto sense. |
| Frontier ratio | Power-law tail on ε | Stated result (33:56–34:13) | The ratio converges to the index θ, which can be above or below one. |
| Welfare | Power-law tail | Stated result (34:22–34:53) | θ > 1: every agent is better off (a Pareto improvement). θ < 1: the negative result returns. |
| Long-run GDP | Dynamic extension | Described briefly; details in the paper (44:15–46:05) | Gaussian: AI eventually lowers GDP. Power-law: θ decides whether AI raises or lowers it. On the slide this is a ratio of GDP levels, lim GDP_t^AI / GDP_t^0 = Θ\*. A further extension in the paper, in which costs and correlation change over time, ranks *"eventual GDP growth rates"* (46:15). |
| Alternative rewards | Extension | Described briefly (41:42–43:50) | If both private reward and social value are additive across ideas, the correlation externality disappears, though the collective action problem stays. If both depend only on the best ideas (*"suppose you only got paid if you won a Nobel prize"*), researchers fully rely on AI to minimise costs, so prizes for best ideas are not a simple fix. |

**The index θ** (31:47–33:44) multiplies two ratios: how much weight on the idiosyncratic shock survives at the privately optimal reliance α\* compared with no AI (below one), and how many more ideas each researcher produces with AI than without, raised to the power 1/τ. On the slide: Θ := (s_α\* / s_0)(m\* / m_0)^(1/τ), where the heavy-tail assumption is P(ε > t) ~ D t^(−τ) with τ > 1. A smaller τ is a heavier tail, so extra ideas count for more. She calls the raw quantity ratio *"the naive take"* on how much more we get from AI; θ is the adjusted one.

**The intuitions, labelled as such by the speaker:**

- **A collective action problem** (28:00–28:53). As N grows, any one researcher becomes unlikely to produce a top idea, so no one gives up professional payoff for a slightly better chance. Each relies on AI as much as is privately optimal, *"neglecting the externality you are creating on everybody else,"* so equilibrium has too much reliance and too much correlation.
- **Why quantity cannot compensate with Gaussian ideas** (29:21–29:48, 36:12–36:39). Doubling the number of ideas moves the best idea from roughly √(log n) to √(log 2n) = √(log n + log 2): an additive gain that vanishes as n grows. Correlation cuts the frontier in proportion, and that cut does not vanish.
- **Why heavy tails change it** (36:44–37:26). With a power-law tail, doubling ideas moves the frontier from n^(1/τ) to (2n)^(1/τ), a multiplicative gain. Both effects are now proportional, and which is larger decides the sign.

**Her policy reading** (35:00–35:34, 40:41–41:06), which is interpretation rather than result: AI labs can try to reduce correlation across their outputs, and research communities can reward diversity and breakthroughs over incremental work, which pushes toward heavier tails. Lowering the rise in correlation only helps by degrees unless it reverses sign (23:34–24:05): if ρ(α\*) fell below ρ(0), AI would increase variance and *"then it's a completely different story."*

## Q&A: where the assumptions bend

The seminar format puts the strongest objections on the record. The transcript does not label speakers; remarks attributed to Brynjolfsson are inferred from his role as host and from his references back to his own earlier comments.

- **Is the correlation assumption right?** Brynjolfsson suggests AI could instead help people brainstorm ideas they had not thought of, and AlphaFold comes up as a field where AI may be diversifying research efforts (9:41–10:30). Liang: *"I see this paper as saying that these quantities are ones that are important to measure empirically but I don't think we yet have an answer"* on how far AI changes correlation (9:49). A later questioner is uncomfortable calling one correlating technology "AI" at all (49:04).
- **Design parameters, not forecasts.** Brynjolfsson reads the two assumptions, what the technology does to variance and how researchers are rewarded, as things to steer (22:12–23:12), and closes: *"not that this is a prediction of something that's actually going to happen, but these are some design choices that we have"* (59:11).
- **Lost Einsteins.** If AI brings in people who were never *"taking shots on goal,"* it could raise diversity rather than lower it. Liang calls this a possible extension (26:00–26:41).
- **Where the minimum matters.** Brynjolfsson notes that on an assembly line or in a call center, output depends on the worst case, so lower variance is good (*"that's like six sigma stuff,"* 26:50–27:14). The model is about domains where the best idea matters.
- **Paradigms.** A questioner links the result to 1960s work on paradigms (presumably Kuhn; the name is lost in the ASR): AI automates a field's ways of thinking, so *"we'll have actually an increase in scientific productivity … but we may have a decrease in scientific progress"* (39:06). Liang agrees.
- **Not only AI.** A questioner who studied human advice argues that consulting anyone from the consensus can soften a breakthrough idea: *"consulting with other people could cause my breakthrough idea to become less of a breakthrough idea"* (50:46).
- **Unlimited, perfectly correlated ideas.** A questioner introduced as Chad (presumably Chad Jones of Stanford GSB, whose recent paper the talk mentions at 44:42) asks whether one person with infinite AI ideas is not a good world (52:13). Liang: N → ∞ really stands for the total number of ideas, and the model assumes the gain in quantity is bounded; if the number of ideas grew fast enough, the result could be overturned (53:43–54:51).
- **Raise the temperature?** Liang's view, offered as a hope, not a result: added randomness is *"kind of like meaningless diversity,"* and useful diversity comes from people's different experience (55:20–56:23).
- **Testing is free in the model.** A questioner, citing Weitzman's model, points out that if ideas become cheap, the constraint moves to judging them, which the model abstracts away: it assumes the best L ideas simply surface (56:26–57:08).
- **Selection as a correction.** A final question asks whether reviewers choosing among 30,000 similar grant proposals could restore diversity. Liang: rewarding novelty is *"absolutely like the right direction,"* but *"you have to be thoughtful about … how [to] define diversity"* (58:24–59:11).

## Visual canon

Fifteen of the talk's slides, in talk order, hand-picked (see *What was actually ingested*). Notation is as on the slides: n researchers, m ideas, Θ for the index.

### 1 · The question

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/02-03m20-introduction-and-our-question.webp|Introduction slide ending in the question about the scientific frontier]]

*Still at [3:20](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=200s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

- Many expect AI to substantially accelerate research, potentially leading to faster economic growth (Aghion et al., 2019; Jones and Tonetti, 2026).
- Evidence that AI raises **individual research productivity**, lowering costs and improving output quality (Codreanu et al., 2026; Bubeck et al., 2025).
- But individual gains need not translate into **aggregate progress**.
- Some studies have found AI to improve outputs but **increase dependence** across them (Doshi and Hauser 24, Meincke et al., 25), and that LLM outputs are often correlated with one another (Ballestero et al., 26).
- When progress depends on the **best ideas discovered**, this dependence is harmful.

> **Our question:** If AI increases research volume but makes ideas more dependent, what happens to the scientific frontier?

*Still vs. transcript:* the narration makes the same argument; the citations behind each premise are on screen only.

### 2 · The model

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/04-10m12-model-ai-reliance-and-idea-quality.webp|Model slide with AI-reliance parameter and idea-quality equation]]

*Still at [10:12](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=612s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

Each researcher i = 1,…,n chooses an **AI-reliance parameter** α_i ∈ [0,1] (α_i = 0 is pure human generation, α_i = 1 pure AI generation) and a **number of ideas** m_i ∈ ℕ₊ to produce.

Researcher i's k-th idea has random quality

$$Y_{ik} = \mu_{\alpha_i} + \lambda_{\alpha_i} Z + s_{\alpha_i} \varepsilon_{ik}$$

**Assumption:** higher reliance on AI (α_i ↑) makes ideas *better up to a point* (μ increases up to ᾱ ∈ (0,1], then decreases) and *more alike* (λ is increasing and s is decreasing).

*Still vs. transcript:* the narration describes the three terms in words; the equation and the colour-coded assumption box are on screen only.

### 3 · Gaussian ideas

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/05-12m30-special-case-gaussian-ideas.webp|Special case slide defining jointly Gaussian idea qualities]]

*Still at [12:30](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=750s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

Idea qualities (Y_1,1, …, Y_n,m_n) are jointly Gaussian with

$$\mathbb{E}[Y_{ik}] = \mu(\alpha_i), \qquad \mathrm{Cov}(Y_{ik}, Y_{jl}) = \begin{cases} 1 & \text{if } (i,k) = (j,l) \\ \sqrt{\rho(\alpha_i)\rho(\alpha_j)} & \text{otherwise} \end{cases}$$

where ρ is an increasing function.

*Still vs. transcript:* the narration says ideas become more correlated; the covariance, which defines the ρ the Gaussian result is stated in, is on screen only.

### 4 · The research frontier

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/06-13m30-research-frontier.webp|Definition of the research frontier as a weighted average of the best ideas]]

*Still at [13:30](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=810s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

For any action profile a = ((α_1, m_1), …, (α_n, m_n)), let Y_a^(j) denote the j-th highest quality among all ideas produced under a.

**Definition:** the research frontier at profile a is $$F_n(a) = \mathbb{E}\left[\sum_{j=1}^{L} w_j Y_a^{(j)}\right]$$ for some L < n and weights summing to 1. Special case is simply the best idea (Kortum, 1997; Jones, 2023).

*Still vs. transcript:* the definition matches the narration; the two citations for the best-idea case are on screen only.

### 5 · Gaussian ideas: the frontier falls

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/08-21m00-research-frontier-for-gaussian-ideas.webp|Proposition that AI lowers the research frontier for Gaussian ideas]]

*Still at [21:00](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=1260s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

**Proposition:** let (σ_n^AI) and (σ_n^0) denote sequences of Nash equilibria of the game with AI, Γ_n^AI, and the game without AI, Γ_n^0. Then

$$\frac{E_{\sigma_n^{AI}}[F_n(a)]}{E_{\sigma_n^{0}}[F_n(a)]} \longrightarrow \sqrt{\frac{1-\rho(\alpha^*)}{1-\rho(0)}} < 1.$$

- In large populations, AI lowers the scientific frontier by a strict fraction of what it would have been without AI.
- The size of that fraction is determined by the increase in correlation from ρ(0) to ρ(α\*).
- Although AI expands each researcher's production frontier, it worsens the best ideas generated in the community.

*Still vs. transcript:* the narration gives the result in words; the exact limit, the square root of the ratio of the two uncorrelated shares, is on screen only.

### 6 · Gaussian ideas: everyone is worse off

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/09-27m40-welfare-for-gaussian-ideas.webp|Proposition that access to AI lowers every agent's utility]]

*Still at [27:40](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=1660s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

**Proposition:** for all sufficiently large n, $$E_{\sigma_n^{AI}}[U_i(a)] < E_{\sigma_n^{0}}[U_i(a)]$$ for all agents i = 1,…,n.

- Access to AI makes the community worse off **in the strong sense of Pareto dominance**: every agent's utility is lower.

*Still vs. transcript:* the narration says the same; the slide gives the formal statement.

### 7 · Why: collective action, and why quantity loses

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/10-30m20-intuition-collective-action-and-offsetting-factor.webp|Intuition slide on the collective action problem and the offsetting factor]]

*Still at [30:20](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=1820s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

First, there is a classic collective action problem:

- As the population grows large, any given agent becomes increasingly unlikely to produce one of the best ideas.
- Not optimal to sacrifice professional payoff to improve the frontier by (in expectation) a vanishing amount.
- Hence too much AI reliance and too much correlation in equilibrium.

Different from collective action problems, there is a potentially offsetting factor: researchers can produce more and better ideas at lower cost. *"One might expect this to compensate for loss in variation. We show it does not."*

- Higher quantity of ideas leads to a bounded **additive** improvement in the frontier (of vanishing importance as n grows large).
- Higher correlation leads to a **proportional** reduction of the frontier (wins out).

*Still vs. transcript:* the narration covers the collective action half; the additive-versus-proportional comparison is stated most compactly here.

### 8 · The heavy-tailed case

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/11-31m40-heavy-tailed-case.webp|Heavy-tailed assumption on the idiosyncratic shock]]

*Still at [31:40](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=1900s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

Recall Y_ik = μ_α_i + λ_α_i Z + s_α_i ε_ik. *"Now assume this idiosyncratic shock has a heavy tail."*

**Assumption:** P(ε_ik > t) ~ D t^(−τ) for τ > 1 as t → ∞ (e.g., Pareto distribution).

*Still vs. transcript:* the narration says a larger τ means a thicker tail. The assumption shows the opposite: the tail falls off as t^(−τ), so a larger τ is a thinner tail.

### 9 · The returns-to-scale index

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/12-33m30-returns-to-scale-index.webp|Definition of the returns to scale index]]

*Still at [33:30](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2010s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

**Definition:** the returns to scale index is

$$\Theta := \frac{s_{\alpha^*}}{s_0}\left(\frac{m^*}{m_0}\right)^{1/\tau}$$

This quantifies the extent to which AI increases quantity relative to the no-AI benchmark, where we take into account:

- the effectiveness of new draws at generating breakthroughs (determined by the tail parameter τ);
- the redundancy of these draws (determined by the weight on the idiosyncratic component).

*Still vs. transcript:* the narration describes the two ratios; the formula with its 1/τ exponent is on screen only.

### 10 · Heavy-tailed ideas: Θ decides

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/13-34m40-research-frontier-for-heavy-tailed-ideas.webp|Theorem that the frontier ratio converges to the index]]

*Still at [34:40](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2080s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

**Theorem:** with (σ_n^AI) and (σ_n^0) as before,

$$\frac{E_{\sigma_n^{AI}}[F_n(a)]}{E_{\sigma_n^{0}}[F_n(a)]} \longrightarrow \Theta.$$

Moreover, (a) if Θ > 1, then for all sufficiently large n, $$E_{\sigma_n^{AI}}[U_i(a)] > E_{\sigma_n^{0}}[U_i(a)]$$ for all agents i; (b) if Θ < 1, then for all sufficiently large n, $$E_{\sigma_n^{AI}}[U_i(a)] < E_{\sigma_n^{0}}[U_i(a)]$$ for all agents i.

*Still vs. transcript:* the narration gives the result in words; the slide labels it a theorem and states both welfare cases.

### 11 · Why heavy tails change the answer

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/14-36m00-intuition-quantity-under-heavy-tails.webp|Intuition slide comparing Gaussian and heavy-tailed gains from doubling ideas]]

*Still at [36:00](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2160s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

- The incentive problem remains (researchers still do not internalize the effect of their choices on the frontier).
- But when the idea distribution is heavy-tailed, expansion in quantity has a first-order impact on the expected order statistics:
  - doubling the number of ideas (asymptotically) improves the frontier from √log(N) to √log(2N) = √(log N + log 2) when ideas are Gaussian;
  - but it (asymptotically) improves the frontier from N^(1/τ) to (2N)^(1/τ) when ideas are heavy-tailed.
- This latter improvement does not vanish as the number of ideas grows large, and can compensate for the increased dependence across ideas.

*Still vs. transcript:* matches the narration; the slide gives both scalings side by side.

### 12 · Takeaways

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/15-40m40-takeaways.webp|Takeaways slide on measuring and changing dependence across ideas]]

*Still at [40:40](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2440s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

- Improvement to individual research processes **need not** translate into aggregate improvement in the research frontier.
- Depends on: whether and how much AI reliance introduces dependence across ideas; tail properties of the idea distribution.
- Both of the above are quantities that can be **measured** and **changed**: AI labs can seek to reduce dependence across outputs; we can modify research rewards to incentivize diversity in outputs.
- Need to go beyond individual-level measures of AI's impact on science.

*Still vs. transcript:* the narration covers the last line (her *"one sentence"*, 41:06); the slide sets out the two quantities and the two levers.

### 13 · Growth: a ratio of GDP levels

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/18-45m30-extension-macroeconomic-growth-proposition.webp|Macroeconomic growth proposition comparing long-run GDP with and without AI]]

*Still at [45:30](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2730s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

- In each regime r ∈ {AI, 0}, let B_t^r be the expected best idea to date.
- Expected GDP in regime r at time t is GDP_t^r = (1 − ℓ) H_t B_t^r.

**Proposition:** let Θ\* := (s_α\*/s_0)(m\*/m^0)^(1/τ) as before. Then:

- With Gaussian discoveries, AI eventually lowers GDP: $$\lim_{t\to\infty} GDP_t^{AI}/GDP_t^{0} < 1$$.
- With Pareto discoveries, AI eventually raises GDP if Θ\* > 1 and lowers it if Θ\* < 1: $$\lim_{t\to\infty} GDP_t^{AI}/GDP_t^{0} = \Theta^*$$.

*Still vs. transcript:* the narration describes it briefly; the slide shows that the proposition compares GDP levels.

### 14 · Growth rates are a further extension

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/19-46m15-changing-rewards-and-costs.webp|Slide pointing to the paper's extension with time-varying costs and correlation]]

*Still at [46:15](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2775s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

- See paper for an extension in which research costs and the degree of correlation under AI generation change over time.
- Private choices (α_t, m_t) can then vary.
- Show that a comparison between **quantity improvement** and **reduction in variation** determines the ranking of eventual GDP growth rates.

*Still vs. transcript:* barely narrated. With still 13 it settles the mismatch between the abstract (growth rates) and the talk (levels): levels in the extension she presents, growth rates in one she only points to.

### 15 · Conclusion

![[assets/2026-12-15-liang-stanford-del-ai-and-the-production-of-ideas/20-46m50-conclusion.webp|Conclusion slide with three points]]

*Still at [46:50](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2810s) from Stanford Digital Economy Lab, "Annie Liang: AI and the Production of Ideas".*

- We model research in a world with AI, focusing on the impact of increased similarity across ideas.
- Three points:
  - Individual productivity gains need not translate into collective progress.
  - The tail of idea quality is crucial to the tradeoff.
  - Evaluation and rewards should correctly incentive [sic] scientific contribution.

*Still vs. transcript:* not read aloud: *"I won't even read them. I'm just going to leave them on the slide"* (46:54).

## How it connects

- [[concepts/micro-productivity-trap|micro-productivity-trap]] — the trap's research version, and a harsher one: task-level gains that do not merely fail to aggregate but can lower the aggregate, through an externality no researcher prices.
- [[concepts/generative-ai|generative-ai]] — the "sea of sameness" on that page, modelled for a domain where value comes from the best output rather than the median.
- [[concepts/automation-vs-augmentation|automation-vs-augmentation]] — α is a reliance dial from fully human to fully automated idea generation; the result turns on what moving along it does to independence, not to average quality.
- [[concepts/durable-skills|durable-skills]] — Liang's hope that useful diversity comes from human experience is a claim about what people keep contributing, though she offers it as a hope, not a finding.
- [[concepts/ai-in-research|ai-in-research]] — the field-level half of that page: what AI does to a research community's best ideas, as against what it does for one researcher.

## Related in this wiki

- [[2026-04-29-boussioux-crowdless-future|Boussioux et al., The Crowdless Future?]] — the closest empirical anchor: human-AI solutions higher in quality, lower in novelty, with fewer extreme outliers than the human crowd's. Its *differentiated search* prompt, which tells the model to tackle a different problem each time, is one practical form of the correlation-reducing AI Liang calls for.
- [[2026-08-05-frey-bloomberg-trumponomics-why-ai-isnt-boosting-productivity|Frey on Trumponomics]] — inventive output up, breakthrough innovation and research productivity down; Liang supplies a mechanism that would produce that split. Frey's verification tax also matches the Q&A point that the model treats judging ideas as free.
- [[2026-05-21-jones-stanford-gsb-ai-and-our-economic-future|Jones at Stanford GSB]] — the weak-links case against assuming AI accelerates growth; Liang's dynamic extension reaches a similar caution by a different route.
- [[2024-12-01-csaszar-ketkar-kim-ai-strategic-decision-making|Csaszar, Ketkar & Kim]] — LLMs reproducing conventional strategies, the same convergence argument made for strategy.
- [[2026-01-20-yuan-aseri-ramasubbu-backfiring-ai-deployment-workplace|Yuan, Aseri & Ramasubbu]] — another equilibrium model in which AI helps individuals and hurts the aggregate; there the externality runs through rank-order pay.
- [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk]] — the individual-level version: AI anchors you on its ideas, so he writes his own first draft.
- [[2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai|Lakhani on Silicon Valley Girl]] — *"models regress to the mean"*: letting the model choose the approach gets the average approach.
- [[2026-12-21-stapleton-researchers-using-gemini-still-hallucinates|Stapleton on Gemini for research]] — the individual researcher's view of the same tools: literature reviews, citation checks and experiments done faster, with no view of what happens to the field.

## What was actually ingested

The whole recording (59:53, `length_seconds: 3593`) from the auto-generated transcript, 458 lines in 8 chapters: about 46 minutes of talk with questions during it, and 13 minutes of open Q&A. The paper itself was not read; every result above is as stated in the talk, and the proofs were not checked.

ASR corrections in quotes and prose: *Eric Bolson* is Erik Brynjolfsson; *Annie Leang* is Annie Liang; *prao sense* and *PRO sense* are the Pareto sense; *gausian* is Gaussian; *ioyncratic* is idiosyncratic; *paro distribution* is Pareto distribution; *indogenously* is endogenously; *the naive cake* is the naive take; *Whitesman model* is Weitzman's model. *Tyler Woo* is kept as heard. Two names are inferred, not heard: *"a recent paper by Chad"* and the questioner introduced as Chad are read as presumably Chad Jones; the 1960s paradigm reference as presumably Kuhn.

**Stills: 15 published of 20 cut, hand-picked.** No Gemini credential is configured on this machine, so the slides were found by hand: a 10-second grid over the whole video, read as contact sheets, with candidates cut from the 720p stream (the highest this video offers). Slides run from 1:20 to 48:10; the Q&A shows only people. Left out: the title slide, an earlier build of the model slide, the payoffs slide, the 2×2 of reward structures (cells labelled A–D only) and the first growth slide, all said aloud. The manifest is `raw/videos/annie-liang-ai-and-the-production-of-ideas.stills.md`.

**Two points the audio left open, settled by the slides** (verified 2026-12-22). *The tail parameter τ*: Liang says a larger τ means a thicker tail, but the heavy-tail assumption on the slide is P(ε > t) ~ D t^(−τ), so a larger τ is a *thinner* tail. That matches the n^(1/τ) scaling, and the spoken remark was a slip. *Growth rates or levels*: the growth proposition on the slide is a ratio of long-run GDP levels, as she says at 45:26. The abstract's *growth rates* belong to a further extension, in which research costs and correlation change over time, that she only points to (*"See paper"*, 46:15). The co-author's name, heard as *Tyler Woo*, is *Tylor Wu* on the title slide.

## Linked entities and concepts

- [[Stanford Digital Economy Lab]] — channel, publisher and host of the seminar series. Updated in this ingest.
- [[Erik Brynjolfsson]] — host and the most active questioner. Updated in this ingest.
- [[OpenAI]] — Liang is introduced as an economist in residence there.
- [[concepts/micro-productivity-trap|micro-productivity-trap]], [[concepts/generative-ai|generative-ai]] — updated in this ingest.
- [[concepts/automation-vs-augmentation|automation-vs-augmentation]], [[concepts/durable-skills|durable-skills]] — linked.

**Dangling** (single-source mention, deferred): Annie Liang, Tylor Wu, Northwestern University, Chad Jones (cited by first name only), Thomas Kuhn (inferred).

## Scope and reliability

A theory talk, not evidence. Its results are mathematical consequences of stated assumptions, and the load-bearing one, that relying on AI makes ideas more correlated, is in the speaker's own words not yet measured. The model is reduced-form: ideas are reduced to a single quality number, testing is free, researchers cannot leave, and the Gaussian result needs a large population and a bounded rise in idea quantity. Liang does not claim it applies across all fields, and Brynjolfsson's closing reading, design choices and not a forecast, is the fair one. Not tagged with `dynamic_capabilities:`: the subject is research communities, not firms. An R&D organisation could read it under `strategic-renewal/collaborative-approach` (how idea generation and its rewards are organised), but the talk never makes that application.
