---
video_id: Z4BQQ7JGDBU
url: https://www.youtube.com/watch?v=Z4BQQ7JGDBU
transcript: raw/videos/annie-liang-ai-and-the-production-of-ideas.md
stills_dir: raw/images/annie-liang-ai-and-the-production-of-ideas
stills_count: 20
extractor:
  method: hand-picked (no Gemini call)
  reason: no Gemini credential on this machine (no GEMINI_API_KEY, no repo .env), so extract_stills.py could not run
  sampling: slide talk, so a 10 s grid over the whole video (359 frames at 400 px, 142 after merging repeats, 8 contact sheets of 4x5). Slides run 1:20-48:10; from 48:10 to the end card (59:40) the sheets show only the speaker and the audience (Q&A)
  frames: yt-dlp stream URL (720p H.264, the highest this video offers) seeked with ffmpeg, no download
acquired: '2026-12-22'
---

# Stills manifest (hand-picked)

Every still was viewed at full resolution. The slides are Beamer slides in the left 70% of the frame, with a camera inset on the upper right that sometimes shows the audience. Readings below are checked against the pixels. Notation is given as on the slides.

## 01 · 1:22 · Title slide
- File: `01-01m22-title-slide.png` · [1:22](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=82s)
- *AI and the Production of Ideas*. Annie Liang (Northwestern/OpenAI), Tylor Wu (Northwestern). Stanford Digital Economy Lab.
- **Not published**: no content beyond the names. It settles the co-author's spelling, heard as *Tyler Woo*; the page records it in prose.

## 02 · 3:20 · Introduction and the question
- File: `02-03m20-introduction-and-our-question.png` · [3:20](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=200s)
- Bullets: many expect AI to substantially accelerate research and growth (Aghion et al., 2019; Jones and Tonetti, 2026); evidence that AI raises individual research productivity (Codreanu et al., 2026; Bubeck et al., 2025); but individual gains need not translate into aggregate progress; some studies find AI improves outputs but increases dependence across them (Doshi and Hauser 24, Meincke et al., 25), and LLM outputs are often correlated with one another (Ballestero et al., 26); when progress depends on the best ideas discovered, this dependence is harmful. Box: *"Our question: If AI increases research volume but makes ideas more dependent, what happens to the scientific frontier?"*
- **Published.** The citations are on screen only.

## 03 · 4:20 · Model, first build
- File: `03-04m20-model-mean-term-build.png` · [4:20](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=260s)
- The model slide with only the mean term marked (*"mean"* under μ). **Not published**: an earlier build of still 04.

## 04 · 10:12 · Model: AI reliance and idea quality
- File: `04-10m12-model-ai-reliance-and-idea-quality.png` · [10:12](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=612s)
- Each researcher i = 1,…,n chooses an AI-reliance parameter α_i ∈ [0,1] (0 = pure human generation, 1 = pure AI generation) and a number of ideas m_i ∈ ℕ₊. Researcher i's k-th idea has random quality Y_ik = μ_{α_i} + λ_{α_i} Z + s_{α_i} ε_ik. Assumption: higher reliance on AI makes ideas *better up to a point* (μ increases up to ᾱ ∈ (0,1], then decreases) and *more alike* (λ increasing, s decreasing).
- **Published.** The fully built model slide.

## 05 · 12:30 · Special case: Gaussian ideas
- File: `05-12m30-special-case-gaussian-ideas.png` · [12:30](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=750s)
- Idea qualities are jointly Gaussian with E[Y_ik] = μ(α_i) and Cov(Y_ik, Y_jl) = 1 if (i,k) = (j,l), √(ρ(α_i)ρ(α_j)) otherwise, where ρ is an increasing function.
- **Published.** Defines ρ, which the Gaussian result is stated in.

## 06 · 13:30 · Research frontier
- File: `06-13m30-research-frontier.png` · [13:30](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=810s)
- For any action profile a, Y_a^(j) is the j-th highest quality among all ideas produced. Definition: F_n(a) = E[Σ_{j=1}^{L} w_j Y_a^(j)] for some L < n and weights summing to 1. Special case is simply the best idea (Kortum, 1997; Jones, 2023).
- **Published.**

## 07 · 14:50 · Researcher payoffs
- File: `07-14m50-researcher-payoffs.png` · [14:50](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=890s)
- Utility has a professional payoff (costs and benefits of producing ideas) and a social payoff (benefits as citizens; *"Everyone benefits when someone finds a cure to a disease"*). **Not published**: the narration says the same.

## 08 · 21:00 · Research frontier for Gaussian ideas
- File: `08-21m00-research-frontier-for-gaussian-ideas.png` · [21:00](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=1260s)
- Proposition: for sequences of Nash equilibria σ_n^AI and σ_n^0 of the games with and without AI, E_{σ_n^AI}[F_n(a)] / E_{σ_n^0}[F_n(a)] → √((1 − ρ(α*)) / (1 − ρ(0))) < 1. Bullets: in large populations AI lowers the frontier by a strict fraction; the fraction is set by the rise in correlation from ρ(0) to ρ(α*); although AI expands each researcher's production frontier, it worsens the best ideas generated in the community.
- **Published.** The limit's exact form is on screen only.

## 09 · 27:40 · Welfare for Gaussian ideas
- File: `09-27m40-welfare-for-gaussian-ideas.png` · [27:40](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=1660s)
- Proposition: for all sufficiently large n, E_{σ_n^AI}[U_i(a)] < E_{σ_n^0}[U_i(a)] for all agents i. *"Access to AI makes the community worse off in the strong sense of Pareto dominance: every agent's utility is lower."*
- **Published.**

## 10 · 30:20 · Intuition: collective action and an offsetting factor
- File: `10-30m20-intuition-collective-action-and-offsetting-factor.png` · [30:20](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=1820s)
- A classic collective action problem (each agent increasingly unlikely to produce a best idea; not optimal to sacrifice professional payoff for a vanishing gain; hence too much AI reliance and too much correlation). An offsetting factor: researchers produce more and better ideas at lower cost. *"One might expect this to compensate for loss in variation. We show it does not."* Higher quantity gives a bounded additive improvement (vanishing as n grows); higher correlation gives a proportional reduction (wins out).
- **Published.**

## 11 · 31:40 · Heavy-tailed case
- File: `11-31m40-heavy-tailed-case.png` · [31:40](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=1900s)
- The idiosyncratic shock ε_ik now has a heavy tail. Assumption: P(ε_ik > t) ~ D t^(−τ) for τ > 1 as t → ∞ (e.g., Pareto distribution).
- **Published.** Settles the direction of τ: in this form a smaller τ is a heavier tail.

## 12 · 33:30 · Returns to scale index
- File: `12-33m30-returns-to-scale-index.png` · [33:30](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2010s)
- Definition: Θ := (s_{α*} / s_0) (m* / m_0)^(1/τ). It quantifies how far AI increases quantity relative to the no-AI benchmark, taking into account the effectiveness of new draws at generating breakthroughs (the tail parameter τ) and their redundancy (the weight on the idiosyncratic component).
- **Published.**

## 13 · 34:40 · Research frontier for heavy-tailed ideas
- File: `13-34m40-research-frontier-for-heavy-tailed-ideas.png` · [34:40](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2080s)
- Theorem: the frontier ratio → Θ. Moreover (a) if Θ > 1, for all sufficiently large n every agent's expected utility is higher with AI; (b) if Θ < 1, every agent's is lower.
- **Published.**

## 14 · 36:00 · Intuition: quantity under heavy tails
- File: `14-36m00-intuition-quantity-under-heavy-tails.png` · [36:00](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2160s)
- The incentive problem remains. With heavy tails, expansion in quantity has a first-order impact on expected order statistics: doubling ideas moves the frontier from √log(N) to √log(2N) = √(log N + log 2) when Gaussian, but from N^(1/τ) to (2N)^(1/τ) when heavy-tailed. The latter does not vanish as the number of ideas grows and can compensate for the increased dependence.
- **Published.**

## 15 · 40:40 · Takeaways
- File: `15-40m40-takeaways.png` · [40:40](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2440s)
- Improvement to individual research processes need not translate into aggregate improvement. It depends on whether and how much AI reliance introduces dependence across ideas, and on the tail of the idea distribution. *"Both of the above are quantities that can be measured and changed"*: AI labs can seek to reduce dependence across outputs; research rewards can be modified to incentivize diversity. Need to go beyond individual-level measures of AI's impact on science.
- **Published.**

## 16 · 41:50 · Extension 1: other utility functions
- File: `16-41m50-extension-other-utility-functions.png` · [41:50](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2510s)
- A 2×2 of professional reward (sum across ideas / best ideas overall) against scientific value (best ideas overall / sum of ideas), cells A–D; *"(A) is this paper"*.
- **Not published**: the slide only labels the cells; the narration gives the results, which the page reports.

## 17 · 44:20 · Extension 2: macroeconomic growth
- File: `17-44m20-extension-macroeconomic-growth.png` · [44:20](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2660s)
- The static game embedded in idea-sampling growth models (Kortum, 1997; Jones, 2023); answers a question left open in Jones (2023) about correlation in sampling; population grows, ideas arrive via Poisson processes, frontier comparisons map into long-run GDP.
- **Not published**: largely narrated; the citation *Jones (2023)* is recorded on the page.

## 18 · 45:30 · Extension 2: the growth proposition
- File: `18-45m30-extension-macroeconomic-growth-proposition.png` · [45:30](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2730s)
- B_t^r is the expected best idea to date in regime r ∈ {AI, 0}; GDP_t^r = (1 − ℓ) H_t B_t^r. Proposition, with Θ* := (s_{α*}/s_0)(m*/m^0)^(1/τ): with Gaussian discoveries lim GDP_t^AI / GDP_t^0 < 1; with Pareto discoveries AI eventually raises GDP if Θ* > 1 and lowers it if Θ* < 1, lim GDP_t^AI / GDP_t^0 = Θ*.
- **Published.** A ratio of GDP levels.

## 19 · 46:15 · Changing rewards and costs
- File: `19-46m15-changing-rewards-and-costs.png` · [46:15](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2775s)
- *"See paper for an extension in which research costs and the degree of correlation under AI generation change over time"*; private choices (α_t, m_t) can then vary; *"Show that a comparison between quantity improvement and reduction in variation determines the ranking of eventual GDP growth rates."*
- **Published.** With still 18, it settles the levels-versus-growth-rates question.

## 20 · 46:50 · Conclusion
- File: `20-46m50-conclusion.png` · [46:50](https://www.youtube.com/watch?v=Z4BQQ7JGDBU&t=2810s)
- We model research with AI, focusing on increased similarity across ideas. Three points: individual productivity gains need not translate into collective progress; the tail of idea quality is crucial to the tradeoff; evaluation and rewards should correctly incentive [sic] scientific contribution.
- **Published.** She leaves it on screen without reading it (*"I won't even read them"*, 46:54).
