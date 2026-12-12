---
video_id: PV7m8p-fsxc
url: https://www.youtube.com/watch?v=PV7m8p-fsxc
transcript: raw/videos/how-to-define-software-factories-as-code.md
stills_dir: raw/images/how-to-define-software-factories-as-code
stills_count: 5
extractor:
  method: hand-picked (no Gemini call)
  reason: Gemini API returned 402 (prepayment credits depleted)
  sampling: 129 frames at 360p, one every 2 s (edited video with screen recordings), consecutive repeats merged (160x90 grayscale MAD < 1.5) into 67 tiles, read as 5x6 contact sheets
  frames: yt-dlp stream URL (<=1080p) seeked with ffmpeg
acquired: '2026-12-12'
---

# Stills manifest (hand-picked)

Each still was chosen from the contact sheets and then read at full resolution. Unlike a Gemini manifest, the readings below were made by viewing the pixels; the source page carries the verified transcriptions of the published stills.

A 4-minute product video: the presenter on camera, cut with screen recordings of Warp's factory "Blueprint" view and a `factory.yaml` file, with a camera inset. Talking-head shots, the outro card and frames caught mid-pan (2:28) were not cut. Every still below is published, because each shows something the narration only gestures at: the stage graph, the stage definitions as text, and where a human is pulled in.

## 01 · 0:27 · A small factory's blueprint
- File: `01-00m27-markdown-app-factory-blueprint.png` · [0:27](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=27s)
- "Markdown App Factory > Blueprint": six stages (Start, triage, spec, implement, handoff, End) with eight transitions (Start→triage, triage→spec, triage→implement, triage→handoff, spec→implement, spec→spec, implement→handoff, handoff→End). Start and handoff are "Orchestrated by foreman", the others "Orchestrated by builder"; a GitHub icon sits on the handoff→End edge. **Published.**

## 02 · 0:40 · The same blueprint as YAML
- File: `02-00m40-blueprint-as-yaml.png` · [0:40](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=40s)
- Read-only code view, lines 17-52: the `triage` stage with `inputs` (the requester's ask in its exact words), `outputs` (goal: answer, change or unclear; issue; complexity; spec: whether a spec is needed and why), `prompt: file: stages/triage.md`, and `to:` transitions with a plain-language `when:` condition each; then the `spec` stage (`worker: builder`, outputs `spec_pr` and `decisions`, next stage implement "when the requester approved the spec"). **Published.**

## 03 · 2:48 · factory.yaml in a git repository
- File: `03-02m48-factory-yaml-in-git.png` · [2:48](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=168s)
- GitHub file view `factory-dev / eng-factory-slim / factory.yaml` at commit `3be27cb`, lines 191-216: the end of the `research` stage (outputs: outcome answered or needs_worker; routes to `work` or `end`) and the `work` stage ("Carry out the requested work and deliver the result.", `worker: task-worker`, inputs request / ownership / decisions / artifacts, outputs result / artifacts / security / qa_coverage / ownership). Symbol panel: 31 references to `work`. **Published.**

## 04 · 3:27 · The nested work stage, and the agent asking a person to choose
- File: `04-03m27-nested-work-stage-and-agent-question.png` · [3:27](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=207s)
- Left: the `work` stage expanded, "6 nested stages" (Start, triage, design-exploration, spec, implement, security-check, review, End), "Orchestrated by task-worker"; triage shows 1 run. Right: a run's conversation, "Tag Benchmark PR...", where the agent narrows "decision 1" to option A (mark/exclude artifacts only) or B (also enable writes using existing SHA pinning) and asks "Which scope do you want?". **Published.**

## 05 · 3:56 · A 19-stage engineering factory, with one item waiting on a person
- File: `05-03m56-eng-factory-stages-and-human-review.png` · [3:56](https://www.youtube.com/watch?v=PV7m8p-fsxc&t=236s)
- "eng-factory-slim > Blueprint": Start (3 runs, fed by Jira, Linear and Slack icons, orchestrated by foreman) → research (orchestrated by researcher) → work (6 nested stages); the Overview lists 19 stages, including `qa` with qa-plan, qa-missions and qa-assess. A banner at the bottom: "1 requires human review". **Published.**
