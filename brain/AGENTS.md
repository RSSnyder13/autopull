# GTM brain

This is the founder's GTM brain: everything known about who buys, why, how deals move, and what the automations have learned. It's whatever the founder already uses: this folder, their own repo, Notion, Google Drive, their CRM, or a mix. Deals can live in their CRM, with their own stage names; documents can live in Notion. "Where the brain lives" in `automations/settings.md` says where each document is, and every automation reads and writes there. The paths below are the default layout, for a brain that's a folder. The founder can make it their own. The automations only need the documents in the table below.

## Four rules

1. **Only AI Rob changes this brain.** No agent (Claude, ChatGPT, Codex or any other) writes, edits, moves or deletes anything here on its own, even when the founder asks it to directly. Every change is made through an AI Rob job: ask AI Rob, then write exactly what it returned, under the line `> AI Rob: <the job>, YYYY-MM-DD`. When the founder asks for a change ("mark this deal paid", "drop this deal", "change the script"), give AI Rob the request and write its version. If AI Rob can't be loaded, change nothing. The only things written without AI Rob are source data copied in as it came (`raw/`), the log of what ran (`automations/runs/`), bookkeeping in `automations/settings.md` (where each document lives, what is scheduled and where, the published page's link), facts copied as they came with no characterization (a new deal's people, company, emails, dates and links; `last_contact`; timeline lines that record what happened and link to a file), and gap reports in `feedback/ai-rob.md`. The founder can still edit any file by hand.
2. **Never overwrite. Write a new version.** Add a dated entry, a new row, a new dated file, or a dated note on a CRM record. Old versions stay.
3. **The newest version is the current one.**
4. **Case study changes wait for the founder's yes.**

Also:
- **Say what you couldn't check.** If a tool isn't connected, write "not connected", never a zero.
- **Messages to the founder carry the files.** Put the plan, the script, the draft or the review in the message: drafts in the body, full documents and decks attached as HTML files. Never send only a path or a link to this repo. The plugin's `START.md` section 4 says what goes in, and its `EMAIL.md` how it looks.
- **Draft, never send,** unless the founder has said otherwise in an automation's `settings.md`.
- **No secrets in this repo.** API keys and tokens stay in the tools or in `.env` (ignored by git).

## Where things are

| Document (default path) | What it holds | Written by |
|---|---|---|
| `company/company.md` | What we sell, to whom, and who sells | AI Rob, in the setup audit |
| `company/product.md` | What the product does, pricing, the moment a customer "hits X" | AI Rob, in the setup audit |
| `company/tools.md` | Which tools are connected and where each kind of data lives | Setup, updated when a tool is added |
| `gtm/case-study.md` | The repeatable case study. Current version on top, every past version below | Setup, then changes the founder approves |
| `gtm/sales-process.md` | The founder's steps, each with the PULL stage it gets a buyer to, its script, materials and follow-up. Dated versions | Setup, then the weekly run |
| `gtm/materials/<step>/` | The deck, follow-up email and agreement for each step of the sales process. Call prep fits them to each buyer | AI Rob, in setup, then the weekly run |
| `gtm/coaching.md` | What each seller should change on calls. Dated entries per seller | Setup, then the weekly run |
| `gtm/writing.md` | How the founder writes to buyers, learned from every change they make to a draft. Dated entries. Every draft starts from it | AI Rob, in the morning run |
| `gtm/learnings.md` | What each week taught us. One dated entry per week | Weekly |
| `gtm/sales.md` | One row per sales call | Review a call (hourly) |
| `gtm/post-sales.md` | Onboarding and getting customers to X | AI Rob |
| `gtm/overrides.md` | "That's not how I want to do it." Dated entries | Founder |
| `deals/<person-company>/deal.md` | One buyer or opportunity: current state on top, timeline below | Any automation that touches the deal |
| `deals/<person-company>/prep/<YYYY-MM-DD-HHMM>/` | The plan and materials for one call | Prep a call (morning, hourly) |
| `deals/<person-company>/reviews/<YYYY-MM-DD-HHMM>/` | One AI Rob deal review and the drafted next step. Never edited | Review a call (hourly) |
| `deals/<person-company>/drafts/` | Replies to buyer emails and moves for deals that need one, each with what the founder did with it | Morning, hourly |
| `automations/settings.md` | Where each document lives, the schedule, drafts, and whether the founder reviews changes first | Setup, then the founder |
| `automations/changes.md` | Every change suggested or made, its hypothesis, and whether it worked | Weekly |
| `automations/runs/YYYY-MM-DD.md` | What each automation did that day and what it sent | Every automation |
| `reports/` | The setup audit and each weekly report. Never edited | Setup, weekly run |
| `feedback/ai-rob.md` | Every gap AI Rob had, in detail, and whether it was sent | Every automation |
| `sales-process.html` | The page that links to it all: ICP, steps, deals, what runs, how it's improving. Rebuilt, never edited by hand | Setup, weekly run |
| `raw/calls/` | Transcripts, only when no call recorder is connected | Imports |
| `raw/sent/<deal>/` | What the founder actually sent, as it went, next to each draft | Morning, hourly |
| `raw/imports/` | The sales process the founder ran before Sales Process, as it came | Setup |
| `raw/evidence/` | Public posts and reviews about the buyer's situation | Automations that research |

## AI Rob

AI Rob makes every judgment here, and it runs through the Skillfully connector, in whatever app runs the automations. Nothing here runs without it. Before any automation does anything, it runs the checks in the plugin's `START.md`: AI Rob is reachable, then Sales Process is set up.

The plugin's `AI-ROB.md` says how to reach AI Rob and run its jobs. In short:

1. Load the skill named exactly `ai-rob` from the Skillfully connector, fresh, every run. Never a locally installed copy, another PULL skill, a copy saved in this brain, or what you remember of Rob's method.
2. Ask for the job by name, and do it the way AI Rob's own files say.
3. Write exactly what it produced.

If AI Rob can't be reached, do nothing else and change nothing in this brain. Tell the founder to set it up at https://airobsnyder.com/ and ask again. Never write a judgment yourself, and never copy AI Rob's files into this brain.

When AI Rob has no job, no asset or no answer for a situation, write it up in `feedback/ai-rob.md` as the plugin's `FEEDBACK.md` says.
