---
type: concept
aliases: ["AI sovereignty", "sovereign AI", "digital sovereignty", "strategic autonomy in AI", "cultural autonomy", "full-stack sovereignty"]
tags: [ai-sovereignty, sovereign-ai, digital-sovereignty, strategic-autonomy, own-vs-rent, cultural-autonomy, export-controls, industrial-policy, platform-governance, data-sovereignty]
confidence: 0.95
last_confirmed: "2026-12-12"
accessed_at: "2026-12-12"
source_count: 26
relationships:
  - type: supports
    target: open-source-ai
    via: "open weights are one of the routes to autonomy this page catalogues; open-source-ai holds the open-weights argument on its own terms, this page holds the autonomy question that open weights are one answer to"
  - type: supports
    target: responsible-ai
    via: "who decides what a model may do, and on whose authority, is a governance question; the state-versus-platform allocation of that authority is treated here and the instruments are treated there"
  - type: supports
    target: enterprise-ai-adoption
    via: "the own-versus-rent decision is made per capability and shapes what an organisation can adopt, at what cost, and with what dependency"
quality_score: 0.99
quality_notes: ['1 near-empty section(s)']
---

# AI Sovereignty

## Working definition

**AI sovereignty** is the degree of strategic autonomy an actor — a state, a firm, sometimes a smaller unit — holds over the AI capabilities it depends on. The wiki treats it as a **question about dependency and layers**, not a binary property, because that is how every source in the corpus that engages with it seriously ends up framing it.

Two distinct literatures land on the same word, and the page keeps them separate:

- **State-level sovereignty** — a nation's capacity to not be critically dependent on another nation for AI infrastructure. This is the older *digital sovereignty* argument with AI as its latest object.
- **Firm-level sovereignty** — an organisation owning rather than renting the intelligence inside its own product, *"down to the weights"* ([[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai|Huang / Sequoia]]).

## Key claims

### 1. Nobody is full-stack sovereign, and pursuing it is a category error

The strongest statement in the corpus is [[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|Sundararajan's]]: *"I don't think any country has full-stack AI sovereignty anyway — we have semiconductor dependencies, manufacturing dependencies, cloud dependencies."* He adds that blanket sovereignty is neither *"necessary or pragmatic"* and that for most countries it is *"very unlikely"* to be achievable at all.

This converts sovereignty from a *state to be attained* into a **portfolio decision**: *"it's really a question of what is the layer of AI that is most important for me to have strategic autonomy. Should I do it completely by myself or should I form an alliance?"*

### 2. The same layer-choice logic appears independently at the firm level

[[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai|Huang]] reaches the identical structure from venture practice: *"Sovereign AI isn't binary. You're not 0% or 100% sovereign."* Her decision is made **per capability** against four factors — cost, speed/latency, in-domain performance, and proprietary data — and her worked example is the sharpest illustration the wiki holds: in coding, the **agent is rented** (*"you want strong out-of-the-box performance and latency isn't a P0"*) while **tab-autocomplete is owned** (*"you really really care about speed and these API calls are so frequent that the costs really rack up"*).

That two sources arrive at *partial, layered, per-capability* autonomy from unrelated vantages — a labour economist on nation-states, a venture investor on startups — is the most load-bearing agreement on this page.

### 3. Going off-frontier in the name of sovereignty is the failure mode

[[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm|Nadella]] states the trade-off as a two-sided error: *"if in the name of sovereignty you go off frontier, that makes no sense; but being dependent on one frontier model also makes no sense."* His proposed resolution is Ricardian — the best form of sovereignty is *"preserving the comparative advantage embodied in your companies,"* not firewalls or data residency on their own. He pairs it with a warning about the passive-supplier position: a firm that merely feeds data to a foundation model has *"sovereignty and dignity both lost simultaneously."*

### 4. Open weights as a route to autonomy — and the epistemic argument underneath it

[[2026-07-10-hugging-face-ceo-companies-done-renting-their-ai|Delangue]] supplies the mechanism most often invoked: you cannot build durable autonomy on something you cannot inspect, because *"you can't study an API — it's a black box."* His national-positioning claim is that open-source leadership produces AI leadership *"almost automatically,"* citing Chinese models at roughly **41% of downloads** on Hugging Face in Spring 2026. [[2026-07-29-ng-washington-post-china-open-source-ai-competitiveness|Ng]] makes the same case as an *American competitiveness* argument rather than a sovereignty one. The full treatment of open weights on their own terms lives on [[open-source-ai]].

### 5. Cultural autonomy is a distinct motive, and it is not economic

The motive [[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|Sundararajan]] reports being surprised by is the one the economic framing misses entirely: *"an aspect that I've seen surprisingly be of considerable importance to a lot of countries is the issue of cultural autonomy, which has less to do with I want the technology to be domestically produced so I can preserve my bargaining power, but more about **I don't want a foreign technology teaching my second graders** in AI-enabled classrooms, because I want the culture that they learn when they're in school to be my country's culture."*

This matters for the layer-choice framing in claim 1: cultural autonomy does not point at the semiconductor or cloud layer at all. It points at the **application and post-training layer**, which is also the cheapest layer to hold — meaning the layer a country should pick may be determined by a non-economic motive.

### 6. Governance authority has shifted from states to platforms — unevenly

[[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|Sundararajan]] describes a fifteen-year *de facto* transfer: *"a lot of those roles shifted away from government and towards platforms… As a consequence, if I look at the US today, a lot of governance has to be done by the companies, because we're in a world where that is the system."* He contrasts this with China's *"top-down approach to platform governance… more active algorithmic governance,"* situated inside a broad industrial policy whose stated effect is avoiding *"over-capitalization in any particular slice,"* enforced *"through administrative directives rather than through a courtroom battle."* His prediction: AI governance *"settles in China much sooner than in the EU, and certainly much sooner than the United States."*

The **Mythos** sequence is his worked case, and he reads it as two phases — platform self-governance (the vendor withholds a model on cybersecurity grounds), then **state control** (the US government restricts access by nationality and the vendor disables the model outright). His conclusion is an admission of immaturity rather than a model: *"we're going to be making it up as we go along, and it's going to be both the government doing that and the platforms doing it."* The event itself is recorded on [[Anthropic]].

### 7. Scale offered as leverage is not sovereignty

[[2026-06-25-the-ai-factory-the-rewiring-of-indias-tech-industry|The FT's India film]] supplies the counter-case to the optimistic reading: *"offering up the scale of our population as a carrot to attract foreign tech companies is not a pathway to anything resembling sovereignty or resilience longer-term."* India lacks the chip and hardware base, and roughly *"$25bn worth of investment has left the country"* in early 2026 toward Taiwan and South Korea. The formulation *"India will become the use-case capital of the world… but not at the cost of sovereignty"* names the exact position a country can occupy while holding no autonomous layer at all.

### 8. China's own framing: diffusion, not the frontier, and a say for the rest of the world

Two September 2026 journalistic sources describe the Chinese position this page had seen only through a CGTN co-production. [[2026-09-18-reuters-on-assignment-inside-chinas-ai-race|Reuters' China correspondents]] say the two countries are *"running two very different races"*: the US is aiming for AGI and frontier dominance, while Beijing is pushing **diffusion** across every sector to lift productivity against a demographic decline. Chinese officials reject the "race" framing itself as a political tool for justifying export controls. [[2026-09-18-bloomberg-originals-how-china-plans-to-win-global-ai-race|Bloomberg Originals]] adds the external motive: cheap open models make *"the developing world … a tremendous battleground,"* offering *"an alternative to sort of US big tech"* to countries that *"want options"* amid trade wars, and leadership brings *"more say over the standards, over the rulemaking."*

This matters for claim 1's layer-choice framing. For a country buying rather than building, **the supplier's strategy is part of the choice**. A cheap open model from a state that treats adoption abroad as strategy is a different dependency from a frontier API sold by a firm under US export law, even when the two are technically equivalent.

Laurie Chen (Reuters) adds the view from outside both blocs: *"the vast majority of the world does not have the capacity to control advanced AI … a very small number of countries and very powerful corporations"* govern it, and the Global South *"should have a say."* This is the first statement in the corpus of sovereignty as **a voice in governance**, not ownership of a layer. It is a third meaning, alongside the economic (claims 1–4) and the cultural (claim 5).

[[2026-11-14-mccarthy-cnn-meanwhile-in-asia-china-data-centers|CNN's Meanwhile in Asia (Nov 2026)]] reports the physical side of the state programme from Ulanqab in Inner Mongolia: a national plan designating *"eight computing hubs and 10 so-called data center clusters,"* a $560 billion data-infrastructure plan announced in September (stated by the hosts, unsourced), and AI as a national priority for moving *"way up the supply chain"* and offsetting a declining population. Its China reporter, Simone McCarthy, names high-end chips, limited both by US export controls and by China's own import restrictions, as the largest hurdle.

[[2026-11-23-wang-xing-morgan-stanley-china-physical-ai|Morgan Stanley's Thoughts on the Market (Nov 2026)]] gives a bank's view of the same strategy in manufacturing. Robin Xing, its chief China economist, calls physical AI the *"second chapter"* of AI, *"industrywide adoption"* in factories, ports and logistics, because for a manufacturing economy *"simply working from the cloud is not so helpful."* He names *"chips… upstream equipment, semiconductor, GPUs"* as the bottleneck that absorbs China's AI investment today, and expects engineering *"to bypass single chip limits"* from 2028. On trade, China is moving *"from made in China to made by China"*: other countries' new factories *"are running based on Chinese components and machinery."* He names domestic social-welfare reform, which would raise consumer demand, as the way to manage the resulting trade tensions. A sell-side house view, stated without method.

## Debates and supersession

- **Whose sovereignty? (added 2026-11-22)** The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] and [[2026-11-19-wooldridge-stanford-hai-ai-goes-mainstream-ai100-seminar|Wooldridge's seminar]] mean national control of the whole stack, which only the U.S. and China can achieve. [[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai|Sonya Huang]] means a company owning its weights. The referents differ, so this is not a contradiction. The report's three-way choice (use U.S. models, build on Chinese open weights, or develop one's own) is the national version of the own-versus-rent question.
- **Is layered sovereignty a genuine convergence or a shared euphemism?** [[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai|Sundararajan]] and [[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai|Huang]] agree that sovereignty is partial and per-layer. Both, however, have reasons to prefer that answer: it is the answer that requires no one to stop buying frontier APIs. No source in the corpus argues the maximalist position seriously, so the agreement here is currently **unopposed rather than tested**.
- **The China comparison arrives through interested channels.** The most favourable characterisation of Chinese algorithmic governance and industrial policy in the corpus comes from an episode **co-produced with CGTN**, a Chinese state broadcaster, from a speaker who discloses that he advises the Internet Society of China. The claims may well be accurate; the wiki holds no independent source on Chinese AI governance mechanics against which to check them. **This is the largest single gap on this page.** *Partly closed 2026-09-19:* [[2026-09-18-reuters-on-assignment-inside-chinas-ai-race|Reuters' correspondents]], who have no Chinese state co-producer, describe the mechanism: pre-release testing coordinated by the **Cyberspace Administration of China** (political speech, censorship, child safety), plus technical-safety benchmarks from the industry and science ministries, with little independent in-lab testing. This supports Sundararajan's "administrative, top-down" characterisation. It is still a description without pass criteria or enforcement data, so the gap is narrower but not closed.
- **No measurement anywhere.** Every claim above is testimony or framing. There is no index, score, or dataset in the corpus that operationalises "sovereignty" for either states or firms. The one quantitative anchor — Hugging Face download share — measures model popularity, not autonomy.
- **Open question: does cultural autonomy have a technical instrument?** Claim 5 identifies a motive without naming what satisfies it. Post-training on national corpora, sovereign fine-tunes, and curriculum-level controls are all plausible answers; the wiki holds no source that examines any of them.
- **Open question: what does the EU do?** Sundararajan predicts the EU settles governance after China and before the US, and the corpus otherwise says almost nothing about European AI sovereignty despite it being an active policy area.

## Related concepts

- [[open-source-ai]] — open weights as the most-discussed route to autonomy, and the home of the own-vs-rent thesis on its own terms. This page deliberately does not duplicate that argument; it asks what autonomy is *for*.
- [[responsible-ai]] — the governance instruments (frameworks, oversight, risk appetite) that sovereignty decisions get implemented through.
- [[enterprise-ai-adoption]] — where firm-level own-vs-rent decisions show up as adoption behaviour.
- [[foundation-models]] — the layer most often named as the one countries want and mostly cannot hold.
- [[small-language-models]] — the practical reason a smaller actor can own *some* layer.

## Sources consulted

- [[2026-09-10-sundararajan-wef-radio-davos-thrive-in-age-of-ai]] — the layer-choice framing, cultural autonomy, the state-to-platform governance transfer, and the Mythos case.
- [[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai]] — firm-level sovereign AI, per-capability own-vs-rent.
- [[2026-06-05-nadella-hoffman-possible-ai-future-of-the-firm]] — comparative advantage, the off-frontier failure mode.
- [[2026-07-10-hugging-face-ceo-companies-done-renting-their-ai]] — open weights, download share, "you can't study an API."
- [[2026-07-29-ng-washington-post-china-open-source-ai-competitiveness]] — open weights as American competitiveness.
- [[2026-06-25-the-ai-factory-the-rewiring-of-indias-tech-industry]] — scale-as-leverage is not sovereignty; the extraction critique.
- [[2026-09-18-reuters-on-assignment-inside-chinas-ai-race]] — the two-races framing from inside China, CAC pre-release testing, and the Global South's claim to a say.
- [[2026-09-18-bloomberg-originals-how-china-plans-to-win-global-ai-race]] — the developing world as a battleground, and standard-setting as a motive.

## Mentioned in

- [[ai-employment-effects]] — the geopolitical fragmentation of AI supply as a labour-market condition.
- [[dynamic-capabilities]] — sovereignty choices as sensing/seizing under geopolitical constraint.


## Query location as a reason to run models on premise (added 2026-09-21)

[[2026-09-15-krishna-bain-winning-with-ai-era-of-experimentation-is-over|Krishna / IBM on Bain's Winning with AI, September 2026]]. IBM's CEO gives a sovereignty reason for open-weight, on-premise deployment in plain commercial terms: *"because of geopolitics people outside the US may worry a lot about where their queries and data is going."* It is the enterprise-level version of the page's national-level argument: control over where inference happens, not only over who trains the model. Krishna offers it alongside IP protection and cost, and does not rank the three.

## Continuity under disruption as a reason to own (added 2026-10-03)

[[2026-09-30-murphy-koomen-diu-defense-ai-adoption|Murphy / DIU at YC Root Access, September 2026]]. The CTO of the Pentagon's Defense Innovation Unit gives a motive this page had not recorded: keeping a service running when the link to a cloud model or provider is lost. Asked whether [[Defense Innovation Unit|DIU]] uses open-weight models for that failover, he answers *"absolutely, right, there's been a big push about sovereign, owning your AI, owning your model, having confidence in that."* The last clause is the part the other motives on this page do not raise. Holding a fallback model is not enough; the organisation also has to know the fallback gives good answers: *"are the outputs of that system still good? And the answer might be I don't know unless I've managed a very deliberate development to deployment cycle where I can snapshot that."* On this account, owning a model brings an evaluation cost with it (see [[ai-benchmarks]]).

His sourcing fits claim 2's per-capability logic: DIU works with frontier labs and also with people *"tuning models specifically for the government"* and *"distilling models for use cases on the edge."* He gives one result, a weekend of tuning a US open-weights model that raised a track-detection score from about 40% to 78% (caveats on [[open-source-ai]]). That is task performance, not the cultural-autonomy instrument asked about in *Debates*. A government official speaking to prospective vendors; no programme results are given.

## Strategic autonomy for middle powers, and a national platform built with a foreign partner (added 2026-10-08)

[[2026-10-04-chu-liu-dw-the-dip-how-china-is-viewing-the-ai-race|Claire Chu on DW's The Dip (Oct 2026)]]. Two observations from a China analyst:
- **Neither stack.** In Europe there is *"emerging distrust of Chinese hardware, of US software,"* and **strategic autonomy** has been *"the phrase of the last year or two"* for middle powers. She reads the reluctance to be *"boxed in by one single system or one single set of standards"* as an implicit guardrail on both the US and China.
- **Sovereignty with a foreign partner.** Kazakhstan's national AI platform is run by a joint venture of its government and the Chinese firm 01.AI, whose CEO sits on the president's AI council. A Kazakh-language model built by the same firm powers an AI board director, able to vote, at the sovereign wealth fund. A month earlier Kazakhstan had joined a US-led initiative, and a US-backed data centre is planned there. A national platform and a national-language model, two of this page's markers of sovereignty, here come from one foreign supplier. Chu also describes China training government employees and vocational students on Chinese systems, which embeds standards *"without… formal partnerships or allegiances."*

An analyst's view, with some names inferred from auto-captions (see the source page). Confidence unchanged.

## Sovereignty as preserving choice, and interoperable accountability (added 2026-10-15)

[[2026-10-13-romeo-bloomberg-new-economy-wrong-ai-race|Romeo (Oliver Wyman Forum, Oct 2026)]], speaking in New Delhi, reports Oliver Wyman Forum research in India showing strong demand both for building AI as a national capability and for access to the world's best models. He calls this *"not a contradiction"* but *"a new definition of sovereignty that focuses on emphasizing the permission and preserving choice rather than eliminating dependence."* It is the same position as claim 1 on this page (nobody is full-stack sovereign) stated as a goal: keep the option to switch rather than own every layer. On regulation he adds: *"We don't need every country to regulate AI identically. We just need interoperable accountability."* The research is unpublished and the talk gives no figures for it. Confidence unchanged.

## Owning intelligence as an argument against concentration (added 2026-10-17)

[[2026-10-15-lin-stanford-ai-club-building-in-the-ai-era|Alfred Lin (Sequoia) at the Stanford AI Club (Oct 2026)]], from the same firm as [[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai|Huang's keynote]], gives firm-level sovereignty an economic rather than geopolitical reason: *"We're not just going to let two or three models win. That's not how economies work. We don't like that concentration of power… and we don't want to put all our data there."* His example: *"How do you own your own intelligence for a pharmaceutical company? You're going to take open weight models and program it on your own data."* Harvey started on frontier models and now trains its own *"because they wanted to own their own intelligence."* The portfolio companies he names (Chai Discovery, Isomorphic, Reflection, LangChain) are bets on this outcome, so the claim is also an investment thesis.

## Owning the workflow, the harness and the data (added 2026-10-25)

[[2026-10-20-hamalainen-lala-takkar-mckinsey-economics-of-enterprise-ai|McKinsey's Explainer on the economics of enterprise AI (Oct 2026)]]: Lari Hämäläinen, a McKinsey senior partner, states firm-level sovereignty as cost and control advice: *"Our clients need to be in control of their own AI."* That means owning the workflow design, *"the harnesses, so the software… around the language model,"* and the data, and he expects open-source models run under the firm's own control to be *"preferential… for many many of our clients."* It is the own-versus-rent argument of the [[2026-08-11-huang-sequoia-own-your-intelligence-sovereign-ai|Sequoia keynote]] reached from AI spend reviews rather than from product strategy.

## Sovereignty as the whole stack (AI100, added 2026-11-22)

The [[2026-11-10-ai100-ai-goes-mainstream-2026|AI100 2026 report]] defines sovereignty as a country's *"capacity to independently develop, deploy, and govern AI ... via their own infrastructure, data, models, and expertise"* (KT5). Its Deep Dive One maps each layer as a dependency:
- **Data networks:** more than 95% of international data traffic crosses about 550 undersea cables, increasingly owned by hyperscalers. There have been cuts in the Red Sea, the Baltic and the Taiwan Strait, and Starlink seeks a monopoly in low-orbit satellites.
- **Chips:** over 90% of advanced chips are made in Taiwan, and ASML has a near monopoly on lithography.
- **Materials and energy:** rare earths and helium; energy pulls the Gulf states, the Nordics and North America onto the map.
- **Middle powers** (G42, HUMAIN, IndiaAI, the UK AI Security Institute, EU gigafactories) hedge between the blocs.

A June 2026 U.S. ruling that denied non-U.S. users access to Anthropic's leading models brought the dependence risk *"into sharp focus."* For each country, the choice is to *"employ proprietary U.S. models, build on open-weight Chinese models, or develop their own sovereign capabilities."* [[2026-11-19-wooldridge-stanford-hai-ai-goes-mainstream-ai100-seminar|Wooldridge's seminar]] condenses this to a six-part stack (skills, data, chips, secure pipelines, cheap energy, the ability to build data centres) and answers *"Who can do this? USA. China."*

## Sovereignty for firms: tacit knowledge in the weights (added 2026-11-22)

[[2026-09-16-microsoft-becoming-a-frontier-firm-second-edition|Microsoft's Frontier Playbook, second edition (Sept 2026)]] moves the question from nations to companies. It quotes Satya Nadella: *"Increasingly, customers want to be able to capture the tacit knowledge they possess inside of model weights as their core IP. This is probably the most important sovereign consideration for firms."* Control *"comes down to one decision: whether your intelligence compounds inside your boundary or leaks beyond it."* It names four factors:

- hill-climbing infrastructure;
- data residency, including sovereign cloud for regulated work;
- model independence (*"Can you change models without rebuilding the architecture around them?"*);
- tenant isolation.

*"Retrofitting data residency and tenant isolation after deployment is orders of magnitude harder than building them in from the start."* The publisher sells this architecture.

## Permitting as the bottleneck for domestic chip plants (added 2026-11-23)

[[2026-11-19-raimondo-holcomb-harvard-iop-managing-unemployment-ai-economy|Gina Raimondo (Nov 2026)]], Commerce Secretary when the CHIPS Act was implemented, says she was told it *"would take seven years before TSMC… could put a shovel in the ground"* because of local, state and federal permitting and NEPA. A bipartisan law she worked on with senators Ted Cruz and Mark Kelly exempted the projects from NEPA *"because they were critical to national security"*; *"today, for the first time ever in America's history, TSMC is building leading edge semiconductors"* in the US, with a second factory producing and *"four more"* on the way. Eric Holcomb, on data centres: *"compute is power, and it's part of our arsenal as a country."* Her own account of her department's work, given as an example of a party giving ground to create jobs.

## Sovereignty as a model that improves on your data (added 2026-11-23)

[[2026-11-20-saedi-odd-lots-chinese-open-weight-models|Daniel Saedi (Minerva) on Odd Lots, Nov 2026]] ranks sovereignty and control second among the benefits of open weights, after cost. He cites *"Karp and Satya"* and expects it to be *"a huge issue in '27 as companies realize they're sending their data out to Anthropic and OpenAI, and they're not getting anything in return."* When a host notes the labs say they do not train on corporate client data, he agrees and changes the ground: *"The model doesn't get any better based on your use case,"* whereas with your own weights *"maybe I should be training it on my data as well so that it gets better."* His third benefit is bargaining power: a homegrown model makes the labs *"engage in value based pricing."* The same idea appears in Nadella's *"tacit knowledge … inside of model weights"* quoted in §Sovereignty for firms; Saedi's version comes from a startup that fine-tunes Qwen on its customers' data with their permission.

## "A million models": ownership as a condition of democracy (added 2026-12-12)

[[2026-12-02-babuschkin-yc-lightcone-betting-against-the-labs|Igor Babuschkin (River AI) on YC's Lightcone (Dec 2026)]] gives a political reason for firms and people to own their models. A host puts it as *"owning your own weights and running your own intelligence is actually sovereignty."* Babuschkin answers: *"I don't see how else we can have a democratic society the way we have now."* He wants to *"spread out the ownership"*, with *"like a million models"* rather than *"one mega model that everybody accesses."* He also argues resilience: if that one model *"is built in the wrong way or the API goes down"*, everyone who depends on it is stuck.

[[2026-10-15-lin-stanford-ai-club-building-in-the-ai-era|Lin]] makes the case against concentration on economic grounds. Babuschkin makes it on democratic ones, as a seller: River AI trains and hosts companies' own models. He extends the argument to security. Open-weight models would make *"defensive tokens"* cheap for *"the bottom 99% of companies"*. Frontier labs give cyber-defence tools to big enterprises but not to small businesses, because such an agent *"could also… be used for offense."*

## Owning capability to stay robust, and to control supply (added 2026-12-12)

Two sources ten days apart give reasons to own AI capability that are about resilience rather than data. [[2026-12-10-lawrence-cambridge-next-chapter-of-ai-2027|Neil Lawrence (Cambridge, Dec 2026)]] says a recent Outlook collapse showed *"how dependent we had become on one company to provide our communications,"* and expects that *"a lot of people are going to start bringing some of those capabilities back in house so that they remain robust when these hyperscalers fail."* [[2026-11-30-gu-cnbc-tech-download-xpeng-ev-makers-become-ai-companies|Brian Gu of Xpeng (CNBC, Nov 2026)]] gives a manufacturer's version. Xpeng replaced NVIDIA chips with its own Turing chip, partly to *"control your destiny on the supply chain side,"* in quantity and in cost, and *"having control of that core part of your… tech stack is very strategic"* for a brand with global aims. Gu argues from efficiency and supply, not export controls. Both sit beside [[2026-09-30-murphy-koomen-diu-defense-ai-adoption|the DIU's failover to an owned model]] and the own-versus-rent arguments above. Neither source names a dated outage or a supply shock.

