---
name: setup
description: The setup automation, and the way into Sales Process. With almost no questions, it pulls the founder's past sales calls (Fathom, Granola or any call recorder), email, calendar, CRM and docs, has AI Rob (through Skillfully) audit them, and has AI Rob write the founder's ICP (case study), sales process, scripts and materials for every step. It shows it all on one page, schedules the daily and weekly automations, and only then asks the founder what's different. Use for "get started", "set me up", "set up Sales Process", "set up my sales process", "audit my sales", and whenever another automation finds Sales Process isn't set up.
version: 0.3.0
---

# Setup

> `${CLAUDE_PLUGIN_ROOT}` is the Sales Process folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder.

Builds the founder's whole PULL sales process from their own data, with almost no questions. Pull everything first, have AI Rob generate everything, then show the founder and let them correct it. Paths below are in the founder's GTM brain unless they start with `${CLAUDE_PLUGIN_ROOT}`. Every step marked **AI Rob** is a job run through Skillfully, as `${CLAUDE_PLUGIN_ROOT}/AI-ROB.md` says.

**Don't ask the founder anything until step 7.** No goals, revenue, ARR, targets or pipeline questions, ever: Sales Process doesn't use them. The one exception is in step 1: if no call recorder and no email are connected, there's nothing to build from, so ask for that and nothing else.

## Before anything

Run check 1 in `${CLAUDE_PLUGIN_ROOT}/START.md`: AI Rob is reachable through Skillfully. If it isn't, send the founder the message `AI-ROB.md` gives and stop. Skip check 2: this automation is what sets Sales Process up.

If Sales Process is already set up (check 2 in `START.md` passes), say so, show the sales process page, then run only what's missing.

## 0. Show what they're going to get

Show the founder the empty sales process page (`${CLAUDE_PLUGIN_ROOT}/brain/sales-process.html`, as `${CLAUDE_PLUGIN_ROOT}/PAGE.md` says) and tell them in one line: this is what setup builds from their own calls, and they don't need to do anything until it's done.

## 1. Find what's connected

Look at the tools this agent can already use. Don't ask. Check for:
* **Call recordings and transcripts:** Fathom, Granola, Gong, Fireflies, Otter, Zoom, or any other.
* **Email and calendar:** Gmail, Outlook, Google Calendar.
* **CRM:** HubSpot, Salesforce, Attio, Pipedrive, or any other.
* **Docs:** Google Drive, Notion, or the founder's own files in the working folder.

Keep a list of what you found; step 2 writes it to `company/tools.md`. For anything missing, write "not connected" and what connecting it would add.

If no call recorder and no email are connected, ask the founder for exactly one thing: connect their call recorder and email (offer to add the connectors if the app can), or paste a few call transcripts. Save pasted transcripts in `raw/calls/`.

## 2. The brain

The brain goes wherever the founder already keeps things. Decide from what's connected and what's in the working folder, without asking:
* **Deals:** if the founder runs their deals in a CRM this agent can write to, the deals live there, as `deals/README.md` says. Otherwise in `deals/` in the brain's folder.
* **Documents** (company, case study, sales process, materials, coaching, learnings, reports, settings): if the founder keeps their company docs in Notion or Google Drive and this agent can write there, put them there, one page or doc per file in the brain's default layout. Otherwise in a folder.
* **A folder:** if the working folder, or a folder inside it, is already a Sales Process brain (an `AGENTS.md` with the brain's "Where things are" table), use it and copy in any file from `${CLAUDE_PLUGIN_ROOT}/brain/` it doesn't have yet. If it's the founder's own repo or notes, copy in every file that doesn't clash; if `AGENTS.md`, `CLAUDE.md` or `README.md` already exist, add the template's content to the end of each as a "GTM brain" section. Otherwise copy `${CLAUDE_PLUGIN_ROOT}/brain/` into the working folder and run `git init`. Never overwrite a file that exists.

Write where each document lives in "Where the brain lives" in `automations/settings.md`. Record where the settings are in the working folder's `CLAUDE.md` (or the agent's memory), and put it in every scheduled run's prompt, so every run finds the brain. Write what step 1 found in `company/tools.md`. Say where everything went in step 7; the founder can move it.

## 3. Pull everything

From every connected tool, without asking:
* **Every past sales call** and its transcript.
* **Every deal:** the emails with each buyer, meetings, CRM records, and how it ended (bought, didn't, went quiet).
* **What the founder runs today:** call scripts, decks, playbooks, email templates and CRM stages, from their docs, their email and the CRM. Save each in `raw/imports/` as it came.
* **The company and product:** what they sell, to whom, the price, who sells, and what a customer gets once it works. Save the sources as they came (the website's pages, docs, pricing) in `raw/imports/`. Don't write `company/company.md` or `company/product.md` yourself: the audit does.

Don't decide who is a buyer yet. The audit says which conversations are deals; step 4 creates their folders.

## 4. The audit (AI Rob)

Ask **AI Rob** for the sales audit. Give it everything from step 3: every call, every email thread and CRM record, and everything in `raw/imports/` (what the founder runs today, and the company's own pages). Nothing is written in the brain yet, so this is all it gets. Everything below is AI Rob's, copied from what it returned:

* `company/company.md` and `company/product.md`, with "not found" for anything the sources don't say.
* Which conversations are deals. Create a folder in `deals/` for each, as `deals/README.md` describes, with `pull` and `stage` on every `deal.md` and the deciding evidence in its timeline.
* `reports/audit-YYYY-MM-DD.md`: who has PULL and who doesn't, where deals die and why, what the founder's current process does that works and what doesn't, and what changes.
* `gtm/case-study.md`: the ICP, the repeatable case study.
* `gtm/sales-process.md`, in the template's shape: the steps (keeping the founder's own names and order where they work), the PULL stage each one gets a buyer to, and the script for each.
* `gtm/coaching.md`: the first entry, one section per seller.

Keep AI Rob's questions for the founder. They go in step 7.

## 5. The materials for every step (AI Rob)

For every step in `gtm/sales-process.md`, ask **AI Rob** for the step materials. Give it the audit, the step's section of the sales process, `company/product.md`, and the founder's old deck and templates from `raw/imports/` if there are any. It makes what that step uses, built on the case study: the deck (`deck.html`, one self-contained HTML file), the follow-up email, and for the step where the deal closes, the agreement. Save them in `gtm/materials/<step>/`. "Prep a call" starts from these and fits them to each buyer.

If AI Rob has no job for one, leave it out, say so in step 7, and follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.

## 6. Settings and schedule

Fill in `automations/settings.md` with its defaults, without asking. Take the sellers from the people on the founder's side of the calls. Then schedule three runs, each with the brain's path in its prompt:

| Run | When (default) | What it runs |
|---|---|---|
| Morning | Weekdays, 7:30 | `morning`: every deal checked, every call today prepped, one email with all of it. |
| Hourly | Every hour, 9:00 to 18:00 on weekdays | `hourly`: calls that ended reviewed, buyer emails answered, deals that changed checked, new calls prepped, a reminder before each call. |
| Weekly | Friday, 15:00 | `weekly` |

* Use the agent's own scheduler if it has one. Otherwise use cron with the agent's command line, for example: `30 7 * * 1-5 cd <brain> && claude -p "Run the Sales Process morning run." --permission-mode acceptEdits`.
* Every scheduled run needs the Skillfully connector, so schedule it somewhere the connector is available. If a run ends up somewhere without it, it stops and tells the founder (`AI-ROB.md`).
* If Sales Process was scheduled before with the old runs (`deal-check`, `call-prep`, `call-review`, `weekly-review`), replace those scheduled tasks with these three.
* Write what was scheduled, and where, in `automations/settings.md`.

## 7. Show it, then ask

Fill in the sales process page and show it, as `${CLAUDE_PLUGIN_ROOT}/PAGE.md` says. Then one message:
* What was built: the ICP, the steps and scripts, the materials, every deal, and the audit's headline (copied from the audit).
* What it was built from, and what isn't connected.
* What happens next: when the first morning message arrives, and that after each call a review and a drafted next step arrive by themselves. The settings it chose, and that they can change any of them by saying so.
* The questions: AI Rob's questions from step 4, then "What's different from how you see it?" The case study waits for their yes, as the brain's rules say.

When the founder corrects something, give **AI Rob** the correction as a "founder's change" job and write its new version. Never make the change yourself. If the founder says "that's not how I want to do it", add a dated entry to `gtm/overrides.md` first.
