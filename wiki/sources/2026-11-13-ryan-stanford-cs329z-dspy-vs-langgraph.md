---
type: source
kind: video
title: "DSPy vs. LangGraph: AI Agent Frameworks Explained | Stanford CS329Z Lecture 5 with Michael Ryan"
author: ["Stanford Online"]
publisher: "Stanford Online (YouTube); Stanford CS329Z Engineering AI Agents, lecture 5, recorded 7 October 2026; speaker Michael Ryan"
url: "https://www.youtube.com/watch?v=q0Q-Hy8TTps"
date_published: 2026-11-13
date_ingested: 2026-12-04
length: "~77:14 minutes (transcript ~731 lines + 16 stills; human-written caption track, no chapters)"
raw: "../../raw/videos/dspy-vs-langgraph-ai-agent-frameworks-explained.md"
stills: "../../raw/videos/dspy-vs-langgraph-ai-agent-frameworks-explained.stills.md"
tags: [stanford-online, cs329z, engineering-ai-agents, michael-ryan, dspy, langgraph, langchain, signatures, modules, optimizers, gepa, adapters, compound-ai-systems, workflows, spectrum-of-agency, react, recursive-language-models, agent-harness, mini-swe-agent, openhands, pi-agent, openclaw, terminal-bench, meta-harness, temporal, durable-execution, observability, langfuse, mlflow, langsmith, evals, live-coding, education]
relationships:
  - type: supports
    target: 2024-12-19-anthropic-building-effective-agents
    via: "Shared topic: workflows versus agents, told apart by who controls the flow. Anthropic: workflows follow predefined code paths, agents direct their own process and tool use. Ryan: control flow lies in the program for a workflow and in the model for an agent. Both advise starting with the simpler option."
  - type: supports
    target: 2026-03-30-lee-meta-harness-end-to-end-optimization
    via: "Shared topic: harness code written and optimised by a model. The lecture shows the paper's Figure 1 and adds a caveat: Meta-Harness is tuned on TerminalBench tasks while Claude Code is meant to be good at everything. A restatement of the paper's result, not independent evidence."
  - type: supports
    target: 2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model
    via: "Shared topic: the same model scoring differently in different harnesses. YC Paper Club on harness genealogy and an 18% gap; the lecture's Terminal-Bench 2 chart of Pi, Codex and Claude Code across four Claude models."
  - type: supports
    target: 2026-05-09-chase-agent-development-lifecycle
    via: "Shared topic: a map of agent-building tools by layer. Chase splits Build into frameworks, runtimes, harnesses and no-code; Ryan places tools on a line from model to workflow to agent, with reliability and observability tools across the top."
  - type: supports
    target: 2026-09-30-zamora-feroz-why-your-ai-agent-fails-in-production
    via: "Shared topic: evals and traces as the basis for changing an agent. Zamora and Feroz build an eval from traces of their own agent; Ryan tells students to build a custom-domain eval first and to look at the traces."
  - type: supports
    target: 2026-05-07-kokane-agent-harness-vs-systems-design
    via: "Shared topic: agent infrastructure as ordinary software engineering. Kokane says most harness patterns are systems design renamed; Ryan says retries, durable execution and logging carry over from software engineering to agent engineering."
  - type: supports
    target: 2026-11-23-google-cloud-tech-why-agent-demos-break-in-production
    via: "Shared topic: what has to surround a model before an agent is dependable. Google Cloud Tech's four layers (skills, deterministic gates, code review, evaluation); Ryan's harness design choices, durable orchestration, observability and evals."
  - type: supports
    target: 2026-11-20-chase-langchain-future-of-agents
    via: "Shared topic: agents that run for long periods and the infrastructure they need. Chase on persistent, always-on agents; Ryan on durable execution and observability for long-running agents, with LangGraph, LangChain's library, as one of his two frameworks."
---

# Ryan — DSPy vs. LangGraph: AI agent frameworks explained (Stanford CS329Z, lecture 5, Oct 2026)

> Lecture Overview: Which framework should you use to build AI agents? In this Stanford CS329Z: Engineering AI Agents lecture, DSPy contributor Michael Ryan live-codes agents in DSPy (signatures, modules, and optimizers) and LangGraph (state, nodes, and edges), then compares open-source agent harnesses like mini-SWE-agent, OpenHands, and Pi, shows durable orchestration with Temporal, and shares best practices for observability and evals.
>
> Michael Ryan is a CS PhD student at Stanford University developing human-centered, open-source AI systems that augment human intelligence and reflect the plurality of human values. His contributions to the DSPy open-source project enable developers to optimize multi-stage AI systems, and his algorithms are used for automatic AI prompt optimization at Meta, Google, Dropbox, Amazon, and other organizations.
>
> Recorded 10/07/2026 in CS329Z: Engineering AI Agents, a graduate course at Stanford University taught by Diyi Yang, Michael Ryan, and John Yang.
>
> — channel description, Stanford Online (links and hashtags omitted)

## TL;DR

A 77-minute lecture by **Michael Ryan**, a Stanford PhD student who worked on DSPy's optimizers, given on 7 October 2026 as lecture 5 of the graduate course **CS329Z: Engineering AI Agents**. **[[Stanford Online]]** published it on 13 November 2026. About half of it is live coding in a Jupyter notebook against a small calendar app (*"tinycal"*) that, he says, Claude built for him. The raw file holds two English tracks: an auto-generated one and a human-written *"English - CC"* one. The transcript reads as the human-written track, with *[INAUDIBLE]* and *[LAUGHTER]* markers and framework names spelled correctly. Two names are garbled: *"D introduced"* at [36:16](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2176s) and [55:58](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3358s) is Diyi Yang, who gave lecture 1, and *"a cue"* at [1:03:50](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3830s) is a queue.

The lecture's frame is a **spectrum of agency**, drawn as a line from *model* to *workflow or compound AI system* to *agent* (still 1). What moves along the line is where the control flow lives: in your program for a workflow, in the model for an agent. Each point has its own tools. He covers them in three parts:

1. **Workflow frameworks.** DSPy and LangGraph, each live-coded on the same email-to-calendar task.
2. **Open-source agent harnesses.** Four harnesses compared by their design choices, plus a chart showing that the harness changes the score of a fixed model.
3. **Reliability and observability.** Temporal for durable execution, and MLflow, LangSmith and [[Langfuse]] for traces.

The lecture closes with best practices. Start with a workflow, not an agent. Make failures observable and recoverable. Build an eval for your own domain instead of climbing public coding benchmarks. Know what the framework hides.

He discloses his bias twice: *"I'm biased because I worked on DSPy for a time"* ([9:15](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=555s)), and *"I know DSPy a lot better than I know LangGraph"* ([46:22](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2782s)). DSPy gets 33 minutes, LangGraph 13.

## 1 · Building versus engineering (0:00–9:05)

- **Why frameworks.** He opens with backpropagation: by hand in NumPy, or a forward pass plus `loss.backward()` in PyTorch. *"Frameworks abstract away some of the underlying system details."* The rest of the course implements those details; this lecture covers the abstractions.
- **Three pillars.** An AI system has a *system* (model, compound system or agent), *data* (training data, rollouts, demonstrations, human feedback) and an *evaluation and metric* (pass rate, exact match, LLM-as-judge, cost and latency). *"You can build your agent without any data or any evals. But if you want to engineer an AI system, then you need all three"* ([3:41](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=221s)).
- **The spectrum of agency** ([4:26](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=266s)). Model APIs at the left (OpenAI API, Anthropic API, [[LiteLLM]]). Workflow frameworks in the middle (DSPy, LangGraph). Agent libraries at the right. Reliability tools such as Temporal and observability tools such as [[Langfuse]] and MLflow span the whole line. The categories blend: *"I'll show you how you can build agents with DSPy and LangGraph, also."*
- **Observability versus reliability**, in answer to a student: observability surfaces what happened so you can fix it; reliability tools also bring a crashed system back by themselves. *"I'm creating a bit of a taxonomy, where there isn't necessarily one"* ([8:20](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=500s)).
- **Are they used?** GitHub stars and job listings name DSPy and LangGraph as required or recommended skills (still 2).

## 2 · DSPy: signatures, modules, optimizers (9:05–42:20)

Three ideas (still 3): **signatures** say *what* goes in and out of the model, **modules** say *how* the model does the inference, and **optimizers** improve prompts or weights against a metric.

- **Signatures.** A string such as `"message -> response"` is already a signature. With types the output becomes structured: `sentiment` as a literal of positive, negative or neutral, and `confidence` as a float. An **adapter** turns the signature into a prompt (still 4) and parses the reply. It tries a chat format first, then JSON, and errors if neither parses ([15:26](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=926s)). The conversion is deterministic, not done by an LLM ([19:59](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1199s)). A class-based signature (still 5) adds field types, optional fields and short descriptions. The class docstring becomes the system prompt, which he calls *"a little bit of a weird, like a hack."* A student argued the docstring design makes the mistake of two system prompts structurally impossible; Ryan granted that it *"blurs the line between… documentation as an executable part of code."* Only what the signature names comes back: *"if there was, oh, it would have been really nice to tell the user this other thing about the email, but it's not in the signature, it can't do that"* ([17:19](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1039s)).
- **Modules.** `dspy.Predict` is the plainest; `dspy.ChainOfThought` adds a reasoning field that the model fills before the answer fields. A `dspy.Module` composes two chain-of-thought calls with ordinary Python control flow in a `forward()` method, named after PyTorch's (still 6): no event in the email, no calendar entry.
- **Optimizers** ([26:30](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1590s)). The demo asks whether a small open-weights model can do the extraction. Ingredients: 50 synthetic emails with gold labels, split 30 train and 20 test, and an exact-match metric on date, start time and duration that can also return plain-text feedback, which *"is going to really help the optimizer."* GPT-5.4 Nano scores 100% on the test set; Gemma 3 12B, via OpenRouter, scores 55% (11 of 20). After the **GEPA** optimizer rewrites the instruction, Gemma scores 100% ([31:53](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1913s)). *"What changed? It's just the instruction"* (still 7). The run was cached for the lecture; live it *"might take five minutes."*
- **What optimizing costs and risks.** Tokens: *"on the order of a million or so tokens. Or it depends on what you set your budget to… But it's something you run once"* ([32:45](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1965s)). Overfitting: the usual train, dev and test discipline applies; this prompt has no in-context examples, but other DSPy optimizers add them. Strange prompts: an optimizer once produced *"You are a captain on a Starfleet"* and made a model better at math. *"If your evaluation is hackable, then you might get a bad prompt that isn't doing what you want it to do"* ([35:27](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2127s)). Write the essentials into the docstring yourself and *"let the optimizer figure out"* the details; the optimizer starts from your prompt.
- **Agents in DSPy.** `dspy.ReAct("request -> summary", tools=tinycal.TOOLS)`: *"this one line is all that it takes to build an agent in DSPy"* ([37:11](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2231s)). It scheduled a coffee and tagged two lectures with a book emoji. See [[react-reasoning-acting]] for the loop underneath. `dspy.RLM` (recursive language models) answers a question over all 50 emails without reading them: the inbox is a variable in a code environment, and the model searches it with code.

## 3 · LangGraph: state, nodes, edges (42:20–55:36)

- **The model** (still 8). The *state* is *"a shared workspace for the graph… an object that the graph will modify."* *Nodes* are functions that read from and write to the state. *Edges* define control flow, and some are conditional. A LangGraph agent is the small case: an LLM node and a tools node in a loop, with message history as the state.
- **Code.** The same extraction program, rebuilt: a structured-output LLM, a typed state, an extract node that returns only the field it changes, and a graph with start and end. The conditional edge is a `route` function that returns the name of the next node (still 9). The two-line agent is `create_agent(langchain_llm, tools=tinycal.TOOLS)` from `langchain.agents`; *"I believe, under the hood, it's doing something like ReAct."*
- **DSPy or LangGraph?** In answer to students ([50:05](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3005s)): DSPy is *"built around… regular control flow in Python, sort of like optimize your prompts"*; LangGraph is *"more about orchestrating, building these robust graphs."* You can compose them, with a DSPy program as a node in a LangGraph graph. Structured output is not the deciding factor (*"they both do a pretty good job of that"*). For a massive, distributed, parallel job he would lean to LangGraph. LangGraph's stated strengths: retrying nodes, observability, distributed execution, *"state machines can be a nice way to think of a problem."* Does it have optimizers? *"To my knowledge, it does not. But I don't want to say that with extreme confidence."* For agents beyond the model-tool loop he points to *"some package called deep agents or something like that."*
- **The recap slide** lists LlamaIndex and crewAI beside DSPy and LangGraph as logos; the narration does not name them (entry 21 of the raw stills manifest).

## 4 · Open-source agent harnesses (55:36–1:02:18)

An [[agent-harness]] is, in the course's lecture-1 diagram (still 10), *"everything except for your external environment"*: planning and reasoning, memory, tools and the actions they take, *"things that are built around the LLM to make the agent work."* Harnesses differ in the tools they expose, memory and context management, how tools execute and how results return to the context. *"A good harness must balance the success on the task at hand, the cost, the latency, what level of user control there is. And this all depends on the use case."*

Four harnesses, from the slides (stills 11–13; mini-SWE-agent's slide is spoken word for word):

| Harness | Tools | History / context | Execution | Other design choices |
| --- | --- | --- | --- | --- |
| mini-SWE-agent | bash only | linear: every step appends to the messages | `subprocess.run`, a fresh shell per action | built for minimal evaluation setups (no Docker state to manage) |
| OpenHands | (not stated) | every step stored as an event, one JSON file per event; messages rebuilt from events each step | persistent tmux terminal: cd, environment variables and virtualenvs carry over | a detector ends the run after 4 repeats of the same action and result |
| Pi | four: read, write, edit, bash; system prompt under 1,000 tokens | a tree, not a list: branch from an earlier message | no permission system | *"Deliberately simple"*: no plan mode, no sub-agent tool |
| [[OpenClaw]] | (not stated) | identity from AGENTS.md, SOUL.md, IDENTITY.md, USER.md and MEMORY.md injected into the system prompt | one long-lived Gateway process owns all chat channels | wakes every 30 minutes (replies NO_REPLY to stay silent); a 3 AM job moves the day's notes worth keeping into MEMORY.md |

- **The harness changes the score** ([59:34](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3574s), still 14). On Terminal-Bench 2, with the model fixed, Pi, Codex and [[Claude Code]] give different success rates and costs. No harness wins on every model: Claude Code is best on Claude Fable 5 (75.6%), Pi on Sonnet 4.6 and Haiku 4.5, and Pi and Codex tie on Opus 4.8. The widest gap is on Haiku 4.5, from 31.1% with Codex to 47.8% with Pi. The chart is from an arena.ai blog post, which the wiki has not ingested.
- **Meta-Harness** ([59:57](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3597s), still 15): the model writes its own harness code and optimizes it for downstream tasks, here [[2026-03-30-lee-meta-harness-end-to-end-optimization|Lee et al.'s paper]]. His caveat: *"comparisons between a Meta-Harness and Claude Code and stuff is a little unfair because… they look at tasks from TerminalBench and optimize it to be good at TerminalBench. Whereas, Claude Code is supposed to be good at everything."*
- **Homework 1** asks the students to build their own harness: how to manage context, which tools to expose, how to handle memory. *"There's no one way to build an agent."*

## 5 · Orchestration and telemetry (1:02:18–1:08:04)

- **Why.** A [[METR]] time-horizon chart: models solve ever longer tasks (measured in human time), so the infrastructure under a long-running agent must not fail. Logs and observability are needed to debug long runs. *"This is also lessons that are taught from software engineering that transfers over to agent engineering"* ([1:03:12](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3792s)).
- **Temporal** (still 16). Activities are functional units that can fail; workflows link activities; activity and workflow workers run the code; a server holds the task queues and stores the execution history and state. *"A very, very popular tool. I've spoken to many agent engineers that use this."* Time ran short, so he ran the code without walking through it. The Temporal UI showed the emoji step on a deliberately *"flaky worker"* retried three times before the event was added.
- **Observability frameworks**: MLflow, LangSmith (*"related to the LangGraph ecosystem"*) and [[Langfuse]]. Each shows inputs, outputs, tokens, latency and evaluation scores, so you can *"peer behind what is happening under the hood."*

## 6 · Best practices and limits (1:08:04–1:17:04)

- **Keep it simple.** *"You might not always need to build an agent."* A fixed job, such as adding every emailed event to a calendar, is a workflow; an open-ended assistant may need an agent. With a lot of data you may end at the left of the line, with a model fine-tuned end to end for, say, information extraction.
- **Make failures observable and recoverable.** Trace model calls, tool calls, state changes and errors. Set timeouts, retry limits and execution budgets. His example is Claude Code passing a failed tool call back to the model to try again. **Shepherd**, a research system, puts a meta-agent over the task agent to observe, revert and fork its run ([1:10:24](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4224s)).
- **Run evaluations.** *"I think the best way to make design decisions about your agent is to ground them in evals."* Building a proper eval is *"one of the most important steps in building an AI system… somewhat underrated."* Choose metrics for the application (accuracy, cost, latency), and test diverse, edge and failure cases, *"not just… the happy path."* On public benchmarks ([1:12:58](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4378s)): *"Don't try to show that your agent is really good at SWE bench because that's not what matters."* The exception is a general coding harness, where those benchmarks are the right target. See [[ai-benchmarks]].
- **Limits of frameworks** ([1:13:47](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4427s)). Abstractions move you away from the system, so know what happens under the hood; he cites a blog post titled *"Show me the prompt."* In a system of a dozen or a hundred LLM calls, failures are hard to locate: look at the traces. Frameworks are dependencies: *"if I'm building this system that I want to last for five years, 10 years, more, is this library going to always be around?"*
- **The cycle.** *"You engineer AI agents by building, running, evaluating, improving."* Start simple and justify added complexity; design for failure and recovery; *"fully understand how your system works."* See [[agent-development-lifecycle]].

## Visual canon

Sixteen of 42 hand-picked stills, in lecture order. The full set, with every reading, is in the raw `.stills.md` manifest.

### 1 · Framework landscape: the spectrum of control flow

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/02-06m46-framework-landscape-spectrum-of-control-flow.webp|Framework landscape, a line from model to workflow to agent]]

*Still at [6:46](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=406s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

| Point on the line | Where control flow lies | Tools on the slide | Lecture part |
| --- | --- | --- | --- |
| Model | *"Small part of a larger system"* | OpenAI API, Anthropic API, LiteLLM, … | (assumed known) |
| Workflow or Compound AI System | *"Logic and Orchestration Lies in the Program"* | DSPy, LangGraph, … | Part 1 |
| Agent | *"Control flow is role of the AI Model"* | SWE-agent, OpenHands, … | Part 2 |
| Across the line | | Reliability: Temporal, … · Observability: Langfuse, mlflow, … | Part 3 |

*Still vs. transcript:* the narration builds the line point by point; the slide puts tools, control-flow labels and lecture parts on one map.

### 2 · Are these frameworks actually used?

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/03-07m25-are-these-frameworks-actually-used.webp|GitHub stars and job listings for DSPy, LangGraph and Temporal]]

*Still at [7:25](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=445s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

GitHub stars: dspy 38.5k · langgraph 42.8k · temporal 23.5k. Two search-result cards: *"DSPy Developer Jobs in San Francisco… across 1,135 listings… (1136 active listings) Turing $260K - $320K"* (agentic-engineering-jobs.com), and Indeed's *"Now Hiring: 2000 Langgraph Jobs. Browse 2610 Langgraph jobs… build multi-agent conversational systems leveraging LangGraph, AutoGen, CrewAI, ADK, or similar frameworks."*

*Still vs. transcript:* the narration says *"a lot of stars"* and that the frameworks appear in job listings; the counts are only on the slide. They are search snippets, not a labour-market measure.

### 3 · DSPy's three ideas

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/04-10m05-dspy-signatures-modules-optimizers.webp|DSPy signatures, modules and optimizers]]

*Still at [10:05](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=605s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

- **Signatures** *(What)*: Strictly define Inputs/Outputs to the Language Model.
- **Modules** *(How)*: Compose signatures and program logic into callable functions.
- **Optimizers**: Improve the prompts or weights of the program to maximize metrics.

*Still vs. transcript:* the *What* and *How* labels are on the slide only.

### 4 · The prompt an adapter writes from a typed signature

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/05-14m57-dspy-adapter-prompt-from-typed-signature.webp|Prompt generated by a DSPy adapter from a typed signature]]

*Still at [14:57](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=897s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

```text
System message:

Your input fields are:
1. `message` (str):
Your output fields are:
1. `sentiment` (Literal['positive', 'negative', 'neutral']):
2. `confidence` (float):
All interactions will be structured in the following way, with the appropriate values filled in.

[[ ## message ## ]]
{message}

[[ ## sentiment ## ]]
{sentiment}        # note: the value you produce must exactly match (no extra characters) one of: positive; neg[ative…]
...
```

*Still vs. transcript:* he describes the prompt in outline; the slide shows the exact text the adapter generates, including the type constraint written into it.

### 5 · A class-based signature

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/07-19m00-dspy-class-based-signature-extract-event.webp|ExtractEvent, a class-based DSPy signature]]

*Still at [19:00](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1140s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

```python
class ExtractEvent(dspy.Signature):
    """Extract event details from an email."""
    email: str = dspy.InputField()
    event_name: str | None = dspy.OutputField()
    date: dt.date | None = dspy.OutputField()
    start: dt.time | None = dspy.OutputField(desc="24-hour clock")
    duration_minutes: int | None = dspy.OutputField(desc="duration of the event in minutes, if known")

extract = dspy.Predict(ExtractEvent)
```

*Still vs. transcript:* the full field list with types and descriptions; the docstring on the second line is what DSPy uses as the system prompt.

### 6 · A module: two LLM calls and plain Python control flow

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/08-24m00-dspy-module-update-calendar-from-email.webp|UpdateCalendarFromEmail, a DSPy module]]

*Still at [24:00](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1440s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

```python
class UpdateCalendarFromEmail(dspy.Module):
    def __init__(self):
        self.extract = dspy.ChainOfThought(ExtractEvent)   # LLM call 1
        self.pick_emoji = dspy.ChainOfThought(PickEmoji)   # LLM call 2

    def forward(self, email: str):
        details = self.extract(email=email)

        # Plain Python control flow: not every email contains an event.
        if details.event_name is None or details.date is None or details.start is None:
            return dspy.Prediction(event=None, status="no event found in email")

        emoji = self.pick_emoji(event_name=details.event_name).emoji
        event = tinycal.add_event(
            title=details.event_name,
            date=details.date,
            start=details.start,
```

The cell ends, off frame, with `duration_minutes=details.duration_minutes,  # tinycal assumes 1 hour if None`, `emoji=emoji)` and `return dspy.Prediction(event=event, status="added to calendar")`.

*Still vs. transcript:* the code shows where the LLM calls sit and where Python decides, which is the workflow end of still 1.

### 7 · The instruction GEPA wrote

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/11-32m05-gepa-optimized-instruction.webp|Instruction rewritten by the GEPA optimizer]]

*Still at [32:05](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1925s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

The original instruction was the docstring *"Extract event details from an email."* GEPA's rewrite, as far as the frame shows (lines are cut at the right edge):

- *"You are given a single email (plain text). Your job is to extract calendar event details from it and return the[…]"*
- **Input/format:** an email body that may contain a date, start time, duration and a short description; dates in forms such as M/D/YYYY, DD Month YYYY or *"Monday, December 7, 2026"*; times such as *"10:45am"*, *"1:15 PM"* or *"09:30"*; durations such as *"two-hour session"* or *"15-minute check-in"*; ignore locations and other notes.
- **Output fields (use these keys exactly):** event_name (a short title, e.g. *"Home inspection"*, *"Soccer practice"*, *"Moving"*); date in ISO format YYYY-MM-DD; start in HH:MM:SS, with a timezone offset when the examples imply one (*"In Example 2, 'PM' was converted to 24-hour time and a -05:00 offset was used (13:15:00-05:00)"*), otherwise timezone-naive; duration_minutes as an integer, otherwise null.
- **Extraction rules** follow below the frame.

*Still vs. transcript:* he summarises the new prompt in one sentence. The slide shows that GEPA wrote formatting rules, examples and references to specific training emails into the instruction. With this prompt Gemma 3 12B went from 55% to 100% on the 20 test emails.

### 8 · Outline of a LangGraph workflow

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/15-43m30-outline-of-a-langgraph-workflow.webp|Outline of a LangGraph workflow, state, nodes and edges]]

*Still at [43:30](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2610s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

The **State** is a shared workspace for the graph, an object the graph will modify. Start → nodes → End; nodes are functions that read and write the shared state (footer of an earlier build). **Edges define control flow**; **some edges are conditional** (dashed).

*Still vs. transcript:* the drawing shows a node with two conditional exits, one to another node and one straight to End.

### 9 · Building the graph with a conditional edge

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/17-49m12-langgraph-conditional-edge-graph-build.webp|LangGraph builder code with a conditional edge]]

*Still at [49:12](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2952s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

```python
builder = StateGraph(CalendarState)
builder.add_node("extract", extract_node)
builder.add_node("pick_emoji", pick_emoji_node)
builder.add_node("add_to_calendar", add_to_calendar_node)

builder.add_edge(START, "extract")
builder.add_conditional_edges("extract", route)        # dotted arrows in the drawing
builder.add_edge("pick_emoji", "add_to_calendar")
builder.add_edge("add_to_calendar", END)

calendar_graph = builder.compile()
```

*Still vs. transcript:* the same program as still 6, with the Python `if` replaced by a `route` function on a conditional edge. Set side by side, the two stills show the difference he describes in words.

### 10 · What is an agent harness?

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/22-56m10-what-is-an-agent-harness.webp|Agent harness diagram with the harness boxed in red]]

*Still at [56:10](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3370s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

Inside the red box: Planning & Reasoning · Memory → LLM Core → Tools (*Retrieval, Calculator, Code, Search, Read/Write Memory…*) → Agent actions (*tool call, interaction, response to users*). Outside: Environment (external world): *Desktop OS, Web browser, Mobile apps, Games, Databases, etc.* The environment feeds the box (*observe*); the box acts on it (*act*). Credit: CS329Z Lecture 1, *What Are Agentic Systems?*

*Still vs. transcript:* he calls the harness the things *"built around the LLM"*, but the red box on the slide also encloses the LLM core. The slide's boundary is everything except the environment.

### 11 · OpenHands

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/25-58m15-openhands.webp|OpenHands harness design choices]]

*Still at [58:15](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3495s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

- **Stores every step as an event:** one JSON file per event on disk, and the messages sent to the model are rebuilt from them each step.
- **Keeps a persistent terminal:** a tmux session, so cd, environment variables and virtualenvs carry over between commands.
- **Stops itself when it is stuck:** a detector ends the run after 4 repeats of the same action and result.

*Still vs. transcript:* the narration names the event store and persistent terminal; the JSON-per-event detail, tmux and the 4-repeat rule are on the slide only.

### 12 · Pi

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/26-58m34-pi-agent.webp|Pi agent harness design choices]]

*Still at [58:34](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3514s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

- **Has only four tools:** read, write, edit, and bash, with a system prompt under 1,000 tokens.
- **No permission system:** it runs with whatever permissions you launched with.
- **Stores history as a tree, not a list:** you can go back to an earlier message and branch from there.
- **Deliberately Simple:** there is no plan mode and no sub-agent tool.

*Still vs. transcript:* the narration gives the four tools, the missing permission system and the tree; the prompt size and the absent plan mode and sub-agents are on the slide only.

### 13 · OpenClaw

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/27-59m05-openclaw.webp|OpenClaw harness design choices]]

*Still at [59:05](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3545s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

- **Wakes itself up every 30 minutes:** a heartbeat turn runs on a schedule, and the agent replies NO_REPLY to stay silent.
- **Runs as one long-lived Gateway:** a single process owns all the chat channels.
- **Builds its identity from Markdown files:** AGENTS.md, SOUL.md, IDENTITY.md, USER.md and MEMORY.md are injected into the system prompt.
- **Stores memories every night:** at 3 AM a background job reads through the day's notes and moves the parts worth keeping into MEMORY.md.

*Still vs. transcript:* the file names, the NO_REPLY convention and the 3 AM memory job are on the slide only.

### 14 · The harness can make a big difference

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/28-59m45-the-harness-can-make-a-big-difference.webp|Terminal-Bench 2 cost and success rate by harness for four Claude models]]

*Still at [59:45](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3585s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

*Terminal-Bench 2: Impact of harnesses on the same model* (credit: arena.ai/blog/coding-agents-harness-tax). Bold marks the values outlined in green on the chart, the best per model.

| Model | Harness | Cost per rollout | Success rate |
| --- | --- | ---: | ---: |
| Claude Fable 5 | Pi | $1.08 | 71.1% |
| | Codex | **$0.98** | 72.2% |
| | Claude Code | $1.55 | **75.6%** |
| Claude Opus 4.8 | Pi | **$0.76** | **72.2%** |
| | Codex | $0.85 | **72.2%** |
| | Claude Code | $0.90 | 68.9% |
| Claude Sonnet 4.6 | Pi | $0.61 | **65.6%** |
| | Codex | **$0.55** | 63.3% |
| | Claude Code | $0.67 | 62.2% |
| Claude Haiku 4.5 | Pi | $0.25 | **47.8%** |
| | Codex | **$0.21** | 31.1% |
| | Claude Code | $0.25 | 41.1% |

*Still vs. transcript:* he says only that success *"changes based on which harness you use and which model"*; every number is on the slide. The bars carry error bars, so some gaps (such as 72.2% against 71.1% on Fable 5) may be within run-to-run spread.

### 15 · Meta-Harness results

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/30-60m45-meta-harness-results.webp|Meta-Harness search progress and TerminalBench-2 pass rates]]

*Still at [1:00:45](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3645s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

Figure 1 of [[2026-03-30-lee-meta-harness-end-to-end-optimization|Lee et al. (2026)]]. Left: on text classification, Meta-Harness passes the hand-designed ACE harness and the TTT-Discover and OpenEvolve optimizers, *"matching the next-best method's final accuracy after just 4 evaluations"* (its curve ends near 57%, read from the chart). Right, TerminalBench-2 pass rate (%) with Claude Haiku 4.5:

| Harness | Pass rate |
| --- | ---: |
| Meta-Harness (model-optimized) | 37.6 |
| Goose | 35.5 |
| Terminus-KIRA | 33.7 |
| Mini-SWE-Agent | 29.8 |
| Terminus-2 | 28.3 |
| Claude Code | 27.5 |

*Still vs. transcript:* the narration gives no numbers and adds the caveat that Meta-Harness is tuned on TerminalBench tasks. Note that Claude Code with Haiku 4.5 scores 27.5 here and 41.1% in still 14; see Debates.

### 16 · Temporal's execution model

![[assets/2026-11-13-ryan-stanford-cs329z-dspy-vs-langgraph/32-63m58-temporal-execution-model.webp|Temporal execution model, client workers and server queues]]

*Still at [1:03:58](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3838s) from Stanford Online, "DSPy vs. LangGraph: AI Agent Frameworks Explained".*

| Your code (client) | Server |
| --- | --- |
| **Activities** are functional units that can fail. **Workflows** link activities together. | **Task Queue**: an Activity Queue and a Workflow Queue. |
| **Workers**: Activity Workers and Workflow Workers execute the code. | **Execution History & State**, read from and written to **Storage**. |

*Still vs. transcript:* the narration walks the parts in order; the slide shows the client–server split, and which side keeps the history that makes a retried run resumable.

## Why no dynamic-capabilities tags

The lecture teaches engineering students how to build agents with specific libraries. It has no organisational or strategic use case attached, which is the case CLAUDE.md's *When not to tag* covers (methodological sources).

## Related in this wiki

- [[2024-12-19-anthropic-building-effective-agents|Anthropic, Building effective agents (Dec 2024)]]: the workflows-versus-agents distinction by who controls the flow, and the advice to start simple.
- [[2026-03-30-lee-meta-harness-end-to-end-optimization|Lee et al., Meta-Harness (Mar 2026)]]: the paper behind still 15, on optimizing harness code with a model that reads all prior candidates and traces.
- [[2026-09-07-yc-paper-club-why-the-harness-matters-more-than-the-model|YC Paper Club, Why the harness matters more than the model (Sep 2026)]]: the same-model, different-harness gap, with a genealogy of harness features.
- [[2026-05-09-chase-agent-development-lifecycle|Chase, The Agent Development Lifecycle (May 2026)]]: a layered map of agent tooling (frameworks, runtimes, harnesses, no-code) and a build-test-deploy-monitor loop.
- [[2026-09-30-zamora-feroz-why-your-ai-agent-fails-in-production|Zamora and Feroz, Why your AI agent fails in production (Sep 2026)]]: building evals from an agent's own traces.
- [[2026-05-07-kokane-agent-harness-vs-systems-design|Kokane, Agent harness vs. systems design (May 2026)]]: harness patterns read as familiar systems design.
- [[2026-11-23-google-cloud-tech-why-agent-demos-break-in-production|Google Cloud Tech, Why agent demos break in production (Nov 2026)]]: four layers around the agent loop, ending in evaluation.
- [[2026-11-20-chase-langchain-future-of-agents|Chase, The Future of Agents (Nov 2026)]]: persistent, always-on agents, from LangGraph's maker.
- Not the same course: [[2026-08-03-chowdhery-mirhoseini-stanford-cs329a-self-improving-agents-part-1|Stanford CS329A, Self-Improving AI Agents]] is a different Stanford graduate course on the same channel. No other CS329Z lecture is in the wiki; this one refers back to lecture 1 (Diyi Yang on agentic systems and ReAct) and lecture 2 (on LLMs).

## Linked entities and concepts

- **Entities:** [[Stanford Online]] (channel), [[LangChain]] (LangGraph and `create_agent`; LangSmith named as its observability tool), [[Langfuse]] and [[LiteLLM]] (on the framework map and observability slides), [[Claude Code]] (a harness in the Terminal-Bench chart and the error-recovery example), [[METR]] (the time-horizon chart).
- **Concepts:** [[agent-harness]] (definition, four harnesses compared, the same-model gap), [[agent-development-lifecycle]] (build, run, evaluate, improve as a cycle; durable execution and observability), [[ai-agents]] (the spectrum from workflow to agent: who holds control flow), [[react-reasoning-acting]] (`dspy.ReAct`, and `create_agent` *"doing something like ReAct"*), [[ai-benchmarks]] (custom-domain evals over public coding benchmarks).
- **Dangling** (single-source mention, deferred): **Michael Ryan** (speaker; Stanford PhD student, DSPy optimizer contributor, CS329Z co-instructor); **Diyi Yang** and **John Yang** (CS329Z co-instructors, named in the description); DSPy, LangGraph, GEPA, Temporal, OpenHands and Pi have no entity pages ([[OpenClaw]] has had one since 2026-12-12).

## Debates and supersession

- **Two Terminal-Bench 2 numbers for the same pairing.** Claude Code with Claude Haiku 4.5 scores 41.1% on the arena.ai chart (still 14) and 27.5 on the Meta-Harness paper's chart (still 15), shown 60 seconds apart. The lecture does not reconcile them. Different runs, dates, task subsets or settings are the likely reason, but neither slide says.
- **Meta-Harness against general harnesses.** The lecturer qualifies the paper's comparison himself: Meta-Harness is optimized on TerminalBench tasks, while Claude Code is built for general use. *"Take some of that with a grain of salt."*
- **The GEPA demo is one cached run on 20 test emails.** The jump from 55% to 100% is real for this task and split. The token cost (*"on the order of a million"*) is an estimate from memory, not a measurement of this run.
- **Stated with hedges.** That LangGraph has no optimizers (*"to my knowledge"*), what LangChain's *"deep agents"* package does, and that `create_agent` uses ReAct (*"I believe"*). He says he knows LangGraph less well than DSPy.
- **Harness boundary.** The slide's harness box contains the LLM core; the narration says the harness is what is *"built around the LLM"* (still 10). The [[agent-harness]] page records other definitions.
- No supersession.

## What was actually ingested

The full transcript, 731 caption lines over 0:00–1:17:04 of 1:17:14, from the human-written English track. There are no creator chapters; the section headings above follow the lecture's own outline slide. Stills were hand-picked because Gemini returned HTTP 402: a 10-second grid of 339 merged tiles plus a pass over the 53 shots shorter than 10 seconds. 42 stills were cut at 1080p and read at full resolution; 16 are published above. The notebook (the course repository `cs329z/lecture5-frameworks`, shown on a slide at 2:25) was read only as far as the screen shows it. The Temporal code was run but not walked through in the lecture.
