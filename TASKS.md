# Tasks

The morning and hourly runs are built from these six tasks, and the founder can ask for any one of them on its own. Paths are in the founder's GTM brain; its `AGENTS.md` has the map. Every step marked **AI Rob** is a job run as `${CLAUDE_PLUGIN_ROOT}/AI-ROB.md` says, and every job gets the context from the brain that "Give AI Rob the context" in that file lists. Each step below names only what it adds on top of that. Whenever AI Rob has no job, asset or answer for something, follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.

## Prep a call

1. **Is it a sales call (AI Rob).** For a meeting with someone outside the company, give **AI Rob** the invite and, if the buyer already has a deal, the deal's whole file. Ask it the "which call is this" job: is it a sales call, and which step is it. List any non-sales meetings you skipped in the day's run log, so the founder can correct them. Skip a call that already has a prep folder for this time, unless the deal changed since.
2. **The deal.** If the deal exists, gather its whole file (`AI-ROB.md`, "Give AI Rob the context"). If it's new, create `deals/<person-company>/deal.md` (format in `deals/README.md`) with only facts copied as they came: the people, company, emails, dates and links from the invite, the email thread and the CRM. Set `stage` from AI Rob's answer in step 1 and `pull` to `unknown`. Save anything public about the buyer's situation in `raw/evidence/` as it came, without picking or summarizing.
3. **The plan (AI Rob).** Ask **AI Rob** for the call plan (the "call plan" job: for a first call with this person AI Rob runs its Call 1 prep, for the next call with the same champion its Call 2 prep). Give it the deal's whole file, this step's section of `gtm/sales-process.md` with the founder's own script for it, word for word, the seller's section of `gtm/coaching.md`, and the seller's reviewed calls. Ask it to compare the founder's script with its own for this call and to fit the founder's script to this buyer. Save its answer as it came as `deals/<deal>/prep/<YYYY-MM-DD-HHMM>/plan.md`. AI Rob's procedure decides the sections; for a first call they are:
   - questions only the founder can answer, first,
   - the crib sheet (the call on one screen),
   - where the founder's script differs from AI Rob's for this call,
   - what we know and what we still have to find out,
   - the script, fitted to this buyer,
   - coaching, only where the seller's own reviewed calls back it,
   - what to do if the call goes sideways.

   Don't change the founder's script in `gtm/sales-process.md` from here. The differences AI Rob found go in the email for the founder to see, and in the run log for the weekly "script versus approach" job.
4. **The materials (AI Rob).** Find the materials this step lists in `gtm/sales-process.md`. Have **AI Rob** make each one. Give it the plan from step 3, the template in `gtm/materials/<step>/`, the deck this buyer saw last time if there was one, and `gtm/writing.md`. Save each in the same prep folder:
   - the deck, `deck.html` (the "sales deck" job),
   - the buyer doc, `buyer-doc.md`,
   - the agreement, `agreement.md`, at the step where the deal closes.

   If AI Rob says what it made isn't ready to put in front of a buyer, still give it to the founder with what AI Rob said.
5. **Record it.** Add a timeline line to `deal.md`: `**YYYY-MM-DD** | Prep: <which call>, plan and materials in prep/<folder>/`. Update `next_step`.

## Review a call

1. **Which calls.** A call that ended and has a prep folder is a sales call (AI Rob said so when it was prepped). For any other call with someone outside the company, ask **AI Rob** the "which call is this" job first, with the invite and the deal's whole file if there is one.
2. **The transcript.** Get it from the call recorder. If it isn't there yet, leave the call for the next run. If it still isn't there three hours after the call, ask the founder for it once. Skip a call that already has a review folder.
3. **The review (AI Rob).** Ask **AI Rob** for an extreme deal review of the call. Give it the transcript, the prep plan and materials for this call, the deal's whole file, and the seller's section of `gtm/coaching.md`. Save it as `deals/<deal>/reviews/<YYYY-MM-DD-HHMM>/review.md`. It covers:
   - PULL: the grade, the deciding evidence in the buyer's words, and what this call says about the case study,
   - against the script: in its own section headed "Against the script", where the seller followed it, did something else (quoting what they said instead), or skipped it, and what the buyer did in response,
   - what the seller should have done instead,
   - whether this step of the sales process worked,
   - the next step: what, by when, and who does it.
4. **The next step (AI Rob).** Have **AI Rob** draft what the next step needs. Give it the review from step 3, `gtm/writing.md`, and the follow-up template for this step in `gtm/materials/<step>/`. It drafts: `follow-up.md` (the "follow-up email" job), plus `buyer-doc.md` or `agreement.md` if the next step calls for them. Save them in the review folder. If `automations/settings.md` allows email drafts, also put the follow-up in the founder's drafts, as a reply in the buyer's thread.
5. **Record it.** In `deal.md`, copy `stage`, `pull`, `next_step` and `last_contact` from the review, write a new "Now" section that links the review, and add a timeline line. `stage` is the founder's own step name. Add a row to `gtm/sales.md`.

## Reply to a buyer

For each email from a buyer in an open deal that hasn't been answered yet:

1. Have **AI Rob** draft the reply (the "reply to a buyer" job). Give it the email and the deal's whole file, including the plan for the next call if there is one, and `gtm/writing.md`.
2. Save it as `deals/<deal>/drafts/YYYY-MM-DD-reply.md`. If `automations/settings.md` allows email drafts, also put it in the founder's drafts, in the thread.
3. Add a timeline line to `deal.md` and update `last_contact`.

## Check the deals

Look at the open deals the run names. In the morning, that's every `deals/*/deal.md` that isn't won or lost. During the day, it's only the ones where something changed since the last run.

1. **What happened.** For each deal, read its fields, the "Now" section and the latest review. Then check what happened since: emails in and out with this buyer, meetings booked or held, changes in the CRM. Update `last_contact` if it moved.
2. **Which need a move (AI Rob).** Give **AI Rob** each of those deals' whole file, today's date, and these facts for each deal, counted, not judged:
   - days since the buyer last wrote, and since the founder last wrote,
   - the `next_step` and its date, and whether that date has passed,
   - whether the last call ended with a next meeting on the calendar,
   - days since `stage` last changed.

   Ask for a deal review: which deals need a move today, in what order, and what the move is. AI Rob decides what counts as quiet or stuck at each step, not Sales Process.
3. **The move (AI Rob).** For each deal that needs one, have **AI Rob** draft it from the deal review, the deal's whole file and `gtm/writing.md`: a follow-up, a re-plan of the next step, going to someone else on the buying team, or closing the deal out. Save it as `deals/<deal>/drafts/YYYY-MM-DD-<move>.md`. If the settings allow, also put it in the founder's email drafts, in the thread. Add a timeline line and update `next_step`. If AI Rob closes a deal out, set `stage` to `lost` with the reason. Never delete a deal.

## Triage the email

Before the morning or hourly run sends anything, AI Rob decides what the founder sees and in what order. Sales Process doesn't put anything in the email, or order it, on its own.

1. **List what the run made.** Every item, as facts only: the kind (a deal move, a call prep, a call review, a reply, a reminder, something waiting on the founder), who and the company, the time if it's a call, and the files it made or still has open (drafts that haven't gone out yet included).
2. **Ask AI Rob (the "triage the email" job).** Give **AI Rob** the list, today's date and calendar, and for each item the deal's whole file and what the run made for it (the deal review, the plan, the review, the draft). Ask: which items go in the email, in what order (what needs the founder first), and for each item left out, why. AI Rob doesn't write the one line for each item: that line is copied from the item's own file ("The one thing" in a call plan, the move in a deal review, the next step in a call review).
3. **Record it.** Copy AI Rob's answer into the run's section of `automations/runs/YYYY-MM-DD.md`. The email is built from it as `${CLAUDE_PLUGIN_ROOT}/EMAIL.md` says: only the items AI Rob put in, in its order, and the ones it left out in one line at the bottom with its reasons.

If AI Rob leaves everything out, send nothing.

## Learn from an edit

For each draft from the last few days with no outcome yet (in `deals/*/drafts/` and `deals/*/reviews/*/`):

1. Find what the founder actually sent: their sent mail, and the draft in their email drafts if they edited it there. Save it, as it went, in `raw/sent/<deal>/YYYY-MM-DD-<draft name>.md`.
2. Give **AI Rob** the draft, the sent version, every earlier entry in `gtm/writing.md`, and the deal's whole file (so it can tell a change about how the founder writes from a change about this deal). Ask the "learn from an edit" job. Write what it returns:
   - the outcome line under the draft: `Outcome (YYYY-MM-DD): sent as drafted / sent with changes / not sent`, and for changes, what changed,
   - a new dated entry at the top of `gtm/writing.md` if the change says something new about how the founder writes to buyers,
   - a note for the weekly review if the change says something about the deal or the step itself.
3. If AI Rob's answer says the founder rewrote most of the draft, also follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.
