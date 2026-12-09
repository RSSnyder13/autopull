# Tasks

The morning and hourly runs are built from these five tasks, and the founder can ask for any one of them on its own. Paths are in the founder's GTM brain; its `AGENTS.md` has the map. Every step marked **AI Rob** is a job run as `${CLAUDE_PLUGIN_ROOT}/AI-ROB.md` says. Whenever AI Rob has no job, asset or answer for something, follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.

## Prep a call

1. **Is it a sales call (AI Rob).** For a meeting with someone outside the company, give **AI Rob** the invite, the deal's history and `gtm/sales-process.md`. Ask it the "which call is this" job: is it a sales call, and which step is it. List any non-sales meetings you skipped in the day's run log, so the founder can correct them. Skip a call that already has a prep folder for this time, unless the deal changed since.
2. **The deal.** If the deal exists, read `deals/<deal>/deal.md`, its latest review and drafts, and the last prep. If it's new, create `deals/<person-company>/deal.md` (format in `deals/README.md`) from what the invite, the email thread and the CRM say. Save anything public about the buyer's situation in `raw/evidence/`.
3. **The plan (AI Rob).** Ask **AI Rob** for the call plan, with the deal, `gtm/case-study.md`, `gtm/sales-process.md` and the seller's section of `gtm/coaching.md`. Save it as `deals/<deal>/prep/<YYYY-MM-DD-HHMM>/plan.md`. It covers:
   - which call this is, and the one thing that has to be true by the end of it,
   - what we know and what we still have to find out,
   - the script, fitted to this buyer,
   - the two or three coaching reminders that matter most for this seller on this call,
   - what to do if the call goes sideways.
4. **The materials (AI Rob).** Find the materials this step lists in `gtm/sales-process.md`. Have **AI Rob** make each one, starting from `gtm/materials/<step>/`, and save it in the same prep folder:
   - the deck, `deck.html` (the "sales deck" job),
   - the buyer doc, `buyer-doc.md`,
   - the agreement, `agreement.md`, at the step where the deal closes.

   If what it makes isn't fit to put in front of a buyer, still give it to the founder and say so.
5. **Record it.** Add a timeline line to `deal.md`: `**YYYY-MM-DD** | Prep: <which call>, plan and materials in prep/<folder>/`. Update `next_step`.

## Review a call

1. **The transcript.** Get it from the call recorder. If it isn't there yet, leave the call for the next run. If it still isn't there three hours after the call, ask the founder for it once. Skip a call that already has a review folder.
2. **The review (AI Rob).** Ask **AI Rob** for an extreme deal review of the call. Give it the transcript, the deal's history, the prep plan for this call, `gtm/sales-process.md` and `gtm/case-study.md`. Save it as `deals/<deal>/reviews/<YYYY-MM-DD-HHMM>/review.md`. It covers:
   - PULL: the grade, the deciding evidence in the buyer's words, and what this call says about the case study,
   - how the seller did against the plan and script,
   - what the seller should have done instead,
   - whether this step of the sales process worked,
   - the next step: what, by when, and who does it.
3. **The next step (AI Rob).** Have **AI Rob** draft what the next step needs, starting from `gtm/writing.md`: `follow-up.md` (the "follow-up email" job), plus `buyer-doc.md` or `agreement.md` if the next step calls for them. Save them in the review folder. If `automations/settings.md` allows email drafts, also put the follow-up in the founder's drafts, as a reply in the buyer's thread.
4. **Record it.** In `deal.md`, copy `stage`, `pull`, `next_step` and `last_contact` from the review, write a new "Now" section that links the review, and add a timeline line. `stage` is the founder's own step name. Add a row to `gtm/sales.md`.

## Reply to a buyer

For each email from a buyer in an open deal that hasn't been answered yet:

1. Have **AI Rob** draft the reply (the "reply to a buyer" job). Give it the email, the deal's history, its latest review and `gtm/writing.md`.
2. Save it as `deals/<deal>/drafts/YYYY-MM-DD-reply.md`. If `automations/settings.md` allows email drafts, also put it in the founder's drafts, in the thread.
3. Add a timeline line to `deal.md` and update `last_contact`.

## Check the deals

Look at the open deals the run names. In the morning, that's every `deals/*/deal.md` that isn't won or lost. During the day, it's only the ones where something changed since the last run.

1. **What happened.** For each deal, read its fields, the "Now" section and the latest review. Then check what happened since: emails in and out with this buyer, meetings booked or held, changes in the CRM. Update `last_contact` if it moved.
2. **Which need a move (AI Rob).** Give **AI Rob** those deals and ask for a deal review: which ones need a move today, and what the move is. Things to give it:
   - a buyer who went quiet (quiet with PULL comes first),
   - a `next_step` whose date has passed,
   - a call that ended with no next meeting booked,
   - no movement in 45 days,
   - a deal graded no PULL that is still taking the founder's time.
3. **The move (AI Rob).** For each deal that needs one, have **AI Rob** draft it, starting from `gtm/writing.md`: a follow-up, a re-plan of the next step, going to someone else on the buying team, or closing the deal out. Save it as `deals/<deal>/drafts/YYYY-MM-DD-<move>.md`. If the settings allow, also put it in the founder's email drafts, in the thread. Add a timeline line and update `next_step`. If AI Rob closes a deal out, set `stage` to `lost` with the reason. Never delete a deal.

## Learn from an edit

For each draft from the last few days with no outcome yet (in `deals/*/drafts/` and `deals/*/reviews/*/`):

1. Find what the founder actually sent: their sent mail, and the draft in their email drafts if they edited it there. Save it, as it went, in `raw/sent/<deal>/YYYY-MM-DD-<draft name>.md`.
2. Give **AI Rob** the draft, the sent version and `gtm/writing.md`, and ask the "learn from an edit" job. Write what it returns:
   - the outcome line under the draft: `Outcome (YYYY-MM-DD): sent as drafted / sent with changes / not sent`, and for changes, what changed,
   - a new dated entry at the top of `gtm/writing.md` if the change says something new about how the founder writes to buyers,
   - a note for the weekly review if the change says something about the deal or the step itself.
3. If the founder rewrote most of the draft, also follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.
