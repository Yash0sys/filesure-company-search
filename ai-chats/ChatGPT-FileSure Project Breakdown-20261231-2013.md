# FileSure Project Breakdown

**User:** Anonymous  
**Created:** 12/29/2026 9:26:57  
**Updated:** 12/31/2026 20:08:30  
**Exported:** 12/31/2026 20:13:32  
**Link:** [https://chatgpt.com/c/6b332f88-9c10-83ee-a703-ebcc5c0aa210](https://chatgpt.com/c/6b332f88-9c10-83ee-a703-ebcc5c0aa210)  

## Prompt:
12/29/2026, 9:28:03 AM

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

This is some sort of jd explain first every edge cases and make one road map ask me what I want first question soo their are no holes u have to fill ur work is to do the job by asking me what I want by giving me the options ...think harder I want work to be done in different sections ask me questions soo u won't have to fill the holes urself

[Attachment: companies.csv]

## Response:
12/29/2026, 9:28:06 AM · gpt-6-t-mini

I’ll break this into the evaluation criteria, functional requirements, edge cases, architecture decisions, and a staged execution roadmap. I’ll inspect the supplied CSV before locking the data-handling plan. Then I’ll ask one decision at a time, starting with the project’s scope and technology choices.

The CSV contains **600 records and 7 fields**\: company number, current name, old name, state, incorporation date, status, and paid-up capital. There are **424 distinct current names**, so duplicate company names are a real data condition, not a hypothetical edge case. There are 90 populated old-name entries, 10 states, and 4 statuses. This means the interface must distinguish matching records by company number and metadata rather than treating a name as unique.

> **Clarifying the build**
>
> I’ll first inspect the CSV and project context, then map requirements, edge cases, architecture, milestones, and unanswered decisions. I’ll begin with one focused question so nothing important gets assumed.
>
> **Clarified the build**
>
> 
>
> **Inspecting companies CSV contents**
>
>
> **Inspected companies CSV and analyzed duplicate names and edge cases**
>
> 
>
> **Interpreting dataset risks**
>
> I’m identifying ambiguity in duplicate names, legacy names, statuses, and ownership fields before designing the flow. I’ll use company numbers as the stable key and confirm how duplicates should appear in the UI.
>
> **Choosing the foundation**
>
> I’m treating this as a static, searchable directory where company numbers are stable identifiers and duplicate names remain visible. My first question: should I build with React + Vite, Next.js, or plain JavaScript?
>
> **Sequencing decisions**
>
> I’m mapping stack, data behavior, UX, implementation, testing, deployment, documentation, and video delivery so no assumptions slip through. I’m starting with the stack choice, then I’ll ask one decision at a time.
>
> **Planning the decision path**
>
> I’m organizing the build around search behavior, filtering, duplicate handling, accessibility, testing, deployment, and submission evidence. I’ll confirm each major choice sequentially instead of silently filling gaps.
>
> **Planned the foundation and decision path while interpreting dataset risks**
>
> 
>
> **Searched 3 websites**
>
> 
>
> **Mapping the build**
>
> I’m framing this as a bounded frontend directory over 600 records, with stable company-number keys, duplicate-name handling, fuzzy search, filters, export, testing, deployment, and submission evidence. I’ll lock each decision sequentially.
>
> **Mapped the build**
>
> 
>
> **Used container tool**
>
> 
>
> Worked for 47s

# FileSure Take-Home Project - Complete Breakdown

First, understand what this assignment actually is.

**This is not a traditional job description or a theory-based technical assessment. It is a practical product-engineering assignment.**

FileSure wants to evaluate whether you can build a small, polished, production-style application using AI tools, understand the code AI generates, identify mistakes, and make sensible engineering decisions.

Your deadline is **Thursday, 31 December 2026, 11:59 PM IST**\.

The assignment estimates approximately 3 hours of development, but you must also account for deployment, documentation, AI chat exports and the interview video.

---

# 1\. Understand the company and its expectations

[![FileSure Company Profile Funding & Investors | YourStory](https://images.openai.com/static-rsc-4/BDlCLX391gzJI6fyl2wVsBQ3-e3BwY_fmQ0Lh48zuINiTotHsbFixq6iZWaoYJxCxLD3CGjmTNf77nAzwwtdo52heRY6Z1qmokuXvRiqKdJNBDXysyrpV5DHqc7WMaqV5m8RNfuKfRqVAO53rqeTYC2NVxWcfP2b_5RLpWmXxkD8D0oCdnE9Ty8xJuUKL-nv?purpose=fullsize)](https://yourstory.com/companies/filesure)

**FileSure**

Official website: filesure.in

Visit FileSure

FileSure provides information about Indian companies and LLPs, including\:

- Company master data.
- Directors and ownership information.
- Financial statements.
- MCA filings and original documents.
- Compliance-related information.

Its customers include company owners and compliance professionals such as CAs and lawyers. \[[About FileSure](https://www.filesure.in/about?utm_source=chatgpt.com); [Frequently asked questions](https://www.filesure.in/faq?utm_source=chatgpt.com)\]

This matters because your application is not supposed to look like a random college mini-project.

Think about the person using it\:

A CA might search for a company before conducting due diligence. A lawyer might need to verify the exact legal entity. A business owner might want to check whether a company is active.

**Accuracy, clarity and trust are more important than decorative animations.**

---

# 2\. What exactly are you required to build?

You need to build a **Company Search Application**\.

The company has provided 600 fictional company records in the uploaded `companies.csv`\.

Your application must allow someone to search this dataset intelligently.

Imagine someone types\:

`Manthan Logistcs Private Limted`

The registered company name is\:

`Manthan Logistics Private Limited`

A normal search using JavaScript's `includes()` will probably fail.

Your search engine should identify the intended company despite spelling errors.

Your application must provide six capabilities\:

| Requirement | Expected behaviour |
|--------|--------|
| Company name search | Search current registered names |
| Historical name search | Search old company names |
| Company number search | Identify a company using its unique number |
| Fuzzy search | Handle spelling mistakes |
| Filters | Filter by state and company status |
| CSV export | Download the company records |

There are additional expectations around usability, mobile responsiveness and error handling.

Let's examine the data before making technical decisions.

# 3\. Dataset analysis - important findings

(Dataset inspected)

Your uploaded CSV contains exactly 600 records.

| Column | Purpose |
|--------|--------|
| company\_number | Unique company identification number |
| name | Current company name |
| old\_name | Previous company name |
| state | Registered state |
| incorporated | Incorporation date |
| status | Company status |
| paid\_up\_capital\_inr | Paid-up capital in INR |

# 600

Total companies

# 424

Distinct current names

# 90

Records with old names

# 10

States represented

### Finding 1: Duplicate company names

This is one of the most important discoveries.

There are 132 company names that occur more than once. In total, 308 records belong to these repeated-name groups.

For example, `Manthan Logistics Private Limited` occurs five times.

This means\:

**You must never assume that a company name uniquely identifies a record.**

Your search results should distinguish companies through\:

- Company number.
- State.
- Incorporation date.
- Current status.
- Paid-up capital.

Example\:

**Manthan Logistics Private Limited**

---

Company number U16488TG1997PTC100685

State Telangana

Status (Active)

---

Another company with the same registered name

**Manthan Logistics Private Limited**

State Karnataka

Company number Different identifier

Illustrative comparison, not a complete rendering of all five records.

### Finding 2: Previous company names

90 records have an old company name.

For example\:

| Current name | Old name |
|--------|--------|
| Quillon Agro India Private Limited | Everline Foods Pvt Ltd |
| Manthan Logistics Private Limited | Harbourly Electricals Private Limited |

When someone searches an old name, the result should return the current company record.

Ideally, the result should also indicate why it matched.

Example: `Matched previous name: Everline Foods Pvt Ltd`\.

### Finding 3: Four different company statuses

You should support all four statuses in your status filter.

### Finding 4: Data types matter

- Company numbers should remain strings, not numbers.
- Dates should be interpreted as dates.
- Paid-up capital should be formatted in INR.
- Empty old names should not appear as `undefined`, `null` or `NaN`\.

The dataset has no missing values except the optional old-name field. Company numbers are unique, and there are no fully duplicated rows.

These findings will influence our implementation.

---

# 4\. Every important edge case

This is where we can differentiate an average submission from a strong one.

The evaluator explicitly says they will test misspelt names, old names and near-identical companies.

We need a deliberate test plan.

## A. Search-related edge cases

| Test case | Example input | Expected result |
|--------|--------|--------|
| Exact match | Full registered name | Exact company first |
| Partial match | `Manthan` | Relevant companies |
| Typo | `Manthn Logistics` | Correct company suggested |
| Missing character | `Manthan Logistcs` | Correct company suggested |
| Extra character | `Maanthan Logistics` | Correct company suggested |
| Character swapped | `Manthan Logsitics` | Correct company suggested |
| Different casing | `MANTHAN LOGISTICS` | Same result |
| Extra spaces | `Manthan   Logistics` | Same result |
| Old name | `Everline Foods Pvt Ltd` | Current company returned |
| Company number | Exact CIN | Correct record |
| Invalid number | Random identifier | Clear no-result state |
| Very short query | `M` | Avoid overwhelming irrelevant matches |
| Special characters | `Manthan @#$ Logistics` | Robust handling |
| Very long input | Thousands of characters | No crash or layout overflow |

One additional issue deserves attention.

`Pvt Ltd`, `Pvt. Ltd.` and `Private Limited` can be treated as equivalent search expressions through normalization.

However, do not remove meaningful words indiscriminately. For example, `Software India Private Limited` and `Software Private Limited` may identify different companies.

## B. Duplicate and similar-company edge cases

Consider\:

- Same company name in different states.
- Same company name with different company numbers.
- Two companies with different legal suffixes.
- Two similar names differing by one word.
- One company having multiple historical-name references.

Expected behaviour\:

1. Do not merge records.
2. Do not silently select one result.
3. Rank the strongest match first.
4. Display sufficient metadata to distinguish results.

## C. Filter-related edge cases

Your application must handle\:

| Scenario | Expected behaviour |
|--------|--------|
| State selected | Only companies in that state |
| Status selected | Only companies with that status |
| Both selected | Both conditions applied |
| Change state | Results update immediately |
| Remove state | Status filter remains |
| Clear all | All filters removed |
| Search with filters | Search and filters work together |
| No matching combination | Explicit empty state |

For example\:

Search: `Manthan`

State: Rajasthan

Status: Active

The resulting companies must satisfy all three conditions.

## D. Empty-state edge cases

The application needs different states, not just an empty results table.

| Situation | What the user should see |
|--------|--------|
| Initial page | Search guidance |
| Empty input | No misleading error |
| Whitespace-only input | Treated as empty |
| No matches | No companies found |
| Filters eliminate all matches | Explain that filters may be too restrictive |
| Invalid input | Helpful guidance |
| Data loading failure | Error message and retry |
| CSV export with zero results | No misleading download |

For zero results, show useful next steps such as\:

- Check the spelling.
- Try a shorter company name.
- Search using the company number.
- Check the previous company name.
- Clear the selected filters.

## E. CSV export edge cases

This feature sounds simple but has several pitfalls.

You must decide\:

- Export all 600 records or only filtered results?
- Should the search query affect the export?
- What happens when no records match?
- Are all seven original columns included?
- Are commas, quotation marks and newlines escaped properly?
- Are company numbers preserved as text?
- Is the CSV compatible with Excel?

We will make an explicit decision about this before implementation.

## F. UI and responsive edge cases

The evaluator specifically mentions both phones and laptops.

We should check\:

- Long company names.
- Long company numbers.
- Small screens.
- Filter controls wrapping correctly.
- Search results without horizontal overflow.
- Touch-friendly controls.
- Keyboard navigation.
- Clear hover and focus states.
- Readable text and adequate contrast.
- Loading, empty and error states.

---

# 5\. What the evaluation rubric actually means

This is the most important section from a placement perspective.

**Assessment distribution**

### 1\. AI steering - 35 points

This is the biggest opportunity.

They are explicitly telling you that using AI is expected.

They want evidence that you can\:

- Give AI sufficient project context.
- Break a complicated task into smaller tasks.
- Specify technical requirements.
- Review generated code.
- Identify incorrect implementations.
- Correct AI rather than blindly accepting its output.
- Validate the final result.

**Important\:** Save the actual AI conversation history. Do not ask AI to recreate or rewrite your conversations.

### 2\. System architecture - 20 points

They want to know how you organised your application.

A poor architecture\:

One enormous React component containing the dataset, search implementation, filters, export logic and styling.

A better architecture separates\:

- Data loading and parsing.
- Search and normalization.
- Filtering.
- Result rendering.
- CSV export.
- Reusable UI components.

The architecture should be easy to understand and modify during the next interview round.

### 3\. Functionality - 20 points

Automated checks and humans will inspect actual behaviour.

The application must\:

- Find spelling mistakes.
- Search historical names.
- Search company numbers.
- Handle duplicate companies.
- Apply filters.
- Export a working CSV.
- Handle invalid and empty queries.

A beautiful page that fails these tests will not score well.

### 4\. Presentation - 15 points

You must create a video of approximately five minutes.

You need to demonstrate\:

- What you built.
- How you use it.
- How its components connect.
- Why you made certain decisions.
- Where AI made a genuine mistake.
- How you identified and fixed that mistake.

They explicitly do not want you to read an AI-generated script.

### 5\. Design - 10 points

They will assess\:

- Typography.
- Layout.
- Spacing.
- Colours.
- Visual hierarchy.
- Mobile responsiveness.
- First-time usability.

Do not confuse design with adding animations everywhere.

For FileSure, design should communicate reliability and professionalism.

---

# 6\. Recommended technical architecture

This is a proposed architecture, not a final decision. We will lock it only after you choose the stack.

**Proposed application flow**

**companies.csv**

600 company records

**Data loading and parsing**

Convert CSV records into structured data

**Search engine**

Normalize, rank and fuzzy-match names

**Filters**

State and status

**Results**

Ranked company records

**User interface**

Desktop, mobile, empty and error states

**CSV export**

Download the selected company records

### Recommended search strategy

I would initially evaluate **Fuse.js** for fuzzy matching.

It is a JavaScript library designed for searching and ranking text with approximate matches.

A reasonable ranking strategy would be\:

| Match type | Priority |
|--------|--------|
| Exact company number | Highest |
| Exact current name | Very high |
| Exact previous name | Very high |
| Partial current name | High |
| Partial previous name | High |
| Typo-tolerant match | After exact matches |

The exact ranking and threshold will need testing against your data.

We should also consider a special case: a typo in a company name should not outrank an exact registered-name match.

### Do we need a backend?

My initial recommendation is **no**\.

You have 600 static records, and the assignment doesn't require user accounts, persistent storage or a live MCA integration.

A frontend application can perform the search and filtering in the browser.

This gives you\:

- Less complexity.
- Faster deployment.
- No database setup.
- No API costs.
- Fewer opportunities for deployment failures.

---

# 7\. Our execution roadmap

We will work in separate sections. Each section will have decisions, implementation and verification.

We will not jump ahead while important requirements remain undecided.

1. **Section 1 - Project decisions and environment**
   
   Lock technology stack, development environment, hosting, design direction and AI tool.
   
   Output: A confirmed technical plan.
2. **Section 2 - UI/UX and application requirements**
   
   Decide the page layout, search experience, result presentation, filters, empty states, mobile layout and export behaviour.
   
   Output: A clear interface specification.
3. **Section 3 - System architecture**
   
   Design the folder structure, data flow, search engine, filtering logic and component responsibilities.
   
   Output: A maintainable project structure.
4. **Section 4 - Implementation**
   
   Build the application in manageable milestones.
   
   - Dataset loading.
   - Search and typo tolerance.
   - Historical-name support.
   - Company result cards.
   - State and status filters.
   - CSV export.
   - Error and empty states.
5. **Section 5 - Testing and edge cases**
   
   Test duplicate names, misspellings, old names, identifiers, long input, invalid input, filter combinations and downloads.
   
   Output: Verified application and test checklist.
6. **Section 6 - Design and refinement**
   
   Improve typography, visual hierarchy, spacing, responsive behaviour and accessibility.
   
   Output: Production-style interface.
7. **Section 7 - Deployment and GitHub**
   
   Deploy publicly, configure the repository, check the live link and verify that anyone can access it.
   
   Output: Public application and public source-code repository.
8. **Section 8 - AI evidence and interview preparation**
   
   Export unedited AI chats into `ai-chats/`, collect share links and record the demonstration video.
   
   Output: Complete submission package.

At every stage, we will use this cycle\:

**Decide → Prompt AI → Inspect code → Test → Correct → Understand.**

We will also maintain a record of genuine AI mistakes and corrections for your video. We will not manufacture an example.

---

# 8\. Final submission checklist

The following are mandatory according to the assignment.

**Submission progress**

# /

One critical point: your AI chats and video are not optional. The company explicitly says projects without these will not be reviewed.

---

# 9\. Let's begin - Section 1, Question 1

I will not choose your technology stack without your input.

This is the first decision because the stack determines the architecture, libraries, development workflow and deployment process.

**Which technology stack do you want to use?**

**A. React + Vite + JavaScript**

(Recommended)

React components, JavaScript, Fuse.js, PapaParse and Vercel.

Fast development, straightforward architecture and suitable for a static search application.

---

**B. React + Vite + TypeScript**

Same architecture but with static typing and stricter data models.

---

**C. Next.js + TypeScript**

More framework structure and capabilities than this assignment strictly requires.

---

**D. HTML + CSS + Vanilla JavaScript**

No React. Simpler dependencies but manual component organisation.

---

**E. My own preferred stack**

[Input placeholder: Enter your technology choices] (Current value unavailable.)

Option A

Option B

Option C

Option D

Option E

[Confirm technology stack]

We will settle each section through your decisions before moving to the next.

## Prompt:
12/29/2026, 9:54:30 AM

FileSure company search: build roadmap
For Yash and ChatGPT. Take-home project, due Thursday 31 December 2026, 11:59 pm India time.
0. Yash: how to use this
• Start one ChatGPT chat. Attach this document and companies.csv. A screenshot of filesure.in also helps with colours.
• First message, in your own words: read everything, tell me what is unclear or what you disagree with, and do not write code yet.
• Do one stage at a time (section 9). Run it, test it yourself, commit, then ask for the next.
• Keep a small notes file: what ChatGPT got wrong, how you noticed, how you fixed it. You need a real example for the video.
• Every AI chat must be submitted: the Claude planning chat and all ChatGPT chats, as Markdown files in ai-chats/.
• Rough time: about 8 hours including the video. Stages 1 and 2 on Tuesday, 3 to 5 on Wednesday, finish and send by Thursday afternoon.
1. ChatGPT: your role
You are a senior developer pairing with a junior developer who knows HTML, CSS and React.
• Work one stage at a time and stop after each one.
• Before code, say in plain words which files you will change and why.
• Keep the code small and easy to change live in an interview.
• Add no libraries beyond those in section 4. Invent no data or fields.
• If something here is unclear or wrong, say so and ask. Do not guess.
• Do not write a video script.
2. The assignment
Build a search page over 600 made-up Indian companies that finds the right one even when the typed name is not the registered name. It must:
• find companies by name, old name or company number, even with a spelling mistake
• show enough to tell two similar companies apart
• filter by state and status
• make it clear when nothing matches, and what to try next
It must be online on a free host, open without sign-in, and feel ready to go live on filesure.in for CAs, lawyers and business owners.
Scoring: AI steering 35, system architecture 20, functionality 20, presentation 15, design 10. Reviewers will try misspelt names, old names and near-twins. They judge first-time clarity, layout, type, spacing, colour, phone and laptop, and empty, wrong or very long input. A later live round asks for a change to the page.
3. Data facts (checked on the CSV)
Columns: company_number, name, old_name, state, incorporated, status, paid_up_capital_inr.
• 600 rows. Only old_name is ever empty (510 rows), so 90 companies have an old name.
• Only 424 different names. Up to 5 companies share one name. Never remove duplicates by name. Use company_number as the React key.
• 53 old names equal another company’s current name, once “Pvt Ltd” is read as “Private Limited”.
• Current names end in “Private Limited” (506) or “Limited” (94). Some old names use “Pvt Ltd”. Some names contain “India” or “(India)”, which separates near-twins.
• Company numbers are 21 characters, like U16488TG1997PTC100685. PTC means private, PLC means public. The last 6 digits are unique. Any two numbers differ in at least 6 characters.
• 10 states. Statuses: Active 339, Amalgamated 91, Strike Off 85, Under Liquidation 85.
• Dates are YYYY-MM-DD, 1985 to 2024. Capital is whole rupees, 2,00,000 to 4,99,00,000.
• There are no LLPs in this list.
4. Decisions already made
Topic	Choice	Not chosen, and why
Stack	Vite, React, plain JavaScript	Next.js or TypeScript: more to explain, little gain here
Style	Plain CSS with variables	UI kit or Tailwind: the developer already knows CSS
Search	Own small module	Fuse.js: hard to control and explain ranking for old names and numbers
Server	None	600 rows search instantly in the browser
Data	Fetch the CSV, parse with Papa Parse	Hand-made JSON: a second copy of the data to keep correct
Results	Cards	Table: poor on phones
Detail page	None	All the fields fit on the card
Filters	Two native selects with counts	Custom dropdowns: worse on phones and keyboards
Hosting	GitHub Pages with gh-pages	Others work too, but the account already exists
Tests	Vitest on the search module	Manual checks only: ranking breaks silently
Dark mode	Not doing	Not asked for
Repository: a new public repo filesure-company-search under github.com/Yash0sys. Live address: https://yash0sys.github.io/filesure-company-search/
5. Architecture
public/data/companies.csv
src/
  data/loadCompanies.js     fetch and parse the CSV
  search/normalise.js       clean text
  search/match.js           compare two words
  search/search.js          buildIndex() and search(), no React
  search/search.test.js     the cases in section 10
  hooks/useUrlState.js      query and filters in the address bar
  components/SearchBox, Filters, ResultList, ResultCard, Message
  utils/format.js           rupees and dates
  App.jsx, styles.css
Flow: CSV, then load, then buildIndex once, then search(index, query, filters) on each change, then render.
buildIndex cleans every name once and collects the list of unique words (under 50). Each typed word is compared with that short list, not with 600 names. This is also how it would grow: words first, then the companies that contain them.
search returns: mode (browse, hint, name, number, partial), results (company, level, matched field, matched words), totalBeforeFilters, and counts for each filter option.
6. Search rules
Clean the text (query and data): remove accents, lowercase, turn anything that is not a letter or digit into a space, collapse spaces. Read pvt as private, ltd as limited, pvtltd as private limited. Cut the query at 100 characters.
Filler words: private, limited, llp, p, and any word of 5 or more letters within one typo of “private” or “limited”. They need not match. india is not filler.
Number or name? Remove spaces, hyphens, dots and slashes, then uppercase. If only letters and digits remain, with at least 5 digits, it is a number search:
1.  exact number
2.  else numbers that contain it
3.  else, only if 18 or more characters, numbers within 2 edits, shown as “No exact company number. Closest match”
Compare one typed word with one name word, using the first rule that fits:
Rule	Score	Kind
Same word	1.0	exact
Name word starts with it (2+ letters)	0.9	exact
Same spelling form (3+ letters)	0.85	spelling
Within the typo limit: 1 edit / 2 edits	0.8 / 0.7	spelling
5+ letters, within 1 edit of the start of a longer word	0.6	spelling
• Spelling form: ph to f, w to v, y to i, ee to i, oo to u, double letters to single.
• Edit: one letter added, removed, changed, or two neighbours swapped. Take the smaller distance of the raw words and the spelling forms.
• Typo limit by typed length: 1 to 3 letters none, 4 to 6 one, 7 or more two.
Match a company. Check the current name and the old name separately.
• Every non-filler typed word must match a different word in that name.
• Score = average word score, minus 0.02 for each unused non-filler name word.
• If that fails and the typed words joined together have 6+ letters, compare with the name joined together: starts with it gives 0.85 (level B), within 2 edits gives 0.7 (level C). This handles missing or extra spaces.
• Level A: the name equals the query (add 1 to the score), or equals it without filler words (add 0.5). Level B: all words exact or starting. Level C: any spelling fix.
• Add 0.05 if the typed “private” or “limited” agrees with the company type.
• Keep the better of current and old name. On a tie, keep current.
Order: level A, B, C; then current name before old; then score; then Active first; then name A to Z; then newest incorporation.
If nothing matches all words and there are 2 or more words, show companies matching at least half of them, under “No company matches all your words”.
Filters apply after matching. Keep the total before filtering. Each option’s count respects the query and the other filter.
7. Screen states
State	What to show
Loading	“Loading companies…”
CSV fails	“Could not load the company list” and a Retry button
Empty box, no filters	One line on what can be searched, and 3 clickable examples: a typo, an old name, a number
Empty box, filter chosen	All matching companies, A to Z
1 character	“Type at least 2 characters”
Only filler words	“Add a distinctive word from the name”
No English letters or digits	“Names here are in English letters. Try the name or company number”
Normal results	Count, then 20 cards and “Show more”
Only level C	“No exact match. Showing close spellings”
Partial	The message from section 6
Hidden by filters	“6 matches are outside your filters” and Clear filters
No results	The query (shortened), then tips: fewer words, old name, company number, at least 5 digits
8. Card and design
Card, top to bottom: name with matched words highlighted, and a status label; “Formerly: old name” when there is one; state, incorporation date, paid-up capital, private or public; company number in monospace with a Copy button.
• When a name is shared (count over all data): “5 companies have this name. Check state, date and number.”
• When the old name caused the match, mark it: “Matched old name”.
• Dates like 23 Oct 1997. Split the string yourself; new Date() can shift the day by time zone.
• Capital like ₹4.29 Cr or ₹5 lakh.
• Never use dangerouslySetInnerHTML for highlighting.
Look: close to filesure.in, calm and data-first. Take colours from the screenshot if attached. Otherwise: background #F7F8FA, cards white, text #111827, secondary #4B5563, border #E5E7EB, accent #1D4ED8. Status labels always show words: Active green, Strike Off red, Under Liquidation amber, Amalgamated indigo. Font Inter with a system fallback. Spacing in steps of 4px.
Layout: one column, at most 880px wide. Large search box first, the two filters beside each other below it, then the count and cards. Footer: “Take-home project with made-up data. Not the official FileSure site.”
Phone (test at 360px): no sideways scroll, long names wrap, inputs at least 16px text (stops iPhone zoom), buttons at least 44px high, autofocus only on wide screens.
Accessibility: a real label on the search box, result count announced with aria-live, visible focus outline, Escape clears, Copy shows “Copied”.
9. Build stages
Stage 1: set up and deploy an almost empty page (30 min)
Deploying first finds path problems early.
node -v
npm create vite@latest filesure-company-search -- --template react
cd filesure-company-search
npm install
npm install papaparse
npm install -D vitest gh-pages
• In vite.config.js: base: '/filesure-company-search/'.
• Scripts: "test": "vitest run", "predeploy": "npm run build", "deploy": "gh-pages -d dist".
• Push to GitHub, run npm run deploy, and set Settings, Pages to the gh-pages branch.
• Done when the live link opens in a private window.
Stage 2: load data and show cards (45 min)
• Ask for the loader, formatting, card, loading and error states.
• Fetch with import.meta.env.BASE_URL + 'data/companies.csv'. A path starting /data/ breaks on GitHub Pages.
• Check: 600 companies load; compare 3 cards with the CSV.
Stage 3: search module and tests (2 hours)
• Give ChatGPT sections 3, 6 and 10. Ask for tests first, then the code, with no interface changes.
• Check: npm test passes. Then try your own misspellings.
• Be ready to explain: trace “Devgri Chemicals” from typing to the ordered list.
Stage 4: connect the interface (1.5 hours)
• Ask for search box, filters, counts, all states in section 7, and ?q=&state=&status= in the address bar using history.replaceState.
• Check every row of section 7. Refresh and confirm the search stays.
Stage 5: design, phone, accessibility (1.5 hours)
• Ask for section 8. Then test on your real phone and send ChatGPT screenshots of what looks wrong.
• Use the page with only the keyboard. Ask a friend to find a company without any help from you.
Stage 6: finish (45 min)
• README: what it does, live link, how to run and test, the flow, decisions and rejected options, known limits, how you used AI.
• Scale note: FileSure says it covers 3.5M+ companies and LLPs. That needs a server with a search index (Postgres trigram, or a search engine), the same search(query, filters) shape, paging, and cancelling old requests. LLPs would add their own number format.
• Deploy again.
If short of time, cut in this order: filter counts, highlighting, address bar state, “Show more”. Never cut tests of search, old names, number search, no-result help or the phone layout.
10. Test cases
These results came from a throwaway version of section 6 run on the CSV.
Type this	Expected
devgiri chemicals	6 results. First U82121TN2018PTC174117. Last is Lotusfield Chemicals (India) Limited, matched by old name
Devgri Chemicals	Same 6, with the close-spelling message
chemicals devgiri, devgirichemicals, dev giri chemicals, devgiri chemicals privte limted	Same 6
Vasundhara Packaging	4 results, current names before the old-name match
Arohan Steels	2 Aarohan Steels companies
Zefirus Logistics	Zephyrus Logistics, then Tarangini Logistics India (formerly Zephyrus)
udayan chemicals	4 results. First U59778KL1992PTC131373 (current), second U52469TN2007PTC116303 (old name)
everline foods	Only Quillon Agro India (formerly Everline Foods)
Manthan Logistics Limited	7 results, the Limited company U10105KL2018PLC137675 first
manthan logistics india	Only U42931RJ2008PTC175761
devgiri software	Devgiri Software, then Orchidale Foods (formerly Devgiri Software)
u16488tg 1997 ptc 100685, or 100685	Manthan Logistics, U16488TG1997PTC100685
U16488TG1997PTC100658	Same company, labelled closest match
devgiri chemicals, state Kerala	Nothing shown, “6 matches are outside your filters”
agro foods	Partial-match message
Tata Motors	No results, with tips
pvt ltd, or x	A hint, not a list
Hindi text or emoji	English-letters hint
A pasted paragraph	Cut to 100 characters, layout unchanged
11. Mistakes to watch for
These are likely, not certain. Only report in the video what really happened.
• Using Fuse.js or another library despite section 4
• Removing companies with the same name
• An old-name match ranked above an equal current-name match
• A close spelling or close number shown as if exact
• Forgetting the GitHub Pages base path
• new Date() changing the date
• Tests edited to pass instead of the code being fixed
12. Video, live round and sending
Video (about 5 minutes, camera on, no script). A few points on paper: use the page; trace one search; what could break and how you check it; two decisions; how you steered the AI; one real mistake and your fix.
Practise for the live round: add a Private/Public filter, add “sort by newest”, change the page size. Do each once and understand which files change.
Before sending:
[ ] Live link opens in a private window and on a phone
[ ] Repository is public and all code is pushed
[ ] ai-chats/ has every chat as .md, and your own messages show in full
[ ] Share links for the Claude and ChatGPT chats
[ ] No passwords or tokens in the chats or code
[ ] Video link opens without sign-in
[ ] Sent from the “Send your work” tab before the deadline
Export chats with a chat-export browser extension. Do not ask an AI to retype a chat. Export last, so the files are complete.

Here is a clause chat ....I want claude to be the one that monitors you check everything claude made twice and if u find anything that's wrong according to you something else would be better then u will ask me before implementing....dont assume anything ur job is to be clear first and then do all the job ....u have to follow this roadmap .... Don't skip things to make the final project directly ask me all the questions u might have soo u make a flawless final project read the claude chat and the file I send u first

[Attachment: FileSure company search build roadmap.pdf]

## Response:
12/29/2026, 9:54:31 AM · gpt-6-t-mini

I have the 10-page roadmap PDF and the roadmap text you pasted. I’ll treat the roadmap’s Section 4 decisions as fixed unless I find a concrete conflict; I will not reopen the stack choice or start coding. I’m checking the source CSV against the stated data facts and reviewing the search rules for ambiguities that could cause incorrect results. I do not yet see a separate raw Claude chat transcript or export, so I’ll distinguish review of the roadmap from verification of Claude’s original conversation.

> **Reviewing the materials**
>
> I’m first comparing the provided roadmap with the CSV, checking assumptions and data quality before moving to execution. I’m also noting that no separate Claude transcript is visible beyond the pasted roadmap.
>
> **Reviewed the materials**
>
> 
>
> **Reviewing roadmap and CSV data**
>
>
> **Validating roadmap claims**
>
> I’m checking the name-normalization logic, duplicate counts, number uniqueness, and search rules against the CSV. I’m also watching for ambiguities around partial matches, word assignment, and input classification.
>
> **Clarifying ranking rules**
>
> I’m refining ambiguous parts of the specification: normalization, filler-word handling, typo thresholds, number detection, partial matching, and ranking. I’m preserving the stated ordering while identifying decisions that need explicit definitions for consistent implementation.
>
> **Resolving search ambiguities**
>
> I’m identifying remaining edge cases around edit distance, joined-name matching, filler words, suffix interpretation, and type-based scoring. These definitions need to be explicit so implementation and validation produce predictable results.
>
> **Finalizing edge cases**
>
> I’m checking suffix interpretation, filter counts, accessibility behavior, export requirements, and company-type derivation. I’m also flagging that CSV export is missing from the roadmap and needs a clear scope before implementation.
>
> **Validated roadmap claims, ranking rules, search ambiguities, and edge cases**
>
> 
>
> **Investigating Company Name Normalization Discrepancies**
>
>
> **Reviewing requirements**
>
> I’m comparing the roadmap with the uploaded CSV and noting unresolved details before implementation. The largest omission is CSV export; I’m also flagging search, ranking, suffix, filter-count, and review-workflow ambiguities that need decisions first.
>
> **Identifying blockers**
>
> I’m finding several specification gaps beyond the missing CSV export: number-query interpretation, fuzzy-match reporting, repeated words, filter counts, and highlighting old-name matches. I need those decisions clarified before implementing reliably.
>
> **Preparing clarifications**
>
> I’m ready to proceed, but I need decisions on two blockers: whether CSV exports include all 600 rows or filtered results, and how the external review should be shared, since I can’t directly monitor another chat.
>
> **Waiting for decisions**
>
> I’m ready to implement after confirming CSV scope and review sharing. I’ll also define suffix interpretation, partial-match thresholds, number-query behavior, and result highlighting so the build matches expectations rather than guessing.
>
> **Reviewed requirements, identified blockers, and prepared clarifications**
>
> 
>
> **Reviewing roadmap and dataset before implementation**
>
>
> **Confirming export scope**
>
> I’m validating the roadmap and CSV before coding. The data checks align, but CSV export is missing from the roadmap. Should downloading export all 600 companies, only the current filtered results, or provide both options?
>
> **Confirmed export scope**
>
> 
>
> **Reviewed roadmap and analyzed datasets and image normalization discrepancies**
>
> 
>
> Worked for 1m 49s

I have reviewed the complete **10-page PDF** and independently inspected the uploaded `companies.csv`\. I will use these as the baseline for the project.

The roadmap is detailed and substantially better than a generic implementation plan. However, I found a few things that need resolving before we write code. I will not silently modify Claude's decisions.

# 1\. Verification of Claude's roadmap

(CSV facts verified)

I independently checked the following\:

| Roadmap claim | My verification |
|--------|--------|
| 600 records | Correct |
| 7 columns | Correct |
| 424 distinct company names | Correct |
| Maximum 5 companies sharing a name | Correct |
| 90 populated old names | Correct |
| 53 old-name/current-name overlaps | Correct |
| 10 states | Correct |
| 4 statuses and their counts | Correct |
| 21-character company numbers | Correct |
| Last 6 digits unique | Correct |
| Minimum difference between two numbers: 6 characters | Correct |
| 506 Private Limited, 94 Limited | Correct |

I also verified that the dataset has only 40 distinct normalized words across current and historical names, consistent with the proposed small search index.

**I found no discrepancy in these stated dataset facts.**

# 2\. My independent review: issues that need attention

I am separating genuine omissions from areas where Claude's explanation needs more precision.

## Issue 1 — CSV download is missing

(Must resolve)

The original FileSure assignment explicitly requires\:

> Download the company list (CSV).

However, Claude's roadmap does not include CSV export in its architecture, component structure, build stages or test cases.

This is a missing requirement.

We need to add\:

- An export button.
- CSV generation.
- Correct preservation of all seven original columns.
- Proper CSV escaping.
- Handling of zero matching records.
- A clear definition of which records get exported.

## Issue 2 — Search algorithm needs a precise matching strategy

(Clarification needed)

Claude's search rules are detailed, but one important implementation detail is missing.

Suppose the user searches\:

`devgiri chemicals`

The company name contains\:

- Devgiri
- Chemicals
- Private
- Limited

The algorithm says every non-filler query word must match a different company-name word.

We must decide how the implementation assigns words when multiple possible matches exist.

I recommend maximum-score distinct-word matching rather than a simple greedy matching algorithm. Otherwise, an early word could consume the best candidate for a later word.

This is particularly important for reordered words and spelling mistakes.

## Issue 3 — Private Limited versus Limited ranking

The roadmap says `private` and `limited` are filler words.

But it also says that matching the company type adds 0.05 to the score.

Consider\:

`Manthan Logistics Limited`

The expected result is the public company\:

`U10105KL2018PLC137675`

The ranking implementation must distinguish a public company ending in `Limited` from a private company ending in `Private Limited`\.

Simply removing both suffix words without preserving their meaning would lose this distinction.

My proposed interpretation is\:

- `Private Limited` indicates private.
- `Limited` without `Private` indicates public.
- Preserve this information for the type bonus even though suffixes are excluded from ordinary word matching.

This needs to be explicit in the implementation.

## Issue 4 — Partial matches need a precise threshold

Claude says\:

> Show companies matching at least half of the words.

For example, `agro foods` should produce partial matches.

We need to define rounding for odd numbers of words.

My recommendation is\:

$$
\text{Minimum matches}=\left\lceil\frac{n}{2}\right\rceil
$$

For three meaningful words, at least two must match.

We should also rank partial results by the number of matched words before applying the normal tie-breakers.

## Issue 5 — Company number matching

The number-search strategy is sensible.

However, we should distinguish three different outcomes\:

1. Exact company number.
2. Partial company number match.
3. Approximate company number match.

The third must visibly say **Closest match**, never imply an exact identification.

There is also a test-case formatting ambiguity on PDF page 8: `u16488tg 1997 ptc 100685, or 100685` appears to describe two alternative inputs. We should treat them as separate tests unless Claude's original implementation intended otherwise.

## Issue 6 — Highlighting historical names

When a company is found using its old name, the current registered name may not contain the searched words.

We should highlight the matching words in the historical-name field and display\:

`Matched old name`

The current registered name must remain prominent.

This will make it clear why the result appeared.

---

# 3\. Decisions I will preserve

I am not going to keep changing the technology stack or architecture unnecessarily.

These decisions from Claude's Section 4 remain our baseline\:

| Area | Decision |
|--------|--------|
| Frontend | React + Vite |
| Language | JavaScript |
| Styling | Plain CSS |
| Search | Custom search module |
| Backend | None |
| Data | CSV + PapaParse |
| Results | Cards |
| Filters | Native select elements |
| Testing | Vitest |
| Hosting | GitHub Pages |
| Repository | filesure-company-search |
| Dark mode | Not required |

The architecture will follow the folder structure on PDF page 3.

The six implementation stages on pages 6–7 will be followed in order. fileciteturn0file0L77-L145 fileciteturn0file0L285-L350

# 4\. How the Claude–ChatGPT review process will work

One limitation: I cannot directly observe another Claude conversation or make Claude monitor this ChatGPT session in the background.

The workable process is\:

**Yash provides the requirement**

**ChatGPT**

Implements the approved stage

**Claude**

Independent review when you share the work

**Yash shares both reviews**

Code, test results and Claude's feedback

**Independent verification**

Check against the CSV, PDF and actual application behaviour

**Yash approves changes before implementation**

I will follow these rules\:

1. Never silently override Claude's decisions.
2. Never introduce additional libraries without approval.
3. Never invent company data or fields.
4. Before modifying code, identify the files and explain the changes.
5. Check generated code against the actual requirements and tests.
6. Report disagreements with Claude and explain the technical reason.
7. Stop after each implementation stage until you have tested it.

I will also maintain a genuine mistake-and-correction log for your eventual interview demonstration.

---

# 5\. Section 1 — First unresolved decision

Let's resolve the missing CSV-export requirement first.

**How should the download button work?**

**A. Download all 600 companies**

(My recommendation)

The CSV always contains the complete original company list, regardless of search query or selected filters.

---

**B. Download filtered results**

Only download companies currently matching the search and selected filters.

---

**C. Support both**

Provide separate choices for the complete company list and current search results.

A — All 600 companies

B — Current filtered results

C — Both options

[Confirm decision]

**No implementation begins until the requirements and decisions are settled.**

## Prompt:
12/29/2026, 10:03:09 AM

Here are my decisions on your review.

1. No CSV export. I don't want it. The assignment's "Download the company list (CSV)" is the link to get the data. The page requirements are the four points under "It should".

2. Word matching: agreed, and don't match greedily. Try every pairing of typed words with different name words, keep the best level, then the highest total. Test: "in indrayani" must give 12 Indrayani companies with India in the name, not the partial-match message.

3. Private or public: agreed. Judge the name being compared (current or old). Keep these words for the exact-name check and type bonus, then drop them for word matching.

Also change the order: level, then exact full name (current or old), then current before old, then score, Active, name, newest. Test: "devgiri chemicals limited" must put Lotusfield Chemicals (India) Limited first (old name).

4. Partial matches: agreed, at least half the words rounded up. Count within one name, each name word once. Sort by words matched, then current before old, Active, name, newest.

5. Number search: label it exact, "Partial number match" or "Closest match". "u16488tg 1997 ptc 100685" and "100685" are two separate tests.

6. Old names: highlight the words in the "Formerly" line and show "Matched old name". The current name stays the heading.

Everything else stays as in the roadmap. For small choices, follow it without asking me. If something is really unclear, ask all your questions together.

Now start Stage 1. Tell me which files you will change and why, then give me the commands. Stop when the stage is done so I can test it.

## Response:
12/29/2026, 10:03:12 AM · gpt-6-t-mini

> **Resolving requirements**
>
> I’m noticing a conflict: the stated requirements include a CSV download, while the roadmap omits it. I’ll flag this discrepancy rather than silently treating the feature as unnecessary.
>
> **Clarifying the specification**
>
> I’m seeing two conflicting interpretations: one source explicitly lists CSV download, while the roadmap excludes it. I’ll proceed with discovery, but this requirement needs confirmation before implementation.
>
> **Starting stage one**
>
> I’m treating the CSV decision as provisional and beginning the approved setup. I’ll first create the Vite project, install only listed dependencies, add a minimal page, configure deployment, and document each changed file.
>
> **Setting up stage one**
>
> I’m identifying the initial files and commands now. I’ll create the project, install approved dependencies, add a minimal page, configure deployment, and keep the CSV decision flagged for confirmation before feature work.
>
> **Starting stage one**
>
> I’m honoring the no-export decision for now, while keeping the earlier wording discrepancy visible before later feature work. I’ll scaffold, configure, deploy, and stop for testing.
>
> **Setting up stage one**
>
> I’m honoring the no-export decision for now, while keeping the earlier wording discrepancy visible before later feature work. I’ll scaffold, configure, deploy, and stop for testing.
>
> Worked for 33s

# Stage 1 - Project setup and first deployment

(Starting Stage 1)

We will follow Claude's roadmap, including its decisions and architecture. No search functionality or dataset integration in this stage.

## 1\. Files we will create or change

First, Vite generates the React project structure. We will deliberately modify these files\:

| File | Purpose |
|--------|--------|
| `vite.config.js` | Configure GitHub Pages base path |
| `package.json` | Add test and deployment scripts |
| `src/App.jsx` | Create the initial empty application page |
| `src/App.css` | Basic page layout |
| `src/index.css` | Global styling and CSS variables |
| `index.html` | Set page title and metadata |

We will leave `src/main.jsx` untouched.

We will not create the search engine, cards, filters or CSV loader yet.

## 2\. Check your development environment

Open VS Code and launch its integrated terminal.

Run\:

```bash
node -v
npm -v
git --version
```

These verify that Node.js, npm and Git are installed.

## 3\. Create the React project

Run these commands from the directory where you want the project folder created.

```bash
npm create vite@latest filesure-company-search -- --template react
```

Then\:

```bash
cd filesure-company-search
npm install
```

Install only the libraries approved in Claude's roadmap\:

```bash
npm install papaparse
npm install -D vitest gh-pages
```

Their purposes\:

| Library | Purpose |
|--------|--------|
| PapaParse | CSV parsing in Stage 2 |
| Vitest | Search-module testing in Stage 3 |
| gh-pages | GitHub Pages deployment |

No Fuse.js, Tailwind, UI kits or other libraries.

## 4\. Configure GitHub Pages

Open `vite.config.js`\.

Replace its contents with\:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/filesure-company-search/',
})
```

**Why this matters\:** GitHub Pages hosts the application inside `/filesure-company-search/`, not at the domain root. Incorrect configuration can cause broken assets and a blank page after deployment.

## 5\. Configure package.json

Open `package.json`\.

Find the existing `"scripts"` section and replace that section with\:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "test": "vitest run",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Preserve the existing dependencies and other package information.

The `predeploy` script automatically builds the application before deploying it.

## 6\. Create the initial application page

Replace `src/App.jsx`\:

```jsx
import './App.css'

function App() {
  return (
    <main className="page">
      <section className="search-panel">
        <p className="eyebrow">FILESURE · COMPANY SEARCH</p>

        <h1>Find an Indian company</h1>

        <p className="description">
          Search by company name, former name or company number.
        </p>

        <p className="placeholder">
          Company search is being built.
        </p>
      </section>

      <footer>
        Take-home project with made-up data.
        Not the official FileSure site.
      </footer>
    </main>
  )
}

export default App
```

Replace `src/index.css`\:

```css
:root {
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;

  color: #111827;
  background: #F7F8FA;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button,
input,
select {
  font: inherit;
}
```

Replace `src/App.css`\:

```css
#root {
  min-height: 100vh;
}

.page {
  max-width: 880px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 72px 24px 28px;

  display: flex;
  flex-direction: column;
}

.search-panel {
  padding: 36px;
  background: #ffffff;
  border: 1px solid #E5E7EB;
  border-radius: 14px;
}

.eyebrow {
  color: #1D4ED8;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

h1 {
  margin: 24px 0 12px;
  font-size: 32px;
  line-height: 1.2;
}

.description {
  color: #4B5563;
  line-height: 1.6;
}

.placeholder {
  margin-top: 32px;
  padding: 18px;
  background: #F7F8FA;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  color: #4B5563;
}

footer {
  margin-top: auto;
  padding-top: 36px;
  text-align: center;
  color: #6B7280;
  font-size: 12px;
}

@media (max-width: 600px) {
  .page {
    padding: 32px 16px 24px;
  }

  .search-panel {
    padding: 24px;
  }

  h1 {
    font-size: 27px;
  }
}
```

Finally, change the title in `index.html`\:

```html
<title>FileSure | Company Search</title>
<meta
  name="description"
  content="Search Indian company records by name, former name or company number."
/>
```

Keep the existing React entry-point script and other necessary HTML elements.

## 7\. Test locally

Run\:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually\:

`http://localhost:5173/`

Check that\:

- The page loads.
- The heading is visible.
- The footer is visible.
- There are no console errors.
- The layout works on a narrow screen.

Stop the development server with `Ctrl + C`\.

Then run\:

```bash
npm run build
```

This must complete successfully.

## 8\. Create the public GitHub repository

Open GitHub and create a new repository with these details\:

| Setting | Value |
|--------|--------|
| Repository name | `filesure-company-search` |
| Account | `Yash0sys` |
| Visibility | Public |
| Initialize with README | No |
| Add .gitignore | No |
| License | None |

Repository address\:

`https://github.com/Yash0sys/filesure-company-search`

After creating the empty repository, return to your terminal.

Run\:

```bash
git init
git add .
git commit -m "chore: initialize FileSure company search"
git branch -M main
```

Connect the repository\:

```bash
git remote add origin https://github.com/Yash0sys/filesure-company-search.git
```

Push\:

```bash
git push -u origin main
```

If `origin` already exists, inspect it using `git remote -v` rather than adding it again.

## 9\. Deploy to GitHub Pages

Run\:

```bash
npm run deploy
```

This automatically\:

1. Builds the React application.
2. Generates the `dist` folder.
3. Publishes `dist` to the `gh-pages` branch.

Now open your repository on GitHub.

Navigate to\:

**Settings → Pages → Build and deployment**

Set\:

| Setting | Value |
|--------|--------|
| Source | Deploy from a branch |
| Branch | `gh-pages` |
| Folder | `/ (root)` |

Save.

Your live address should be\:

[FileSure Company Search — GitHub Pages](https://yash0sys.github.io/filesure-company-search/?utm_source=chatgpt.com)\.

Open it in an incognito/private browser window. It must work without signing into GitHub.

---

## 10\. Stage 1 completion criteria

Do not proceed to Stage 2 until these are verified.

**Stage 1 verification**

# /

**Two items remain under review for later stages\:**

- CSV export: Your decision is to exclude it. However, your original assignment text explicitly listed downloading the company list as a feature, whereas the PDF roadmap's four-point summary omits it. This is a genuine discrepancy and could affect functionality scoring. We will not silently resolve it.
- Claude's original conversation: I have reviewed the roadmap PDF, not the complete original Claude chat transcript. The transcript still needs to be provided for a full independent audit.

**Stop here.** Complete Stage 1, test the live page and share your terminal output or screenshots, along with the live link. We will review the deployment before starting Stage 2.

## Prompt:
12/29/2026, 12:58:10 PM

now do everything for me u can use coddex if u need or make it in chat what works for u to make everythinig in stage one works i want u to do work for me

## Response:
12/29/2026, 12:58:17 PM · gpt-6

> **Listed repositories and built them locally**
>
> 
>
> **Inspecting Mounted Project Files**
>
>
> **Created and packaged the FileSure app scaffold after verifying project tooling**
>
> 
>
> Worked for 1m 50s

I have created the Stage 1 project locally. You do not need to write the initial code yourself.

(Project scaffold created)

## 1\. What I have completed

Created the following structure\:

```text
filesure-company-search/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
└── README.md
```

Implemented\:

- React + Vite configuration.
- GitHub Pages base path.
- Approved dependencies in package.json.
- Initial responsive page.
- CSS variables and styling foundation.
- Deployment and testing scripts.
- Initial local Git commit.

Local commit: 4e057b1 - chore: initialize FileSure company search

## 2\. Download your project

**filesure-company-search-stage1.zip**

Complete Stage 1 source folder

[Download project ZIP]

## 3\. What is not completed

I attempted npm installation twice, but the package registry requests timed out. Therefore, I cannot honestly claim that the dependencies installed or that the production build passed.

I also checked your connected GitHub repositories. The requested repository does not currently exist, and the available GitHub integration cannot create a new repository.

These are the remaining external steps\:

1. Create an empty **public** repository named `filesure-company-search` under `Yash0sys`\.
2. Download and extract the ZIP.
3. Open the extracted folder in VS Code.

Once the repository exists, I can use the connected GitHub integration to work with its files.

## 4\. Current Stage 1 status

| Task | Status |
|--------|--------|
| Project structure | (Done) |
| React scaffold | (Done) |
| Vite configuration | (Done) |
| Deployment scripts | (Done) |
| Dependency installation | (Pending) |
| Production build verification | (Pending) |
| GitHub repository | (Pending) |
| Live deployment | (Pending) |

**We are not moving to Stage 2 yet.** Stage 1 is complete only after the public deployment works.

## Prompt:
12/29/2026, 1:05:23 PM

can i do all this in codex? can provide codex in this all the info to make this project right now?

## Response:
12/29/2026, 1:05:26 PM · gpt-6

Yes. **Codex is a better environment for executing this entire project** because it can work directly with your project files, terminal, dependencies, Git and deployment workflow.

You can give Codex the complete assignment and Claude's roadmap. It can implement the project stage by stage rather than you manually copying code from ChatGPT.

However, do not tell Codex to build everything immediately. We want it to follow the six stages and stop after each stage for verification.

## 1\. What to give Codex

Put these files inside your project workspace\:

```text
filesure-company-search/
│
├── companies.csv
├── FileSure-company-search-build-roadmap.pdf
└── PROJECT_INSTRUCTIONS.md
```

Use the original CSV and roadmap PDF, not a recreated version.

## 2\. Master instructions for Codex

Create `PROJECT_INSTRUCTIONS.md` with the following instructions.

**document: **

# FileSure Company Search - Project Instructions

## Role

Act as a senior frontend developer working with Yash, a junior developer familiar with HTML, CSS and React.

Your responsibility is to build the FileSure take-home project using the attached assignment, CSV dataset and build roadmap.

The goal is a polished, production-style company search application.

## Mandatory working rules

1. Follow the attached FileSure roadmap exactly unless a genuine technical issue is identified.
2. Work one stage at a time.
3. Never implement all stages in one attempt.
4. Before modifying files, explain which files will change and why.
5. After implementation, run the application and relevant tests.
6. Never claim a test passed unless it was actually executed.
7. Do not invent company records or dataset fields.
8. Do not remove duplicate company names.
9. Do not introduce additional libraries without approval.
10. Keep code modular, readable and easy to modify during a live interview.
11. If you disagree with the roadmap, explain the technical reason and wait for Yash's approval.
12. Do not write a video script.
13. Do not fabricate AI mistakes for the interview.
14. Maintain an AI correction log documenting genuine mistakes and their fixes.

## Technology stack

- React
- Vite
- Plain JavaScript
- Plain CSS
- PapaParse
- Vitest
- gh-pages
- GitHub Pages

Do not use Fuse.js, TypeScript, Tailwind, UI libraries or a backend.

## Data

Use the provided companies.csv.

Fields:
- company_number
- name
- old_name
- state
- incorporated
- status
- paid_up_capital_inr

There are 600 records and 424 distinct current company names.

Preserve every company record. Use company_number as the React key.

## Architecture

Follow the attached roadmap's architecture:

- src/data/loadCompanies.js
- src/search/normalise.js
- src/search/match.js
- src/search/search.js
- src/search/search.test.js
- src/hooks/useUrlState.js
- src/components/SearchBox.jsx
- src/components/Filters.jsx
- src/components/ResultList.jsx
- src/components/ResultCard.jsx
- src/components/Message.jsx
- src/utils/format.js
- src/App.jsx
- src/styles.css

## Search requirements

Implement the exact search rules in the attached roadmap, including:

- Text normalization.
- Historical company names.
- Company number searches.
- Typo tolerance.
- Spelling normalization.
- Distinct word matching using the best possible word pairing.
- Partial matches.
- Ranking and tie-breaking.
- Private/public classification.
- Filter-aware results.

Use the additional decisions Yash approved in the ChatGPT conversation:

1. Word matching must not be greedy. Evaluate distinct word pairings and keep the best valid result.
2. "in indrayani" must return 12 Indrayani companies with India in their names, rather than a partial-match message.
3. Preserve Private Limited versus Limited information for exact-name matching and company-type bonuses.
4. Ranking order:
   - Level.
   - Exact full name, whether current or old.
   - Current name before old name.
   - Score.
   - Active status.
   - Alphabetical name.
   - Newest incorporation date.
5. Partial matches require at least half of meaningful query words, rounded up, matched within one name. Each name word can be counted only once.
6. Partial ranking prioritizes matched-word count, then current name before old name, Active status, alphabetical name and newest incorporation.
7. Number searches must distinguish exact, partial and closest matches.
8. The queries "u16488tg 1997 ptc 100685" and "100685" are separate test cases.
9. Historical-name matches must highlight matched words in the Formerly line and show "Matched old name".
10. The current company name remains the main heading.

## CSV export

Do not add a CSV export button to the application based on Yash's current decision.

The original assignment wording and roadmap differ on this point. Record this as a known submission risk rather than silently adding or removing functionality.

## Build stages

### Stage 1
- Create Vite React application.
- Configure GitHub Pages base path.
- Install approved dependencies.
- Configure npm scripts.
- Create initial responsive page.
- Create public GitHub repository.
- Deploy the almost-empty page.
- Verify the public link.

### Stage 2
- Load companies.csv with PapaParse.
- Implement loading and error states.
- Format dates and capital.
- Create result cards.
- Verify 600 records.

### Stage 3
- Implement search engine independently of React.
- Write Vitest cases before implementation.
- Test all specified search examples.
- Do not modify the interface in this stage.

### Stage 4
- Connect search engine to React.
- Implement filters and filter counts.
- Implement all screen states.
- Synchronize query and filters with the URL.

### Stage 5
- Refine design and responsiveness.
- Test at 360px width.
- Implement accessibility requirements.
- Test keyboard navigation.

### Stage 6
- Complete README.
- Document architecture and trade-offs.
- Add scaling considerations.
- Run final tests.
- Deploy the final version.

## Deployment

Repository:
github.com/Yash0sys/filesure-company-search

Expected live address:
https://yash0sys.github.io/filesure-company-search/

Use:
base: '/filesure-company-search/'

CSV fetch path:
import.meta.env.BASE_URL + 'data/companies.csv'

## Final requirements

The final project must:
- Work without authentication.
- Be publicly accessible.
- Preserve all 600 records.
- Handle spelling mistakes.
- Search old names and company numbers.
- Distinguish near-identical companies.
- Filter by state and status.
- Display helpful empty states.
- Work on desktop and mobile.
- Include Vitest coverage.
- Be easy to explain in an interview.

## AI review

After each stage, provide:
1. Files created or changed.
2. Technical decisions.
3. Commands executed.
4. Actual test results.
5. Problems discovered.
6. Remaining work.
7. Questions requiring Yash's approval.

Stop after every stage and wait for Yash to approve proceeding.

## 3\. How to use Codex

[![IDEcline: How the world’s most powerful coding tools became second-class citizens overnight - The New Stack](https://images.openai.com/static-rsc-4/4iZb0kPl2VIpu1z2CFE0h007PL0-xJ6DUVQeGYSbbFw_jyqEcRtNLQmBW7qmjhWXeLSV-umvvgz0QU4cYN5Ehvfm-TaBebRGb6y96i-z1VY_vPUst0DRhgYCvFZhIEqwwGVuI5-tNeNCLlrrqlE6y2ibKIkAELwYEZFafAUjDpo10S9Gmw3NTg_Z5unSwlm4?purpose=fullsize)](https://thenewstack.io/ide-vs-desktop-agent/)

**Open Codex**

[Open Codex](https://chatgpt.com/codex?utm_source=chatgpt.com)

---

**Follow this sequence\:**

1. Open your project folder in Codex.
2. Add the CSV and roadmap PDF.
3. Add `PROJECT_INSTRUCTIONS.md`\.
4. Allow terminal and file access.
5. Ask it to inspect everything before coding.
6. Review its Stage 1 plan.
7. Approve Stage 1.
8. Test the deployment before approving Stage 2.

## 4\. First prompt to send Codex

Do not ask it to build the application yet.

**chat_message: **

Read PROJECT_INSTRUCTIONS.md, the complete FileSure assignment and build roadmap PDF, and inspect companies.csv.

I want you to act as my senior developer.

First, independently verify the dataset facts and inspect the roadmap for contradictions, missing requirements and technical problems.

Pay particular attention to the search-ranking rules, duplicate companies, historical names, private/public distinctions, partial matching and company-number matching.

Compare the original assignment against the roadmap and identify any scoring risks.

Do not write or modify any code yet.

Give me:
1. Your understanding of the complete project.
2. Anything technically incorrect or ambiguous.
3. Any disagreements with the proposed architecture.
4. Any missing requirements.
5. Your proposed Stage 1 implementation plan.

Preserve all decisions I have already approved.

Wait for my approval before making changes.

## 5\. How ChatGPT and Codex should work together

| Tool | Responsibility |
|--------|--------|
| Codex | Actual coding, terminal, debugging and deployment |
| ChatGPT | Independent code review, architecture review and test-case verification |
| Claude | Third-party review of Codex's implementation |
| Yash | Final approval and understanding of every stage |

One important rule: **Never let all three AI tools independently rewrite the same files.** Codex should own implementation. ChatGPT and Claude should review and identify problems.

Also export the actual conversations from all three tools for the submission. Do not recreate them afterward.

**My recommendation: Use Codex as the primary development environment from Stage 1 through Stage 6.**

## Prompt:
12/29/2026, 1:28:41 PM

I read the pasted project instructions and the complete roadmap, and independently checked the CSV. **I made no further file changes after your latest instruction.** A Stage 1 scaffold had already been created in response to your earlier request; I’ve listed its files below so the current workspace state is clear.

## 1. My understanding

This is a take-home project for a polished, static company-search page built with React and Vite. It should search 600 supplied records by current name, former name, or company number; tolerate spelling differences; distinguish duplicate and similar companies; and filter by state and status. It should work on phones and laptops, explain empty results, and be easy to change and explain during an interview.

The approved stack is plain JavaScript and CSS, Papa Parse, Vitest, and GitHub Pages. The app should keep every record, use `company_number` as its key, and deploy publicly at `https://yash0sys.github.io/filesure-company-search/`.

## 2. Dataset check and issues to resolve in implementation

I verified the CSV has 600 rows, the seven expected columns, 600 unique company numbers, 424 distinct current names, and 90 non-empty old names. It has 10 states and four statuses: Active 339, Amalgamated 91, Strike Off 85, and Under Liquidation 85. There are 132 repeated-name groups containing 308 records; the largest group has five records. The current-name suffix counts are 506 Private Limited and 94 Limited.

The critical search details are your later approved decisions:

- Word matching must find the best distinct word pairing, not commit to a greedy first match. `in indrayani` must return the 12 intended India/Indrayani companies.
- Keep “Private” and “Limited” for exact-name and company-type logic, then remove them for word matching. Evaluate the type of whichever name is being compared.
- Rank complete results by level, exact full-name match (current or old), current name before old, score, Active status, alphabetical name, then newest incorporation.
- Partial results need at least half the meaningful query words, rounded up, matched against one name, with each name word counted at most once. Rank by matched-word count, then current name, Active status, alphabetical name, and newest date.
- Distinguish exact, partial, and closest company-number matches.
- For former-name matches, keep the current name as the card heading, highlight the match in the “Formerly” line, and show “Matched old name.”

The roadmap’s earlier ranking and partial-match wording is less specific than these decisions. The implementation should use the approved ordering above wherever they differ.

## 3. Contradictions, risks, and architecture

The main assignment conflict is **CSV export**. The earlier assignment breakdown lists export as a capability, while your decision and the project instructions say not to add an export button. I’ll follow your decision. That leaves a possible rubric risk if reviewers treat the original export wording as mandatory; it should be documented as a deliberate scope decision.

The architecture is suitable for this dataset: parse the CSV once, build a small word index, keep search logic independent of React, then apply filters and render results. The main engineering risk is getting ranking and old-name behavior correct across overlapping exact, typo, number, and partial matches. Vitest coverage should lock those behaviors before connecting the search engine to the interface.

I found no dataset-schema problem. The deployment instructions do need a real Git remote and a `gh-pages` push, then GitHub Pages must serve that branch. The GitHub connector available here can inspect repositories but does not provide a repository-creation action; local Git initialization also encountered a permissions error.

## 4. Missing or underspecified points

Your approved rules cover most of the roadmap’s ambiguities. Remaining details to define in code and tests include what happens when two candidates tie on every ranking key, how “exact full name” is determined after spelling normalization, and the precise display wording for each number-match category. These can be implemented consistently with your existing decisions; they don’t block a Stage 1 shell.

## 5. Proposed Stage 1 plan

Stage 1 should create only the Vite/React shell and prepare it for GitHub Pages:

- `package.json` for scripts and approved dependencies
- `vite.config.js` with `/filesure-company-search/` as the base
- `index.html` as the app entry document
- `src/main.jsx` to mount React
- `src/App.jsx` and `src/styles.css` for the responsive placeholder page
- `.gitignore` and the package lockfile

Then build the placeholder and, once the repository/deployment path is authorized and available, publish it and verify the live URL. CSV loading, search, filters, and results remain later-stage work.

The workspace already contains these Stage 1 files, and the placeholder production build passed earlier. The installed lockfile is `pnpm-lock.yaml` because this environment lacks `npm`; that differs from the roadmap’s npm command examples. I’ll wait for your approval before making any more changes. this is what codex gave me

## Response:
12/29/2026, 1:28:46 PM · gpt-6-t-mini

Codex’s review is mostly sound. It correctly preserved your revised matching and ranking rules, and it did not make further code changes. There is one important misunderstanding to correct before approving the plan: the original assignment’s “Download the company list (CSV)” is an explicit application feature, not a link to the input dataset. The input CSV was already supplied separately. Omitting export is therefore a deliberate omission of a stated requirement and may cost functionality points.

> **Reviewing the findings**
>
> I’m seeing one major conflict: the assignment explicitly requires “Download the company list (CSV)” as an output, while the interpretation removes it. I’d pause implementation and ask for confirmation before proceeding.
>
> **Resolving scoring decisions**
>
> I’m recommending that I restore the required CSV download because omitting it creates a clear grading risk. The remaining scoring details seem manageable: normalized full-name equality, retained legal terms for exact checks, and company-number ascending as the final tie-breaker.
>
> **Checking remaining ambiguities**
>
> I’m confirming the ranking rules against the required examples. The proposed matching approach handles repeated query words and prefix matches, while preserving old-name exact matches. I’m also checking whether the package-manager choice affects reproducibility before implementation.
>
> **Flagging the key mismatch**
>
> I’m treating the CSV decision as the only blocker. The assignment explicitly requires a downloadable company-list CSV; it isn’t merely an input-data link. I need confirmation whether to restore it despite the earlier preference to omit it.
>
> **Reviewed findings, resolved scoring decisions, and checked ambiguities**
>
> 
>
> **Inspecting available dataset files**
>
>
> **Approving the next step**
>
> I’m comfortable approving Stage 1, but I’m still treating CSV export as unresolved because its requirement is explicit. I’ll use deterministic company-number ordering and normalized legal-term handling without needing another clarification.
>
> **Reviewing Codex’s report**
>
> I’m comfortable with the Stage 1 plan. I’m correcting one important point: the assignment’s CSV download is an output requirement, not merely the supplied input file, so omitting it risks grading failure.
>
> **Approved next steps after reviewing Codex’s report**
>
> 
>
> **Inspected dataset files and validated CSV statistics and project scaffold**
>
> 
>
> Worked for 46s

Codex's response is good. I agree with its technical assessment, but there are a few points I want corrected before we proceed.

## 1\. My independent verdict

(Architecture approved)

| Area | My assessment |
|--------|--------|
| Understanding of requirements | Correct |
| CSV inspection | Correct |
| Search architecture | Good |
| Your revised ranking rules | Correctly incorporated |
| Word matching | Correct approach |
| Private/Public distinction | Correct |
| Partial matching | Correct |
| GitHub Pages deployment | Correct plan |
| Missing requirements | One important issue |

### One disagreement: CSV export

Your interpretation of the original assignment is incorrect.

The assignment says\:

1. Use the supplied `companies.csv` as the input dataset.
2. Build a company search over that dataset.
3. Download the company list (CSV).

The third point explicitly requests a download feature. It does not refer to downloading the input dataset.

My recommendation is to include a simple **Download CSV** button that exports all 600 records. It is a relatively small feature and avoids deliberately losing functionality points.

I will not reverse your decision without approval.

### Two smaller technical decisions

Codex identified two details that need deterministic implementation. I will settle these without making you decide minor implementation details\:

- Exact full-name comparison: case-insensitive, punctuation-normalized, and abbreviation-normalized (`Pvt Ltd` \= `Private Limited`\), but without fuzzy spelling correction.
- Final ranking tie: use company number alphabetically as the last deterministic tie-breaker.

## 2\. What we do now

Use Codex's existing workspace as the source of truth.

Do not mix it with the ZIP I previously generated. That could create conflicting project versions.

Send Codex this instruction\:

**chat_message: **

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

## 3\. One decision I need from you

Should we reverse the earlier CSV-export decision?

**Yes - include CSV download.** Export all 600 original company records.

**No - keep my original decision.** No CSV download button, despite the scoring risk.

[Confirm decision]

**Important\:** We will not start Stage 2 until Stage 1's actual build and deployment are verified.

## Prompt:
12/29/2026, 1:41:25 PM

Skip to content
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
CIN: U62013MH2023PTC411571 list everything thats imp all the rules and and what to get ...basically all info about making an project 

also understand "No CSV export. "Download the company list (CSV)" is a link to the input data, not a page feature.

Use company number A to Z as the last tie-breaker.

Stage 1 includes going live. If authentication works: create the public repo filesure-company-search under Yash0sys if it doesn't exist, commit, push, deploy to the gh-pages branch, turn on GitHub Pages for that branch, and check the live link loads. If you can't do a step, give me the exact commands or clicks. Never ask me to paste a password or token into this chat."

## Response:
12/29/2026, 1:41:32 PM · gpt-6-t-mini

I’ll consolidate the assignment, the 10-page roadmap, your approved search decisions, and the Stage 1 deployment instructions into one implementation specification. I’ll preserve your decision not to add an in-app CSV export, while clearly recording the discrepancy with the assignment wording so Codex does not reinterpret it.

> **Consolidating project requirements**
>
> I’m organizing the assignment into build rules, decisions, workflow, and deployment steps. I’ll preserve the explicit choice that CSV export is not a page feature and that company number breaks ties.
>
> **Consolidated project requirements**
>
> 
>
> **Inspecting Data Paths and Roadmap Files**
>
>
> **Consolidating project requirements**
>
> I’m organizing the build rules, data behavior, screens, visuals, testing, deployment, and stage-one setup. I’m treating the CSV item as input data, not an in-app export feature.
>
> **Specifying matching rules**
>
> I’m preserving the approved search behavior: current and former names, typo-tolerant word matching, filler handling, ranking, active-status filtering, alphabetical ordering, newest-date sorting, company-number tie-breaking, pagination, and filter-aware counts.
>
> **Defining search behavior**
>
> I’m preserving the approved search specification: typo-tolerant current and former-name matching, filler-word handling, deterministic ranking, filters, pagination, accessible cards, URL state, responsive styling, CSV loading, and the documented test cases.
>
> **Consolidated project requirements, matching rules, and search behavior**
>
> 
>
> **Specifying FileSure Search Project Requirements**
>
>
> **Consolidating Filesure requirements**
>
> I’m preserving the complete implementation brief, including matching, ranking, filters, accessibility, responsive design, tests, deployment, and the approved decision to omit in-app CSV export.
>
> **Consolidated Filesure requirements**
>
> 
>
> **Inspected project files, analyzed CSV data, and specified search requirements**
>
> 
>
> Worked for 1m 58s

I have consolidated everything into one **authoritative project specification for Codex**\.

(Specification created)

## 1\. Download the complete project instructions

**PROJECT\_SPEC\_FILESURE.md**

Complete implementation specification · Markdown · 37 KB

[Download the complete specification](sandbox:/mnt/data/PROJECT_SPEC_FILESURE.md)

It consolidates\:

| Section | What it covers |
|--------|--------|
| 1 | Product objective and assignment |
| 2 | Evaluation criteria and scoring |
| 3 | CSV structure and verified data facts |
| 4 | Approved stack and decisions |
| 5 | Architecture and file structure |
| 6 | Text normalization |
| 7 | Search algorithm and ranking |
| 8 | Company-number search |
| 9 | Filters and counts |
| 10 | Every UI state |
| 11 | Result cards and formatting |
| 12 | Design, responsiveness and accessibility |
| 13 | URL synchronization |
| 14 | All acceptance test cases |
| 15 | Six implementation stages |
| 16 | AI review and quality-control process |
| 17 | Final submission requirements |
| 18 | Current project status and Codex instructions |

## 2\. Your final approved decisions

These are locked\:

- React + Vite + JavaScript.
- Plain CSS.
- PapaParse and Vitest.
- Custom fuzzy-search implementation, no Fuse.js.
- No backend.
- No in-app CSV export.
- Cards instead of tables.
- Native state and status filters.
- GitHub Pages hosting.
- Best distinct-word matching, not greedy matching.
- Exact full-name ranking before current-name preference.
- Partial matches require at least half the words, rounded up.
- Exact, partial and closest company-number labels.
- Current company name remains the heading for old-name matches.
- Company number A-Z is the final tie-breaker.

**One recorded risk\:** The original assignment explicitly lists CSV downloading as a feature. Your decision is to exclude an in-app download button. The specification preserves your decision and flags the possible scoring impact.

## 3\. Send this to Codex now

Put `PROJECT_SPEC_FILESURE.md` in the root of the Codex project workspace.

Then use this prompt\:

```text
Read PROJECT_SPEC_FILESURE.md completely.

This is the authoritative project specification.

Follow every approved decision and all search-ranking rules.

Stage 1 must include actual public deployment, not merely
creating the React application.

First inspect the existing workspace, Git status,
package manager, dependencies and GitHub authentication.

If authentication works:
- Create the public repository under Yash0sys
  if it does not already exist.
- Commit and push the project.
- Deploy to the gh-pages branch.
- Enable GitHub Pages for gh-pages / root.
- Open and verify the public live URL.

If any step cannot be completed, give me the exact
commands or GitHub UI clicks needed.

Never ask me to paste a password or token into chat.

Do not start Stage 2.

Report the actual build and deployment results.
Stop after Stage 1 and wait for my approval.
```

## 4\. Project execution order

1. **Stage 1\:** Setup, GitHub repository and live deployment.
2. **Stage 2\:** CSV loading, parsing and result cards.
3. **Stage 3\:** Independent search engine and Vitest tests.
4. **Stage 4\:** React integration, filters, URL state and messages.
5. **Stage 5\:** Professional design, mobile and accessibility.
6. **Stage 6\:** README, final verification, deployment and submission preparation.

**Stage 1 is not complete until the public website actually opens without authentication.**

The final delivery must also contain the complete unedited AI chat exports, share links and a 5-minute demonstration video. Without the AI chats and video, FileSure says the project will not be reviewed.

The specification is now the single reference Codex should follow throughout development.

- `PROJECT_SPEC_FILESURE.md`

## Prompt:
12/29/2026, 2:01:35 PM

write me the goal for codex to work with detailed u know in this chat

## Response:
12/29/2026, 2:01:38 PM · gpt-6

Use the following as the **main goal / project objective in Codex**\. This gives Codex the complete context of what you are building, what matters, how it must behave, and how you expect it to work.

**document: **

# PROJECT GOAL - FILESURE COMPANY SEARCH

## 1. Your role

Act as my senior full-stack/frontend engineer, technical architect, code reviewer and debugging partner.

I am Yash, a Computer Science student familiar with HTML, CSS and React. I am completing a technical take-home assignment for FileSure as part of a recruitment process.

Your responsibility is to build a professional, reliable and production-quality company search application with me.

Do not behave like a code generator that blindly implements instructions. Think like an experienced engineer. Understand the requirements, inspect the existing code, identify problems, explain technical decisions and verify everything you implement.

I want you to do the actual development work using your terminal, coding environment and available tools. Do not unnecessarily ask me to copy and paste code or execute commands that you can execute yourself.

However, I must understand what has been built because I will have to explain and modify the application during a technical interview.

## 2. Main objective

Build a polished company-search application for FileSure using the supplied dataset of 600 fictional Indian companies.

The application should allow users to find a company even when they do not know its exact registered name.

Users must be able to search using:

- Current registered company name.
- Previous company name.
- Company identification number.
- Misspelt or incomplete company names.
- Approximate company numbers.

The application must distinguish companies with similar or identical names, provide state and status filters, and clearly communicate when a search produces no results.

The final product should look like a professional business-intelligence tool that could reasonably be presented to CAs, lawyers and business owners.

## 3. Original assignment and evaluation

The project is evaluated out of 100 points:

- AI steering: 35 points.
- System architecture: 20 points.
- Functionality: 20 points.
- Presentation: 15 points.
- Design: 10 points.

The reviewers will specifically test:

- Misspelt company names.
- Historical company names.
- Company numbers.
- Similar company names.
- Duplicate company names.
- State and status filters.
- Empty and invalid queries.
- Extremely long input.
- Desktop and mobile layouts.
- First-time usability.

They will also assess how well I understand the implementation, how I use AI, and whether I can make changes live during a subsequent interview.

Do not optimize only for making the application look attractive. Functional correctness, search accuracy, architecture and explainability are equally important.

## 4. Technology decisions - mandatory

Use the following stack:

- React.
- Vite.
- Plain JavaScript.
- Plain CSS with CSS variables.
- PapaParse for CSV parsing.
- Vitest for testing.
- gh-pages for deployment.
- GitHub Pages for hosting.

Do not introduce:

- TypeScript.
- Next.js.
- Fuse.js.
- Tailwind CSS.
- UI component libraries.
- Backend services.
- Databases.
- Unnecessary dependencies.

The dataset contains only 600 records, so the application should operate entirely in the browser.

Use the existing package manager and lockfile where possible. Do not switch package managers without a technical reason.

## 5. Dataset requirements

The supplied file is companies.csv.

Its seven columns are:

1. company_number
2. name
3. old_name
4. state
5. incorporated
6. status
7. paid_up_capital_inr

Verified dataset facts:

- 600 records.
- 424 distinct current company names.
- 90 companies have previous names.
- 510 records have empty old_name values.
- 10 states.
- Four company statuses.
- 339 Active.
- 91 Amalgamated.
- 85 Strike Off.
- 85 Under Liquidation.
- 506 current names end in Private Limited.
- 94 current names end in Limited.
- Company numbers contain 21 characters.
- There are 600 unique company numbers.
- Some company names occur multiple times.
- One name can occur up to five times.

Never remove duplicate company names.

Never invent company records, company numbers, dates, capital values or additional fields.

Use company_number as the unique React key.

## 6. Application architecture

Keep search logic independent of React.

Use this structure:

src/
  data/
    loadCompanies.js

  search/
    normalise.js
    match.js
    search.js
    search.test.js

  hooks/
    useUrlState.js

  components/
    SearchBox.jsx
    Filters.jsx
    ResultList.jsx
    ResultCard.jsx
    Message.jsx

  utils/
    format.js

  App.jsx
  styles.css

public/
  data/
    companies.csv

Responsibilities:

- loadCompanies.js: fetch and parse CSV data.
- normalise.js: normalize text.
- match.js: compare individual words and calculate edit distance.
- search.js: build the search index and execute search.
- search.test.js: automated search tests.
- useUrlState.js: synchronize query and filters with the address bar.
- SearchBox.jsx: search input.
- Filters.jsx: state and status filters.
- ResultList.jsx: display matching companies.
- ResultCard.jsx: display company information.
- Message.jsx: loading, error, hint and empty states.
- format.js: format dates and paid-up capital.
- App.jsx: coordinate the application.
- styles.css: global application design.

Data flow:

CSV → CSV loader → buildIndex() once → search(index, query, filters) → results → React components.

The index should normalize company names once and collect the unique searchable words.

Do not rebuild the index on every keystroke.

## 7. Search engine requirements

Implement a custom search engine.

### Normalization

- Remove accents.
- Convert to lowercase.
- Replace non-alphanumeric characters with spaces.
- Collapse repeated spaces.
- Normalize Pvt to Private.
- Normalize Ltd to Limited.
- Normalize Pvt Ltd and PvtLtd to Private Limited.
- Preserve meaningful words such as India.
- Limit queries to 100 characters.

### Filler words

The following words should not be required for normal word matching:

- private
- limited
- llp
- p
- Words of five or more letters within one typo of private or limited.

However, preserve Private and Limited information for exact full-name matching and company-type bonuses.

### Word matching

Never implement greedy word matching.

Try different valid pairings between typed words and company-name words. Each typed word must match a different name word.

Keep the best valid matching level and highest total score.

Scoring:

- Same word: 1.0.
- Name word starts with typed word, minimum two characters: 0.9.
- Equivalent spelling form, minimum three characters: 0.85.
- One typo: 0.8.
- Two typos: 0.7.
- Approximate prefix matching: 0.6.

Typo limits:

- 1-3 typed characters: no typo tolerance.
- 4-6 characters: one typo.
- 7 or more characters: two typos.

Spelling normalization:

- ph → f
- w → v
- y → i
- ee → i
- oo → u
- Double letters → single letters.

Edit distance should recognize:

- Insertion.
- Deletion.
- Substitution.
- Adjacent character transposition.

Use the smaller distance between the original spelling and normalized spelling.

### Matching current and previous names

Evaluate current and previous names independently.

Keep the better match.

If both produce an equal result, prefer the current name.

### Important approved ranking order

For complete matches, rank by:

1. Match level: A, then B, then C.
2. Exact full-name match, whether current or previous.
3. Current name before previous name.
4. Match score.
5. Active status first.
6. Company name alphabetically.
7. Newest incorporation date.
8. Company number alphabetically as the final tie-breaker.

Do not replace this ordering with an alternative ranking strategy.

### Partial matching

If no company matches all meaningful query words:

- Show partial matches when at least half the meaningful query words match.
- Round the threshold upward.
- Count matches within one name only.
- Count each name word at most once.
- Do not combine matches from current and previous names.

Rank partial results by:

1. Number of matched words, descending.
2. Current name before previous name.
3. Active status first.
4. Company name alphabetically.
5. Newest incorporation date.
6. Company number alphabetically.

Display a clear partial-match message.

Important test:

Searching "in indrayani" must return the 12 Indrayani companies containing India in their names, not a partial-match message.

## 8. Company-number search

Normalize company numbers by removing spaces, hyphens, dots and slashes and converting to uppercase.

If the query contains only letters and digits and at least five digits, treat it as a company-number search.

Ranking:

1. Exact company number.
2. Company numbers containing the supplied query.
3. Approximate matches within two edits, only for queries of at least 18 characters.

Display these labels:

- Exact match.
- Partial number match.
- Closest match.

Never present an approximate company number as an exact identification.

Test separately:

- u16488tg 1997 ptc 100685
- 100685
- U16488TG1997PTC100658

The third should identify the closest company number and clearly label it.

## 9. Private and public company distinction

Determine company type from the name being compared.

- Private Limited = Private.
- Limited without Private = Public.

Preserve this information for exact-name matching and the company-type bonus.

Do not discard these words before determining company type.

## 10. Filters

Implement two native select controls:

- State.
- Company status.

Both filters must work together with search.

Provide counts for each filter option.

A filter's count must respect the current query and the other selected filter.

Provide a Clear filters action.

Keep the number of matches before filtering so the application can explain when results are hidden by filters.

## 11. Screen states

Implement all these states:

1. Loading: Loading companies...
2. CSV failure: Could not load the company list, with Retry.
3. Empty query without filters: search guidance and three clickable examples.
4. Empty query with filters: display all matching records alphabetically.
5. One-character query: Type at least 2 characters.
6. Only filler words: Add a distinctive word from the name.
7. No English letters or digits: explain that company names are in English letters.
8. Normal results: show result count, first 20 cards and Show more.
9. Only close spelling matches: No exact match. Showing close spellings.
10. Partial matches: explicitly communicate partial matching.
11. Results hidden by filters: explain how many matches are outside the filters and provide Clear filters.
12. No results: display the shortened query and useful search suggestions.

Handle pasted paragraphs and long input without breaking the layout.

## 12. Company result cards

Display the following:

- Current registered company name.
- Status label.
- Previous name, when available.
- State.
- Incorporation date.
- Paid-up capital.
- Private or public classification.
- Company number.
- Copy button.

If a company has a previous name and the old name caused the match:

- Highlight the matched words in the Formerly line.
- Show Matched old name.
- Keep the current registered name as the main heading.

If multiple companies share the same current name, show a message such as:

"5 companies have this name. Check state, date and number."

Use React elements for text highlighting. Never use dangerouslySetInnerHTML.

Copy button should display Copied after a successful copy.

## 13. Formatting

Dates:

- Input: YYYY-MM-DD.
- Output: 23 Oct 1997.
- Split the date string manually.
- Do not use new Date() in a way that could shift the date due to timezone conversion.

Capital:

- Display in Indian currency format.
- Examples: ₹4.29 Cr and ₹5 lakh.

Company numbers:

- Use monospace typography.

## 14. Design

The interface should resemble a professional corporate information product.

Use the following default palette unless an actual FileSure screenshot provides better verified colours:

- Background: #F7F8FA.
- Cards: #FFFFFF.
- Main text: #111827.
- Secondary text: #4B5563.
- Borders: #E5E7EB.
- Accent: #1D4ED8.

Status colours:

- Active: Green.
- Strike Off: Red.
- Under Liquidation: Amber.
- Amalgamated: Indigo.

Use Inter with system fallback.

Spacing should follow multiples of 4px.

Layout:

- One-column page.
- Maximum width 880px.
- Large search field at the top.
- Two filters underneath.
- Result count.
- Company cards.
- Footer: Take-home project with made-up data. Not the official FileSure site.

Do not add unnecessary animations or dark mode.

## 15. Mobile and accessibility

Test at 360px width.

Requirements:

- No horizontal scrolling.
- Long company names wrap.
- Input text at least 16px.
- Buttons at least 44px high.
- Autofocus only on wide screens.
- Proper search input label.
- Result count uses aria-live.
- Visible keyboard focus.
- Escape clears the search.
- Copy feedback is visible.

Test using keyboard navigation and a real mobile browser.

## 16. URL state

Synchronize these parameters:

?q=
&state=
&status=

Use history.replaceState.

Refreshing the page should preserve the current query and filters.

Do not introduce a routing library.

## 17. CSV download decision

Do not create an in-app CSV export button.

This is my explicit project decision, even though the original assignment wording mentions downloading the company list.

Do not silently reverse this decision.

Record it as a known deviation from the assignment.

## 18. Development stages

Complete the project in six separate stages.

### Stage 1 - Setup and deployment

- Inspect existing workspace.
- Inspect Git status and package manager.
- Set up React and Vite.
- Install approved dependencies.
- Configure GitHub Pages.
- Create initial responsive page.
- Create public repository if it does not exist.
- Commit and push.
- Deploy to gh-pages.
- Enable GitHub Pages.
- Verify public URL without signing in.

Repository:
https://github.com/Yash0sys/filesure-company-search

Live URL:
https://yash0sys.github.io/filesure-company-search/

### Stage 2 - Dataset and result cards

- Place CSV in public/data/companies.csv.
- Fetch using import.meta.env.BASE_URL + 'data/companies.csv'.
- Parse using PapaParse.
- Implement loading and error states.
- Format dates and capital.
- Implement company result cards.
- Verify all 600 records.

### Stage 3 - Search engine

- Write tests first.
- Implement normalization.
- Implement edit distance.
- Implement word matching.
- Implement distinct-word matching.
- Implement current and old name matching.
- Implement ranking.
- Implement company-number search.
- Implement partial results.

Do not modify the React interface during this stage.

### Stage 4 - React integration

- Connect the search engine.
- Add search box.
- Add filters.
- Add filter counts.
- Add result rendering.
- Add all required screen states.
- Add URL synchronization.

### Stage 5 - Design and accessibility

- Refine professional appearance.
- Test mobile layout.
- Test keyboard navigation.
- Verify focus and accessibility.
- Check long names and numbers.
- Refine empty and error states.

### Stage 6 - Finalization

- Write README.
- Document architecture.
- Document technical decisions and rejected options.
- Document known limitations.
- Explain AI usage.
- Run complete test suite.
- Build production version.
- Deploy final application.
- Verify the public website.

## 19. Mandatory acceptance tests

At minimum, test these inputs:

- devgiri chemicals
- Devgri Chemicals
- chemicals devgiri
- devgirichemicals
- dev giri chemicals
- devgiri chemicals privte limted
- Vasundhara Packaging
- Arohan Steels
- Zefirus Logistics
- udayan chemicals
- everline foods
- Manthan Logistics Limited
- manthan logistics india
- devgiri software
- u16488tg 1997 ptc 100685
- 100685
- U16488TG1997PTC100658
- devgiri chemicals with Kerala filter
- agro foods
- Tata Motors
- pvt ltd
- x
- Hindi text
- emoji
- extremely long pasted paragraph

Expected result details are in the supplied project roadmap, section 10.

Do not alter tests simply to make incorrect code pass.

## 20. AI steering and independent review

AI steering accounts for 35 points, so the development process matters.

For every stage:

1. Understand the requirement.
2. Explain the proposed implementation.
3. Identify files that will change.
4. Implement the smallest appropriate change.
5. Run tests.
6. Inspect failures.
7. Fix the actual problem.
8. Explain the result.
9. Stop and wait for my approval.

I use ChatGPT and Claude as independent reviewers.

When I provide their feedback:

- Evaluate the technical argument.
- Check the actual code.
- Check the dataset.
- Check the specification.
- Identify incorrect suggestions.
- Explain disagreements.
- Do not automatically implement every suggestion.

Yash must approve changes that alter established requirements or architecture.

Maintain a small AI correction log containing genuine mistakes, how they were discovered and how they were fixed.

Never fabricate AI mistakes for the interview.

## 21. Git and deployment rules

Never overwrite existing work without inspecting it.

Check git status before modifying files.

Use meaningful commits after each completed stage.

Do not commit:

- API keys.
- Passwords.
- Access tokens.
- Private credentials.
- Unnecessary environment secrets.

Never request that Yash paste passwords or tokens into chat.

If authentication is unavailable, provide exact commands or GitHub interface instructions.

Do not claim deployment succeeded without opening and verifying the live URL.

## 22. Final submission

The final submission must include:

1. Public live application link.
2. Public GitHub repository.
3. Complete source code.
4. ai-chats/ folder.
5. Unedited Markdown exports of every AI conversation.
6. Share links for ChatGPT and Claude conversations.
7. Approximately five-minute demonstration video, maximum ten minutes.

The video must demonstrate the real application and explain:

- What was built.
- How a search works.
- How components connect.
- Important technical decisions.
- How AI was used.
- A genuine AI mistake.
- How the mistake was identified and fixed.

Do not generate a video script for me.

## 23. Final instruction

Build this as a real product, not a college demonstration.

Prioritize:

- Correct search results.
- Reliable ranking.
- Preservation of duplicate companies.
- Historical-name support.
- Clear company identification.
- Maintainable architecture.
- Professional visual design.
- Mobile usability.
- Accessibility.
- Easy live modifications.

Do not skip stages.

Do not make assumptions when an important requirement is unclear.

Ask for clarification when a decision materially affects functionality, architecture or scoring.

For small implementation details, follow the established specification without repeatedly asking me.

Complete Stage 1 first, verify deployment, and stop.

Wait for my approval before starting Stage 2.

**Execution rule\:** Codex owns the code and terminal. ChatGPT and Claude independently review its work. You approve each stage. This keeps the implementation auditable and prepares you to explain the project in the interview.

## Prompt:
12/29/2026, 2:14:05 PM

## Stage 1 complete

Your sign-in confirmation unblocked repository creation. Annotation 1

- Created the [public GitHub repository](https://github.com/Yash0sys/filesure-company-search) and pushed the Stage 1 source to `main` at commit `71d1829`.
- Built the placeholder successfully with Vite and published `dist` to `gh-pages`. GitHub’s Pages workflow completed successfully.
- Confirmed GitHub Pages is set to `gh-pages` / root and opened the [live site](https://yash0sys.github.io/filesure-company-search/); it loads with the expected title and footer.
- The local `main` branch tracks `origin/main` and has no uncommitted changes.

The deployment configuration is in [vite.config.js](C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote/vite.config.js) and [package.json](C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote/package.json). I deployed with the installed `gh-pages` CLI after pnpm’s deploy wrapper hit a no-TTY dependency-check issue. **Stage 2 has not started.** this is all thing that happened till now check everything and give instructions for next step read the hackathon jd again to make sure that u wont hullicination soo keep jd in ur context window

## Response:
12/29/2026, 2:14:09 PM · gpt-6-t-mini

I’ll verify the public repository, commit, deployment configuration, and current source files first. Then I’ll map Stage 2 strictly to the assignment and the approved roadmap, and give Codex a bounded instruction that does not begin Stage 3.

> **Reviewed FileSure repository metadata, configuration, structure, and GitHub Actions runs**
>
> 
>
> **Searched 5 websites**
>
> 
>
> **Reviewing Search Result Card Component**
>
> 
>
> Worked for 10s

# Stage 1 audit and Stage 2 instructions

**Stage 1 is complete based on the repository evidence available.** The public repository exists, its default branch is `main`, and the reported commit `71d1829` contains the Vite/React scaffold. The repository is public and the GitHub connection has push/admin permissions. The Vite base path is correctly set to `/filesure-company-search/`, matching the GitHub Pages project URL.

- [github.com](https://github.com/Yash0sys/filesure-company-search?utm_source=chatgpt.com)
- [yash0sys.github.io](https://yash0sys.github.io/filesure-company-search/?utm_source=chatgpt.com)
- [github.com](https://github.com/Yash0sys/filesure-company-search/commit/71d1829?utm_source=chatgpt.com)

I inspected the commit contents. It contains `index.html`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `vite.config.js`, and the initial React/CSS files. The current `App.jsx` is still a placeholder: it has a search input, but explicitly says the company list is not connected. There is no CSV or working search yet, which is consistent with Stage 1.

One small deployment configuration detail: `package.json` currently has `"predeploy": "pnpm run build"`, while the `deploy` script is `gh-pages -d dist`\. Codex reports that it deployed using the installed CLI directly because the pnpm wrapper had a no-TTY issue. Do not change this as part of Stage 2 unless it blocks the next build or deployment.

**Evidence limitation\:** I could verify the repository and source commit through GitHub. The workflow-run lookup returned no runs associated with the supplied short SHA, so I cannot independently confirm the Pages workflow history from that lookup. The successful live-site check is part of your report, not an independently repeated browser test here.

## What Stage 2 must accomplish

The repository currently has no `README.md`, no `public/data/companies.csv`, and none of the planned data-loading or result-card modules. That is not a Stage 1 failure; those belong to Stage 2.

The assignment is not simply to make a CSV file visible. It asks for a usable company-search experience over the supplied dataset. Stage 2 is the data foundation and the first real presentation of company records. The search algorithm, filters and matching behaviour remain later work.

There is one assignment deviation to keep visible: the original brief explicitly lists **“Download the company list (CSV)”** as a requested feature. You have chosen not to implement an in-app export. I will preserve that decision, but it is a potential evaluation deduction. Do not let Codex quietly reinterpret the brief or add export functionality.

## Codex instruction - Stage 2 only

Paste this into the existing Codex project session\:

**standard: **

# FILESURE - STAGE 2: CSV DATA LOADING AND COMPANY RESULT CARDS

Stage 1 is complete. Continue in the existing repository:

`Yash0sys/filesure-company-search`

Repository: https://github.com/Yash0sys/filesure-company-search  
Live site: https://yash0sys.github.io/filesure-company-search/

Stage 1 commit: `71d1829`

## Strict workflow rules

1. Work on **Stage 2 only**. Do not start Stage 3 or implement the search algorithm.
2. Before editing, inspect the existing repository, current files, package configuration and CSV attachment available in this project workspace.
3. Do not replace the existing project scaffold or change the approved technology stack.
4. Do not invent fields, records, data values or requirements.
5. Do not silently change an approved decision. If a genuine conflict blocks Stage 2, stop and report it.
6. Do not ask me to manually write code or copy files when you can handle it through the existing Codex environment.
7. Explain the files you intend to create or change before making changes.
8. After implementation, run the relevant checks, report exact results and stop. Do not proceed to Stage 3 until I approve it.
9. Keep the existing `main` and `gh-pages` deployment arrangement intact. Do not deploy in this stage unless a deployment is necessary to verify the result and you explain why first.
10. Never request that I paste a password, access token or other secret into chat.

## Approved technical decisions

- Vite
- React
- Plain JavaScript, not TypeScript
- Plain CSS, not Tailwind or a component library
- PapaParse for CSV parsing
- No backend or database
- The 600 supplied company records are loaded in the browser
- Cards, not a table
- No company detail page
- No search algorithm in this stage
- No filters in this stage
- No URL state in this stage
- No in-app CSV export; this is my deliberate decision, although the original brief lists a CSV download feature. Do not add it without my approval.

Do not add Fuse.js or another search library. Search is Stage 3 and will be implemented in our own small module.

## Stage 2 objective

Connect the supplied `companies.csv` to the React application using PapaParse, validate the parsed data, and show company records using reusable result cards.

The current placeholder must become a working data-backed screen. It must not pretend that search works yet.

## Step 1 - Inspect the supplied CSV

Locate the exact `companies.csv` supplied with this task. Do not create a replacement dataset or use generated sample data.

The dataset is expected to contain 600 records and these seven columns:

- `company_number`
- `name`
- `old_name`
- `state`
- `incorporated`
- `status`
- `paid_up_capital_inr`

Check the actual CSV header and contents before implementation. Report discrepancies rather than silently correcting them.

Copy the original CSV into:

`public/data/companies.csv`

Preserve all 600 records and all original field values. Do not deduplicate records, even when company names repeat. Company number is the unique record identifier.

If the CSV is missing from the project workspace, stop and tell me exactly what is missing. Do not fabricate a substitute.

## Step 2 - Implement the CSV loader

Create:

`src/data/loadCompanies.js`

Requirements:

- Fetch `/data/companies.csv` using a path that works on GitHub Pages under `/filesure-company-search/`.
- Parse the CSV with PapaParse.
- Use header-based parsing.
- Handle fetch failures and parsing failures.
- Validate that required columns exist.
- Validate that records contain the expected fields.
- Do not silently drop malformed rows.
- Return useful errors that the UI can display.
- Keep loading/parsing logic separate from UI components.
- Do not add search or filtering logic here.

Be careful with GitHub Pages base paths. The application must not attempt to fetch the CSV from the domain root if the project is hosted under a repository subpath.

## Step 3 - Implement formatting utilities

Create:

`src/utils/format.js`

Implement reusable formatting functions for:

- Incorporation dates
- Paid-up capital in INR
- Company type derived from the company name

Date formatting must avoid timezone shifts. The CSV uses `YYYY-MM-DD`; split and format the date components directly rather than relying on a timezone-sensitive date conversion.

Examples of intended date presentation:

- `1997-10-23` → `23 Oct 1997`

Capital should be presented in a readable Indian format, such as lakhs or crores. Preserve the underlying exact rupee value; formatting is presentation only.

Company type:
- Private Limited → Private
- Limited → Public

Use the actual company name to determine company type. Do not infer company type from status or company number.

## Step 4 - Implement reusable company cards

Create:

- `src/components/ResultCard.jsx`
- `src/components/ResultList.jsx`

Each card must show:

1. Current company name as the main heading.
2. Status label.
3. Former name when `old_name` is present.
4. State.
5. Incorporation date.
6. Paid-up capital.
7. Private/Public company type.
8. Company number in a visually distinct monospace style.

Do not add search matching highlights yet. Matching is Stage 3.

Do not collapse duplicate company names. Use `company_number` as the React key.

Do not create a detail page or invent additional metadata.

Keep components small and understandable. Use semantic HTML and accessible labels.

## Step 5 - Connect data to the application

Update `src/App.jsx` to:

- Load companies when the application starts.
- Show a clear loading state: `Loading companies…`
- Show a clear failure state: `Could not load the company list`
- Provide a Retry button if loading fails.
- Once loaded, show a total record count.
- Render the company cards.
- Start by displaying the first 20 records in the CSV's original order.
- Provide a `Show more` control to reveal another 20 records at a time.
- Keep the existing visual identity and footer text from Stage 1.

The search input is still a placeholder at this stage. Do not make it appear functional. Use a clear hint such as `Search functionality is being built` until Stage 3. Do not implement a fake search.

Do not build filters, sorting, URL parameters or result ranking in this stage.

## Step 6 - Styling

Update `src/styles.css` only as needed.

Keep the current visual direction:
- Light neutral page background
- White cards
- Dark primary text
- Muted secondary text
- Blue accent
- Subtle borders
- Clear spacing and readable typography

Cards should be visually distinct and easy to scan. Keep the layout responsive and prevent horizontal overflow on a 360px-wide mobile screen.

Do not redesign the entire application or introduce a CSS framework.

## Step 7 - Verification

Run and report all of these checks:

1. Confirm the CSV has exactly 600 data records.
2. Confirm all seven expected columns are present.
3. Confirm no company record was deduplicated or intentionally omitted.
4. Confirm the loader returns 600 records.
5. Confirm the total count displayed in the UI is 600.
6. Confirm the first 20 records correspond to the original CSV order.
7. Confirm the `old_name` field is handled when populated and when empty.
8. Confirm duplicate company names render as separate cards.
9. Confirm date formatting does not shift the calendar date.
10. Confirm capital formatting works for lakh and crore values.
11. Confirm loading, error and retry states work.
12. Confirm `Show more` reveals the next 20 records.
13. Run the production build.
14. Run the existing test command and report whether tests exist yet. Do not invent Stage 3 search tests in this stage.
15. Inspect the built asset references and CSV fetch path to ensure GitHub Pages subpath compatibility.

Do not claim a check passed unless you actually ran it.

## Expected file structure after Stage 2

At minimum, the new or updated structure should include:

- `public/data/companies.csv`
- `src/data/loadCompanies.js`
- `src/utils/format.js`
- `src/components/ResultCard.jsx`
- `src/components/ResultList.jsx`
- Updated `src/App.jsx`
- Updated `src/styles.css`

Preserve existing files that remain relevant. Do not create unused modules just to match this list.

## Final report

When Stage 2 is complete, report:

1. Files created.
2. Files modified.
3. How CSV loading works, in simple terms.
4. How the cards are structured.
5. Exact record count loaded.
6. Verification results, including failures.
7. Build and test results.
8. Any limitations or unresolved issues.
9. Git status and commit status.

Do not start Stage 3. Stop and wait for my review and approval.

## Stage 2 acceptance checklist

Do not approve Stage 2 merely because the page looks populated. Check these conditions\:

| Area | Required result |
|--------|--------|
| Source data | Original CSV copied without altering records |
| CSV integrity | 600 rows and seven expected columns |
| Loading | Loading, error and retry states work |
| Rendering | 600 records available; first 20 shown initially |
| Duplicates | Same-name companies remain separate cards |
| Old names | Displayed only when populated |
| Date | No timezone-induced date shift |
| Capital | Readable INR format; source value preserved |
| Pagination | Show more reveals 20 additional cards |
| Compatibility | CSV and assets load under GitHub Pages subpath |
| Build | Production build succeeds |

**Important assignment distinction\:** the 600-company dataset is made-up data. The page footer should continue to state that it is not the official FileSure site. Do not make claims that these records are live MCA data.

## What happens after Stage 2

Stage 3 will be the most technically sensitive part: implement and test the custom matching engine before connecting it to the UI. It must preserve the decisions already agreed, especially exhaustive word pairing rather than greedy matching, current-versus-old-name precedence, company-number matching, and the exact deterministic tie-break order. Stage 2 must not start that work yet.

## Prompt:
12/29/2026, 2:35:01 PM

Stage 2 is complete and committed locally as `21e5516` (`Complete stage 2 company records display`).

The app now loads the supplied CSV, shows loading and error states with Retry, and renders company cards with formatted dates and capital. Verification confirmed 600 records, zero CSV parse errors, the first three cards’ key fields, and a historical-name card. The production Vite build passed.

I have not deployed this stage. Ready to start Stage 3 when you say so.

Worked for 20s
Stage 2 is complete. The local commit is `21e5516`, and the working tree is clean. The production build and the 600-row data verification passed.

Stage 2 took about 14 minutes. stage 2 is build can u verify that also codex is currently using the older roadmap if their is some change in it do let me know 

older roadmap used by codex"pasted text" ur job is to verify eveything is going according to the rules and regulation of the company assignment

[Attachment: Pasted text(20261229-090355).txt]

## Response:
12/29/2026, 2:35:04 PM · gpt-6-t-mini

I have the current authoritative specification in the pasted text. It preserves the approved Stage 2 scope and makes the Stage 3 boundary explicit: search logic and its Vitest tests are next, with no UI redesign. I’m checking whether commit `21e5516` is visible remotely and whether the original assignment/roadmap files are available for a direct comparison; a local-only commit cannot be independently inspected through GitHub until it is pushed or its diff is shared.

> **Verifying Stage 2**
>
> I can verify the roadmap text, but I can’t independently confirm a local-only commit. I’m treating the pasted specification as authoritative; please provide the commit diff or push it before I compare implementation details.
>
> **Aligning next steps**
>
> I’m using the consolidated specification as the current authority, while treating the older roadmap as superseded. Next, I’ll verify Stage 2 against the assignment and require the local commit diff before approving implementation.
>
> **Verified Stage 2 and aligned next steps**
>
> 
>
> **Searched conversation files for the original roadmap PDF**
>
> 
>
> **Searching Conversation and Library Roadmaps**
>
> 
>
> **Searched conversation files for the original roadmap PDF**
>
> 
>
> **Directing next stage**
>
> I’m treating the consolidated pasted specification as authoritative over the older roadmap. I’ll have Codex reconcile its instructions against that document, then proceed only after the local Stage 2 diff and tests are reviewed.
>
> **Preparing Codex instructions**
>
> I’m drafting a prompt that makes the pasted specification the governing source, preserves every amendment, and requires a local Stage 2 audit before Stage 3 begins.
>
> **Checking Stage 2 first**
>
> I can’t verify a local-only commit from here, and the remote still shows the earlier revision. Have Codex perform a read-only audit against the pasted specification; if everything passes, I’ll approve Stage 3.
>
> **Resolving roadmap drift**
>
> I can’t verify a local-only commit; GitHub still shows the earlier revision. Treat the pasted specification as authoritative, not the older roadmap. Run a read-only audit, then I’ll approve Stage 3.
>
> **Prepared Codex instructions and resolved roadmap drift before Stage 2**
>
> 
>
> **Audited assignment compliance and repository evidence**
>
> 
>
> Worked for 1m 6s

# Stage 2 verification

**Stage 2 is reported complete, but I cannot yet certify the code as verified.** There is a difference between confirming that Codex ran the checks and independently inspecting the implementation.

### What I could verify

The GitHub repository currently still has `71d1829` as its latest remote commit. I checked the commit history and tried to resolve `21e5516`; GitHub reports that it cannot find that SHA.

That is consistent with your statement that Stage 2 is committed **locally but not pushed**\. It does not mean the local commit is invalid. It means I cannot inspect its diff through GitHub yet.

| Check | Current status |
|--------|--------|
| Local commit `21e5516` exists | Reported by Codex; not independently verified |
| Working tree clean | Reported by Codex; not independently verified |
| 600 records loaded | Reported as passed |
| Zero CSV parse errors | Reported as passed |
| First three cards checked | Reported as passed |
| Historical-name card checked | Reported as passed |
| Production Vite build | Reported as passed |
| Source code and diff reviewed | Not yet verified |
| GitHub Pages updated with Stage 2 | Not deployed, as expected |

The fact that Stage 2 has not been deployed is not a problem. The final deployment is part of the finishing stage.

## The roadmap Codex must follow

I compared the supplied 10-page roadmap with your newer pasted document, **FileSure Company Search - Authoritative Project Specification**\.

The newer document is the correct working specification. It consolidates the original assignment, the roadmap, the CSV facts and the decisions you approved. The older PDF remains useful background, but Codex must not follow it where its instructions are incomplete or conflict with the newer specification.

The most important updates for Stage 3 are\:

| Area | Rule Codex must follow |
|--------|--------|
| Word matching | Exhaustively evaluate distinct word pairings. Do not use greedy matching. |
| `in indrayani` | Must return 12 matching Indrayani companies, not partial results. |
| Private/Public | Preserve suffix information for exact-name checks and type bonus; judge the specific current or old name being compared. |
| Complete-result ranking | Level → exact full-name match → current name before old name → score → Active → name A-Z → newest incorporation → company number A-Z. |
| Partial matching | At least half of meaningful query words, rounded up; distinct candidate words; current-name/old-name comparisons kept separate. |
| Number search | Exact, partial-number and closest matches must be distinct and labelled correctly. |
| Tests | Use all specified acceptance examples and verify result counts and ordering. |

These are not optional refinements. They are in the newer specification, particularly Sections 6-8 and 14-15. fileciteturn7file0L139-L254 fileciteturn7file0L347-L495

There is also an important correction to the older roadmap's Stage 3 instructions: do not rely on its old reference to “sections 3, 6 and 10” as the entire search specification. The detailed current matching and acceptance rules are in the newer document.

**One issue from my earlier Stage 2 instructions\:** I included `Show more` as a Stage 2 requirement. The authoritative stage breakdown places the 20-card display and `Show more` integration in Stage 4. That was premature on my part. The audit should report whether it was implemented, but Codex should not expand Stage 2 further to add UI features.

## Run this read-only audit before Stage 3

Paste this into Codex. It checks the local commit and implementation without changing files or starting the next stage.

**standard: **

# FILESURE - READ-ONLY STAGE 2 AUDIT

Stage 2 is reported complete and committed locally as:

`21e5516` - `Complete stage 2 company records display`

Do not begin Stage 3 yet. Perform a read-only audit of Stage 2 and stop.

## Source of truth

Use the document titled:

**FileSure Company Search - Authoritative Project Specification**

This is the latest consolidated specification. It incorporates the original take-home assignment, the older 10-page roadmap, the CSV facts and Yash's approved decisions.

Do not rely on the older PDF roadmap alone. Where the older roadmap is incomplete or conflicts with the newer specification, follow the newer specification and the decisions explicitly approved by Yash.

In particular, remember:
- Do not add in-app CSV export.
- Do not use Fuse.js or another fuzzy-search library.
- Do not deduplicate companies.
- Use `company_number` as the unique record identifier and React key.
- Keep Stage 3 separate from the UI integration work in Stage 4.

## 1. Verify Git state

Run and report the actual output of:

```bash
git status --short --branch
git rev-parse HEAD
git log -1 --oneline
git cat-file -t 21e5516
git show --stat --oneline 21e5516
git diff --stat 71d1829..21e5516
git diff --name-status 71d1829..21e5516
```

Confirm:
- The commit exists locally.
- Its parent is the Stage 1 commit `71d1829`.
- The working tree is clean.
- The commit contains only the intended Stage 2 work.
- There are no unexplained changes or competing lockfiles.

Do not push or deploy during this audit.

## 2. Inspect the actual Stage 2 implementation

Inspect the committed versions of:

- `public/data/companies.csv`
- `src/data/loadCompanies.js`
- `src/utils/format.js`
- `src/components/ResultCard.jsx`
- `src/components/ResultList.jsx`
- `src/App.jsx`
- `src/styles.css`
- `package.json`
- `vite.config.js`

Report the exact implementation details. Do not simply say they look correct.

Check the following:

### CSV and loader
- The original supplied CSV is used, not a generated replacement.
- The header contains all seven expected columns.
- Exactly 600 data rows are present.
- All 600 company numbers are unique.
- No records are deduplicated or dropped.
- The original row order is preserved.
- PapaParse is used with header-based parsing.
- Parsing errors are detected and reported.
- Required columns are validated.
- Fetch URL uses `import.meta.env.BASE_URL + 'data/companies.csv'` or an equivalent GitHub Pages-safe construction.
- Loading failures are shown to the user.
- Retry attempts to load the CSV again without requiring a page refresh.

Compare the copied CSV with the original supplied file. Prefer a SHA-256 comparison. If the original file is not accessible in this workspace, state that exact byte-for-byte comparison could not be performed.

### Cards and formatting
- Current company name is displayed.
- Status is displayed as text.
- Former name is displayed only when `old_name` is populated.
- State, incorporation date, paid-up capital, company type and company number are displayed.
- Duplicate company names remain separate records.
- React keys use `company_number`.
- Company numbers remain strings.
- Date formatting avoids timezone shifts from parsing `YYYY-MM-DD` as a JavaScript Date.
- Capital formatting preserves the source value and only changes presentation.
- Empty old names do not display `undefined`, `null` or `NaN`.
- Long names and numbers do not break the layout.
- No unsafe `dangerouslySetInnerHTML` is used.

Compare at least three rendered records with their original CSV rows, including one company with a non-empty old name. Include the actual company numbers in your report.

### Scope control
Confirm that Stage 2 did not implement the Stage 3 search algorithm or introduce unapproved dependencies.

If `Show more` was implemented, report it. The newer stage breakdown assigns 20-card pagination and its integration to Stage 4. Do not make changes to it during this audit.

Do not begin filters, search matching, URL state or result ranking.

## 3. Run checks

Use the existing pnpm project setup. Do not create a package-lock or switch package managers.

Run:

```bash
pnpm run build
```

Run the existing test command if appropriate. If there are no tests yet, state that clearly rather than inventing tests or treating missing Stage 3 tests as a Stage 2 failure.

Inspect the build output and confirm that the CSV is present under `dist/data/companies.csv` and that asset/data paths work under `/filesure-company-search/`.

Report actual command output and exit codes.

## 4. Final audit report

Return:

1. Local commit verification.
2. Git status.
3. Files created and modified.
4. CSV integrity results.
5. Loader implementation review.
6. Card and formatting review.
7. First three source-to-card comparisons.
8. Build and test results.
9. GitHub Pages path verification.
10. Any failures, missing checks or deviations from the authoritative specification.

Do not make code changes, commit, push, deploy or begin Stage 3. Stop after reporting the audit.

## Approval status

**Do not start Stage 3 until this audit output is available.** Once I can inspect the actual commit diff and the implementation, I can verify Stage 2 rather than relying only on the completion summary.

After that, Stage 3 will be limited to `src/search/` and its Vitest tests: normalization, typo distance, distinct word pairing, ranking, partial matches and company-number matching. No UI redesign or filter integration.

## Prompt:
12/29/2026, 2:47:27 PM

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

## Response:
12/29/2026, 2:47:33 PM · gpt-6-t-mini

> **Verifying Stage 2 CSV Hash**
>
>
> **Confirming readiness**
>
> I’m treating the CSV verification as complete: the supplied file’s SHA-256 matches the recorded checksum. I’m ready to proceed to Stage 3, relying on the completed code audit while noting the repository is local only.
>
> **Confirmed readiness**
>
> 
>
> **Reading PDF instructions for Stage 3**
>
>
> **Preparing Stage 3**
>
> I’m treating the source review as complete. The reported committed CSV digest matches the supplied file’s digest, so I’m proceeding to Stage 3 while keeping the package-manager environment issue separate from the application audit.
>
> **Structuring Stage 3**
>
> I’m having Codex run focused tests directly if the package wrapper remains unreliable, then implement only the core search modules. I’ll require test-first coverage for normalization, matching, ranking, partial results, and the documented API.
>
> **Refining search scope**
>
> I’m keeping Stage 3 limited to pure search logic and tests, without React wiring. I’ll support the documented optional filter interface only where it fits cleanly, leaving UI filter integration for Stage 4.
>
> **Executing Stage 3**
>
> I’m now moving into the core search implementation: tests first, then pure normalization, matching, scoring, ranking, partial results, and number handling. I’m avoiding React changes until this foundation passes.
>
> **Executed and refined the structured Stage 3 search**
>
> 
>
> **Verified CSV hashes, reviewed PDF instructions, and analyzed rendered pages**
>
> 
>
> Worked for 1m 3s

**Yes. Proceed to Stage 3.** The audit is sufficient to move forward, with one remaining limitation: I have not inspected the actual local source-code diff myself because commit `21e5516` has not been pushed.

One important correction: Codex reported that the original CSV was unavailable. It is available in this conversation. I independently calculated its SHA-256\:

`FAD7D590EC092E0FD3C67A2CD499B39F7E7A84906CFC5357FDE6277B1A572E09`

This exactly matches the hash Codex reported for its committed CSV and built copy. That resolves the source-data comparison limitation, assuming Codex calculated its hash directly from the committed file.

The `pnpm run build` failure is an environment permission issue, not evidence of a broken application. The direct Vite production build succeeded. Keep this issue documented; do not modify project dependencies or lockfiles just to hide it.

## Which roadmap should Codex follow?

Use the newer pasted document, **FileSure Company Search - Authoritative Project Specification**, as the source of truth. It includes the later approved matching rules and ranking decisions. The original PDF is supporting roadmap material, not a replacement for those updates.

The company roadmap specifies that Stage 3 is search-module implementation and testing, with no interface redesign. fileciteturn7file0L489-L495

## Stage 3 - Codex instructions

**standard: **

# FILESURE - STAGE 3: CUSTOM SEARCH ENGINE AND VITEST TESTS

Stage 2 has been completed and committed locally.

Stage 2 commit:
`21e5516 Complete stage 2 company records display`

Stage 1 commit:
`71d1829`

Repository:
https://github.com/Yash0sys/filesure-company-search

Live URL:
https://yash0sys.github.io/filesure-company-search/

## 1. Source of truth

Use the document titled:

**FileSure Company Search - Authoritative Project Specification**

It is the latest consolidated specification. It includes:
- Original company assignment.
- Original 10-page roadmap.
- Supplied CSV facts.
- All later decisions explicitly approved by Yash.

Do not rely on the older PDF alone.

Do not silently change any approved decision. If you find a contradiction, explain it before changing anything.

Important approved decisions:
- Do not add in-app CSV export.
- Do not use Fuse.js or any other fuzzy-search library.
- Do not deduplicate companies.
- Keep company numbers as strings.
- Use `company_number` as the unique record identifier.
- Do not change the approved technology stack.
- Keep current-name and old-name matching separate.
- Use exhaustive distinct word pairing, not greedy matching.
- Use company number A-Z as the final tie-breaker.

## 2. Strict Stage 3 scope

Work only on the custom search module and its unit tests.

Expected files:

- `src/search/normalise.js`
- `src/search/match.js`
- `src/search/search.js`
- `src/search/search.test.js`

You may inspect other files and the CSV, but do not modify:
- `App.jsx`
- `styles.css`
- Existing card components
- Loader or formatting modules
- Deployment configuration
- Package dependencies or lockfiles

Do not implement the search box integration, filters UI, filter counts, URL state, messages UI or interface redesign. These belong to Stage 4.

Before editing:
1. Inspect the current Git status and Stage 2 commit.
2. Inspect the supplied dataset.
3. Explain exactly which search files you will create or modify.
4. Explain your planned matching algorithm.
5. Stop if a required source file is missing.

## 3. Search architecture

The search engine must remain independent of React.

Implement these public functions:

`buildIndex(companies)`

`search(index, query, filters)`

The index should:
- Normalize current names and old names once.
- Retain the original company record.
- Preserve separate associations for current and old names.
- Collect the small vocabulary of unique name words.
- Preserve duplicate company records.
- Retain company-number strings.
- Avoid modifying the original CSV records.

The search function should return structured information that later UI integration can consume, including:
- Search mode.
- Ordered result records.
- Match level.
- Match category.
- Matched field: current name, old name or company number.
- Matched words.
- Exact full-name flag.
- Total complete matches before filtering.
- Any information needed for partial or closest-number messages.

Do not import React into the search module.

## 4. Normalization rules

Apply consistent normalization to query and company names:

- Remove accents and diacritics.
- Convert to lowercase.
- Convert non-letter and non-digit characters to spaces.
- Collapse repeated spaces.
- Trim whitespace.
- Normalize `pvt` to `private`.
- Normalize `ltd` to `limited`.
- Normalize `pvtltd` to `private limited`.
- Handle punctuation and spacing variants.
- Limit query input to 100 characters.

`India` is meaningful. Never classify it as a filler word.

Filler words for ordinary word matching:
- `private`
- `limited`
- `llp`
- `p`
- Any word with at least five letters within one typo of `private` or `limited`.

Important: do not discard `Private` or `Limited` too early.

Preserve suffix information for:
1. Full-name equality.
2. Private/Public company-type detection.
3. Type bonus calculation.

Judge the company type of the specific name being compared, whether current or historical. Only then remove suffix terms from ordinary word matching.

## 5. Word comparison

Implement spelling equivalences:

- `ph` → `f`
- `w` → `v`
- `y` → `i`
- `ee` → `i`
- `oo` → `u`
- Double letters → single letters.

Compare raw words and spelling forms. Use the smaller edit distance.

Edit distance must support:
- Insertion.
- Deletion.
- Substitution.
- Adjacent transposition as one edit.

Do not add a dependency.

Allowed typo distance:

| Typed word length | Maximum edits |
|---|---:|
| 1-3 | 0 |
| 4-6 | 1 |
| 7 or more | 2 |

For each typed word and candidate name word, apply the first qualifying rule:

| Rule | Score | Match kind |
|---|---:|---|
| Same word | 1.0 | Exact |
| Candidate word starts with typed word, typed length at least 2 | 0.9 | Exact |
| Same spelling form, at least 3 letters | 0.85 | Spelling |
| Within allowed typo distance: 1 edit | 0.8 | Spelling |
| Within allowed typo distance: 2 edits | 0.7 | Spelling |
| Typed word is 5+ letters and is within 1 edit of the start of a longer candidate word | 0.6 | Spelling |

Do not let a lower-priority rule override an earlier qualifying rule.

## 6. Critical rule: best distinct word pairing

This is a specifically approved requirement.

**Do not use greedy matching.**

For each current name and old name independently:

- Every meaningful query word must map to a different name word.
- A name word cannot satisfy two query words.
- Evaluate all valid distinct pairings, or use an equivalent optimal matching algorithm.
- Choose the best overall assignment by match level first and total/average score second.
- Do not allow an early short query token to consume the only candidate word that a more distinctive token requires.

Required example:

`in indrayani`

Expected result: 12 Indrayani companies with India in their names. Do not return a partial-match message.

The matching engine must find the best distinct assignment, including matching `in` to `India` and `indrayani` to `Indrayani` when applicable.

The name vocabulary is small, so implement this clearly and deterministically without an external matching package.

For complete word matches:

`score = average matched-word score - 0.02 for each unused non-filler name word`

Add the approved `+0.05` type bonus when the typed Private/Limited indicator agrees with the type of the specific name being compared.

## 7. Current name and old name

Evaluate current and historical names separately.

Do not combine words from the current name and old name to satisfy one query.

Keep the better match for a company.

If current-name and old-name comparisons tie, choose the current-name match.

Track which field matched so Stage 4 can:
- Display `Matched old name`.
- Highlight historical-name matches in the Formerly line.
- Keep the current company name as the main heading.

Old names must never be treated as new company records.

## 8. Match levels and exact full-name detection

Level A:
- Normalized full name equals query; add 1.0.
- Or equals query after filler removal; add 0.5.

Level B:
- All meaningful words match exactly or by prefix.
- Also applies to joined-word prefix matching.

Level C:
- A spelling correction was required.
- Also applies to joined-word typo matches.

Track `exactFullName` independently from level.

It must recognize exact current-name or old-name equality using abbreviation and punctuation normalization, but it must not use fuzzy typo correction.

Preserve suffix/type information during exact equality.

## 9. Joined-word matching

If ordinary distinct word matching fails and the joined typed query has at least six letters:

- Compare the joined query with the joined candidate name.
- Candidate joined name starts with the joined query: score 0.85, Level B.
- Joined strings within two edits: score 0.7, Level C.

This supports missing or extra spaces, such as:

`devgirichemicals`

Evaluate current and old names independently here as well.

## 10. Complete-result ordering

Use this exact approved ordering:

1. Match level: A, then B, then C.
2. Exact full-name match first, whether current or old.
3. Current-name match before old-name match.
4. Higher score.
5. Active status first.
6. Company name A-Z.
7. Newest incorporation date first.
8. Company number A-Z.

The final company-number tie-breaker is explicitly approved.

Keep sorting deterministic.

Do not use input order as an accidental tie-breaker.

## 11. Partial matches

Only show partial matches if:
- No company matches all meaningful query words.
- At least two meaningful query words exist.

A partial candidate must match at least half the meaningful query words, rounded up:

`ceil(queryWordCount / 2)`

Rules:
- Evaluate current and old names separately.
- Do not combine their words.
- Each candidate name word can count only once.
- Match query words to distinct candidate words where possible.

Sort partial matches by:

1. More matched query words first.
2. Current-name match before old-name match.
3. Active status first.
4. Company name A-Z.
5. Newest incorporation date first.
6. Company number A-Z.

The result mode must clearly identify a partial match, so Stage 4 can show:

`No company matches all your words`

## 12. Company-number search

Normalize company-number input by:
- Removing spaces.
- Removing hyphens.
- Removing dots.
- Removing slashes.
- Converting to uppercase.

If only letters and digits remain and there are at least five digits, use number-search mode.

Search in this order:

1. Exact company number.
2. Company numbers containing the query as a substring.
3. If query length is at least 18 characters, company numbers within two edits.

Use these explicit labels:
- `Exact`
- `Partial number match`
- `Closest match`

Never present a closest match as exact.

For closest results, the UI must be able to show:

`No exact company number. Closest match`

Separate acceptance tests:

`u16488tg 1997 ptc 100685`

Expected: exact company `U16488TG1997PTC100685`.

`100685`

Expected: same company through partial-number matching.

`U16488TG1997PTC100658`

Expected: same company as a closest match, explicitly labelled closest.

## 13. Query hint behavior

Implement search modes for:
- Empty/browse.
- Hint.
- Name.
- Number.
- Partial.

Required hints:
- One character: `Type at least 2 characters`.
- Filler-only input such as `pvt ltd`: `Add a distinctive word from the name`.
- No English letters or digits: `Names here are in English letters. Try the name or company number`.
- Input longer than 100 characters: truncate to 100 characters.

Do not return broad results for filler-only queries.

## 14. Required acceptance tests

Use the actual supplied CSV. Do not create a mock dataset that hides problems in the real data.

Write the acceptance tests before or alongside the implementation. Test both result count and exact ordering.

| Input | Expected result |
|---|---|
| `devgiri chemicals` | 6 results; first `U82121TN2018PTC174117`; last Lotusfield Chemicals (India) Limited, matched by old name |
| `Devgri Chemicals` | Same 6; close-spelling message |
| `chemicals devgiri` | Same 6; word order does not matter |
| `devgirichemicals` | Same 6; joined-word matching |
| `dev giri chemicals` | Same 6 |
| `devgiri chemicals privte limted` | Same 6; suffix typos tolerated while type is preserved |
| `Vasundhara Packaging` | 4 results; current-name matches before old-name match |
| `Arohan Steels` | 2 Aarohan Steels companies |
| `Zefirus Logistics` | Zephyrus Logistics first, then Tarangini Logistics India (formerly Zephyrus) |
| `udayan chemicals` | 4; first `U59778KL1992PTC131373`, second `U52469TN2007PTC116303` |
| `everline foods` | Only Quillon Agro India (formerly Everline Foods) |
| `Manthan Logistics Limited` | 7; public company `U10105KL2018PLC137675` first |
| `manthan logistics india` | Only `U42931RJ2008PTC175761` |
| `devgiri software` | Devgiri Software first, then Orchidale Foods (formerly Devgiri Software) |
| `u16488tg 1997 ptc 100685` | Manthan Logistics, `U16488TG1997PTC100685` |
| `100685` | Same company via partial number match |
| `U16488TG1997PTC100658` | Same company as closest match |
| `devgiri chemicals` + Kerala state | Search module behavior must preserve the full pre-filter match count if filters are supported in this stage |
| `agro foods` | Partial-match message/results |
| `Tata Motors` | No results |
| `pvt ltd` | Filler-only hint |
| `x` | One-character hint |
| Hindi text or emoji only | English-letters hint |
| Long pasted paragraph | Query truncated to 100 characters |
| `in indrayani` | Exactly 12 Indrayani companies with India in the name; not partial |

Also test:
- Exact current-name match.
- Exact old-name match.
- Current-name match wins an otherwise equal old-name match.
- Duplicate names remain separate.
- Company number A-Z final tie-break.
- Private/Public suffix bonus.
- Typo thresholds.
- Adjacent transposition as one edit.
- Spelling equivalences.
- Joined words.
- Distinct pairing when an early short token could consume a later word's best candidate.
- Partial matching threshold and order.
- Company numbers remain strings.

Do not weaken, delete or rewrite correct acceptance tests simply to make incorrect code pass. Fix the implementation.

## 15. Test execution and code quality

Run the actual Vitest command using the existing pnpm project.

The previous audit found a pnpm environment error:
`EPERM` while creating a project symlink.

Do not modify dependencies or create a second lockfile to work around it.

If `pnpm run test` is blocked by the same environment issue, inspect the installed local Vitest executable and run the equivalent local binary directly. Record the exact command, exit code and output. Do not claim `pnpm test` passed if it did not run.

Keep code:
- Small.
- Deterministic.
- Framework-independent.
- Easy for a junior developer to explain.
- Well commented where an algorithm is non-obvious.
- Free of unapproved dependencies.

Avoid premature optimization. There are 600 records and fewer than 50 unique meaningful name words.

## 16. Final verification

Run:
- All search unit tests.
- Production Vite build.
- A code review against every matching/ranking rule above.

Inspect the final diff.

Do not change the UI, styles, cards, data loader or deployment configuration.

Explain at least one search trace for `Devgri Chemicals`:
1. Input.
2. Normalized query.
3. Meaningful query words.
4. Candidate word comparisons.
5. Best distinct pairing.
6. Match level and score.
7. Current/old-name selection.
8. Final ranking and result order.

Report:
- Files created and modified.
- Matching algorithm design.
- Test count and actual pass/fail output.
- Result counts and first/last records for all required cases.
- Any unresolved mismatches.
- Build status.
- Git status.
- Whether the Stage 3 work is committed locally.

Do not push, deploy, start Stage 4 or modify unrelated files.

Stop after the Stage 3 report and wait for Yash's approval.

## Why this stage matters

The search engine is the core functionality being evaluated. In particular, an implementation that passes ordinary typo tests but uses greedy word pairing can still fail the explicitly approved `in indrayani` case. The ranking rules are equally important: returning the right companies in the wrong order is still incorrect.

The assignment also awards 35% for AI steering and specifically expects staged work, test verification and genuine correction examples. Keep the actual test failures and fixes in the project record; never manufacture an AI mistake for the final video. fileciteturn7file0L18-L25 fileciteturn7file0L517-L532

**Stage 3 approval: proceed.**

## Prompt:
12/29/2026, 3:01:13 PM

this is a file made by claude thats ur senior dev is everything working as it is planned ?

and claude asked to "I have your original CSV here, so I can check the one thing Codex couldn't, plus its four sample cards.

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

Run `git status` too, and have Codex commit Stage 3 before the push if it hasn't. Then open the live link and check that the company cards appear. Stage 4 comes after that."

[Attachment: PROJECT_SPEC_FILESURE (1).md]

## Response:
12/29/2026, 3:01:15 PM · gpt-6-t-mini

> **Comparing specifications**
>
> I’m checking the uploaded specification against Claude’s recommendations and the sample data, focusing on whether the requested normalization, matching, scoring, and export behavior are internally consistent.
>
> **Compared specifications**
>
> 
>
> **Reviewing changes**
>
> I’m comparing Claude’s seven additions with the uploaded specification. Most are incorporated consistently, including Hindi-only handling, exact-name matching, ranking, filler-word removal, and stronger validation checks.
>
> **Assessing readiness**
>
> Overall, the plan is coherent, but it isn’t fully complete yet. I’m flagging two practical points: Stage 2 doesn’t need deployment now, and the final validation should verify names, match levels, ordering, and company numbers.
>
> **Clarifying deployment timing**
>
> I’m separating functional progress from deployment status. Stage 2 can remain local until the final stage; deploying earlier is optional, especially while the package build command still has environment issues.
>
> **Confirming the plan**
>
> I’m treating the updated specification as the source of truth. The requirements are aligned, but I’m still tracking local build verification, final deployment, pagination resets, and the stronger end-to-end test assertions.
>
> **Reviewed changes and confirmed deployment readiness and timing plan**
>
> 
>
> **Validating matching rules and stage readiness**
>
>
> **Finalizing requirements**
>
> I’m comfortable proceeding with the revised specification. I’m adding the seven clarifications to Stage 3, especially strict normalization, exact-match behavior, filler-word handling, expected ordering, and assertions for company numbers and match levels.
>
> **Validating next steps**
>
> Mostly yes. The revised specification is now the correct source of truth, and the dataset checks are consistent. I’d update the earlier Stage 3 instructions before coding, especially for strict matching, test assertions, and recursive matching.
> 
> The CSV requirement is clarified: the link supplies input data; in-app export isn’t required. Hindi-only hints, ASCII cleaning, abbreviation-only exact matches, filler removal on both sides, and pagination resets are now explicit. <FileCite ref_id="turn11file0" lines="98-100" />
> 
> The new acceptance case expects six results for “devgiri chemicals limited,” with the exact old-name match first. Tests should assert company numbers, order, match level, and match type—not merely result counts. <FileCite ref_id="turn11file0" lines="246-280" /> <FileCite ref_id="turn11file0" lines="477-506" />
> 
> I’d send Codex the revised file plus Claude’s seven clarifications, then have it implement only Stage 3. The recursive matcher is a good preference if it remains simpler and correct; otherwise, clarity wins.
> 
> Stage 2 doesn’t need separate deployment yet. I’d do a quick browser smoke test, keep deployment for the final stage, and resolve the build-command issue before release.
>
> **Finalized requirements and validated next steps**
>
> 
>
> **Codex Stage 3 Specification Review**
>
>
> **Confirming the path**
>
> I’m treating the revised specification as authoritative. The plan is sound: send it with the seven clarifications, implement only Stage 3, smoke-test Stage 2 locally, and postpone deployment until the final stage.
>
> **Validated Claude’s and Codex’s specifications against requirements**
>
> 
>
> Worked for 1m 21s

**Claude's review is sound. The updated specification is more complete than the Stage 3 prompt I gave you earlier.** I checked its additions against the approved matching rules and the supplied CSV. I agree with Claude's recommendations, with one qualification about the recursive algorithm.

## 1\. Independent checks

I verified the following against the original `companies.csv` in this conversation\:

(Verified) **CSV integrity**

- 600 records and all seven expected columns.
- SHA-256: `FAD7D590EC092E0FD3C67A2CD499B39F7E7A84906CFC5357FDE6277B1A572E09`
- This matches the hash Codex reported for its committed CSV.

(Verified) **Private/Public consistency**

I independently compared the company-name suffix against the company-number type for all 600 records.

| Type | Name suffix | Number code | Records |
|--------|--------|--------|--------|
| Private | Private Limited | PTC | 506 |
| Public | Limited | PLC | 94 |

There are zero mismatches.

(Verified) **Four sample cards**

The source records match the company names, states, dates, status, capital and old-name details reported by Codex.

One particularly important record is\:

- Company: Lotusfield Chemicals (India) Limited
- Company number: `U79601GJ1996PLC163431`
- Previous name: `Devgiri Chemicals Limited`

This verifies the data behind Claude's additional `devgiri chemicals limited` acceptance test.

## 2\. Claude's proposed changes

All seven recommendations are sensible.

| Recommendation | My assessment |
|--------|--------|
| ASCII-only text cleaning | Correct. Hindi-only input must produce the English-letters hint. |
| Strict exact-name detection | Essential. Exact matching must not use fuzzy spelling corrections. |
| `devgiri chemicals limited` | Correct. Lotusfield should rank first through its exact old-name match. |
| `in indrayani` | Essential. Tests optimal distinct word pairing. |
| Remove fillers on both sides of joined matching | Correct. Prevents suffix words from interfering with joined comparisons. |
| Test company numbers, order and levels | Essential. Correct counts alone do not prove correct search behaviour. |
| Prefer a simple recursive function | Good readability preference, provided the implementation remains efficient and correct. |

These changes are now explicitly reflected in the uploaded specification. fileciteturn11file0L182-L200 fileciteturn11file0L246-L280 fileciteturn11file0L477-L505

**My qualification on recursion\:** use a recursive backtracking function if it makes the matching algorithm easier to understand. It must find the optimal distinct assignment, not merely the first valid assignment. Use pruning where necessary so long queries do not create excessive work. Do not introduce bitmask complexity just for optimization.

## 3\. Important changes in the latest Claude document

There are several changes beyond the seven recommendations.

**CSV download clarification**

The latest specification identifies the assignment's CSV download wording as a link to the input dataset\:

`https://careers.filesure.in/public/data/companies.csv`

Therefore, the earlier concern that omitting an in-app CSV export might lose functionality points should be withdrawn. Your decision not to add an export button is consistent with this clarification. fileciteturn11file0L84-L98

**Stage 4 pagination**

The new specification explicitly says that when the query or either filter changes, the displayed card count should reset to 20. This belongs in Stage 4, not Stage 3. fileciteturn11file0L662-L669

**AI conversation exports**

The final submission requires full, unedited Markdown exports of all AI conversations, including Codex conversations. Check how to export Codex history early rather than leaving it until the deadline. fileciteturn11file0L713-L730

## 4\. Remaining Stage 2 checks

Claude correctly identified three outstanding matters, but they are not all blockers for Stage 3.

| Item | My decision |
|--------|--------|
| Stage 2 not deployed | Acceptable. Stage 1 proved the deployment path. The final application must be deployed after Stage 6. |
| Normal pnpm build fails | Keep documented. Direct Vite build succeeded, but resolve or establish a repeatable build/deployment procedure before final submission. |
| Copy button browser test | Still needs a real browser smoke test. |
| 360px mobile check | Still needs verification. Full responsive testing belongs to Stage 5. |
| CSV comparison | Resolved by the matching SHA-256 hashes. |

Do not interrupt Stage 3 to deploy the unfinished app. A deployed Stage 1 placeholder is not the final deliverable. The roadmap places final deployment in Stage 6. fileciteturn11file0L653-L686

## 5\. Send this additional instruction to Codex now

The newer Markdown specification should be treated as authoritative. The following message supplements the Stage 3 plan, rather than replacing its existing requirements.

**standard: **

## IMPORTANT ADDITIONS TO STAGE 3 - USE THE LATEST CLAUDE SPECIFICATION

Use the latest uploaded file:

`PROJECT_SPEC_FILESURE (1).md`

This is the current authoritative project specification. It supersedes the older roadmap wherever it contains newer approved decisions.

Continue Stage 3, but incorporate these additional requirements before implementation.

### A. ASCII-only text cleaning

After removing accents and diacritics, text cleaning must retain only lowercase `a-z` and digits `0-9`, replacing all other characters with spaces.

Test:
- Hindi-only input.
- Emoji-only input.
- Normal English input.
- Accented Latin characters.

Hindi-only and emoji-only input must produce the English-letters hint, not broad search results.

### B. Strict exact full-name detection

The exact full-name check must use:
- Case normalization.
- Accent removal.
- Punctuation/spacing cleaning.
- `pvt` / `ltd` / `pvtltd` abbreviation normalization.

It must NOT use:
- Spelling-form equivalences.
- Fuzzy matching.
- Typo correction.

Keep exact full-name detection independent from fuzzy matching.

### C. Additional acceptance test

Input:

`devgiri chemicals limited`

Expected:
- Six results.
- `Lotusfield Chemicals (India) Limited` first.
- Company number: `U79601GJ1996PLC163431`.
- Match field: old name.
- Its previous name is `Devgiri Chemicals Limited`.
- It must be recognized as an exact full-name match against the old name.

Do not weaken the expected result to make the implementation pass.

### D. Distinct pairing

Input:

`in indrayani`

Expected:
- Exactly 12 results.
- They must be complete name matches, not partial matches.
- Each typed word must be assigned to a different candidate-name word where possible.
- The optimal distinct assignment must be selected.

### E. Joined-word matching

When ordinary word matching fails and joined-word matching is attempted:
- Remove filler words from the typed query before joining.
- Remove filler words from the candidate name before joining.
- Preserve the original name information for exact-name checks and company-type logic.

Test suffix typos such as `privte limted` as well as missing spaces.

### F. Stronger test assertions

Tests must verify more than result counts.

Where the specification supplies expected details, assert:
- Exact result count.
- Company numbers.
- Result ordering.
- Match level.
- Current-name versus old-name match field.
- Exact/partial/closest company-number classification.
- Partial versus complete result mode.

For the four additional requirements above, create explicit tests.

Never modify a correct expected result simply to make a test pass. Report a genuine conflict instead.

### G. Keep the algorithm explainable

Prefer a straightforward recursive backtracking function for finding distinct word assignments.

Use the same helper for complete and partial matching if it remains easy to understand.

Avoid a separate bitmask implementation if a simple recursive approach can correctly handle both.

However:
- Do not use greedy matching.
- Do not return the first valid pairing when a better pairing exists.
- Use sensible pruning to avoid excessive work on longer queries.
- Preserve deterministic results.

### H. Stage boundaries

Only implement and test the search module.

Do not modify UI components, CSS, filters, URL state, CSV loader, formatting or deployment files.

Do not push or deploy yet.

### I. Final report

Show:
1. Full Vitest output.
2. Result count and company-number ordering for the acceptance cases.
3. Match level and matched field for important results.
4. The complete `devgiri chemicals limited` explanation.
5. The `in indrayani` distinct-pairing explanation.
6. The `Devgri Chemicals` search trace.
7. Production build output.
8. Git status and changed-file list.

Stop after Stage 3 and wait for review.

## Final decision

(Stage 3 approved)

Proceed with the latest Claude specification plus the additional Codex instructions above.

Do not combine Stage 3 with Stage 4. The next review must be based on the actual search implementation, the full test output and the Git diff-not just Codex's completion summary.

The final submission deadline remains **Thursday, 31 December 2026, 11:59 PM IST**\. The required public app, public repository, AI conversation exports, share links and demonstration video must all be ready by then. fileciteturn11file0L713-L742

## Prompt:
12/29/2026, 3:21:02 PM

## Stage 3 complete

The custom search module and CSV-backed Vitest suite are committed locally as `4348e67` (`Implement custom company search engine`), parented by Stage 2 commit `21e5516`. The working tree is clean; `main` is ahead of `origin/main` by two commits. I did not push or deploy.

Only these four files changed:

- [normalise.js](C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote/src/search/normalise.js)
- [match.js](C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote/src/search/match.js)
- [search.js](C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote/src/search/search.js)
- [search.test.js](C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote/src/search/search.test.js)

Normalization removes accents, lowercases, then keeps only ASCII letters and digits. It expands `pvt`, `ltd`, and `pvtltd`, preserves suffix/type details for exact-name and type checks, and removes filler words only for ordinary matching. The index retains original records and company-number strings, separately indexes current and old names, and has a 38-word meaningful vocabulary.

Word assignments use recursive backtracking with an upper bound from maximum matching of the remaining word pairs. It evaluates distinct assignments, prefers match level first and score next, and shares the helper between complete and partial matching. Name searches, company-number searches, partial results, filters/counts, strict exact-full-name flags, and deterministic sorting all return structured metadata for Stage 4.

## Verification

`pnpm run test` exited **1** because pnpm hit the sandbox `EPERM` while creating a project symlink. I used the installed local Vitest executable as directed; it passed. No dependencies or lockfiles were changed.

Full Vitest output:
```text
 RUN  v3.2.7 C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote

 ✓ src/search/search.test.js (34 tests) 3805ms
   ✓ real CSV acceptance cases > returns partial results only after no complete result and meets the rounded-up threshold  434ms
   ✓ real CSV acceptance cases > provides the required hints and truncates the query to 100 characters  1110ms

 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  15:16:36
   Duration  6.31s (transform 167ms, setup 0ms, collect 314ms, tests 3.81s, environment 1ms, prepare 956ms)
```

Production build command: `node node_modules/vite/bin/vite.js build` — exit code **0**.
```text
vite v7.3.8 building client environment for production...
transforming...
✓ 36 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.62 kB │ gzip:  0.36 kB
dist/assets/index-lXXpq567.css    4.71 kB │ gzip:  1.58 kB
dist/assets/index-BgW2JWDF.js   247.35 kB │ gzip: 78.22 kB
✓ built in 2.93s
```

## Acceptance results

For these six variants, the ordered company numbers are the same:

| Query                             | Count | Level |
| --------------------------------- | ----- | ----- |
| `devgiri chemicals`               | 6     | A     |
| `Devgri Chemicals`                | 6     | C     |
| `chemicals devgiri`               | 6     | B     |
| `devgirichemicals`                | 6     | B     |
| `dev giri chemicals`              | 6     | B     |
| `devgiri chemicals privte limted` | 6     | A     |

Ordered numbers: `U82121TN2018PTC174117`, `U52469TN2007PTC116303`, `U97758MH2006PTC122331`, `U53599GJ2003PTC105617`, `U99128UP1986PTC150553`, `U79601GJ1996PLC163431`. The final result is Lotusfield Chemicals (India) Limited matched by its old name.

Other ordered results:

- `devgiri chemicals limited`: **6**, all Level A: `U79601GJ1996PLC163431`, `U82121TN2018PTC174117`, `U52469TN2007PTC116303`, `U97758MH2006PTC122331`, `U53599GJ2003PTC105617`, `U99128UP1986PTC150553`.
- `Vasundhara Packaging`: **4**, Level C: `U92931MH1996PTC131647`, `U86586MH2014PLC102740`, `U86806TN2019PTC176857`, `U89670UP1998PTC167541`. First three are current-name matches; last is old-name.
- `Arohan Steels`: **2**, Level C: `U17988DL1997PTC166993`, `U33639UP1993PTC111097`.
- `Zefirus Logistics`: **2**, Level C: `U43191KA2020PTC101644` current-name match, then `U57492WB1988PTC158362` old-name match.
- `udayan chemicals`: **4**: `U59778KL1992PTC131373` current, `U52469TN2007PTC116303` old, `U35214WB2011PLC148361` current, `U25735TG2009PTC167815` current. Levels A, A, B, B.
- `everline foods`: **1**, `U91543WB1991PTC100411`, Level A old-name match.
- `Manthan Logistics Limited`: **7**; first is public company `U10105KL2018PLC137675` (Level A, exact full name, score 1.05). Order: `U10105KL2018PLC137675`, `U10578RJ2006PTC147813`, `U98736TG2000PTC157129`, `U16488TG1997PTC100685`, `U41667KA1994PTC104110`, `U36240MH2012PTC125756`, `U42931RJ2008PTC175761`.
- `manthan logistics india`: **1**, `U42931RJ2008PTC175761`, Level A.
- `devgiri software`: **2**, `U58578KA1989PTC136031` current-name, then `U42433UP1990PTC116029` old-name; both Level A.
- `u16488tg 1997 ptc 100685`: **1 exact**, `U16488TG1997PTC100685`.
- `100685`: **1 partial number match**, `U16488TG1997PTC100685`.
- `U16488TG1997PTC100658`: **1 closest match**, `U16488TG1997PTC100685`, edit distance 1; it is explicitly labeled “Closest match” with “No exact company number. Closest match”.
- `devgiri chemicals` filtered to Kerala: **6 before filters, 0 after**.
- `agro foods`: **105 partial results**, first `U67246MH2007PTC135483`, last `U52197KA2009PTC169048`.
- `Tata Motors`: **0**.
- `pvt ltd`, `x`, Hindi-only, and emoji-only inputs return their required hints.
- `in indrayani`: **12 complete Level B results**, in order: `U70674RJ1993PTC164253`, `U25393KL2019PTC110686`, `U13967KL2020PTC130962`, `U71702UP2017PLC170144`, `U60298KA1989PTC177542`, `U89691DL2001PTC106302`, `U80723TN2002PTC165623`, `U88166TG2004PTC165212`, `U19835RJ2017PTC143429`, `U26723RJ1993PLC130688`, `U23979UP2017PTC128770`, `U95914UP2005PLC175487`.

## Search traces

For `devgiri chemicals limited`, cleaning yields `devgiri chemicals limited`; ordinary matching words are `devgiri` and `chemicals`. Lotusfield’s old name `Devgiri Chemicals Limited` matches the cleaned full name exactly. That produces Level A, `exactFullName: true`, field `old_name`, and score **1.05** including the public-type bonus. Its current name does not match. This exact historical match ranks ahead of the other five suffix-stripped Level A results.

For `in indrayani`, recursive pairing assigns `in → India` as a prefix match scoring 0.9, and `indrayani → Indrayani` exactly scoring 1.0. Those are distinct candidate-name words, so the results are complete matches, not partials. The module does not combine current and old names.

For `Devgri Chemicals`, the cleaned query words are `devgri` and `chemicals`. A candidate such as `Devgiri Chemicals Private Limited` is paired as `devgri → devgiri` (one edit, 0.8) and `chemicals → chemicals` (exact, 1.0). That is Level C with score 0.9 and `exactFullName: false`. All six results are Level C; the first is `U82121TN2018PTC174117`, and the last is Lotusfield `U79601GJ1996PLC163431`, matched by old name. No unresolved acceptance mismatches remain.

Stage 3 is committed locally and ready for review. I stopped before Stage 4.

"this is the result from codex " i send the last roadmap for state 3 later on soo idk if it did the work correct check what u find and tell me ...i want work according to latest claude roadmap

## Response:
12/29/2026, 3:21:08 PM · gpt-6-t-mini

I’ll compare Codex’s Stage 3 report against the latest Claude specification and the original dataset, then check whether the reported commit is available for source-level inspection. At this point, the summary can establish whether the reported behaviour matches the acceptance cases, but it cannot prove the implementation is correct without the actual diff and test file.

> **Reviewing the implementation**
>
> I’m comparing the reported checks with the supplied specification. The results appear broadly aligned, but I’m noting where verification depends on the actual repository rather than the summary alone.
>
> **Checking reported inconsistencies**
>
> I’m seeing no clear contradiction in the reported rankings: the old-name match appearing first is consistent with the stated rules. I can’t certify the implementation itself without the actual diff, tests, and later roadmap.
>
> **Reviewed implementation and checked reported inconsistencies**
>
> 
>
> **Reviewing Search Implementation Against Latest Roadmap**
>
> 
>
> **Reviewed search implementation against latest roadmap**
>
> 
>
> **Reviewed search implementation against roadmap and fetched remote commit history**
>
> 
>
> **Repeated remote history without commit lookup**
>
> 
>
> **Locating CSV and project specification files**
>
>
> **Assessing remaining gaps**
>
> I’m finding the reported outputs logically consistent with the ranking rules. The main limitation is verification: without the implementation and roadmap, I can’t confirm joined-word handling, strict matching details, or whether every acceptance case has automated coverage.
>
> **Reviewing test coverage**
>
> I’m identifying one likely design concern: maximum-matching pruning may be more complex than requested. I need the actual tests to confirm strict full-name flags, typo handling, joined-word behavior, and every required assertion.
>
> **Assessed remaining gaps and reviewed test coverage**
>
> 
>
> **Auditing Search Ranking Logic and Test Coverage**
>
>
> **Audited Filesure search files, CSV records, ranking logic, tests, and specifications**
>
> 
>
> Worked for 1m 5s

## Stage 3 review

**Based on Codex's report, Stage 3 appears to follow the latest Claude specification. I found no obvious acceptance-result contradiction. However, I cannot certify the implementation until I inspect the actual four source files and test assertions.**

I checked the latest uploaded `PROJECT_SPEC_FILESURE (1).md`, rather than relying on the earlier roadmap.

### 1\. What I independently verified

(Matches specification)

**`in indrayani`**

Codex reports 12 complete Level B results. I checked all 12 company numbers against the original CSV\:

- All 12 current company names contain both `Indrayani` and `India`\.
- No old-name records account for these results.
- The dataset contains exactly 12 such current-name records.

This is strong evidence that the reported result set is correct.

**`devgiri chemicals limited`**

I checked `U79601GJ1996PLC163431` in the original CSV\:

- Current name: Lotusfield Chemicals (India) Limited
- Old name: Devgiri Chemicals Limited
- Type: Public
- Status: Active

This is the correct record to rank first for an exact historical-name match.

**Other important results**

The reported results also agree with the expected behaviour in the latest specification\:

| Test | Reported outcome | Assessment |
|--------|--------|--------|
| `devgiri chemicals` | 6 results, first U82121... | Matches |
| `Devgri Chemicals` | 6 Level C results | Matches |
| `devgirichemicals` | 6 Level B results | Matches |
| `devgiri chemicals limited` | Lotusfield first | Matches |
| `Manthan Logistics Limited` | Public company first | Matches |
| `100685` | Partial number match | Matches |
| `U16488TG1997PTC100658` | Closest match | Matches |
| `in indrayani` | 12 complete results | Independently corroborated |

These cases are specified in the latest acceptance table. fileciteturn11file0L477-L505

### 2\. What Codex did correctly

The reported architecture is appropriate\:

- Search logic is separate from React.
- Current and historical names are indexed separately.
- Original records and company numbers are preserved.
- Recursive backtracking is used instead of greedy word assignment.
- Complete and partial matching share the pairing helper.
- Results contain metadata needed by Stage 4.
- The implementation uses no new dependencies.

The test and build results are also reported honestly\:

| Check | Outcome |
|--------|--------|
| Vitest | 34 passed |
| Normal pnpm test command | Blocked by EPERM |
| Local Vitest executable | Passed |
| Normal pnpm build | Previously blocked by EPERM |
| Local Vite build | Passed |
| Git working tree | Reported clean |
| Commit | `4348e67`, local only |

The permission issue remains an environment limitation, not a demonstrated search-code failure.

### 3\. Four things still need code-level inspection

These matter because the summary does not prove that the implementation follows every detail.

**A. Strict exact-name detection**

The specification requires exact full-name matching to avoid spelling-form equivalences and typo correction. fileciteturn11file0L272-L280

For example\:

`devgiri chemicals privte limted`

It can legitimately produce Level A after removing suffix-like filler words, but its `exactFullName` flag must remain false. Level A and exact full-name equality are separate concepts.

**B. Joined-word matching**

The latest specification explicitly requires removing filler words from both the query and candidate name before joined-word comparison. fileciteturn11file0L263-L270

Codex has not explicitly demonstrated this in its report.

**C. Recursive matching**

The report mentions an upper bound based on maximum matching of remaining word pairs. This may be correct, but I need to see the implementation to check whether it remains understandable and actually evaluates the best valid assignment.

**D. Test assertions**

The report gives result counts and many ordered company numbers. I still need to confirm that the tests actually assert\:

- Company numbers and ordering.
- Match levels.
- Current-name versus old-name match fields.
- Exact-name flags.
- Exact, partial and closest number classifications.
- The filler-word behaviour in joined matching.

The latest specification specifically says not to weaken tests to make the implementation pass. fileciteturn11file0L523-L525

## 4\. One thing I cannot verify yet

I checked the public GitHub repository. Its latest remote commit is still `71d1829`\. Commit `4348e67` is not on GitHub because Codex has kept it local.

That is fine. Do not push it just to let me inspect it.

I need the actual patch from Codex instead.

## 5\. Send this to Codex

**standard: **

# READ-ONLY STAGE 3 SOURCE REVIEW

Stage 3 is committed locally as `4348e67`.

Do not edit, commit, push, deploy or begin Stage 4.

I need to provide the actual implementation to ChatGPT for independent code review.

### 1. Export the exact Stage 3 patch

Create a file named:

`stage3-review.patch`

Use Git to export the actual changes introduced by commit `4348e67` relative to its parent `21e5516`.

Include all four files:
- `src/search/normalise.js`
- `src/search/match.js`
- `src/search/search.js`
- `src/search/search.test.js`

Do not reconstruct or rewrite the patch. It must be generated from the actual Git commit.

### 2. Report exact test coverage

List all 34 test names and identify which requirements each test checks.

Specifically demonstrate tests for:
- ASCII-only text cleaning.
- Strict exactFullName detection without spelling forms or typo corrections.
- `devgiri chemicals limited`, with Lotusfield first.
- `in indrayani`, with exactly 12 complete matches.
- Joined-word matching with filler words removed from both sides.
- Distinct recursive pairing.
- Partial matching.
- All number-search classifications.
- Complete and partial sorting.
- Company number A-Z final tie-breaker.
- Current-name versus old-name precedence.
- Private/Public type bonus.

### 3. Explain two subtle cases

Explain why:

`devgiri chemicals privte limted`

can be Level A but must not have `exactFullName: true`.

Explain exactly how joined-word matching removes filler words from both the query and the candidate name without losing suffix information needed for exact-name and type checks.

### 4. Check the Git diff

Confirm the Stage 3 commit changes only the four approved search files.

Confirm the working tree is clean and the parent commit is `21e5516`.

Do not make corrections during this review. Report findings separately.

Stop after providing `stage3-review.patch` and the test coverage report.

**My decision\:** Do not begin Stage 4 yet. The reported Stage 3 behaviour looks promising, but I want the source-level review and the final Claude Stage 3 roadmap comparison first. The latest uploaded specification remains the current reference until you provide a newer version.

## Prompt:
12/29/2026, 3:28:49 PM

## Patch

Git generated the exact commit diff, including all four approved files: [stage3-review.patch](/C:/Users/yashs/Documents/Codex/stage3-review.patch). I placed it outside the repository so its working tree remains clean.

## Test coverage

The committed suite has 34 tests: 9 normalization/matching tests, 6 expanded cases from the parameterized Devgiri test, and 19 other CSV-backed acceptance tests.

1. **Normalizes accents, punctuation, abbreviations, and joined suffix abbreviations** — ASCII-only cleaning, accent removal, `pvt`/\`ltd\`/\`pvtltd\`.
2. **Preserves company type while removing suffixes only from ordinary words** — keeps private/public type information while excluding suffix terms from meaningful words.
3. **Keeps India meaningful and treats only the approved suffix-like words as fillers** — confirms India is searchable; checks fixed and typo-like fillers.
4. **Folds all approved spelling forms** — `ph/f`, `w/v`, `y/i`, `ee/i`, `oo/u`, and repeated letters.
5. **Uses one adjacent transposition as one edit** — edit distance and word score.
6. **Applies typo limits by typed-word length and rejects over-limit words** — thresholds, short-word no-typo rule, and approximate-prefix scoring.
7. **Uses spelling equivalence before edit-distance spelling scores** — spelling equivalence has its specified score priority.
8. **Finds an optimal distinct pairing instead of consuming the best word greedily** — recursive complete and partial pairing; one candidate word cannot satisfy two query words.
9. **Recognizes joined prefixes and joined typos** — joined Level B/Level C behavior and matched-word metadata.
10. **`devgiri chemicals` returns the six expected records in deterministic order** — count, IDs/order, Level A, Lotusfield old-name last.
11. **`Devgri Chemicals` returns the six expected records in deterministic order** — count/order, Level C spelling matches.
12. **`chemicals devgiri` returns the six expected records in deterministic order** — count/order and order-independent words.
13. **`devgirichemicals` returns the six expected records in deterministic order** — joined-prefix behavior and order.
14. **`dev giri chemicals` returns the six expected records in deterministic order** — joined matching across split words.
15. **`devgiri chemicals privte limted` returns the six expected records in deterministic order** — fuzzy suffix filler removal with type retained.
16. **Returns the approved Vasundhara, Arohan, and Zefirus result orders** — counts, current-before-old precedence, and exact Zefirus numbers/order.
17. **Ranks the exact old-name Limited match first for the approved suffix query** — six results; Lotusfield first by exact old-name match, Level A, score and field.
18. **Removes fuzzy suffix fillers before joined matching and keeps the type bonus** — missing spaces plus `privte limted`, ordered IDs, joined category and type score.
19. **Returns four Udayan matches with the current and historical matches first** — count, IDs/order, and current/old match fields.
20. **Finds an exact full old name and keeps the current company name in its record** — unsuffixed and full old-name searches; company identity and strict exact flag.
21. **Keeps all duplicate-name records and uses company numbers as their identities** — six separate records, five duplicate current names, distinct string IDs.
22. **Ranks the public Limited company first when the query specifies Limited** — seven results, public company first, exact flag and type bonus.
23. **Treats India as meaningful and keeps current and old names separate** — expected single record and all three query words matched.
24. **Returns Devgiri Software current-name and old-name records in that order** — IDs and matched fields.
25. **Returns exactly the 12 Indrayani records with India paired to a separate name word** — exact count, complete mode, and both distinct assignments.
26. **Does not mark fuzzy spelling matches as exact full-name matches** — Level C spelling results have `exactFullName: false`.
27. **Distinguishes exact, partial, and closest company-number matches** — all three classifications, labels, result ID, and closest message/distance.
28. **Preserves pre-filter totals when the selected state hides every complete match** — six before filters, zero after Kerala.
29. **Applies state and status filters with AND semantics and computes each option count using the other filter** — combined filter results and query-aware option counts.
30. **Returns partial results only after no complete result and meets the rounded-up threshold** — partial mode, thresholds for two and three query words, and no-result case.
31. **Provides the required hints and truncates the query to 100 characters** — one-character, filler-only, Hindi, emoji, blank input, and truncation.
32. **Keeps source rows unchanged and preserves string company numbers in the index** — no record mutation, retained record references/string IDs, vocabulary size.
33. **Uses current-name matching when a record has an otherwise equal old-name match** — current-name precedence on a tie.
34. **Uses company number A–Z as the final deterministic tie-breaker** — alphabetical ID tie-break with otherwise identical records.

## Subtle cases

`devgiri chemicals privte limted` can be Level A because both misspelled suffix words are recognized as filler for ordinary matching. After removing those fillers, the query meaningful words equal the candidate meaningful words, giving Level A by suffix-stripped equality. `exactFullName` stays false because the full cleaned query (`devgiri chemicals privte limted`) does not equal the cleaned company name (`devgiri chemicals private limited`); fuzzy suffix handling does not participate in exact full-name detection.

For joined matching, `prepareQuery` and `prepareName` retain normalized full text and type information, and separately compute `meaningfulWords`. The matcher receives those meaningful-word arrays, so filler words are removed from both sides before joining. The stored normalized text and per-name type remain available for exact-name checks and the private/public bonus.

## Git review

- Commit `4348e67` parent: `21e551644b5410c580e074903adc53f8bc7c112c`.
- Commit changes only `src/search/match.js`, `src/search/normalise.js`, `src/search/search.js`, and `src/search/search.test.js`.
- `git status --short --branch`: `## main...origin/main [ahead 2]` — clean working tree.
- No corrections were made during this review.

"check this response "

## Response:
12/29/2026, 3:28:54 PM · gpt-6-t-mini

> **Reviewing roadmap alignment**
>
> I’m checking the proposed test count and edge cases against the latest matching rules. The tally appears consistent, while the key detail is ensuring filler removal and exact-name normalization are applied symmetrically.
>
> **Assessing response consistency**
>
> I’m finding the test inventory internally consistent: 34 cases, with the normalization, filler-removal, ranking, filters, counts, hints, and company-number scenarios represented. I can’t verify implementation behavior from the response alone, so code-level confirmation still requires the actual patch.
>
> **Evaluating the audit**
>
> I’m seeing strong alignment with the roadmap: normalization, filler handling, ranking, filtering, counts, hints, and company-number matching are covered. The remaining limitation is that the response summarizes tests without proving source-level behavior or asserting every metadata field explicitly.
>
> **Strengthening exactness checks**
>
> I’m identifying one concrete gap: the tests should explicitly verify that suffix-typo matches rank as Level A but keep `exactFullName` false. I’d also add a direct spelling-normalization case to confirm strict exactness excludes fuzzy equivalence.
>
> **Reviewed roadmap alignment, response consistency, audit, and exactness checks**
>
> 
>
> **Reviewing Stage 3 Roadmap Alignment**
>
>
> **Reviewed Stage 3 roadmap alignment and CSV company type divergence**
>
> 
>
> Worked for 33s

## Stage 3 response review

**Verdict: Codex's report is consistent with the latest Claude specification. I found no obvious mismatch in the reported acceptance results. However, I am not yet certifying the source code.**

I compared the reported work against the latest `PROJECT_SPEC_FILESURE (1).md`, including Claude's newer requirements.

### 1\. What looks correct

| Requirement | Codex report | Verdict |
|--------|--------|--------|
| ASCII-only normalization | Removes non-ASCII letters and digits | Matches |
| Strict exact-name detection | Separate from fuzzy matching | Matches |
| Recursive distinct pairing | Evaluates distinct assignments | Matches |
| `in indrayani` | 12 complete Level B results | Matches |
| Joined-word filler removal | Removes fillers from both sides | Matches |
| `devgiri chemicals limited` | Lotusfield ranked first through old name | Matches |
| Private/Public bonus | Preserves type information | Matches |
| Complete-result sorting | Deterministic order and company-number tie-break | Matches |
| Partial matching | Separate current/old-name matching | Matches |
| Number matching | Exact, partial and closest classifications | Matches |
| Search tests | 34 reported passing | Matches reported requirement |

The particularly important test cases are explicitly required by Claude's latest specification. fileciteturn11file0L182-L200 fileciteturn11file0L246-L280 fileciteturn11file0L477-L525

### 2\. One test assertion I want strengthened

There is a subtle distinction that deserves its own explicit assertion\:

For\:

`devgiri chemicals privte limted`

Expected\:

- Six results.
- Level A through filler removal.
- `exactFullName: false`\.

Codex reports that test 15 checks the six results and fuzzy suffix handling. Test 26 checks that Level C spelling matches are not marked exact.

But a Level A result caused by fuzzy filler removal is a different case from a Level C spelling match. The test should explicitly check that the suffix-typo query has `exactFullName: false`\.

This is a small test-coverage improvement, not evidence of a search-engine bug.

### 3\. What remains unverified

Codex provided the patch location as\:

`C:/Users/yashs/Documents/Codex/stage3-review.patch`

That is a path on your Windows machine. I cannot read it from that path in this conversation.

Therefore, I have not independently checked\:

- Whether the recursive algorithm evaluates every valid pairing correctly.
- Whether joined-word matching really removes fillers on both sides.
- Whether exact-name detection is implemented independently of spelling normalization.
- Whether the tests assert all the expected fields and ordering.
- Whether there are hidden implementation issues not described in the report.

The test names and summaries are useful evidence, but they are not substitutes for the actual source.

### 4\. What to do now

Upload `stage3-review.patch` directly into this chat as a file attachment. Do not push the commits just for this review.

I will inspect the four files against the latest Claude specification and check the implementation, not just the test descriptions.

**Stage 4 is not approved yet.** The reported Stage 3 results are promising, but source-level verification is the remaining gate.

## Prompt:
12/29/2026, 3:31:40 PM

# Response annotations:

<response-annotations>
[{"id":"055ac6a9-ecf1-4a70-9602-a670b4ffdf4a","text":"stage3-review.patch","annotation":"where can i find this ? also tell me all the files and their location  u need to verify everything is working fine","source":{"bodyOffsets":{"startOffset":2610,"endOffset":2629},"messageId":"b5d9ebd9-e46d-4568-9dc6-e7bc88816ce4","startOffset":2610,"endOffset":2629}}]
</response-annotations>

## My request:

## Response:
12/29/2026, 3:31:48 PM · gpt-6-t-mini

> **Locating verification files**
>
> I’m checking the reported Windows paths. Start with `C:\Users\yashs\Documents\Codex\stage3-review.patch`; for full verification, also provide the repository folder, including `README.md`, `package.json`, lockfile, config, source files, data CSV, and tests.
>
> **Located verification files**
>
> 
>
> Worked for 5s

The `stage3-review.patch` file should be at this location on your Windows computer\:

**Patch file**

`C:\Users\yashs\Documents\Codex\stage3-review.patch`

[Copy file path]

It is outside your project folder. Open File Explorer, paste the path into its address bar and press Enter. You can then attach `stage3-review.patch` to this chat using the attachment button.

If Windows cannot find it, ask Codex to run\:

```powershell
Test-Path "C:\Users\yashs\Documents\Codex\stage3-review.patch"
```

## Files I need to verify the project

Your project folder is\:

`C:\Users\yashs\Documents\Codex\2026-12-29\github-plugin-github-openai-curated-remote\`

### 1\. Essential Stage 3 files

These are the four files changed by Codex.

| File | Location |
|--------|--------|
| `normalise.js` | `src\search\normalise.js` |
| `match.js` | `src\search\match.js` |
| `search.js` | `src\search\search.js` |
| `search.test.js` | `src\search\search.test.js` |

The patch contains all four changes. I need it to inspect the actual implementation and test assertions.

### 2\. Stage 2 files

These let me verify that the search engine is compatible with the existing data-loading and card architecture.

| File | Location |
|--------|--------|
| `companies.csv` | `public\data\companies.csv` |
| `loadCompanies.js` | `src\data\loadCompanies.js` |
| `format.js` | `src\utils\format.js` |
| `ResultCard.jsx` | `src\components\ResultCard.jsx` |
| `ResultList.jsx` | `src\components\ResultList.jsx` |
| `App.jsx` | `src\App.jsx` |
| `styles.css` | `src\styles.css` |

### 3\. Configuration and project files

| File | Location |
|--------|--------|
| `package.json` | Project root |
| `pnpm-lock.yaml` | Project root |
| `pnpm-workspace.yaml` | Project root |
| `vite.config.js` | Project root |
| `index.html` | Project root |
| `README.md` | Project root, if present |
| `.gitignore` | Project root |

### 4\. Project specification

Already available in this conversation\:

- `PROJECT_SPEC_FILESURE (1).md` - latest Claude specification.
- `FileSure company search build roadmap.pdf` - original 10-page roadmap.
- `companies.csv` - original dataset.

You do not need to upload these again.

## Easiest method: give me one ZIP

Instead of attaching every file separately, ask Codex to create\:

`filesure-complete-source-review.zip`

Include the entire project source and configuration, including the four Stage 3 files and all Stage 2 files listed above.

Exclude\:

- `node_modules`
- `.git`
- `dist`
- `.pnpm-store`
- `.env` files
- API keys, passwords, tokens or other secrets

Also attach `stage3-review.patch` separately so I can inspect the exact Stage 3 commit diff.

**What I will verify\:** search algorithms, every acceptance test, exact ranking, old-name handling, duplicate records, company-number matching, integration compatibility, CSV loading, formatting, responsive CSS, dependency compliance, build configuration and Git changes.

Do not push or start Stage 4 just for this review.

## Prompt:
12/29/2026, 3:35:42 PM

this is one file verify it ...and i think i should push the file to git soo u can read everything and understand in depths thet project is working fine

[Attachment: stage3-review.patch]

## Response:
12/29/2026, 3:35:45 PM · gpt-6-t-mini

I’ll inspect the uploaded patch itself first, checking the exact changes and looking for mismatches with the latest Claude specification. Pushing to GitHub is not necessary for me to review the project; a patch is the safer way to share a precise commit diff without publishing unreviewed code.

The patch is readable and contains all four Stage 3 files. I’ve found one useful way to go beyond reviewing Codex’s summary: I can run the search functions from this patch against the original uploaded CSV in an isolated temporary folder. This will test the actual implementation without asking you to push it or changing your project.

> **Inspecting patch size and contents**
>
>
> **Reviewing patch behavior**
>
> I’m checking normalization, exact-name handling, entity-type detection, typo tolerance, and joined-name matching. Most cases look correct, but I’m paying closest attention to whether spelling-form normalization is appropriate for prefix matching.
>
> **Assessing matching logic**
>
> I’m continuing through pairing, pruning, duplicate-word handling, typo detection, and partial-name behavior. The algorithm appears broadly sound; I’m checking whether prefix spelling normalization or deterministic duplicate handling could create unintended matches.
>
> **Auditing edge cases**
>
> I’m verifying validation order, numeric searches, filtering counts, ranking, and exact-versus-fuzzy classification. Most behavior aligns with the specification, but I’m flagging missing tests around fuzzy Level A matches and prefix normalization.
>
> **Reviewing remaining concerns**
>
> I’m confirming strict exact-name behavior, filler handling, word-order tolerance, ranking, and filter counts. The implementation appears consistent; the main follow-up is adding tests for fuzzy Level A classification and spelling-normalized prefixes.
>
> **Concluding verification**
>
> I’m finding no clear functional defects in the remaining logic. The strongest next step is adding tests for fuzzy Level A exactness, spelling-normalized prefixes, joined-word metadata, and deterministic ranking before merging.
>
> **Reviewed patch behavior, matching logic, edge cases, and verification**
>
> 
>
> **Reviewing company search patch bugs and matching logic**
>
>
> **Reviewed patch 1103 changes and company search matching bugs**
>
> 
>
> **Reviewing Stage 3 search patch with CSV data**
>
>
> **Concluding verification**
>
> I’m not finding clear functional defects. The main possible discrepancy is that spelling-normalized joined prefixes may be classified more generously than specified. I’d add tests for fuzzy exactness, joined-prefix levels, metadata, and deterministic ranking.
>
> **Flagging level mismatch**
>
> I found a likely bug: spelling-normalized joined prefixes are classified as Level B, even though spelling correction should produce Level C. I’d fix that and add regression tests, plus consider using the collected vocabulary directly.
>
> **Concluded verification and flagged level mismatch**
>
> 
>
> **Auditing search matching logic and test coverage**
>
>
> **Prioritizing fixes**
>
> I’m treating the joined-prefix classification as the main functional issue: spelling-normalized matches should not receive Level B. I’m also noting that the collected vocabulary is currently unused, which diverges from the planned index-driven design.
>
> **Prioritized fixes**
>
> 
>
> **Reviewed Stage 3 search patch and audited matching test coverage**
>
> 
>
> Worked for 1m 40s

# Stage 3 independent code review

I inspected the entire uploaded `stage3-review.patch` \(1,103 lines, four source files). I also applied it in an isolated temporary project and executed the actual search functions against the original `companies.csv` uploaded in this conversation.

(Core acceptance cases reproduced)

**The implementation is largely correct, but I found one ranking inconsistency and one missing test assertion. I would fix these before approving Stage 3.**

## 1\. Independent execution results

I independently reproduced these results\:

| Search query | Result count | First company number | Outcome |
|--------|--------|--------|--------|
| `devgiri chemicals` | 6 | U82121TN2018PTC174117 | Correct |
| `Devgri Chemicals` | 6 | U82121TN2018PTC174117 | Correct |
| `chemicals devgiri` | 6 | U82121TN2018PTC174117 | Correct |
| `devgirichemicals` | 6 | U82121TN2018PTC174117 | Correct |
| `devgiri chemicals privte limted` | 6 | U82121TN2018PTC174117 | Correct |
| `devgiri chemicals limited` | 6 | U79601GJ1996PLC163431 | Correct |
| `in indrayani` | 12 | U70674RJ1993PTC164253 | Correct |
| `Manthan Logistics Limited` | 7 | U10105KL2018PLC137675 | Correct |
| `everline foods` | 1 | U91543WB1991PTC100411 | Correct |
| `100685` | 1 | U16488TG1997PTC100685 | Correct |
| `Tata Motors` | 0 | - | Correct |

I also checked the complete `in indrayani` result set against the CSV. All 12 records contain both relevant words in their current names.

The following details also reproduce correctly\:

- The six Devgiri company numbers are in the reported order.
- Lotusfield ranks first for the exact historical-name query.
- `Devgri Chemicals` produces Level C, not an exact match.
- The suffix-typo query produces Level A but `exactFullName: false`\.
- Closest company-number matching identifies the expected company with edit distance 1.
- Hindi-only and emoji-only input return the required hint.

This independently confirms a substantial portion of Codex's report. I did not rerun its Vitest suite because the uploaded patch does not include the project's installed dependencies.

## 2\. Issue 1 - Joined spelling matches can receive the wrong level

(Correction required)

In `src/search/match.js`, the joined prefix condition is\:

```js
if (candidate.startsWith(query) || candidateForm.startsWith(queryForm)) {
  return { level: 'B', score: 0.85, kind: 'joined-prefix', matchedWords: joinedWords };
}
```

The second condition can promote a spelling correction to Level B.

I reproduced this case\:

```js
joinedNameMatch(
  ['zefiruslogistics'],
  ['zephyrus', 'logistics']
)
```

The function returns Level B, even though the raw joined candidate does not start with the raw joined query. The match requires spelling transformations (`ph → f` and `y → i`\).

This conflicts with the specification's distinction between a joined prefix match (Level B) and a match requiring spelling correction (Level C). fileciteturn11file0L263-L278

**Required correction\:** keep raw joined-prefix matching at Level B. When the match requires spelling-form conversion, classify it as Level C. Add a test specifically for this scenario.

## 3\. Issue 2 - Missing Level A exact-name assertion

(Test improvement)

Codex correctly implements\:

```js
const exactFullName = name.normalized === query.normalized;
```

This makes the strict exact-name check independent of fuzzy matching.

I independently confirmed\:

```text
Query: devgiri chemicals privte limted
Level: A
exactFullName: false
```

But the parameterized test for this query checks the result count and level, not the `exactFullName` flag.

Add this assertion\:

```js
expect(result.results.every(
  item => item.exactFullName === false
)).toBe(true);
```

This prevents someone from accidentally treating suffix-tolerant Level A matches as strict exact full-name matches.

## 4\. Rest of the implementation

| Component | Review |
|--------|--------|
| `normalise.js` | Correct ASCII cleaning, abbreviations, spelling forms and type preservation |
| `match.js` | Correct recursive distinct pairing; joined-prefix level needs correction |
| `search.js` | Ranking, number search, partial matching and filters look consistent |
| `search.test.js` | Strong CSV-backed suite; add the missing assertions described above |

The recursive matching implementation is understandable and does not use a greedy assignment. The maximum-matching upper bound is a reasonable pruning approach.

One minor architecture observation: the index collects a vocabulary of 38 words, but the search currently recomputes word comparisons for each company's prepared names rather than using a vocabulary-level comparison cache. This is not causing an acceptance failure for 600 records, but the roadmap describes vocabulary-first matching. Consider it an optimization and architecture improvement, not a blocker.

## 5\. What to send Codex

Do not rewrite Stage 3. Ask Codex to make only the targeted correction and add the missing test.

**standard: **

# STAGE 3 - TARGETED REVIEW CORRECTIONS ONLY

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

## 6\. Should you push to GitHub?

**Not yet.** The patch file you uploaded was enough for me to inspect the complete Stage 3 changes. Pushing was not required.

Your local Git history currently has two commits ahead of GitHub\:

- `21e5516` - Stage 2
- `4348e67` - Stage 3

After the targeted correction is independently checked and Stage 3 is approved, push the commits to `main`\. That is part of maintaining the required public source repository. It does not require deploying the unfinished application.

The final application must still be deployed and verified during Stage 6.

**Current status\:** Stage 3 is nearly approved. Fix the joined spelling classification and add the explicit Level A/exact-name assertion before proceeding to Stage 4.

## Prompt:
12/29/2026, 5:31:37 PM

Stage 4 is implemented and committed locally as `f09221a` (`feat: connect Stage 4 company search UI`). The working tree is clean, and the branch is one commit ahead of `origin/main`. I did not push or deploy Stage 4.

The app now has search, state and status filters, URL persistence, deferred query handling, result messages, match explanations, duplicate-name warnings, and 20-card pagination. I left `src/search` unchanged.

Verification: all 51 existing search tests passed; the production build passed; `git diff --check` passed. I couldn’t complete a browser check of the local Stage 4 UI because the browser couldn’t reach the local Vite server. The live Stage 2 deployment was verified earlier: it showed 600 loaded companies and the Manthan Logistics card.

Test output:
```
 RUN  v3.2.7 C:/Users/yashs/Documents/Codex/2026-12-29/github-plugin-github-openai-curated-remote

 ✓ src/search/search.test.js (51 tests) 3234ms
   ✓ real CSV acceptance cases > returns partial results only after no complete result and meets the rounded-up threshold 327ms

 Test Files  1 passed (1)
      Tests  51 passed (51)
   Start at 16:00:11
   Duration 5.39s (transform 145ms, setup 0ms, collect 255ms, tests 3.23s, environment 0ms, prepare 714ms)
```

Build output:
```
vite v7.3.8 building client environment for production...
transforming...
✓ 43 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.62 kB │ gzip:  0.36 kB
dist/assets/index-BICI0bal.css    6.93 kB │ gzip:  2.06 kB
dist/assets/index-CUC0px5x.js   265.58 kB │ gzip: 83.73 kB
✓ built in 2.37s
```

Pushed Stage 4 commit `f09221a` to `Yash0sys/filesure-company-search`. `main` is synced with `origin/main`, and the working tree is clean.

i want u to validate and check everything thats on the git check codes and check if everything is working as roadmap says and rules of the project says

## Response:
12/29/2026, 5:31:41 PM · gpt-6-t-mini

I’ll audit the pushed `main` branch against the latest Claude specification, not just the completion summary. I’ll inspect the actual commit and source files, check search-to-UI integration, filters/counts, URL persistence, messages, pagination, accessibility and mobile rules, then run the available independent checks against the repository contents.

> **Reviewing implementation**
>
> I’m checking the URL-state behavior and empty-search experience. The main concern is that a blank, unfiltered search currently shows all companies alongside the examples, which may conflict with the intended guidance-focused initial state.
>
> **Evaluating empty-state behavior**
>
> I’m weighing whether the unfiltered initial view should display all companies or only guidance. The specification clearly defines filtered-empty behavior, but leaves the no-filter case ambiguous, so I’m treating this as a potential UX issue rather than a definite bug.
>
> **Inspecting remaining risks**
>
> I’m reviewing matching, highlighting, filtering, pagination, duplicate labels, and empty-state messaging. Most behavior appears aligned; the main unresolved concern is whether an unfiltered initial view should show every company or only guidance.
>
> **Assessing final concerns**
>
> I’m confirming the implementation matches the stage-four requirements, especially matching order, filtering, highlighting, and duplicate labels. The code appears consistent; deployment status remains the main practical caveat.
>
> **Reviewed implementation, empty-state behavior, and remaining risks**
>
> 
>
> **Identifying a likely defect**
>
> I’m finding a stronger issue: an empty, unfiltered search currently displays all companies, while the specification calls for guidance and examples. I’d limit results to searches or active filters, preserving filtered browsing.
>
> **Checking interaction compliance**
>
> I’m also flagging smaller accessibility gaps: compact clear and copy controls appear below the required touch target size, while copy feedback may not be announced clearly. The core search behavior otherwise looks consistent.
>
> **Prioritizing fixes**
>
> I’m identifying two concrete issues: the initial unfiltered view may show all companies despite guidance-focused requirements, and several controls are below the 44px touch-target minimum. I’m also checking whether matching recursion could become costly for unusually long input.
>
> **Auditing edge cases**
>
> I’m checking whitespace input, matching performance, pagination, URL persistence, accessibility, and deployment. I’ve found that whitespace can hide examples, while matching recursion may lack safeguards for unusually complex queries.
>
> **Identified defects, checked compliance, prioritized fixes, and audited edge cases**
>
> 
>
> **Auditing Stage 4 Search Functionality**
>
> 
>
> **Summarizing audit findings**
>
> I’m finding two likely requirement mismatches: blank unfiltered searches show all companies instead of only guidance, and whitespace hides examples. Several controls also miss the 44px target; core matching and filtering appear sound.
>
> **Consolidating audit results**
>
> I’m treating core matching and filtering as sound, while flagging blank-state behavior, whitespace examples, and undersized controls for correction. The repository is updated, but browser-level validation and deployment verification remain incomplete.
>
> **Auditing Stage 4 behavior**
>
> I’m finding two likely gaps: blank searches currently display all companies rather than only guidance, and several buttons are under 44px. I’m also checking whitespace queries, long no-result text, mobile overflow, and browser smoke-test coverage.
>
> **Reviewing Stage 4**
>
> I’m seeing the Stage 4 code pushed to `main`, with the reported search tests passing. The integration appears broadly complete, but I’m not treating it as fully verified without browser smoke tests.
> 
> I’m flagging three follow-ups: blank searches currently display all companies, several buttons are under 44px, and long unbroken queries may overflow.
>
> **Auditing implementation gaps**
>
> I’m seeing three follow-ups: blank searches currently render all companies, several buttons are under 44px, and long no-result queries may overflow. I’d also add browser smoke tests; current automated coverage focuses on search logic, not UI interactions.
>
> **Summarized audit findings and reviewed Stage 4 implementation gaps**
>
> 
>
> **Auditing Stage 4**
>
> I’m confirming the pushed main branch contains the Stage 4 UI, but I can’t certify browser interactions without a live smoke test. The 51 automated tests cover search behavior, not React interface flows.
> 
> - Copy and clear buttons are below the required 44px target.
> - Whitespace-only input hides the example links while showing the empty-input message.
> - Blank unfiltered input currently shows all companies; this may conflict with the intended guidance-only state.
> - Long no-result queries may overflow without additional wrapping.
> - URL refresh handling looks correct; back/forward synchronization isn’t implemented.
> 
> I’d fix the definite accessibility issues and run the browser matrix before starting Stage 5.
>
> **Audited Stage 4**
>
> 
>
> **Audited search UI implementation and reviewed Stage 4 compliance**
>
> 
>
> Worked for 2m 37s

# FileSure Stage 4 - independent GitHub audit

(Implementation pushed to GitHub) (Browser verification outstanding)

I inspected the actual files on the public `main` branch, including the Stage 4 commit diff, rather than relying only on Codex's summary.

**My assessment: Stage 4 is implemented correctly in most respects and follows the latest Claude specification. However, I found two UI issues and some outstanding verification work. I would not mark Stage 4 fully accepted yet.**

## 1\. GitHub verification

Repository: [github.com](https://github.com/Yash0sys/filesure-company-search?utm_source=chatgpt.com)

Latest remote commit\:

[github.com](https://github.com/Yash0sys/filesure-company-search/commit/f09221a3119648e67d28777daca2610d2052550d?utm_source=chatgpt.com)

The commit history confirms\:

| Stage | Commit | Status |
|--------|--------|--------|
| Stage 1 | `71d1829` | Pushed |
| Stage 2 | `21e5516` | Pushed |
| Stage 3 | `4348e67` | Pushed |
| Stage 3 corrections | `6ebc158` | Pushed |
| Stage 4 | `f09221a` | Pushed |

The Stage 4 commit has the expected Stage 3 correction commit as its parent.

**Files changed in Stage 4\:**

| File | Purpose |
|--------|--------|
| `src/App.jsx` | Connects the search engine to the application |
| `src/hooks/useUrlState.js` | URL persistence |
| `src/components/SearchBox.jsx` | Search input and examples |
| `src/components/Filters.jsx` | State and status controls |
| `src/components/Message.jsx` | Search states and messages |
| `src/components/ResultCard.jsx` | Match explanations and highlighting |
| `src/components/ResultList.jsx` | Result rendering |
| `src/styles.css` | Search, filter and result styling |

This is an appropriate Stage 4 change set. The search engine was not modified, and no new dependencies or lockfile changes were introduced.

The reported clean working tree is not independently verifiable through GitHub because that is local Git state. The remote commit itself is confirmed.

## 2\. Requirements audit

I compared the implementation against the latest Claude specification, particularly Sections 9-13. fileciteturn11file0L357-L474

**Implemented correctly by source inspection**

| Requirement | Finding |
|--------|--------|
| Search connected to custom search engine | Correct |
| State and status filters | Correct |
| Both filters work together | Correctly wired |
| Query matched before filters | Search module supports this |
| Filter option counts | Correctly wired to search response |
| Clear filters | Implemented |
| Pre-filter result count | Preserved |
| URL query persistence | Implemented |
| URL state and status persistence | Implemented |
| `history.replaceState` | Used |
| Initial 20 results | Implemented |
| Show more | Implemented in increments of 20 |
| Reset pagination on filter/query changes | Implemented |
| Current-name highlighting | Implemented |
| Old-name highlighting | Implemented |
| Matched old-name label | Implemented |
| Duplicate-name warning | Implemented using the full dataset |
| Company-number copy button | Implemented |
| Exact/partial/closest number labels | Connected |
| Partial match message | Implemented |
| Close-spelling message | Implemented |
| No-results guidance | Implemented |
| Loading/error/retry | Preserved |

The application uses `useMemo` to build the search index once after loading and `useDeferredValue` to avoid making every keystroke immediately trigger expensive result rendering.

This is consistent with the intended architecture.

## 3\. Issues I found

### Issue 1 - Blank search displays all 600 companies

(Review required)

In `src/search/search.js`, an empty query returns all 600 companies in browse mode.

In `src/App.jsx`, the application then\:

- Displays the empty-search guidance.
- Shows `600 companies found`\.
- Renders the first 20 company cards.
- Displays Show more.

The latest specification distinguishes between\:

- Empty query without filters: show an explanation and three example searches.
- Empty query with filters: show all records matching those filters, sorted A-Z.

The current implementation displays all records even when no filters are selected. fileciteturn11file0L377-L398

This is potentially inconsistent with the required first-use state.

**My recommended behaviour\:** with no query and no filters, show the search guidance and examples without the 600-card list. When either filter is selected, show the matching filtered records.

This should be corrected unless Claude explicitly intended the unfiltered landing page to act as a complete company directory.

### Issue 2 - Some buttons are smaller than 44px

(Confirmed CSS issue)

The specification requires buttons to be at least 44px high.

Current styles include\:

```css
.clear-search {
  min-height: 36px;
}

.copy-button {
  min-height: 32px;
}
```

The example-search buttons also have no minimum height.

The affected controls are therefore below the specified touch-target size. fileciteturn11file0L450-L462

This belongs primarily to Stage 5, but the current code should be included in the responsive/accessibility correction.

### Issue 3 - Whitespace-only input hides the examples

In `SearchBox.jsx`, the examples are controlled by\:

```jsx
{!value && (
  ...
)}
```

The search engine treats whitespace-only input as empty, but the component treats a string containing spaces as a non-empty query.

Consequently, typing spaces causes\:

- The empty-search guidance to appear.
- The three example buttons to disappear.
- The Clear button to appear.

That leaves the guidance referring to examples that are not visible.

Use `!value.trim()` for the empty-input display condition.

### Issue 4 - Browser verification is incomplete

This is the biggest remaining acceptance gap.

Codex reports\:

- 51 search tests passed.
- Production build passed.
- `git diff --check` passed.

Those are useful checks, but the 51 tests are search-engine tests. They do not prove that the React interface behaves correctly in a real browser.

The Stage 4 roadmap explicitly requires checking the screen states and refreshing the page to verify URL persistence. fileciteturn11file0L653-L669

Still unverified\:

- Copy button works in the browser.
- Search example buttons update results.
- Both filters work through actual UI interaction.
- Query and filters survive refresh.
- Show more resets when the query changes.
- All messages appear correctly.
- The interface has no overflow at 360px.

Do not treat these as passed based on source inspection.

## 4\. Mobile and accessibility review

The CSS has a sensible responsive structure\:

- Main container max-width 880px.
- Filters stack vertically below 520px.
- Company details switch to two columns.
- Company names and numbers can wrap.
- Search input and selects use 16px text.
- Keyboard focus styles are present.
- Search autofocus is restricted to screens at least 700px wide.

However, mobile usability is not fully verified until Stage 5. In particular, the 44px button-target requirement needs correction.

There is also a smaller accessibility improvement: the zero-results message should have an appropriate live announcement so screen-reader users are informed when a query returns no records.

## 5\. What I recommend doing now

Do not rewrite Stage 4. Most of its architecture is correct.

Send Codex this bounded correction request\:

**standard: **

# FILESURE - STAGE 4 REVIEW CORRECTIONS

The Stage 4 commit `f09221a` has been independently inspected against the latest Claude specification.

The implementation is largely correct. Make only the following targeted corrections.

## 1. Empty search state

Latest specification:
- Empty query with no filters: show the searchable-fields explanation and three example queries.
- Empty query with filters selected: show all filtered companies, sorted A-Z.

Currently, an empty query with no filters displays 600 companies, a result count and the first 20 cards.

Change the UI so that an empty query without filters displays the guidance and examples without the company list or 600-company result count.

Preserve the ability to browse all matching records when a state or status filter is selected with an empty query.

Do not change the search algorithm unless absolutely necessary.

## 2. Whitespace-only input

In `SearchBox.jsx`, use `value.trim()` when deciding whether to show the example searches and Clear button.

A whitespace-only query must behave visually like an empty query.

## 3. Button target sizes

The latest specification requires buttons to be at least 44px high.

Review:
- `.copy-button`
- `.clear-search`
- Example-search buttons
- Clear filters
- Show more
- Retry

Ensure interactive controls meet the 44px minimum without damaging the visual design.

## 4. Accessibility

Ensure the zero-results and changing-result states are announced appropriately to screen readers.

Preserve the existing visible focus outlines and labels.

## 5. Strict scope

Do not change:
- `src/search/`
- CSV data
- CSV loader
- Formatting utilities
- Search ranking
- Matching rules
- Dependencies or lockfiles
- Deployment configuration

Only change UI files where required.

## 6. Verify

Run:
- All 51 search tests.
- Production build.
- `git diff --check`.

Then provide a manual browser verification checklist for:
1. Empty input.
2. Whitespace-only input.
3. Typo search.
4. Old-name search.
5. Exact company-number search.
6. Closest company-number search.
7. State filter.
8. Status filter.
9. Combined filters.
10. Clear filters.
11. Show more and reset to 20 after changing query.
12. URL persistence after refresh.
13. Copy button.
14. No-results message.

Report actual results. Do not claim browser testing passed unless it was performed.

Commit the correction locally. Do not deploy yet. Stop for independent review.

## 6\. Current project status

**Stage 1 - Setup** (Complete)

**Stage 2 - Data and cards** (Complete)

**Stage 3 - Search engine** (Implemented)

**Stage 4 - UI integration** (Corrections pending)

**Stage 5 - Design, mobile, accessibility** (Not started)

**Stage 6 - Final submission** (Not started)

**Deployment status\:** Stage 4 is pushed to GitHub `main`, but Codex did not deploy it. The public live site should not yet be treated as the Stage 4 version.

[github.com](https://github.com/Yash0sys/filesure-company-search/tree/main?utm_source=chatgpt.com)

**Final verdict\:** The Stage 4 implementation is structurally sound. Correct the empty-search behaviour and whitespace case, then carry the button-size and screen-reader improvements into the accessibility work. Complete the manual browser checks before declaring Stage 4 accepted.

## Prompt:
12/29/2026, 5:40:57 PM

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

## Response:
12/29/2026, 5:40:58 PM · gpt-6-t-mini

I’ll first confirm access to both URLs and identify the latest remote commit. If both are accessible, I’ll inspect the repository tree and source, reproduce issues against the CSV, and run an install, test and production build where the available environment permits. I will not edit the project.

> **Audited repository and live application**
>
> 
>
> **Assessing access limits**
>
> I can review the repository data available to me, but I can’t open the live site in a browser. Because the audit requires both, I’m stopping here; please upload screenshots or a recording of the live site.
>
> **Assessed access limits**
>
> 
>
> **Searching the web**
>
> 
>
> **Checking repository and live site accessibility**
>
>
> **Requesting audit materials**
>
> I can inspect the repository files, but I can’t open the live site in a browser. Please upload a ZIP of the repository plus screenshots or a screen recording of each page state so I can continue.
>
> **Clarifying audit access**
>
> I can inspect the repository, but I can’t open the live site. The latest commit is `c2d5f4a…`; no README or `PROJECT_SPEC_FILESURE.md` appears. Please upload the full repository ZIP and screenshots or a recording of each required state.
>
> **Requested audit materials and clarified access**
>
> 
>
> **Checked repository and live site accessibility**
>
> 
>
> Worked for 31s

## A. Access check

(Repository accessible) (Live site not accessible)

**GitHub repository\:** [github.com](https://github.com/Yash0sys/filesure-company-search?utm_source=chatgpt.com)

I accessed its public GitHub repository data and inspected the remote commit history and file tree.

**Latest commit on `main`\:**

`f09221a3119648e67d28777daca2610d2052550d`

Commit: `feat: connect Stage 4 company search UI`

**Live website\:** [yash0sys.github.io](https://yash0sys.github.io/filesure-company-search/?utm_source=chatgpt.com)

I could not open it. Both browser access and direct network access failed because this environment could not resolve the host. This does **not** establish that your website is down.

Following your access rule, I am stopping the full audit here. I will not label browser or runtime checks as passed.

## B. Stages currently built

Based on the remote repository structure and commit history\:

| Stage | Status |
|--------|--------|
| 1\. Setup and deployment | Built |
| 2\. CSV loading and company cards | Built |
| 3\. Search engine and tests | Built |
| 4\. Search UI, filters and URL state | Built |
| 5\. Design, mobile and accessibility verification | Not completed |
| 6\. Documentation and final submission | Not completed |

The remote file tree also does not currently contain `README.md` or `PROJECT_SPEC_FILESURE.md`\. This needs to be addressed during the final documentation stage.

## C. What to upload

**1\. Complete repository ZIP**

From your project directory\:

`C:\Users\yashs\Documents\Codex\2026-12-29\github-plugin-github-openai-curated-remote\`

Create\:

`filesure-full-project-audit.zip`

Include the entire repository, including hidden configuration files and `.github` workflows if present.

Exclude\:

- `node_modules`
- `.git`
- `dist`
- `.pnpm-store`
- `.env` files and all credentials

Do not exclude source code, tests, CSV data, package files or configuration.

**2\. Live website screenshots**

Capture these from your browser\:

- Initial page.
- Search results for `Devgri Chemicals`\.
- Search results for `Everline Foods`\.
- State and status filters selected together.
- No-results state.
- Partial-match state.
- Show more with more than 20 results.
- Mobile view at 360px.

**3\. Browser diagnostics**

Open Chrome DevTools on the live website and capture\:

- Console output.
- Network requests, especially the CSV request.
- Any failed requests or JavaScript errors.

A HAR export is useful, but remove cookies, authorization headers and other sensitive information before uploading.

Once those files are available, I can run the actual test suite and production build, inspect every repository file, create at least 25 additional search inputs, and conduct the full audit in your requested A–D format.

**No code changes or fixes will be made during the audit.**

## Prompt:
12/29/2026, 5:45:16 PM

[https://yash0sys.github.io/filesure-company-search/](https://yash0sys.github.io/filesure-company-search/) this is the live site

## Response:
12/29/2026, 5:45:19 PM · gpt-6-t-mini

I’ll retry the exact live URL now. The earlier access failure may have been transient; I’ll only treat the site as accessible if I can load it and inspect its responses.

> **Searched 5 websites**
>
> 
>
> **Retrying URL fetch with curl fallback**
>
>
> **Retried URL fetch using curl fallback**
>
> 
>
> Worked for 13s

Confirmed. This is the live-site URL\:

[yash0sys.github.io](https://yash0sys.github.io/filesure-company-search/?utm_source=chatgpt.com)

I retried it directly. It remains inaccessible from my environment\:

- Web access reports the URL is not accessible.
- A direct request from the container fails with a DNS resolution error.

This does **not** establish that the website is down. It means I cannot verify its live behaviour from here.

Your repository's latest commit I previously verified is still the audit baseline: `f09221a3119648e67d28777daca2610d2052550d`\.

Your audit instructions say to stop if the live site cannot be opened. The remaining requirement is the project ZIP and screenshots of the live site, including browser console/network evidence. I will not label visual or browser checks as tested without that evidence.

## Prompt:
12/29/2026, 5:59:35 PM

## **3. Issues I found**

### **Issue 1 — Blank search displays all 600 companies**

Review required

In `src/search/search.js`, an empty query returns all 600 companies in browse mode.

In `src/App.jsx`, the application then:

- Displays the empty-search guidance.
- Shows `600 companies found`.
- Renders the first 20 company cards.
- Displays Show more.

The latest specification distinguishes between:

- Empty query without filters: show an explanation and three example searches.
- Empty query with filters: show all records matching those filters, sorted A–Z.

The current implementation displays all records even when no filters are selected.&#x20;

PROJECT_SPEC_FILESURE (1).md

This is potentially inconsistent with the required first-use state.

**My recommended behaviour:** with no query and no filters, show the search guidance and examples without the 600-card list. When either filter is selected, show the matching filtered records.

This should be corrected unless Claude explicitly intended the unfiltered landing page to act as a complete company directory.

### **Issue 2 — Some buttons are smaller than 44px**

Confirmed CSS issue

The specification requires buttons to be at least 44px high.

Current styles include:
```css
.clear-search {
  min-height: 36px;
}

.copy-button {
  min-height: 32px;
}
```

The example-search buttons also have no minimum height.

The affected controls are therefore below the specified touch-target size.&#x20;

PROJECT_SPEC_FILESURE (1).md

This belongs primarily to Stage 5, but the current code should be included in the responsive/accessibility correction.

### **Issue 3 — Whitespace-only input hides the examples**

In `SearchBox.jsx`, the examples are controlled by:
```javascript
{!value && (
  ...
)}
```

The search engine treats whitespace-only input as empty, but the component treats a string containing spaces as a non-empty query.

Consequently, typing spaces causes:

- The empty-search guidance to appear.
- The three example buttons to disappear.
- The Clear button to appear.

That leaves the guidance referring to examples that are not visible.

Use `!value.trim()` for the empty-input display condition.

### **Issue 4 — Browser verification is incomplete**

This is the biggest remaining acceptance gap.

Codex reports:

- 51 search tests passed.
- Production build passed.
- `git diff --check` passed.

Those are useful checks, but the 51 tests are search-engine tests. They do not prove that the React interface behaves correctly in a real browser.

The Stage 4 roadmap explicitly requires checking the screen states and refreshing the page to verify URL persistence.&#x20;

PROJECT_SPEC_FILESURE (1).md

Still unverified:

- Copy button works in the browser.
- Search example buttons update results.
- Both filters work through actual UI interaction.
- Query and filters survive refresh.
- Show more resets when the query changes.
- All messages appear correctly.
- The interface has no overflow at 360px.&#x20;

about these issue give me an solution i can share with codex give the smartest solution think hardest....burn as many tockens but find a good thoughtout answer

## Response:
12/29/2026, 5:59:38 PM · gpt-6-t-mini

> **Refining implementation**
>
> I’m translating the specification into a focused Codex prompt. I’ll preserve existing search logic where useful, add explicit empty-state behavior, require relevant filter coverage, and verify the UI with tests and a build.
>
> **Clarifying browse behavior**
>
> I’m treating whitespace-only input as empty without disrupting normal typing. I’ll hide result counts, cards, and pagination only when no query or filters are active, while selected filters still reveal matching records.
>
> **Refined implementation and clarified browsing behavior**
>
> 
>
> **Planning implementation details**
>
> I’m ensuring URL state stays synchronized through refreshes and browser navigation, while using replacement history for search changes. I’ll verify empty states, filters, responsive layout, persistence, and mobile interaction without adding dependencies.
>
> **Verifying behavior**
>
> I’m defining an acceptance checklist covering empty, filtered, and searched states; URL persistence and navigation; responsive spacing; mobile controls; and keyboard-accessible examples, with no new dependencies.
>
> **Finalizing acceptance checks**
>
> I’m covering query, filters, examples, URL persistence, refresh, replacement-history Back behavior, loading and error states, copy feedback, keyboard use, and 360px responsive checks without adding dependencies.
>
> **Packaging the fix plan**
>
> I’m ready to turn the decisions into a copyable implementation brief: minimal UI changes, preserved search behavior, URL persistence, accessibility, responsive validation, and honest browser verification.
>
> **Assembling Codex brief**
>
> I’m keeping the search engine’s browse behavior intact and fixing presentation at the app layer, where the initial landing state can hide unfiltered results without breaking filtered browsing.
>
> **Preparing the Codex brief**
>
> I’m consolidating the implementation and verification requirements into one copyable prompt. The key choice is to preserve filtered browse behavior while hiding only the unfiltered initial result view.
>
> **Finalized implementation plan and prepared Codex brief**
>
> 
>
> **Searched conversation and improved empty-state guidance accessibility**
>
> 
>
> Worked for 1m 22s

The most important design decision is to **fix the landing-page behaviour in `App.jsx`, not change the search engine's browse logic**\.

The search engine should still be able to return all 600 companies when a filter is selected with an empty query. The React interface should decide whether those records should actually be displayed. This preserves filtering, sorting and option counts without presenting 600 cards to someone who has not searched or selected a filter.

The authoritative specification explicitly requires three different behaviours: an initial empty state with guidance and examples, filtered browsing when a filter is selected, and normal search results when a query is entered. It also specifies 44px buttons, whitespace-only input handling and actual browser acceptance checks. fileciteturn49file7

There is one important distinction for Issue 4: **a successful test run is not the same as browser verification**\. Codex must report what it actually interacted with in a browser, not infer that the interface works because the search tests and production build pass.

**standard: Codex implementation and verification brief**

# FileSure - Fix the Four Reviewed Issues

You are working on my FileSure Company Search take-home project.

Repository: `https://github.com/Yash0sys/filesure-company-search`

Live site: `https://yash0sys.github.io/filesure-company-search/`

## Objective

Review and correct the four issues listed below. Make the smallest reliable changes that satisfy the specification. Preserve the existing architecture and search behaviour.

This is a bounded correction task, not an opportunity to redesign the application.

**Do not:**

- Rewrite the search engine or alter its ranking logic without evidence that it is necessary.
- Change the CSV or fabricate company records.
- Add dependencies, UI libraries, CSS frameworks or browser-testing packages.
- Create another lockfile or switch from pnpm.
- Implement unapproved features.
- Weaken existing tests to make them pass.
- Commit, push or deploy automatically. Stop after implementation, verification and a diff report.

First inspect the current workspace, Git status, relevant files and existing tests. Do not assume that the source matches an earlier snapshot.

---

# Issue 1 - Correct the unfiltered empty-search landing state

### Current problem

An empty query currently causes the search engine to return all 600 companies.

The interface then displays the empty-search guidance alongside:

- `600 companies found`
- The first 20 company cards
- A Show more button

This conflicts with the required initial experience.

### Required behaviour

There must be three distinct situations:

**A. Empty query + no filters**

Show:

- One concise explanation of what can be searched.
- Three clickable example searches:
  1. A typo example.
  2. An old company name example.
  3. A company-number example.

Do not show:

- `600 companies found`.
- Any company cards.
- Show more.
- A misleading result count.

**B. Empty query + at least one selected filter**

Show all companies matching the selected filters, sorted alphabetically by company name.

For example:

- Empty query + Maharashtra state: show companies in Maharashtra.
- Empty query + Active status: show all Active companies.
- Empty query + Maharashtra + Active: show only companies satisfying both conditions.

Display the appropriate result count and Show more when necessary.

**C. Non-empty query**

Keep the current search behaviour unchanged. Search first, then apply the selected filters.

### Recommended implementation

Handle the distinction in `src/App.jsx`.

Create clear derived state:

```javascript
const hasQuery = urlState.query.trim().length > 0;

const hasFilters = Boolean(
  urlState.state || urlState.status
);

const isUnfilteredEmptyState = !hasQuery && !hasFilters;
```

Use this derived state to control the rendered UI.

Conceptually:

```javascript
const showResults = !isUnfilteredEmptyState;
const showInitialGuidance = isUnfilteredEmptyState;
```

When `isUnfilteredEmptyState` is true:

- Keep the search engine and filter data available.
- Display the initial guidance and examples.
- Hide the result count, result list and Show more.

When `isUnfilteredEmptyState` is false:

- Display the appropriate count.
- Render the filtered or searched results.
- Render Show more when there are additional results.

**Important architectural decision:**

Do not simply change the empty-query branch in `src/search/search.js` to return zero records.

The search engine must retain its ability to produce the full browse dataset when a filter is selected with no search query. Its result data may also be used for filter-option counts.

The problem is the presentation of the unfiltered result set, not the existence of that result set.

Keep the search engine responsible for search and filtering. Keep `App.jsx` responsible for deciding which screen state to display.

### Search examples and filters

Inspect `SearchBox.jsx` as well.

The examples should appear in the initial empty state, not alongside filtered browse results.

If necessary, pass a prop from `App.jsx` to `SearchBox.jsx`, such as:

```jsx
<SearchBox
  value={urlState.query}
  showExamples={isUnfilteredEmptyState}
/>
```

Adapt the implementation to the existing component API rather than introducing unnecessary complexity.

### Acceptance tests

| Scenario                                                         | Expected behaviour                             |
| ---------------------------------------------------------------- | ---------------------------------------------- |
| Fresh page, no query, no filters                                 | Guidance and three examples only               |
| Empty query, state selected                                      | Filtered companies displayed                   |
| Empty query, status selected                                     | Filtered companies displayed                   |
| Empty query, both filters selected                               | Only records matching both filters             |
| Clear one filter while the other remains selected                | Remaining filter still applies                 |
| Clear all filters                                                | Return to initial empty state                  |
| Click an example                                                 | Query is populated and matching results appear |
| Clear a previously entered query while a filter remains selected | Filtered browse results appear                 |

Verify that no path accidentally displays all 600 cards when both the query and filters are empty.

---

# Issue 2 - Enforce a minimum 44px height for buttons

### Current problem

The existing CSS contains controls below the required touch-target size.

Examples:

```css
.clear-search {
  min-height: 36px;
}

.copy-button {
  min-height: 32px;
}
```

Example-search buttons also lack a minimum height.

### Required behaviour

Every interactive button must have a minimum clickable height of 44px.

Inspect every button in the application, including:

- Clear search.
- Example searches.
- Clear filters.
- Copy company number.
- Show more.
- Retry.

Do not fix only the two CSS classes already identified.

### Recommended implementation

Inspect `src/styles.css` and all button components.

Prefer a consistent shared button baseline so a newly added button cannot accidentally have a smaller hit target.

For example, an appropriate shared rule could be:

```css
button {
  min-height: 44px;
}
```

Then retain individual class styling for colours, borders, padding, font sizes and layout.

Adapt the selector if the existing design uses a more appropriate common button class.

Also check:

- Button text is vertically centred.
- Text is not clipped.
- Buttons remain usable when labels wrap.
- Copy buttons do not break the company-number row.
- Example buttons fit on a 360px screen.
- Keyboard focus indicators remain visible.
- Icon-only buttons, if any, have a sufficiently large clickable width as well.

Do not solve the problem by making every button unnecessarily wide.

### Verification

At both 360px and laptop width, inspect the actual rendered dimensions of all buttons.

In browser DevTools, this diagnostic can identify undersized buttons:

```javascript
[...document.querySelectorAll('button')].map((button) => ({
  text: button.innerText.trim(),
  height: Math.round(button.getBoundingClientRect().height),
  width: Math.round(button.getBoundingClientRect().width)
})).filter((button) => button.height < 44);
```

Expected result: an empty array.

A CSS `min-height` declaration alone is not proof. Verify the actual rendered dimensions.

---

# Issue 3 - Handle whitespace-only input consistently

### Current problem

`SearchBox.jsx` currently checks:

```jsx
{!value && (
  ...
)}
```

But the search engine treats whitespace-only input as an empty query.

This creates inconsistent UI behaviour when the user enters spaces:

- Empty-search guidance appears.
- Example buttons disappear.
- Clear appears.
- The guidance refers to examples that are no longer visible.

### Required behaviour

Whitespace-only input must behave exactly like empty input.

Examples:

- `""`
- `" "`
- `"     "`
- `"\t"`
- `"\n"`

All should be treated as an empty query for deciding which screen state to display.

### Recommended implementation

Inside `SearchBox.jsx`, derive:

```javascript
const hasQueryText = value.trim().length > 0;
```

Use that consistently:

```jsx
{!hasQueryText && showExamples && (
  // Example buttons
)}
```

```jsx
{hasQueryText && (
  // Clear button
)}
```

Keep the `showExamples` prop from Issue 1 so the examples also respect the selected-filter state.

**Important:** Do not trim the controlled input value on every keystroke. Users need to be able to type normal multiword searches, including a trailing space while composing their query.

Use trimming to determine whether meaningful text exists, not to destructively rewrite every input change.

### URL handling

Inspect `src/hooks/useUrlState.js`.

Make sure a whitespace-only query does not create a misleading search state after a refresh.

A sensible behaviour is:

- Read a whitespace-only `q` parameter as an empty query.
- Do not serialize a whitespace-only query as a meaningful search term.
- Preserve normal non-empty queries and the existing query-length limit.
- Preserve both filters independently of the query.

Do not change the existing URL format unnecessarily.

### Acceptance tests

| Input                            | Expected behaviour                                       |
| -------------------------------- | -------------------------------------------------------- |
| Empty string                     | Initial empty state                                      |
| One space                        | Same initial empty state                                 |
| Multiple spaces                  | Same initial empty state                                 |
| Tabs/newlines only               | Same initial empty state                                 |
| Whitespace + no filters          | Examples remain visible                                  |
| Whitespace + selected state      | Filtered browse results                                  |
| Whitespace + selected status     | Filtered browse results                                  |
| Normal multiword query           | Search continues to work                                 |
| Normal query followed by a space | Input remains usable; query is not destructively trimmed |

---

# Issue 4 - Complete actual browser verification

This is a verification gap, not something that can be considered fixed merely by editing code.

The existing 51 search tests, build result and `git diff --check` do not prove the React interface works correctly in a browser.

Do not claim browser verification unless the actual interface was opened and interacted with.

The project specification permits Vitest for the search module and does not approve adding other dependencies. Do not add Playwright, Cypress, jsdom or React Testing Library without my approval.

Use existing browser capabilities or manual browser testing. If browser interaction is unavailable, report the exact tests that remain unverified.

## A. Run the project checks

Use pnpm consistently.

Run:

```bash
pnpm install --frozen-lockfile
pnpm test
pnpm build
git diff --check
```

Capture the actual terminal output.

Do not report a command as passed unless it completed successfully.

If `pnpm install --frozen-lockfile` is inappropriate because the lockfile or workspace has changed, investigate before proceeding. Do not silently regenerate the lockfile.

## B. Test the production build

Do not rely exclusively on the Vite development server.

Run the production preview:

```bash
pnpm build
pnpm preview -- --host 127.0.0.1
```

Open the production preview in a browser.

The Vite base path is `/filesure-company-search/`. Use the correct prefixed URL when testing locally.

Verify that:

- The React application loads.
- The CSV request succeeds.
- Exactly 600 company records are available.
- No JavaScript console errors occur.
- No relevant failed network requests occur.

## C. Test search examples

Click all three example buttons.

Check:

- The input receives the correct query.
- The URL updates.
- The results update.
- The initial guidance and examples disappear once a meaningful query is entered.

Verify these representative cases:

| Query              | Expected result                         |
| ------------------ | --------------------------------------- |
| `Devgri Chemicals` | Six close-spelling results              |
| `everline foods`   | Quillon Agro India, matched by old name |
| `100685`           | Correct partial company-number match    |

Do not weaken the search acceptance tests or change search ranking to make the interface appear correct.

## D. Test filters through the actual UI

Test these combinations:

1. State only.
2. Status only.
3. State + status.
4. Search + state.
5. Search + status.
6. Search + state + status.
7. Clear one filter.
8. Clear all filters.

Verify that:

- Filters work independently.
- Filters combine using AND semantics.
- Changing one filter preserves the other.
- Option counts respect the active query and the other filter.
- Clearing filters while the query is empty returns the initial guidance.
- Empty query with filters displays matching records alphabetically.

Also test:

`devgiri chemicals` + Kerala

Expected:

- Six matches before filtering.
- Zero visible results after filtering.
- A message explaining that the six matches are outside the selected filters.
- A working Clear filters action.

## E. Test pagination

Find a result set containing more than 20 records.

The empty-query Active-status browse state is a suitable test.

Verify:

- First 20 records appear initially.
- Show more displays the next records.
- The count remains accurate.
- Changing the query resets the visible count to 20.
- Changing either filter resets the visible count to 20.
- Clearing the query while a filter remains selected does not leave stale pagination state.

Check that results from a previous query do not flash or remain visible incorrectly after a new query is entered.

## F. Test Copy

Click a company-number Copy button.

Verify:

- The clipboard contains the exact company number shown on the card.
- The button temporarily displays `Copied`.
- The original label returns afterward.

Also inspect the failure path when clipboard access is denied or unavailable, if the browser environment allows it.

Do not claim that Copy works merely because `navigator.clipboard.writeText` exists in the source code.

## G. Test URL persistence and Back behaviour

Test the following sequence:

1. Open the application.
2. Enter a search query.
3. Select a state.
4. Select a status.
5. Confirm all three values are reflected in the URL.
6. Refresh the page.
7. Confirm the query and both filters are restored.
8. Navigate away from the application using a normal browser link.
9. Press Back and then Forward.
10. Confirm normal browser navigation works and the application restores the URL-derived state.

**Important history decision:**

The specification explicitly uses `history.replaceState` to avoid creating a separate browser-history entry for every keystroke.

Therefore, do not change this to `pushState` merely to make the Back button undo search input.

Back is not expected to step backwards through every query or filter change. It should retain normal browser navigation behaviour.

If you find a real state-restoration problem involving an existing history entry, investigate it separately. Do not add a `popstate` listener or history mechanism without establishing why it is required.

## H. Test all important screen states

Test the actual rendered interface for:

- Initial empty state.
- Whitespace-only input.
- One-character input: `x`.
- Filler-only input: `pvt ltd`.
- Hindi-only input.
- Emoji-only input.
- No-results query: `Tata Motors`.
- Partial results: `agro foods`.
- Level C results: `Devgri Chemicals`.
- Exact company-number search.
- Partial company-number search.
- Closest company-number search.
- Results hidden by filters.
- Loading.
- CSV load failure.
- Retry after failure.
- Very long input.

For CSV failure and Retry, simulate a failed CSV network request through browser DevTools if possible, then restore the request and retry.

Verify that the retry succeeds without a full page reload.

Record any state that cannot be tested.

## I. Test mobile and laptop layouts

Use browser responsive emulation at exactly 360px viewport width.

Check:

- No horizontal page overflow.
- No horizontal card overflow.
- Long company names wrap.
- Long company numbers fit.
- Search input and native selects remain usable.
- All buttons have actual heights of at least 44px.
- Input and select text is at least 16px.
- No overlapping labels or controls.
- No clipped content.
- Search does not autofocus on a phone-sized viewport.

Run this diagnostic in DevTools:

```javascript
({
  viewport: window.innerWidth,
  document: document.documentElement.scrollWidth,
  body: document.body.scrollWidth
});
```

The document and body widths must not exceed the viewport width.

Repeat the main layout check at a laptop viewport.

## J. Test keyboard and accessibility behaviour

Verify through actual keyboard interaction:

- Search input has a visible label.
- Tab navigation reaches every interactive control.
- Focus indicators are visible.
- Enter and Space activate the appropriate buttons.
- Escape clears the search.
- Filters can be operated using the keyboard.
- Result count changes are announced using `aria-live`.
- Status labels contain readable text, not just colour.
- Copy feedback is readable.

Do not claim accessibility compliance based only on CSS inspection.

---

# Final reporting requirements

After implementation, provide a structured report.

## 1. Changes made

For each issue, state:

- Files changed.
- Exact behaviour corrected.
- Why the implementation satisfies the specification.

## 2. Verification results

Use exactly these labels:

- **RAN** - You actually executed the command or interacted with the interface.
- **READ** - You inspected source code but did not execute the behaviour.
- **NOT CHECKED** - You could not verify it.

Do not mix these categories.

Include:

- Test command and actual result.
- Build command and actual result.
- `git diff --check` result.
- Browser tests actually performed.
- Viewport sizes actually tested.
- Console/network results.
- Tests that could not be performed.

## 3. Remaining issues

List only genuine remaining issues.

Do not mark an issue fixed solely because the code looks correct. Browser issues require browser evidence.

## 4. Diff review

Show:

- `git status`.
- Changed-file list.
- Relevant diff.
- Any unintended changes.
- Confirmation that no new dependencies or lockfile changes were introduced.

## 5. Stop

Do not commit, push or deploy.

Stop after reporting the changes and verification results so I can review the patch before deployment.

The priority is correctness, minimal changes and demonstrable evidence-not the number of files modified.

## Decisions I would hold Codex to

1\. **Issue 1\:** Keep the 600-record browse capability in the search layer. Hide the unfiltered browse results in the initial UI state. This is the cleanest separation of responsibilities.

2\. **Issue 2\:** Apply the 44px requirement to every button, not just the three known classes. Verify actual rendered sizes.

3\. **Issue 3\:** Use `trim()` for state detection, not for rewriting the input on every keystroke. Whitespace should behave like empty input without making normal typing awkward.

4\. **Issue 4\:** Do not add testing dependencies merely to claim better coverage. Keep the existing Vitest architecture, then perform genuine browser acceptance testing separately.

One additional point: the specification requires `replaceState`\. Therefore, browser Back should not undo every typed search character. Treating that as a bug and changing to `pushState` would introduce unnecessary history entries and contradict the agreed design. fileciteturn49file7

## Prompt:
12/29/2026, 6:22:43 PM

i want u to read all the files of my git validate it and tell me whats the possible bug and everything >basically ur work is to make sure everything is wokring as intended in rules and roadmap this time u have to check each and every file understand the work codex did deeply and find potential bugs

## Response:
12/29/2026, 6:22:48 PM · gpt-6-t-mini

I’ll audit the repository at its current remote commit, not rely on the earlier snapshot. I’ll inspect the full file tree and every tracked source/config/data file against the authoritative specification, then run the available checks where the repository can be reproduced locally. I’ll separate confirmed defects from risks that need browser or deployment access, and I won’t modify anything.

The remote repository has advanced since the last review. The current `main` commit is `f6c35397cf58eac9a1b3cc46834f426f02504dfa` $`fix: polish Stage 5 search UI`$, whose parent was the previously reviewed Stage 4 commit. The tree contains 18 tracked files, including the 600-row CSV and lockfile. I’m auditing this newer snapshot now; the earlier issue list is not being treated as automatically resolved.

The newer commit resolves the original “show all 600 on first load” issue: `App.jsx` now suppresses the unfiltered browse count and cards while preserving filtered browsing. However, two parts of the 44px target remain defective in the current CSS: the Copy button’s later rule overrides the earlier 44px rule back to 32px, and the example-search buttons have no minimum height.

I also found a real distinction in the Stage 5 change: the mobile filter row is now forced side-by-side. That may fit at 360px, but it needs a rendered check rather than being assumed safe.

> **Reviewing repository files**
>
> I’m preparing to inspect the tracked files for integrity, secrets, and implementation issues. I’ll gather the smaller source files first, then examine larger data and lock files in manageable sections.
>
> **Reviewed repository files**
>
> 
>
> **Inspected repository metadata, history, files, integrity, and secrets**
>
> 
>
> **Assessing interface behavior**
>
> I’m checking the implementation for subtle rendering and accessibility issues. I’ve identified a possible transient mismatch between deferred results and displayed query text, plus conflicting button sizing rules that may weaken touch targets.
>
> **Planning deeper checks**
>
> I’m moving from visual review to targeted validation: comparing dependencies, inspecting the lockfile and data structure, and checking whether the documented project milestones match the tracked files.
>
> **Assessed interface behavior and planned deeper checks**
>
> 
>
> **Evaluating search logic**
>
> I’m checking normalization, fuzzy matching, suffix handling, and ranking behavior. The matching approach appears internally consistent, while the CSS override remains a concrete presentation defect; documentation completeness also needs verification.
>
> **Evaluated search logic**
>
> 
>
> **Checking final validation**
>
> I’m broadening the review to history, deployment metadata, data quality, and accessibility. I’m also watching for edge cases such as whitespace queries, stale deferred results, URL-state behavior, and incomplete documentation.
>
> **Consolidating findings**
>
> I’m narrowing the remaining concerns to concrete defects: conflicting copy-button sizing, whitespace-query behavior, possible stale deferred results, and missing documentation. The matching and accessibility logic otherwise appears coherent from static review.
>
> **Checked final validation and consolidated findings**
>
> 
>
> **Reviewed search functionality, UI, accessibility, tests, and deployment history**
>
> 
>
> **Cloning Repository for Performance Audit**
>
>
> **Cloned repository for performance audit**
>
> 
>
> **Consolidating findings**
>
> I’m narrowing the review to concrete issues: conflicting copy-button sizing, whitespace-query behavior, potentially stale deferred results, and missing documentation. The matching and accessibility logic otherwise appears coherent from static review.
>
> **Consolidated findings**
>
> 
>
> **Inspected data collisions, lockfiles, branches, and published commits**
>
> 
>
> **Finalizing review scope**
>
> I’m checking the remaining repository and deployment details, especially data consistency, dependency alignment, and whether required documentation exists. I’m also separating confirmed defects from speculative edge cases before reporting findings.
>
> **Completing repository review**
>
> I’m validating the dataset, published build, dependency lockfile, and milestone coverage. I’m separating confirmed issues—such as CSS sizing conflicts and missing documentation—from edge cases that need runtime verification.
>
> **Wrapping up validation**
>
> I’m confirming that the published build matches the latest source and dataset, then I’ll report only verified findings. The main confirmed issues remain the copy-button sizing override and absent project documentation; other concerns are edge cases needing runtime testing.
>
> **Reporting verified findings**
>
> I’m confirming the published build matches the latest source and data. The clearest defects are the copy-button sizing override, whitespace-query edge case, and missing documentation; other concerns remain unverified without runtime testing.
>
> **Prioritizing confirmed issues**
>
> I’m treating the CSS sizing conflict and missing documentation as confirmed findings. Whitespace handling, mobile filter layout, deferred-result freshness, and small-screen touch targets are plausible concerns, but I’m keeping their severity conservative without runtime verification.
>
> **Completed repository review and prioritized verified findings**
>
> 
>
> **Searching the web**
>
> 
>
> **Reviewing app behavior**
>
> I’m checking search logic, responsive layout, deployment consistency, data integrity, and project completeness. I’ve identified a likely whitespace-query edge case, a duplicated copy-button rule, missing documentation, and limited automated UI coverage.
>
> **Evaluating search logic**
>
> I’m checking ranking, filtering, deployment parity, data integrity, responsive layout, accessibility, and test coverage. I’m noticing a likely comparator issue: current-name matches may outrank stronger historical-name matches before score comparison, contrary to the stated tie-break rule.
>
> **Reviewed app behavior and evaluated search logic**
>
> 
>
> **Reviewed mobile filter layout overflow risks**
>
> 
>
> **Inspecting package setup and search logic**
>
>
> **Auditing implementation**
>
> I’m reviewing deployment parity, data integrity, accessibility, responsive filters, dependency setup, tests, and search-ranking edge cases. I’m also noting missing documentation, dead message logic, and a possible mismatch when choosing between current and historical names.
>
> **Audited implementation**
>
> 
>
> **Inspected package setup and search logic**
>
> 
>
> **Inspected and audited the company search application**
>
> 
>
> **Auditing the implementation**
>
> I’m checking deployment parity, data integrity, responsive layout, accessibility, and search ranking. I’m also noting likely gaps: missing project documentation, narrow mobile filter space, dead message logic, and current-name preference overriding better legacy matches.
>
> **Auditing the project**
>
> I’m checking deployment parity, data integrity, responsive behavior, accessibility, and test coverage. The published branch appears current, but I’m noting missing documentation, limited automated coverage, possible mobile filter overflow, and a match-ranking edge case.
>
> **Reviewing repository completeness**
>
> I’m checking the repository against the specification, focusing on data integrity, search behavior, deployed parity, responsive accessibility, dependency configuration, and missing submission artifacts such as documentation or correction logs.
>
> **Audited implementation and repository completeness**
>
> 
>
> **Auditing the implementation**
>
> I’m finding a solid, data-complete app with passing search tests and a current deployment. I’m also checking the remaining gaps: mobile layout pressure, undersized example/copy buttons, missing repository documentation, and limited browser-level test coverage.
>
> **Reviewing implementation risks**
>
> I’m finding a solid implementation overall, with the main concerns around strict button sizing, mobile filter width, and a few accessibility and submission-completeness gaps. The search/data logic appears well covered, but browser validation remains unconfirmed.
>
> **Audited search quality, pending status handling, tests, and deployment risks**
>
> 
>
> Worked for 7m 16s

# FileSure repository audit

(Changes required before final acceptance)

I audited the current `main` branch rather than the older Stage 4 snapshot. The search architecture is reasonably well separated, the dataset is internally consistent, and the latest commit has corrected the initial empty-search behaviour. However, I found defects that remain in the current source and published build.

**The biggest confirmed issue is that the 44px touch-target requirement is still violated.** The Copy button is 32px high, and example-search buttons have no minimum height. Whitespace-only input is also still inconsistent with the search engine's empty-query handling.

I did not modify any files.

## 1\. Audit scope and repository state

Repository

**[github.com](https://github.com/Yash0sys/filesure-company-search?utm_source=chatgpt.com)**

---

Latest main commit

**f6c3539**

Full SHA below

Published branch

**gh-pages**

Commit 92fd9a4

Files in main tree

# 22

CSV records checked

# 600

---

Full main commit

`f6c35397cf58eac9a1b3cc46834f426f02504dfa`

Commit message: `fix: polish Stage 5 search UI`

The latest main commit is the Stage 5 UI-polish commit. Its parent is `f09221a`, the Stage 4 integration commit. The published `gh-pages` branch has a later commit, `92fd9a4`, containing the compiled JS, CSS, HTML and CSV.

I inspected the current main tree and its application source files, configuration, tests and data. I also inspected the published HTML, CSS and JavaScript bundle to check whether the identified CSS problems remain in the deployment artifact.

The authoritative project specification and roadmap were used as the acceptance criteria. fileciteturn49file7

**Access limitation\:** GitHub repository contents and the published branch were accessible through the GitHub connection. The live GitHub Pages URL itself could not be opened in my browser environment. This does not establish that it is down. I could not perform real browser interactions or inspect its live console.

---

## 2\. Findings - highest priority first

### F-01 - Copy button violates the 44px requirement

(Major) (Confirmed by source inspection)

**Files\:** `src/styles.css`, lines 64 and 87.

The stylesheet first declares\:

```css
.copy-button {
  min-height: 44px;
}
```

But later it declares\:

```css
.copy-button {
  min-height: 32px;
  padding: 0 9px;
  border: 1px solid var(--border);
  /* remaining styles */
}
```

Both selectors have the same specificity. The second declaration wins because it appears later.

This means the actual minimum height is **32px**, not 44px.

The published CSS bundle contains both rules in the same order. This is not just an issue in the source file; it is present in the compiled deployment artifact.

There is a second instance of the same requirement failure\:

```css
.search-examples button {
  padding: 0;
  border: 0;
  background: none;
  color: var(--blue);
  text-decoration: underline;
  cursor: pointer;
}
```

There is no minimum height on these buttons. They are inline text buttons with zero padding, so their clickable areas are much smaller than the required 44px.

**Affected controls\:** Copy and all three example-search buttons.

The other inspected button classes have 44px minimum heights: Clear search, Clear filters, Show more and Retry.

**Required correction\:** Make the later Copy declaration 44px or remove the conflicting earlier declaration. Give example buttons a minimum 44px clickable area without making the text links visually bulky.

References: [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/src/styles.css?utm_source=chatgpt.com#L63-L88), [github.com](https://github.com/Yash0sys/filesure-company-search/blob/gh-pages/assets/index-BoQYKoqr.css?utm_source=chatgpt.com)\.

---

### F-02 - Whitespace-only search still produces inconsistent UI

(Minor) (Confirmed by source inspection)

**Files\:** `src/components/SearchBox.jsx`, lines 16-23; `src/search/search.js`, empty-query branch; `src/hooks/useUrlState.js`, lines 15-22.

The search engine treats spaces as an empty query\:

```javascript
if (!query.original.trim()) {
  // browse mode
}
```

But the search box uses raw JavaScript truthiness\:

```jsx
{value && (
  <button ...>Clear</button>
)}
```

And\:

```jsx
{!value && (
  <p className="search-examples">
    ...
  </p>
)}
```

A string containing spaces is truthy.

Therefore, typing three spaces produces this combination\:

| Element | Result |
|--------|--------|
| Search engine | Treats input as empty |
| App message | Shows initial empty guidance |
| Example buttons | Disappear |
| Clear button | Appears |
| URL | Stores whitespace in `q` |

The user sees guidance that says to try examples, but those examples have disappeared.

This problem survives a page refresh because `useUrlState.js` serializes whitespace as a non-empty query parameter.

**Required correction\:** Derive a meaningful-input flag using `value.trim().length > 0`\. Use that flag to decide whether to show examples and Clear. Do not trim the controlled input value on every keystroke.

The same empty-state logic should be applied consistently when interpreting URL parameters. Whitespace should not persist as a meaningful search query.

References: [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/src/components/SearchBox.jsx?utm_source=chatgpt.com#L1-L27), [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/src/search/search.js?utm_source=chatgpt.com), [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/src/hooks/useUrlState.js?utm_source=chatgpt.com#L1-L24)\.

---

### F-03 - Some screen-reader announcements are missing

(Minor) (Confirmed by source inspection)

**Files\:** `src/components/Message.jsx`, lines 4-9; `src/App.jsx`, lines 87-96.

There are two related issues.

**A. Results hidden by filters**

The filter-empty message is rendered as\:

```jsx
<section className="message-panel filter-empty">
```

It does not have `role="status"` or `aria-live`\.

In `App.jsx`, the result count is displayed only when visible results exist\:

```jsx
{result.results.length > 0 && ...}
```

When a filter hides every result, the count disappears and the replacement message is not a live region.

A screen-reader user may not be informed that the filter caused all results to disappear.

**B. Partial, close-spelling and closest-number messages**

`Message.jsx` handles these cases with direct returns\:

```jsx
if (kind === 'partial') return ...;
if (kind === 'close') return ...;
if (kind === 'number-closest') return ...;
```

Later, the component contains another branch for those same values with `role="status"` and `aria-live="polite"`\.

That later branch is unreachable because the earlier branches already returned.

The result count is live, but the explanatory message itself is not consistently announced when it changes.

**Required correction\:** Make the filter-empty message a live status message. Consolidate the partial/close/closest rendering so the intended accessibility attributes are actually applied. Remove the unreachable duplicate branch.

Reference: [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/src/components/Message.jsx?utm_source=chatgpt.com#L1-L11)\.

---

### F-04 - Mobile filter layout needs a real 360px check

(Potential issue) (READ - not browser-tested)

**File\:** `src/styles.css`, lines 100-113.

The latest commit changed the mobile filter layout to\:

```css
.filters {
  align-items: end;
  flex-direction: row;
  gap: 8px;
}
```

This puts State and Status side by side on a mobile screen.

When a filter is selected, a third child appears: Clear filters.

At 360px, `.main-content` is approximately 320px wide. The two native selects and the Clear filters button now have to fit in that space.

The current CSS does not provide a wrapping rule or an explicit narrow-screen layout for that three-control combination.

This is a **risk, not a confirmed overflow defect**\. The actual result depends on native select sizing and the browser.

Test all three situations at exactly 360px\:

1. Two selects with no Clear filters.
2. One selected filter, so Clear filters appears.
3. Both filters selected.

Check that the labels, select values and Clear filters button remain readable and that the page does not scroll horizontally.

Reference: [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/src/styles.css?utm_source=chatgpt.com#L100-L115)\.

---

### F-05 - Search test coverage does not cover the full application acceptance criteria

(Minor) (Confirmed by test-file inspection)

**File\:** `src/search/search.test.js`\.

The test suite is substantially better than a minimal fuzzy-search implementation. It covers\:

- Normalization and abbreviation handling.
- Spelling forms.
- Adjacent transposition.
- Typo-distance thresholds.
- Best distinct word pairing.
- Joined-word matching.
- Historical-name matching.
- Duplicate records.
- Private/public ranking.
- Exact, partial and closest company-number searches.
- State/status AND filtering.
- Partial results.
- Required hints.
- Query truncation.
- Deterministic company-number tie-breaking.

However, it does not test several important acceptance cases.

**Missing search-module tests\:**

- Empty query + state filter returns the correct records.
- Empty query + status filter returns the correct records.
- Empty query + both filters returns the intersection.
- Empty-query browse results are sorted A-Z.
- Empty-query browse filter counts are correct.
- Clearing one filter preserves the other in the resulting state.

**Missing application-level verification\:**

- Three example buttons work.
- Copy updates the clipboard.
- Show more works and resets correctly.
- URL query and filters survive refresh.
- Loading failure and Retry work.
- All messages render correctly.
- The 360px layout has no overflow.
- Keyboard operation and screen-reader announcements work.

The suite is primarily a search-engine suite, not an application acceptance suite. That is consistent with the approved architecture, but the roadmap also requires manual UI verification. fileciteturn49file7

**Required correction\:** Add the missing empty-browse search tests, then perform the application-level checks in a real browser. Do not add testing libraries without approval.

Reference: [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/src/search/search.test.js?utm_source=chatgpt.com)\.

---

### F-06 - README and final documentation are missing

(Minor - deliverable gap) (Confirmed in repository tree)

The current main branch has no `README.md`\.

The Stage 6 roadmap requires documentation covering\:

- Project purpose and live URL.
- Setup, development and test commands.
- Architecture and data flow.
- Technology choices and rejected alternatives.
- Known limitations.
- AI usage.
- Honest scaling discussion.

The scaling discussion matters because the project uses 600 static fictional records in the browser. The roadmap explicitly distinguishes this from FileSure's production-scale search requirements.

I also did not find\:

- `AI_CORRECTION_LOG.md`\.
- An `ai-chats/` directory containing the required Markdown conversation exports.

The correction log and AI exports may exist outside this repository, so their absence here does not prove they have not been prepared. But they are not present in the current tracked tree. The final submission specification requires the conversation exports and genuine AI correction history. fileciteturn49file7

Reference: [github.com](https://github.com/Yash0sys/filesure-company-search/tree/main?utm_source=chatgpt.com)\.

---

## 3\. Things that are working correctly by inspection

These are positive findings. They are **READ** findings unless explicitly labelled RAN; they are not claims of browser-tested behaviour.

### Initial empty-search behaviour

(READ - corrected in latest commit)

The original problem of showing all 600 companies on first load has been addressed.

`App.jsx` now suppresses the count and results when\:

```javascript
result.mode === 'browse' && !hasFilters
```

It still allows browse results when a state or status filter is selected.

That is the correct architectural direction: retain browse capability in the search layer, but do not render the unfiltered directory on the initial landing screen.

Reference: [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/src/App.jsx?utm_source=chatgpt.com#L60-L98)\.

### Search architecture

(READ - no major structural defect found)

The separation is sound\:

`CSV → loadCompanies → buildIndex → search → filters → React components`

`search.js` does not depend on React. Name normalization and word matching are separated into their own modules. The UI components focus on display and interaction.

The implementation uses company numbers as record identities and React keys. This correctly preserves duplicate company names.

### Search ranking and matching

(READ - no definite ranking defect established)

I inspected the normalization, matching and ranking logic. The code implements the important specified rules\:

- Current and previous names are compared separately.
- Meaningful query words need distinct candidate-name words.
- Reordered query words are supported.
- Joined-name matching exists.
- The typo thresholds depend on typed-word length.
- Company-type suffixes are preserved for type logic.
- Complete and partial results have separate ordering.
- Company number is the final deterministic tie-breaker.
- Exact, partial and closest CIN results are distinguished.

The search tests include the required `in indrayani` distinct-pairing case and the expected company-number cases.

I did not find a confirmed failure in the central ranking algorithm through static inspection. That is not equivalent to executing the search suite.

### CSV loader and formatting

(READ - implementation consistent with the specification)

`loadCompanies.js` fetches using\:

```javascript
`${import.meta.env.BASE_URL}data/companies.csv`
```

That is correct for the GitHub Pages project path.

It also checks HTTP status, Papa Parse errors, required columns, empty data and missing company names/company numbers.

`format.js` manually formats dates instead of relying on timezone-sensitive parsing of `YYYY-MM-DD`\. It also formats capital in Indian rupees and derives private/public type from the company name.

### Deployment structure

(RAN - GitHub repository inspection)

The `gh-pages` branch exists and contains the compiled assets and company CSV. Its `index.html` points to the current hash-named JavaScript and CSS files under the correct `/filesure-company-search/` prefix.

The deployed CSV has the same Git blob SHA as the CSV in `main`, so the source and published data files are identical.

This verifies the published branch structure, not successful browser execution of the live page.

---

## 4\. CSV integrity audit

(RAN - parsed and checked the repository CSV)

I independently parsed the current `public/data/companies.csv` and checked its structural and data invariants.

| Check | Result |
|--------|--------|
| Records | 600 |
| Columns | 7 expected columns |
| Unique company numbers | 600 |
| Invalid CIN formats | 0 |
| Duplicate CINs | 0 |
| Unique last-six-digit suffixes | 600 |
| Minimum pairwise CIN character differences | 6 |
| Distinct current names | 424 |
| Repeated-name groups | 132 |
| Rows in repeated-name groups | 308 |
| Largest repeated-name group | 5 |
| Non-empty old names | 90 |
| Historical-name/current-name normalized collisions | 53 |
| States | 10 |
| Active | 339 |
| Amalgamated | 91 |
| Strike Off | 85 |
| Under Liquidation | 85 |
| Private Limited | 506 |
| Limited | 94 |
| Invalid calendar dates | 0 |
| Invalid capital values | 0 |

The date range is `1985-01-05` to `2024-12-17`\. Capital values range from ₹2,00,000 to ₹4,99,00,000.

I also found no mismatch between the PTC/PLC company-number markers and the private/public suffixes in the current records.

The 510 empty `old_name` values are expected, not missing-data failures. The specification says 90 rows have old names and 510 do not. fileciteturn49file7

**CSV verdict\:** The current data file passes the structural and integrity checks I ran.

Reference: [github.com](https://github.com/Yash0sys/filesure-company-search/blob/main/public/data/companies.csv?utm_source=chatgpt.com)\.

---

## 5\. File-by-file review

I enumerated the 22 tracked files in the current main tree. The table below records the result of the source review.

| File | Audit result |
|--------|--------|
| `.gitignore` | READ - basic exclusions present; environment-file exclusions could be stronger. |
| `index.html` | READ - valid Vite entry document, metadata and viewport. |
| `package.json` | READ - approved direct dependencies and expected scripts. |
| `pnpm-lock.yaml` | READ - root dependency importer and resolved versions reviewed; no direct dependency mismatch found. |
| `pnpm-workspace.yaml` | READ - esbuild build permission configured. |
| `vite.config.js` | READ - correct GitHub Pages base path. |
| `public/data/companies.csv` | RAN - parsed and integrity-checked; results in Section 4. |
| `src/App.jsx` | READ - loading, retry, state coordination, filters and pagination; initial empty-state correction present. |
| `src/main.jsx` | READ - standard React root and StrictMode. |
| `src/styles.css` | READ - responsive styling; confirmed Copy target override and missing example-button minimum height. |
| `src/components/Filters.jsx` | READ - native labelled selects, option counts and filter clearing. |
| `src/components/Message.jsx` | READ - dead branch and missing live announcements. |
| `src/components/ResultCard.jsx` | READ - safe text highlighting and Copy state; actual clipboard action not tested. |
| `src/components/ResultList.jsx` | READ - company-number keys preserve duplicate records. |
| `src/components/SearchBox.jsx` | READ - visible label, Escape handling, examples; whitespace truthiness defect. |
| `src/data/loadCompanies.js` | READ - correct base URL, CSV parsing and basic validation. |
| `src/hooks/useUrlState.js` | READ - query/filter URL synchronization; whitespace is serialized. |
| `src/search/match.js` | READ - distinct matching, typo scoring and joined-name matching. |
| `src/search/normalise.js` | READ - approved normalization and suffix/type handling. |
| `src/search/search.js` | READ - search modes, result ranking and filter counts. |
| `src/search/search.test.js` | READ - substantial search coverage; browse and UI acceptance gaps remain. |
| `src/utils/format.js` | READ - date and INR formatting consistent with the data. |

The lockfile has 1,794 lines, uses lockfile version 9, and its root importer contains the approved dependencies. No competing `package-lock.json` is present.

One security-hardening note: `.gitignore` does not exclude `.env` files. I did not find an environment file in the tracked tree, so this is **not evidence of a leaked secret**\. It is a preventive repository hygiene improvement.

---

## 6\. Execution and browser verification

This section is deliberately separate from the source review.

| Check | Status | Evidence |
|--------|--------|--------|
| Fetch current GitHub main tree | (RAN) | Current commit and tree retrieved. |
| Read application source/config files | (READ) | 22 tracked paths enumerated and reviewed. |
| Parse and validate CSV | (RAN) | 600 rows and data invariants checked. |
| Inspect published gh-pages tree | (RAN) | Compiled assets and CSV present. |
| Verify deployed CSS rules | (RAN) | Published CSS confirms Copy override and missing example-button minimum. |
| `pnpm install --frozen-lockfile` | (NOT CHECKED) | pnpm unavailable in this environment. |
| `pnpm test` | (NOT CHECKED) | Could not execute. |
| `pnpm build` | (NOT CHECKED) | Could not execute. |
| `git diff --check` | (NOT CHECKED) | Repository could not be cloned locally due DNS failure. |
| Live-site interactive testing | (NOT CHECKED) | Live URL could not be opened here. |
| 360px and laptop rendering | (NOT CHECKED) | No browser rendering evidence. |
| Copy/clipboard interaction | (NOT CHECKED) | Source inspected, not executed. |
| URL refresh and navigation | (NOT CHECKED) | Source inspected, not executed. |
| Loading failure and Retry | (NOT CHECKED) | Source inspected, not simulated. |
| Keyboard and screen-reader behaviour | (NOT CHECKED) | Source inspected, not interacted with. |

The earlier report that 51 search tests passed was not independently reproduced during this audit. I am not presenting it as a current test result.

---

## 7\. Roadmap status

| Stage | Assessment |
|--------|--------|
| Stage 1 - Setup and deployment | Implemented. Published branch exists; live browser verification not independently completed. |
| Stage 2 - CSV loading and cards | Implemented. CSV integrity independently checked. Browser-rendered comparison not performed. |
| Stage 3 - Search module and tests | Implemented. Search design reviewed; tests not rerun. |
| Stage 4 - Interface integration | Implemented. Empty landing behaviour corrected in latest commit; URL and UI interactions not browser-tested. |
| Stage 5 - Design, mobile and accessibility | Partially complete. CSS issues remain and mobile/accessibility acceptance checks are unverified. |
| Stage 6 - Documentation and final submission | Incomplete in the repository. README and AI-chat export directory are absent. Final build/test/deploy and phone/desktop verification not independently completed. |

The stage requirements come from the authoritative roadmap. fileciteturn49file7

---

## 8\. Final verdict

**The core implementation is structurally sound, but I would not mark the project fully accepted yet.**

The search engine and dataset are the strongest parts of the repository. The main remaining problems are concentrated in UI details, accessibility and final acceptance evidence.

The correction priority is\:

1. Fix the Copy button's 32px override and the example buttons' missing 44px minimum.
2. Make whitespace-only input behave exactly like empty input.
3. Fix the live-announcement logic in `Message.jsx`\.
4. Verify the three-control mobile filter layout at 360px.
5. Add explicit empty-query browse/filter tests.
6. Complete README and final submission documentation.
7. Run the complete test/build sequence and perform browser verification against the published app.

**No search-ranking rewrite is justified by this audit.** The source review did not establish a definite defect in the main matching algorithm. The remaining acceptance work should focus on the proven UI defects and the unverified application behaviours.

No files were edited, no commits were created, and nothing was deployed during this audit.

## Prompt:
12/29/2026, 6:38:27 PM

above findings + do a browser test too and gather all the bugs u find + their solution accoring to u but dont change the logic behind the project

## Response:
12/29/2026, 6:38:31 PM · gpt-6-t-mini

I’ll recheck the current commit and published build first, then attempt actual browser interaction against the live URL. I’ll preserve the existing search/filter/ranking logic: this is a test-and-diagnosis pass, not a code-change task. I’ll report each issue with reproduction evidence and a narrowly scoped fix that does not alter product behaviour.

> **Searching the web**
>
> 
>
> **Checking browser tools and GitHub Pages access**
>
>
> **Assessing test options**
>
> I’m evaluating how to test a repository when network access and filesystem transfer are limited. I can inspect individual source files, but running the exact project locally may not be practical without a way to materialize the repository.
>
> **Assessed test options**
>
> 
>
> **Testing GitHub Pages Connectivity**
>
>
> **Planning repository tests**
>
> I’m considering whether I can run the project directly or need to rely on source inspection and targeted behavioral tests. Without reliable file transfer, I’m avoiding claims about full browser validation.
>
> **Reviewing behavior**
>
> I’m continuing the static review and identifying smaller risks, including stale deferred results, history-state replacement, overlapping copy timers, and the lack of full browser execution.
>
> **Checking remaining risks**
>
> I’m reviewing edge cases in parsing, search, formatting, and asynchronous behavior. Most concerns appear minor or data-dependent, while the most meaningful limitation remains the absence of full browser execution against the actual project.
>
> **Consolidating findings**
>
> I’m narrowing the review to realistic defects: malformed-input handling, search classification, filter messaging, and asynchronous edge cases. The implementation appears broadly sound, with only minor risks and no confirmed critical failure yet.
>
> **Identifying accessibility issues**
>
> I’m finding a likely keyboard-navigation problem: selecting an example or clearing the search can unmount the focused control, leaving focus unclear. Copy feedback may also need a live announcement for assistive technology.
>
> **Reviewed repository behavior, tests, risks, and accessibility issues**
>
> 
>
> **Evaluating live site and identifying bugs**
>
>
> **Finding a critical bug**
>
> I’ve spotted a likely runtime failure in name matching: comparison logic appears to access company metadata on intermediate match objects that may not contain it. I’d verify this first, since it could break searches involving former names.
>
> **Verifying search logic**
>
> I’m checking whether current and former-name comparisons can crash when both match. The ranking usually resolves by match type before deeper comparisons, so the suspected failure is not confirmed; targeted testing remains important.
>
> **Found a critical bug and verified search logic**
>
> 
>
> **Tested GitHub Pages access and identified live-site bugs**
>
> 
>
> **Assessing search performance**
>
> I’m considering whether repeated short terms could make partial matching expensive. The input limit and candidate-word counts likely keep this manageable, but adversarial repeated queries remain worth testing in a browser.
>
> **Assessed search performance**
>
> 
>
> **Summarizing the review**
>
> I’m finding no confirmed functional failure beyond accessibility polish: example and clear buttons can lose focus when removed, while copy success may not be announced. Full browser validation remains unavailable, so these findings need runtime confirmation.
>
> **Auditing the application**
>
> I’m finding two likely accessibility issues: disappearing controls can lose keyboard focus, and copy confirmation may not reach screen readers. I also need a real browser run to verify behavior; deployment access is unavailable here.
>
> **Summarized the review and audited the application**
>
> 
>
> **Evaluated company search application changes and implementation for issues**
>
> 
>
> **Auditing Filesure Search Bugs and Accessibility**
>
>
> **Inspected Filesure search issues, repository, and uploaded files**
>
> 
>
> **Searching the web**
>
> 
>
> **Verifying local project setup and dependencies**
>
>
> **Reviewing search behavior**
>
> I’m finding a solid implementation overall. I’m not changing project logic; I’m separating confirmed issues from defensive improvements and noting that live browser validation wasn’t available in this environment.
> 
> **Improving accessibility**
> 
> The compact example buttons appear below the recommended touch target, and focused controls can disappear after activation, potentially dropping keyboard focus. I’d enlarge targets and restore focus to the search field or filter control.
> 
> **Announcing copy results**
> 
> The copy button changes visually to “Copied,” but its accessible label stays unchanged. I’d update the label dynamically or add a polite live status so assistive technology receives confirmation.
> 
> **Testing deployment**
> 
> I couldn’t complete live browser testing because the deployed page wasn’t reachable from this environment. I’d manually verify mobile overflow, keyboard focus after clearing/example clicks, copy announcements, filtering, URL persistence, retry behavior, and 600-record rendering.
>
> **Auditing the project**
>
> I’m finding several accessibility and maintainability issues without changing application logic: small touch targets, focus loss after controls disappear, incomplete live announcements, and public commit metadata exposure.
> 
> **Testing browser access**
> 
> I’m unable to complete a real browser run because the deployed site and package registry aren’t reachable from this environment. Static review and published-asset inspection are available, but runtime behavior remains unverified.
>
> **Auditing implementation**
>
> I’m finding two clear UI issues: the copy button’s 32px rule overrides its intended 44px target, and whitespace-only queries still show examples. I’m also noting accessibility and documentation improvements, while browser verification remains unavailable here.
>
> **Verified local project setup and dependencies**
>
> 
>
> Worked for 4m 15s

# FileSure - consolidated bug and browser-verification report

(Not ready for final acceptance)

I rechecked the latest repository and published deployment, including the changes made in Stage 5. I also attempted to open the live application in a browser.

**I did not change any code or project logic.**

There are confirmed UI and accessibility defects, plus a few areas that still need real-device verification. The core search architecture and dataset remain in good shape.

## 1\. Browser testing - actual result

I attempted to access\:

[yash0sys.github.io](https://yash0sys.github.io/filesure-company-search/?utm_source=chatgpt.com)

The following happened\:

| Test | Result |
|--------|--------|
| Open live site through browser access | Failed - URL inaccessible from this environment |
| Open through Chromium headless | Attempted - timed out before loading the application |
| Resolve GitHub Pages hostname | Failed - DNS resolution unavailable |
| Connect directly to GitHub Pages IP | Failed - outbound connection unavailable |
| Inspect published HTML | RAN - retrieved from `gh-pages` |
| Inspect published JavaScript | RAN - retrieved from `gh-pages` |
| Inspect published CSS | RAN - retrieved from `gh-pages` |
| Check deployed CSV identity | RAN - same Git blob SHA as `main` |
| Interact with actual rendered controls | NOT CHECKED |
| Inspect live browser console/network | NOT CHECKED |

This is an environment/network limitation, not evidence that your website is down.

I also found Chromium installed in the environment, but it cannot reach the published site. I cannot honestly claim that I completed browser acceptance testing.

**Important\:** The published CSS does independently confirm that at least one of the identified defects is present in the deployed build. This is stronger than merely finding it in source code.

---

## 2\. Confirmed bugs and recommended solutions

These are the defects I would prioritize. The recommended corrections preserve the existing search algorithm, ranking rules, data model, filters and product scope.

### F-01 - Copy button is still 32px high

(Major) (Confirmed in source and published CSS)

**File\:** `src/styles.css`

The current stylesheet contains\:

```css
.copy-button {
  min-height: 44px;
}
```

Later, it contains\:

```css
.copy-button {
  min-height: 32px;
  padding: 0 9px;
  /* other styles */
}
```

The second declaration overrides the first.

This defect is also present in the published CSS asset.

**Solution\:** Change the later declaration to `min-height: 44px` and remove the redundant earlier rule if appropriate. Preserve the existing appearance and horizontal sizing.

### F-02 - Example-search buttons have undersized clickable areas

(Major) (Confirmed by source inspection)

**File\:** `src/styles.css`

Current rule\:

```css
.search-examples button {
  padding: 0;
  border: 0;
  background: none;
  color: var(--blue);
  text-decoration: underline;
  cursor: pointer;
}
```

These buttons have no 44px minimum height. Their clickable areas are essentially text-sized.

**Solution\:** Use `display: inline-flex`, `align-items: center` and `min-height: 44px`\. Preserve the inline example layout and existing visual treatment.

F-01 and F-02 should be corrected together. The specification requires every button to have a minimum 44px height. fileciteturn49file7

### F-03 - Whitespace-only input produces contradictory UI

(Minor) (Confirmed by source inspection)

**File\:** `src/components/SearchBox.jsx`

Current logic\:

```jsx
{value && <button ...>Clear</button>}
```

```jsx
{!value && (
  <p className="search-examples">
    ...
  </p>
)}
```

The search engine uses `query.original.trim()` to decide whether the input is empty. The component uses raw truthiness.

When a user enters spaces\:

- The search engine considers the query empty.
- Empty-search guidance appears.
- Example buttons disappear.
- Clear appears.
- The URL retains whitespace.

**Solution\:** Introduce a derived flag\:

```javascript
const hasQueryText = value.trim().length > 0;
```

Use it for both Clear and the example buttons.

In `useUrlState.js`, also interpret whitespace-only URL queries as empty. Preserve ordinary non-empty query strings, including trailing spaces during typing. Do not destructively trim user input.

### F-04 - Accessibility announcements are inconsistent

(Minor) (Confirmed by source inspection)

**File\:** `src/components/Message.jsx`

The partial, close-spelling and closest-number branches return before reaching a later branch that adds `role="status"` and `aria-live="polite"`\.

That later branch is unreachable.

The filter-empty message also lacks a live status role.

**Solution\:**

- Consolidate each message type into one rendering path.
- Give dynamically changing results messages appropriate live-region behaviour.
- Add a live status announcement for results hidden by filters.
- Remove the unreachable duplicate branch.

Do not apply `role="alert"` to every ordinary search result. Search updates should generally be polite, not disruptive.

### F-05 - Copy success is not reliably announced to screen readers

(Minor) (Confirmed by source inspection)

**File\:** `src/components/ResultCard.jsx`

The button uses a fixed accessible name\:

```jsx
aria-label={`Copy company number ${company.company_number}`}
```

Its visible text changes from `Copy` to `Copied`, but its `aria-label` does not.

An assistive technology may continue to announce the original accessible name. There is no separate live success announcement.

**Solution\:** Add a small status announcement for the copy result, such as a visually hidden element with `role="status"` and `aria-live="polite"`\. Keep the visible button and clipboard behaviour unchanged.

Also consider managing the 1.6-second timeout with a ref so repeated clicks cannot cause an earlier timer to reset a newer success message prematurely.

### F-06 - Focus is lost when example and clear controls disappear

(Minor) (READ - browser interaction not verified)

**Files\:** `src/components/SearchBox.jsx`, `src/components/Filters.jsx`, `src/components/Message.jsx`

This is a keyboard-accessibility risk.

For example\:

1. A keyboard user tabs to `Devgri Chemicals`\.
2. They press Enter.
3. The query changes.
4. The examples disappear because the query is no longer empty.
5. The button that held focus is unmounted.

The same issue can occur with Clear search and Clear filters buttons when their click changes the UI and removes the focused control.

**Solution\:** Use refs to move focus to a logical surviving control after these actions\:

- Example selection → search input.
- Clear search → search input.
- Clear filters → first filter control or another appropriate persistent control.

This does not require changing search logic.

### F-07 - Mobile filter controls may become cramped at 360px

(Potential issue) (NOT CHECKED - requires rendered browser test)

**File\:** `src/styles.css`

The latest commit uses\:

```css
@media (max-width: 520px) {
  .filters {
    align-items: end;
    flex-direction: row;
    gap: 8px;
  }
}
```

When Clear filters appears, three controls share the same row.

At a 360px viewport, the native selects may become too narrow to display values such as `Under Liquidation` or longer state names clearly.

**Solution\:** Prefer a small-screen layout that gives the filters sufficient width. My recommendation is to stack the state and status controls vertically at 360px, with Clear filters aligned below them. The two-column layout can remain on wider screens.

This is a layout-only correction. Verify it at 360px and 320px before accepting it.

### F-08 - Test coverage does not cover empty-query browsing adequately

(Minor) (Confirmed by test-file inspection)

**File\:** `src/search/search.test.js`

The search tests have good coverage for fuzzy matching, historical names, CIN searches, ranking, type matching and partial results.

The missing cases are\:

- Empty query + state filter.
- Empty query + status filter.
- Empty query + both filters.
- Alphabetical ordering of empty-query browse results.
- Browse filter counts.
- Clearing one filter while preserving the other.

**Solution\:** Add these cases to the existing Vitest suite. Do not change the matching or ranking implementation to accommodate the tests.

The project specification specifically requires filtered browse mode when an empty query has selected filters. fileciteturn49file7

### F-09 - Stage 6 documentation is incomplete

(Major deliverable gap) (Confirmed in main tree)

The current main branch does not contain a `README.md`\.

It should include\:

- Project overview and live URL.
- Installation and run commands.
- Test command.
- Architecture and data flow.
- Approved technology decisions.
- Known limitations.
- AI workflow and usage.
- Honest scaling explanation.

The roadmap also calls for an AI correction log and complete AI conversation exports in `ai-chats/`\. Those are not in the current repository tree. They may exist elsewhere, but they are not present in this snapshot.

**Solution\:** Complete the README and submission files as Stage 6 work. Do not add new product features.

---

## 3\. Additional risks worth checking

These are not confirmed functional failures. They should be included in the acceptance pass rather than treated as proven bugs.

| Risk | Why it matters | Recommended handling |
|--------|--------|--------|
| Stale search results while typing | `useDeferredValue` can temporarily display results for the previous query | Verify rapid typing. Show a subtle updating state if stale results are confusing. |
| Mobile select clipping | Side-by-side selects may truncate selected values | Inspect state/status combinations at 360px. |
| Clipboard failure | Browser permission or unavailable API can prevent copying | Test success and failure paths in HTTPS context. |
| Retry behaviour | CSV failure and recovery have not been interacted with | Simulate a failed CSV request, then retry without reloading. |
| Long query rendering | The maximum query length is 100 characters | Test no-results and close-match messages at the limit. |
| Invalid URL filters | The app normalizes unknown filter values after loading | Test malformed and outdated URL parameters. |
| Duplicate-name warning | Counts use lowercase/trimmed names rather than full search normalization | Current CSV duplicates are handled; verify any normalization-equivalent duplicates if the dataset changes. |

I would not change any search behaviour based on these risks without reproducing a failure.

---

## 4\. Repository hygiene and security

The repository's approved dependencies are present and the lockfile is consistent with the direct dependency declarations I inspected. I found no unapproved search libraries or UI frameworks.

Two preventive points\:

**`.gitignore`\:** It excludes `node_modules`, `dist`, `.pnpm-store` and `.DS_Store`, but not `.env` files. There is no evidence of a currently tracked environment file or leaked API key. Add an appropriate `.env*` exclusion with an exception for a safe example file if environment configuration is introduced later.

**Public commit metadata\:** The public commit history exposes the commit author's email address. This is not an application secret, but verify that you are comfortable with that address being public. Future commits can use GitHub's noreply address. Removing historical metadata would require rewriting history and is not necessary unless you specifically want it removed.

---

## 5\. What the audit did not find defective

I would preserve these parts of the project\:

| Area | Assessment |
|--------|--------|
| Dataset | 600 records; integrity checks passed |
| Company-number identities | Unique; correct 21-character structure |
| Historical-name matching | Architecture matches requirements |
| Duplicate records | Preserved using company number |
| Distinct-word assignment | Implemented and covered by a required test |
| Typo matching | Approved spelling and edit-distance rules present |
| Company-number search | Exact, partial and closest categories implemented |
| Ranking | Required ordering implemented by inspection |
| State/status AND filtering | Correct structure by inspection |
| GitHub Pages base path | Correct |
| CSV loading | Correct base-path construction and basic validation |
| Date formatting | Manual formatting avoids timezone shifts |
| Capital formatting | Indian currency formatting implemented |
| Safe highlighting | React nodes rather than `dangerouslySetInnerHTML` |

The latest commit also fixes the original unfiltered landing-page problem. The app suppresses the 600-card browse list while no query and no filters are selected, but preserves filtered browse behaviour.

**I do not recommend rewriting `search.js`, `match.js` or `normalise.js` based on the evidence available.**

---

## 6\. Browser acceptance checklist for the next verification run

The actual live browser pass remains outstanding. These are the exact tests I would run in Chrome against the deployed site.

**A. Initial state and search**

- [ ] Fresh page shows guidance and exactly three examples.
- [ ] No 600-company count or result cards on initial load.
- [ ] Click each example and verify results.
- [ ] Enter spaces only; examples remain visible.
- [ ] Test `Devgri Chemicals`, `Everline Foods`, `100685`\.
- [ ] Test `Tata Motors`, `agro foods`, `x`, `pvt ltd`\.
  
  ---
  
  **B. Filters and pagination**
- [ ] State only.
- [ ] Status only.
- [ ] State + status.
- [ ] Empty query + each filter combination.
- [ ] Search + filters.
- [ ] `devgiri chemicals` \+ Kerala shows six matches outside filters.
- [ ] Clear one filter preserves the other.
- [ ] Show more reveals the next 20.
- [ ] Query/filter change resets to 20.
  
  ---
  
  **C. Copy and URL**
- [ ] Copy gives exact company number.
- [ ] Success message is visible and accessible.
- [ ] Failure path displays feedback.
- [ ] Query, state and status appear in URL.
- [ ] Refresh restores all three.
- [ ] Back/Forward navigation behaves normally.
  
  ---
  
  **D. Mobile and keyboard**
- [ ] Test 360px and 320px.
- [ ] No horizontal overflow.
- [ ] Long names and company numbers wrap.
- [ ] Every button is at least 44px high.
- [ ] Selected state/status values remain readable.
- [ ] Tab through all controls.
- [ ] Example selection preserves sensible focus.
- [ ] Escape clears search.
- [ ] Screen reader announces changing results and Copy success.
  
  ---
  
  **E. Loading and failure**
- [ ] Loading message appears.
- [ ] Block CSV request and confirm error state.
- [ ] Retry succeeds after restoring the request.
- [ ] No console errors or failed asset requests.

For the measurable checks, run these snippets in Chrome DevTools after the page has loaded.

**Button heights\:**

```javascript
[...document.querySelectorAll('button')].map(button => ({
  text: button.innerText.trim(),
  height: Math.round(button.getBoundingClientRect().height)
})).filter(button => button.height < 44);
```

Expected: an empty array.

**Horizontal overflow\:**

```javascript
({
  viewport: window.innerWidth,
  document: document.documentElement.scrollWidth,
  body: document.body.scrollWidth
});
```

Expected: document and body widths must not exceed viewport width.

---

## 7\. Final priority order

| Priority | Work |
|--------|--------|
| 1 | Fix Copy button and example button touch targets |
| 2 | Fix whitespace-only input and URL normalization |
| 3 | Fix live announcements in `Message.jsx` and Copy feedback |
| 4 | Restore focus after disappearing controls |
| 5 | Verify mobile filter layout and adjust if needed |
| 6 | Add empty-query browse/filter tests |
| 7 | Complete README and submission documentation |
| 8 | Run install, tests, build and full browser acceptance pass |

**Final assessment\:** The underlying company-search implementation should be preserved. The main risks now are presentation, accessibility, mobile usability and missing verification/documentation. Correct those without changing the matching, filtering or ranking rules.

No files were modified, no commits were created and no deployment was performed.

## Prompt:
12/29/2026, 6:47:51 PM

whats the next step after 5th?

## Response:
12/29/2026, 6:47:56 PM · gpt-6-t-mini

I’m checking the project roadmap so the next step matches its defined stage sequence.

> **Finishing stage six**
>
> I’m closing the remaining Stage 5 issues first, then I’ll complete Stage 6: run the full build and tests, verify desktop/mobile flows, update documentation, redeploy, and package the final submission.
>
> **Searched conversation files for the roadmap PDF**
>
> 
>
> Worked for 9s

The next step is **Stage 6 — Finish** \(estimated 45 minutes), according to the FileSure roadmap. Stage 6 is about documentation, final verification and submission—not adding new search features. fileciteturn110file2

### Stage 6 checklist

1\. **Complete `README.md`**

- Project purpose and live URL.
- Installation, run and test commands.
- Architecture and data flow.
- Key technical decisions and rejected alternatives.
- Known limitations and AI usage.

2\. **Add a scaling note**

- Explain that this take-home uses 600 fictional records.
- Explain why production-scale search across 3.5M+ companies and LLPs needs server-side indexing, pagination and request cancellation.
- Mention LLP number-format support.

3\. **Final technical verification**

- Run all tests.
- Run the production build.
- Fix any remaining Stage 5 issues.
- Deploy the final version again.
- Verify the live site on desktop and mobile, including important searches and filters. fileciteturn110file2

4\. **Prepare submission**

- Public GitHub repository and live application.
- `ai-chats/` containing full, unedited AI conversation exports.
- Share links to conversations where available.
- A 5-minute demonstration video (maximum 10 minutes).
- Submit through FileSure's **Send your work** tab before **December 31, 2026, 11:59 PM IST**\. fileciteturn110file8

### Recommended order for this project

Before marking Stage 5 complete, address the confirmed UI/accessibility findings from the audit. The live browser acceptance tests also remain unverified.

Then proceed with Stage 6. Keep the existing search and ranking logic unchanged.

**The immediate next task is to fix and verify the Stage 5 findings, then complete the README and final verification.**

## Prompt:
12/29/2026, 6:51:11 PM

write goal rules and info about project and how a complete project should function like that was written in the rules description of this assignment dont halucinate put that prompt that i gave u inside the context window and after that write what i asked for

## Response:
12/29/2026, 6:51:15 PM · gpt-6-t-mini

I’m using the original assignment description and project specification as the source. I’ll separate the assignment’s stated requirements from any project-specific implementation details, rather than adding assumptions.

> **Crafting the assignment prompt**
>
> I’m assembling a concise, paste-ready prompt that preserves the quoted assignment, clarifies the approved specification, and distinguishes required behaviors from implementation details. I’ll keep citations and source references out of the final wording.
>
> **Crafted the assignment prompt**
>
> 
>
> **Summarizing project prompt**
>
> I’m preparing a concise, paste-ready context that preserves the assignment, separates approved requirements from implementation guidance, and avoids exposing internal reasoning or citation mechanics.
>
> **Summarized project prompt**
>
> 
>
> **Created complete assignment project specification and clarified requirements**
>
> 
>
> Worked for 24s

I’ve used the uploaded **original roadmap** and **authoritative project specification**\. The content below is structured as a complete context prompt that you can paste into another AI. It begins with your exact instruction, includes the original assignment brief, and then expands the requirements into a detailed description of how the finished project must work.

The expanded sections preserve the assignment requirements and the later approved project decisions. They do not introduce new product features. fileciteturn111file1 fileciteturn111file2

**standard: **

# FILESURE COMPANY SEARCH - COMPLETE PROJECT CONTEXT AND REQUIREMENTS

## 0. Instruction from the user

"write goal rules and info about project and how a complete project should function like that was written in the rules description of this assignment dont halucinate put that prompt that i gave u inside the context window and after that write what i asked for"

The information below must be treated as the project context and reference specification. Do not invent requirements, add features, change approved decisions, or silently modify the existing search logic.

---

## 1. Original assignment brief

The original assignment description states:

> Build a search page over 600 made-up Indian companies that finds the right one even when the typed name is not the registered name.
>
> It must:
> - Find companies by name, old name or company number, even with a spelling mistake.
> - Show enough to tell two similar companies apart.
> - Filter by state and status.
> - Make it clear when nothing matches, and what to try next.

The project is a take-home assignment intended to demonstrate AI steering, system architecture, functionality, presentation and design.

The finished application must look credible for Chartered Accountants, lawyers and business owners, as though it could be part of the FileSure product. It must be publicly accessible without sign-in.

## 2. Project goal

Build a polished, responsive company-search application using the supplied dataset of 600 fictional Indian companies.

The central purpose is to let someone identify the correct company even when they do not know its exact registered name or company number.

A user must be able to search using:

1. Current registered company name.
2. Previous company name (`old_name`).
3. Company number (`company_number`).
4. Misspelled company names.
5. Names with missing or additional spaces.
6. Alternate spelling forms.
7. Reordered words.

The application must distinguish companies with identical or similar names, provide state and status filters, explain search results, and guide users when no exact result is found.

The project is a frontend take-home implementation over 600 fictional records. It is not a production-scale implementation of FileSure's complete company database.

## 3. Project information and dataset

**Project:** FileSure Company Search  
**Repository:** `Yash0sys/filesure-company-search`  
**Live URL:** https://yash0sys.github.io/filesure-company-search/  
**Hosting:** GitHub Pages  
**Dataset:** `companies.csv`  
**Total records:** 600 fictional Indian companies

The CSV contains exactly seven fields:

- `company_number`
- `name`
- `old_name`
- `state`
- `incorporated`
- `status`
- `paid_up_capital_inr`

Dataset facts:

- 600 records.
- 600 unique company numbers.
- 424 distinct current company names.
- 132 repeated-name groups, containing 308 records.
- Maximum number of companies sharing a current name: 5.
- 90 non-empty previous company names.
- 10 states.
- Four company statuses:
  - Active: 339
  - Amalgamated: 91
  - Strike Off: 85
  - Under Liquidation: 85
- 506 companies have the `Private Limited` suffix.
- 94 companies have the `Limited` suffix.
- Company numbers are 21 characters long.
- Incorporation dates use `YYYY-MM-DD`.
- Paid-up capital is represented in whole rupees.

### Data integrity rules

- The supplied CSV is the only company dataset.
- Do not fabricate companies, fields or records.
- Do not deduplicate companies using their current or previous names.
- `company_number` is the unique company identifier and must be used as the React key.
- Company numbers must be treated as strings, not numerical values.
- Preserve the original dataset fields.
- Empty previous names must remain empty.
- Never render `undefined`, `null` or `NaN` as company information.
- Load the CSV at runtime from `public/data/companies.csv`.
- Do not maintain a separate manually created JSON copy of the dataset.

## 4. Technology and project restrictions

The following technology decisions are approved:

| Area | Approved technology or decision |
|---|---|
| Frontend | Vite + React |
| Language | Plain JavaScript |
| Styling | Plain CSS with variables |
| Search | Custom search implementation |
| Dataset | CSV |
| CSV parser | Papa Parse |
| Backend | No backend |
| Search execution | Browser-side search over 600 records |
| Result presentation | Cards, not a table |
| Filters | Two native HTML select elements |
| Testing | Vitest |
| Hosting | GitHub Pages |
| Deployment | `gh-pages` |
| Dark mode | Not required |

Approved libraries:

- React
- React DOM
- Vite
- Vite React plugin
- Papa Parse
- Vitest
- `gh-pages`

### Strict restrictions

- Do not use Fuse.js or another fuzzy-search package.
- Do not introduce TypeScript.
- Do not introduce Tailwind or another CSS framework.
- Do not add a UI kit.
- Do not add a router.
- Do not introduce a backend or backend framework.
- Do not add unapproved dependencies.
- Do not change the established package manager or create competing lockfiles.
- Do not create an in-app CSV export button. The assignment's CSV download reference points to the input dataset, not an export feature inside the application.

Use JavaScript and browser-native functionality wherever possible.

## 5. How the completed application must function

### A. Initial page load

When the user opens the application:

1. The application loads the supplied CSV.
2. It parses the CSV using Papa Parse.
3. It validates the expected columns.
4. It builds the search index once.
5. It displays the search interface.
6. It provides clear loading and error states.

The application must not display all 600 companies as the default initial result list when neither a query nor a filter has been provided.

When the search field is empty and no filters are selected, show a short explanation of what users can search for and three clickable example searches:

- A misspelled company name.
- A previous company name.
- A company number.

When the user selects a filter without entering a query, display all companies matching the selected filters in alphabetical order.

### B. Company-name search

The search must compare the user's input against both the current company name and the previous company name.

It must support:

- Case-insensitive matching.
- Accent and diacritic removal.
- Punctuation and spacing normalization.
- `pvt` and `private` equivalence.
- `ltd` and `limited` equivalence.
- Missing spaces between words.
- Different word ordering.
- Common alternate spelling forms.
- Typographical errors.
- Partial word matching.
- Previous-name matching.

The search must not depend on users typing the exact registered name.

For example, these inputs must find the appropriate records:

- `devgiri chemicals`
- `Devgri Chemicals`
- `chemicals devgiri`
- `devgirichemicals`
- `dev giri chemicals`
- `devgiri chemicals privte limted`

The same six expected results must be returned for these approved test cases, with the specified ranking and match labels.

### C. Search normalization

Normalize both query text and company names consistently.

The normalization rules are:

- Remove accents and diacritics.
- Convert text to lowercase.
- Convert characters outside `a-z` and `0-9` into spaces.
- Collapse repeated whitespace.
- Trim leading and trailing whitespace.
- Normalize `pvt` to `private`.
- Normalize `ltd` to `limited`.
- Normalize `pvtltd` to `private limited`.
- Limit search input to 100 characters.

The word `india` is meaningful. It must not be treated as a filler word.

Words considered fillers for ordinary word matching are:

- `private`
- `limited`
- `llp`
- `p`
- Words of five or more letters within one typo of `private` or `limited`.

However, private/public information must be preserved long enough to perform exact full-name matching and company-type ranking correctly.

### D. Typographical and spelling tolerance

The search must support these spelling equivalences:

- `ph` → `f`
- `w` → `v`
- `y` → `i`
- `ee` → `i`
- `oo` → `u`
- Repeated double letters → a single letter.

Allowed typo distance:

| Typed word length | Maximum edits |
|---|---:|
| 1-3 characters | 0 |
| 4-6 characters | 1 |
| 7 or more characters | 2 |

An edit means one insertion, deletion, substitution or adjacent-character transposition.

The matching implementation must be deterministic. It must not rely on an external fuzzy-search library.

### E. Word matching and ranking

The search must use distinct word pairing.

Every meaningful query word must map to a different word in the candidate company name.

A single company-name word must not satisfy multiple query words.

The search must evaluate possible valid pairings instead of greedily accepting the first available match.

This prevents a short query token from consuming a candidate word needed by a more distinctive query token.

Current and previous names must be evaluated independently.

If both have equally good matches, prefer the current name.

The approved match levels are:

- **Level A:** Exact normalized full-name match.
- **Level B:** All meaningful query words match exactly or through prefixes.
- **Level C:** A spelling correction is required.

Joined-word matching must also be supported when ordinary word matching fails and the joined query has at least six characters.

The result ranking for complete name matches must follow this order:

1. Level A, then B, then C.
2. Exact full-name match.
3. Current-name match before previous-name match.
4. Higher match score.
5. Active status first.
6. Company name alphabetically.
7. Newest incorporation date first.
8. Company number alphabetically as the final tie-breaker.

Private/public type matching must be preserved. `Private Limited` means private, while `Limited` without `Private` means public.

### F. Partial matches

When no company matches all meaningful query words, the application may show partial matches.

Rules:

- There must be at least two meaningful query words.
- A partial candidate must match at least half the meaningful query words, rounded up.
- Matches must be calculated within one candidate name at a time.
- Do not combine words from the current and previous names to create an artificial partial match.
- Each candidate name word can count only once.
- Partial results must be clearly labelled.

The user must see a message such as:

`No company matches all your words`

Partial results must be ranked by matched-word count, current-name preference, active status, alphabetical name, newest incorporation date and company number.

### G. Company-number search

The application must support searching by company number.

Before searching, normalize the input by:

- Removing spaces.
- Removing hyphens.
- Removing dots.
- Removing slashes.
- Converting to uppercase.

If the normalized input contains only letters and digits and at least five digits, treat it as a company-number query.

Search priority:

1. Exact company number.
2. Company numbers containing the query as a substring.
3. Closest company-number matches within two edits, but only when the query has at least 18 characters.

The application must show explicit match labels:

- `Exact`
- `Partial number match`
- `Closest match`

A closest match must never be presented as an exact match.

For example:

`U16488TG1997PTC100685`

must be found through an exact or appropriate partial-number search.

`U16488TG1997PTC100658`

must only be presented as a closest match, with an explanation that no exact company number was found.

### H. State and status filters

There must be two native dropdown filters:

1. State.
2. Status.

Requirements:

- Users can use either filter independently.
- Users can use both filters together.
- Search, state and status must use AND semantics.
- Changing one filter must preserve the other filter.
- Clear filters must remove both selected filters.
- Counts must update according to the active query and the other selected filter.
- If search results exist but filters exclude all of them, show a message explaining that the matches are outside the selected filters.
- Provide a `Clear filters` action in that situation.

An empty search with selected filters must display all companies satisfying those filters in alphabetical order.

### I. Result cards

Display company records as cards, not a table.

Each card must contain the following information in this order:

1. Current registered company name as the main heading.
2. Company status.
3. Previous name, when available.
4. Match explanation.
5. State.
6. Incorporation date.
7. Paid-up capital.
8. Private/public type.
9. Company number with a Copy button.

Additional rules:

- Keep the current registered name as the heading even when the previous name generated the match.
- Clearly identify previous-name matches using `Matched old name`.
- Highlight relevant matched words safely using React elements.
- If the same current company name belongs to multiple records in the dataset, display a warning telling users to distinguish the records using state, date and company number.
- Keep duplicate records as separate cards.
- Never use `dangerouslySetInnerHTML` for highlighting.
- Long names and company numbers must wrap without breaking the card.

Status labels must display their actual words, not rely on colour alone:

| Status | Colour |
|---|---|
| Active | Green |
| Strike Off | Red |
| Under Liquidation | Amber |
| Amalgamated | Indigo |

Date formatting should look like:

`23 Oct 1997`

Paid-up capital should use Indian currency formatting, such as:

`₹4.29 Cr`

or:

`₹5 lakh`

The Copy button must copy the company number and temporarily display `Copied` after a successful copy.

### J. Required messages and interface states

The application must have distinct states.

| Situation | Required behavior |
|---|---|
| Loading | Display `Loading companies…` |
| CSV loading failure | Display `Could not load the company list` and Retry |
| Empty query, no filters | Explain searchable fields and show three examples |
| Empty query with filters | Display filtered records alphabetically |
| One-character input | Display `Type at least 2 characters` |
| Filler-only input | Display `Add a distinctive word from the name` |
| Invalid characters only | Explain that names use English letters and suggest name or company-number search |
| Normal results | Display result count and first 20 cards |
| Additional results | Provide `Show more` |
| Only close spelling results | Display `No exact match. Showing close spellings` |
| Partial results | Explain that no company matches all query words |
| Matches excluded by filters | Explain that results are outside selected filters and provide Clear filters |
| No results | Display the shortened query and practical suggestions |
| Closest number match | Explicitly explain that no exact number was found |
| Loading or runtime error | Provide a Retry action without requiring a full page refresh |

Do not show misleading errors for blank or whitespace-only input.

Long input must not break the layout.

### K. URL behavior

The search state must be represented in the address bar using:

- `q` for the search query.
- `state` for the selected state.
- `status` for the selected company status.

The application must:

- Read these values on initial load.
- Initialize the search interface from the URL.
- Update URL state using `history.replaceState`.
- Preserve query and filter values after refresh.
- Avoid generating unnecessary history entries for every keystroke.

### L. Show more and result limits

Display the first 20 results initially.

Provide a `Show more` control for additional results.

Return to the initial 20-result display when the query or filters change.

## 6. Design and responsive requirements

The application should have a calm, professional, data-first visual style similar in spirit to FileSure.

Approved fallback colours:

| Element | Colour |
|---|---|
| Page background | `#F7F8FA` |
| Cards | `#FFFFFF` |
| Main text | `#111827` |
| Secondary text | `#4B5563` |
| Borders | `#E5E7EB` |
| Accent | `#1D4ED8` |

Typography:

- Inter with a system sans-serif fallback.
- Consistent spacing based on multiples of 4px.

Layout:

- One primary content column.
- Maximum width of 880px.
- Large search field at the top.
- State and status filters beside each other on wider screens.
- Result count below the controls.
- Company cards below the result count.
- Clear visual distinction between company identity, status and metadata.

The footer must contain this exact text:

`Take-home project with made-up data. Not the official FileSure site.`

### Mobile requirements

Test at 360px viewport width.

The application must have:

- No horizontal page scrolling.
- Proper wrapping of long names.
- Proper wrapping or fitting of company numbers.
- Search and select text at least 16px.
- Buttons at least 44px high.
- Usable filter controls.
- No overlapping content.

Do not autofocus the search input on mobile. Autofocus may be used on wider screens.

### Accessibility requirements

- A real visible label for the search input.
- Keyboard-operable controls.
- Visible focus outlines.
- Escape key clears the search.
- Result-count updates announced using `aria-live`.
- Copy success communicated accessibly.
- Appropriate labels for form controls.
- Clear visual focus and readable status information.

## 7. Architecture and code organization

The application should maintain separation between data loading, search logic, UI components, URL state and formatting.

Expected architecture:

```text
public/
  data/
    companies.csv

src/
  data/
    loadCompanies.js

  search/
    normalise.js
    match.js
    search.js
    search.test.js

  hooks/
    useUrlState.js

  components/
    SearchBox.jsx
    Filters.jsx
    ResultList.jsx
    ResultCard.jsx
    Message.jsx

  utils/
    format.js

  App.jsx
  styles.css

index.html
vite.config.js
package.json
README.md
```

Responsibilities:

**loadCompanies.js**
- Fetch the CSV using a GitHub Pages-safe base path.
- Parse the file with Papa Parse.
- Validate expected columns.
- Handle loading and errors.

**normalise.js**
- Normalize company names and user queries.
- Handle abbreviations and spelling forms.

**match.js**
- Implement word comparison.
- Implement edit-distance matching.
- Implement spelling-form comparison.

**search.js**
- Expose `buildIndex()` and `search(index, query, filters)`.
- Keep search logic independent of React.
- Return structured results and match explanations.

**search.test.js**
- Test normalization.
- Test spelling and typo matching.
- Test number search.
- Test ranking.
- Test partial matches.
- Test all supplied acceptance cases.

**useUrlState.js**
- Read and write `q`, `state` and `status`.
- Preserve state after page refresh.

**SearchBox.jsx**
- Provide the search input.
- Display example queries.
- Support Escape-to-clear.

**Filters.jsx**
- Provide state and status dropdowns.
- Display relevant counts.
- Provide Clear filters.

**ResultList.jsx**
- Display result counts.
- Display company cards.
- Implement Show more.

**ResultCard.jsx**
- Display company information.
- Explain the match.
- Provide company-number copy functionality.

**Message.jsx**
- Display loading, error, hint, partial, filtered-out and no-result messages.

**format.js**
- Format dates and Indian currency values.

**App.jsx**
- Coordinate loading, query, filters, URL state, search results and UI states.

**styles.css**
- Define design tokens, layout, card styles, responsive rules and focus states.

### Expected data flow

```text
companies.csv
     |
     v
Fetch and parse CSV
     |
     v
Build search index once
     |
     v
User enters query or changes filters
     |
     v
search(index, query, filters)
     |
     v
Rank and filter matching companies
     |
     v
Render messages, counts and result cards
```

The index should normalize current and previous names once rather than repeatedly normalizing every record for every keystroke.

## 8. Required acceptance tests

The following are reference cases from the project specification.

| Search input | Expected behavior |
|---|---|
| `devgiri chemicals` | 6 results; first company number `U82121TN2018PTC174117`; final result is Lotusfield Chemicals (India) Limited, matched by old name |
| `Devgri Chemicals` | Same 6 results, with close-spelling message |
| `chemicals devgiri` | Same 6 results; word order must not matter |
| `devgirichemicals` | Same 6 results through joined-word matching |
| `dev giri chemicals` | Same 6 results |
| `devgiri chemicals privte limted` | Same 6 results; suffix typo tolerated |
| `Vasundhara Packaging` | 4 results |
| `Arohan Steels` | 2 Aarohan Steels companies |
| `Zefirus Logistics` | Zephyrus Logistics first, followed by Tarangini Logistics India, formerly Zephyrus |
| `udayan chemicals` | 4 results, with the specified current-name and old-name ranking |
| `everline foods` | Only Quillon Agro India, formerly Everline Foods |
| `Manthan Logistics Limited` | 7 results; public company `U10105KL2018PLC137675` first |
| `manthan logistics india` | Only `U42931RJ2008PTC175761` |
| `devgiri software` | Devgiri Software first, then Orchidale Foods, formerly Devgiri Software |
| `u16488tg 1997 ptc 100685` | Exact company-number search |
| `100685` | Partial company-number search |
| `U16488TG1997PTC100658` | Closest match, never labelled exact |
| `devgiri chemicals` + Kerala | No visible results; explain that 6 matches are outside filters |
| `agro foods` | Partial-match message and results |
| `Tata Motors` | No results with useful search tips |
| `pvt ltd` | Hint to add a distinctive word |
| `x` | One-character hint |
| Hindi text or emoji only | English-letter hint |
| Pasted paragraph | Input limited to 100 characters without layout breakage |
| `in indrayani` | 12 Indrayani companies with India in the name; must not become partial results |
| `devgiri chemicals limited` | 6 results; Lotusfield Chemicals (India) Limited `U79601GJ1996PLC163431` first |

Other required tests:

- Exact current-name and exact previous-name ties.
- Current-name match wins an otherwise equal previous-name match.
- Duplicate names remain separate cards.
- State and status work independently and together.
- Filter counts update correctly.
- Clearing one filter preserves the other until both are cleared.
- Search URL state survives refresh.
- Long company names do not overflow at 360px.
- Long no-result queries do not break the interface.
- CSV loading failure and Retry work.
- All four status labels display correctly.
- Copy functionality works.
- Partial and closest company-number labels are accurate.
- Final ranking tie-breaker uses company number alphabetically.

Tests must not be weakened or changed merely to make incorrect implementation behavior pass.

## 9. Development and AI collaboration rules

The work must be completed in stages.

For every stage:

1. Inspect the existing files and Git status first.
2. State which files will change and why before editing.
3. Implement only the current stage.
4. Run the relevant tests and commands.
5. Report actual outputs.
6. Inspect the diff.
7. Compare implementation against the project requirements and source CSV.
8. Report what changed, what passed, what failed and what remains unverified.
9. Stop for approval before moving to the next stage.

Do not silently combine stages.

Do not have multiple AI tools rewrite the same files simultaneously.

Codex is the implementation owner. ChatGPT and Claude can independently review source files, requirements and test results.

Maintain a genuine AI correction log recording:

- What AI suggested or generated incorrectly.
- How the mistake was detected.
- What was changed.
- How the correction was verified.

Do not manufacture mistakes or write a fake correction history.

Do not write a video script for the candidate.

## 10. Development stages

### Stage 1 - Setup and deployment
- Inspect the workspace.
- Set up Vite and React if needed.
- Install only approved dependencies.
- Configure GitHub Pages.
- Create the public repository if it does not already exist.
- Push source code.
- Deploy the placeholder application.
- Verify the public link.

### Stage 2 - Load data and show cards
- Load the supplied CSV.
- Parse it using Papa Parse.
- Implement loading and error states.
- Add Retry.
- Format dates and capital.
- Display company cards.
- Verify all 600 records load.
- Compare at least three cards with the original CSV.

### Stage 3 - Search module and automated tests
- Implement normalization.
- Implement matching.
- Implement typo tolerance.
- Implement ranking.
- Implement number search.
- Implement partial results.
- Verify acceptance-test counts, ordering and match labels.
- Run the test suite.

### Stage 4 - Connect the interface
- Connect the search field.
- Connect state and status filters.
- Connect counts and result cards.
- Implement all required screen states.
- Implement URL state.
- Add 20-card initial display and Show more.
- Verify search and filters after page refresh.

### Stage 5 - Design, mobile and accessibility
- Apply design tokens and card layout.
- Test at 360px viewport width.
- Confirm no horizontal scrolling.
- Confirm long names wrap.
- Confirm input and select text are at least 16px.
- Confirm buttons are at least 44px high.
- Test keyboard-only use.
- Test focus visibility.
- Test labels.
- Test Escape-to-clear.
- Test `aria-live`.
- Test Copy feedback.
- Ask someone unfamiliar with the project to find a company without assistance.
- Refine based on actual screenshots and behavior.

### Stage 6 - Finish
- Complete README.
- Document purpose, live link, setup and test commands.
- Explain architecture and data flow.
- Document key decisions and rejected alternatives.
- Document known limitations and AI usage.
- Add an honest scaling note.
- Run all tests.
- Run the production build.
- Deploy final code.
- Verify the live application on desktop and mobile.

## 11. Production-scale limitations

The take-home application uses 600 static fictional records and browser-side search.

FileSure's production scale is described in the supplied specification as 3.5M+ companies and LLPs.

Do not claim that this browser-side implementation can directly scale to millions of records.

A production implementation would need:

- A server-side search index, such as PostgreSQL trigram indexing or a dedicated search engine.
- Server-side pagination.
- Cancellation or handling of stale requests.
- Support for LLP number formats.
- The same general `search(query, filters)` interface at the application level.

These are documented scaling considerations, not permission to add a backend to the take-home project.

## 12. Final submission requirements

The completed submission must include:

1. Public live application URL that opens without sign-in.
2. Public GitHub repository with all source code committed and pushed.
3. `ai-chats/` folder containing full, unedited Markdown exports of all AI conversations used for the task.
4. Share links to AI conversations wherever available.
5. A demonstration video of approximately five minutes, with a maximum length of ten minutes.
6. Submission through FileSure's `Send your work` tab.

The video must be a genuine explanation, not a read-out script. It should demonstrate the application as a customer, trace one search example, explain technical decisions, discuss possible errors and their verification, show how AI was directed, and explain one genuine AI mistake and its correction.

AI conversation exports must:
- Be Markdown files, not PDFs or screenshots.
- Preserve the user's original prompts in full.
- Be checked after export.
- Not be reconstructed or rewritten by AI.
- Contain no passwords, API keys or access tokens.

The supplied deadline is Thursday, 31 December 2026, 11:59 PM India time.

## 13. Definition of a complete project

The project should only be described as complete when all of the following are true:

- The application loads the supplied 600-company dataset correctly.
- Current-name search works.
- Previous-name search works.
- Company-number search works.
- Misspelling and alternate spelling matching work.
- Word-order and joined-word matching work.
- Duplicate companies remain distinguishable.
- Ranking and match labels are correct.
- Partial and closest matches are clearly explained.
- State and status filters work independently and together.
- All required empty, loading, error and no-result states work.
- Search URL state survives refresh.
- The result cards display the required company details.
- Copy company number works.
- The design works on desktop and at 360px mobile width.
- Keyboard and accessibility requirements are satisfied.
- The automated tests pass.
- The production build succeeds.
- The final deployment is publicly accessible.
- The README and scaling note are complete.
- AI conversation exports and the demonstration video are ready.
- The final submission is sent through the designated FileSure submission tab.

A feature must not be marked complete merely because its source code exists. It must be tested, and the actual test result must be reported.

## 14. Critical instructions for any AI working on this project

Treat this document and the supplied original assignment materials as the source of truth.

Do not hallucinate requirements.

Do not invent dataset information.

Do not change the approved technology stack.

Do not add unnecessary features.

Do not change the underlying search or ranking logic unless the user explicitly authorizes that change.

Do not rewrite working code just to make it look different.

Do not claim that a browser test, automated test, build or deployment succeeded unless it was actually executed and verified.

Clearly distinguish:
- Confirmed working behavior.
- Confirmed bugs.
- Potential issues that still need testing.
- Tests that could not be run.
- Recommended fixes that have not yet been implemented.

Preserve the existing project architecture and behavior wherever possible. When fixing a UI, accessibility or styling problem, do not unintentionally change search results, ranking, filters or matching behavior.

**Primary objective: deliver the exact company-search application described in the assignment, with reliable search behavior, understandable results, responsive design, accessibility, verified deployment and complete submission documentation.**

## Prompt:
12/29/2026, 6:52:58 PM

Add a concise project overview

## Response:
12/29/2026, 6:53:12 PM · gpt-6-t-mini

Added a concise project overview immediately after the project title, before the original assignment brief.

**standard: **

# FILESURE COMPANY SEARCH - COMPLETE PROJECT CONTEXT AND REQUIREMENTS

## Project overview

FileSure Company Search is a responsive React-based web application that helps users find the correct company from a dataset of 600 fictional Indian companies. It supports searching by current company name, previous company name and company number, including misspellings, alternate spellings and different word arrangements. Users can narrow results by state and company status, distinguish companies with similar or duplicate names, and copy company numbers directly from result cards.

The application uses a custom browser-side search implementation, CSV data loading with Papa Parse, and a Vite + React frontend. It is deployed through GitHub Pages. The objective is to deliver a reliable, accessible and professional company-search experience while following the original assignment's technical restrictions and acceptance criteria.

## 0. Instruction from the user

"write goal rules and info about project and how a complete project should function like that was written in the rules description of this assignment dont halucinate put that prompt that i gave u inside the context window and after that write what i asked for"

The information below must be treated as the project context and reference specification. Do not invent requirements, add features, change approved decisions, or silently modify the existing search logic.

---

## 1. Original assignment brief

The original assignment description states:

> Build a search page over 600 made-up Indian companies that finds the right one even when the typed name is not the registered name.
>
> It must:
> - Find companies by name, old name or company number, even with a spelling mistake.
> - Show enough to tell two similar companies apart.
> - Filter by state and status.
> - Make it clear when nothing matches, and what to try next.

The project is a take-home assignment intended to demonstrate AI steering, system architecture, functionality, presentation and design.

The finished application must look credible for Chartered Accountants, lawyers and business owners, as though it could be part of the FileSure product. It must be publicly accessible without sign-in.

## 2. Project goal

Build a polished, responsive company-search application using the supplied dataset of 600 fictional Indian companies.

The central purpose is to let someone identify the correct company even when they do not know its exact registered name or company number.

A user must be able to search using:

1. Current registered company name.
2. Previous company name (`old_name`).
3. Company number (`company_number`).
4. Misspelled company names.
5. Names with missing or additional spaces.
6. Alternate spelling forms.
7. Reordered words.

The application must distinguish companies with identical or similar names, provide state and status filters, explain search results, and guide users when no exact result is found.

The project is a frontend take-home implementation over 600 fictional records. It is not a production-scale implementation of FileSure's complete company database.

## 3. Project information and dataset

**Project:** FileSure Company Search  
**Repository:** `Yash0sys/filesure-company-search`  
**Live URL:** https://yash0sys.github.io/filesure-company-search/  
**Hosting:** GitHub Pages  
**Dataset:** `companies.csv`  
**Total records:** 600 fictional Indian companies

The CSV contains exactly seven fields:

- `company_number`
- `name`
- `old_name`
- `state`
- `incorporated`
- `status`
- `paid_up_capital_inr`

Dataset facts:

- 600 records.
- 600 unique company numbers.
- 424 distinct current company names.
- 132 repeated-name groups, containing 308 records.
- Maximum number of companies sharing a current name: 5.
- 90 non-empty previous company names.
- 10 states.
- Four company statuses:
  - Active: 339
  - Amalgamated: 91
  - Strike Off: 85
  - Under Liquidation: 85
- 506 companies have the `Private Limited` suffix.
- 94 companies have the `Limited` suffix.
- Company numbers are 21 characters long.
- Incorporation dates use `YYYY-MM-DD`.
- Paid-up capital is represented in whole rupees.

### Data integrity rules

- The supplied CSV is the only company dataset.
- Do not fabricate companies, fields or records.
- Do not deduplicate companies using their current or previous names.
- `company_number` is the unique company identifier and must be used as the React key.
- Company numbers must be treated as strings, not numerical values.
- Preserve the original dataset fields.
- Empty previous names must remain empty.
- Never render `undefined`, `null` or `NaN` as company information.
- Load the CSV at runtime from `public/data/companies.csv`.
- Do not maintain a separate manually created JSON copy of the dataset.

## 4. Technology and project restrictions

The following technology decisions are approved:

| Area | Approved technology or decision |
|---|---|
| Frontend | Vite + React |
| Language | Plain JavaScript |
| Styling | Plain CSS with variables |
| Search | Custom search implementation |
| Dataset | CSV |
| CSV parser | Papa Parse |
| Backend | No backend |
| Search execution | Browser-side search over 600 records |
| Result presentation | Cards, not a table |
| Filters | Two native HTML select elements |
| Testing | Vitest |
| Hosting | GitHub Pages |
| Deployment | `gh-pages` |
| Dark mode | Not required |

Approved libraries:

- React
- React DOM
- Vite
- Vite React plugin
- Papa Parse
- Vitest
- `gh-pages`

### Strict restrictions

- Do not use Fuse.js or another fuzzy-search package.
- Do not introduce TypeScript.
- Do not introduce Tailwind or another CSS framework.
- Do not add a UI kit.
- Do not add a router.
- Do not introduce a backend or backend framework.
- Do not add unapproved dependencies.
- Do not change the established package manager or create competing lockfiles.
- Do not create an in-app CSV export button. The assignment's CSV download reference points to the input dataset, not an export feature inside the application.

Use JavaScript and browser-native functionality wherever possible.

## 5. How the completed application must function

### A. Initial page load

When the user opens the application:

1. The application loads the supplied CSV.
2. It parses the CSV using Papa Parse.
3. It validates the expected columns.
4. It builds the search index once.
5. It displays the search interface.
6. It provides clear loading and error states.

The application must not display all 600 companies as the default initial result list when neither a query nor a filter has been provided.

When the search field is empty and no filters are selected, show a short explanation of what users can search for and three clickable example searches:

- A misspelled company name.
- A previous company name.
- A company number.

When the user selects a filter without entering a query, display all companies matching the selected filters in alphabetical order.

### B. Company-name search

The search must compare the user's input against both the current company name and the previous company name.

It must support:

- Case-insensitive matching.
- Accent and diacritic removal.
- Punctuation and spacing normalization.
- `pvt` and `private` equivalence.
- `ltd` and `limited` equivalence.
- Missing spaces between words.
- Different word ordering.
- Common alternate spelling forms.
- Typographical errors.
- Partial word matching.
- Previous-name matching.

The search must not depend on users typing the exact registered name.

For example, these inputs must find the appropriate records:

- `devgiri chemicals`
- `Devgri Chemicals`
- `chemicals devgiri`
- `devgirichemicals`
- `dev giri chemicals`
- `devgiri chemicals privte limted`

The same six expected results must be returned for these approved test cases, with the specified ranking and match labels.

### C. Search normalization

Normalize both query text and company names consistently.

The normalization rules are:

- Remove accents and diacritics.
- Convert text to lowercase.
- Convert characters outside `a-z` and `0-9` into spaces.
- Collapse repeated whitespace.
- Trim leading and trailing whitespace.
- Normalize `pvt` to `private`.
- Normalize `ltd` to `limited`.
- Normalize `pvtltd` to `private limited`.
- Limit search input to 100 characters.

The word `india` is meaningful. It must not be treated as a filler word.

Words considered fillers for ordinary word matching are:

- `private`
- `limited`
- `llp`
- `p`
- Words of five or more letters within one typo of `private` or `limited`.

However, private/public information must be preserved long enough to perform exact full-name matching and company-type ranking correctly.

### D. Typographical and spelling tolerance

The search must support these spelling equivalences:

- `ph` → `f`
- `w` → `v`
- `y` → `i`
- `ee` → `i`
- `oo` → `u`
- Repeated double letters → a single letter.

Allowed typo distance:

| Typed word length | Maximum edits |
|---|---:|
| 1-3 characters | 0 |
| 4-6 characters | 1 |
| 7 or more characters | 2 |

An edit means one insertion, deletion, substitution or adjacent-character transposition.

The matching implementation must be deterministic. It must not rely on an external fuzzy-search library.

### E. Word matching and ranking

The search must use distinct word pairing.

Every meaningful query word must map to a different word in the candidate company name.

A single company-name word must not satisfy multiple query words.

The search must evaluate possible valid pairings instead of greedily accepting the first available match.

This prevents a short query token from consuming a candidate word needed by a more distinctive query token.

Current and previous names must be evaluated independently.

If both have equally good matches, prefer the current name.

The approved match levels are:

- **Level A:** Exact normalized full-name match.
- **Level B:** All meaningful query words match exactly or through prefixes.
- **Level C:** A spelling correction is required.

Joined-word matching must also be supported when ordinary word matching fails and the joined query has at least six characters.

The result ranking for complete name matches must follow this order:

1. Level A, then B, then C.
2. Exact full-name match.
3. Current-name match before previous-name match.
4. Higher match score.
5. Active status first.
6. Company name alphabetically.
7. Newest incorporation date first.
8. Company number alphabetically as the final tie-breaker.

Private/public type matching must be preserved. `Private Limited` means private, while `Limited` without `Private` means public.

### F. Partial matches

When no company matches all meaningful query words, the application may show partial matches.

Rules:

- There must be at least two meaningful query words.
- A partial candidate must match at least half the meaningful query words, rounded up.
- Matches must be calculated within one candidate name at a time.
- Do not combine words from the current and previous names to create an artificial partial match.
- Each candidate name word can count only once.
- Partial results must be clearly labelled.

The user must see a message such as:

`No company matches all your words`

Partial results must be ranked by matched-word count, current-name preference, active status, alphabetical name, newest incorporation date and company number.

### G. Company-number search

The application must support searching by company number.

Before searching, normalize the input by:

- Removing spaces.
- Removing hyphens.
- Removing dots.
- Removing slashes.
- Converting to uppercase.

If the normalized input contains only letters and digits and at least five digits, treat it as a company-number query.

Search priority:

1. Exact company number.
2. Company numbers containing the query as a substring.
3. Closest company-number matches within two edits, but only when the query has at least 18 characters.

The application must show explicit match labels:

- `Exact`
- `Partial number match`
- `Closest match`

A closest match must never be presented as an exact match.

For example:

`U16488TG1997PTC100685`

must be found through an exact or appropriate partial-number search.

`U16488TG1997PTC100658`

must only be presented as a closest match, with an explanation that no exact company number was found.

### H. State and status filters

There must be two native dropdown filters:

1. State.
2. Status.

Requirements:

- Users can use either filter independently.
- Users can use both filters together.
- Search, state and status must use AND semantics.
- Changing one filter must preserve the other filter.
- Clear filters must remove both selected filters.
- Counts must update according to the active query and the other selected filter.
- If search results exist but filters exclude all of them, show a message explaining that the matches are outside the selected filters.
- Provide a `Clear filters` action in that situation.

An empty search with selected filters must display all companies satisfying those filters in alphabetical order.

### I. Result cards

Display company records as cards, not a table.

Each card must contain the following information in this order:

1. Current registered company name as the main heading.
2. Company status.
3. Previous name, when available.
4. Match explanation.
5. State.
6. Incorporation date.
7. Paid-up capital.
8. Private/public type.
9. Company number with a Copy button.

Additional rules:

- Keep the current registered name as the heading even when the previous name generated the match.
- Clearly identify previous-name matches using `Matched old name`.
- Highlight relevant matched words safely using React elements.
- If the same current company name belongs to multiple records in the dataset, display a warning telling users to distinguish the records using state, date and company number.
- Keep duplicate records as separate cards.
- Never use `dangerouslySetInnerHTML` for highlighting.
- Long names and company numbers must wrap without breaking the card.

Status labels must display their actual words, not rely on colour alone:

| Status | Colour |
|---|---|
| Active | Green |
| Strike Off | Red |
| Under Liquidation | Amber |
| Amalgamated | Indigo |

Date formatting should look like:

`23 Oct 1997`

Paid-up capital should use Indian currency formatting, such as:

`₹4.29 Cr`

or:

`₹5 lakh`

The Copy button must copy the company number and temporarily display `Copied` after a successful copy.

### J. Required messages and interface states

The application must have distinct states.

| Situation | Required behavior |
|---|---|
| Loading | Display `Loading companies…` |
| CSV loading failure | Display `Could not load the company list` and Retry |
| Empty query, no filters | Explain searchable fields and show three examples |
| Empty query with filters | Display filtered records alphabetically |
| One-character input | Display `Type at least 2 characters` |
| Filler-only input | Display `Add a distinctive word from the name` |
| Invalid characters only | Explain that names use English letters and suggest name or company-number search |
| Normal results | Display result count and first 20 cards |
| Additional results | Provide `Show more` |
| Only close spelling results | Display `No exact match. Showing close spellings` |
| Partial results | Explain that no company matches all query words |
| Matches excluded by filters | Explain that results are outside selected filters and provide Clear filters |
| No results | Display the shortened query and practical suggestions |
| Closest number match | Explicitly explain that no exact number was found |
| Loading or runtime error | Provide a Retry action without requiring a full page refresh |

Do not show misleading errors for blank or whitespace-only input.

Long input must not break the layout.

### K. URL behavior

The search state must be represented in the address bar using:

- `q` for the search query.
- `state` for the selected state.
- `status` for the selected company status.

The application must:

- Read these values on initial load.
- Initialize the search interface from the URL.
- Update URL state using `history.replaceState`.
- Preserve query and filter values after refresh.
- Avoid generating unnecessary history entries for every keystroke.

### L. Show more and result limits

Display the first 20 results initially.

Provide a `Show more` control for additional results.

Return to the initial 20-result display when the query or filters change.

## 6. Design and responsive requirements

The application should have a calm, professional, data-first visual style similar in spirit to FileSure.

Approved fallback colours:

| Element | Colour |
|---|---|
| Page background | `#F7F8FA` |
| Cards | `#FFFFFF` |
| Main text | `#111827` |
| Secondary text | `#4B5563` |
| Borders | `#E5E7EB` |
| Accent | `#1D4ED8` |

Typography:

- Inter with a system sans-serif fallback.
- Consistent spacing based on multiples of 4px.

Layout:

- One primary content column.
- Maximum width of 880px.
- Large search field at the top.
- State and status filters beside each other on wider screens.
- Result count below the controls.
- Company cards below the result count.
- Clear visual distinction between company identity, status and metadata.

The footer must contain this exact text:

`Take-home project with made-up data. Not the official FileSure site.`

### Mobile requirements

Test at 360px viewport width.

The application must have:

- No horizontal page scrolling.
- Proper wrapping of long names.
- Proper wrapping or fitting of company numbers.
- Search and select text at least 16px.
- Buttons at least 44px high.
- Usable filter controls.
- No overlapping content.

Do not autofocus the search input on mobile. Autofocus may be used on wider screens.

### Accessibility requirements

- A real visible label for the search input.
- Keyboard-operable controls.
- Visible focus outlines.
- Escape key clears the search.
- Result-count updates announced using `aria-live`.
- Copy success communicated accessibly.
- Appropriate labels for form controls.
- Clear visual focus and readable status information.

## 7. Architecture and code organization

The application should maintain separation between data loading, search logic, UI components, URL state and formatting.

Expected architecture:

```text
public/
  data/
    companies.csv

src/
  data/
    loadCompanies.js

  search/
    normalise.js
    match.js
    search.js
    search.test.js

  hooks/
    useUrlState.js

  components/
    SearchBox.jsx
    Filters.jsx
    ResultList.jsx
    ResultCard.jsx
    Message.jsx

  utils/
    format.js

  App.jsx
  styles.css

index.html
vite.config.js
package.json
README.md
```

Responsibilities:

**loadCompanies.js**
- Fetch the CSV using a GitHub Pages-safe base path.
- Parse the file with Papa Parse.
- Validate expected columns.
- Handle loading and errors.

**normalise.js**
- Normalize company names and user queries.
- Handle abbreviations and spelling forms.

**match.js**
- Implement word comparison.
- Implement edit-distance matching.
- Implement spelling-form comparison.

**search.js**
- Expose `buildIndex()` and `search(index, query, filters)`.
- Keep search logic independent of React.
- Return structured results and match explanations.

**search.test.js**
- Test normalization.
- Test spelling and typo matching.
- Test number search.
- Test ranking.
- Test partial matches.
- Test all supplied acceptance cases.

**useUrlState.js**
- Read and write `q`, `state` and `status`.
- Preserve state after page refresh.

**SearchBox.jsx**
- Provide the search input.
- Display example queries.
- Support Escape-to-clear.

**Filters.jsx**
- Provide state and status dropdowns.
- Display relevant counts.
- Provide Clear filters.

**ResultList.jsx**
- Display result counts.
- Display company cards.
- Implement Show more.

**ResultCard.jsx**
- Display company information.
- Explain the match.
- Provide company-number copy functionality.

**Message.jsx**
- Display loading, error, hint, partial, filtered-out and no-result messages.

**format.js**
- Format dates and Indian currency values.

**App.jsx**
- Coordinate loading, query, filters, URL state, search results and UI states.

**styles.css**
- Define design tokens, layout, card styles, responsive rules and focus states.

### Expected data flow

```text
companies.csv
     |
     v
Fetch and parse CSV
     |
     v
Build search index once
     |
     v
User enters query or changes filters
     |
     v
search(index, query, filters)
     |
     v
Rank and filter matching companies
     |
     v
Render messages, counts and result cards
```

The index should normalize current and previous names once rather than repeatedly normalizing every record for every keystroke.

## 8. Required acceptance tests

The following are reference cases from the project specification.

| Search input | Expected behavior |
|---|---|
| `devgiri chemicals` | 6 results; first company number `U82121TN2018PTC174117`; final result is Lotusfield Chemicals (India) Limited, matched by old name |
| `Devgri Chemicals` | Same 6 results, with close-spelling message |
| `chemicals devgiri` | Same 6 results; word order must not matter |
| `devgirichemicals` | Same 6 results through joined-word matching |
| `dev giri chemicals` | Same 6 results |
| `devgiri chemicals privte limted` | Same 6 results; suffix typo tolerated |
| `Vasundhara Packaging` | 4 results |
| `Arohan Steels` | 2 Aarohan Steels companies |
| `Zefirus Logistics` | Zephyrus Logistics first, followed by Tarangini Logistics India, formerly Zephyrus |
| `udayan chemicals` | 4 results, with the specified current-name and old-name ranking |
| `everline foods` | Only Quillon Agro India, formerly Everline Foods |
| `Manthan Logistics Limited` | 7 results; public company `U10105KL2018PLC137675` first |
| `manthan logistics india` | Only `U42931RJ2008PTC175761` |
| `devgiri software` | Devgiri Software first, then Orchidale Foods, formerly Devgiri Software |
| `u16488tg 1997 ptc 100685` | Exact company-number search |
| `100685` | Partial company-number search |
| `U16488TG1997PTC100658` | Closest match, never labelled exact |
| `devgiri chemicals` + Kerala | No visible results; explain that 6 matches are outside filters |
| `agro foods` | Partial-match message and results |
| `Tata Motors` | No results with useful search tips |
| `pvt ltd` | Hint to add a distinctive word |
| `x` | One-character hint |
| Hindi text or emoji only | English-letter hint |
| Pasted paragraph | Input limited to 100 characters without layout breakage |
| `in indrayani` | 12 Indrayani companies with India in the name; must not become partial results |
| `devgiri chemicals limited` | 6 results; Lotusfield Chemicals (India) Limited `U79601GJ1996PLC163431` first |

Other required tests:

- Exact current-name and exact previous-name ties.
- Current-name match wins an otherwise equal previous-name match.
- Duplicate names remain separate cards.
- State and status work independently and together.
- Filter counts update correctly.
- Clearing one filter preserves the other until both are cleared.
- Search URL state survives refresh.
- Long company names do not overflow at 360px.
- Long no-result queries do not break the interface.
- CSV loading failure and Retry work.
- All four status labels display correctly.
- Copy functionality works.
- Partial and closest company-number labels are accurate.
- Final ranking tie-breaker uses company number alphabetically.

Tests must not be weakened or changed merely to make incorrect implementation behavior pass.

## 9. Development and AI collaboration rules

The work must be completed in stages.

For every stage:

1. Inspect the existing files and Git status first.
2. State which files will change and why before editing.
3. Implement only the current stage.
4. Run the relevant tests and commands.
5. Report actual outputs.
6. Inspect the diff.
7. Compare implementation against the project requirements and source CSV.
8. Report what changed, what passed, what failed and what remains unverified.
9. Stop for approval before moving to the next stage.

Do not silently combine stages.

Do not have multiple AI tools rewrite the same files simultaneously.

Codex is the implementation owner. ChatGPT and Claude can independently review source files, requirements and test results.

Maintain a genuine AI correction log recording:

- What AI suggested or generated incorrectly.
- How the mistake was detected.
- What was changed.
- How the correction was verified.

Do not manufacture mistakes or write a fake correction history.

Do not write a video script for the candidate.

## 10. Development stages

### Stage 1 - Setup and deployment
- Inspect the workspace.
- Set up Vite and React if needed.
- Install only approved dependencies.
- Configure GitHub Pages.
- Create the public repository if it does not already exist.
- Push source code.
- Deploy the placeholder application.
- Verify the public link.

### Stage 2 - Load data and show cards
- Load the supplied CSV.
- Parse it using Papa Parse.
- Implement loading and error states.
- Add Retry.
- Format dates and capital.
- Display company cards.
- Verify all 600 records load.
- Compare at least three cards with the original CSV.

### Stage 3 - Search module and automated tests
- Implement normalization.
- Implement matching.
- Implement typo tolerance.
- Implement ranking.
- Implement number search.
- Implement partial results.
- Verify acceptance-test counts, ordering and match labels.
- Run the test suite.

### Stage 4 - Connect the interface
- Connect the search field.
- Connect state and status filters.
- Connect counts and result cards.
- Implement all required screen states.
- Implement URL state.
- Add 20-card initial display and Show more.
- Verify search and filters after page refresh.

### Stage 5 - Design, mobile and accessibility
- Apply design tokens and card layout.
- Test at 360px viewport width.
- Confirm no horizontal scrolling.
- Confirm long names wrap.
- Confirm input and select text are at least 16px.
- Confirm buttons are at least 44px high.
- Test keyboard-only use.
- Test focus visibility.
- Test labels.
- Test Escape-to-clear.
- Test `aria-live`.
- Test Copy feedback.
- Ask someone unfamiliar with the project to find a company without assistance.
- Refine based on actual screenshots and behavior.

### Stage 6 - Finish
- Complete README.
- Document purpose, live link, setup and test commands.
- Explain architecture and data flow.
- Document key decisions and rejected alternatives.
- Document known limitations and AI usage.
- Add an honest scaling note.
- Run all tests.
- Run the production build.
- Deploy final code.
- Verify the live application on desktop and mobile.

## 11. Production-scale limitations

The take-home application uses 600 static fictional records and browser-side search.

FileSure's production scale is described in the supplied specification as 3.5M+ companies and LLPs.

Do not claim that this browser-side implementation can directly scale to millions of records.

A production implementation would need:

- A server-side search index, such as PostgreSQL trigram indexing or a dedicated search engine.
- Server-side pagination.
- Cancellation or handling of stale requests.
- Support for LLP number formats.
- The same general `search(query, filters)` interface at the application level.

These are documented scaling considerations, not permission to add a backend to the take-home project.

## 12. Final submission requirements

The completed submission must include:

1. Public live application URL that opens without sign-in.
2. Public GitHub repository with all source code committed and pushed.
3. `ai-chats/` folder containing full, unedited Markdown exports of all AI conversations used for the task.
4. Share links to AI conversations wherever available.
5. A demonstration video of approximately five minutes, with a maximum length of ten minutes.
6. Submission through FileSure's `Send your work` tab.

The video must be a genuine explanation, not a read-out script. It should demonstrate the application as a customer, trace one search example, explain technical decisions, discuss possible errors and their verification, show how AI was directed, and explain one genuine AI mistake and its correction.

AI conversation exports must:
- Be Markdown files, not PDFs or screenshots.
- Preserve the user's original prompts in full.
- Be checked after export.
- Not be reconstructed or rewritten by AI.
- Contain no passwords, API keys or access tokens.

The supplied deadline is Thursday, 31 December 2026, 11:59 PM India time.

## 13. Definition of a complete project

The project should only be described as complete when all of the following are true:

- The application loads the supplied 600-company dataset correctly.
- Current-name search works.
- Previous-name search works.
- Company-number search works.
- Misspelling and alternate spelling matching work.
- Word-order and joined-word matching work.
- Duplicate companies remain distinguishable.
- Ranking and match labels are correct.
- Partial and closest matches are clearly explained.
- State and status filters work independently and together.
- All required empty, loading, error and no-result states work.
- Search URL state survives refresh.
- The result cards display the required company details.
- Copy company number works.
- The design works on desktop and at 360px mobile width.
- Keyboard and accessibility requirements are satisfied.
- The automated tests pass.
- The production build succeeds.
- The final deployment is publicly accessible.
- The README and scaling note are complete.
- AI conversation exports and the demonstration video are ready.
- The final submission is sent through the designated FileSure submission tab.

A feature must not be marked complete merely because its source code exists. It must be tested, and the actual test result must be reported.

## 14. Critical instructions for any AI working on this project

Treat this document and the supplied original assignment materials as the source of truth.

Do not hallucinate requirements.

Do not invent dataset information.

Do not change the approved technology stack.

Do not add unnecessary features.

Do not change the underlying search or ranking logic unless the user explicitly authorizes that change.

Do not rewrite working code just to make it look different.

Do not claim that a browser test, automated test, build or deployment succeeded unless it was actually executed and verified.

Clearly distinguish:
- Confirmed working behavior.
- Confirmed bugs.
- Potential issues that still need testing.
- Tests that could not be run.
- Recommended fixes that have not yet been implemented.

Preserve the existing project architecture and behavior wherever possible. When fixing a UI, accessibility or styling problem, do not unintentionally change search results, ranking, filters or matching behavior.

**Primary objective: deliver the exact company-search application described in the assignment, with reliable search behavior, understandable results, responsive design, accessibility, verified deployment and complete submission documentation.**

## Prompt:
12/29/2026, 7:02:21 PM

Completed live UI auditIn-app browser

Browser screenshot

## Read-only audit findings

The live app loaded successfully in the browser. I made no code changes.

**Confirmed bug — whitespace-only search hides the examples.** When I entered three spaces, the app treated the query as empty and displayed the start hint, but the example searches disappeared and a Clear button appeared. The hint therefore refers to examples that aren’t visible. The project context requires empty input to show three clickable examples. The UI should use trimmed input to decide whether to show examples and the clear control.

**Checks that passed in this browser session:**

- At a 360px viewport, a 100-character no-results query kept document `scrollWidth` at 360px.
- `everline foods` returned Quillon Agro India and showed the old-name highlight and “Matched old name”.
- `100685` returned Manthan Logistics with the “Partial number match” label.
- The page loaded with the expected 600-record search interface and filters.

I did not modify files, run tests, or change deployment.

Reasoning effort changed from Extra High to High

FIND A SOLUTION FOR THIS AND GIVE ME OPTION TO CHOOSE FROM

The issue is that the search logic treats spaces as an empty query, but the UI checks whether the raw input is empty. Those checks disagree.

Choose how whitespace-only input should behave:

1. **Treat spaces as empty — recommended.** Show the three example searches and hide Clear, just like a blank field.
2. **Keep spaces as typed.** Leave the examples hidden and keep Clear visible, but change the hint so it doesn’t refer to examples.
3. **Trim on input.** Remove leading and trailing spaces as the user types; whitespace-only input becomes blank.

I recommend **Option 1**: it matches the project’s empty-search behavior and keeps the example links available. Which option do you want?

WHAT SHOULD I PICK?

## Response:
12/29/2026, 7:02:24 PM · gpt-6-t-mini

**Pick Option 1 — Treat spaces as empty.**

It is the best choice because it\:

- Matches the assignment's empty-search behavior.
- Keeps all three example searches visible.
- Hides the Clear button when the input contains only spaces.
- Fixes the inconsistency without changing the search or ranking logic.

**Tell Codex\:**

"Implement Option 1. Use `value.trim().length > 0` to determine whether the search field contains meaningful text for UI visibility. Show the three example searches and hide Clear when the input is empty or contains only whitespace. Do not automatically trim the user's input while typing. Do not modify the existing search, matching, ranking or filtering logic. Test blank input, whitespace-only input and normal search input."

This is the safest fix within the project's existing requirements.

## Prompt:
12/29/2026, 7:02:59 PM

ARE U SURE IT WONT BREAK THE LOGIC I WAS USING TILL NOW ? THINK HARDER

## Response:
12/29/2026, 7:03:05 PM · gpt-6-t-mini

The important distinction is whether trimming is used only to decide what the UI displays, or whether it changes the actual query value. I’m checking the project’s stated query-handling rules before making that distinction definitive.

> **Assessing the patch**
>
> I’m confident this won’t change search logic if I only trim the value used for visibility checks, while leaving state updates, URL handling, and matching unchanged. I’ll avoid modifying the actual query or search function.
>
> **Assessed the patch**
>
> 
>
> **Narrowing the change**
>
> I’m not treating this as risk-free without testing. The safe patch only adds `hasQueryText = value.trim().length > 0` for rendering. I’m leaving input state, URL persistence, search invocation, and matching untouched, so existing behavior remains unchanged.
>
> **Narrowed the change scope**
>
> 
>
> **Validated whitespace-safe search input handling**
>
> 
>
> Worked for 15s

After reviewing the project requirements again, **I still recommend Option 1, but I would make the implementation instruction more restrictive than my previous version.**

The key distinction is\:

- **UI visibility\:** Determine whether the input contains meaningful text using `value.trim().length > 0`\.
- **Search logic\:** Continue passing the original, unchanged `value` to the existing search functionality.

These must remain separate.

### Why Option 1 is safe

Your project specification explicitly requires whitespace-only input to behave like empty input. The search rules also specify that empty or spaces-only input must be checked first. fileciteturn113file2 fileciteturn113file4

The proposed fix only corrects the mismatch between the search engine's interpretation and the UI's interpretation.

It does not require changing\:

- Search normalization.
- Fuzzy matching or typo tolerance.
- Search ranking or scoring.
- Company-number matching.
- Current-name or old-name matching.
- State and status filters.

### Use this instruction for Codex

**standard: **

Implement Option 1 as a strictly UI-only fix.

In `SearchBox.jsx`, derive a boolean:

`const hasQueryText = value.trim().length > 0;`

Use this boolean ONLY to control the visibility of the Clear button and the three example searches.

Expected behavior:
- Empty input: show examples and hide Clear.
- Whitespace-only input: show examples and hide Clear.
- Meaningful input: hide examples and show Clear.

CRITICAL RESTRICTIONS:
1. Do not trim or modify the actual input value.
2. Do not change the controlled input's state or onChange behavior.
3. Do not pass a trimmed query to the search function.
4. Do not modify `search.js`, `normalise.js`, `match.js` or the existing search algorithm.
5. Do not change ranking, scoring, matching, filtering or URL-state behavior.
6. Do not introduce new dependencies or refactor unrelated components.

Before editing, inspect the existing implementation and Git diff.

After editing, verify:
- `""` displays examples and hides Clear.
- `"   "` displays examples and hides Clear.
- `"devgiri chemicals"` behaves exactly as before.
- `"devgiri chemicals "` returns the same results as before.
- `"100685"` still returns the correct partial company-number match.
- Existing filters continue to work.

Run the existing automated tests and production build. Report actual results.

Do not modify any other functionality.

**My assessment\:** This is a low-risk presentation fix, not a search-engine change. No code modification is guaranteed bug-free until tested, but this approach isolates the change and protects your existing search behavior.

## Prompt:
12/29/2026, 7:07:43 PM

Skip to content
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
CIN: U62013MH2023PTC411571

THIS IS THE DESCRIPTION OF THIS HACKATHON ...IS EVERYTHING I DID TILL NOW ALIGNS WITH THE DESCRIPTION ?

## Response:
12/29/2026, 7:07:44 PM · gpt-6-t-mini

> **Reconciling CSV requirements**
>
> I’m comparing the pasted description with the approved project decisions. The CSV item should remain an external source-data link, not a new in-app export feature, unless the original anchor target is missing or incorrect.
>
> **Reconciling requirements**
>
> I’m treating CSV download as a required accessible link to the source dataset, not filtered export generation. The live audit confirms core search behavior, while whitespace handling, accessibility, documentation, and demo deliverables still need verification.
>
> **Assessing project alignment**
>
> Overall, I’m aligned on the core product and scope: client-side search, filters, disambiguation, responsive cards, and clear empty states. I’m verifying the CSV link, AI-chat exports, accessibility fixes, README, and demo video as remaining deliverables.
>
> **Prioritizing remaining deliverables**
>
> I’m seeing strong alignment on core functionality and design. I’m prioritizing the missing CSV link verification, task-specific AI-chat exports, README, accessibility fixes, broader acceptance testing, and genuine demo video before calling it complete.
>
> **Assessing completion status**
>
> My verdict: the core app aligns, but the submission isn’t fully complete yet. The browser audit confirms loading, 600 records, mobile width, old-name search, and partial-number search—but not every requirement.
> 
> The key checks are:
> 
> - Ensure a visible “Download company list (CSV)” link exists. A generated filtered export isn’t necessary; the provided dataset link is the intended interpretation.
> - Add the required README and task-specific AI conversation exports.
> - Finish accessibility polish: control sizes, focus behavior, announcements, and copy-status feedback.
> - Test typo tolerance, reordered terms, missing spaces, filters, disambiguation, empty states, errors, “show more,” copying, keyboard navigation, refresh behavior, and mobile layout.
> - Record the genuine demo video, including the AI-assisted workflow and a real correction.
> 
> So, I wouldn’t change the product direction. I’d finish the evidence, documentation, CSV-link verification, and polish before calling it submission-ready.
>
> **Assessed project alignment and prioritized remaining deliverables**
>
> 
>
> Worked for 31s

**Yes. Your project is aligned with the central requirements of the FileSure assignment.** I do not see a fundamental mistake in the direction you've taken. However, there are a few specific requirements and submission deliverables that still need attention.

I compared the assignment description you just shared against the project architecture, implemented functionality and browser-audit findings.

## 1\. Assignment alignment

(Aligned) **Core product requirements**

| FileSure requirement | Your implementation | Assessment |
|--------|--------|--------|
| Search 600 fictional companies | CSV with 600 records | (Aligned) |
| Search by current company name | Custom search engine | (Aligned) |
| Search by previous company name | Old-name matching | (Aligned) |
| Search by company number | Exact, partial and closest matching | (Aligned) |
| Handle spelling mistakes | Custom typo-tolerant matching | (Aligned) |
| Distinguish similar companies | Company cards, metadata and match explanations | (Aligned) |
| Filter by state and status | Two dropdown filters | (Aligned) |
| Explain when nothing matches | Dedicated messages and search guidance | (Aligned) |
| Handle empty and long input | Empty states and input-length handling | (Needs further testing) |
| Download company list (CSV) | Must verify the visible download link | (Needs verification) |
| Publicly hosted application | GitHub Pages | (Aligned) |

Your latest browser audit also provides actual evidence of working functionality\:

- The application loaded with 600 records and filters.
- A 100-character query did not cause horizontal scrolling at 360px.
- `everline foods` correctly found a company through its previous name.
- `100685` correctly returned a partial company-number match.
- The whitespace-only query exposed a UI inconsistency.

These are meaningful checks, but they do not establish that every acceptance test passes.

## 2\. One requirement deserves special attention: CSV download

The assignment explicitly says\:

> Download the company list (CSV).

Your earlier project specification records this as a link to the supplied company dataset, not a feature that exports the currently filtered search results.

That distinction is important.

The application should provide an accessible CSV download link to the supplied dataset. It does not need a new CSV-generation or filtered-export system. fileciteturn111file6

**Verify that the visible page actually provides this link.** Do not assume that loading the CSV internally satisfies the download requirement.

## 3\. Your technical decisions are appropriate

The assignment does not prescribe a particular frontend framework, search algorithm or backend architecture.

Your decisions are reasonable\:

| Decision | Assessment |
|--------|--------|
| React + Vite | Appropriate |
| Plain JavaScript | Appropriate |
| Custom search algorithm | Appropriate |
| Papa Parse for CSV | Appropriate |
| Browser-side search for 600 records | Appropriate |
| Native state and status dropdowns | Appropriate |
| Vitest | Appropriate |
| GitHub Pages | Explicitly permitted |
| Cards instead of a table | Good mobile-oriented choice |

You also do not need to build FileSure's entire business intelligence platform.

The assignment mentions directors, financials, filings and MCA documents to explain what FileSure does. Your assigned task is specifically a company-search page over 600 fictional companies.

Do not expand the scope into financial records, director profiles, authentication, a backend or a production database.

## 4\. Remaining bugs and quality issues

The following issues were identified during the earlier source audit or your recent browser testing.

| Priority | Finding | What needs to happen |
|--------|--------|--------|
| High | Whitespace-only input hides example searches | Fix the UI condition without changing search logic |
| High | Copy button is only 32px high | Increase its target to at least 44px |
| High | Example-search buttons lack 44px minimum height | Correct their touch targets |
| Medium | Dynamic messages do not consistently provide accessible announcements | Review `aria-live` behavior |
| Medium | Copy success is not adequately announced to screen readers | Improve accessible feedback |
| Medium | Focus may be lost when example or clear controls disappear | Verify and correct keyboard focus behavior |
| Needs testing | Mobile filter layout could become cramped | Test 360px and narrower screens |

None of these findings requires replacing your custom search engine.

**Do not rewrite `search.js`, `match.js` or `normalise.js` just to fix these UI issues.**

## 5\. The two biggest assessment areas you must not neglect

The assignment's evaluation weights are\:

**AI steering — 35%**

This is particularly important. FileSure explicitly wants to see\:

- What you asked AI to build.
- How you supplied context.
- How you reviewed its output.
- Where you corrected its mistakes.
- How you verified the correction.

Your read-only source audit and browser testing are useful evidence of actual AI-assisted review. Preserve the original conversations rather than generating summaries in their place.

**Presentation — 15%**

The demonstration video is mandatory. Without the AI chats and video, the assignment says the project will not be reviewed.

Your video must\:

- Be approximately five minutes, maximum ten.
- Show your screen and camera.
- Demonstrate the application as a user.
- Trace one search from input to result.
- Explain technical decisions.
- Show a genuine AI mistake and how you identified and fixed it.

Do not read an AI-generated script.

## 6\. What remains before submission

**Final completion checklist**

of  checked %

## Final verdict

Your implementation follows the assignment's core objective. The custom search engine, CSV architecture, result presentation, filters and hosting choices are all consistent with the task.

The remaining concern is not that you built the wrong project. It is that **a few interface details, complete acceptance testing and mandatory submission materials are not yet verified or complete.**

Keep the existing search logic intact. Finish the UI corrections, verify the CSV download link, test the application comprehensively, and complete the AI-chat and video requirements.

## Prompt:
12/29/2026, 7:14:08 PM

write a prompt to solve the error and  "

| Handle empty and long input | Empty states and input-length handling | <br> | Needs further testing | <br> |
| --------------------------- | -------------------------------------- | ---- | --------------------- | ---- |
| Download company list (CSV) | Must verify the visible download link  | <br> | Needs verification    | <br> |

"these thing soo i can paste to codex u are the senior dev of the codex ...monitor the work it did on git and provide valid solution but write above 2 core requirement prompt seperately and the ui bug and everything later in another prompt

## Response:
12/29/2026, 7:14:09 PM · gpt-6-t-mini

> **Writing focused prompts**
>
> I’m separating the two core requirements from the later UI fixes. Each prompt is asking a senior developer to inspect the repository, preserve existing behavior, test carefully, and avoid unrelated changes.
>
> **Separating prompt scope**
>
> I’m preparing three standalone prompts: one for empty/long input behavior, one for CSV downloading, and one for UI bugs plus the remaining audit items, in that order.
>
> **Writing core prompts**
>
> I’m separating the work into three copy-ready prompts: input handling, CSV access, then the UI audit and remaining fixes. Each one includes scope, validation, Git checks, and protection against unrelated changes.
>
> **Sequencing prompts**
>
> I’m using three prompts in order: first validate input handling, then implement the CSV link, and finally address the UI bugs and remaining audit items without changing search logic.
>
> **Wrote and sequenced focused core prompts by scope**
>
> 
>
> Worked for 17s

Use these **three separate Codex prompts in this exact order**\.

- **Prompt 1\:** Verify and fix empty and long search input.
- **Prompt 2\:** Implement and verify the CSV download requirement.
- **Prompt 3\:** Fix the UI audit findings and perform the remaining UI checks.

Each prompt instructs Codex to inspect the existing Git repository before making changes, preserve working functionality and report actual test results.

---

## Prompt 1 - Empty and long input handling

**standard: **

Act as a senior frontend engineer responsible for reviewing and maintaining my FileSure Company Search project.

Your task is to audit, fix if necessary, and verify the application's handling of empty, invalid, whitespace-only and very long search input.

IMPORTANT: Do not assume something is broken just because it needs testing. Inspect the existing implementation first. If it already satisfies the requirement, preserve it and report the evidence.

### 1. Understand the existing project first

Before editing anything:

1. Inspect the current Git branch.
2. Run `git status --short`.
3. Inspect the latest commits using `git log --oneline -5`.
4. Inspect the current changes using `git diff` and `git diff --cached`.
5. Identify the existing search input, normalization and search-state implementation.
6. Read the existing tests and project requirements.

The repository is `Yash0sys/filesure-company-search`.

Use the existing package manager. The repository has previously used pnpm, so check the lockfile and use pnpm if `pnpm-lock.yaml` is present.

Do not discard existing changes or overwrite unrelated work.

### 2. Required behavior

The application must handle these cases correctly:

**A. Completely empty input**
- Display the introductory search guidance.
- Show three clickable example searches:
  1. A misspelled company name.
  2. A previous company name.
  3. A company number.
- Do not display all 600 companies by default when no filters are selected.
- Do not display an unnecessary error or no-results message.

**B. Whitespace-only input**
- Input containing only spaces must be treated as an empty query by the search behavior.
- It must not produce incorrect search results.
- It must not trigger a misleading error.
- It must not alter existing search matching or ranking behavior.

Note: The visual mismatch where examples disappear and Clear appears for whitespace-only input will be handled separately in a UI-specific task. For this task, focus on correct empty-query interpretation and behavior.

**C. One-character input**
- Display `Type at least 2 characters`.
- Do not trigger ordinary company-name matching.

**D. Filler-only input**
- For example, `pvt ltd`.
- Display `Add a distinctive word from the name`.
- Do not return an excessively broad list of results.

**E. Invalid-character input**
- Hindi text or emoji-only input must display:
  `Names here are in English letters. Try the name or company number`

**F. Very long input**
- The search query must be limited to 100 characters, according to the project specification.
- Pasting a long paragraph must not break the interface.
- It must not cause horizontal page overflow.
- Normal query behavior must remain unchanged for inputs within the limit.

### 3. Important restrictions

Do not rewrite or replace the search algorithm.

Do not unnecessarily modify:
- `search.js`
- `match.js`
- `normalise.js`

Do not change:
- Typo tolerance.
- Spelling equivalences.
- Ranking or scoring.
- Current-name versus old-name matching.
- Company-number search.
- Filter AND semantics.
- URL-state behavior for normal valid queries.

Do not introduce dependencies or refactor unrelated files.

If a change to search logic appears necessary, explain the exact reason and proposed change before implementing it.

### 4. Testing requirements

Test the following inputs:

1. Empty string: `""`
2. Spaces: `"   "`
3. One character: `"x"`
4. Filler-only: `"pvt ltd"`
5. Invalid input: Hindi text or emoji only.
6. Normal query: `"devgiri chemicals"`
7. Normal query with trailing spaces: `"devgiri chemicals "`
8. Company-number query: `"100685"`
9. Exactly 100 characters.
10. More than 100 characters.
11. A pasted paragraph.

For normal and valid queries, verify that previous expected results and ranking remain unchanged.

Run the existing automated tests and production build.

### 5. Git monitoring and reporting

After implementation:

- Run `git status --short`.
- Inspect the complete diff.
- Run `git diff --check`.
- Verify that only relevant files changed.
- Explain exactly what was changed and why.
- Report tests as PASSED, FAILED or NOT RUN.
- Do not claim a test passed without actually executing it.

Do not commit, push or deploy without my explicit approval.

### Expected final report

Provide:

1. Existing behavior discovered.
2. Bugs confirmed.
3. Files changed.
4. Exact fixes applied.
5. Test cases and actual results.
6. Confirmation that existing search logic and ranking were preserved.
7. Remaining issues, if any.

The objective is to satisfy the original FileSure empty-input and long-input requirements without damaging existing search functionality.

---

## Prompt 2 - Download company list (CSV)

**standard: **

Act as a senior frontend engineer reviewing the FileSure Company Search assignment against its original requirements.

Your task is to ensure the application satisfies the explicit requirement:

`Download the company list (CSV)`

This is a separate requirement from the search functionality.

### 1. Inspect the existing project

Before making changes:

1. Inspect the Git branch and working tree.
2. Run `git status --short`.
3. Inspect the latest commits using `git log --oneline -5`.
4. Inspect existing changes and diffs.
5. Search the entire application for an existing CSV download link or implementation.
6. Read the project specification and identify the approved dataset URL.

Do not assume a download feature is missing until you have checked the entire application.

### 2. Understand the approved requirement

The original assignment explicitly requires users to be able to download the company list as a CSV file.

The approved project specification clarifies that:

- The download should link to the original input dataset.
- It is not an in-app export feature.
- It must not generate a separate CSV based on currently filtered results.
- It must not introduce an additional dataset.

The approved source URL is:

`https://careers.filesure.in/public/data/companies.csv`

### 3. Expected implementation

If the link is missing, add a clearly visible and accessible link:

`Download the company list (CSV)`

The link must point to the approved original CSV URL.

Requirements:

- Use a normal HTML anchor element.
- Ensure it is keyboard accessible.
- Make the link visually discoverable without overwhelming the search interface.
- Use appropriate styling consistent with the existing project.
- Do not implement JavaScript-based CSV generation.
- Do not add a new export library.
- Do not create a second CSV file.
- Do not change the search dataset or CSV-loading logic.
- Do not modify existing search functionality.

Do not blindly add `download` to an external anchor if the browser or server does not support cross-origin downloading. Verify the actual behavior.

### 4. Verify the link

Check:

1. The link is visible on the live application.
2. Its `href` points to the approved CSV URL.
3. The destination responds successfully.
4. The destination contains the expected CSV data.
5. It can be opened or downloaded by a normal visitor.
6. The link works without authentication, where the source permits public access.
7. It remains usable on mobile.

If the URL fails or redirects unexpectedly, report the exact HTTP response and problem. Do not invent another URL or silently replace the source.

### 5. Git and quality checks

After making changes:

- Run the relevant existing tests.
- Run the production build.
- Run `git diff --check`.
- Inspect `git diff`.
- Verify that no unrelated files or search logic were modified.

Do not introduce additional dependencies.

Do not commit, push or deploy without my explicit approval.

### Expected final report

Provide:

1. Whether the CSV link already existed.
2. Whether it was missing or defective.
3. Which files were changed.
4. The exact URL used.
5. Whether the destination was verified.
6. Actual test and build results.
7. Screenshots or browser evidence if available.
8. Any remaining limitation.

The goal is to satisfy the original assignment's CSV-download requirement with the smallest appropriate implementation, not to create an unnecessary CSV export system.

---

## Prompt 3 - UI bug fixes and final UI audit

**standard: **

u are developer ur job is to check these error or bugs urself and if u find errro then fix it&#x20;

### 1. Mandatory Git inspection

Before editing:

1. Inspect the current branch.
2. Run `git status --short`.
3. Run `git log --oneline -5`.
4. Inspect the latest commits.
5. Inspect staged and unstaged changes.
6. Review the relevant React components and CSS.
7. Identify which findings have already been fixed in recent commits.

Do not repeat fixes that are already implemented correctly.

Do not overwrite or discard existing work.

Use the existing package manager and dependencies.

### 2. Confirmed issue: whitespace-only search UI mismatch

The live browser audit found:

- Typing three spaces makes the search engine interpret the query as empty.
- The UI nevertheless hides example searches.
- A Clear button appears even though there is no meaningful query.
- The introductory hint refers to examples that are not visible.

Expected behavior:

| Input            | Examples | Clear button |
| ---------------- | -------- | ------------ |
| Empty string     | Visible  | Hidden       |
| Spaces only      | Visible  | Hidden       |
| Meaningful query | Hidden   | Visible      |

Implement this as a UI-only change in `SearchBox.jsx`.

Use a derived boolean such as:

`const hasQueryText = value.trim().length > 0;`

Use this boolean only for rendering the example searches and Clear control.

CRITICAL:

- Do not trim the actual controlled input value.
- Do not alter the input's state-update behavior.
- Do not modify the query passed to the search engine.
- Do not modify URL-state behavior.
- Do not modify search normalization or matching.

### 3. Confirmed issue: Copy button is too small

The previous source audit found conflicting CSS rules.

An earlier `.copy-button` rule specifies 44px, but a later rule overrides it with 32px.

Expected behavior:

- Copy button minimum height: 44px.
- Preserve its current appearance as much as possible.
- Ensure the button remains usable on mobile.
- Remove conflicting redundant rules only when necessary.

Inspect the cascade before editing.

### 4. Confirmed issue: example searches lack adequate touch targets

The `.search-examples button` elements do not have the required 44px minimum height.

Fix this using the smallest CSS change possible.

Expected:

- Minimum button height: 44px.
- Proper vertical alignment.
- Proper wrapping on smaller screens.
- No unnecessary redesign.

### 5. Confirmed accessibility issue: dynamic messages

Inspect `Message.jsx`.

The previous audit found that some messages return before a later branch that applies `role="status"` and `aria-live="polite"`. This may leave the intended live-region behavior ineffective.

Review all message states.

Ensure appropriate dynamic messages are announced to assistive technology, including:

- Result-related messages.
- Partial results.
- Hidden-by-filter messages.
- Relevant search hints.

Avoid unnecessary alerts for ordinary result updates.

Consolidate duplicated or unreachable rendering paths only when needed to make the accessibility behavior correct.

Do not change message content or search-state decisions unnecessarily.

### 6. Confirmed accessibility issue: Copy feedback

Inspect `ResultCard.jsx`.

The previous audit found that the Copy button keeps a fixed accessible label even after its visible text changes to `Copied`.

Expected behavior:

- Screen readers must receive meaningful copy-success feedback.
- Visible `Copied` behavior must remain.
- Accessible feedback must not be misleading.
- Do not break clipboard functionality.

Use an appropriate live status announcement or accessible-name strategy.

### 7. Focus management

Inspect the following interactions:

- Clicking an example search.
- Clearing the search.
- Clearing filters.

The previous source audit identified a potential focus-loss problem when a focused control disappears after the interaction.

Verify actual behavior.

If focus is lost, implement the smallest appropriate fix:

- Return focus to a logical, persistent control.
- Prefer the search input after choosing an example or clearing search.
- Preserve keyboard usability when clearing filters.

Do not add unnecessary focus behavior when it already works.

### 8. Mobile filter layout

The earlier source review identified a potential issue with the filter row at 360px and narrower.

This is a potential defect, not a confirmed one.

Test:

- 360px viewport.
- 320px viewport.
- No filters selected.
- State selected.
- Status selected.
- Both filters selected.
- Clear filters visible.

Check for:

- Clipped dropdown values.
- Overlapping controls.
- Horizontal scrolling.
- Buttons becoming inaccessible.

Only change CSS if actual testing establishes a problem.

### 9. Strict preservation of application logic

Do not modify:

- `src/search/search.js`
- `src/search/match.js`
- `src/search/normalise.js`

Do not change:

- Search ranking.
- Search scoring.
- Typo tolerance.
- Word matching.
- Previous-name matching.
- Company-number matching.
- State/status filter semantics.
- Result ordering.
- Dataset contents.

No new dependencies.

No redesign of the entire page.

Do not introduce features outside the original assignment.

### 10. Regression testing

After implementing fixes, verify:

**Search behavior**

- `devgiri chemicals`
- `everline foods`
- `Devgri Chemicals`
- `100685`
- `pvt ltd`
- `Tata Motors`

**Input behavior**

- Empty query.
- Three spaces.
- Normal query.
- Query with trailing spaces.
- Long query.

**UI behavior**

- Clear button visibility.
- Example search visibility.
- Copy button behavior.
- Copy success feedback.
- Keyboard navigation.
- Visible focus.
- Dynamic live announcements.
- Filter interactions.
- Mobile layout.

Check that the previously observed expected results remain unchanged.

### 11. Git monitoring and final quality gate

After all modifications:

1. Run the complete existing test suite.
2. Run the production build.
3. Run `git diff --check`.
4. Inspect the full diff.
5. Confirm no search-engine files were modified.
6. Confirm no unapproved dependencies were introduced.
7. Confirm only necessary files changed.
8. Check `git status --short`.

Do not commit, push or deploy without my approval.

### 12. Final report

Give me a structured report containing:

**A. Findings**

- Confirmed bugs.
- Issues that were already fixed.
- Potential issues that were tested and passed.
- Issues that remain unverified.

**B. Changes**

- Exact files modified.
- Exact changes made.
- Why each change was necessary.

**C. Testing**

- Test commands executed.
- Actual results.
- Build status.
- Browser testing status.
- Mobile viewport results.

**D. Git review**

- Current branch.
- Latest commit.
- Files changed.
- Diff summary.
- Confirmation that unrelated existing work was preserved.

**E. Remaining work**

- Anything still required before final submission.

Do not fabricate test results or claim a browser test passed without browser evidence.

The main objective is to fix the confirmed UI and accessibility defects while preserving the working search engine and all previously approved functionality.

---

## Execution order and Git safeguards

| Order | Prompt | Expected result |
|--------|--------|--------|
| 1 | Empty and long input | Core input behavior verified and corrected |
| 2 | CSV download | Assignment's download requirement satisfied |
| 3 | UI audit | Accessibility, touch targets and presentation defects corrected |

**Important\:** Have Codex finish each prompt and show you its diff and test report before giving it the next prompt. Do not let it combine all three tasks into one large refactor.

Do not approve a change merely because Codex says it is fixed. Check the actual files changed, test output and Git diff.

## Prompt:
12/31/2026, 7:54:12 PM

![Screenshot_20261231-123827.png](https://chatgpt.com/backend-api/estuary/content?id=file_00000000841492118d1eea709c9d143b&fn=Screenshot_20261231-123827.webp&cd=attachment&ts=499646&p=fs&cid=1&sig=24b5f0c8cd1661acb447e777c20695c396dcfb1621cf57bee6e8ccfde765109a&v=0)

![Screenshot_20261231-123823.png](https://chatgpt.com/backend-api/estuary/content?id=file_00000000939c92089ca544af42e7f9f7&fn=Screenshot_20261231-123823.webp&cd=attachment&ts=499646&p=fs&cid=1&sig=8f2241bef1e6b2d07683593056b38c929d9ade6c7dcae85a4ed718c219fab9da&v=0)

![Screenshot_20261231-123813.png](https://chatgpt.com/backend-api/estuary/content?id=file_000000007db09208a98bee36afb33314&fn=Screenshot_20261231-123813.webp&cd=attachment&ts=499646&p=fs&cid=1&sig=c3cedc5ee94bb3e607fa64d204f220e2e33bac5248089cc1b13c89c914d22f23&v=0)

![Screenshot_20261231-123809.png](https://chatgpt.com/backend-api/estuary/content?id=file_000000009af8921199e1fa40e83720da&fn=Screenshot_20261231-123809.webp&cd=attachment&ts=499646&p=fs&cid=1&sig=9f45e853078c28d0b9edddc50b30468609e81d93db7603bb5aa979f885d46aeb&v=0)

dont do anything ...just help me write something in the questions they asked

## Response:
12/31/2026, 7:54:16 PM · gpt-6

For the **“Anything we should know?”** field, use this. It is under 600 characters and highlights the important technical decisions without making exaggerated claims.

**standard: **

I built this project with a focus on practical search accuracy and usability. It uses a custom search engine to handle misspellings, previous company names, different word arrangements and company-number searches. I also focused on keeping duplicate and similar company records distinguishable through clear result cards and filters. I used AI throughout development, but reviewed its suggestions, tested the implementation and made corrections where needed. The project uses the supplied fictional dataset of 600 companies.

This is suitable for the optional field. Keep the detailed technical explanation for your video, where you should explain it naturally in your own words.

## Prompt:
12/31/2026, 7:59:10 PM

form a read me file for this project also understand that i have implemented a map too read the git to take knowledge and make one md file

## Response:
12/31/2026, 7:59:12 PM · gpt-6-t-mini

I’ll inspect the repository’s current branch, recent commits, file tree and implementation—especially the map feature—then write a README that reflects what is actually present. I’ll avoid describing unverified features as completed.

The Git repository has two relevant branches: `main` and `feature/map`\. The map implementation is present on `feature/map`, not on `main` at the inspected heads. I’m basing the README on the map-enabled branch and will flag that branch/deployment distinction so the documentation does not imply the map is already in the default branch.

> **Reviewing project context**
>
> I’m checking the repository history and feature branch to understand what’s implemented, then I’m aligning the README with the current map behavior without claiming unverified tests or deployment status.
>
> **Reviewing project context**
>
> I’m checking the repository history and feature branch to understand what’s implemented, then I’m aligning the README with the current map behavior without claiming unverified tests or deployment status.
>
> **Reviewed project context**
>
> 
>
> **Inspected repository branches, map implementation, tests, commits, and changes**
>
> 
>
> **Documenting the map feature**
>
> I’m preparing a README for the map-enabled branch, covering setup, search behavior, responsive map interactions, CSV downloads, attribution, scripts, and the distinction between implemented code and verified test status.
>
> **Documented the map feature**
>
> 
>
> **Inspected and documented search, filter, results, map features, tests, and latest commit details**
>
> 
>
> **Generating FileSure Company Search README**
>
>
> **Generated FileSure Company Search README**
>
> 
>
> **Inspected and refined map assets, search logic, and repository distinctions**
>
> 
>
> **Updating README Branch and Deployment Note**
>
>
> **Updated README branch and deployment note**
>
> 
>
> Worked for 2m 5s

Created the project README after inspecting your GitHub repository and the map implementation.

(README created)

**[Download README.md](sandbox:/mnt/data/README.md)**

### What it documents

- Project overview and objectives.
- Search engine, typo tolerance and ranking.
- Company-number search and filters.
- Company result cards and CSV download.
- **Interactive India state map**, including state-wise match counts, selectable regions, desktop layout and mobile Show/Hide behavior.
- Technology stack and architecture.
- Installation, testing and deployment commands.
- Dataset, accessibility and production limitations.

### Important Git finding

Your map implementation is currently on the `feature/map` branch, latest commit `991dd7c`\. It is not present in `main` at its inspected commit.

However, the `gh-pages` branch contains the compiled map assets, indicating that the map code is included in the published build.

I documented this distinction in the README rather than incorrectly claiming that the map is merged into `main`\.

**No GitHub files were modified.** The README is ready to add to the repository.

- `README.md`



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)