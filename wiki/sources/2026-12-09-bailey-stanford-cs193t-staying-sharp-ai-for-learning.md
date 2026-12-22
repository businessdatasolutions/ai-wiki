---
type: source
kind: video
title: "Staying Sharp: How to Use AI for Learning | Stanford CS193T Lecture 8 with Cynthia Bailey"
author: ["Stanford Online"]
publisher: "Stanford Online — CS193T: Thinking with AI (Stanford University), lecture 8, taught by Cynthia Bailey, Senior Lecturer in Computer Science; recorded 17 November 2026"
url: "https://www.youtube.com/watch?v=RMt6D0oxBDg"
date_recorded: 2026-11-17
date_published: 2026-12-09
date_ingested: 2026-12-22
length: "~1:00:17 (transcript 473 lines, human-curated captions; no chapters)"
raw: "../../raw/videos/staying-sharp-how-to-use-ai-for-learning-stanford-cs193t-lecture-8-with-cynthia-bailey.md"
tags: [stanford-online, cs193t, thinking-with-ai, cynthia-bailey, ai-for-learning, learning-science, blooms-taxonomy, herbert-simon, transfer, productive-struggle, expectation-failure, personal-trainer-metaphor, course-design, assessment, ai-dependency-log, no-delegation-zones, novice-vs-expert, skill-atrophy, ai-disclosure, disclosure-norms, reciprocity, model-cards, system-prompts, higher-education]
dynamic_capabilities:
  - digital-transforming/improving-digital-maturity
  - strategic-renewal/organizational-culture
relationships:
  - type: supports
    target: 2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer
    via: "both name productive struggle as what AI use must not remove: Forsgren & Macvean for engineering teams (protected learning time, re-implementation, walkthroughs), Bailey for students (AI use should make you work harder and struggle more)"
    confidence: 0.65
  - type: supports
    target: 2026-06-16-mollick-simon-sinek-ai-skills-experience-edge
    via: "learning is effortful and AI shortcuts let people think they are learning when they are not: Mollick's effort-versus-results point, Bailey's gap between understanding a provided solution and being able to apply it"
    confidence: 0.65
  - type: supports
    target: 2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai
    via: "how you delegate decides what you learn: Lakhani's self-automators learn least and he advises learning foundations by hand first; Bailey's 'do this assignment for me' role erases learning, and the same AI use carries more risk for a novice than for an expert"
    confidence: 0.6
  - type: supports
    target: 2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce
    via: "zones where AI is not used, to keep judgment and skills from eroding: Goel's AI-free zones and code of conduct at firm level, Bailey's self-chosen no-delegation zones and AI dependency log at individual level"
    confidence: 0.6
  - type: supports
    target: 2026-06-10-anicich-brouwers-why-employees-arent-transparent-ai-usage
    via: "disclosure carries a reputational cost that shared norms and templates lower: Anicich & Brouwers trace hiding to trust and recommend lightweight templates; Bailey argues one-off disclosure 'calls more attention to you' and asks communities to build standard formats"
    confidence: 0.6
  - type: supports
    target: 2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai
    via: "learners misjudge their own learning: Mollick cites a Harvard experiment in which students in active learning scored higher but thought they had learned less; Bailey's practice-exam example of mistaking the understand level for the apply level"
    confidence: 0.6
  - type: supports
    target: 2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic
    via: "experienced practitioners losing the practice that built their skills: the report's employees 'increasingly removed from the object-level work that originally built their skills', Bailey's industry contacts who forgot how to write routine code after a year of AI coding"
    confidence: 0.55
---

# Bailey (Stanford CS193T): staying sharp, how to use AI for learning

> Is your use of AI helping you learn, or quietly replacing the learning? In this Stanford CS193T: Thinking with AI lecture, Cynthia Bailey covers how to use AI for learning in a way that serves your long-term interests. She surveys the roles AI can play, from concept explainer and practice-question generator to grader and accessibility aid, and argues that good AI use should make you work harder and struggle more, like a good personal trainer. She then introduces learning science concepts, including Bloom's Taxonomy, transfer, productive struggle, and expectation failure, and shows how to prompt AI to challenge you. The lecture closes with keeping an AI dependency log, defining your own no-delegation zones, preserving your voice, and the disclosure norms that keep communities honest about AI use.
>
> Cynthia Bailey is a Senior Lecturer in the Computer Science Department at Stanford University. In 2023-2024, she served as an AI Policy Fellow in the United States Senate through the American Association for the Advancement of Science (AAAS). Her scholarship focuses on computer science education, AI/machine learning, and the social impacts of technology. …
>
> Recorded November 17, 2026, in CS193T: Thinking with AI, a Stanford University course taught by Cynthia Bailey.

## TL;DR

A one-hour lecture on [[Stanford Online]], recorded 17 November 2026 and published 9 December. **Cynthia Bailey**, a Stanford computer science lecturer whose research is in computing education, teaches the eighth session of *CS193T: Thinking with AI* to undergraduates from many disciplines. She speaks mostly to students, partly to faculty, and her own field is the learning sciences. Five points:

1. **A rule that runs against habit.** *"To maximize your learning, your use of AI should make you spend more time on the same task, work harder, and struggle more than you would have otherwise"* (5:31). Her model is a good personal trainer, who gets you to exercise more often and push harder, not less.
2. **The trap is in the responsible-looking uses.** Asking AI for practice exams with solutions feels like a pro-learning use, but reading a solution sits at Bloom's *understand* level, not *apply*. Writing your own practice exam used to force analysis, evaluation and creation, invisibly. Neither students nor faculty had noticed that the old exam system did this work, so nobody redesigned for it.
3. **Learning science, in five terms.** Herb Simon (learning comes only from what the student does and thinks), Bloom's taxonomy, transfer, productive struggle and expectation failure, each with a way to prompt AI that keeps it working for you.
4. **Choose what to keep, and track it.** Define your goals and the skills they need, set *no-delegation zones*, and keep an **AI dependency log** to review which skills may be atrophying. The same use carries different risk for a novice than for an expert, and even experts report forgetting after a year.
5. **Disclose, specifically and as a community.** Name the model and version, the nature of the use, ethical issues, your responsibility and how you reviewed the work: *"more like a nutrition label than just the Hester Prynne scarlet letter A"* (54:54). One-off disclosure singles people out, so communities need shared norms, and faculty and AI vendors owe the same transparency they ask for.

## Roles AI can play, and the personal-trainer rule

She starts from the role she excludes: paste in the assignment and ask AI to do it, *"really a role of erasing learning"* (1:21). Her sketch of well-intentioned roles (1:58–3:44): an unofficial grader before submission, a feedback generator, a copy editor, a practice-question generator, a brainstorming partner, a debate sparring partner, a search engine and source finder (*"figuring out the landscape of the existing literature"* is one of a newcomer's biggest learning curves), a concept explainer, which surveys of Stanford students show many use, and an accessibility aid. A student adds a stair-step: heavy AI help on the first instructor practice exam, less on the second, none on the third (4:31–5:15).

Late in the lecture she adds roles that produce work rather than support it (a complete first draft for human revision, prose from an outline, slides from an outline) and asks students to rate every role from *always fine* to *never acceptable*, separately for novices and experts (48:49–49:38). She gives no ratings of her own.

## Learning science, in five terms

- **Herb Simon.** *"Learning results from what the student does and thinks, and only from what the student does and thinks. The teacher can advance learning only by influencing what the student does to learn"* (8:25–8:36). Watching an instructor solve problems *"does nothing unless it spurs you to take action."*
- **Bloom's taxonomy** (1956, revised 2001): remember, understand, apply, analyze, evaluate, create. Knowing a topic means knowing it at a level. *"It is very, very easy for learners to believe that they have reached a higher level on Bloom's taxonomy than they actually have"* (11:21). Reading a practice-exam solution and thinking *"I totally understand that solution"* is the understand level; the exam needs apply (11:40–12:31).
- **Transfer**: applying a concept in a context that looks different, which she uses as part of the definition of expertise (27:35–28:49). Prompt: ask AI for many examples of the same skill in more and more different surface contexts, then for a mix where you must work out which skill applies.
- **Productive struggle**: time that feels wasted but is when the brain is physically changing. *"Be mindful that your use of AI does not circumvent productive struggle"* (31:34); *"don't rob yourself of that time"* (32:10).
- **Expectation failure**: the jolt of being confidently wrong, *"just the right amount of shame,"* which primes the brain to learn; panic and fear inhibit it (32:15–33:56). Prompt: *"challenge you with questions that you will be surprised that you get wrong and then figure out where you went wrong"* (33:56).

## What the old assessments did invisibly

Her worked case is an exam in a course with no practice exam (14:10–19:54). Preparing forced students to analyse all the material, judge the instructor's priorities, write their own practice questions and evaluate their own answers: the top of Bloom's taxonomy. With AI, *"here are all the lecture slides. Make me 3 practice exams and solutions"* restricts the student to understand and apply. The student acted responsibly; the instructor blames *"students these days"*; and neither knew what the exam had been doing, because *"all that happens off the books and invisibly."* Essays are the same: producing the artifact no longer proves the reading (13:44–14:10).

Her prescriptions split by side (20:10–25:47):

- **Faculty**: *"reflect on the real and mostly unstated contracts and norms of the past"* (20:31), connect each activity to its learning goal, tell students why, adapt, and earn the trust needed to ask students to do things the harder way.
- **Students**: *"The artifact was never the thing that had any value"* (23:56). She has thousands of copies of the Breakout game she assigns; she wants the thinking, not the code. Look past the instructions to their purpose, design study around the Bloom's level the task targets, and ask instructors what an assignment is for.

Students' own suggestions, read from a live poll (26:19–27:18): co-create AI policies, teach appropriate use instead of zero-AI rules, go back to written tests and oral exams, show how assignments map to industry skills, and give students approved prompts that make the AI take *"more of a Socratic role."*

## Prompts that make you work harder

Her examples (34:28–37:48): *"Here's my draft … What are the weakest parts? Do not suggest fixes. Just tell me which parts need my attention"*; *"interview me on this topic and push until you find the limits of where I no longer know what I'm talking about"*; suggest five sources missing from my bibliography; the ten toughest questions for a fellowship interview, as a role-play; anticipate ten criticisms from a notoriously strict committee member; and fifteen extra readings for a seminar *"if the instructor were doing this as a semester instead of a quarter."* She credits a guest speaker, Markus Covert, who used AI on a few paragraphs of a paper and found it took far longer.

## Goals, no-delegation zones and the dependency log

**Human context still matters.** In her interviews with AI superusers in software engineering, where agents write and review all the code, managers still see some engineers who are *"many times faster, more effective, more high-quality output than others"* (38:55). Her reading: *"the context that the human brings to the tool still matters, even in these AI-maximalist workplaces"* (39:14).

**Decide which skills you need** (39:36–42:33). Talk to people whose careers you want; keep the skills they still rely on; let others go. An engineer may let AI make slide decks; someone heading into design should make their own every day. Draw personal red lines too: a former student's AI-maximalist list of agents included *"Entertain my friends in group chats."* These are her **no-delegation zones**.

**The AI dependency log** (42:43–45:21), borrowed loosely from project management's dependency tracking: a lightweight record of what you use AI for, reviewed periodically. The questions: which existing skills may be atrophying, which needed skills are not developing, which Bloom's levels you are not reaching, and whether use has become overreliance. If logging is too much work, have the AI summarise your chat history.

**Same use, different risk** (45:23–48:36). Students see hypocrisy when faculty use AI for tasks students are told to do by hand. Her case: she and a first-time learner each log five uses of [[Claude Code]] in a week for the same type of code she has written hundreds or thousands of times and taught to more than 10,000 students. *"Responsible use of AI is a moving target that changes as your experience level changes"* (47:26). Experts are not immune: friends and former students in industry, *"after a whole year of using AI to code, … do have a moment of like, oh, I actually kind of forgot how to do that"* (48:19). The risk differs by degree.

## Disclosure: a nutrition label, not a scarlet letter

Her guideline: *"If transparency about your AI use would upset the people you interact with, it's probably not a good idea to use AI for that thing, whether you're disclosing or not"* (50:57). She discloses her one AI-generated slide image, made with [[Google]]'s Nano Banana 2.1.

**What to disclose** (52:03–54:54), with replicability as the standard: the model and version; the nature of the use (copyediting, or the whole text, or the analysis and charts); ethical considerations, for example when an LLM judges sentiment in research data; an affirmation of the author's responsibility; and the steps taken to review the work. Her example statement, from a disclosure-guidance website she shows but does not name: *"During the preparation of this work, the authors used ChatGPT-4 CoPilot in order to copyedit the manuscript. After using these tools, the authors reviewed and edited the content as needed."*

**Why it has to be a community norm** (55:03–56:57). Without forms, formats and expectations, *"doing it one-off yourself really calls more attention to you,"* which is *"inherently shaming and silencing."* Standard disclosure *"puts everyone on a level playing field."* Whatever one thinks of AI use, *"silence about AI use is never healthy"* (55:55). She extends this to journalism and to political ads that use generated images.

**Reciprocity** (56:57–59:53). *"If faculty want students to cite AI use in their work, we should be willing to label use of AI in our course materials"* (57:19), even where the rules rationally differ for experts and learners. AI companies owe users more: [[Anthropic]] publishes its Claude system prompts and most vendors do not; **model cards**, proposed by Margaret Mitchell and Timnit Gebru when they worked on responsible AI at Google, would disclose training data, algorithm, copyright provenance, bias benchmarks across race, gender, culture and geography, and intended or prohibited uses.

## Dynamic-capabilities reading

- **`digital-transforming/improving-digital-maturity`**: building AI capability in people without hollowing out the skills it depends on. The dependency log, no-delegation zones and the novice-versus-expert distinction are a learner-level method for **identifying digital workforce maturity**, and the faculty prescriptions redesign training so that **leveraging digital knowledge** does not replace acquiring it.
- **`strategic-renewal/organizational-culture`**: disclosure as a shared norm with standard formats and reciprocity between those with more and less power, and course contracts made explicit, a culture change she asks every academic community to make.

## How it connects

- [[concepts/ai-deskilling|ai-deskilling]] — a learner-side method against atrophy (the dependency log, no-delegation zones), a second-hand report that experts forget too, and the claim that risk scales with inexperience.
- [[concepts/durable-skills|durable-skills]] — choosing which skills to keep based on the careers you want, and the superusers whose output still differs many times over with the same tools.
- [[concepts/ai-knowledge-hiding|ai-knowledge-hiding]] — a third reason people hide AI use, next to low trust and rank-order pay: without a shared norm, the person who discloses stands out.
- [[concepts/responsible-ai|responsible-ai]] — model cards and published system prompts as vendor transparency, and specific disclosure as author responsibility.

## Related in this wiki

- [[2026-04-21-forsgren-macvean-build-core-skills-thrive-ai-era-developer|Forsgren & Macvean (Google I/O 2026)]] — productive struggle as an engineering-leadership practice; Bailey states it for students.
- [[2026-06-16-mollick-simon-sinek-ai-skills-experience-edge|Mollick on A Bit of Optimism]] — *lifting mental weights*: AI shortcuts that let people think they are learning.
- [[2026-12-21-mollick-econtalk-bittersweet-lesson-of-ai|Mollick on EconTalk]] — students in active learning learn more and think they learned less. Roberts quotes Mollick's line *"cheaters are ultimately cheating themselves"* and challenges it (universities certify more than they teach); Bailey's *"the artifact was never the thing that had any value"* is the teacher's version of Mollick's line.
- [[2026-10-30-lakhani-silicon-valley-girl-people-most-at-risk-from-ai|Lakhani on Silicon Valley Girl]] — self-automators learn least; do the first integrals by hand.
- [[2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce|Goel (BCG, The So What)]] — distributed de-skilling and AI-free zones, the organisational counterpart of no-delegation zones.
- [[2026-06-10-anicich-brouwers-why-employees-arent-transparent-ai-usage|Anicich & Brouwers (HBR)]] — why employees hide their AI use, and templates that make disclosure cheaper.
- [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Wilmers et al. (The Anthropic Institute)]] — inside an AI-intensive firm, employees *"increasingly removed from the object-level work that originally built their skills."*
- [[2026-05-06-mit-ocw-future-of-mit-open-education|MIT OCW panel]] — the audience question *"how do you decide how much AI is enough?"* went unanswered there; Bailey's rule and dependency log are one learner-side answer.

## What was actually ingested

The whole lecture (1:00:17, `length_seconds: 3617`) from the transcript panel, 473 lines, which carries the human-written English CC track (punctuated, with *[INAUDIBLE]* markers for student contributions). The video has no chapters; section headings above follow the lecture's own order. No ASR corrections were needed beyond normal punctuation; quotes are verbatim.

The lecture refers to earlier sessions without explaining them: an *"elephant goldfish kind of model"* of agent-written and agent-reviewed code, LLM-as-judge, and Anthropic's published system prompts. The disclosure-guidance website she recommends is shown on screen and not named.

**Stills: optional; a targeted search would add a little.** The lecture is slide-led (*"this little brainstorm sketch of different possible roles"* at 1:33, *"on the next slide no-delegation zones"* at 42:33, *"this example we have here"* at 54:13, *"this website at this link"* at 54:30), but Bailey reads nearly all her slide text aloud, including Bloom's levels and the dependency-log questions. What only the screen has: the layout of the roles sketch, the rating scale for roles at 48:49, the students' poll answers at 26:19, and the name of the disclosure-guidance website at 54:30. A `search_stills.py` query for the disclosure example and its source would recover the one missing reference. No stills were extracted: the stills scripts need a Gemini credential, and none is configured on this machine (checked 2026-12-22).

## Linked entities and concepts

- [[Stanford Online]] — channel and publisher. Updated in this ingest.
- [[Anthropic]] — praised for publishing its system prompts.
- [[Claude Code]] — her example of the same tool carrying different risk for novice and expert.
- [[Google]] — Nano Banana 2.1 made her one AI-generated slide image; model cards originated with researchers there.
- [[concepts/ai-deskilling|ai-deskilling]], [[concepts/durable-skills|durable-skills]], [[concepts/ai-knowledge-hiding|ai-knowledge-hiding]], [[concepts/responsible-ai|responsible-ai]] — updated in this ingest.
- [[concepts/dynamic-capabilities|dynamic-capabilities]] — the two cells tagged above.

**Dangling** (single-source mention, deferred): Cynthia Bailey, CS193T: Thinking with AI, Herbert Simon, Benjamin Bloom, Markus Covert, Margaret Mitchell, Timnit Gebru.

## Scope and reliability

A lecture, not a study. The learning-science concepts are established, and Bailey teaches them as such without citing the research behind each claim; the brain-chemistry account of expectation failure is a simplification. Her evidence on AI is observation: surveys of Stanford students she mentions but does not report, her own interviews with software engineers, and second-hand reports from friends in industry about forgetting how to code. The audience is Stanford undergraduates, and some advice assumes a university's course structure. She declares her interest twice: what faculty should do is *"a little bit self-interested in that I am one."*
