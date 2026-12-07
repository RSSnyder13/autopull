# Before anything

Every automation runs these two checks first, in this order. Do not skip one because the founder asked for something specific: if a check fails, that check is the next step.

## 1. AI Rob is set up

AI Rob is the judgment layer. Nothing in Autopull runs without it.

Check, in order:
1. An `ai-rob` skill is installed. Load it.
2. If not, a Skillfully connector is available with a skill named exactly `ai-rob`. Load it from there.

If neither works, stop here. Do no gathering, filing or setup. Tell the founder, in one short message:

> Autopull needs AI Rob to run. Set it up at https://airobsnyder.com/, then ask me again.

Then end. When they come back, run this check again before anything else.

## 2. Autopull is set up

First find the brain. The brain is the founder's documents, wherever they live: a folder or repo, Notion, Google Drive, their CRM, or a mix. Its `automations/settings.md` says where each document lives ("Where the brain lives"). Find that settings document in this order: the location named in the request or the scheduled task; the location recorded in the working folder's `CLAUDE.md` or the agent's memory; the working folder, or the folder inside it, whose `AGENTS.md` has the GTM brain's "Where things are" table.

Read and write every document where the settings say it lives. The paths in the automations are the default layout, for a brain that's a folder.

Autopull is set up when all of these exist in the brain:
- `automations/settings.md`.
- A written case study and a written sales process (more than the template's "Empty until then" text).

If any are missing, tell the founder in one line that Autopull has to be set up first, then run the `setup` automation. When setup is done, carry on with what they asked for.

Then check that everything built on the case study is caught up with it. Compare two dates: the case study's current version, and the newest version of the sales process. If the case study is newer, a new case study was approved after the sales process was last built, and nothing that depends on it has changed yet. Before what they asked, catch it up:

1. Ask **AI Rob** to update everything that depends on the new case study. Give it the new and the previous case study, the sales process, the materials (`gtm/materials/`), the coaching, the open deals, and `gtm/overrides.md`. It returns what changes and what we expect to see, and the open deals whose next step changes because of who the case study now targets.
2. Write what it returned as new versions: the sales process, the materials, the coaching, and a dated note on each deal it named. Follow "In the loop or not" in `automations/settings.md`: apply and tell, or ask first. Log each change in `automations/changes.md`.
3. Rebuild the sales process page as `${CLAUDE_PLUGIN_ROOT}/PAGE.md` says.
4. Send the founder what changed, as section 5 says, with each new version pasted in.

Do this once. If `automations/changes.md` already has a catch-up for this case study version, or another run is doing it now, skip it. If AI Rob can't do it, leave everything as it was, tell the founder in one line, and follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.

The only thing that skips this check is the `setup` automation itself.

## 3. Nothing is made without AI Rob

Autopull gathers, counts, files and sends. It never makes anything itself. Everything it writes to the brain or puts in front of the founder or a buyer is made by an AI Rob job, run in this session, and copied exactly as AI Rob returned it. No exceptions and no fallback.

- **What counts as made:** every file, field and line Autopull writes, and every word of every message it sends. Call plans and scripts, decks, buyer docs, agreements, follow-ups and replies, reviews, new deals and their fields, "Now" sections and timeline lines, outcome lines, `gtm/sales.md` rows, entries in `gtm/writing.md`, `gtm/coaching.md`, `gtm/learnings.md` and `automations/changes.md`, the case study, the sales process, the materials, reports, and the text of the emails to the founder. Which deals need the founder, which step a call is, who has PULL and what to say are all made by AI Rob. If you're unsure, it's made.
- **The only things Autopull writes without AI Rob** carry no words of its own: source data copied in as it came (`raw/`), the log of what ran (`automations/runs/`), bookkeeping in `automations/settings.md` and `company/tools.md` (where each document and each kind of data lives, what is scheduled and where, the published page's link), and the sales process page, which is the template with links and fields copied as they are (`${CLAUDE_PLUGIN_ROOT}/PAGE.md`). In a message, Autopull adds only headings, the files themselves and the footnote of paths.
- **Run the job, every time.** For each thing, load AI Rob, ask for the job by name, and let AI Rob's router pick its procedure. Read the procedure and the files it points to in this session before writing a word. Never answer from memory, from an earlier run's output, or from what a job "usually" says.
- **Use AI Rob's own assets.** When AI Rob has a template, a script or a procedure for the thing (a deck template, an order form, a follow-up format), the job uses it. The founder's materials in `gtm/materials/` are inputs AI Rob fits to the buyer, never something Autopull copies. Never copy a template, an old file or a past output and change words in it yourself.
- **Ask for a job, not a setup.** Loading AI Rob is not a request to it. Don't run AI Rob's own onboarding, setup, GTM agent, homepage or goal: Autopull replaces them. Every time you ask AI Rob for a job, tell it: this is Autopull asking; answer from the evidence given; don't ask the founder questions, list them in your answer instead; Autopull covers the sales process from the first meeting on, with no goals, revenue targets or pipeline.
- **Only AI Rob changes the brain.** Nothing is written, edited, moved or deleted in the brain except as part of an AI Rob job, with what AI Rob returned. That includes changes the founder asks for directly: give AI Rob the request, then write its version.
- **Stamp it truthfully.** Each file, or each section added to a file, starts with `> AI Rob: <the job>, YYYY-MM-DD · v<AI Rob version> · <the AI Rob files the job used>`. The stamp names a job that ran in this session and the files that were read for it. A stamp on something AI Rob didn't make is the worst failure Autopull can have: never write one.
- **Check before writing and before sending.** Before anything goes into the brain, the founder's drafts or a message, check every item made in this run: it has a stamp, the job in the stamp ran in this session, and the files in it were read. Anything that fails is not written and not sent. Tell the founder in one line what didn't get made and why.
- **Which AI Rob.** The installed `ai-rob` skill, or the one from the Skillfully connector. If neither is there and AI Rob is loaded from its source, use the newest released version, and write the version in `automations/runs/`. If the founder says AI Rob can do something and you can't find it, don't make a stand-in: say where you looked, and leave it undone until that version of AI Rob is the one loaded.
- **If AI Rob can't be loaded at any point in a run,** stop the run there and change nothing more in the brain. Tell the founder what didn't get done and that AI Rob needs to be set up at https://airobsnyder.com/.
- **If AI Rob has no job, no asset, or no answer for it,** it doesn't get made. No template copy, no best effort, no "drafted by Autopull". Tell the founder in one line what's missing, and follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.

## 4. Then do what they asked

Read `gtm/overrides.md` and `automations/settings.md` in the brain before the first step.

## 5. Messages to the founder carry the files

Every message Autopull sends the founder holds the files themselves. Never send only a path or a link to the repo: the founder should never have to open GitHub to read their prep, a draft or a review.

- **Send it by email** to the address in "Messages go to" in `automations/settings.md`, from the founder's own account to the founder.
- **The words are AI Rob's.** The summary, what to do, and every line about a deal come from the AI Rob jobs this run ran (section 3). Autopull adds only headings, the pasted files, the attachments and the footnote of paths. A push notification's one line is also taken from AI Rob's summary.
- **Text files go in the body.** Paste each relevant file in full (the call plan and script, the drafted email, the review's points, the buyer doc, the agreement), each under its own heading. Write the body as plain email (or simple HTML): no Markdown symbols.
- **HTML files go as attachments.** Attach a deck (`deck.html`) and any other `.html` file so it opens with one tap.
- **Drafted emails to buyers** are pasted in full too, and also sit in the founder's email drafts in the buyer's thread, ready to send.
- **A push notification, if any, is one line** saying what's in the inbox ("Your prep for the 13:30 call with Woody is in your inbox").
- The path where each file is saved goes at the bottom, as a footnote, never instead of the file.
- If email isn't connected, paste the files into the app's message instead.
