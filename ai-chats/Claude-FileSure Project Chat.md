# Prompt design for delegating a project to an AI

**Created:** 12/29/2026 9:36:08  
**Updated:** 12/31/2026 14:52:39  
**Exported:** 12/31/2026 20:16:31  
**Link:** [https://claude.ai/chat/384b7dec-8e26-3ada-98ff-a7a3b0276752](https://claude.ai/chat/384b7dec-8e26-3ada-98ff-a7a3b0276752)  

## User:

> 12/29/2026 9:36:09

> File: companies.csv

```text
[FileSure](https://careers.filesure.in/)
Careers
[1](https://careers.filesure.in/project)
The project
[2](https://careers.filesure.in/project/send)
Send your work
Send it by
Thursday, 31 December at 11:59 pm India time
2 days left
Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Thursday, 31 December at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
```

This is the assignment I have to do ...ur job is to provide the smartest solution of this soo I can send to another ai to do the job ur job is to fill all the holes another less capable ai can't see also don't assume anything ask me if their is something that confused you in one iteration...as I will be sending ur next and to an AI not make sure u include everything that needed to do this project

## Assistant:

> 12/29/2026 9:37:43

> Reviewing the reasoning settled on the recruiter-style process and the honesty caveat, so the next step is the questions
>
> - Reviewing the reasoning settled on the recruiter-style process and the honesty caveat, so the next step is the questions
> - **Done**

First I'll check what's actually in your file and on FileSure's pages, so I only ask you things I can't find out myself.

> Profiling the CSV for duplicates and near-matches.
>
> - Read guidance for inspecting uploaded files
> - Inspect the uploaded file on disk
> - Profiling the CSV for duplicates and near-matches.
> - **Done**

The file on disk is the real 600-company CSV. I'll profile it properly, because the traps another AI would miss are in the data.

> Ran command
>
> - Profile every column of the CSV
> - **Done**

The data has a big trap: 600 companies but only 424 different names. Digging into that now.

> Checking how search should handle misspellings and variant spellings.
>
> - Analyse duplicate names, near-twins and company numbers
> - Checking how search should handle misspellings and variant spellings.
> - **Done**

Now I'll check FileSure's task pages and site for requirements or design cues your pasted text might not include.

> Planning a staged brief with checks and questions.
>
> - [https://careers.filesure.in/project](https://careers.filesure.in/project)
> - [https://careers.filesure.in/project/send](https://careers.filesure.in/project/send)
> - FileSure filesure.in company search MCA records India
> - [Careers at FileSure (filesure.in)](https://careers.filesure.in/)
> - Summarizing the internship details.
> - [AI Builder Internship | FileSure Careers (filesure.in)](https://careers.filesure.in/jobs/ai-builder-internship)
> - [FileSure - Instant Access to Indian Company Compliance and Business Profiles (filesure.in)](https://www.filesure.in)
> - Checking the questions for the builder.
> - Recheck old-name collisions after normalising suffixes
> - Planning a staged brief with checks and questions.
> - **Done**

I read your CSV and FileSure's public pages. I have a few questions before I write the brief for your other AI.

**Traps in the data that a weaker AI could easily miss**

- There are 600 companies but only 424 different names, and some names belong to 5 companies. Results must show the company number, date, capital and old name.
- 90 companies have an old name, and 53 of those are also another company's current name. Current-name matches should come first, and old-name matches should say "Formerly".
- Old names often say "Pvt Ltd" where current names say "Private Limited". Search must treat them as the same.
- People may type "Vasundhara" for "Vasundhra" or "Arohan" for "Aarohan". Search needs to handle these.

**One warning:** you must send every AI chat, **including this one**, and AI steering is 35 of 100 points. Pasting one giant brief would show very little steering. I'll split it into stages, where you test and make choices between them. That also prepares you for the video and live round.

**Questions**

1. Which AI will build it: Claude Code, Cursor, ChatGPT, Claude.ai or something else?
2. What code do you understand: HTML/CSS/JavaScript, React, Python, or very little? *If very little, I'll keep it to plain JavaScript with no framework.*
3. What computer do you use, is Node.js installed, and do you have a GitHub account? *My default for hosting is GitHub Pages.*
4. Have you already started the project or asked any other AI about it? Those chats must be sent too.
5. I couldn't open the "The project" and "Send your work" pages. Is there anything on them that isn't in the text you gave me? Please paste it.
6. Should the page look like filesure.in or have its own style? *My default is close to FileSure. A screenshot of their site would help, since I only read its text and haven't seen its colours.*
7. How many hours can you give this before Thursday 11:59 pm, including the video?

You can answer briefly by number, or say "default" where I gave one. My next message will then be the full brief, covering search rules, screen states, phone layout, test cases, deployment and the submission checklist.

---

**Sources:**

- [yourstory.com](https://yourstory.com/companies/filesure)
- [MCA Master Data: Company Search, ROC Records & Usage Guide](https://razorpay.com/rize/blogs/mca-master-data-company-search-roc-records-guide/)
- [MCA Master Data: Company Search, ROC Records & Usage Guide](https://razorpay.com/rize/blogs/?p=1143)
- [MCA Company Search: How to Verify Company Information Online in Minutes](https://tallysolutions.com/business-guides/mca-company/)
- [Nyayassist Launches Nyaymca To Simplify Company Research, MCA Monitoring For Legal & Corporate Professionals](https://menafn.com/1112023369/Nyayassist-Launches-Nyaymca-To-Simplify-Company-Research-MCA-Monitoring-For-Legal-Corporate-Professionals)
- [What is MCA Company Search and How to Use It](https://tallysolutions.com/business-guides/what-is-mca-company-search-and-how-to-use-it)
- [MCA Company Search: Everything MSMEs Need To Know](https://tallysolutions.com/gst/mca-company-search)
- [MCA Master Data & Company Search: How to find information on Indian businesses](https://www.globaldatabase.com/mca-master-data-company-search-how-to-find-information-on-indian-businesses)
- [www.registrationwala.com](https://www.registrationwala.com/company/fullysecure-marketing-india-limited/U74999UP2016PLC084245)
- [Welcome Guest](https://www.mca.gov.in/MinistryV2/view+public+document.html)
- [What is CIN Search: How to Find and Decode Your Corporate Identification Number](https://tallysolutions.com/business-guides/cin-search-find-and-decode-corporate-identification-number)
- [MCA Master Data: Company Search, ROC Records & Usage Guide](https://prod-rize-internal.razorpay.com/rize/blogs/mca-master-data-company-search-roc-records-guide)
- [perfios.ai](https://perfios.ai/?p=67980)
- [# India Government Data API (`lentic_clockss/india-data-search`) Actor](https://apify.com/lentic_clockss/india-data-search.md)
- [India Plans to Simplify FDI Paperwork by Reusing Company Data to Reduce Compliance Burden](https://www.siliconindia.com/news/general/india-plans-to-simplify-fdi-paperwork-by-reusing-company-data-to-reduce-compliance-burden-nid-243615-cid-1.html)

## User:

> 12/29/2026 9:43:36

Which AI will build it: Claude Code, Cursor, ChatGPT, Claude.ai or something else?
Chatgpt will be the one ...I have to plan in it 

What code do you understand: HTML/CSS/JavaScript, React, Python, or very little? If very little, I'll keep it to plain JavaScript with no framework.
Html css react 

What computer do you use, is Node.js installed, and do you have a GitHub account? My default for hosting is GitHub Pages.
Yes node js is their and I do have git account 
https://github.com/Yash0sys

Have you already started the project or asked any other AI about it? Those chats must be sent too.
No this is the first chat 

I couldn't open the "The project" and "Send your work" pages. Is there anything on them that isn't in the text you gave me? Please paste it.
Their is no work it's just the website txt that I have copied 

Should the page look like filesure.in or have its own style?   
Give more thoughts in artitecture or functionality thing ur work is to act like a senior dev making the roadmap to a junior dev who can do the work after getting a roadmap and small homes or making decisions that he might lack u have to fill 

My default is close to FileSure. A screenshot of their site would help, since I only read its text and haven't seen its colours.
How many hours can you give this before Thursday 11:59 pm, including the video?

## Assistant:

> 12/29/2026 9:46:59

> Planning the phone and laptop layouts.
>
> - Planning the phone and laptop layouts.
> - **Done**

I'll first test the search rules on your 600 companies, so the roadmap only contains rules and test cases that really work.

> Checking the expected ranking and filter outcomes for test queries.
>
> - Read guidance for writing a doc
> - Prototype the search rules and run test queries
> - Checking the expected ranking and filter outcomes for test queries.
> - **Done**

The rules mostly work. The test exposed a couple of gaps (a typo inside "Private Limited", and word combinations that don't exist), so I'm fixing and rechecking those.

> Writing the test results for the name-matching tiers.
>
> - Verify the fixes and the exact test-case results
> - Writing the test results for the name-matching tiers.
> - **Done**

The rules now behave as intended on your data. Writing the roadmap as a doc you can hand to ChatGPT.

> Writing the final reply.
>
> - Batch
> - Deciding whether to leave a comment on the document.
> - Artifact
> - Artifact
> - Writing the final reply.
> - **Done**

Your roadmap is ready. Download it from the doc (or copy it all) and give it to ChatGPT along with `companies.csv`.

I tested the search rules on your CSV with a throwaway script, so the test cases are real results. The code ChatGPT writes still has to pass them.

I made these assumptions where you didn't answer or left it to me:

- **Time:** about 8 hours including the video, with a list of what to cut if you have less.
- **Look:** close to FileSure. I haven't seen their colours, so attach a screenshot of filesure.in if you can.
- **Hosting:** GitHub Pages, in a new repo called `filesure-company-search`.

Read sections 4 and 6 yourself before you start, and change anything you disagree with. Those are the choices you'll have to explain in the video and the live round.

## User:

> 12/29/2026 10:00:30

Worked for 1m 49s

I have reviewed the complete 10-page PDF and independently inspected the uploaded `companies.csv`. I will use these as the baseline for the project.

The roadmap is detailed and substantially better than a generic implementation plan. However, I found a few things that need resolving before we write code. I will not silently modify Claude's decisions.

### 1\. Verification of Claude's roadmap

CSV facts verified

I independently checked the following:

| Roadmap claim                                        | My verification |
| ---------------------------------------------------- | --------------- |
| 600 records                                          | Correct         |
| 7 columns                                            | Correct         |
| 424 distinct company names                           | Correct         |
| Maximum 5 companies sharing a name                   | Correct         |
| 90 populated old names                               | Correct         |
| 53 old-name/current-name overlaps                    | Correct         |
| 10 states                                            | Correct         |
| 4 statuses and their counts                          | Correct         |
| 21-character company numbers                         | Correct         |
| Last 6 digits unique                                 | Correct         |
| Minimum difference between two numbers: 6 characters | Correct         |
| 506 Private Limited, 94 Limited                      | Correct         |

I also verified that the dataset has only 40 distinct normalized words across current and historical names, consistent with the proposed small search index.

I found no discrepancy in these stated dataset facts.

### 2\. My independent review: issues that need attention

I am separating genuine omissions from areas where Claude's explanation needs more precision.

### Issue 1 — CSV download is missing

Must resolve

The original FileSure assignment explicitly requires:

> Download the company list (CSV).

However, Claude's roadmap does not include CSV export in its architecture, component structure, build stages or test cases.

This is a missing requirement.

We need to add:

* An export button.

* CSV generation.

* Correct preservation of all seven original columns.

* Proper CSV escaping.

* Handling of zero matching records.

* A clear definition of which records get exported.

### Issue 2 — Search algorithm needs a precise matching strategy

Clarification needed

Claude's search rules are detailed, but one important implementation detail is missing.

Suppose the user searches:

`devgiri chemicals`

The company name contains:

* Devgiri

* Chemicals

* Private

* Limited

The algorithm says every non-filler query word must match a different company-name word.

We must decide how the implementation assigns words when multiple possible matches exist.

I recommend maximum-score distinct-word matching rather than a simple greedy matching algorithm. Otherwise, an early word could consume the best candidate for a later word.

This is particularly important for reordered words and spelling mistakes.

### Issue 3 — Private Limited versus Limited ranking

The roadmap says `private` and `limited` are filler words.

But it also says that matching the company type adds 0.05 to the score.

Consider:

`Manthan Logistics Limited`

The expected result is the public company:

`U10105KL2018PLC137675`

The ranking implementation must distinguish a public company ending in `Limited` from a private company ending in `Private Limited`.

Simply removing both suffix words without preserving their meaning would lose this distinction.

My proposed interpretation is:

* `Private Limited` indicates private.

* `Limited` without `Private` indicates public.

* Preserve this information for the type bonus even though suffixes are excluded from ordinary word matching.

This needs to be explicit in the implementation.

### Issue 4 — Partial matches need a precise threshold

Claude says:

> Show companies matching at least half of the words.

For example, `agro foods` should produce partial matches.

We need to define rounding for odd numbers of words.

My recommendation is:

\\text{Minimum matches}=\\left\\lceil\\frac{n}{2}\\right\\rceil

For three meaningful words, at least two must match.

We should also rank partial results by the number of matched words before applying the normal tie-breakers.

### Issue 5 — Company number matching

The number-search strategy is sensible.

However, we should distinguish three different outcomes:

* Exact company number.

* Partial company number match.

* Approximate company number match.

The third must visibly say Closest match, never imply an exact identification.

There is also a test-case formatting ambiguity on PDF page 8: `u16488tg 1997 ptc 100685, or 100685` appears to describe two alternative inputs. We should treat them as separate tests unless Claude's original implementation intended otherwise.

### Issue 6 — Highlighting historical names

When a company is found using its old name, the current registered name may not contain the searched words.

We should highlight the matching words in the historical-name field and display:

`Matched old name`

The current registered name must remain prominent.

This will make it clear why the result appeared.

### 3\. Decisions I will preserve

I am not going to keep changing the technology stack or architecture unnecessarily.

These decisions from Claude's Section 4 remain our baseline:

| Area       | Decision                |
| ---------- | ----------------------- |
| Frontend   | React + Vite            |
| Language   | JavaScript              |
| Styling    | Plain CSS               |
| Search     | Custom search module    |
| Backend    | None                    |
| Data       | CSV + PapaParse         |
| Results    | Cards                   |
| Filters    | Native select elements  |
| Testing    | Vitest                  |
| Hosting    | GitHub Pages            |
| Repository | filesure-company-search |
| Dark mode  | Not required            |

The architecture will follow the folder structure on PDF page 3.

The six implementation stages on pages 6–7 will be followed in order.

### 4\. How the Claude–ChatGPT review process will work

One limitation: I cannot directly observe another Claude conversation or make Claude monitor this ChatGPT session in the background.

The workable process is:

Yash provides the requirement

ChatGPT

Implements the approved stage

Claude

Independent review when you share the work

Yash shares both reviews

Code, test results and Claude's feedback

Independent verification

Check against the CSV, PDF and actual application behaviour

Yash approves changes before implementation

I will follow these rules:

* Never silently override Claude's decisions.

* Never introduce additional libraries without approval.

* Never invent company data or fields.

* Before modifying code, identify the files and explain the changes.

* Check generated code against the actual requirements and tests.

* Report disagreements with Claude and explain the technical reason.

* Stop after each implementation stage until you have tested it.

I will also maintain a genuine mistake-and-correction log for your eventual interview demonstration.

### 5\. Section 1 — First unresolved decision

Let's resolve the missing CSV-export requirement first.

How should the download button work?

A. Download all 600 companies

My recommendation

The CSV always contains the complete original company list, regardless of search query or selected filters.

B. Download filtered results

Only download companies currently matching the search and selected filters.

C. Support both

Provide separate choices for the complete company list and current search results.

A — All 600 companies

B — Current filtered results

C — Both options

Confirm decision

No implementation begins until the requirements and decisions are settled.
 This is the chatgpt msg ...clear things for ur junior dev

## Assistant:

> 12/29/2026 10:01:28

> Checking how the match ranks against the number fields.
>
> - Checking how the match ranks against the number fields.
> - **Done**

ChatGPT raised some fair points and one wrong one. Before answering, I'll test its matching and ranking concerns on your data.

> Adding the post-review changes to the document.
>
> - Test ChatGPT's matching concern and ranking edge cases
> - Adding the post-review changes to the document.
> - **Done**

Two of the concerns are confirmed, and the second test also showed a ranking mistake of mine. I'm adding the fixes to the roadmap.

> Reviewing the pairing tests and name-matching order.
>
> - Update
> - Reviewing the pairing tests and name-matching order.
> - Drafting a message
> - **Done**

Send that to ChatGPT, with a line of your own if you disagree with anything. It answers the A, B or C question: **none**.

- **Good example for your video:** ChatGPT turned a data download link into a required feature. Read the assignment's task list yourself so you can explain why it was wrong.
- **My mistake:** my ranking put the only exact old-name match for "devgiri chemicals limited" last. It's fixed in the new section 13 of the roadmap, and the other test cases I rechecked give the same results.

Planning is enough now, with the deadline on Thursday night. Start Stage 1, and bring me back in only if a test fails or you and ChatGPT disagree.

## User:

> 12/29/2026 13:36:29

Codex's response is good. I agree with its technical assessment, but there are a few points I want corrected before we proceed.

## **1. My independent verdict**

Architecture approved

| Area                          | My assessment          |
| ----------------------------- | ---------------------- |
| Understanding of requirements | Correct                |
| CSV inspection                | Correct                |
| Search architecture           | Good                   |
| Your revised ranking rules    | Correctly incorporated |
| Word matching                 | Correct approach       |
| Private/Public distinction    | Correct                |
| Partial matching              | Correct                |
| GitHub Pages deployment       | Correct plan           |
| Missing requirements          | One important issue    |

### **One disagreement: CSV export**

Your interpretation of the original assignment is incorrect.

The assignment says:

1. Use the supplied `companies.csv` as the input dataset.
2. Build a company search over that dataset.
3. Download the company list (CSV).

The third point explicitly requests a download feature. It does not refer to downloading the input dataset.

My recommendation is to include a simple **Download CSV** button that exports all 600 records. It is a relatively small feature and avoids deliberately losing functionality points.

I will not reverse your decision without approval.

### **Two smaller technical decisions**

Codex identified two details that need deterministic implementation. I will settle these without making you decide minor implementation details:

- Exact full-name comparison: case-insensitive, punctuation-normalized, and abbreviation-normalized (`Pvt Ltd` = `Private Limited`), but without fuzzy spelling correction.
- Final ranking tie: use company number alphabetically as the last deterministic tie-breaker.

## **2. What we do now**

Use Codex's existing workspace as the source of truth.

Do not mix it with the ZIP I previously generated. That could create conflicting project versions.

Send Codex this instruction:

Your audit is accepted.

Proceed with Stage 1 only.

Before making changes:

1. Inspect the existing workspace and git status.
2. Check package.json, the lockfile and existing project files.
3. Do not recreate or overwrite an existing working project.
4. Preserve the current architecture and approved decisions.

Use the existing package manager. If npm is unavailable and pnpm is already configured, use pnpm consistently.

Complete and verify:

- Vite React setup
- GitHub Pages base path
- Required scripts
- Initial responsive page
- Dependency installation
- Production build

For GitHub:

- Check whether gh CLI authentication is available.
- Check whether the public repository already exists.
- Do not claim that a repository was created or deployed unless verified.

If Git permissions, authentication or repository creation block you, explain the exact blocker.

Do not implement CSV loading, searching, filtering or other Stage 2 functionality.

Run the actual build and report its complete result.

Stop after Stage 1. Do not proceed to Stage 2.

## **3. One decision I need from you**

Should we reverse the earlier CSV-export decision?

**Yes — include CSV download.** Export all 600 original company records.

**No — keep my original decision.** No CSV download button, despite the scoring risk.

Confirm decision

**Important:** We will not start Stage 2 until Stage 1's actual build and deployment are verified.

this is the claude response tell me what should i do ?

## Assistant:

> 12/29/2026 13:36:51

> Checking the CSV requirement against the assignment text.
>
> - Checking the CSV requirement against the assignment text.
> - **Done**

Choose **No**, no CSV download button. Then send Codex that Stage 1 instruction with the lines below added.

**Why no:** the assignment lists four things under "It should". "Download the company list (CSV)" comes after them and links to `careers.filesure.in/public/data/companies.csv`, which is the data you build with. The "three points" in that response aren't how the assignment is written. You can check by opening your task page and seeing where the link goes.

The two smaller decisions are fine. The gap is that the instruction expects a verified deployment but never tells Codex to push or deploy. Add this under it:

```
No CSV export. "Download the company list (CSV)" is a link to the input data, not a page feature.

Use company number A to Z as the last tie-breaker.

Stage 1 includes going live. If authentication works: create the public repo filesure-company-search under Yash0sys if it doesn't exist, commit, push, deploy to the gh-pages branch, turn on GitHub Pages for that branch, and check the live link loads. If you can't do a step, give me the exact commands or clicks. Never ask me to paste a password or token into this chat.
```

Two things to watch:

- That response mentions a ZIP it generated. I haven't made one in this chat, so it came from another one. You have to submit every AI chat, including that one and your Codex history.
- Limit the cross-reviews now. Let Codex build, test each stage yourself, and ask a second AI only when something fails. With the deadline on Thursday night, working code matters more than another opinion.

## User:

> 12/29/2026 13:49:21

> File: PROJECT_SPEC_FILESURE.md

is this md correct? check it as this is the planfor my project i will be giving to codex

also i am pasting all the info about my project here "Skip to content
FileSure
Careers
1
The project
2
Send your work
Send it by
Thursday, 31 December at 11:59 pm India time
2 days left
Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Thursday, 31 December at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
Download the company list (CSV)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
Send my project
FileSure
Instant access to business intelligence

Careers
Open positions
Why FileSure
Write to us
FileSure
filesure.in
About
Meet our team
Legal
Hiring privacy
Terms
© 2026 FileSure India Private Limited. All rights reserved.
CIN: U62013MH2023PTC411571"

## Assistant:

> 12/29/2026 13:50:09

> Checking the uploaded spec's requirements again.
>
> - Checking the uploaded spec's requirements again.
> - **Done**

I'll read your spec and check it against the task text and your CSV.

> Checking how the spec requires chat exports.
>
> - Read the project spec
> - Read the middle part of the spec
> - Read the rest of the spec
> - Checking how the spec requires chat exports.
> - **Done**

The rules look close to the roadmap. Before giving a verdict, I'll rerun the spec's test table against your CSV.

> Ran command
>
> - Run the spec's test table against the CSV
> - **Done**

## User:

> 12/29/2026 14:56:58

Continue

## Assistant:

> 12/29/2026 14:57:20

> Checking the fixes to the spec file for the matching rules.
>
> - Checking the fixes to the spec file for the matching rules.
> - **Done**

The test table matches: every case I ran from it gave the expected result. The wording still has a few gaps Codex could trip on, so I'm fixing them in a copy of your file.

> Preparing the final verdict and next steps.
>
> - Apply the corrections to a copy of the spec
> - Presenting file(s)...
> - Preparing the final verdict and next steps.
> - **Done**

Your plan is mostly correct and ready for Codex once these fixes are in. I made them in a new copy of `PROJECT_SPEC_FILESURE.md`, so give Codex that one.

- **Hindi input:** "letters or digits" could keep Hindi letters, so the "use English letters" hint would never show. That wording came from my roadmap.
- **Exact names:** the spec could be read as allowing spelling changes in an "exact" match. It now allows only cleanup such as `Pvt Ltd` to `Private Limited`.
- **Missing test:** I added `devgiri chemicals limited`, which checks that an exact old name ranks first.
- **CSV note:** it said the assignment clearly asks for an export feature. In your first copy, that line is a link to the data file.
- **Small gaps:** I defined the order of input checks, how joined words are compared, and when "Show more" resets.
- **AI chats:** your Codex chats are required too, so check today how to export them.

To confirm the CSV point yourself, click "Download the company list (CSV)" on your task page. If it downloads your 600-company file, leave the export button out.

Now give Codex the file and tell it: **"Read the whole spec, then do Stage 1 only, including the live deployment. Stop when the link works."**

> File: [/mnt/user-data/outputs/PROJECT_SPEC_FILESURE.md](https://claude.ai/api/organizations/ef9e2d03-1497-4e75-ade9-46ac8d1af067/conversations/384b7dec-8e26-3ada-98ff-a7a3b0276752/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2FPROJECT_SPEC_FILESURE.md)

## User:

> 12/29/2026 14:59:23

````text
# Stage 2 read-only audit

## 1. Local commit verification

- `git cat-file -t 21e5516` returned `commit`.
- `git rev-parse 21e5516^` returned `71d1829bfd3f1982f0c0d3a0f4818f61946fedec`, the Stage 1 commit.
- `git log -1 --oneline` returned `21e5516 Complete stage 2 company records display`.
- The commit adds the CSV, loader, formatter, and two card components; it modifies `App.jsx` and `styles.css`. The diff contains only Stage 2 files and no lockfile changes.

## 2. Git status

`git status --short --branch` returned:
```text
## main...origin/main [ahead 1]
```

The working tree is clean. The commit is local and one commit ahead of `origin/main`; I did not push or deploy it. There is one `pnpm-lock.yaml` and no `package-lock.json`.

## 3. CSV integrity

The committed CSV has the expected seven headers, 600 parsed data rows, zero PapaParse errors, and 600 unique company numbers. I also confirmed 308 rows belong to repeated current-name groups; the code doesn’t deduplicate and uses each company number as the React key.



The loader keeps company numbers as strings (`dynamicTyping: false`). It returns parsed records in source order, and the result list maps that array in order.



**I could not perform the requested byte-for-byte comparison with the original supplied CSV:** the original file was not available in the workspace or accessible attachment files. The committed CSV and built copy have the same SHA-256:
```text
FAD7D590EC092E0FD3C67A2CD499B39F7E7A84906CFC5357FDE6277B1A572E09
```

So the build preserved the committed CSV, but that alone cannot prove the committed copy is byte-for-byte identical to the original.

## 4. Loader implementation

`loadCompanies.js` uses PapaParse with headers, skips empty lines, disables numeric conversion, and trims a possible BOM from the first header. It checks parse errors, all seven required columns, an empty dataset, and rows missing a company number or name.



The fetch URL is `${import.meta.env.BASE_URL}data/companies.csv`. Runtime verification resolved it to:
```text
/filesure-company-search/data/companies.csv
```

`App.jsx` shows a loading message; on load failure, it displays an error and Retry button. Retry increments state and runs the loader again; effect cleanup aborts the prior request.

## 5. Cards and formatting

Each card renders current name, literal status text, optional `Formerly:` text, state, incorporation date, paid-up capital, type, and company number with a Copy button. Empty old names don’t render a former-name line. No `dangerouslySetInnerHTML` is used.



Dates are formatted by splitting the `YYYY-MM-DD` string, avoiding timezone shifts. Capital formatting converts the source string for display without changing the stored record. Type is derived from the current name’s `Private Limited` suffix. CSS uses `overflow-wrap: anywhere` for names, details, and company numbers.



The result list maps every company and keys cards by `company_number`. No record is removed by name.

## 6. Source-to-card comparisons

SSR-rendered cards contained the expected source fields and formatted values:

| Company number          | Source name                                                           | Date shown  | Capital shown | Type    |
| ----------------------- | --------------------------------------------------------------------- | ----------- | ------------- | ------- |
| `U63241UP2023PTC100000` | Chandika Textiles Private Limited                                     | 22 Jul 2023 | ₹1.42 Cr      | Private |
| `U26441RJ1988PLC100137` | Bluepeak Infra India Limited                                          | 18 Mar 1988 | ₹15 lakh      | Public  |
| `U63583TN2003PTC100274` | Kaveriya Trading India Private Limited                                | 25 Nov 2003 | ₹1.02 Cr      | Private |
| `U91543WB1991PTC100411` | Quillon Agro India Private Limited; old name `Everline Foods Pvt Ltd` | 4 Oct 1991  | ₹4.74 Cr      | Private |

For each, the rendered card included the name, number, state, formatted date, capital, type, and status. The historical name appeared in the fourth card; empty old names were suppressed in the first three.

## 7. Scope review

No search module, fuzzy-search dependency, filters, URL state, or search ranking was introduced. There is no “Show more” control; the current list maps all 600 records. The authoritative specification assigns 20-card pagination and its integration to Stage 4.

## 8. Build and tests

The requested `pnpm run build` command exited **1** before running Vite. pnpm hit an `EPERM` error creating a project symlink in its AppData store.



I then ran the already-installed local Vite binary directly:
```text
node node_modules/vite/bin/vite.js build
```

It exited **0**: 36 modules transformed; production output included `dist/index.html`, CSS, JavaScript, and `dist/data/companies.csv`.



There are no test files in `src` yet. The configured Vitest command is present, but Stage 3 owns the search tests, so I did not run a test command or create tests for this audit.

## 9. GitHub Pages paths

The built HTML references JS and CSS under `/filesure-company-search/assets/`, matching `vite.config.js`’s base path. The loader resolved the CSV path under `/filesure-company-search/data/companies.csv`; `dist/data/companies.csv` exists and matches the committed CSV hash.

## 10. Audit findings

The implementation and committed dataset pass the Stage 2 checks available from the current workspace. Two checks remain limited: I could not compare the CSV against the original file, and the prescribed pnpm build command is blocked by the sandbox symlink permission error. The local Vite build succeeded as a fallback. I made no code changes, did not push or deploy, and did not begin Stage 3. "this is the reply now next step?
````

stage 1 and 2 done now moving to stage  3 "I’ve read the Stage 3 instructions. I’ll first verify the current branch, clean/dirty state, Stage 2 commit, and real CSV records. The implementation plan is limited to four files: `normalise.js` for canonical text/type handling, `match.js` for typo and word-pairing logic, `search.js` for indexing, modes, filtering, and deterministic ranking, and `search.test.js` for CSV-backed acceptance coverage. The matcher will enumerate distinct word assignments, compare current and historical names separately, keep type suffixes until exact/type checks are complete, and only then apply filler rules.
Ran commands
The Stage 2 commit and dataset are present, and the CSV has all 600 rows with unique company numbers. I’m now creating only the four planned `src/search` files. The partial matcher will use a bitmask dynamic program over candidate name words, which evaluates every distinct assignment while keeping repeated words distinct and the dataset-sized workload small." 

is everything working fine ? if not explain whats wrong and what to change soo i can give to chatgpt to change

## Assistant:

> 12/29/2026 14:59:59

> Weighing the recursion approach against the bitmask DP.
>
> - Weighing the recursion approach against the bitmask DP.
> - **Done**

I have your original CSV here, so I can check the one thing Codex couldn't, plus its four sample cards.

> Reviewing the partial matcher's approach and its tests.
>
> - Compare CSV hash, sample rows and company types
> - Reviewing the partial matcher's approach and its tests.
> - **Done**

Stage 2 is fine and the Stage 3 plan is sound, so nothing needs rewriting. Your committed CSV is **identical to the original** (same SHA-256), which closes Codex's open check. The four sample cards match the data, and taking Private or Public from the name agrees with PTC/PLC in all 600 rows.

Send Codex this now, so it lands while it's working:

```
Continue with your Stage 3 plan. Please also make sure of these, with a test for each of the first four:
1. Text cleaning keeps only a-z and 0-9, so Hindi-only input gives the English-letters hint.
2. The exact-full-name check uses text cleaning and pvt/ltd only, with no spelling forms or typo fixes.
3. "devgiri chemicals limited" puts U79601GJ1996PLC163431 first.
4. "in indrayani" returns 12 results as name matches, not partial ones.
5. The joined-word comparison leaves filler words out on both sides.
6. Tests check company numbers, order and match level, not only counts. Never change an expected result to make a test pass; tell me instead.
7. If one simple recursive function can do both full and partial matching, use that instead of a separate bitmask one. I have to explain this code.
Then run the tests, show me the full output, and stop.
```

**Still open from Stage 2**

- **It isn't live yet.** The commit is only on your computer.
- **The normal build failed** inside Codex with a permission error (`EPERM`). The fallback worked, but deploying relies on the normal build.
- **The audit reports no real browser check.** Run `pnpm run dev`, then try the Copy button and a phone-width screen.

When Codex finishes Stage 3, run these in your own terminal, inside the project folder, one at a time. Stop if one fails and send me the error:

```
pnpm test
pnpm run build
git push
pnpm run deploy
```

Run `git status` too, and have Codex commit Stage 3 before the push if it hasn't. Then open the live link and check that the company cards appear. Stage 4 comes after that.

## User:

> 12/29/2026 15:40:20

> File: stage3-review.patch

````text
# **Stage 3 independent code review**

I inspected the entire uploaded `stage3-review.patch` (1,103 lines, four source files). I also applied it in an isolated temporary project and executed the actual search functions against the original `companies.csv` uploaded in this conversation.

Core acceptance cases reproduced

**The implementation is largely correct, but I found one ranking inconsistency and one missing test assertion. I would fix these before approving Stage 3.**

## **1. Independent execution results**

I independently reproduced these results:

| Search query                      | Result count | First company number  | Outcome |
| --------------------------------- | ------------ | --------------------- | ------- |
| `devgiri chemicals`               | 6            | U82121TN2018PTC174117 | Correct |
| `Devgri Chemicals`                | 6            | U82121TN2018PTC174117 | Correct |
| `chemicals devgiri`               | 6            | U82121TN2018PTC174117 | Correct |
| `devgirichemicals`                | 6            | U82121TN2018PTC174117 | Correct |
| `devgiri chemicals privte limted` | 6            | U82121TN2018PTC174117 | Correct |
| `devgiri chemicals limited`       | 6            | U79601GJ1996PLC163431 | Correct |
| `in indrayani`                    | 12           | U70674RJ1993PTC164253 | Correct |
| `Manthan Logistics Limited`       | 7            | U10105KL2018PLC137675 | Correct |
| `everline foods`                  | 1            | U91543WB1991PTC100411 | Correct |
| `100685`                          | 1            | U16488TG1997PTC100685 | Correct |
| `Tata Motors`                     | 0            | —                     | Correct |

I also checked the complete `in indrayani` result set against the CSV. All 12 records contain both relevant words in their current names.

The following details also reproduce correctly:

- The six Devgiri company numbers are in the reported order.
- Lotusfield ranks first for the exact historical-name query.
- `Devgri Chemicals` produces Level C, not an exact match.
- The suffix-typo query produces Level A but `exactFullName: false`.
- Closest company-number matching identifies the expected company with edit distance 1.
- Hindi-only and emoji-only input return the required hint.

This independently confirms a substantial portion of Codex's report. I did not rerun its Vitest suite because the uploaded patch does not include the project's installed dependencies.

## **2. Issue 1 — Joined spelling matches can receive the wrong level**

Correction required

In `src/search/match.js`, the joined prefix condition is:

```javascript
if (candidate.startsWith(query) || candidateForm.startsWith(queryForm)) {
  return { level: 'B', score: 0.85, kind: 'joined-prefix', matchedWords: joinedWords };
}
```

The second condition can promote a spelling correction to Level B.

I reproduced this case:

```javascript
joinedNameMatch(
  ['zefiruslogistics'],
  ['zephyrus', 'logistics']
)
```

The function returns Level B, even though the raw joined candidate does not start with the raw joined query. The match requires spelling transformations (`ph → f` and `y → i`).

This conflicts with the specification's distinction between a joined prefix match (Level B) and a match requiring spelling correction (Level C).&#x20;

PROJECT_SPEC_FILESURE (1).md



**Required correction:** keep raw joined-prefix matching at Level B. When the match requires spelling-form conversion, classify it as Level C. Add a test specifically for this scenario.

## **3. Issue 2 — Missing Level A exact-name assertion**

Test improvement

Codex correctly implements:

```javascript
const exactFullName = name.normalized === query.normalized;
```

This makes the strict exact-name check independent of fuzzy matching.

I independently confirmed:

```plaintext
Query: devgiri chemicals privte limted
Level: A
exactFullName: false
```

But the parameterized test for this query checks the result count and level, not the `exactFullName` flag.

Add this assertion:

```javascript
expect(result.results.every(
  item => item.exactFullName === false
)).toBe(true);
```

This prevents someone from accidentally treating suffix-tolerant Level A matches as strict exact full-name matches.

## **4. Rest of the implementation**

| Component        | Review                                                                      |
| ---------------- | --------------------------------------------------------------------------- |
| `normalise.js`   | Correct ASCII cleaning, abbreviations, spelling forms and type preservation |
| `match.js`       | Correct recursive distinct pairing; joined-prefix level needs correction    |
| `search.js`      | Ranking, number search, partial matching and filters look consistent        |
| `search.test.js` | Strong CSV-backed suite; add the missing assertions described above         |

The recursive matching implementation is understandable and does not use a greedy assignment. The maximum-matching upper bound is a reasonable pruning approach.

One minor architecture observation: the index collects a vocabulary of 38 words, but the search currently recomputes word comparisons for each company's prepared names rather than using a vocabulary-level comparison cache. This is not causing an acceptance failure for 600 records, but the roadmap describes vocabulary-first matching. Consider it an optimization and architecture improvement, not a blocker.

## **5. What to send Codex**

Do not rewrite Stage 3. Ask Codex to make only the targeted correction and add the missing test.

# STAGE 3 — TARGETED REVIEW CORRECTIONS ONLY

ChatGPT has independently inspected the complete Stage 3 patch and executed the actual search functions against the original CSV.

Most acceptance cases pass. Do not rewrite the search engine.

Make only these corrections:

## 1. Joined spelling-prefix classification

In `src/search/match.js`, `joinedNameMatch()` currently returns Level B when either:

- The raw candidate joined string starts with the raw query joined string.
- The spelling-normalized candidate joined string starts with the spelling-normalized query joined string.

This can incorrectly classify a spelling correction as Level B.

Example:

`zefiruslogistics` versus `zephyrus logistics`

The raw joined strings do not have a prefix relationship. The match requires `ph → f` and `y → i` spelling transformations.

Correct the classification:

- Raw joined prefix: Level B, score 0.85.
- Joined match requiring spelling transformation: Level C, not Level B.
- Joined typo within the approved edit threshold: Level C, score 0.7.

Preserve all existing accepted behavior for `devgirichemicals` and `devgirichemicals privte limted`.

Add a regression test for the spelling-form-only joined prefix. Do not modify existing expected company IDs or result counts.

## 2. Strict exactFullName test

Add an explicit assertion for:

`devgiri chemicals privte limted`

Expected:

- Six results.
- Level A.
- Every result has `exactFullName === false`.

This is important because Level A can arise from suffix/filler removal without strict full-name equality.

## 3. Scope

Modify only:

- `src/search/match.js`
- `src/search/search.test.js`

Do not modify:

- normalise.js
- search.js
- React components
- CSS
- CSV loader
- package dependencies
- lockfiles
- deployment configuration

## 4. Verify

Run the complete Vitest suite and production build.

Use the local installed Vitest/Vite executable if pnpm still fails with the previously reported EPERM issue. Report the exact command and output.

Re-run all acceptance tests, particularly:

- devgiri chemicals
- devgiri chemicals limited
- devgiri chemicals privte limted
- devgirichemicals
- devgirichemicals privte limted
- in indrayani
- zefirus logistics

Inspect the diff and confirm only the two approved files changed.

Commit the correction locally. Do not push, deploy or start Stage 4.

Stop and provide the updated patch for independent review.

## **6. Should you push to GitHub?**

**Not yet.** The patch file you uploaded was enough for me to inspect the complete Stage 3 changes. Pushing was not required.

Your local Git history currently has two commits ahead of GitHub:

- `21e5516` — Stage 2
- `4348e67` — Stage 3

After the targeted correction is independently checked and Stage 3 is approved, push the commits to `main`. That is part of maintaining the required public source repository. It does not require deploying the unfinished application.

The final application must still be deployed and verified during Stage 6.

**Current status:** Stage 3 is nearly approved. Fix the joined spelling classification and add the explicit Level A/exact-name assertion before proceeding to Stage 4.
````

some problem came up at stage 3 i pasted chatgpt findings . read the patch ur self and give the solutions for it any problem if u find

## Assistant:

> 12/29/2026 15:44:21

I'll read the patch myself, apply it, and run it against your original CSV rather than rely on ChatGPT's summary.

> Testing typed prefixes against the live search.
>
> - Read the first part of the Stage 3 patch
> - Read the search module in the patch
> - Read the test file in the patch
> - Testing typed prefixes against the live search.
> - **Done**

The patch is readable end to end. Now I'll apply it, run Codex's tests, and attack it with inputs the tests don't cover.

> Ran command
>
> - Apply the patch and run the test suite
> - **Done**

All 34 tests pass. Now the cases they skip: typing a name letter by letter, pasted text, and long input.

> Refining the CIN matching and name prefix handling.
>
> - Probe typing, pasting and long inputs
> - Refining the CIN matching and name prefix handling.
> - **Done**

Codex's code passes its tests but fails two things real users will do. I'm testing a fix for each on a copy, plus a much simpler version of the matcher.

> Comparing the tie-break for candidate words "india" and "infra".
>
> - Apply candidate fixes and compare with Codex's results
> - Checking which of the two copies the failing test is in.
> - Inspect the one failing test
> - Comparing the tie-break for candidate words "india" and "infra".
> - **Done**

The one failure is a tie: in names like "Indrayani Infra India", "in" fits both "Infra" and "India". Adding a tie-break and rechecking everything.

> Drafting the Codex message and deciding on the vocabulary feature.
>
> - Rerun tests with fixes and compare against original
> - Drafting the Codex message and deciding on the vocabulary feature.
> - **Done**

Stage 3 is **not ready to approve yet**. All 34 tests pass, but I found two user-facing bugs that ChatGPT's review missed. Both come from gaps in the rules I wrote; Codex followed them.

- **Typing a full name breaks midway.** At "Manthan Logistics Pri" or "…Private Lim", the page would say no company matches all your words.
- **Pasted numbers fail.** "CIN: U16488TG1997PTC100685", or the number with a comma or brackets, finds nothing.
- **ChatGPT's spelling-level point is correct.** I reproduced it. Its missing test line is worth adding too.
- **The matching code is more complex than needed.** You'd struggle to explain it live, and a much shorter version works.

Send Codex this **instead of** ChatGPT's message:

```
Stage 3 review corrections. Keep the ranking order as it is.

1. Half-typed suffix (queries only, normalise.js). Typing "... Pri", "Priv", "Priva", "Lim", "Limi" or "Limit" currently gives partial results. If the LAST query word is the start of "private", "pvt", "limited" or "ltd", and there is another non-filler word, treat it as filler.
Test: every prefix from "Manthan Logistics" to "Manthan Logistics Private Limited" gives mode name with 7 results.

2. Pasted company numbers (search.js). Uppercase and remove everything except A-Z and 0-9. If that contains a full company number ([LU], 5 digits, 2 letters, 4 digits, 3 letters, 6 digits), search for it. Otherwise strip a leading CIN, CINNO, COMPANYNO or COMPANYNUMBER, then apply the 5-digit rule.
Test: "CIN: U16488TG1997PTC100685", "CIN U16488TG1997PTC100685", "(U16488TG1997PTC100685)," and "Manthan Logistics U16488TG1997PTC100685" each return only that company.

3. Joined match (match.js). Only a raw joined prefix is level B (0.85). A prefix that needs spelling forms is level C (0.7).
Test: joinedNameMatch(['zefiruslogistics'], ['zephyrus','logistics']).level is "C".

4. Test that every result for "devgiri chemicals privte limted" has exactFullName false.

5. Simplify bestDistinctPairing: remove the maximum-matching, cache and pruning code. Use one plain recursive function that tries every pairing. Full matching stops early if the query has more words than the name; partial stops early if ceil(queryWords / 2) is more than the name's words (keeps long input fast). Best = most matched words (partial) or no spelling fix before spelling fix (full), then highest total, then alphabetically first name words ("india" before "infra"). Existing tests must pass unchanged.

6. index.vocabulary is built but never used. Delete it and its one test line.

Add rules 1 and 2 to PROJECT_SPEC_FILESURE.md. Run tests and build, show the full output, commit locally and stop. Do not push or deploy.
```

I tried changes 1, 2, 3 and 5 on a copy. The tests passed, including new ones for the fixes. On 1,241 other searches, the results and match levels were the same as Codex's, and the matching file went from 223 lines to 120.

For your video, the typing bug is a good real example of AI getting something wrong: the tests passed, but normal typing still failed. Try it yourself once the page is connected in Stage 4.

## User:

> 12/29/2026 15:51:49

Committed locally as `6ebc158` (`Fix Stage 3 search edge cases`). The working tree is clean; no push or deployment was performed.
Corrections cover half-typed suffixes, pasted CIN/company numbers, joined spelling prefixes becoming Level C, and the suffix-typo test asserting every result has `exactFullName: false`. Pairing now uses plain recursive backtracking with the requested early size checks and alphabetical tie selection. Removed `index.vocabulary`; the existing ranking order is unchanged.
Vitest — exit code 0:

```
 RUN  v3.2.7 C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote

 ✓ src/search/search.test.js (51 tests) 3284ms
   ✓ real CSV acceptance cases > returns partial results only after no complete result and meets the rounded-up threshold  352ms

 Test Files  1 passed (1)
      Tests  51 passed (51)
   Start at  15:50:17
   Duration  5.67s (transform 179ms, setup 0ms, collect 306ms, tests 3.28s, environment 0ms, prepare 786ms)
```

Production build — exit code 0:

```
vite v7.3.8 building client environment for production...
transforming...
✓ 36 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.62 kB │ gzip:  0.36 kB
dist/assets/index-lXXpq567.css    4.71 kB │ gzip:  1.58 kB
dist/assets/index-BgW2JWDF.js   247.35 kB │ gzip: 78.22 kB
✓ built in 2.87s
```

any other changes to make this stage better ?

## Assistant:

> 12/29/2026 15:52:02

> Deciding on the next stage's notes.
>
> - Deciding on the next stage's notes.
> - **Done**

No, stop working on this stage. The report covers each requested correction, and tests and build both passed. I haven't seen the new code, but another review round isn't worth the time now. Trying the search on the real page in Stage 4 will tell you more.

In your own terminal, inside the project folder, run these one at a time:

```
git push
pnpm run build
pnpm run deploy
```

Open the live link and check that the company cards load. That confirms the Stage 2 work is running online. Then send Codex this:

```
Stage 3 is approved. Do Stage 4 only, as in the spec. Notes:
- Build the index once, and use useDeferredValue on the typed text so typing stays smooth.
- When filters hide everything, count with totalResultsBeforeFilters. Partial mode sets totalBeforeFilters to 0.
- Name mode with no results is the "No results" state.
- Show the close-spelling message only in name mode, when every result is level C.
- Use numberMatchLabel and numberMatchMessage as given.
- Go back to 20 cards when the query or a filter changes.
- Do not change files in src/search. If the UI needs a change there, tell me first.
Run the tests and build, commit locally and stop.
```

When it's done, type "Manthan Logistics Private Limited" slowly and paste "CIN: U16488TG1997PTC100685". Both bugs from the last review should be gone on screen.

## User:

> 12/29/2026 17:38:49

give me a prompt that i can give to chatgpt to validate and checkeveything in the github file my this project soo it will give findings to u and u can further give solutions ur work is to give instructions to chatgpt to do all the manual hard work and find the info , problems or any bug about project soo u can understand and solve it....give prompt now

## Assistant:

> 12/29/2026 17:39:01

> Checking the commit and remote before writing the audit prompt.
>
> - Checking the commit and remote before writing the audit prompt.
> - **Done**

Push first, because ChatGPT can only see what's on GitHub. Run `git status`, have Codex commit anything left over, then `git push`.

```
You are auditing my take-home project. Find problems and prove them. Do not fix or rewrite code. Your report goes to another reviewer, who will decide the solutions.

Repository: https://github.com/Yash0sys/filesure-company-search
Live site: https://yash0sys.github.io/filesure-company-search/

ACCESS RULES
- First say whether you can open the repo and the live site, and give the latest commit hash you see. If you can't open them, stop and tell me what to upload (ZIP of the repo, screenshots). Never guess file contents.
- Mark every check as RAN (you executed it), READ (code inspection only) or NOT CHECKED. Never present a READ result as tested.

THE ASSIGNMENT
A search page over 600 made-up companies (CSV), for CAs, lawyers and business owners. It must find companies by name, old name or company number despite spelling mistakes; show enough to tell similar companies apart; filter by state and status; and say clearly when nothing matches and what to try next. It must work on phone and laptop and handle empty, wrong and very long input. Scoring: AI steering 35, architecture 20, functionality 20, presentation 15, design 10.

SETTLED, DO NOT REOPEN
React + Vite + plain JavaScript and CSS, custom search, no backend, no in-app CSV export, no dark mode, no detail page, GitHub Pages.

If PROJECT_SPEC_FILESURE.md is in the repo, treat it as the detailed spec. First tell me which stages are built. List unbuilt work separately, not as bugs.

CHECK
1. Every file in the repo: bugs, dead code, unused dependencies, secrets or personal data, package.json and lockfile consistency.
2. Clean install, tests and production build. Paste the real output.
3. Search, against the CSV: misspellings, old names, near-twins, word order, missing or extra spaces, half-typed names letter by letter, company numbers typed or pasted in messy ways, filters, partial and no-result cases. Invent at least 25 inputs of your own beyond the existing tests.
4. Tests: what important behaviour has no test, and do any tests pass without really checking it?
5. Interface: loading, load failure and retry, every hint and empty state, "Show more", address bar state after refresh and Back, Copy button.
6. Phone at 360px and laptop: overflow, long names, readability, keyboard use, focus, labels, contrast.
7. Live site: does it match the latest commit, and are there console or network errors?
8. README: missing items, and claims the code does not support.

REPORT FORMAT
A. Access, commit, stages built.
B. Findings table, worst first: ID, severity (Blocker / Major / Minor), RAN or READ, file and line, exact steps or input, expected, actual.
C. For Blockers and Majors, paste the relevant code lines.
D. What passed, and what you could not check.
Report only real problems. If an area is fine, say so. Do not pad the list.
```

Paste its full report here, and upload screenshots or files if it mentions them. I'll check the findings before turning them into fixes, since some may be wrong. Save that ChatGPT chat for `ai-chats/` too.

## User:

> 12/29/2026 17:42:52

## **A. Access check**

Repository accessible

Live site not accessible

**GitHub repository:** [Yash0sys/filesure-company-search](https://github.com/Yash0sys/filesure-company-search?utm_source=chatgpt.com)

I accessed its public GitHub repository data and inspected the remote commit history and file tree.

**Latest commit on&#x20;**`main`**:**

`f09221a3119648e67d28777daca2610d2052550d`

Commit: `feat: connect Stage 4 company search UI`

**Live website:** [https://yash0sys.github.io/filesure-company-search/](https://yash0sys.github.io/filesure-company-search/?utm_source=chatgpt.com)

I could not open it. Both browser access and direct network access failed because this environment could not resolve the host. This does **not** establish that your website is down.

Following your access rule, I am stopping the full audit here. I will not label browser or runtime checks as passed.

## **B. Stages currently built**

Based on the remote repository structure and commit history:

| Stage                                            | Status        |
| ------------------------------------------------ | ------------- |
| 1. Setup and deployment                          | Built         |
| 2. CSV loading and company cards                 | Built         |
| 3. Search engine and tests                       | Built         |
| 4. Search UI, filters and URL state              | Built         |
| 5. Design, mobile and accessibility verification | Not completed |
| 6. Documentation and final submission            | Not completed |

The remote file tree also does not currently contain `README.md` or `PROJECT_SPEC_FILESURE.md`. This needs to be addressed during the final documentation stage.

## **C. What to upload**

**1. Complete repository ZIP**

From your project directory:

`C:\Users\yashs\Documents\Codex\2026-12-29\github-plugin-github-openai-curated-remote\`

Create:

`filesure-full-project-audit.zip`

Include the entire repository, including hidden configuration files and `.github` workflows if present.

Exclude:

- `node_modules`
- `.git`
- `dist`
- `.pnpm-store`
- `.env` files and all credentials

Do not exclude source code, tests, CSV data, package files or configuration.

**2. Live website screenshots**

Capture these from your browser:

- Initial page.
- Search results for `Devgri Chemicals`.
- Search results for `Everline Foods`.
- State and status filters selected together.
- No-results state.
- Partial-match state.
- Show more with more than 20 results.
- Mobile view at 360px.

**3. Browser diagnostics**

Open Chrome DevTools on the live website and capture:

- Console output.
- Network requests, especially the CSV request.
- Any failed requests or JavaScript errors.

A HAR export is useful, but remove cookies, authorization headers and other sensitive information before uploading.

Once those files are available, I can run the actual test suite and production build, inspect every repository file, create at least 25 additional search inputs, and conduct the full audit in your requested A–D format.

**No code changes or fixes will be made during the audit.**

## Assistant:

> 12/29/2026 17:44:37

> Checking whether the repo can be cloned directly.
>
> - Checking whether the repo can be cloned directly.
> - **Done**

No need to make a ZIP. Your repo is public and I can reach GitHub from here, so I'll clone it and run the checks myself.

> Checking the empty-state panel against browse results.
>
> - Clone the public repository and list it
> - Read the interface source files
> - Checking the empty-state panel against browse results.
> - **Done**

The code is readable from the clone. Now tests, build, the deployed branch, and the page in a real browser if one is available here.

> Confirming the live bundle lacks the search UI.
>
> - Install, test, build and check deployed files
> - Confirming the live bundle lacks the search UI.
> - **Done**

Important finding: the deployed files are older than your Stage 4 commit. Next I'll get a browser running and check the Stage 4 screen itself.

> Confirming the deployed site's features.
>
> - Confirm deployed bundle and set up a headless browser
> - Confirming the deployed site's features.
> - Run the built app in a headless browser at two widths
> - **Done**

The browser works; my test script had a quoting mistake. Running it again.

> Checking the page for horizontal overflow and card layout on phones.
>
> - Fix quoting in the test script
> - Run the interface checks at both widths
> - Checking the page for horizontal overflow and card layout on phones.
> - **Done**

Nearly all states work, but a long input makes the phone page scroll sideways. Checking the screenshots for design problems.

> Reviewing the empty-state panel and results layout.
>
> - View the phone start screen
> - Diagnosing a broken empty-state panel layout.
> - Capture start, no-result and result screens
> - View desktop start, phone no-result and phone result
> - Reviewing the empty-state panel and results layout.
> - **Done**

Don't make the ZIP. I cloned your repo and tested commit `f09221a` myself in a headless browser at desktop width and at 360px.

**What works:** all 51 tests pass, the build succeeds, and I saw no console errors. Search, filters, "Show more", reload with filters and the load-failure screen all work.

**What's wrong**

1. **Your live site is out of date.** The `gh-pages` branch has no search box. It was last deployed before the Stage 4 commit.
2. **The start and "No results" boxes are broken.** Their text is squeezed into narrow columns.
3. **A long input makes the phone page scroll sideways** (963px wide on a 360px screen).
4. **Cards show internal wording** such as "Level A match" and "Level C match".
5. **On a phone, results start far down the page**, so a user may not see them while typing.
6. **Smaller problems:** two clear buttons, the focus outline covers the search label, some buttons are too small to tap, and a wrong filter value in the address hides results.
7. **Still missing for submission:** `README.md` and the `ai-chats/` folder.

Send this to Codex:

```
Stage 5: fix these UI problems, found by testing in a browser. Do not change src/search.

1. .message-panel's display:flex overrides .hint-panel and .no-results, so their text sits in columns. Make both stack vertically.
2. A 100-character query makes the page 963px wide at 360px. Wrap the "No results for" heading (overflow-wrap: anywhere) and check scrollWidth equals 360.
3. Remove the "Level A/B/C match by ..." line from cards. Keep "Matched old name" and the number match labels.
4. With an empty box and no filters, show only the search box, examples, filters and one short start hint. No count, no company list, no repeated "Find a company" heading.
5. On phones: much less space above and below the heading, and keep the two filters side by side if they fit at 360px.
6. Keep only one clear button (hide the native search "x"). Add space between the search label and the input.
7. Clear and Copy buttons at least 44px high.
8. Ignore state or status values in the URL that are not in the data.
9. When filters hide everything, say "N matches are outside your filters" once, with the Clear filters button.
10. Announce zero results and hints to screen readers.
11. Change "Search the supplied company records" to "Search 600 sample company records".

Then check at 360px and 1280px, run tests and build, commit and stop.
```

When Codex finishes, run these one at a time:

```
git push
pnpm run build
pnpm run deploy
```

Wait a minute or two, open the live link in a private window and confirm the search box is there. Then send me a phone screenshot, and we'll do the README and the chat exports. Save the ChatGPT audit chat for `ai-chats/` too.

## User:

> 12/29/2026 17:56:08

3. Issues I found
Issue 1 — Blank search displays all 600 companies
Review required
In `src/search/search.js`, an empty query returns all 600 companies in browse mode.
In `src/App.jsx`, the application then:

* Displays the empty-search guidance.
* Shows `600 companies found`.
* Renders the first 20 company cards.
* Displays Show more.

The latest specification distinguishes between:

* Empty query without filters: show an explanation and three example searches.
* Empty query with filters: show all records matching those filters, sorted A–Z.

The current implementation displays all records even when no filters are selected.
PROJECT_SPEC_FILESURE (1).md

This is potentially inconsistent with the required first-use state.
My recommended behaviour: with no query and no filters, show the search guidance and examples without the 600-card list. When either filter is selected, show the matching filtered records.
This should be corrected unless Claude explicitly intended the unfiltered landing page to act as a complete company directory.
Issue 2 — Some buttons are smaller than 44px
Confirmed CSS issue
The specification requires buttons to be at least 44px high.
Current styles include:

```
.clear-search {
  min-height: 36px;
}

.copy-button {
  min-height: 32px;
}
```

The example-search buttons also have no minimum height.
The affected controls are therefore below the specified touch-target size.
PROJECT_SPEC_FILESURE (1).md

This belongs primarily to Stage 5, but the current code should be included in the responsive/accessibility correction.
Issue 3 — Whitespace-only input hides the examples
In `SearchBox.jsx`, the examples are controlled by:

```
{!value && (
  ...
)}
```

The search engine treats whitespace-only input as empty, but the component treats a string containing spaces as a non-empty query.
Consequently, typing spaces causes:

* The empty-search guidance to appear.
* The three example buttons to disappear.
* The Clear button to appear.

That leaves the guidance referring to examples that are not visible.
Use `!value.trim()` for the empty-input display condition.
Issue 4 — Browser verification is incomplete
This is the biggest remaining acceptance gap.
Codex reports:

* 51 search tests passed.
* Production build passed.
* `git diff --check` passed.

Those are useful checks, but the 51 tests are search-engine tests. They do not prove that the React interface behaves correctly in a real browser.
The Stage 4 roadmap explicitly requires checking the screen states and refreshing the page to verify URL persistence.
PROJECT_SPEC_FILESURE (1).md

Still unverified:

* Copy button works in the browser.
* Search example buttons update results.
* Both filters work through actual UI interaction.
* Query and filters survive refresh.
* Show more resets when the query changes.
* All messages appear correctly.
* The interface has no overflow at 360px. 

these are also the findings of chatgpt after reading the git

## Assistant:

> 12/29/2026 17:56:30

> Checking whether the input field trims whitespace.
>
> - Checking whether the input field trims whitespace.
> - **Done**

Most of these match what I found. I'll run the three checks ChatGPT lists that my browser test skipped: example buttons, Copy, and the "Show more" reset.

> Ran command
>
> - Check examples, copy, show-more reset and blank input
> - **Done**

## User:

> 12/31/2026 12:59:03

i also wanna integrate map system in it that a smaller map will be displayed at the side and when i implement one filter it out the map will change accordingly ...what options do i have to implement this?

## Assistant:

> 12/31/2026 12:59:18

> Weighing map options against the boundary risk.
>
> - Weighing map options against the boundary risk.
> - **Done**

Your data has only each company's **state**, with no address or coordinates, so the map can show states and counts, not company locations.

| Option | What it takes | Verdict |
| --- | --- | --- |
| Clickable state tiles with counts | Plain React and CSS, no new library. Not a real map shape. | Safest |
| SVG map of India | One map file, with the 10 states in your data clickable and shaded by count. No API key. | Best if you want a real map |
| Leaflet with OpenStreetMap | New library, state boundary data and map tiles from another server | Too much for state-level data |
| Google Maps or Mapbox | API key and account setup, with the key visible in the page | Not worth it here |

I'd pick the **SVG map**. Your search already returns a count for each state, so it needs no search changes: the map shows those counts, and clicking a state sets the State filter. On a laptop it sits beside the results; on a phone, put it behind a "Show map" button.

If you use one, check that it shows **India's official boundaries**, including Jammu & Kashmir and Ladakh. Many free maps don't, and an Indian company would notice.

The assignment doesn't ask for a map, so I'd add it only after the fixes are live and the README is done. A broken or unfinished extra could cost more than it earns. If you're on schedule by Wednesday evening, I'll write the Codex prompt for it.

**On ChatGPT's last findings:** I tested the example buttons, Copy and the "Show more" reset, and all three work. Its spaces-only bug is real, so add these to the Stage 5 prompt:

```
12. If the search box holds only spaces, keep the examples visible (use value.trim()).
13. Make the example buttons at least 44px high on phones too.
```

## User:

> 12/31/2026 13:02:33

i would like to know more about this svg i dont know how will it integrate and what are the potential errors that can happen and what will be workflow of making this? convince me what option is the best for me and how will it look when its made

## Assistant:

> 12/31/2026 13:03:40

> Deciding how to show the map mockup.
>
> - Deciding how to show the map mockup.
> - **Done**

Before I sketch it, I'll check the real state counts in your data and whether a ready-made India map file is good enough.

> Weighing the map's outline and data for Delhi's tiny tap target.
>
> - Count companies by state and inspect a map package
> - Look at the map package's boundaries
> - Weighing the map's outline and data for Delhi's tiny tap target.
> - **Done**

The map file has all 10 of your states. To show you how it would really look, I'll place it, with real counts, on a screenshot of your own page.

> Planning the state map component and its data hookup.
>
> - Render a map preview on the real page
> - Check the preview image
> - Fix missing state counts in the preview
> - Presenting file(s)...
> - Confirm the state counts now show
> - Planning the state map component and its data hookup.
> - **Done**

I'd go with the **SVG map**, but only after your current fixes are live. The image `map-preview.png` shows roughly how it would look, using real counts for "chemicals" with Gujarat selected. It's a mock-up on your current page, so the old "Level B" text is still there.

**Why it suits you**

- It's easy to explain: each state is one SVG shape, and React chooses its colour.
- It needs no API key, server or map service, so it works on GitHub Pages.
- Your search already counts matches per state, so the search code stays as it is.

The case against is that the assignment doesn't ask for it. State tiles would be quicker, and Leaflet or Google Maps add work without adding information, since you only know each company's state.

**How it connects**

A new `StateMap.jsx` gets three things: the state counts, the selected state, and the function that changes the State filter. Type a search and the counts and shading update. Click Gujarat and the dropdown, list and map all change, because they share one value.

**What can go wrong**

| Problem | Fix |
| --- | --- |
| Delhi is too small to see or tap, yet ties for most companies | A separate Delhi button, as in the image |
| The map file is outdated: no separate Ladakh | Check the outline against the Survey of India map; if unsure, use tiles |
| Keyboard users can't select a state | Make states focusable, with Enter and Space |
| Colour alone doesn't show the numbers | Print the count on each state |
| The map pushes results down on phones | Hide it behind "Show map" |
| The page loads slower (about 170 KB of map file before compression) | Load the map only when shown |
| Missing credit | Keep the CC BY 4.0 credit line, with a link |

**Workflow**

1. Finish the Stage 5 fixes, deploy, and write the README.
2. Create a branch called `feature/map`, so `main` stays ready to submit.
3. Codex builds the component using `@svg-maps/india` for the shapes.
4. You test clicking, keyboard, phone width and "No results".
5. Merge it if everything works; otherwise leave it on the branch.

Allow roughly 2 to 3 hours including testing. If the fixes and README aren't done by Wednesday evening, skip the map. When they are, tell me and I'll write the Codex prompt.

> File: [/mnt/user-data/outputs/map-preview.png](https://claude.ai/api/organizations/ef9e2d03-1497-4e75-ade9-46ac8d1af067/conversations/384b7dec-8e26-3ada-98ff-a7a3b0276752/wiggle/download-file?path=%2Fmnt%2Fuser-data%2Foutputs%2Fmap-preview.png)

## User:

> 12/31/2026 13:11:27

i want u to ask me questions or any doubt or prefrence with options u give me soo u exactly know what i want . explain the options

## Assistant:

> 12/31/2026 13:11:36

> Choosing the three questions to ask.
>
> - Choosing the three questions to ask.
> - **Done**

Here are the three choices that change what gets built.

**1. Which map?**
- **SVG map:** a real India shape with your 10 states clickable. It looks the best, but the outline needs checking.
- **State tiles:** 10 boxes with names and counts. It's quicker and has no boundary problems, but it isn't a real map.
- **No map:** you spend the time on testing, the README and the video. This is the safest for your deadline.

**2. What should a filter do to the map?**
- **Counts and shading:** the status filter and your search change the number on each state, and the selected state turns dark. I recommend this.
- **Highlight only:** the selected state turns dark, with no counts. It's simpler but tells the user less.
- **Zoom to state:** the chosen state grows to fill the panel. It takes more work, and your data has nothing smaller than a state to show there.

**3. How much time do you have before Thursday night?** Count everything still left: fixes, README, chat exports and video. With under 3 hours, I'd drop the map.

Unless you say otherwise, the map will sit beside the results on a laptop and behind a "Show map" button on a phone.

## User:

> 12/31/2026 13:14:16

Q: Which map do you want?
A: SVG India map

Q: What should a filter do to the map?
A: Counts and shading

Q: Hours you have left for the whole project?
A: also the ui is changed a little from the last time soo dont change that ... i want u to make a detail prompt to give to codex to make this functionality happen without changing any other functionality

## Assistant:

> 12/31/2026 13:15:05

> Checking the repo's current state before drafting.
>
> - Checking the repo's current state before drafting.
> - **Done**

I'll pull your latest code first, so the prompt matches the UI you have now.

> Planning the page layout at different widths.
>
> - Pull and read the current code
> - Checking the deployment date and calendar.
> - Measure the current layout for map placement
> - Planning the page layout at different widths.
> - **Done**

Today is 31 December, so **the deadline is tonight at 11:59 pm**. Your repo still has no `README.md` or `ai-chats/` folder, and the video and chats are required for review. If the map isn't working by **5 pm**, leave it on its branch and submit without it.

Here is the Codex prompt, based on your current code:

```
Add an India state map that shows and sets the State filter. Change nothing else.

SETUP
- Check git status is clean, pull main, create branch feature/map. Do not merge, push or deploy.
- pnpm add @svg-maps/india@2.0.0 (the only new dependency; approved). Its default export is { viewBox, locations: [{ id, name, path }] }. Do not edit the paths.

DO NOT CHANGE
- Anything in src/search, src/data, src/hooks or src/utils.
- The current design: colours, header, search box, filters, cards, footer, messages.
- Existing behaviour: URL state, Show more, hints, no-result and filter messages.

NEW FILE: src/components/StateMap.jsx, props: counts, selected, onSelect
- In App.jsx pass counts={result.stateCounts}, selected={urlState.state}, onSelect={(state) => update({ state })}. No separate map state and no second counting.
- The 10 states in the data match the map names exactly. Other regions are pale grey and not clickable.
- Shade each data state by its count relative to the highest, using the existing purple variables. Print the count on it. Selected state: dark purple, dark outline, white number.
- Clicking a state selects it. Clicking it again clears the State filter.
- Delhi is too small to tap: add a "Delhi (count)" button under the map that does the same.
- Heading "Matches by state". Under the map: "Map: @svg-maps/india, CC BY 4.0", linking to https://github.com/VictorCazanave/svg-maps and https://creativecommons.org/licenses/by/4.0/
- Keyboard: each data state has tabIndex 0, role="button", aria-pressed, aria-label "Gujarat, 7 matches", works with Enter and Space, and has a visible focus outline.
- Position the numbers with getBBox after the SVG is visible (a hidden SVG returns zeros).

WHEN TO SHOW IT
- Show when there are results, and also when filters hide all results (so another state can be picked).
- Hide on the empty start screen, during hints, loading, errors, and when nothing matches at all.

LAYOUT
- 960px and wider: inside the current 920px content width, results on the left and a 280px sticky map on the right. This is the only allowed change to the results layout.
- Narrower: a "Show map" / "Hide map" button (44px high) above the results. Closed by default.
- Load StateMap with React.lazy, and only when it is visible.

TEST
- Add a test that every state in companies.csv has a region with the same name in the map package.
- Check 1280px and 360px, keyboard use, and that scrollWidth never exceeds the screen.
- Check: search "chemicals", click Gujarat: dropdown, list, URL and map all agree. Click again: cleared. Change status: map numbers change.
- Run tests and build, show the full output, commit on feature/map and stop. List every file you changed.
```

I chose to hide the map on the empty start screen so that screen stays as it is now.

The map file combines Jammu & Kashmir and Ladakh, which is out of date. Compare the outline with the Survey of India map before you merge it. When Codex finishes, push the branch and I can check it before you merge.

## User:

> 12/31/2026 13:48:08

Completed
The India state map is committed locally on `feature/map` as `8bc67d6` (`feat: add interactive India state map`). The working tree is clean. I did not push, merge, or deploy.
The map uses `@svg-maps/india@2.0.0`, lazy loads when shown, and reads counts and selection from the existing search result and URL state. Data states are interactive and keyboard operable; Delhi also has a 44px button. Other map regions remain pale gray and inactive. The state-name test passes.
Checks

* 1280px: 920px content area; 620px results and 280px sticky map. Scroll width was 1265px within the 1280px viewport.
* 360px: map starts closed after reload; the toggle is 44px high. When open, the map is 313px wide and scroll width is 345px within the 360px viewport.
* Filters: “chemicals” showed 70 results and Gujarat showed 7. Selecting Gujarat synchronized the dropdown, seven listed cards, URL, and map. Selecting it again cleared the filter. With Active selected, Gujarat’s map count changed from 7 to 4.
* Zero filtered results: filtering `100685` to Gujarat kept the map visible and selected, with the existing filter message.
* Keyboard: Enter selected Gujarat; Space cleared it.
* Protected areas: no files in `src/search`, `src/data`, `src/hooks`, or `src/utils` changed.

The stylesheet also clips the existing full-width background pattern so it cannot create horizontal page overflow; its visible appearance is unchanged.
Files changed

* `package.json`
* `pnpm-lock.yaml`
* `src/App.jsx`
* `src/components/StateMap.jsx`
* `src/components/StateMap.test.jsx`
* `src/styles.css`

Test output

```
$ vitest run

 RUN  v3.2.7 C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote

 ✓ src/components/StateMap.test.jsx (1 test) 11ms
 ✓ src/search/search.test.js (51 tests) 1329ms

 Test Files  2 passed (2)
      Tests  52 passed (52)
   Start at  13:43:02
   Duration  2.69s (transform 139ms, setup 0ms, collect 330ms, tests 1.34s, environment 0ms, prepare 872ms)
```

Build output

```
$ vite build
vite v7.3.8 building client environment for production...
transforming...
✓ 46 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.62 kB │ gzip:  0.36 kB
dist/assets/index-BIN1wLVH.css     15.16 kB │ gzip:  3.95 kB
dist/assets/StateMap-BiPqBpME.js  178.14 kB │ gzip: 68.30 kB
dist/assets/index-C5oa-aPZ.js     268.79 kB │ gzip: 84.77 kB
✓ built in 1.74s
```

The elapsed work time was about 27 minutes 34 seconds.

this is what codex gave me

## Assistant:

> 12/31/2026 13:48:13

> Fetching the remote to see if the branch arrived.
>
> - Fetching the remote to see if the branch arrived.
> - **Done**

That report looks good: 52 tests pass, the build works, and it ran the phone, filter and keyboard checks I asked for. Those are Codex's own results, so let me check the code and screen before you merge. In your terminal, run:

```
git push -u origin feature/map
```

This doesn't change your live site or `main`. Then tell me "pushed", and I'll clone the branch and test it in a browser.

While you wait, compare the map's northern outline with the official Survey of India map. If it looks wrong to you, don't merge it.

## User:

> 12/31/2026 14:40:45

in this project what rules did we use to find typo and show the company user intended ?in detail tell to understand and visualise .... give me options what else can we have used instead of this soo it can be a general solution even if the database changes

## Assistant:

> 12/31/2026 14:41:10

> Drawing a top-down flow diagram of the Devgri example.
>
> - Checking the fuzzy-search options against the data.
> - Drawing a top-down flow diagram of the Devgri example.
> - **Done**

The app never knows for sure what someone meant. It cleans the text, compares it word by word with each company's names, and ranks the closest ones. Here is one real search from start to finish.

> [Interactive Widget: devgri_chemicals_typo_search_trace]

**The rules**

1. **Clean the text.** Lowercase, drop punctuation, and read `Pvt Ltd` as `Private Limited`.
2. **Set aside filler words** such as "private" and "limited", including a half-typed last word like "Lim".
3. **Compare words** in this order:

| Rule | Example | Score |
| --- | --- | --- |
| Same word | steels = steels | 1.0 |
| Start of a word | devg → devgiri | 0.9 |
| Same Indian or sound-alike spelling | Zefirus → Zephyrus | 0.85 |
| One or two edits | Devgri → Devgiri | 0.8 or 0.7 |
| Typo in a half-typed word | Devgr → Devgiri | 0.6 |

An edit is one letter added, removed, changed, or swapped with its neighbour. Words of 1 to 3 letters allow no edits, 4 to 6 allow one, and 7 or more allow two.

4. **Require every word to match** a different word in the current name or old name, in any order.
5. **Handle spacing.** "devgirichemicals" is compared with the name joined together.
6. **Rank.** Exact words come before spelling fixes. Within a level, an exact full name comes first, then current names, then higher scores, then Active companies. Extra unmatched words lower the score.
7. **Fall back.** If nothing matches every word, show companies matching at least half. Company numbers have their own search.

**Would it survive a new database?**

New companies in the same CSV format will load and be searchable. The weak points are that filler words, spelling rules and the number format are built for Indian companies. LLP numbers aren't handled. With millions of names, checking every one gets slow and typo matching returns far more false matches.

| Option | How it finds typos | Good | Bad |
| --- | --- | --- | --- |
| Your own rules (now) | Edits between words | Easy to explain and control | Needs tuning, small data only |
| Fuse.js | General fuzzy matching in the browser | Little code | Ranking is harder to control |
| Trigrams (e.g. Postgres `pg_trgm`) | Shared 3-letter pieces | Works at large scale on many kinds of text | Needs a database server |
| Search engine (Typesense, Meilisearch, Elasticsearch) | Built-in typo tolerance | Fast on large data, ready-made | A server to run and pay for |
| Sound codes (Soundex, Metaphone) | Words that sound alike | Catches phonetic mistakes | Built mainly around English |
| AI embeddings | Similar meaning | Good for "company that makes steel" | Poor for exact names and numbers |

For a large, changing database, I'd use a search engine or trigrams to pick the likely candidates, then apply your ranking rules to that short list.

Don't change it today. Keep what works, and use this comparison in your video as "what I'd do at FileSure's real size".

## User:

> 12/31/2026 14:45:35

cant i use fuse.js? how better is it from today search engine and how harder is it to implement

## Assistant:

> 12/31/2026 14:45:51

You can. Rather than guess how it compares, I'll run Fuse.js on your 600 companies with the same test searches.

> Reviewing how untuned the search results are.
>
> - Test Fuse.js on the company data
> - Reviewing how untuned the search results are.
> - **Done**

Yes, but **I wouldn't switch**, especially with the deadline tonight. Fuse.js is easier to start with, but on your data it did worse.

| Search | Your engine | Fuse.js (light setup) |
| --- | --- | --- |
| Devgri Chemicals | 6 results, current names first | 53 results, an old-name match first |
| udayan chemicals | Current name first | Old-name match first |
| chemicals devgiri | The 6 Devgiri companies | 50 results, other companies on top |
| Tata Motors | No results | No results, but 25 in word-by-word mode |
| Zefirus Logistics | Finds Zephyrus first | Also finds Zephyrus first |
| everline foods | 1 result | Right company first, 14 results |

I tested Fuse.js 7.5.0 with little tuning. Better settings would improve it.

**How much harder is it?** A basic search box takes only a few lines. To match what you have now, you'd still need to:

- clean "Pvt Ltd" and similar text
- rank current names above old names
- handle pasted company numbers
- limit weak matches so "nothing found" still works
- connect the filter counts and highlighting
- rework the 51 tests

So the simple part gets shorter, but most of your rules remain.

**Where Fuse.js would make sense:** a small search where roughly right results are fine, such as a list of help articles. For company records, a lawyer needs the right company first and a clear "not found".

**For your video:** you can say you chose your own rules to control ranking and explain each match. The roadmap made that choice before this test, so don't present the test as your reason at the time, or as one you ran yourself unless you do.

## User:

> 12/31/2026 14:51:49

would like to use fuse.js give me a prompt to give to codex soo it can cleanly transfer from current search engine to the fuse one u can tune it a little soo it would give currect searches but make sure the project keeps working fine also ask him test it too

## Assistant:

> 12/31/2026 14:52:39

> Prototyping how Fuse handles typos.
>
> - Prototyping how Fuse handles typos.
> - **Done**

I'd still keep the current engine, but it's your call. To make the switch safe, Fuse.js should replace only the typo matching, while your cleaning, ranking and number search stay. I'll build that on a copy first so the prompt is tested.

> Designing a fuzzy word matcher for zyWords.js.
>
> - Read the current matching code
> - Designing a fuzzy word matcher for zyWords.js.
> - Prototype Fuse typo matching and compare results
> - **Done**

Powered by Claude Exporter (https://www.ai-chat-exporter.net)
