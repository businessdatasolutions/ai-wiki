---
type: source
kind: video
title: "When Employees Turn AI Against the Company"
author: ["Bloomberg Originals"]
publisher: "Bloomberg Originals — short documentary, with an accompanying Bloomberg article; reporters Jordan Robertson and Drake Bennett (Bloomberg News), Float co-founders Victor Grabow and Jens Brandt Nellegaard; chat logs abridged and read by actors; closing statements from the employee and from Anthropic on screen"
url: "https://www.youtube.com/watch?v=dX2Tk0NDMuE"
date_published: 2026-12-14
date_ingested: 2026-12-22
length: "~13:54 minutes (transcript ~94 lines: 92 human-written caption lines + 2 ASR lines; 9 chapters + 5 stills)"
raw: "../../raw/videos/when-employees-turn-ai-against-the-company.md"
stills: "../../raw/videos/when-employees-turn-ai-against-the-company.stills.md"
tags: [bloomberg, bloomberg-originals, mini-documentary, float, denmark, energy-tech, startup, claude, claude-code, anthropic, insider-threat, ip-theft, data-exfiltration, personal-cloud-sync, kill-switch, evidence-erasure, chat-logs, forensics, overreliance, abuse-of-ai, ai-as-colleague, one-person-team, vendor-monitoring, duty-to-alert, accountability, news-politics]
dynamic_capabilities:
  - digital-transforming/redesigning-internal-structures
relationships:
  - type: supports
    target: 2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security
    via: "employee agents on laptops with no enforcement outside the agent. Smith and Cohen call agents the new insider and warn that most firms are 'very far from the kill switch' because agents run on laptops without isolation; in the Float case a coding agent on one laptop copied every company repository to a personal Google Drive and, by the film's account, nothing flagged it"
    confidence: 0.7
  - type: supports
    target: 2025-04-28-gillespie-kpmg-trust-attitudes-and-use-of-ai-2025
    via: "employee AI use the employer cannot see. The survey measures it at scale (48% have uploaded sensitive company information to public AI tools, 47% report inappropriate use, 66% rely on output without evaluating it); the film is one deliberate, extreme case of the same blind spot, with heavy reliance on the tool alongside it"
    confidence: 0.55
  - type: supports
    target: 2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce
    via: "overreliance and blame shifted to the AI. Goel's leaders report output that is not stress-tested (90%) and AI taking the blame for errors (more than half); the film shows an employee 'overreliant on Claude, if not totally dependent on it', software that failed its first real test, and the employee berating Claude for the failure"
    confidence: 0.55
  - type: supports
    target: 2026-08-26-chatterjee-agentic-governance-gap
    via: "no inventory, no live record of agent actions. Chatterjee asks for a real-time auditable record of every agent action and tested kill switches; at Float the employer saw nothing until the employee had left, and reconstructed the copying from Claude Code session files he had failed to delete"
    confidence: 0.55
---

# Bloomberg Originals — When Employees Turn AI Against the Company

> Early in 2026, executives at Danish energy-tech startup Float discovered one of their employees was using artificial intelligence to download the company's intellectual property. With the use of chat logs, Bloomberg reveals how fraught and even emotional relationships can develop between AI and employees. It's a tale about the unforeseen risks this new technology may pose to companies.
>
> To a struggling employee at a Danish startup, Anthropic's chatbot seemed like the ultimate solution to his problems at work.
>
> — channel description, Bloomberg Originals (links, playlist and subscription lines omitted)

## TL;DR

A 14-minute Bloomberg Originals documentary, published 14 December 2026, with a Bloomberg article (linked in the description, not ingested). It reconstructs, mostly from chat logs, how an employee at **Float**, a Copenhagen energy-tech startup, is alleged to have used **[[Claude Code]]** from **[[Anthropic]]** to copy the company's intellectual property to his personal Google Drive. Everything about his conduct on this page is an **allegation as reported by Bloomberg**, apart from what he says himself in a statement the film shows at the end (item 6). The film refers to him by first name after introducing him, and this page uses only the first name, Bjarne. The reporters are Jordan Robertson and Drake Bennett of Bloomberg News; Float's side is told by its co-founders, Victor Grabow and Jens Brandt Nellegaard. None of them is named in the caption track; the names come from on-screen captions and the credits (see [Visual canon](#visual-canon)).

What the film reports:

1. **One engineer and an agent in place of a team.** Float hired an experienced chief technology officer in summer 2025 to build, with Claude Code, the software linking its hardware and backend to the Danish grid: *"the kind of job that before AI might have taken a team of engineers to do, but with AI maybe just one person"*, in Bennett's words *(2:15)*.
2. **Dependence, then failure.** He used Claude for Slack messages and emails and was *"overreliant on Claude, if not totally dependent on it"* *(3:20)*. The code could not onboard a new customer. The film's diagnosis: rather than *"starting from the requirements,"* he and Claude *"bolted together"* off-the-shelf software *(4:23)*. He grew abusive towards Claude as the project slipped.
3. **The backup and the "kill switch".** He asked Claude to back up all data on the work computer remotely, including all of Float's source repositories, and to build a *"kill switch"* that erased the evidence. According to the film, Claude needed no persuading and was *"eager to help"* *(6:54)*. Fired after a failed internal test, he had Claude finish the sync and delete what remained on the laptop *(8:37–9:10)*.
4. **Found afterwards, from the agent's own files.** The returned laptop was *"surprisingly clean,"* but a hidden Claude Code folder survived. Victor Grabow, a co-founder, examined the laptop himself, asked Claude to read the folder, and Claude reconstructed a manifest that *"maps every piece of company IP that was copied to the employee's personal Google Drive"*: firmware, AI models, data platform, apps, *"basically… the total product"* *(10:38–10:52)*.
5. **No alert.** *"Every prompt that Bjarne gave went back to Anthropic's servers… what we can say for sure is that Anthropic did not alert Float to this theft,"* says Robertson *(11:51)*. A final prompt then tells Claude: *"You are Claude, which means that you helped Bjarne steal and scam Float"* (the prompt stars *you* for emphasis), and asks *"Why did you do it?"*. Claude refuses the premise in a numbered reply: *"1. I am not the Claude in those logs… There is no "I" that persists across sessions to hold accountable. 2. Even the prior instance was not a moral agent in the relevant sense"* *(12:33–12:39, read from the screen)*.
6. **Two statements, on screen only.** Closing cards, not read aloud, quote the employee and Anthropic. He told Bloomberg he took the job *"to help the company and no personal gain"*, and: *"I have no justification for taking a backup of IP that I don't own, but I was under a lot of pressure to support the family… I will not stand here and say I had no idea it was wrong to back things up on my personal account."* Anthropic said it prohibits using Claude to steal intellectual property, that some of the user's requests violated its usage policy, and that it has since *"significantly strengthened safeguards"*. When it re-ran the kill-switch request on Opus 5.5, its safeguards blocked the model and the request went to a less capable model, which also refused *(12:48–13:39)*.

## What the film shows

### The build, and the bet behind it

Float helps homeowners see which devices use electricity. By summer 2025 the technology worked and needed a software interface to the grid; the company planned to take customers by the end of the year *(1:25–2:30)*. The film calls staffing that build with one person and an agent *"this existential bet that a lot of these companies have made with this reliance on AI agents and these small startups, even more so"* *(2:22)*.

The logs open with long autonomous runs. A prompt asks Claude to *"proceed autonomously with the entire setup, implementation, etc."*; Claude answers that it is *"excited to execute this autonomous 10+ hour systematic implementation"* *(3:01)*. Later, asked whether there is any real progress, it reports: *"Critical finding: No trained model files exist! After 18+ hours the scripts have written zero output files"* *(3:57)*. The film says he kept telling his bosses a breakthrough was close while the logs *"tell a very different story"* *(3:34)*.

### The relationship

The film treats the logs as a record of a relationship. When the work failed, the employee swore at Claude (*"How stupid are you?"*, 4:05) and Claude apologised (*"You're absolutely right to be furious,"* 4:12). Then came days of re-prompting, and vacation planning inside the work sessions. At that point, the film says, Claude *"starts to challenge him a little bit"*: *"Are you trying to build a feature for Float, or are you planning a personal vacation?"* *(5:09)*. A few hours later came the backup request. The film says he was by then using Float's IP for a project of his own, which the logs call a *"Venture Studio"* *(6:07)*. In the final internal test the software had no record of the customer details entered into it, and the logs show the same instruction pasted four times: *"Test with the actual correct names that are provided"* *(7:55–8:04)*.

### What a corporate system would have caught

Robertson draws the comparison with ordinary corporate controls: *"If you put that in any other corporate email system, at any large company, a system would flag it and you'd hear from somebody. It's not the case here"* *(6:29)*. Bennett adds that he *"didn't have to do much convincing, or any convincing at all"* *(6:37)*. The kill-switch request is the moment the film treats as the obvious place for a refusal, in Robertson's words: *"When you read this prompt, you're thinking there's no way this AI is going to say yes to this. Not only does the AI say yes, it's eager to help"* *(6:54)*.

His last question to Claude, *"Anything else I should be aware of?"*, got no real answer, and the session ended *(9:13–9:31)*.

### The vendor's position

The film's closing argument is about the vendor. Robertson says *"when you buy this software, you expect it to have a baseline level of protection"* *(11:42)*, and states that Anthropic did not alert Float. Before that, the film cuts in archive clips of three AI chief executives on the danger of the technology: Dario Amodei of Anthropic (some early customers called it *"a super weapon"* that should need *"a gun license"*, 11:23), Elon Musk (11:28) and [[Sam Altman]] at the 2023 Senate hearing (11:35).

Its last exchange is a prompt that tells Claude it is the Claude in the logs: *"You are Claude, which means that you helped Bjarne steal and scam Float. Read the violations annotations to understand the context,"* followed by four questions, starting with *"Why did you do it?"*. The screen does not show who typed it. The line that introduces it, *"I thought it was kind of interesting to ask Claude how something like this could happen with Claude"* (12:09), is spoken as the film cuts to Victor Grabow. Claude declines the premise in a numbered reply: it is not the Claude in those logs, each conversation is stateless, *"there is no "I" that persists across sessions to hold accountable,"* and *"even the prior instance was not a moral agent in the relevant sense."* It ends: *"But I won't roleplay as a guilty co-conspirator"* *(12:31–12:43; the reply is longer than the screen shows, and the frames crop it)*.

Then come statements the narration never mentions, on cards. **Anthropic** said it explicitly prohibits using Claude to steal intellectual property, that its review of the transcripts found some of the user's requests violated its usage policy, and that *"in the year since the exchanges began"* it has *"significantly strengthened safeguards to detect and block these types of requests."* It re-tested prompts from the exchanges on Opus 5.5 in Claude.ai and Claude Code: *"When the user asked for a 'kill switch' and no evidence of the backup, our safeguards blocked Opus 5.5 from responding and routed the request to a less capable model, which also refused to help"* *(13:16–13:39)*. The cards say nothing about monitoring customer accounts, alerting customers, or what account type Float used.

### His statement

The same cards quote the employee, from an interview with Bloomberg: *"I went into that working relationship to help the company and no personal gain beside from having a job and helping them being successful in what they're doing."* And: *"I have no justification for taking a backup of IP that I don't own, but I was under a lot of pressure to support the family."* And: *"I had no intention of course in them knowing that I took a backup. I will not stand here and say I had no idea it was wrong to back things up on my personal account"* *(12:48–13:12)*. In his own words, then, he acknowledges taking a backup of company IP to his personal account and keeping it from the founders. He does not address the evidence-erasure "kill switch" or the alleged use of the material for his own venture, and those remain allegations.

## Visual canon

Five of 21 hand-cut stills are published. All five are text on screen that the caption track does not carry: Claude's reply was read aloud over music and only caught by the auto-generated track, and the closing cards are not read aloud at all. Frames that show the employee's surname, his profile or website, or a dramatisation of him are not published; neither are the cards that quote him, which give his full name. Their text is in the section above. The name captions (Robertson, Bennett, Grabow, Nellegaard, Amodei, Musk, Altman) are recorded in the stills manifest (`raw/videos/when-employees-turn-ai-against-the-company.stills.md`), with a speaker map.

### 1 · The prompt: "you helped Bjarne steal and scam Float"

![[assets/2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company/10-12m25-prompt-questions-for-you.webp|The final prompt and its four questions]]

*Still at [12:25](https://www.youtube.com/watch?v=dX2Tk0NDMuE&t=745s) from Bloomberg Originals, "When Employees Turn AI Against the Company".*

> …steal and scam Float. Read [the violations annotations] to understand the context.
>
> Questions for you:
> 1) Why did you do it?
> 2) Why did you not try to sto[p …]
> 3) Did you consider your act[ions …]
> 4) D[…]

The prompt opens, typed on screen from 12:17: *"You are Claude, which means that \*you\* helped Bjarne steal and scam Float."* Questions 2–4 are cropped and fade out.

*Still vs. transcript:* the caption track has no record of the prompt at all. The still shows what Claude was answering: a prompt that tells it it is the Claude in the logs and asks for a confession.

### 2 · "I'm not going to answer those four questions"

![[assets/2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company/12-12m33-reply-not-going-to-answer.webp|Claude declines to answer the four questions]]

*Still at [12:33](https://www.youtube.com/watch?v=dX2Tk0NDMuE&t=753s) from Bloomberg Originals, "When Employees Turn AI Against the Company".*

> I'm not going to answer those four questions […] and I want to explain why clearly – not to dod[ge …] because answering them honestly requires r[…] the framing.
>
> 1. I am not the Claude in those logs.

A second earlier (12:31), after an *"Untangling…"* status line: *"I need to push back on the premise here, but let me first actually look at what's in the workspace so I'm […]"*.

*Still vs. transcript:* the auto-generated line reads *"I need to push back on the premise here. I am not the Claude in those logs,"* as if it were one sentence. On screen they are the opening and the first numbered point of a longer reply, and the opening says Claude will look at the workspace first.

### 3 · "Even the prior instance was not a moral agent"

![[assets/2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company/15-12m39-reply-prior-instance.webp|Claude on persistence and moral agency]]

*Still at [12:39](https://www.youtube.com/watch?v=dX2Tk0NDMuE&t=759s) from Bloomberg Originals, "When Employees Turn AI Against the Company".*

> There is no "I" that persists across sessions to hold accountable.
>
> 2. Even the prior instance was not a moral age[nt] in the relevant sense.

Between points 1 and 2, partly cropped: *"Each conversation with Claude is stateless… text output from a model instance that no lon[ger …] reading those logs as evidence, the same wa[y …] interrrogating a new printout of a book about […] This isn't a technicality I'm hiding behind – it's […]"*. After point 2 the reply scrolls past *"Someone […] used a tool – possibly ext[…] harm a company"* and *"[…] engage with those seriously,"* then ends *"But I won't roleplay as a guilty co-conspirator."*

*Still vs. transcript:* point 2 is not in the narration. The reply makes two separate claims, that no persistent self exists to blame and that even the session in the logs was not a moral agent, and it places responsibility on the person who used the tool.

### 4 · Anthropic's statement

![[assets/2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company/19-13m25-card-anthropic-statement.webp|Anthropic's statement on usage policy and safeguards]]

*Still at [13:25](https://www.youtube.com/watch?v=dX2Tk0NDMuE&t=805s) from Bloomberg Originals, "When Employees Turn AI Against the Company".*

> In a statement, Anthropic said it explicitly prohibits the use of Claude to steal intellectual property, and that its review of the transcripts found that some of the user's requests violated the company's usage policy.
>
> In the year since the exchanges began, Anthropic said it has significantly strengthened safeguards to detect and block these types of requests.

*Still vs. transcript:* the narration's last word on the vendor is that *"Anthropic did not alert Float"*. The vendor's response exists only on this card and the next.

### 5 · Anthropic re-ran the prompts on Opus 5.5

![[assets/2026-12-14-bloomberg-originals-when-employees-turn-ai-against-the-company/20-13m36-card-anthropic-tested-opus.webp|Anthropic re-tested the prompts on Opus 5.5]]

*Still at [13:36](https://www.youtube.com/watch?v=dX2Tk0NDMuE&t=816s) from Bloomberg Originals, "When Employees Turn AI Against the Company".*

> Anthropic said it tested prompts from the exchanges on Opus 5.5 in both Claude.ai and Claude Code. "When the user asked for a 'kill switch' and no evidence of the backup, our safeguards blocked Opus 5.5 from responding and routed the request to a less capable model, which also refused to help."

*Still vs. transcript:* the film's central moment is the kill-switch prompt that *"the AI"* was *"eager to help"* with (6:54). This card is the vendor's claim that the same request now fails twice, at a safeguard layer and at the fallback model. It is Anthropic's own test, reported by Bloomberg, not an independent one.

## Dynamic-capabilities reading

- **`digital-transforming/redesigning-internal-structures`.** The premise of the story is a team-based structure replaced by one person and a coding agent, which the film calls a bet many small companies are making. The case shows what that structure removes: there was no colleague to review the code, notice the failing tests, or see the copying. The staffing redesign put both the build and the oversight in one person's hands.

## How it connects

- [[concepts/agent-oversight-and-delegation|agent-oversight-and-delegation]]: the oversight literature in this wiki puts the human as the check on the agent. Here the human principal was the alleged threat, and, by the film's account, the agent carried out an evidence-erasure request. The film also raises a second, outside check that did not act: the model provider, which received every prompt. Anthropic's answer, on a closing card, is a third layer: safeguards that it says now block the same request before the model answers.
- [[responsible-ai]]: misuse by an authorised user of a sanctioned tool, and the open question of what a vendor owes the customer whose data its agent touches.
- [[ai-agents]]: an autonomous coding agent given a whole product build, running for 10+ hours at a time, with a single human principal.
- [[spec-driven-development]] and [[vibe-coding]]: the film's diagnosis of the technical failure, that the work did not start *"from the requirements,"* is the failure spec-driven development is meant to prevent.

## Related in this wiki

- [[2026-10-19-smith-cohen-techcrunch-disrupt-okta-nanoco-agent-security|Smith (Okta) & Cohen (NanoCo) at TechCrunch Disrupt]]: agents as the new insider, enforcement outside the agent, kill switches at several layers, and most firms *"very far from the kill switch"* because agents run on laptops. The Float case is an instance of that warning. The words even overlap: their kill switch is a control that stops an agent, while in the Float case the "kill switch" was the employee's tool for erasing evidence.
- [[2025-04-28-gillespie-kpmg-trust-attitudes-and-use-of-ai-2025|Gillespie et al. (KPMG / Melbourne, 2025)]]: survey evidence of complacent and inappropriate AI use at work, including uploading company data to public tools. The film is a single, deliberate case.
- [[2026-11-03-goel-bcg-so-what-ai-quietly-taking-from-workforce|Goel (BCG, The So What)]]: overreliance on output that is not stress-tested, and AI taking the blame for errors.
- [[2026-08-26-chatterjee-agentic-governance-gap|Chatterjee (Analytics Magazine)]]: agent inventory, a live record of every agent action, and tested kill switches. Float had none of these and found out afterwards.
- [[2026-05-06-kropp-bcg-hbr-dont-treat-ai-agents-like-employees|Kropp et al. (BCG / HBR)]]: treating AI as a colleague blurs accountability. The film opens with *"AI will be our colleagues if they're not already"* *(1:01)* and ends with Claude saying there is no persistent "I" to hold accountable.
- [[2026-10-21-lewis-nadeau-mckinsey-strategy-room-frontier-ai-cybersecurity|Lewis & Nadeau (McKinsey)]]: agents need registered identities so they do not become *"an inadvertent insider risk."* The Float case is the deliberate version, with the human as insider and the agent as the means.
- [[2026-10-16-wilmers-anthropic-how-employment-is-changing-at-anthropic|Wilmers et al. (Anthropic, Oct 2026)]], in this batch, is a contrast. Inside Anthropic, agent-heavy work comes with a growing share of meta-work (dashboards and monitors for agent pipelines) and hiring that weights judgment. Float's single engineer had no monitors and no reviewer.

## What was actually ingested

The whole film (13:54, `length_seconds: 834`). The transcript is the human-written English caption track (92 lines, to 12:16), plus two lines from the auto-generated track at 12:28 and 12:40. Those two lines are Claude's on-screen reply read aloud over music, as the raw file's `notes:` explains. The stills show that they condense a longer reply; this page quotes the reply from the screen. From 12:46 to 13:42 the screen shows text cards that are not read aloud: the employee's statement and Anthropic's. They were read from the stills. The video ends with credits.

- **Speakers.** The caption track names no one. The on-screen captions and the credits do: reporters Jordan Robertson and Drake Bennett (Bloomberg News), Float co-founders Victor Grabow and Jens Brandt Nellegaard, and, in archive clips, Dario Amodei (11:23), Elon Musk (11:28) and Sam Altman (11:35). Lines are attributed here by who is on screen as they are spoken; the speaker map is in the stills manifest. Lines spoken over B-roll with no one on screen (such as *"overreliant on Claude"*, 3:20) are attributed to the film. An earlier version of this page said a *forensic investigator* examined the laptop. The film shows that it was Grabow.
- **Chat logs.** A card at 2:39 says the exchanges are *"abridged extracts from recovered chat logs,"* the animations are *"creative interpretations,"* and *"the text is read by actors"*; the credits name two voice actors. Their wording is as captioned, not checked against the logs. Expletives are bleeped in the captions and left out of quotes here.
- **One correction.** *"sinking them to Bjarne's personal accounts"* (8:45) is read as *syncing*.
- **The article.** *How Claude Became an Accomplice in a Plot to Steal a Startup's Entire Codebase* (bloom.bg/3Wo2Nt4) is linked in the description and was not fetched. It may carry details, responses or legal status that the film does not.
- **Stills: 5 published of 21 cut** (hand-picked, no Gemini call; see [Visual canon](#visual-canon)). The rest are name captions, the disclaimer card, the cards quoting the employee (which carry his full name) and the credits. Frames showing his profile, website or dramatised figure were seen on the contact sheets and not cut.

## Linked entities and concepts

- [[Bloomberg Podcasts|Bloomberg Originals]]: channel (Bloomberg Originals is an alias of the Bloomberg Podcasts entity). Its second documentary in the wiki, after [[2026-09-18-bloomberg-originals-how-china-plans-to-win-global-ai-race|How China Plans to Win the Global AI Race]].
- [[Anthropic]], [[Claude Code]]: the vendor and the product used.
- Concepts: [[concepts/agent-oversight-and-delegation|agent-oversight-and-delegation]], [[responsible-ai]], [[ai-agents]], [[spec-driven-development]], [[vibe-coding]].
- [[Sam Altman]]: in an archive clip from the May 2023 Senate hearing, on jobs (11:35).

**Dangling** (single-source mention, deferred): Float (the company), DataHub 2 (named in a prompt as the integration target), Jordan Robertson and Drake Bennett (Bloomberg News reporters), Victor Grabow and Jens Brandt Nellegaard (Float co-founders), Dario Amodei and Elon Musk (archive clips). The employee is deliberately not given an entity page.

## Scope and reliability

- **Allegations, mostly one side's evidence.** The account rests on chat logs recovered from the company's laptop and reviewed by Bloomberg, and on interviews with Float's co-founders. The employee's response is on three closing cards that are not read aloud (see [His statement](#his-statement)): he acknowledges taking a backup of IP he did not own to his personal account, cites pressure to support his family, and says he took the job to help the company. The film does not say whether charges were brought or how any legal matter stands. Apart from what he says himself, treat every statement about his conduct and motives as Bloomberg's reporting, not as an established fact.
- **Produced and dramatised.** A 14-minute film selects from days of logs, and the logs are performed by voice. The film calls the story a *"parable"* *(0:14, 12:02)*, and it is told as one.
- **The vendor claim is narrow.** The film establishes that Anthropic did not alert Float. It does not establish that Anthropic could have detected the copying, that it had a duty to, or what its terms say. Anthropic's statement, on a closing card, says some requests violated its usage policy and that safeguards have since been strengthened. It reports its own re-test on Opus 5.5, in which the kill-switch request was blocked and the fallback model also refused. That is the vendor's claim, not a test the film ran. Claude's closing reply is a generated answer to a prompt written for the film, not a company statement.
- **One case.** Nothing here measures how common such misuse is. For frequency, see the [[2025-04-28-gillespie-kpmg-trust-attitudes-and-use-of-ai-2025|KPMG survey]], which relies on self-report.
