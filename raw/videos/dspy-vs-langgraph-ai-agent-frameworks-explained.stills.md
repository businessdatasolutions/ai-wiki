---
video_id: q0Q-Hy8TTps
url: https://www.youtube.com/watch?v=q0Q-Hy8TTps
transcript: raw/videos/dspy-vs-langgraph-ai-agent-frameworks-explained.md
stills_dir: raw/images/dspy-vs-langgraph-ai-agent-frameworks-explained
stills_count: 42
extractor:
  method: hand-picked (no Gemini call)
  reason: Gemini returned HTTP 402 (prepaid credits depleted)
  sampling: 463 frames at 360p, one every 10 s over 77:14, consecutive repeats merged into 339 tiles, read as ten contact sheets; scene detection (threshold 0.3) found 168 cuts, and the 53 shots shorter than 10 s were tiled on one extra sheet. That pass added five slides the grid missed (a quick-poll slide at 0:15, the section card "What does it mean to 'Engineer' Agents?" at 2:49, "Live Programming Demo" at 64:01, "Additional Observability Frameworks" at 66:29 for 1.7 s, and a backup slide "Server Based Timing" at 66:31 for 0.6 s), none with content beyond the narration
  frames: yt-dlp stream URL (<=1080p; format 616, 1080p) seeked with ffmpeg; two frames were re-cut (11 at 32:05 replaces a frame caught mid-scroll at 33:17; 42 at 76:17 replaces a frame that caught the speaker)
acquired: '2026-12-04'
---

# Stills manifest (hand-picked)

A lecture recorded by Stanford Online in a classroom. The edit cuts between a camera on the speaker (with the projected screen behind him) and full-frame captures of the screen: slides on a grey template, and a Jupyter notebook in VS Code for the live-coding parts. 42 stills were cut at 1080p and every one was read at full resolution. 16 are published on the source page: the framework map, the DSPy and LangGraph abstractions and their code, the harness comparison and its numbers, and Temporal's execution model. The rest are slides the speaker reads out, duplicate code frames, reproduced paper figures and vendor screenshots.

## 01 · 3:20 · Three Pillars of AI Systems
- File: `01-03m20-three-pillars-of-ai-systems.png` · [3:20](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=200s)
- Three boxes. Data: Training Data, Rollouts, Demonstrations, Human Feedback, … System or Model: Language Model, Compound AI System / Workflow, Agentic System, … Evaluation + Metric: Pass Rate, Exact Match, LLM Judge, Cost/Latency, … **Not published:** spoken almost word for word at 2:49–3:44.

## 02 · 6:46 · Framework Landscape: spectrum of control flow — **Published**
- File: `02-06m46-framework-landscape-spectrum-of-control-flow.png` · [6:46](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=406s)
- Fully built state, with the lecture's three parts boxed in red. A line with three points. Model ("Small part of a larger system"): OpenAI API, Anthropic API, LiteLLM, … Workflow or Compound AI System ("Logic and Orchestration Lies in the Program"): DSPy, LangGraph, … (boxed "Part 1"). Agent ("Control flow is role of the AI Model"): SWE-agent, OpenHands, … (boxed "Part 2"). A band across the top: "Reliability: Temporal, …" and "Observability: Langfuse, mlflow, …" (boxed "Part 3").

## 03 · 7:25 · Are these frameworks actually used? — **Published**
- File: `03-07m25-are-these-frameworks-actually-used.png` · [7:25](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=445s)
- GitHub star buttons: dspy (Stanford NLP logo) "Starred 38.5k"; langgraph "Starred 42.8k"; temporal "Starred 23.5k". Two search-result cards. One from agentic-engineering-jobs.com: "DSPy Developer Jobs in San Francisco. Build AI agents and RAG pipelines with DSPy at companies hiring in San Francisco. across 1,135 listings. a job →(1136 active listings) Turing $260K - $320K/ …". One from Indeed: "Now Hiring: 2000 Langgraph Jobs. Browse 2610 Langgraph jobs. New jobs posted today. build multi-agent conversational systems leveraging LangGraph, AutoGen, CrewAI, ADK, or similar frameworks." The narration gives no numbers.

## 04 · 10:05 · DSPy: signatures, modules, optimizers — **Published**
- File: `04-10m05-dspy-signatures-modules-optimizers.png` · [10:05](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=605s)
- Signatures (What): "Strictly define Inputs/Outputs to the Language Model." Modules (How): "Compose signatures and program logic into callable functions." Optimizers: "Improve the prompts or weights of the program to maximize metrics."

## 05 · 14:57 · The prompt a DSPy adapter writes from a typed signature — **Published**
- File: `05-14m57-dspy-adapter-prompt-from-typed-signature.png` · [14:57](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=897s)
- Output of `dspy_llm.inspect_history(n=3)`: "System message: Your input fields are: 1. `message` (str): Your output fields are: 1. `sentiment` (Literal['positive', 'negative', 'neutral']): 2. `confidence` (float): All interactions will be structured in the following way, with the appropriate values filled in. [[ ## message ## ]] {message} [[ ## sentiment ## ]] {sentiment} # note: the value you produce must exactly match (no extra characters) one of: positive; neg[ative…] …" (line cut off at the right edge).

## 06 · 16:50 · ExtractEvent signature class (first view)
- File: `06-16m50-dspy-class-based-signature-extract-event-highlighted.png` · [16:50](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1010s)
- The same cell as 07, with `int` highlighted and an editor suggestion marker on line 11. **Not published:** duplicate of 07.

## 07 · 19:00 · ExtractEvent signature class — **Published**
- File: `07-19m00-dspy-class-based-signature-extract-event.png` · [19:00](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1140s)
- Notebook cell (Part 1: DSPy > Signatures):
  ```python
  # When your signature gets more complicated
  #     you may want to use a Signature class
  import datetime as dt

  class ExtractEvent(dspy.Signature):
      """Extract event details from an email."""
      email: str = dspy.InputField()
      event_name: str | None = dspy.OutputField()
      date: dt.date | None = dspy.OutputField()
      start: dt.time | None = dspy.OutputField(desc="24-hour clock")
      duration_minutes: int | None = dspy.OutputField(desc="duration of the event in minutes, if known")

  extract = dspy.Predict(ExtractEvent)
  extract(email="We have a meeting scheduled for this Friday," \
                " October 9th at 10 AM PST.")
  ```

## 08 · 24:00 · A DSPy module that composes two LLM calls with Python logic — **Published**
- File: `08-24m00-dspy-module-update-calendar-from-email.png` · [24:00](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1440s)
- Notebook cell (Part 1: DSPy > Modules), lines 1–19 visible:
  ```python
  # Modules are composable and can include python logic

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

## 09 · 24:35 · The same module, scrolled to the end of forward()
- File: `09-24m35-dspy-module-forward-pass.png` · [24:35](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1475s)
- Lines 6–23 of the cell in 08. The part not visible in 08: `duration_minutes=details.duration_minutes,  # tinycal assumes 1 hour if None`, `emoji=emoji,` `)` and `return dspy.Prediction(event=event, status="added to calendar")`. **Not published:** completes 08; the missing lines are quoted on the source page.

## 10 · 31:55 · GEPA: small model before and after
- File: `10-31m55-gepa-small-model-before-and-after.png` · [31:55](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1915s)
- Log lines "dspy.teleprompt.gepa.gepa: Iteration 7: Best score on valset: 1.0", "Linear pareto front program index: 2", "New program candidate index: 2", "GEPA Optimization: 84% | 84/100 [00:00<00:00, 127.61rollouts/s]" (a cached run). Cell "# 6. Score the small model AFTER optimization": "Average Metric: 20.00 / 20 (100.0%)" and "small model before: 55.0%   after: 100.0%". **Not published:** the two figures are spoken (31:00, 31:53); they are on the source page.

## 11 · 32:05 · The instruction GEPA wrote — **Published**
- File: `11-32m05-gepa-optimized-instruction.png` · [32:05](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=1925s)
- Cell "# The only thing GEPA changed is the instructions text:", `print(extract_optimized.signature.instructions)`. Output, lines cut off at the right edge: "You are given a single email (plain text). Your job is to extract calendar event details from it and return the[…]". "Input/format:" Input is an email body that may contain a date, start time, duration, and a short description of the activity[…]; dates in common human formats such as M/D/YYYY, DD Month YYYY, or "Monday, December 7, 2026"; times like "10:45am", "1:15 PM", or "09:30"; durations may be explicitly stated as "two-hour session", "15-minute check-in", "It's a quick 15-minute check[…]"; the email may include a location or additional notes, but you only need to extract the fields described below. "Output fields (use these keys exactly):" event_name: short title of the event/activity (e.g., "Home inspection", "Soccer practice", "Moving"); date: the event date in ISO format YYYY-MM-DD; start: the start time in HH:MM:SS format, and when the source examples imply timezone offsets, include the of[fset…], with two sub-rules: in Example 2, "PM" was converted to 24-hour time and a -05:00 offset was used (13:15:00-05:00); if no timezone is provided in the email, keep it timezone-naive (e.g., "09:30:00" as in Example 3); duration_minutes: duration in whole minutes as an integer if a duration is mentioned; otherwise return null (…. "Extraction rules:" follows below the frame. A blurred frame at 33:17 shows the rules begin "1. event_name: – Use the main activity/event described in the email."

## 12 · 37:45 · An agent in one line (dspy.ReAct)
- File: `12-37m45-dspy-react-agent-in-one-line.png` · [37:45](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2265s)
- `agent = dspy.ReAct("request -> summary", tools=tinycal.TOOLS)`; request "Schedule a 30-minute coffee with John on Oct 7, 2026 in the afternoon after my l[ectures…]" "and put a book emoji on all of my lectures for that same week."; ran in 9.8 s. Output: "Added 📚 emoji to all lectures that week: CS329Z Lecture – Oct 5, 2026 (13:30–14:50); CS329Z Lecture – Oct 7, 2026 (13:30–14:50). Scheduled coffee: Coffee with John – Oct 7, 2026 (15:00–15:30)". **Not published:** spoken at 36:34–37:51; the one-line call is quoted on the source page.

## 13 · 41:12 · ReAct (reproduced figure)
- File: `13-41m12-react-thought-action-observation.png` · [41:12](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2472s)
- "(1d) ReAct (Reason + Act)": the Apple Remote / Front Row trace from Yao et al., Thought 1–4, Act 1–4 (Search[Apple Remote], Search[Front Row], Search[Front Row (software)], Finish[keyboard function keys]). Image credit arxiv.org/pdf/2210.03629. **Not published:** a reproduced paper figure; the wiki's ReAct concept page covers the mechanism.

## 14 · 41:25 · RLM (reproduced figure)
- File: `14-41m25-rlm-recursive-language-model.png` · [41:25](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2485s)
- "RLM (root / depth=0)": a Language Model (LM) above a Python "Environment ℰ". The prompt ("You are reading an extremely long book. Can you list out all which items that were made before the Great…") is "loaded as variable" and does not go to the LM directly (red ✗). The LM writes code: `print(prompt[:100])`; `part1, part2 = prompt.split("Chapter 2")`; `pre_cata = llm_query(f"In Chapter 1, find… {part1}. ")`; `post_cata = llm_query(f"Look for the… {part2}.")`; … `print(FINAL_ANSWER)`. Two "RLM (depth=1)" boxes, each a prompt plus a Language Model, return sub-responses ("The silver flask…", "Herod's ring…"). Final Response: "From chapter 1, Bob was the only character that was noted to be alive and carrying a flask before the Great Catastrophe. In chapter 3, Alice uncovers a ring belonging to the fallen King Herod, and later in chapter 5, Alice finds…". The credit line repeats the ReAct slide's URL (arxiv.org/pdf/2210.03629), apparently copied from the previous slide. **Not published:** a reproduced paper figure for a side demo.

## 15 · 43:30 · Outline of a LangGraph Workflow — **Published**
- File: `15-43m30-outline-of-a-langgraph-workflow.png` · [43:30](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2610s)
- Fully built state. Blue box: "The State is a shared workspace for the graph. You can think of it as an object that the graph will modify." A double arrow connects it to the graph: Start → two red nodes; upper node → second red node → End; lower red node → upper-right node and → End by dashed edges. Labels: "Edges Define Control Flow"; "Some Edges are Conditional" (with "Conditional" underlined dashed). An earlier build (42:55–43:05) carries the footer "Nodes are functions that read and write to/from the shared state".

## 16 · 43:48 · Outline of a LangGraph Agent
- File: `16-43m48-outline-of-a-langgraph-agent.png` · [43:48](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2628s)
- "The State (can be message history)". Start → LLM; LLM ⇄ Tools by dashed edges; LLM → End dashed. **Not published:** spoken at 43:33–43:49.

## 17 · 49:12 · Building a LangGraph graph with a conditional edge — **Published**
- File: `17-49m12-langgraph-conditional-edge-graph-build.png` · [49:12](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2952s)
- Notebook cell (Part 2: LangGraph > Conditional Edges (Enable Workflows) > # Build the graph):
  ```python
  # Build the graph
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
  The next cell: `Image(calendar_graph.get_graph().draw_mermaid_png())`.

## 18 · 49:27 · The same cell, blurred
- File: `18-49m27-langgraph-route-function.png` · [49:27](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2967s)
- The cell in 17 during a scroll; the `route` function itself (it returns "pick_emoji" if the extracted details have an event name, date and start, else END, per the narration at 48:23–49:07) is not in frame. **Not published:** duplicate, blurred.

## 19 · 49:38 · The rendered state machine
- File: `19-49m38-langgraph-rendered-state-machine.png` · [49:38](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=2978s)
- Mermaid drawing: `__start__` → extract; extract → pick_emoji (dotted); pick_emoji → add_to_calendar; a second dotted edge from extract runs down the left edge; the `__end__` node is below the frame. **Not published:** cut off; the structure is in 17.

## 20 · 51:40 · LangChain create_agent
- File: `20-51m40-langchain-create-agent.png` · [51:40](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3100s)
- Cell "# Similar to DSPy we can make an agent in two lines": `from langchain.agents import create_agent`; `langchain_cal_agent = create_agent(langchain_llm, tools=tinycal.TOOLS)`. Hover text: "(module) agents. Entrypoint to building Agents with LangChain." Next cells draw the graph and invoke `{"messages": [("user", "Please move my coffee with John on Oct 7th to be 30 m[inutes later…]`. **Not published:** spoken at 51:29–51:50; quoted on the source page.

## 21 · 55:15 · Recap of the workflow frameworks
- File: `21-55m15-recap-workflow-frameworks.png` · [55:15](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3315s)
- "Workflows compose model calls, tools, and program logic into a larger AI system." "Frameworks expose different abstractions: DSPy uses signatures and modules; LangGraph uses state, nodes, and edges." "We design the control flow and choose where the model makes decisions." "Improvement requires data and evaluation. DSPy makes this explicit through optimizers." Logos: DSPy, LangGraph, LlamaIndex, crewAI, "…". **Not published:** the bullets are spoken at 54:57–55:36; LlamaIndex and crewAI appear only as logos and are noted on the source page.

## 22 · 56:10 · What is an Agent Harness? — **Published**
- File: `22-56m10-what-is-an-agent-harness.png` · [56:10](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3370s)
- A red box drawn around Planning & Reasoning, Memory, LLM Core, Tools ("Retrieval, Calculator, Code, Search, Read/Write Memory…") and "Agent actions: tool call, interaction, response to users". Outside it, "Environment (external world)": Desktop OS, Web browser, Mobile apps, Games, Databases, etc. Arrows: environment → box "observe"; box → environment "act". Image credit: CS329Z Lecture 1 Introduction, What Are Agentic Systems?

## 23 · 56:40 · What differentiates Agent Harnesses?
- File: `23-56m40-what-differentiates-agent-harnesses.png` · [56:40](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3400s)
- "Building an agent involves design choices: tools, memory, context management, and execution." "Different harnesses make different tradeoffs to suit their tasks and operating environments." "A good harness balances task success, cost, latency, and user control. The right balance depends on the use case." **Not published:** spoken at 56:17–56:47.

## 24 · 57:40 · Mini SWE-Agent
- File: `24-57m40-mini-swe-agent.png` · [57:40](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3460s)
- "Does not have any tools other than bash." "Has a completely linear history: every step of the agent just appends to the messages and that's it." "Executes actions with subprocess.run: every action is completely independent (as opposed to keeping a stateful shell session running)". **Not published:** spoken almost word for word at 57:01–57:58; included in the comparison table on the source page.

## 25 · 58:15 · OpenHands — **Published**
- File: `25-58m15-openhands.png` · [58:15](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3495s)
- "Stores every step as an event: one JSON file per event on disk, and the messages sent to the model are rebuilt from them each step." "Keeps a persistent terminal: a tmux session, so cd, environment variables and virtualenvs carry over between commands." "Stops itself when it is stuck: a detector ends the run after 4 repeats of the same action and result."

## 26 · 58:34 · Pi Agent — **Published**
- File: `26-58m34-pi-agent.png` · [58:34](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3514s)
- "Has only four tools: read, write, edit, and bash, with a system prompt under 1,000 tokens." "No permission system: it runs with whatever permissions you launched with." "Stores history as a tree, not a list: you can go back to an earlier message and branch from there." "Deliberately Simple: there is no plan mode and no sub-agent tool."

## 27 · 59:05 · OpenClaw — **Published**
- File: `27-59m05-openclaw.png` · [59:05](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3545s)
- "Wakes itself up every 30 minutes: a heartbeat turn runs on a schedule, and the agent replies NO_REPLY to stay silent." "Runs as one long-lived Gateway: a single process owns all the chat channels." "Builds its identity from Markdown files: AGENTS.md, SOUL.md, IDENTITY.md, USER.md and MEMORY.md are injected into the system prompt." "Stores memories every night: at 3 AM a background job reads through the day's notes and moves the parts worth keeping into MEMORY.md".

## 28 · 59:45 · The Harness can make a big difference — **Published**
- File: `28-59m45-the-harness-can-make-a-big-difference.png` · [59:45](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3585s)
- Chart "Terminal-Bench 2: Impact of harnesses on the same model", two panels: cost per rollout ($) and success rate (%), bars with error bars; the best value per model and panel is outlined in green. Image credit arena.ai/blog/coding-agents-harness-tax.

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

  Bold = outlined green on the chart.

## 29 · 60:15 · Meta-Harness search loop (reproduced figure)
- File: `29-60m15-meta-harness-search-loop.png` · [1:00:15](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3615s)
- Figure 2 of the Meta-Harness paper: "(1) An agent reads a filesystem containing all prior candidates' source code, execution traces, and scores, and proposes a new harness. (2) We evaluate the proposed harness on evaluation tasks. (3) All logs (proposed code, reasoning traces, evaluation scores) are stored in the filesystem in a new directory, and the loop repeats." Image credit arxiv.org/pdf/2603.28052. **Not published:** the paper is ingested, and the loop is described on its page.

## 30 · 60:45 · Meta-Harness results (reproduced figure) — **Published**
- File: `30-60m45-meta-harness-results.png` · [1:00:45](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3645s)
- Figure 1 of the Meta-Harness paper. Left, "Harness Optimizer Search Progress": best performance (%) against harness evaluations (0–40); Meta-Harness climbs to about 55 within about 8 evaluations and ends near 57; TTT-Discover ends near 45.5, OpenEvolve near 43.5; ACE is a dashed line near 41; few-shot and zero-shot lines near 36 and 33. Right, "TerminalBench-2 Harness Performance", pass rate (%): Meta-Harness (ours, model-optimized) 37.6; human-written: Goose 35.5, Terminus-KIRA 33.7, Mini-SWE-Agent 29.8, Terminus-2 28.3, Claude Code 27.5. Caption: "(Left) On text classification, Meta-Harness outperforms the best prior hand-designed harnesses (ACE) and existing text optimizers (TTT-Discover, OpenEvolve), matching the next-best method's final accuracy after just 4 evaluations. (Right) On TerminalBench-2, Meta-Harness outperforms all reported Claude Haiku 4.5 harnesses." Image credit arxiv.org/pdf/2603.28052. Left-panel values read from the curve, not labelled.

## 31 · 62:40 · Why is orchestration/telemetry needed? (METR chart)
- File: `31-62m40-why-orchestration-telemetry-metr-chart.png` · [1:02:40](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3760s)
- METR's "Length of software tasks that different LLMs can complete 50% of the time", Time Horizon 1.1 (Current), log scale, 50% success. Labelled points from GPT-2 (≈4 s, 2019) through GPT-3, GPT-3.5, GPT-4, GPT-4o, o1-preview, o1 and o3 to Claude Opus 4.6, plotted just under the 16-hour gridline in early 2026; "Claude Mythos Preview (early)" in grey above it, inside a hatched band marked "Measurements above 16 hrs are unreliable with our current task suite". Image credit metr.org/time-horizons/. **Not published:** a reproduced chart; METR's time horizons are covered on the METR entity page.

## 32 · 63:58 · Temporal Execution Model — **Published**
- File: `32-63m58-temporal-execution-model.png` · [1:03:58](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3838s)
- Fully built state. Left, "Your Code (Client)": four red nodes linked by green edges; "Activities are functional units that can fail." (red) "Workflows link activities together." (green); a "Workers" box with stacked "Activity Workers" (red) and "Workflow Workers" (green). Right, "Server": a "Task Queue" holding an "Activity Queue" and a "Workflow Queue"; below it "Execution History & State" with arrows to and from "Storage".

## 33 · 65:35 · Temporal Web UI: a retried activity
- File: `33-65m35-temporal-ui-retry-timeline.png` · [1:05:35](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3935s)
- Temporal Web UI (2.54.1) on localhost, workflow "retry-1": Workflow Type CalendarWorkflow, Task Queue "retries", Duration 3s 85ms, State Transitions 16, Event History 23, Python SDK 1.34.0. Input "Go for a walk on Tuesday, October 6, 2026 at 9am, should take 30 minutes."; Result "added to calendar". Timeline: extract_event, then "3 · select_emoji" with a retry icon across most of the run, then add_to_calendar. **Not published:** described at 1:05:11–1:05:35 (three retries).

## 34 · 66:35 · MLflow trace view
- File: `34-66m35-mlflow-trace-view.png` · [1:06:35](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=3995s)
- MLflow 2.18, experiment "dspy-paper-su[…]", span `LM.__call__` (0.01 s); input prompt "Please tell me what MLflow is for."; output "MLflow is an open-source platform used to manage the end-to-end machi[ne learning…]". Image credit notebooks.databricks.com/devrel/mlflow/2024-11-27-dspy.html. **Not published:** vendor example screenshot.

## 35 · 66:50 · LangSmith trace view
- File: `35-66m50-langsmith-trace-view.png` · [1:06:50](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4010s)
- Project "ProductionTraces": total runs 578, total tokens 23,010, latency "P99 1.20s" and "P50 3.20s" (as shown), feedback helpfulness 1.00, coherence 1.00; four LLMChain runs with latency and feedback scores; filter panel. Image credit langchain.com/blog/announcing-langsmith. **Not published:** vendor launch screenshot.

## 36 · 67:05 · Langfuse dashboard
- File: `36-67m05-langfuse-dashboard.png` · [1:07:05](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4025s)
- Langfuse "Home": model latencies, model usage (cost by model), observations by type (Default, Debug, Error), Mar 14–Apr 13; model costs $57.44 total (gpt-5-2025-08-07 42.11M tokens $54.51); traces 4.78K total; scores 12.32K total. Image credit langfuse.com. **Not published:** vendor demo screenshot.

## 37 · 68:55 · Keep it Simple
- File: `37-68m55-keep-it-simple.png` · [1:08:55](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4135s)
- The Model / Workflow / Agent line from 02, and: "You might not always need to build an agent. Sometimes a workflow is right for the task." "When you do build an agent think carefully about what tools you should include." "If you have a lot of data you may even be able to optimize a model end to end." **Not published:** spoken at 1:08:04–1:09:29.

## 38 · 69:50 · Make Failures Observable and Recoverable
- File: `38-69m50-make-failures-observable-and-recoverable.png` · [1:09:50](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4190s)
- "Trace model calls, tool calls, state changes, and errors." "Set timeouts, retry limits, and execution budgets." "Log outputs and diagnose failures." "Monitor the state of your system." Logos Temporal, mlflow, Langfuse, … A terminal screenshot of a blocked Bash tool call: `Bash(sleep 30; grep -E "STATS|MASKED|CHAIN|Traceback|Error" /private/tmp/claude-501/-Users-michaelryan-Documents-School-Stanf[ord-R]esearch-marin/…)`, "Error: Blocked: sleep 30 followed by: grep … To wait for a condition, use Monitor with an until-loop (e.g. `until <check>; do sleep 2; done`). To wait for a command you started, use run_in_backgro[und…] true. Do not chain shorter sleeps to work around this block." Caption: "You can raise the error to the agent to try again." **Not published:** the bullets are spoken at 1:09:29–1:09:52 and the screenshot is described at 1:09:58–1:10:15.

## 39 · 70:50 · Example: Shepherd (reproduced figure)
- File: `39-70m50-example-shepherd-meta-agents.png` · [1:10:50](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4250s)
- Figure 1 of the Shepherd paper, "Shepherd meta-agents. Top: A meta-agent optimizes an agent's execution trace. Bottom: Results from three meta-agents: (A) runtime intervention; (B) meta-optimization; (C) Tree-GRPO." Top: a meta-agent that can create, observe, intercept, revert and fork an agent's run (a buggy edit fails; a forked, patched edit passes), with code `@agent(LLM="haiku") def implement(repo, feature)` and `@agent(LLM="opus", tool=[observe, revert, fork]) def oversee(agent_run): "If tests break, revert the agent and retry"`. (a) CooperBench pair coding, pass rate: w/o meta-agent 28.8; with meta-agent Sonnet 4.6 45.3, Opus 4.7 54.7. (b) LiveCodeBench, pass rate against optimization wall-clock (min): Unoptimized 30.7%, MetaHarness 40.0%, GEPA 48.7%, CRO 51.0%. (c) TerminalBench-2, Base / FlatGRPO / Tree-GRPO: Qwen3.5 35B-A3B 26.1 / 34.2 / 39.4; Nemotron-3-Super 120B-A12B 30.3 / 33.8 / 37.2. Image credit arxiv.org/pdf/2605.10913. **Not published:** a research figure shown in passing (1:10:24–1:11:17); the paper is not ingested.

## 40 · 73:40 · Run Evaluations: your custom domain eval
- File: `40-73m40-run-evaluations-custom-domain-eval.png` · [1:13:40](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4420s)
- Terminal-Bench, SWE-bench and DeepSWE logos crossed out in red; "Your Custom Domain Eval!" with a green tick; footnote "… Unless you are building a general coding agent harness or testing a general agent system improvement, the standard coding benchmarks are NOT what you should climb on." **Not published:** spoken at 1:12:58–1:13:47.

## 41 · 74:30 · Challenges / Limitations
- File: `41-74m30-challenges-and-limitations.png` · [1:14:30](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4470s)
- "Abstractions lift you further from the underlying system details, so ensure you know what is going on under the hood." "When building a complex AI system it can be challenging to identify where the failures come from. Make sure to look at the traces!" "Building on top of frameworks adds dependencies and reliance on external libraries to be maintained." Image credit hamel.dev/blog/posts/prompt/ (the meme the speaker mentions is not in the captured frame). **Not published:** spoken.

## 42 · 76:17 · Recap
- File: `42-76m17-recap-engineer-agents-cycle.png` · [1:16:17](https://www.youtube.com/watch?v=q0Q-Hy8TTps&t=4577s)
- "Engineer Agents by Building -> Running -> Evaluating -> Improving. The engineering process is a cycle!" "Start simple and justify added complexity." "Design for failure and recovery." "Use evidence and evaluation to assess quality, cost, and latency." "Fully understand how your system works." **Not published:** spoken at 1:15:40–1:16:30.
