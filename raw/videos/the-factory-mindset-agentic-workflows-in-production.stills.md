---
video_id: TYhsC-S-Fx0
url: https://www.youtube.com/watch?v=TYhsC-S-Fx0
transcript: raw/videos/the-factory-mindset-agentic-workflows-in-production.md
stills_dir: raw/images/the-factory-mindset-agentic-workflows-in-production
stills_count: 37
extractor:
  method: hand-picked (no Gemini call)
  reason: Gemini returned HTTP 402 (prepaid credits depleted)
  sampling: 193 frames at 360p, one every 10 s over 32:15, consecutive repeats merged into 184 tiles and read as 6 contact sheets; scene detection (threshold 0.3) found 107 cuts, and the 18 shots shorter than 10 s that the grid missed were added as one extra sheet
  dense_pass: 967 frames at 360p, one every 2 s, kept when the bottom corners were dark (wide or medium shot with the stage or audience) or the frame was mostly white (screen capture), i.e. speaker close-ups dropped; then dropped when they repeated the previous kept frame or matched a grid frame (MAD < 4); 198 tiles on 6 sheets. It found the fully built states of the build-up slides and the Provation demo screens. Window sheets at 0.5 fps over 14:00-14:50 and 29:46-30:12 picked the least occluded frames of two slides
  frames: yt-dlp stream URL (<=1080p) seeked with ffmpeg
acquired: '2026-12-04'
---

# Stills manifest (hand-picked)

A GitHub Universe 2026 session filmed in a hall with a curved LED wall. The edit cuts between speaker close-ups against the wall, medium shots of slide and stage, and wide shots over the audience; the control-plane demo (18:25–19:15) is shown as a full-frame screen capture. Each of the three speakers has his own deck. 37 frames were cut at 1080p. The 18 marked **Published** were read at full resolution against the pixels, as were most of the others; 01 and 23 were read from the 320 px overview sheet. Slides seen on the sheets but not cut, because they are titles, navigation or narrated word for word: "My laptop died. Programming changed." (0:45), "Start one task. Review another." (1:15), "Stop manually translating intent into code. Engineer processes that create trusted features." (3:15), "If every PR needs deep human review, you don't trust your process. Improve your process. Accelerate your factory." (6:25), "GitHub Agentic Workflows. The factory mindset. Build human agent process that works for you." (9:05), "From zero to a factory. Experimentation. Vision. Adoption. Scale." (10:01), "Operating a trusted factory in healthcare. Review capacity, traceability, security. Evidence, economics and regulated workflows." (22:05), "One issue. Six agents." (26:55), the Provation issue screenshots "Phase 1 · Issue Triage" to "Phase 5 · Test Plan" (27:03–27:29), "Every step leaves evidence." (27:41), "One pull request. Every check, on record." (27:57), the pull-request screenshots "Copilot opens the pull request", "Every change is explained", "Copilot reviews all 21 files" and "Every finding becomes a thread" (28:01–28:17), and the after-party card (32:09). Speakers stand in front of the slides in several frames; where text is hidden, the reading says so.

## 01 · 0:25 · Lower-third, Peli de Halleux
- File: `01-00m25-lower-third-peli-de-halleux.png` · [0:25](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=25s)
- "Peli de Halleux / AGENTIC ENGINEER, GITHUB NEXT, MICROSOFT". Read from the overview sheet. The transcript renders the name as "Pelly Duolu". **Not published:** name only.

## 02 · 2:20 · Fast forward 1.5 year. The AW factory
- File: `02-02m20-the-aw-factory-in-numbers.png` · [2:20](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=140s)
- Eyebrow "THE FACTORY MINDSET". Four tiles: **~23k+** PULL REQUESTS IN GITHUB/GH-AW; **700+** CUSTOMER ISSUES MERGED; **6h** TIME TO MERGE; **100 LoC** SMALL. Footer: "50% started by humans, 50% AW." **Published:** the narration gives only "more than half" agent-started, "700 issues" and "thousands of pairs [PRs] per month"; the 23k total, the 6-hour merge time and the 100-line PR size are on the slide only.

## 03 · 4:20 · GitHub Agentic Workflows
- File: `03-04m20-github-agentic-workflows-markdown-actions-agents.png` · [4:20](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=260s)
- Three boxes: **Markdown** (INTENT + GUARDRAILS) → **GitHub Actions** (RUN THE WORKFLOW) → **Agents** inside a box labelled SANDBOX / CONTROLLED ENVIRONMENT. **Published:** the architecture in one picture; the narration spreads it over 4:05–4:56.

## 04 · 6:05 · The Ready for Review Process
- File: `04-06m05-the-ready-for-review-process.png` · [6:05](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=365s)
- DRAFT PR (AGENT WORK, PR COMMENTS; loop labelled FIRST LOOP) → READY FOR REVIEW → PARALLEL REVIEWERS: Codes, Tests, Security, Maintainability, Specs (the speaker stands in front of "Specs", which stays legible) → DRAFT PR (APPLIES ALL REVIEWS, FINAL AGENTIC STEP) → FINISHED PR + EVIDENCE. Fully built state; the build starts at 5:13. **Published:** the narration names "testing, maintenance, documentation"; the slide names five reviewer lenses and the evidence attached to the finished PR.

## 05 · 7:03 · Slop happens. Embrace Unsloppers.
- File: `05-07m03-slop-happens-embrace-unsloppers.png` · [7:03](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=423s)
- A loop: FIND (Duplicate code / Agent) → FIX (Refactor and Test / Agent) → MERGE (Small delightful PR / Human) → REPEAT (Daily). **Not published:** narrated at 6:53–7:39 ("daily improvers").

## 06 · 8:00 · Factory of Factories
- File: `06-08m00-factory-of-factories.png` · [8:00](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=480s)
- "Factory of Factories" / "/agentic-workflows make me a factory for …". **Not published:** the skill's invocation is recorded on the source page; narrated at 7:49–8:05.

## 07 · 8:19 · Scaling up to the Enterprise problems
- File: `07-08m19-scaling-up-to-the-enterprise-problems.png` · [8:19](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=499s)
- Subtitle "Centralized campaigns. Many repositories. Less maintenance toil." Boxes: **CAO** → **CENTRALIZED CAMPAIGNS** → Repo factory A / B / C → Compliance / Security / Quality. **Published:** the transcript hears the acronym as "Cow"; the slide spells CAO (central agentic ops) and shows the fan-out.

## 08 · 10:16 · AI should take the toil, not the value
- File: `08-10m16-ai-should-take-the-toil-not-the-value.png` · [10:16](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=616s)
- Eyebrow "WHY · REMOVE THE TOIL". Left: "UP TO **40%** of an engineer's time goes on toil. Important, necessary, and not delivering new value." Right: 01 VULNERABILITIES, Patching and updating dependencies; 02 DOCUMENTATION, Keeping it accurate and current; 03 POLICY CHANGES, Responding to organisation-wide [partly hidden by the speaker]. **Published:** the 40% figure is not spoken.

## 09 · 11:05 · Agentic workflows · remove the toil: "But what else can I do?"
- File: `09-11m05-remove-the-toil-what-else-can-i-do.png` · [11:05](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=665s)
- Eight catalogue cards with version, trigger and number of repos:

  | Workflow | Version | Trigger | Repos | Tags |
  | --- | --- | --- | --- | --- |
  | Snyk Vulnerability Fixer | v0.2.7 | /snyk-fix | 132 | Security, Fixer; POPULAR; 3 safe outputs |
  | Semgrep Vulnerability Fixer | v0.2.8 | /semgrep-fix | 98 | Security, Fixer; POPULAR; 3 safe outputs |
  | Daily Documentation Updater | v0.1.21 | schedule | 36 | Documentation, Finder; 1 safe output |
  | M&S Tech Standards | v0.1.11 | pull_request | (not shown) | Code Review; 1 safe output |
  | Bug Hunter | v0.1.28 | schedule | 44 | Code Review, Finder; CONFIGURABLE; 1 safe output |
  | Security Audit | v0.3.22 | /security | 55 | Security, Finder, Reviewer; 4 safe outputs |
  | Unit Test Engineer | v0.1.24 | schedule | 38 | Testing, Finder; 1 safe output |
  | BDD Test Engineer | v0.1.25 | schedule | 28 | Testing, Finder; 1 safe output |

  Card texts (truncated on screen) include "Daily trusted-branch scan plus on-demand `/snyk-fix` slash command. Applies minimum-safe dependency upgrades for fixable…", "Weekly OWASP + deep-static + availability security audit, plus `/security` slash command for PR diffs. Language and stack agnostic. Files one issue per critical/high finding plus a weekly…", "Mon/Wed/Fri analysis of unit test coverage that finds gaps in tests and negative scenarios", "Tue/Thu analysis of BDD/acceptance coverage that locks system behaviour by covering every egress surface. Self-stages a human-gated lane". **Published:** per-workflow adoption counts and trigger types, none spoken.

## 10 · 11:25 · Repeatable. Autonomous. Measurable.
- File: `10-11m25-repeatable-autonomous-measurable.png` · [11:25](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=685s)
- Eyebrow "DISCOVERY · AGENTIC WORKFLOWS". ISSUES 123 issues raised; SAME-DAY FIXES 77 fixed the same day; COVERAGE ~90% unit-test coverage; bar "CRITICAL VULNERABILITIES FOUND AND FIX[ED]" (partly hidden); "Every run produces something concrete and reviewable. Results from one proof-of-concept repository." **Not published:** the three numbers are spoken at 11:15–11:32.

## 11 · 12:15 · Scaling AI consistently is the hard part (02 Cost & ROI)
- File: `11-12m15-scaling-ai-consistently-cost-and-roi.png` · [12:15](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=735s)
- Eyebrow "THE CHALLENGE". Cards: 01 CONSISTENCY, "A person at the keyboard shapes the output."; 02 COST & ROI, "AI isn't free: where's the return?"; 03 GOVERNANCE & DRIFT, "Every team's copy diverges over time." **Not published:** the five challenges are narrated at 11:47–13:25.

## 12 · 13:25 · Scaling AI consistently is the hard part (05 Adoption friction)
- File: `12-13m25-scaling-ai-consistently-adoption-friction.png` · [13:25](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=805s)
- 04 SAFETY & AUDIT, "Security review and auditability, estate-wide."; 05 ADOPTION FRICTION, "If it is hard to adopt, it won't spread."; side text "Thousands of repositories. Thousands of engineers." **Not published:** narrated.

## 13 · 14:20 · The vision: Pick it. Click deploy. Under 30 seconds.
- File: `13-14m20-vision-pick-it-click-deploy-under-30-seconds.png` · [14:20](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=860s)
- Eyebrow "THE VISION · M&S AGENTIC CONTROL PLANE". 01 CATALOGUE: Choose a workflow, or a bundle. Curated and approved. Adapted from Peli's factory, plus our own. → 02 CONTROL PLANE: One click deploys it. Orchestrates the rollout. No onboarding needed. No agentic workflow expertise. → 03 REPOSITORY: Arrives as a pull request. Reviewable and revertible. The data plane: where workflows run. BEHIND THE CLICK: VERSIONED UPDATES, pushed out automatically; TELEMETRY VIA CONTROL PLANE, no Dynatrace key in repos; PER-REPO CONFIGURATION, "one workflow, man…" (the rest is hidden by the speaker in every frame of the 14:03–14:49 shot); ON-DEMAND TOKENS, no PATs to expire. **Published:** the control plane as catalogue, control plane and data plane; Dynatrace and PATs are not spoken.

## 14 · 18:15 · Approach: the PR review loop and CI doctor
- File: `14-18m15-approach-pr-review-loop-and-ci-doctor.png` · [18:15](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1095s)
- Eyebrow "APPROACH · M&S AGENTIC CONTROL PLANE". REVIEWERS: Comment through different lenses, TESTS · QUALITY · SECURITY → PR SOUS CHEF: Picks up the comments, INSTRUCTS THE FINISHER → FINISHER: Commits the fixes, RE-TRIGGERS THE REVIEWERS; loop "REPEAT UNTIL THE REVIEWERS AGREE". Bar: "LABEL: READY FOR HUMAN REVIEW". Box: "PR CI DOCTOR: Failing CI? Reads the logs and diagnoses the root cause. The loop does the fixing." Fully built state (the build runs 15:25–17:05). **Published:** the M&S loop as one diagram, to compare with still 04.

## 15 · 18:45 · Control plane: workflow catalogue
- File: `15-18m45-control-plane-catalogue.png` · [18:45](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1125s)
- Screen capture "Agentic Workflows / Control Plane". Target repository DigitalInnovation/universe-demo, Connected, "Pre-flight checks passed (3)", "No changes to deploy". Tabs Workflows / Bundles. CATEGORY: All 33, New 33, ADR Review 3, Testing 2, Code Review 1, Architecture 1, Automation 8, Documentation 2, Quality 1, PR Review 6, Triage 4, Security 4, release 1. FILTER: Configurable 10. ROLE: Finder 9, Refiner 3, Fixer 4, Reviewer 13, Finisher 1, Orchestrator 5. Visible cards: ADR Chief Architect Review v0.1.11 (no installs yet), ADR Security Review v0.1.10 (1 repo), ADR Template Compliance Review v0.1.10 (11 repos), BDD Test Engineer v0.1.25 (9 repos), Bug Hunter v0.1.28 (5 repos), C4 Diagram Generator v0.1.21 (11 repos), Change Classification Assistant v0.1.7 (4 repos), Daily Documentation Updater v0.1.21 (8 repos). **Published:** the control-plane product screen. The repo counts here are lower than on still 09 (Bug Hunter 5 here, 44 there); the demo instance and the slide may count different estates, and the talk does not say.

## 16 · 18:55 · Control plane: deploy
- File: `16-18m55-control-plane-deploy.png` · [18:55](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1135s)
- Same screen, scrolled: PR Security Review v0.4.9 (20 repos, POPULAR), PR Sous Chef v0.5.3 (16 repos, CONFIGURABLE, Configure (14)), PR Test Quality Sentinel v0.4.9 (12 repos), Release Detailer v0.1.18 (2 repos, Blocked / Unavailable), Repo Assist v0.1.36 (12 repos), Security Audit v0.3.22 (16 repos), Semgrep Vulnerability Fixer v0.2.8 (11 repos), Snyk Vulnerability Fixer v0.2.7 (13 repos, Subscribed), Unit Test Engineer v0.1.24 (5 repos). Left panel "Deploy — Add 1", "+ ADDING Snyk Vulnerability Fixer". **Not published:** still 15 shows the same screen.

## 17 · 19:02 · Control plane: gh aw deploy
- File: `17-19m02-control-plane-gh-aw-deploy-terminal.png` · [19:02](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1142s)
- Terminal "gh aw deploy — DigitalInnovation/universe-demo": `$ gh aw deploy --repo DigitalInnovation/universe-demo`; "Deploy 1p79wcd7bt7164lc started…"; "Creating branch gh-aw-ctrl-plane/deploy-1p79wcd7bt7164lc… ✓"; "+ Added Snyk Vulnerability Fixer"; "+ Add agentics-maintenance.yml (sha256:7c9c6a95) (closes expired issues from `expires:` workflows)"; "+ Add shared workflow file: mns-build-validation.md (sha256:34747b0e) (referenced by `imports:` in deployed workflows)"; same for mns-github-auth.md (sha256:411df798) and mns-model-coding.md (sha256:0859de5c). **Not published:** the narration (19:02) lists what the pull request carries; the file names are recorded on the source page.

## 18 · 19:55 · Where are we now?
- File: `18-19m55-where-are-we-now.png` · [19:55](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1195s)
- Eyebrow "SCALE · AGENTIC WORKFLOWS". REPOSITORIES **223+** with agentic workflows deployed; DEPLOYMENTS **1,083+** agentic workflow installations; ISSUES RAISED **3,825** workflow-raised issues across the estate; ISSUES CLOSED **2,297** of those issues already closed; **2,050+** pull requests opened from workflow-driven work; **1,087+** agent review findings including **708** high / critical. "Creating work. Challenging risk. At scale." Fully built state (the bottom row appears at 19:55). **Published:** the narration rounds every figure ("over 200", "over 1000", "nearly 4000", "over 2000", "1087 comments with over 700 high and critical").

## 19 · 20:37 · Beyond code.
- File: `19-20m37-beyond-code.png` · [20:37](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1237s)
- Eyebrow "WHAT'S NEXT · THE WHOLE AI SDLC". PRODUCT, Ideas to specifications → ARCHITECT, Cross-repo dependencies and design → DELIVERY, Requirements to Jira stories → CODE (highlighted), Stories to code. Today. → OPERATIONS, Incident to root cause, tests and fixes. "Same safe foundation: sandbox · read-only permissions · safe outputs · firewall · threat detection" (the speaker covers part of "outputs"). **Published:** the stages and the five safety controls are not spoken.

## 20 · 20:45 · Stop fixing repositories.
- File: `20-20m45-stop-fixing-repositories.png` · [20:45](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1245s)
- "Stop fixing repositories. Build a factory. Fix the organiSation. Govern centrally. Measure across the estate. Turn one-off fixes into organisation-wide change." (the speaker covers the first letters of the last three lines). **Not published:** the closing line is spoken at 20:40.

## 21 · 21:35 · Lower-third, Paul Snider
- File: `21-21m35-lower-third-paul-snider.png` · [21:35](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1295s)
- "Paul Snider / CTO, PROVATION / FORTIV" (the last letter of Fortive is cut off). The transcript renders "Paul Schneider" and "probation". **Not published:** name only.

## 22 · 22:37 · We needed an enterprise path for autonomous AI.
- File: `22-22m37-enterprise-path-for-autonomous-ai.png` · [22:37](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1357s)
- Eyebrow "FEBRUARY 2026". "Autonomous systems showed us what was possible." Secure · Trusted · Governed. Card: "GitHub Agentic Workflows: A path built on tools, identity and controls we already trusted." **Not published:** narrated at 21:52–22:39.

## 23 · 22:55 · Dad first. Engineer second.
- File: `23-22m55-dad-first-engineer-second.png` · [22:55](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1375s)
- Eyebrow "20+ YEARS IN HEALTHCARE TECHNOLOGY". "In healthcare, those worlds collide." IMPORTANT (Patient care), REGULATED (Rules and obligations), TRUSTED (Evidence to ship); "SPEED MATTERS. QUALITY + TRUST DETERMINES WHAT CAN SHIP." Two family photos. Read from the overview sheet. **Not published:** personal photos; narrated.

## 24 · 23:25 · Every era made a piece faster.
- File: `24-23m25-every-era-made-a-piece-faster.png` · [23:25](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1405s)
- Eyebrow "FOUR DECADES OF PRODUCTIVITY PROMISES". "Every era made a piece faster. The bottleneck moved." WEB, Distribution → AGILE, Feedback → CLOUD, Provisioning → MOBILE, Reach → DEVOPS, Deployment → AI, Code. Bar: "PULL REQUESTS WAIT · REVIEWS WAIT · CONTEXT MOVES · EVIDENCE IS REQUIRED" (the speaker covers "REQ", legible on the close-up at 23:35). "If AI only makes coding faster, we just move the constraint again." **Published:** the narration names web and mobile only; the slide gives six eras and four waiting points.

## 25 · 24:05 · Let AI do the dishes.
- File: `25-24m05-let-ai-do-the-dishes.png` · [24:05](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1445s)
- "Everyone likes to cook. No one likes to do the dishes. Let AI do the dishes. AUTOMATE THE TOIL AROUND ENGINEERS. KEEP THE JUDGMENT WITH PEOPLE." **Not published:** spoken word for word.

## 26 · 24:27 · Evidence by design
- File: `26-24m27-the-process-should-produce-the-evidence.png` · [24:27](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1467s)
- Eyebrow "EVIDENCE BY DESIGN". "The process should produce the evidence." Six coloured columns: Requirements (Acceptance criteria), Design (Decisions), Implementation (Traceability), Testing (Results), Security (Review), Approval (Human decision). "Evidence isn't collected after the work. It's produced by the work." (partly hidden by the speaker). Only a wide shot from the back of the hall; the small print is at the limit of legibility. **Not published:** too small to read at 1280 px; the reading is recorded on the source page.

## 27 · 25:05 · Reach we have. Impact we multiply.
- File: `27-25m05-reach-we-have-impact-we-multiply.png` · [25:05](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1505s)
- Eyebrow "PROVATION". **3,300+** hospitals & health systems; **50,000+** healthcare professionals; **75%** top U.S. GI hospitals. "We compete at global scale. We need leverage. → For us, that meant building a factory." **Published:** corrects the transcript's "75% of the GE hospitals" to GI (gastrointestinal) hospitals.

## 28 · 25:35 · We didn't start with an agent factory.
- File: `28-25m35-we-didnt-start-with-an-agent-factory.png` · [25:35](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1535s)
- Eyebrow "FROM DEVELOPER PRODUCTIVITY TO SYSTEM AUTOMATION". **Developer harness**: MCPs · Skills · Agents · Context; APPROVED · SECURE · TRUSTED → (gh-aw, GitHub Actions) → **Agent factory**: Same harness. Same controls. Now automated. Footer: "[L]IFT WHAT ALREADY WORKS. DON'T CREATE A PARALLEL AI STACK." **Published:** the harness-lift idea in one picture; the narration's "M.c.p.s." is MCPs.

## 29 · 26:17 · Six ways in. One governed path.
- File: `29-26m17-six-ways-in-one-governed-path.png` · [26:17](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1577s)
- Eyebrow "THE AGENT FACTORY". Six entry points: TICKET, BUGS, TESTS, SECURITY, TRANSCRIPTIONS, SRE AGENT → SDLC AUTOMATION: TRIAGE → REQUIREMENTS → DESIGN → PLAN → QA → COPILOT → AUTOMATED PR LOOP: CODE → SECURITY → TEST → REVIEW. Footer: "AGENTS RUN THE PROCESS. HUMANS OWN THE DECISION." **Published:** Provation's architecture; the footer line is not spoken.

## 30 · 27:37 · A human approves. Copilot builds.
- File: `30-27m37-a-human-approves-copilot-builds.png` · [27:37](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1657s)
- Eyebrow "GITHUB ISSUE #1342 · THE AGENT FACTORY". "plan-ready hands a fully researched issue to Copilot." Screenshot of the issue: github-actions added the label plan-ready on Mar 19; "Snider, Paul (paul-contoso)" comment "For Copilot: You have been assigned to implement this issue." with instructions (read all comments, follow the Phase 4 Implementation Plan exactly, change only server/, client/, shared/, never modify .github/, AGENTS.md or root *.md files, include `Closes #1342`, add .test.tsx unit tests using Vitest). Phase bar: 1 Triage, 2 Requirements, 3 Architecture, 4 Plan, 5 Tests, 6 Handoff. Small print read at full resolution; parts hidden by the speaker. **Not published:** small text; narrated at 27:28–27:44.

## 31 · 28:21 · An agent asks for fixes. Another agent plans them.
- File: `31-28m21-an-agent-asks-for-fixes.png` · [28:21](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1701s)
- Eyebrow "GITHUB PULL REQUEST #1350 · THE REVIEW LOOP". "Findings turn into actionable changes, file by file." github-actions bot comment (Mar 20): "@copilot This PR has code review feedback. Please: 1. Read each review thread on this PR. 2. Push fix commits that address the actionable feedback. 3. Reply to each review thread explaining what you changed. 4. Mark each review thread as resolved after addressing it." Then "Addressing Copilot Review … Actionable Changes" listing files in Bookings/Server/src/…. Phase bar: 1 Intake, 2 Review, 3 Fix (active), 4 Reverify, 5 CI, 6 [hidden]. **Not published:** small text; narrated.

## 32 · 28:45 · Nothing merges itself
- File: `32-28m45-nothing-merges-itself.png` · [28:45](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1725s)
- Eyebrow "GITHUB PULL REQUEST #1350 · THE REVIEW LOOP". "All checks pass. Merging stays blocked until humans approve." Screenshot: "@copilot review"; "Review required: At least 2 approving reviews are required by reviewers with write access."; "1 pending review"; "All checks have passed: 5 skipped, 13 successful checks"; "Merging is blocked: At least 2 approving reviews are required by reviewers with write access. At least 1 approving review is required by reviewers with write access."; an unticked "Merge without waiting for requirements to be met (bypass rules)". Phase bar: 1 Intake, 2 Review, 3 Fix, 4 Reverify, 5 CI, 6 […ate, hidden; probably Gate]. **Published:** the narration says "the final human review gate"; the screenshot shows the gate is a branch rule requiring two human approvals.

## 33 · 28:55 · This is not a demo.
- File: `33-28m55-this-is-not-a-demo.png` · [28:55](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1735s)
- Eyebrow "PROVATION". 71 AI AGENTS; 32 TRIGGER WORKFLOWS; 6 ENTRY POINTS. "One governed process. → From a developer harness to an operating capability." **Not published:** spoken word for word at 28:52–29:06.

## 34 · 29:35 · The economics changed.
- File: `34-29m35-the-economics-changed.png` · [29:35](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1775s)
- Eyebrow "AUTONOMY CREATES NEW OPERATING RESPONSIBILITIES". USAGE-BASED BILLING: Every autonomous action had a visible cost. WE NEEDED TO UNDERSTAND: What runs? How often? Which model? What value? SO WE STOPPED: A factory should be controlled and observable. "We turned it off to understand it." **Not published:** narrated at 29:24–29:54; the four questions are recorded on the source page.

## 35 · 29:55 · We made the factory observable.
- File: `35-29m55-we-made-the-factory-observable.png` · [29:55](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1795s)
- Eyebrow "OPERATING THE FACTORY". INSTRUMENT, OpenTelemetry; UNDERSTAND, Workflow by workflow; OPTIMIZE, Model, context, frequency; OPERATE, Go / no-go decisions → **~90%** Lower AI pipeline operating cost. THE BIGGER WIN: "We understood the factory. Cost, quality and value became architectural feedback." Cut from the wider shot at 29:55, where the speaker does not cover the OPTIMIZE box (he does in the medium shot at 30:05). At 29:53 the figure is still counting up ("~89%"). **Published:** the four-step operating loop; the cost figure is spoken.

## 36 · 30:45 · Capacity became customer value.
- File: `36-30m45-capacity-became-customer-value.png` · [30:45](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1845s)
- Eyebrow "CUSTOMER-FOCUSED INNOVATION". GLOBAL, New regions; MARKETS, New applications; EXPERIENCES, New workflows; AI, New modalities → **2.5X** more customer value delivered than last year (the end of "year" is hidden by the speaker, legible on the close-up at 31:05). **Not published:** narrated at 30:43–30:59.

## 37 · 31:21 · The Factory Mindset.
- File: `37-31m21-the-factory-mindset-takeaways.png` · [31:21](https://www.youtube.com/watch?v=TYhsC-S-Fx0&t=1881s)
- Eyebrow "IF YOU'RE THINKING ABOUT BUILDING ONE". START WITH TRUST: Use what you already trust. AUTOMATE YOUR PROCESS: Make standard work executable. LIFT YOUR HARNESS: Turn developer tools into automated workflows. INSTRUMENT BEFORE YOU SCALE: Know cost, quality, and value. Footer: "TURN TOIL INTO PROCESS. TURN PROCESS INTO CODE." **Published:** the four takeaways in the speaker's own condensed wording; the spoken version (31:16–31:48) numbers them inconsistently ("One… Second… Last").
