# Before anything

Every automation runs these checks first, in this order. Don't skip one because the founder asked for something specific: if a check fails, fixing it is the next step.

## 1. AI Rob is reachable

AI Rob makes every judgment, and it runs through Skillfully. Reach it as `${CLAUDE_PLUGIN_ROOT}/AI-ROB.md` says ("Reach AI Rob"). If it can't be reached, stop before you gather, file or set up anything. Send the founder the message that file gives, then end. When they come back, run this check again before anything else.

## 2. Sales Process is set up

First find the brain. The brain is the founder's documents, wherever they live: a folder or repo, Notion, Google Drive, their CRM, or a mix. Its `automations/settings.md` says where each document lives ("Where the brain lives"). Look for that settings document in this order:
1. the location named in the request or the scheduled task,
2. the location recorded in the working folder's `CLAUDE.md` or `AGENTS.md`, or in the agent's memory,
3. the working folder, or the folder inside it, whose `AGENTS.md` has the GTM brain's "Where things are" table.

Read and write every document where the settings say it lives. The paths in the automations are the default layout, for a brain that's a folder.

Sales Process is set up when all of these exist in the brain:
- `automations/settings.md`,
- a written case study and a written sales process (more than the template's "Empty until then" text).

If any are missing, tell the founder in one line that Sales Process has to be set up first, then run the `setup` automation. When setup is done, carry on with what they asked for.

**Catch up after a new case study.** Compare two dates: the case study's current version and the newest version of the sales process. If the case study is newer, a new case study was approved and nothing built on it has changed yet. Before doing what they asked:

1. Ask **AI Rob** for the case study catch-up. Give it the new and the previous case study, the materials (`gtm/materials/`), the coaching, and each open deal's whole file, on top of the context for the sales process as a whole (`${CLAUDE_PLUGIN_ROOT}/AI-ROB.md`, "Give AI Rob the context"). It returns what changes and what we expect to see, plus the open deals whose next step changes because of who the case study now targets.
2. Write what it returned as new versions: the sales process, the materials, the coaching, and a dated note on each deal it named. Follow "In the loop or not" in `automations/settings.md`: apply and tell, or ask first. Log each change in `automations/changes.md`.
3. Rebuild the sales process page as `${CLAUDE_PLUGIN_ROOT}/PAGE.md` says.
4. Send the founder what changed, as section 4 says, with each new version pasted in.

Do this once. Skip it if `automations/changes.md` already has a catch-up for this case study version, or if another run is doing it now.

The `setup` automation skips this whole check, because it's what sets Sales Process up.

## 3. Sales Process never judges

Sales Process gathers, counts, files, sends, and copies what AI Rob produced. Every judgment comes from AI Rob, as `${CLAUDE_PLUGIN_ROOT}/AI-ROB.md` says, with no exceptions and no fallback.

- **What counts as judgment:** who has PULL; the case study and ICP; which step of the sales process a call or deal is at; what to say or show a buyer; what to do about a deal; what a call did well or badly; coaching; what to change in the sales process; whether a change worked. If you're unsure whether something is judgment, treat it as judgment.
- **Only AI Rob changes the brain.** Nothing in the brain is written, edited, moved or deleted except with what an AI Rob job returned. That includes changes the founder asks for directly: give AI Rob the request as a "founder's change" job, with the founder's words, the current version of what they want changed, and the context it touches (`AI-ROB.md`), then write its version. There are three exceptions:
  - source data copied in as it came (`raw/`),
  - the log of what ran (`automations/runs/`),
  - bookkeeping in `automations/settings.md` (where each document lives, what is scheduled and where, the published page's link),
  - facts copied as they came, with no characterization: a new deal's people, company, emails, dates and links; `last_contact`; and timeline lines that record what happened and link to the file,
  - gap reports in `feedback/ai-rob.md`, written as `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md` says.

Before the first step, read `gtm/overrides.md` and `automations/settings.md` in the brain.

## 4. Messages to the founder carry the files

Every message Sales Process sends the founder contains the files themselves. Never send only a path or a link to the repo. The founder should never have to open GitHub to read their prep, a draft or a review.

- **Send it by email** to the address in "Messages go to" in `automations/settings.md`, from the founder's own account to the founder.
- **It looks the way `${CLAUDE_PLUGIN_ROOT}/EMAIL.md` says.** An HTML email from its template: a short "In this email" list on top, one card per item with what needs the founder first, drafts in their own box, and the full documents attached. Never a wall of text, never Markdown symbols, never plain text alone.
- **AI Rob decides what's in it and in what order.** Every morning and hourly email is triaged first ("Triage the email" in `${CLAUDE_PLUGIN_ROOT}/TASKS.md`). Nothing goes in that AI Rob left out, and nothing is ordered by Sales Process.
- **Full documents go as attachments.** Each full document (the call plan and script, the review, the buyer doc, the agreement, the weekly report) is attached as its own HTML file, rendered as `EMAIL.md` says, so it opens with one tap and the email stays short. Attach a deck (`deck.html`) and any other `.html` file the same way. Nothing is left out: every file the founder would need is in the email, in the body or attached.
- **Drafted emails to buyers** are pasted in full too. They also sit in the founder's email drafts, in the buyer's thread, ready to send.
- **A push notification, if any, is one line** saying what's in the inbox ("Your prep for the 13:30 call with Woody is in your inbox").
- **Paths go at the bottom.** The path where each file is saved goes in a footnote, never in place of the file.
- **If email isn't connected,** paste the files into the app's message instead.
