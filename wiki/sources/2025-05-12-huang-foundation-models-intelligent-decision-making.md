---
type: source
kind: paper
title: "Foundation models and intelligent decision-making: Progress, challenges, and perspectives"
author: ["Jincai Huang", "Yongjun Xu", "Qi Wang", "Qi (Cheems) Wang", "Xingxing Liang", "Fei Wang", "Zhao Zhang", "Wei Wei", "Boxuan Zhang", "Libo Huang", "Jingru Chang", "Liantao Ma", "Ting Ma", "Yuxuan Liang", "Jie Zhang", "Jian Guo", "Xuhui Jiang", "Xinxin Fan", "Zhulin An", "Tingting Li", "Xuefei Li", "Zezhi Shao", "Tangwen Qian", "Tao Sun", "Boyu Diao", "Chuanguang Yang", "Chenqing Yu", "Yiqing Wu", "Mengxian Li", "Haifeng Zhang", "Yongcheng Zeng", "Zhicheng Zhang", "Zhengqiu Zhu", "Yiqin Lv", "Aming Li", "Xu Chen", "Bo An", "Wei Xiao", "Chenguang Bai", "Yuxing Mao", "Zhigang Yin", "Sheng Gui", "Wentao Su", "Yinghao Zhu", "Junyi Gao", "Xinyu He", "Yizhou Li", "Guangyin Jin", "Xiang Ao", "Xuehao Zhai", "Haoran Tan", "Lijun Yun", "Hongquan Shi", "Jun Li", "Changjun Fan", "Kuihua Huang", "Ewen Harrison", "Victor C.M. Leung", "Sihang Qiu", "Yanjie Dong", "Xiaolong Zheng", "Gang Wang", "Yu Zheng", "Yuanzhuo Wang", "Jiafeng Guo", "Lizhe Wang", "Xueqi Cheng", "Yaonan Wang", "Shanlin Yang", "Mengyin Fu", "Aiguo Fei"]
publisher: "The Innovation 6(6): 100948 (Cell Press partner journal; published by Elsevier on behalf of Youth Innovation Co., Ltd.)"
url: "https://doi.org/10.1016/j.xinn.2025.100948"
raw: "../../raw/papers/2025-05-12-huang-foundation-models-intelligent-decision-making.md"
date_published: 2025-05-12
date_ingested: 2026-12-04
length: "~29 journal pages of review text plus 639 references (41 PDF pages); body read in full from a pdftotext conversion, Tables 1-2, Figures 1-8 and the graphical abstract checked against the rendered PDF pages; reference list searched, not read"
license: "CC BY-NC-ND 4.0"
tags: [foundation-models, intelligent-decision-making, decision-support-systems, review-article, survey, llm-agents, reinforcement-learning, offline-rl, meta-rl, hierarchical-rl, multi-agent-rl, vision-language-action, learning-from-videos, generative-simulation, parameter-efficient-fine-tuning, lora, agent-memory, planning, tool-use, simulation, hallucination, prompt-injection, memory-poisoning, membership-inference, value-alignment, healthcare, dentistry, urban-science, agriculture, finance, education, ooda-loop, chinese-academy-of-sciences, national-university-of-defense-technology, the-innovation]
relationships:
  - type: supports
    target: 2022-10-06-yao-et-al-react-synergizing-reasoning-acting
    via: "the reason-and-act loop as a planning method for LLM agents; the survey reviews ReAct (its ref. 315) as the method that combines chain-of-thought reasoning with tool use"
  - type: supports
    target: 2024-12-19-anthropic-building-effective-agents
    via: "the parts of an LLM agent: a model given memory, tools and planning, acting in a loop on feedback from its environment"
    confidence: 0.6
---

# Huang, Xu, Wang et al. (2025): Foundation models and intelligent decision-making

> *Public summary (the journal's own, verbatim):* "Decision intelligence evolved from rule-based to AI-driven, enabling adaptive, context-aware choices. Foundation models unify knowledge to enable scalable, adaptive decision-making in healthcare and other fields. The decision-making foundation model's progress hinges on security, privacy, and human-AI ethics."

## TL;DR

A **review article** in *The Innovation* 6(6): 100948 (received 10 February 2025, online 12 May 2025, issue 2 June 2025), open access under CC BY-NC-ND 4.0. It has **71 authors**; the first 20 are marked as equal contributors and 13 are corresponding authors. Most are at Chinese universities and research institutes: 21 list the Institute of Computing Technology of the Chinese Academy of Sciences, and 7 list the National University of Defense Technology (its College of Systems Engineering, its Laboratory for Big Data and Decision, and its College of Science), including first author **Jincai Huang** and corresponding author **Sihang Qiu**. The National Innovative Institute of Defense Technology and the Dalian Naval Academy appear once each. A minority are outside mainland China (Hong Kong, Singapore, Edinburgh, London, Vancouver), and four are at IDEA Research (Shenzhen), JD Technology or HUA-Innovation High-Tech (Hangzhou). The survey collects no data of its own.

**Its subject is "intelligent decision-making" (IDM)**: AI that takes over or assists phases of a decision. It frames decisions with Boyd's **OODA loop** (observe, orient, decide, act) and defines IDM as *"surrogating some OODA phases or assisting human capabilities in evaluating options, making choices, or manipulating outcomes"*. Its claim is that foundation models (FMs) move IDM from scenario-specific to *"scenario-versatile"* models, which compress *"large-scale decision-making episodes into large-scale model parameters"*.

**What it covers, in order:**

1. A **genealogy** of decision systems: rule-based decision support, data-driven decision support (deep RL, search, optimisation), and decision-making with FMs (Figure 1).
2. **How FMs are built and optimised** (Figure 2, Table 1).
3. **Six roles an FM can play** in a decision system, and a framework table of three of them (Figure 3, Table 2).
4. **Three paradigms**: LLM-empowered AI agents; advanced deep RL (offline, meta, hierarchical, multi-agent; Figure 4); and FM-based paradigms that learn from demonstrations, videos and generated simulations (Figure 5).
5. **Key technologies**: memory, planning, tools and action (Figure 6), and simulation.
6. **Nine application domains** (Figure 7), from information science to education.
7. **Risks**: attacks on LLM agents, hallucination, training-data privacy, and social management and value alignment (Figure 8).
8. **Future directions**: interpretability, interdisciplinary decision-making, and models that adapt during inference.

## The argument, section by section

### Decision-making and its genealogy

The introduction runs from von Neumann and Morgenstern's expected utility, through Herbert Simon's *Administrative Behavior*, to Kahneman and Tversky's prospect theory. It then adopts OODA (Boyd 1976) as *"one widely accepted multistep decision-making framework"*. IDM has **four elements**: an environment that returns observations and feedback; agents with an action space; a reward or utility function; and *"intelligent tools"* (rules, search, learning models, FMs). Environments are further sorted by the Markov property, by observability (MDP or POMDP) and by stationarity.

**Figure 1** draws the history in three panels:

- **Rule-based decision support.** A MYCIN architecture diagram (fact base, rule base, inference engine, explanation module), with Dendral (1968), MYCIN (1972), XCON (1980), CLIPS (1985) and Jess (1995).
- **Data-driven decision support.** Deep RL, model predictive control and Monte Carlo tree search, with milestones from CPLEX (1980s), Chinook (1994) and Deep Blue (1997) to AlphaGo (2016), AlphaZero (2017), AlphaStar (2019) and AlphaFold (2021).
- **Decision-making with FMs.** The three-step InstructGPT training diagram (supervised policy, reward model, PPO), with GPT-1 (2018) to GPT-4 and LLaMA (2023), then OpenVLA, Genie, RoboGen, OpenAI o1 and Sora (2024), and DeepSeek-V3, Operator and DeepSeek-R1 (2025).

The graphical abstract draws the same history as arcs, from expert systems, linear and dynamic programming, Bayesian networks and early RL (Q-learning, SARSA, MCTS) to transformer-era techniques (attention, chain of thought, RAG, mixture of experts, LoRA, distributed training, compression).

Conventional techniques (game theory, heuristic optimisation such as genetic algorithms, particle swarm, ant colony, tabu search and simulated annealing, and knowledge-based Bayesian and expert systems) suit *"simple linear low-dimensional"* problems. They run into *"scale explosion"* in high-dimensional state-action spaces, where RL and large models do better. The survey also sketches value-based, distributional, policy-based and actor-critic RL, and the multi-agent RL training schemes DTDE, CTDE and GTDE.

### Foundation models: development and optimisation

The survey uses the Stanford CRFM definition (Bommasani et al. 2021): an FM is *"any model that is trained on broad data (generally using self-supervision at scale) that can be adapted (e.g., fine-tuned) to a wide range of downstream tasks"*. It traces FMs in NLP, computer vision, graph learning, time series, code and speech, then LLM architectures (encoder, causal decoder, prefix decoder, encoder-decoder), pretraining, fine-tuning and alignment (RLHF), and the multimodal families.

**Figure 2** is a pyramid titled *"Decision intelligence system"*:

- **Applications at the top:** automatic driving, robots, unmanned aerial vehicles.
- **The model layer:** LLaMA 3, CLIP and DeepSeek.
- **Key techniques:** fine-tuning, mixture of experts, model compression, high-performance computing.
- **Base models:** Transformer, CNN, diffusion model, GNN.
- **The advantages of FMs in decisions,** listed beside the pyramid: strong prediction, cross-domain knowledge integration, and human-machine collaboration.

**Table 1** compares three fine-tuning methods in words only, with no numbers:

| Method | Parameter efficiency | Training speed | Task performance |
| --- | --- | --- | --- |
| LoRA | high | faster | close to full parameter tuning |
| QLoRA (printed "QLoA") | very high | very fast | slightly lower than LoRA |
| Adapter-based | medium | faster | close to full parameter fine-tuning |

On deployment it cites QLoRA fine-tuning a 65B model on one 48 GB GPU, SANA-0.6B as *"20 times smaller and over 100 times faster"* than Flux-12B, and LLaMA 3.2 3B as an on-device model with a 128k context (see [[small-language-models]]).

### The roles an FM can play in a decision

Drawing on Yang et al.'s *Foundation models for decision making* (2023) and Yang's 2024 Berkeley thesis, the survey lists six roles. **Figure 3** shows each as a loop:

- **Perceiver:** turns text, image, audio and video from several environments into a state.
- **Planner:** turns a task prompt into candidate policies.
- **Decision-maker:** maps a state and prompt to a policy and action, and learns from reward.
- **Actor:** executes through tools such as APIs, WebGPT and Python.
- **Environment and designer:** the FM is the environment, or designs its reward, transition and state functions.
- **Human-machine interactor:** turns a human command in dialogue into a policy and action, and interprets the result back to the human.

The text adds an **encoder** role (turning non-numerical state into vectors) and a **conditional generative** role (generating behaviour and world models from a task description).

**Table 2** condenses three of the roles:

| FM function | Main modelling technologies | Application domains | Merits | Flaws |
| --- | --- | --- | --- | --- |
| Agent | LLM chain of thought; reinforcement learning; expert rules | Robotics, financial trading | general-purpose decision-making in complex environments, real-time response | low inference efficiency, safety verification, alignment with human values, quality and latency in generation |
| Environment | Generative simulation (GenSim) | Urban planning, medical simulation | low-cost generation of diverse scenarios, pretraining for high-risk tasks at lower cost | significant Sim2Real gap, high complexity in multimodal dynamic modelling |
| Interactor | Retrieval-augmented generation (RAG) | Educational assistance, intelligent customer service | natural language interaction, user-friendly, personalised demand matching | high hallucination risk, privacy protection, ethical alignment |

### Three paradigms

**LLM-empowered AI agents.** Agents decide using rules and experience held in the LLM, and adapt *"without requiring extensive retraining"*. The techniques the survey names are RLHF (with direct preference optimisation as a cheaper alternative), RAG, search (beam search, MCTS) and reasoning methods (chain of thought, tree of thoughts, graph of thoughts). Its application examples are mostly games and simulations: StarCraft (the LLM-PySC2 and SC-Phi2 testbeds), Werewolf, Minecraft, Balderdash, TMGBench, AdaSociety and AI Metropolis. Autonomous driving, robotics and simulations of economic behaviour are the others.

It names three limits:
- weak handling of non-text signals (images, audio, sensors);
- latency in low-level, high-frequency control;
- safety, since without alignment agents *"may make unintended and potentially harmful decisions"*.

**Advanced deep RL** (Figure 4). Vanilla RL assumes a Markov decision process *"with complete elements that seldom belong in the real world"*, and it depends on *"reward engineering, which is based on nontrivial expert knowledge"*. Four extensions address this:
- **Offline RL** learns from a static dataset, for fields where exploration is risky, such as *"millions of automatic transactions in financial markets"*.
- **Meta RL** learns to adapt to new tasks from a few episodes.
- **Hierarchical RL** splits a long task into subgoals.
- **Multi-agent RL** coordinates several agents, usually through centralised training with decentralised execution. Its open problems are communication design, credit assignment and nonstationarity.

The section ends by saying FMs and RL are *"increasingly intertwined"*.

**Advanced FM paradigms** (Figure 5). Scaling decision models needs many decision scenarios, but collecting them with real robots is risky: *"a classic chicken-and-egg dilemma"*. The figure shows three ways around it:

- **Vision-language-action models.** The figure shows OpenVLA, built on Llama 2 7B, trained on 970k robot episodes and turning *"Wipe the table"* into a closed-loop control policy. The survey also names RT-2 and UniPi. Limit: dependence on large VLA datasets.
- **Learning from videos.** Internet video is turned into state-action trajectories. Limits: partial observability, noise and incomplete action spaces. *"Even the latest interactive generative decision-making model Genie-2 relies on massive expert annotations."*
- **Generative simulation.** The figure is RoboGen's pipeline: an LLM proposes tasks (*"Close the laptop lid"*), generates and checks a scene, decomposes the task and writes rewards, and the agent learns the skill. Limit: the Sim2Real gap.

### Key technologies, and simulation

**Figure 6**, adapted from Lilian Weng's 2023 blog post *LLM-powered autonomous agents*, draws the agent as **perception, memory (short-term, *"limited by the context window"*; long-term, like *"a computer's hard drive"*), planning (input-output prompting, CoT, CoT with self-consistency, ToT), tools (APIs, decision-tree and heuristic search, calculator, calendar) and action**, with reflection, self-critique and subgoal decomposition feeding back into planning.

The text then gives a lineage for each part:
- **Memory:** RNN, then LSTM, memory networks, the Transformer, the Compressive Transformer, RAG and Mamba.
- **Planning and tool use:** hierarchical task networks and World Models (Ha & Schmidhuber 2018), then Toolformer, ToolLLM (16,000+ real APIs) and OS-Copilot.
- **Reasoning with acting:** ReAct (described twice, and credited to *"Google DeepMind"*), world-knowledge models, and Voyager in Minecraft.

A separate section treats **simulation** as both a decision aid and a training ground. It quotes the US Department of Defense definition of simulation and groups its uses as **prediction, causal reasoning and emergence discovery**, with epidemic-control examples. In training, simulation offers safe environments (TongVerse, Isaac Sim, Genesis), tests generalisation, and supports alignment: reinforcement learning from hindsight simulation (RLHS) *"consistently outperforms RLHF in helping users achieve their goals"*, as the cited study reports.

### Application domains (Figure 7)

Figure 7 places FMs at the centre in three roles (environment, agent, human-machine interactor), lists the data each field supplies, and rings it with nine domains:

| Domain | What the section covers | Examples it gives |
| --- | --- | --- |
| Information science | robotics and autonomous systems, remote sensing, intelligent manufacturing, next-generation networks, power systems | Gato, PaLM-E; robot swarms using DeepSeek that show *"emergent social behaviors such as collaboration, negotiation, and mutual error correction"* in zero-shot settings; SatMAE, Scale-MAE; Time Series Transformer for fault diagnosis; a 16.7 MB BERT-based threat detector at 98.2% accuracy across 14 attack types; State Grid's decision system and China Southern Power Grid's "Big Watt" model, ABB Ability, Alpiq Grid Sense |
| Mathematical science | architectures, optimisers, modelling and simulation, symbolic mathematics, decisions under uncertainty | physics-informed neural networks, AlphaTensor, Bayesian neural networks for epidemics |
| Life sciences | de novo drug design, synthetic biology, health interventions, precision nutrition | chemical language models for PI3Kγ ligands; RL with MCTS for protein nanomaterials; RL meal recommendation |
| Healthcare | diagnostics, treatment, prognosis, clinical workflow | GPT-4 at *"near-expert performance"* on medical question answering; MedSAM, MUSK, Nucleotide Transformer, scGPT, GET, GatorTron |
| Dentistry | diagnosis, prognosis, treatment planning | ChatGPT-4 scored **71.7%** on 30 oral-surgery questions graded by an oral surgeon; AI predicting the need for orthognathic surgery and premolar extraction at about 91% |
| Urban science | prediction, interpretable decisions, participatory planning, policy evaluation | LLMs as zero-shot forecasters beating ARIMA; UniST; LLM agents that role-play a planner and residents, with a *"fishbowl"* discussion |
| Agricultural science | crop management, plant breeding, livestock | multimodal FMs for phenotype prediction (CLIP, BLIP) |
| Economic science | credit and inclusive finance, investment support, risk control and *"intelligent regulation"*, new financial services | regulatory-technology experiments by the Monetary Authority of Singapore, the UK FCA and the US SEC |
| Educational science | personalised learning, tutoring and feedback, institutional decisions | DeepSeek-V3 for real-time feedback; predicting at-risk learners |

Each domain section ends with challenges. Most come back to small or noisy domain data, privacy, interpretability, deployment cost and fit with local populations. Healthcare names training data that is mostly Western, and *"model performance on standardized evaluations does not always translate seamlessly to the variability of real-world practice"*.

### Risks (Figure 8)

Figure 8 has three panels: algorithm attack and defence, application privacy and risk, and system trustworthiness and robustness.

- **Attacks on LLM agents.** External attacks are **prompt injection** (including through tools), **agent memory poisoning** (misleading entries in the retrieval database) and **backdoors in the "plan of thought"** (poisoned demonstrations plus a trigger in the query). Internal attacks are jailbreaks, **model interrogation** (forcing out low-ranked tokens when top-k predictions are visible) and backdoors implanted by instruction fine-tuning. The defences listed are delimiters, paraphrasing, shuffling the demonstrations, detecting poisoned memory by perplexity, adversarial training, stronger system prompts and output filtering.
- **Hallucination.** Three kinds: input-conflicting, context-conflicting and fact-conflicting. Three causes: noisy training data, *"error invisibility"* and overconfidence. Kadavath's group found that a model has *"equal confidence in generating correct answers and incorrect answers"*. The mitigations listed are curated corpora, curated supervised fine-tuning, decoding strategies (factual-nucleus sampling, chain-of-verification, inference-time intervention) and uncertainty estimation.
- **Training-data privacy.** Membership-inference and extraction attacks (Carlini et al. on GPT-2; a document-level attack on 7B+ models). The survey says such attacks on LLMs are still little studied.
- **Social management and alignment.** Mass-produced false content; social bots that deepen the *"information cocoon"*; and regulatory gaps in health care. The survey states that Med-PaLM outperforms *"human doctors in eight out of nine clinical dimensions in terms of diagnostic accuracy"* while the FDA has been *"reluctant to certify LLMs as medical devices"*. It also states that GPT-4's error rates rise *"by 19% in low-resource settings"* on non-Western datasets. On alignment it covers benchmarks such as FLAMES (which tests harmlessness and Chinese values) and ALI-Agent, studies of Korean social values and of cultural heritage, and Microsoft Research Asia's **Value Compass / BaseAlign**, which aligns a model toward a target vector in Schwartz's space of basic human values. It closes on the *"alignment tax"* and scalable oversight, and calls for sector-specific compliance frameworks, mandatory bias audits and cross-cultural benchmarks.

### Conclusion and future directions

There are three directions:
- **Interpretability.** Chain of thought *"can partially reveal"* how a model decides, but generation is unstable, granularity is uncontrollable and the reasoning may not match human reasoning. This matters most in *"high-risk industries like military, law, and healthcare"*.
- **Interdisciplinary IDM**, which brings in law and economics so decisions are compliant and affordable.
- **Models that self-evolve and update during inference**, for decision environments that keep changing.

## Where it sits in the wiki

- **[[foundation-models]]**: the concept page covers scale, cost, openness and the frontier race. This survey covers what FMs do *inside* a decision system: the roles of perceiver, planner, decision-maker, actor, environment and designer, and interactor, and the paradigms (VLA, learning from video, generative simulation) that use them.
- **[[ai-agents]]** and **[[react-reasoning-acting]]**: the survey reviews [[2022-10-06-yao-et-al-react-synergizing-reasoning-acting|ReAct]] as the planning method that combines chain-of-thought reasoning with tool use, alongside Toolformer and Voyager, and Tree of Thoughts by the same first author, [[Shunyu Yao]]. Its agent diagram (Figure 6: memory, planning, tools, action) describes the same parts as the *augmented LLM* in [[2024-12-19-anthropic-building-effective-agents|Anthropic's Building effective agents]]. The survey also places LLM agents next to the reinforcement-learning tradition of agents, with rewards, policies and environments.
- **[[multi-agent-failure-modes]]**: the survey's multi-agent RL problems (nonstationarity, credit assignment, inter-agent communication) concern RL agents; the concept page collects failures of multi-agent LLM systems.
- **[[responsible-ai]]**: Figure 8 is a catalogue of agent-specific attacks (memory poisoning, plan-of-thought backdoors), a hallucination taxonomy, and value alignment in Schwartz's terms.
- **[[ai-in-health-care]]**: the healthcare and dentistry sections describe FMs as clinical decision support, a capability view, where the concept page's sources measure adoption in hospitals.
- **Other senses of "decision-making" in the wiki.** [[2024-12-01-csaszar-ketkar-kim-ai-strategic-decision-making|Csaszar, Ketkar & Kim]] study LLMs generating and evaluating business strategies. [[2026-03-11-allen-mcdonald-how-well-can-ai-do-strategy-simulation-benchmark|Allen & McDonald]] test LLMs on a multiperiod business simulation. The survey's own strategic-reasoning examples are games (StarCraft, Werewolf, TMGBench).
- Organisations named: [[OpenAI]] (GPT series, Codex, the InstructGPT diagram in Figure 1), [[Google DeepMind]] (AlphaTensor, Genie-2, and the survey's attribution of ReAct), [[Google Research]] (where ReAct's own paper places it, with Princeton), [[Microsoft]] (Microsoft Research Asia's Value Compass).

## Linked entities and concepts

- Entities: [[OpenAI]], [[Google DeepMind]], [[Google Research]], [[Microsoft]], [[Shunyu Yao]] (cited work).
- Concepts: [[foundation-models]], [[ai-agents]], [[react-reasoning-acting]], [[responsible-ai]], [[ai-in-health-care]], [[multi-agent-failure-modes]], [[small-language-models]].
- **Dangling** (single-source mention, deferred): Jincai Huang (first author, National University of Defense Technology), and the 13 corresponding authors: Sihang Qiu, Yanjie Dong, Xiaolong Zheng, Gang Wang, Yu Zheng, Yuanzhuo Wang, Jiafeng Guo, Lizhe Wang, Xueqi Cheng, Yaonan Wang, Shanlin Yang, Mengyin Fu, Aiguo Fei. The other 57 authors are single-source too.

## What was ingested and source quality

The whole body, read from a `pdftotext` conversion of the publisher's PDF (41 pages: the graphical abstract page, review text on journal pp. 1-29, then 639 references). The conversion flattens Tables 1-2 and Figures 1-8, so every table, figure and the graphical abstract were checked against the rendered PDF pages, and the descriptions above come from the images. The reference list was searched for works with their own pages in the wiki; only ReAct has one. Toolformer, Voyager, chain-of-thought prompting, Tree of Thoughts, Bommasani et al. (2021), World Models and Weng (2023) are cited but not in the wiki. The licence is CC BY-NC-ND 4.0, and the raw file keeps the converted text for non-commercial reference with attribution.

**What kind of evidence this is.** A broad narrative review. It describes no search protocol or inclusion criteria and tests nothing. The performance figures in it come from the cited papers, and this page has not checked them against those papers. It is wide rather than deep: nine domains, three RL-and-FM paradigms and a risk catalogue in 29 pages, written in sections by different author groups (the contributions statement lists who wrote which section).

**Slips worth knowing before citing it:**
- **ReAct.** The survey credits it to *"Google DeepMind"* and describes it twice in the same section. The [[2022-10-06-yao-et-al-react-synergizing-reasoning-acting|paper itself]] gives Princeton University and Google Research, Brain team.
- **A misplaced heading.** The heading *"FMs integrate multimodal data for accelerated plant breeding"* sits in the urban-science section, above text about interpretable urban decisions.
- **Typos.** Table 1 prints QLoRA as "QLoA".
- **Med-PaLM.** The *"eight out of nine clinical dimensions in terms of diagnostic accuracy"* claim cites Singhal et al. (2025, *Nature Medicine*), a study of answering medical questions. This page has not read that study.
- **The 19% figure.** The figure for GPT-4 in low-resource settings cites a study of ChatGPT and Bard on medical licensing exams in different countries (Chen et al. 2024), which this page has not read either.
- **Learning styles.** The education section adopts *"visual learners"* and *"auditory learners"* without citing a study.
- **Chain of thought, twice.** The agent section says CoT gives LLM agents *"highly transparent and interpretable decision-making processes"*. The conclusion says CoT *"can partially reveal"* the decision process and lists its problems.

The survey was received in February 2025, so its newest examples are DeepSeek-V3 and R1, OpenAI o1 and Operator, and Genie-2. The authors declare no competing interests. Funding is listed from the National Natural Science Foundation of China, the National Key R&D Program of China, the Chinese Academy of Sciences and provincial programmes.
