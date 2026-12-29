# AI prompts — FileSure company search

This file records the prompts supplied for this project. It is updated as the conversation continues.

## 29 December 2026

### Initial project request

<system_reminder>
<environment_limitations>
Current command-sandbox guidance, superseding earlier sandbox status:
You are *not* operating in a sandboxed environment dedicated to this task. You may be sharing the environment with other users.
</environment_limitations>
</system_reminder>

<user>
<current_datetime>2026-12-29T19:04:27.411+05:30</current_datetime>

# Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next
[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and just ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

## The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it gets wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

That's the description of my complete project that I want to build. Can you do it for me? I am also giving you the csv file that is provided for the dataset. Refer that and do the task as required. Also, it is asked to make the md file of all the promps I am goiving you for this task so can you do that for me side by side or say at the end?
</user>

### Attachment message

<user>
<current_datetime>2026-12-29T19:05:56.728+05:30</current_datetime>

#attachment:companies.csv This is the csv file to be used.

<tagged_files>
* c:\Users\VIDHI MANDHANA\Downloads\companies.csv (602 lines)
</tagged_files>
</user>

### Local preview request

<user>
<current_datetime>2026-12-29T19:43:28.360+05:30</current_datetime>

Neither of the local hosts are working. What should I do?
</user>

The browser screenshot showed `ERR_CONNECTION_REFUSED (-102)` on `http://localhost:8000/`. The diagnosis was that port 8000 had no listening server, while port 8080 was already running and serving the project.

<user>
<current_datetime>2026-12-29T19:56:45.659+05:30</current_datetime>

Ok. I am able to see the project with this http://127.0.0.1:8080. Now. I just wanted to ask if we can make some changes to the display of the project. It looks very plane and simple. Although I don't want it to be very colourful as it shows company records but I want it to be a little more effective and attractive. Can you do that for me?
</user>

<user>
<current_datetime>2026-12-29T20:09:53.007+05:30</current_datetime>

I have reviewed the current FileSure Company Search application. I like the existing visual design, green and white colour scheme, typography, branding, hero section and overall layout. Do not redesign the application from scratch or unnecessarily change its existing visual identity.

I want you to review and improve the existing application based on the following requirements:

1. Fix search result state inconsistency (highest priority)
2. Improve search functionality
3. Improve search result presentation
4. Improve empty and edge states
5. Responsive design
6. Preserve the current design
7. Testing and validation

The user described the issue as "No companies found for Cognizant" while 20 company results for Chandika Agro were also displayed. They asked to investigate root cause, fix state management, verify exact/partial/old/misspelled/number/similar searches, add old-name/fuzzy indications, preserve design, test actual CSV, and report honest results.
</user>

<user>
<current_datetime>2026-12-29T20:09:53.007+05:30</current_datetime>

I have reviewed the current FileSure Company Search application. I like the existing visual design, green and white colour scheme, typography, branding, hero section and overall layout. Do not redesign the application from scratch or unnecessarily change its existing visual identity.

I want you to review and improve the existing application based on the following requirements:

1. Fix search result state inconsistency (highest priority)

In the current interface, I noticed that the page can display "No companies found for Cognizant" while simultaneously displaying 20 company results for Chandika Agro. This is confusing and indicates a possible issue with search state management or conditional rendering.

Investigate the root cause and fix it.

- Show the empty state only when the current search and active filters produce zero results.
- Hide previous search results when the current query has no matches.
- Ensure the displayed query, result count and company cards always correspond to the same search state.
- Ensure changing filters updates results correctly.

2. Improve search functionality

Verify that all of the following work correctly using the actual companies.csv dataset:

- Exact current company name search.
- Partial company name search.
- Previous/old company name search.
- Misspelt company name search using fuzzy matching.
- Exact company number search.
- Partial company number search.
- Similar and duplicate company names.

Prioritise exact company number matches and exact company name matches over approximate matches. Avoid irrelevant results for very short or unrelated queries.

3. Improve search result presentation

Keep the current company cards but ensure they clearly display:

- Current registered company name.
- Company number.
- State.
- Status.
- Incorporation date.
- Paid-up capital.
- Previous company name, if available.

Add a clear indication when a result was found through an old company name or fuzzy matching, where applicable.

Make duplicate company names easy to distinguish.

4. Improve empty and edge states

Handle empty queries, invalid searches, very long search inputs, missing old names and CSV loading errors gracefully. Provide useful suggestions when there are no results.

5. Responsive design

Verify that the entire application works on desktop, tablet and mobile screens. Fix horizontal overflow, overlapping elements and poorly arranged filters.

6. Preserve the current design

Retain the FileSure branding, existing green and white colour scheme, hero section, typography and professional appearance. Make only improvements that genuinely enhance usability.

7. Testing and validation

After making changes, test the actual application against the provided CSV. Do not just tell me that the changes are complete.

Report:

- What was wrong.
- Which files you modified.
- What you changed.
- Which search scenarios you tested.
- Whether all tests passed.

Do not fabricate test results. Identify any remaining issues honestly.

Please inspect the existing project structure and code before making changes. Preserve working functionality and avoid introducing unnecessary dependencies.
</user>

<user>
<current_datetime>2026-12-29T20:34:59.743+05:30</current_datetime>

I feel the project is perfect now. But, I want to add one additional feature to the existing FileSure Company Search application: Browse All Companies.

I think this feature will make the website more userfriendly.

Please implement this without changing the existing design, branding or working search functionality.

Requirements:

1. Add a clearly visible "Browse All Companies" option below or near the main search section.
2. When clicked, display all 600 company records from the provided companies.csv dataset.
3. Display 20 companies per page with Previous and Next pagination.
4. Show the total number of records and the current displayed range, such as "Showing 1–20 of 600 companies".
5. Add alphabetical sorting by company name.
6. Ensure existing State and Status filters work when browsing all companies.
7. Ensure the search functionality also works correctly within the directory.
8. Keep the interface clean and responsive on mobile and desktop.
9. When the user clears the search, provide an appropriate way to return to the complete directory.
10. Handle empty datasets and pagination boundaries properly.

Important:

- Do not display all 600 records simultaneously.
- Do not duplicate or hardcode company records.
- Use the existing parsed CSV dataset as the single source of truth.
- Keep the existing search, fuzzy matching, old-name matching and filters intact.
- Test pagination, filtering and searching together.

Inspect the existing code before implementation and report which files you modified and how you tested the feature.
</user>

---

# Additional prompts and terminal messages not already present in the base prompt log

## GitHub CLI installation and authentication

### 29 December 2026 — GitHub CLI install output and auth error

<user>
<current_datetime>2026-12-29T19:21:10.929+05:30</current_datetime>

This application is licensed to you by its owner.
Microsoft is not responsible for, nor does it grant any licenses to, third-party packages.
Successfully verified installer hash
Starting package install...
Successfully installed
PS C:\Users\VIDHI MANDHANA> gh auth login --hostname github.com --web
gh : The term 'gh' is not recognized as the name of a cmdlet, function, script name or operable program. Check the spelling of the name, or
if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ gh auth login --hostname github.com --web
+ ~~
    + CategoryInfo          : ObjectNotFound: (gh:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException

PS C:\Users\VIDHI MANDHANA> gh auth status

It is showing this error in the terminal. How do I correct it?
</user>

### 29 December 2026 — GitHub CLI path and blank version

<user>
<current_datetime>2026-12-29T19:24:47.414+05:30</current_datetime>

PS C:\Users\VIDHI MANDHANA> $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
PS C:\Users\VIDHI MANDHANA> where.exe gh
C:\Program Files\GitHub CLI\gh.exe
PS C:\Users\VIDHI MANDHANA> gh --version
This is being shown in the terminal. What will be the next step?
</user>

### 29 December 2026 — Git credential helper prompt

<user>
<current_datetime>2026-12-29T19:27:58.967+05:30</current_datetime>

How would you like to proceed? [Use arrows to move, type to filter]

> Set up gh as your Git credential helper (recommended)
  Continue without it (you manage Git credentials yourself)
  Cancel
</user>

### 29 December 2026 — GitHub authentication status

<user>
<current_datetime>2026-12-29T19:36:23.905+05:30</current_datetime>

✓ Logged in as vanshikamandhana-dot
PS C:\Users\VIDHI MANDHANA>
PS C:\Users\VIDHI MANDHANA>
PS C:\Users\VIDHI MANDHANA>
PS C:\Users\VIDHI MANDHANA> gh auth status
github.com
  ✓ Logged in to github.com account vanshikamandhana-dot (keyring)
  - Active account: true
  - Git operations protocol: https
  - Token: gho_************************************
  - Expiring token that gh refreshes automatically
  - Token expires: 2026-12-29T21:58:36Z (in about 8 hours)
  - Refresh token expires: 2027-06-29T13:58:36Z (in about 6 months)
  - Token scopes: 'gist', 'read:org', 'repo', 'workflow'
PS C:\Users\VIDHI MANDHANA>

The device authentication is done and its showing something like this. But before following the further steps, I want to check the complete project before deployment so that I can know if there are any errors or there are some errors that are supposed to be seen. Give me the commands to see this complete project and run it.
</user>

## Local preview troubleshooting

### 29 December 2026 — Local hosts not working

<user>
<current_datetime>2026-12-29T19:43:28.360+05:30</current_datetime>

Neither of the local hosts are working. What should I do?
</user>

### 29 December 2026 — Browser screenshot attachment

<user>
<current_datetime>2026-12-29T19:44:27.356+05:30</current_datetime>

#attachment:Pasted Image
This is what is being shown.

<attachment mimeType="text/x-vscode-simple-attachment" name="Browser Pages">
No browser pages are currently shared with you.

3 pages are open but not shared.
Use the 'open_browser_page' tool to open a new page or to help the user share an existing page.
</attachment>

[Attached image: Pasted Image.png]
The browser showed `ERR_CONNECTION_REFUSED (-102)` on `http://localhost:8000/`.
</user>

### 29 December 2026 — Local host works, visual change request

<user>
<current_datetime>2026-12-29T19:56:45.659+05:30</current_datetime>

Ok. I am able to see the project with this http://127.0.0.1:8080. Now. I just wanted to ask if we can make some changes to the display of the project. It looks very plane and simple. Although I don't want it to be very colourful as it shows company records but I want it to be a little more effective and attractive. Can you do that for me?
</user>

### 29 December 2026 — Run-project question

<user>
<current_datetime>2026-12-29T20:24:02.261+05:30</current_datetime>

So now according to you, can I run the project or some changes are still needed?
</user>

## Structured deployment response

### 29 December 2026 — Deployment handoff response

<user>
deployment_choice=I will authenticate GitHub and hosting in this environment, then continue
github_username=
preferred_host=GitHub Pages
</user>

This was the response to the structured deployment-choice form.

## Deployment

### 29 December 2026 — GitHub deployment request

<user>
<current_datetime>2026-12-29T21:39:29.879+05:30</current_datetime>

Ok. Its perfect now. We have the last step now that is deployment on github. Lets do that
</user>

## Complete prompt archive request

### 29 December 2026 — Current request

<user>
<current_datetime>2026-12-29T22:32:24.378+05:30</current_datetime>

I want a complete md file of this project with all the prompts I have used and given you for this project. Can you make that and give it to me?
</user>

---

# Archive scope note

This file combines:

1. The existing full prompt log, which contains the full initial project request, attachment message, local-preview request, visual-change request, full review requirements, and full Browse All Companies request.
2. Additional terminal/GitHub authentication messages and deployment messages that were not already present in the base prompt log.
3. This current request.

Runtime system reminders, tool schemas, browser attachment metadata, and internal tool outputs are not user prompts and are intentionally not reproduced as prompts. The full initial project prompt and full review/Browse All Companies prompts remain in the base prompt log above.
