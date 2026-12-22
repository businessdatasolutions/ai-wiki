---
type: concept
aliases: ["software 3.0", "Software 3.0", "software-3.0", "LLM as computer", "LLMs as a new computer", "context window as program", "prompting as programming"]
tags: [software-3.0, software-2.0, software-1.0, llm-paradigm, prompting, context-window, ai-engineering, karpathy]
confidence: 0.88
last_confirmed: "2026-12-22"
accessed_at: "2026-12-22"
source_count: 15
relationships:
  - type: instance-of
    target: generative-ai
    via: "Software 3.0 is a paradigm-vocabulary description of what generative-AI engineering is, structurally"
  - type: depends-on
    target: foundation-models
    via: "Software 3.0 programs need a foundation model as their interpreter"
  - type: depends-on
    target: agent-harness
    via: "a Software 3.0 program needs a runtime; that runtime is the agent harness"
quality_score: 0.98
quality_notes: ['2 near-empty section(s)']
---

# Software 3.0

The **third paradigm of software**, per [[Andrej Karpathy]]'s 1.0 / 2.0 / 3.0 trilogy framing. **Software 1.0** is explicit rules written as source code. **Software 2.0** is learned weights — programming by curating datasets and designing neural-network architectures (Karpathy's coinage in the original *Software 2.0* Medium post, 2017). **Software 3.0** is **prompting**: the LLM is a *programmable computer*, the **context window is the program**, and the LLM is the *interpreter*.

The framing's load-bearing claim is not "Software 3.0 will speed up existing development" — it is **"Software 3.0 makes new things possible that couldn't exist before."** [[Andrej Karpathy]] frames the *speed-up* mindset as the failure mode to avoid: it keeps you working in the old paradigm, building scaffolding apps that the underlying model could now do natively. The clearest worked example in the wiki is the [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Menu Gen episode]] — see below.

## Working definition

A **Software 3.0 program** is a piece of text (the prompt + assembled context) that, when interpreted by a sufficiently capable foundation model, performs useful computation in the digital information space. The unit-of-work is the **piece of text you copy-paste to your agent**, not a function definition or a data pipeline.

| Paradigm | Programming substrate | Programmer's job | Era |
|---|---|---|---|
| **Software 1.0** | Source code (explicit rules) | Write the code | 1950s – present |
| **Software 2.0** | Datasets + neural-net architectures (learned weights) | Curate the dataset; design the architecture; train the network | 2010s – present |
| **Software 3.0** | **Prompts / the context window** | Write the prompt; assemble the context; the LLM is the interpreter | 2022 – present, accelerating in 2025–26 |

[[Andrej Karpathy]]'s framing in the [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia AI Ascent interview]] (29 April 2026):

> *"Software 3.0 is about your programming now turns to prompting, and what's in the context window is your lever over the interpreter that is the LLM that is interpreting your context and performing computation in the digital information space."*

## Two operational consequences

### 1. The unit of work is "what to copy-paste to your agent"

The clearest single example in the wiki: **OpenClaude's install instructions are not a `bash` script**. They are a prose block you copy-paste into your agent. The agent inspects your environment (OS, Python version, paths, existing tools), performs intelligent actions, and **debugs in the loop** — sees an error, tries a fix, retries.

Karpathy's framing of the shift:

> *"You're working now in the Software 3.0 paradigm where you don't have to precisely spell out all the individual details of that setup. The agent has its own intelligence that it packages up and follows the instructions… so much more powerful. So I think that's a very different kind of way of thinking about it: what is the piece of text to copy-paste to your agent? That's the programming paradigm."*

The deliverable shifts from *"a script that handles every platform variation"* to *"a prose description of what the install needs to accomplish"* — and the LLM's general intelligence covers the platform variation.

### 2. New things become possible — not just faster

This is the load-bearing reframe Karpathy keeps returning to. The Menu Gen worked example:

- Karpathy v-coded **Menu Gen** as a Software 1.0/2.0 hybrid: photo of restaurant menu → OCR → image-gen for each item → overlay onto the menu. Vercel deployment. Functioning, useful app.
- Then he saw the **Software 3.0 version**: just give Gemini the photo + prompt *"use Nanobanana to overlay items onto the menu"*. Nanobanana returns an image that is *exactly the original photo* — same composition, same lighting — but with the menu items rendered into the pixels of the menu surface.

> *"All of my menu gen is spurious. It's working in the old paradigm. That app shouldn't exist."*

The general claim:

> *"The Software 3.0 paradigm is a lot more raw. Your neural network is doing more and more of the work and your prompt or context is just the image and the output is an image, and there's no need to have any of the app in between. So I think that people have to reframe — not to work in the existing paradigm of what things existed and just think about it as a speed-up of what exists. It's actually like new things are available now."*

Karpathy explicitly applies the reframe **beyond code**:

> *"It's not just even about code. Previous code worked over structured data. But for example with my LLM knowledge bases project — basically you get LLMs to create wikis for your organisation or for you in person etc. — this is not even a program. This is not something that could exist before, because there was no code that would create a knowledge base based on a bunch of facts. But now you can just take these documents and recompile them in a different way and reorder them and create something new and interesting as a reframing of the data. So these are new things that weren't possible."*

This is the same claim the wiki's existence is predicated on — see [[Andrej Karpathy]] for the upstream-spec connection.

## Architectural relationship to [[agent-harness]]

Software 3.0 is **upstream** of the harness construct:

- A Software 3.0 *program* is the prompt + context (the **what to compute**).
- A foundation model is the *interpreter* (the **how to compute it**).
- The **runtime** that assembles context, manages tool execution, validates intent, applies post-tool hooks, and feeds telemetry back is the [[agent-harness]] (the **operational vehicle**).

Karpathy doesn't use the harness vocabulary in the [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|Sequoia interview]], but the architectural relationship is direct. Phrased through the [[2026-05-04-rethinking-agents-harness-is-all-you-need|harness-as-OS analogy]]:

| OS analogy layer | Software 3.0 mapping |
|---|---|
| **CPU** — powerful but inert | The LLM (the interpreter) |
| **RAM** — fast but limited | The context window (the program loaded for execution) |
| **Disk** | External databases / state stores |
| **Device drivers** | Tool integrations |
| **Operating system** | The agent harness |
| **The application** | A Software 3.0 program |

Both framings agree on the same architecture from two vantages: Karpathy describes the *programming paradigm* (what's the program?); [[2026-05-04-rethinking-agents-harness-is-all-you-need|the harness video]] describes the *runtime engineering* (what executes the program reliably in production?).

## Implications

### For builders

- **Inspect every glue-code app for whether it's spurious in Software 3.0.** Karpathy's Menu Gen experience is a template: a working v1.0/2.0 app may be doing scaffolding work the model could now do natively.
- **The unit of work shifts**. Time spent perfecting Python orchestrators may be better spent perfecting the prompt + context that asks the model to do the orchestration itself.
- **Agent-native infrastructure becomes a precondition.** If your tooling, docs, and infrastructure are still written for humans, you're paying a translation tax on every Software 3.0 program. Karpathy's pet peeve: *"Why are people still telling me what to do? I don't want to do anything. What is the thing I should copy-paste to my agent?"*
- **Agent-native infrastructure, from the platform Karpathy complained about (added 2026-12-22).** Karpathy's example of human-first infrastructure was deploying Menu Gen on Vercel. Vercel's CTO, [[2026-12-15-ubl-ai-native-dev-most-of-our-traffic-is-now-agents|Malte Ubl]], now reviews features CLI and MCP first (*"show me the CLI, show me the MCP, because that is what matters"*), treats the UI as a window onto what agents are doing, and writes instructions for the model into error pages. He adds a library pattern for code an agent can edit: shadcn's *"managed vendored software"* (copy the component into your code, upgrade it through a CLI) is *"how to work in an AI world because you want to be able to see the source code … and you're able to change it."*

### For founders

- Distinguish **speed-up opportunities** (faster versions of existing apps) from **new-things opportunities** (apps that couldn't exist before). Karpathy: *"I almost think that [the new-things side] is more exciting."*
- **LLM knowledge bases / wikis built from documents** are a named example Karpathy gives of a Software 3.0 product class that has no Software 1.0/2.0 antecedent. This is also the artifact this entire repo implements.
- **A 2026 founder instance**: [[2026-06-19-chou-yc-lightcone-40-year-old-solo-founder|Bryant Chou's Ploy]] is a Software-3.0-native product — an *opinionated* website/marketing platform where the model does the work (generates the site, copy, images, video, SEO/AEO) and the human supplies *taste + domain expertise*. Chou's *"intelligence is a new primitive"* (alongside compute/storage/networking) and his deliberate refusal to build a traditional visual builder ("we just kept deferring it … just give the models enough context, screenshots, images") is the *unit-of-work-shifts-to-prompt-and-context* claim in product form. It partially answers the open question below about Software-3.0-only product categories.
- **A 2026 CEO articulation**: [[2026-06-18-ramaswamy-mckinsey-every-company-software-company|Sridhar Ramaswamy]] (Snowflake) names the paradigm's economic core — AI's *"fundamentally profound impact on the cost of software creation"*, the **"industrialization of intelligence"** packed into the models, with the printing-press and internet as the only close analogies. His claim that the **conversational interface** is replacing *"bespoke web interfaces … stylized to serve the masses"* is the Software-3.0 *unit-of-work-shifts-to-prompt-and-context* move at the level of the user-facing interface itself, and his *"every company a software company"* thesis is the industry-scale consequence of the cost collapse.

## Predictions: where Software 3.0 leads

Karpathy's [[2026-04-29-andrej-karpathy-from-vibe-coding-to-agentic-engineering|extrapolation]] for what's "obvious by 2026" is more radical than typical:

> *"You could imagine completely neural computers in a certain sense. You feed raw videos — imagine a device that takes raw video or audio into basically what's a neural net — and uses diffusion to render a UI that is unique for that moment."*

**The *all-code-is-prompts* corollary** ([[2026-06-19-lopopolo-ai-native-devcon-harness-engineering|Lopopolo / AI Native DevCon 2026]]): if the context window is the program and the LLM is the interpreter, then *every token the agent reads is prompting* — and Lopopolo draws the sharp consequence that **all code in the repo, not just the docs, is prompt.** Hence the engineering move to **unify the codebase on consistent patterns** (one observability stack, not six) so the interpreter translates context across the repo without burning attention, and to **"prune latent space"** — since the model has seen "every permutation" in training, the Software-3.0 program's job is to *narrow* which choices it makes. This is the harness-engineering reading of *context-as-program*: the program is not only the prompt you type but the entire repo the agent reads as context.

His historical reference: in the 50s and 60s, people were unsure whether computers would look like *calculators* or *neural nets*. The calculator path won; neural nets now run *virtualised* on top of classical computers. Karpathy's hypothesis: **this might flip**. The neural net becomes the **host process**; the CPU becomes the **co-processor** — used for tool-use over deterministic tasks as a "historical appendage."

He explicitly holds this as *TBD*: *"That progression is TBD, I would say."* The wiki tracks it as an open question, not a settled forecast.

## The Harness-as-Policy limit ([[2026-03-05-lou-deepmind-autoharness-code-harness-synthesis|AutoHarness / Lou et al.]], DeepMind, March 2026)

The wiki's **strongest single empirical anchor** for Software 3.0 taken to its limit. AutoHarness's *harness-as-policy* condition has the LLM compile the entire game policy as Python code that runs at inference time **without any LLM calls**. Empirical result across 16 TextArena 1P games: **Harness-as-Policy 0.870 average reward**, beating Gemini-2.5-Flash (0.635), Gemini-2.5-Pro (0.707), GPT-5.2 (0.635), and **GPT-5.2-High (0.844)** — *at near-zero inference cost* (vs ~$640 for the GPT-5.2 experiments).

The architectural implication: when the policy is verifiable (legal-move predicates exist), the LLM functions purely as a **compiler from natural-language task spec to executable code policy** — exactly the upper-bound Karpathy named in the Sequoia interview. **The model is no longer in the loop at runtime; the program is.** This is the strongest evidence in the wiki to date that the Software 3.0 thesis is not just a vocabulary move — there are concrete cases where the LLM-as-compiler interpretation is operationally complete.

This complements the [[2026-03-30-lee-meta-harness-end-to-end-optimization|Meta-Harness]] result on TerminalBench-2 in an interesting way: Meta-Harness keeps the LLM in the loop at runtime (its discovered harness still calls the model at each step); AutoHarness's harness-as-policy dispenses with the LLM at runtime entirely. The Software 3.0 limit is therefore **task-structure-dependent**: well-defined policy spaces (games with legal-move predicates) admit the compiler interpretation; open-ended task families (TerminalBench-2) keep the model in the loop.

## The non-determinism-as-feature operating-model corollary ([[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen / AWS London Exec Forum 2026]])

Allen's AWS-vendor-altitude restatement of the Software 3.0 paradigm's operating-model implication (~26:30): *"in agentic AI systems, non-determinism is a feature, not a bug. And this path to high agency — we all understand what managing a high-agency individual looks like. This requires a leadership shift."* The talk's tightest critique of legacy enterprise discipline as Software-1.0-shaped (~26:41–28:07): *"we've spent years building these toll gates — or should it be toil gates — to help these deterministic systems find their own path. But really, when you look at an agentic system, much like a river bursting its banks, agents do find their own path."* Allen pairs this with the Rory Sutherland quote — *"every spreadsheet is in some ways an act of pretense, because it's past information which you pretend has wonderful predictive value"* — as the macro-frame.

The operating-model corollary: *"if you still have engineering and operations as two different things, you are going to struggle with agentic systems. Runbooks are deterministic. Agents are not. Ticket culture kills the context."* This is the wiki's AWS-vendor-altitude framing of *what enterprise operating models have to look like to host Software-3.0 programs at scale*, and the structural-twin of [[2026-05-08-running-an-ai-native-engineering-org|Fung / Anthropic]]'s claim that *"the tool isn't the hard part... your processes are."* The two vendor-altitude framings converge: Software 3.0 doesn't just need a new runtime (harness), it needs a new operating model (pod / hourglass / human-at-the-seams accountability).

## A third independent voice on non-determinism-as-feature ([[2026-07-09-nyc-executive-forum-2026-a-leaders-guide-to-agentic-ai|Vachhrajani / AWS NYC Executive Forum, July 2026]])

Ishit Vachhrajani restates the same operating-model corollary, independently of [[2026-05-21-allen-aws-london-exec-forum-agentic-team-structures|Allen]] and [[2026-06-12-aws-leaders-guide-advanced-team-structures-agentic-world|Brovich]]: enterprise organizations have "optimized for predictable, repeatable, consistent outcomes... that is the determinism" — but agentic systems bring non-determinism into the mix, and "it is not a feature, it is not a bug, but it is a feature, because really that is what gives its power to reason, to plan, to optimize." The pairing with a trading-floor (rather than factory-floor) governance model — real-time telemetry and circuit breakers instead of build-time testing and fixed audit timelines — is this talk's operating-model corollary, structurally the same move Allen makes with "toll gates → toil gates." Three AWS-vendor voices now converge on this claim independently across three separate talks and three separate events.

## Debates and supersession

- **Is Software 3.0 a paradigm or a vocabulary rebrand?** [[2026-05-07-kokane-agent-harness-vs-systems-design|Kokane 2026]]'s sceptical view ("90% rebranded systems engineering") would extend naturally to Software 3.0 — the *primitives* of context-window-as-program have antecedents in DSLs, scripting, expert systems. The defensible position: Software 3.0 is at minimum a useful **vocabulary** for what's qualitatively new (non-determinism at the core; context-as-program), even if individual primitives have older antecedents. The wiki holds it as a paradigm-naming framework, not a claim of total novelty.
- **Does the "new things possible" claim survive cost scrutiny?** Karpathy's Menu Gen example assumes Nanobanana-class image-gen is cheap enough to invoke per-menu. As of 29 April 2026 this is true for hobby use; production cost-curves are still volatile. Worth tracking as a debate.
- **Is the "neural net as host process" extrapolation plausible?** Karpathy holds it as TBD. No second source in the wiki engages it directly yet. Open.

## Related concepts

- [[agent-harness]] — the runtime layer that executes Software 3.0 programs reliably in production. Software 3.0 *is the program*; the harness *is the OS*.
- [[ai-agents]] — agents are the *deployment shape* of Software 3.0 programs that pursue goals across multiple steps.
- [[foundation-models]] — the *interpreter* that executes Software 3.0 programs.
- [[generative-ai]] — Software 3.0 is structurally a paradigm-vocabulary description of what generative-AI engineering *is*.
- [[agentic-engineering]] — the engineering discipline of writing Software 3.0 programs that meet the quality bar of professional software.
- [[vibe-coding]] — the floor-raising side of Software 3.0 (everyone can vibe code anything).
- [[jagged-frontier]] — Software 3.0 programs run on jagged interpreters; verifiability + labs care determine which programs run reliably.

## Open questions

- **Is there an empirical signal that the "new things possible" framing is producing distinctive product categories?** Wiki has not yet ingested a 2026 catalogue of *Software-3.0-only* products. Karpathy's *LLM knowledge base* class is one named example; *Menu Gen-as-Nanobanana-overlay* is another. Worth tracking.
- **Where does the Software 3.0 / Software 2.0 boundary actually fall?** Fine-tuning is squarely Software 2.0; pure prompting is squarely Software 3.0. Hybrid systems (RAG, prompt-augmented tool-use, RL-fine-tuned-then-prompted) blur the boundary. A second source that maps the boundary explicitly would lift confidence here.
- **Aesthetics-as-RL-reward** — Karpathy specifically calls out that current code from agents is *"bloaty, copy-paste, awkward abstractions, brittle."* If labs add an aesthetic-quality reward signal, Software 3.0 program *quality* (not just correctness) closes the gap. Worth tracking which lab does this first.

## The abstraction analogy, from the harness vendor ([[2026-07-06-google-cloud-agent-factory-intent-driven-development|Hallie / The Agent Factory, July 2026]])

This page's working definition rests on the claim that natural language has become a programming layer above code. [[Lydia Hallie]] of [[Anthropic]] reaches for the same analogy this page uses, unprompted and from inside the vendor:

> *"I can write TypeScript or JavaScript, but I'm not going to focus on the machine code that gets generated afterwards… software engineering used to focus on the actual code syntax, almost like how machine code might have mattered. But we're going a layer above that now."*

The consequence she draws is a role claim — *"the role of the software engineer is changing more to be almost like a product manager"*, in charge of owning the artifact, the architecture and the *why* rather than the syntax. That is this page's [§Implications](#implications) restated as a job description.

**The qualifier is what keeps it from being a deskilling claim**, and it is the part to carry forward: *"we still definitely need the technical expertise… it still requires a lot of technical expertise and good taste and high agency."* The compiler analogy cuts both ways — nobody reads the machine code, but writing good TypeScript is not easier than writing good assembly was, it is differently demanding. Compare [[ai-deskilling]], which holds the opposing evidence, and [[expert-generalist]], which describes the shape of the expertise the analogy implies.

A vendor advocate's framing in a co-marketing episode, with no evidence attached. Its value here is that the analogy this page constructed is now independently arrived at by someone building the tooling, which is weak corroboration of the framing and none at all of the outcome.

## Spec-as-source: the thesis taken literally, and judged not ready (added 2026-09-19)

[[2026-05-26-kmiecik-deepsense-spec-driven-development-reliable-ai-coding|Kmiecik (deepsense.ai, May 2026)]] opens with [[Andrej Karpathy]]'s 2023 remark that *"the hottest new programming language is English"*, then qualifies it: English is now the most common language for programming, *"but we shouldn't forget that it's not replacing the software development. The hard part, like deciding what to build, what done looks like, it's still there."*

His taxonomy of [[spec-driven-development]] contains this page's thesis as its last level. **Spec-as-source** maintains only the natural-language spec and treats generated code *"like compiled binaries"* — Software 3.0 taken literally, with the English document as the program. His verdict: *"still something aspirational… it doesn't work yet."* Most tools stop at spec-anchored, where the spec and the code are both kept and synchronised.

That is a practitioner's judgement of how far the abstraction has actually risen, and a useful check on the compiler analogy in the section above. The analogy says nobody reads the machine code. Kmiecik's point is that in 2026 people still have to keep the code, because regenerating it from the spec is not reliable enough to depend on. [[2026-03-23-wu-an-yc-momentic-qa-layer-ai-coding-era|Wu (Momentic)]] takes the opposite view; the corpus holds no measurement that settles it.
