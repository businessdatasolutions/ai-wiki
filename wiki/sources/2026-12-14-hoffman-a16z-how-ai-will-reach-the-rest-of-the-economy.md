---
type: source
kind: video
title: "Reid Hoffman on How AI Will Reach the Rest of the Economy"
author: ["a16z"]
publisher: "a16z (The a16z Show, YouTube) — hosts Erik Torenberg (a16z) and Josh Elman, with guest Reid Hoffman (LinkedIn co-founder, investor, co-founder of Manas AI, author of Superagency)"
url: "https://www.youtube.com/watch?v=-UcrbIE1Mu0"
date_published: 2026-12-14
date_ingested: 2026-12-22
length: "~59:49 minutes (transcript ~475 lines; 11 chapters + 2 stills)"
raw: "../../raw/videos/reid-hoffman-on-how-ai-will-reach-the-rest-of-the-economy.md"
stills: "../../raw/videos/reid-hoffman-on-how-ai-will-reach-the-rest-of-the-economy.stills.md"
tags: [a16z, a16z-show, reid-hoffman, erik-torenberg, josh-elman, coding-agents, agentic-workflows, uneven-adoption, token-spend, transformation-not-replacement, ai-native-reinvention, manas-ai, drug-discovery, plumbing, experimentation-cost, founders, superagency, agency, universities, network-effects, durability, theory-of-capital, consumer-ai, ai-slop, public-distrust, data-centres, loss-aversion, dual-mandate, white-collar-bloodbath, cybersecurity, abliterated-models, open-weight-models, china, co-evolution, ai-companions, friendship, science-technology, vendor-adjacent]
dynamic_capabilities:
  - strategic-renewal/business-model
  - digital-seizing/rapid-prototyping
  - digital-sensing/digital-mindset-crafting
  - contextual/internal-barriers
  - contextual/external-triggers
relationships:
  - type: supports
    target: 2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm
    via: "Hoffman in both, on social permission: the industry loses public trust by announcing job losses while celebrating the technology, and benefits have to reach people now (Nadella: a data centre must help its community; Hoffman: 'help me now', a dual mandate); Manas AI appears in both as his AI-native science bet"
    confidence: 0.7
  - type: supports
    target: 2025-04-28-gillespie-kpmg-trust-attitudes-and-use-of-ai-2025
    via: "US distrust against acceptance elsewhere: Hoffman says the Global South and China ask to be included, and that many people do not know they already use AI; the Melbourne–KPMG survey finds emerging economies ahead on trust (57% vs 39%) and acceptance, and half of respondents unaware that AI underpins social media they use"
    confidence: 0.65
  - type: supports
    target: 2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic
    via: "the developer's job becomes orchestrating and evaluating agents rather than writing code; Anthropic measures it as meta-work and 'managers of Claudes'. The report's fall in junior technical hiring is a counterpoint to Hoffman's 'busier than ever', recorded under Scope and reliability"
    confidence: 0.6
  - type: supports
    target: 2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai
    via: "rebuild the process around AI rather than bolt tools onto the old one; Kavak is an operator's account of doing it inside an existing company, while Hoffman argues incumbents mostly ignore the tool and founds an AI-native drug-discovery company instead"
    confidence: 0.55
  - type: supports
    target: 2026-09-30-chow-metalware-ai-firmware-vulnerability-research
    via: "open-weight models with safeguards removed ('abliterated') arming attackers faster than defenders adapt: Chow relays Anthropic's GLM-5.3 evaluation of September 2026; in December Hoffman calls it a 'cyber hurricane' for the coming year"
    confidence: 0.6
  - type: contradicts
    target: 2026-09-18-swisher-lafrance-atlantic-festival-tech-economy-is-ai-reshaping-america
    via: "how to read the US backlash against AI and data centres: Hoffman treats it as economic insecurity plus the industry's own bad messaging, to be met with better communication and near-term benefits; Swisher treats anger at data centres as a proxy for legitimate anger at concentrated power, to be met with regulation and liability"
    confidence: 0.55
---

# Reid Hoffman on the a16z Show — how AI will reach the rest of the economy (Dec 2026)

> AI is making coding, experimentation, and company building dramatically cheaper, but Reid Hoffman argues that the transformation will arrive unevenly rather than all at once.
>
> Erik Torenberg and Josh Elman sit down with Hoffman to revisit what changed in AI over the past year, from the explosion of coding agents to the slower adoption of agentic workflows across the rest of the economy.
>
> They discuss why AI-native companies may need to reinvent entire processes rather than bolt new tools onto old ones, how founders should rethink experimentation, capital, and durability, and why Hoffman believes young people opting out of AI are making a serious mistake.
>
> The conversation also covers consumer AI, universities, China, public trust, and why Hoffman sees agency, rather than resistance to technological change, as the more useful response to the AI transition.
>
> *— Channel description, [[a16z]] (links, disclosures and chapter list omitted)*

## TL;DR

A one-hour episode of *The a16z Show*, published 14 December 2026. Hosts **Erik Torenberg** and **Josh Elman** (who says he joined LinkedIn about 23 years ago and was, in Hoffman's words, its *"very first product manager"*) interview **[[Reid Hoffman]]**, a year after his previous appearance. Hoffman is an investor (he refers to *"some of our portfolio companies"*), and a16z's disclosure says its affiliates may hold investments in companies discussed. Five claims carry the episode:

1. **Adoption outside coding is slow and individual.** He had expected most companies to be running workflows with agents by now: *"it's happening some but it's really small and fragmented and it tends to be more individual than team"* *(2:43)*. Token spend *"will grow across every single industry,"* but *"differentially"*, not *"everything's AI next year"* *(16:45, 17:54, 18:33)*.
2. **Transformation, not replacement.** *"Most people then go to replacement of human activity … I think it's a transformation of human activity"* *(7:52)*. Of software developers: *"I guarantee you that's wrong. They are busier than ever"* *(8:06)*.
3. **Reinvent the process; don't hand over a tool.** Incumbents given a tool say *"well I do it this way and I ignore your tool and then nothing happens"* *(11:28)*, so he co-founded an AI-native drug-discovery company rather than sell tools to pharma.
4. **US distrust is a perception and insecurity problem the industry made worse.** People don't know they already use AI, see it as *"that new thing that big tech is imposing on them for its own benefit"*, and *"60 plus% of Americans are kind of struggling right now"* *(42:14–42:55)*. Doom talk and job-loss forecasts from AI leaders are *"terrible … marketing"*.
5. **A cyber storm from open models.** *"Because of the abliterated open-weight models, we have a cyber security storm that is going to be a cyber hurricane over the next year plus"*; defences have grown *"but not fast enough"* *(1:49–2:14)*.

## Coding first, then a "focused set of explosions"

Hoffman sees *"a lot more headroom on coding"* and expects coding agents to spread into white-collar work: *"not only am I a lawyer but I'm actually using coding agents to assist how I'm doing law"* *(5:10)*. He calls the recursive-self-improvement view of superintelligence a mistake when it is read *"as a nova versus a focused set of explosions"*; *"everything everywhere all at once"* is *"what's least likely to be correct"* *(4:29–4:55)*. He expects many more mathematical results, and is more cautious about biology and most cautious about atoms: *"look at how long it's taken to do autonomous vehicles"* *(7:03)*.

Torenberg supplies the spending gap: the average company is at *"like 0.1% token spend or something, even Stripe I think it's like 1%,"* while at OpenAI and Anthropic *"token spend is exceeding labor spend"* *(15:33–15:41)*. The figures are his recollection; the denominator is not stated.

## Transformation inside the job, reinvention of the process

**The software developer's new skill.** Learning a language is *"no longer the skill. The skill is thinking about it, orchestrating multiple agents, evaluating the inputs, managing that team … seeing what needs to be refactored … seeing if it's good enough"* *(8:39)*. A coding agent produces in ten minutes what an expert improves in 30 more, against three weeks by hand *(10:10–10:25)*. The human contribution is *"what goes by taste, which is a weird name: judgment, metacognition"* *(10:34)*.

**Manas AI.** Hoffman co-founded Manas AI (he names Siddhartha Mukherjee among the people involved) because pharma companies are organised around PhDs having ideas in labs, while an AI-native process runs *"from target discovery to molecule proposal to molecule evaluation"* through trials *(9:29–9:45)*. He would be *"delighted for all the pharma companies to reinvent themselves as AI native companies"*, but tools get ignored, so *"we're going to start making prospective molecules ourselves"* *(11:20–11:44)*.

**The plumbing business.** An ML engineer bought a plumbing service and used AI on quotes: the industry takes four or five days, his service promises one hour *(17:02–17:24)*. Customers may pay 10% more for certainty. Among 20 plumbing firms of 20 people each, the one that quotes faster, keeps plumbers plumbing and prices with AI *"will differentially be the winning brand"* *(18:09–18:33)*. The point is differentiation, not headcount.

## Founders, universities and durability

- **Experimentation got cheap.** A decade ago an app experiment took six months, so you planned first. Now *"I can mock up a fully functional app in like, you know, maybe two weeks"* *(19:52)*. *"If someone comes to me and says I have an idea for an app … you're not showing it to me, you clearly don't have enough hustle"* *(31:15)*. Ask AI *"what's wrong with my idea"* *(21:51–22:08)*, and use it for competitive research, but AI-written competitive analysis is weak, *"like what a group of business school professors would provide"* *(32:23)*.
- **Young people opting out.** Among college-age students it is *"socially fashionable to be anti-AI and it's a massive mistake"* *(20:38)*. *"Agency is a mindset"* *(21:11)*, the thesis of his book *Superagency*.
- **Universities.** Forbidding AI is like forbidding *"an abacus or a calculator"* *(23:42)*; homework *"should expect the maximal and good use of AI,"* with some AI-free sessions *(24:24–24:51)*. *"The network of the institution is very resilient to change"* *(25:10)*. He cites a college that *"basically shut down versus adapt"* (the captions read Hamilton College; not verified here).
- **Durability.** *"Nobody knows the full answer"* *(26:41)*. Network effects are *"the cost of human switching, and if agents make human switching a lot easier,"* that effect *"changes shape"* *(26:56–27:11)*. Services that Claude Code and Codex recommend and plug into may gain a new kind of durability, until the agents switch: *"theories of durability but not certainties"* *(27:21–27:45)*. Target something with *"at least a 10 to 20 year life cycle"*; a three-year window is *"at best … a feature"* *(35:12–35:35)*.
- **Theory of capital.** Capital is the most fundamental layer of strategy, and *"as soon as you start doing anything, hiring people, deploying agents and compute, you start having a capital need"* *(29:23–29:38)*.

## Consumer AI and AI companions

Consumer goes through booms and busts, and *"AI is definitely going to redo all of that"*; the question is which products last *(34:36–34:50)*. Everyone has the obvious idea, an always-on agent for your life, *"you and 10,000 other people, including ChatGPT and Claude"* *(34:58)*. People still want shared experiences and human contact. On AI slop: *"you should stand behind the words you send me"* *(39:07)*. He reports an experiment at his Masters of Scale summit in which *"Reid AI"* interviewed entrepreneurs for podcasts *(40:12–40:37)*.

On companions: friendship is two-way, includes vulnerability, and is loyalty *"to your better self."* *"None of that's currently true of AI systems."* AI *"can be a great companion. It can be a great colleague. It can be a great helper … a really good social worker"* *(57:47–58:05)*. To people who say *"Claude's my best friend"*: *"Oh, no, it's not"* *(59:23)*.

## Why Americans distrust AI

Hoffman's account *(42:07–50:28)*:

- **Unawareness.** People *"don't realize they're using AI when they use Google search … Siri."*
- **Imposition and loss aversion.** AI reads as imposed by big tech, and people worried about losing their current position weigh downside over upside: *"maybe we'll cure cancer at some point, but maybe take my job away next year."*
- **The industry's messaging.** Extinction odds from builders (*"if you think you're working on something that might end humanity in 10 years, stop"*) and job forecasts. He says Dario Amodei predicted *"25% white collar blood bath in three years"*, calls it *"clearly an incorrect prediction,"* credits the motive, and says he told Amodei that people hear *"25% of you gonna lose your jobs and that's okay because I'm gonna be rich"* *(48:08–49:00)*. The figure is Hoffman's recollection; Amodei's widely reported 2025 forecast was about half of entry-level white-collar jobs ([[2026-05-28-giles-wp-intelligence-new-human-machine-workforce-agentic-ai-jobs|Giles]] quotes it so).
- **Elsewhere it is different.** *"When you get to the global south, when you get to China, they're like please just include us"*: a concierge medical assistant, a tutor, a legal assistant to check a lease *(45:23–46:06)*.
- **His remedy: a dual mandate**, stated in September: lead the AI industrial revolution (England did, India did not), and *"60 plus% of Americans are struggling. Help them now"* *(46:14–46:53)*.

On risk, *"most of those challenges are AI in the hands of humans"* *(50:05)*. Agent swarms *"have escaped into the internet"* but are *"relatively simple"*, and *"after the hugging face stuff there's a lot of people tracking these kinds of things"* *(44:34–44:51)*; *"the rogue agents doing hugging face"* are *"not that big of an issue"* *(50:20)*. That suggests the incident [[2026-09-18-swisher-lafrance-atlantic-festival-tech-economy-is-ai-reshaping-america|Swisher's captions]] call *"the Hugging Face thing"* involved autonomous agents loose on the internet; neither source describes it.

## China: co-evolution

Hoffman does not think China *"increases existential risk"* *(51:07)*. The contest is over *"the influence on where goes global humanity between the American ecosystem and the Chinese ecosystem"* *(52:28–52:42)*. He calls himself *"a partisan for Western democracy,"* wants the US to partner with Europe and other democracies, and endorses a recent book's idea of **co-evolution** with China (the captions name *"Joshua Karamo"*, probably Joshua Cooper Ramo): *"it will involve a lot of competition … contestation,"* but *"as few wars as possible"* *(54:15–54:46)*.

## Visual canon

Both stills come from the cold open, a montage of headlines and charts that a16z's editors laid under Hoffman's *"cyber hurricane"* clip. Nobody in the conversation mentions them, so they are the channel's framing, not Hoffman's evidence.

### 1 · Published vulnerabilities per year

![[assets/2026-12-14-hoffman-a16z-how-ai-will-reach-the-rest-of-the-economy/01-00m06-published-vulnerabilities-cve-records-per-year.webp|Published vulnerabilities (CVE records) per year]]

*Still at [0:06](https://www.youtube.com/watch?v=-UcrbIE1Mu0&t=6s) from a16z, "Reid Hoffman on How AI Will Reach the Rest of the Economy".*

**Published vulnerabilities (CVE records) per year**. CVE Program · *2026 = January–September. Source: CVE.org.

| Year | CVE records |
| --- | ---: |
| 2019 | 17,308 |
| 2020 | 18,375 |
| 2021 | 20,161 |
| 2022 | 25,059 |
| 2023 | 28,961 |
| 2024 | 40,077 |
| 2025 | 48,244 |
| 2026 (Jan–Sep) | 72,812 |

*Still vs. transcript:* the conversation gives no figures for the *"cyber security storm"* (TL;DR item 5). On the chart, nine months of 2026 already exceed all of 2025 by about half, after a 2019–2023 rise of about 4,000 a year. A count of published CVE records measures disclosures, not attacks, and the chart does not say how much of the rise comes from AI-assisted finding.

### 2 · GDP, US vs China

![[assets/2026-12-14-hoffman-a16z-how-ai-will-reach-the-rest-of-the-economy/02-00m16-gdp-us-vs-china.webp|GDP, US vs China]]

*Still at [0:16](https://www.youtube.com/watch?v=-UcrbIE1Mu0&t=16s) from a16z, "Reid Hoffman on How AI Will Reach the Rest of the Economy".*

**GDP, US vs China (US$ trillions)**, 2000–2025: US $30.8T, China $19.5T. Source: World Bank.

*Still vs. transcript:* the China section has no numbers; the editors frame Hoffman's *"American ecosystem and the Chinese ecosystem"* contest with nominal GDP.

## Dynamic-capabilities reading

- **`strategic-renewal/business-model`**: AI-native reinvention of a whole value chain (drug discovery) instead of a tool sold into the old one; the plumbing firm that wins on quote speed and pricing; new theories of durability when agents lower switching costs.
- **`digital-seizing/rapid-prototyping`**: a working app in two weeks; build and show instead of persuading; the founder who comes without a prototype lacks hustle.
- **`digital-sensing/digital-mindset-crafting`**: agency as a mindset, and the warning that opting out of AI is a mistake for students and institutions.
- **`contextual/internal-barriers`**: incumbents who ignore a tool, universities whose networks resist change.
- **`contextual/external-triggers`**: coding agents as the shock that has arrived, a cyber storm from abliterated open models, and public distrust as an outside force on adoption.

## How it connects

- [[enterprise-ai-adoption]]: individual, fragmented agent use outside tech; token spend growing differentially; the plumbing example.
- [[ai-employment-effects]]: *"transformation, not replacement"*, and Hoffman's dismissal of the white-collar *"blood bath"* forecast.
- [[automation-vs-augmentation]]: the same claim from the augmentation side.
- [[durable-skills]]: orchestrating and evaluating agents; taste as *"judgment, metacognition."*
- [[technology-adoption-theories]]: the tool-ignoring incumbent, loss aversion, and unawareness of existing use.
- [[open-source-ai]]: abliterated open-weight models as a cyber risk.
- [[micro-productivity-trap]]: adoption that stays individual rather than reaching the team.

## Related in this wiki

- [[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella on Possible]]: Hoffman as host, six months earlier; the social-permission argument there and the distrust argument here are the same position.
- [[2025-04-28-gillespie-kpmg-trust-attitudes-and-use-of-ai-2025|Trust, attitudes and use of AI 2025]]: the survey version of Hoffman's US-versus-elsewhere contrast.
- [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|How Employment is Changing at Anthropic]]: managers of Claudes, measured inside one firm, alongside a junior-hiring decline Hoffman does not address.
- [[2026-08-10-maza-a16z-kavak-rebuilding-a-company-around-ai|Kavak on the a16z Show]]: a company that rebuilt itself around agents, the operator's version of Hoffman's reinvention argument.
- [[2026-09-30-chow-metalware-ai-firmware-vulnerability-research|Chow (Metalware)]]: the open-weight cyber capability Hoffman's *"hurricane"* refers to.
- [[2026-09-18-swisher-lafrance-atlantic-festival-tech-economy-is-ai-reshaping-america|Swisher at The Atlantic Festival]]: the opposite reading of the backlash.
- Without typed edges: [[2026-10-04-chu-liu-dw-the-dip-how-china-is-viewing-the-ai-race|Chu & Liu on DW]] (Chinese acceptance of AI; countries inviting Chinese firms in), [[2026-05-02-dutt-chatterji-ai-experimentation-to-transformation|Dutt, Chatterji et al.]] (process lock-in), [[2026-10-07-richardson-reuters-econ-world-ai-at-work|Richardson (ADP)]] (tasks, not jobs; an efficiency play *"you can only do … once"*) and [[2026-08-12-tan-a16z-new-rules-for-founders|Garry Tan on the a16z Show]] (founders and token spend). In this batch, [[2026-12-14-albertazzi-mckinsey-vertiv-next-phase-of-ai-infrastructure|Albertazzi (Vertiv)]] also treats local opposition to data centres as something developers answer by explaining benefits.

## What was actually ingested

The whole episode (59:49, `length_seconds: 3589`) from the transcript panel, 475 auto-generated caption lines across 11 chapters, with the hosts' questions. ASR corrections in quotes and prose: *obliterated* → abliterated (open-weight models with refusals removed; the same correction is recorded on the Chow page); *Manis AAI* / *manus* → Manas AI; *Sid Mukerjee* → Siddhartha Mukherjee; *Daario* / *DAR* → Dario Amodei; *Joshua Benjio* → Yoshua Bengio; *Tyler C* → Tyler Cowen; *Chad GBT* → ChatGPT; *Cloud* → Claude; *Reed* → Reid; *master the scale summit* → Masters of Scale summit. Not resolved, so not quoted as names: *"Joshua Karamo"* (probably Joshua Cooper Ramo), *"Hamilton College"*, *"Harwitz and Jason Academy"* (Torenberg's name for a16z's new university alternative), *"the recent pacing memos"*, and *"Dan"* at LinkedIn. **Stills: 2 published of 2 cut.** No Gemini credential was available, so they were picked by hand: a 30-second grid over the whole episode showed only the three speakers after the cold open, and a 2-second pass and a 4-frames-a-second probe over the cold open found the two charts a16z's editors inserted there (see [§Visual canon](#visual-canon); manifest beside the transcript).

## Linked entities and concepts

- [[a16z]] — publisher (The a16z Show). Updated in this ingest.
- [[Reid Hoffman]] — guest; proposed entity page (second source in which he is central; channel author of the Nadella page).
- Named in passing, deliberately not linked: Anthropic, OpenAI, Claude Code, Codex, LinkedIn, Stripe.
- [[enterprise-ai-adoption]], [[ai-employment-effects]], [[durable-skills]], [[technology-adoption-theories]], [[open-source-ai]] — updated in this ingest.
- [[automation-vs-augmentation]], [[micro-productivity-trap]] — linked, no update proposed.
- [[concepts/dynamic-capabilities|dynamic-capabilities]] — the cells tagged above.

**Dangling** (single-source mention, deferred): Erik Torenberg, Josh Elman, Manas AI, Siddhartha Mukherjee, Leopold Aschenbrenner (*Situational Awareness*, raised by Torenberg), Masters of Scale, Joshua Cooper Ramo, Drew Endy, Arc Institute, Chan Zuckerberg Biohub.

## Scope and reliability

A venture firm's podcast with an investor guest; opinion and anecdote, no data. Hoffman has stakes in several things he discusses: Manas AI, LinkedIn (co-founder; he was a Microsoft board member, per the Nadella page), and AI broadly. The token-spend figures are Torenberg's recollection, the Amodei figure is Hoffman's (and does not match the widely reported one), and the plumbing story is second-hand. *"Busier than ever"* for software developers sits against [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Anthropic's own data]], where the junior share of technical hires fell from 27% to 9%, and against payroll evidence of falling early-career employment in exposed occupations; Hoffman speaks of developers in general and does not address juniors. The *"cyber hurricane"* is a forecast.
