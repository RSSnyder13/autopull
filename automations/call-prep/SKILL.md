---
name: call-prep
description: The call-prep automation. Every morning it finds the day's sales calls, works out which call each one is (call 1, call 2, group call, close), and has AI Rob write the call plan and make the materials for it (an HTML deck, a buyer-facing doc, a simple agreement at close), with coaching reminders for the seller. Runs again for calls booked later the same day and reminds the founder before each call. Use for "prep my calls", "prep my call with ...", "make the deck for my call 2", "draft the agreement for ...", or the morning and hourly scheduled runs.
version: 0.3.0
---

# Call prep

> `${CLAUDE_PLUGIN_ROOT}` is the Autopull folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder.

The founder walks into every sales call with the plan, the script and the materials already made. Paths below are in the founder's GTM brain; its `AGENTS.md` has the map and the rules. Every step marked **AI Rob** needs AI Rob loaded first, as the brain's `AGENTS.md` says.

## Before anything

Run the checks in `${CLAUDE_PLUGIN_ROOT}/START.md`. If AI Rob isn't set up, send the founder to https://airobsnyder.com/ and stop. If Autopull isn't set up, run the `setup` automation first, then come back here.

## 1. Find the calls

* Read the calendar for today (or the call the founder named). For each meeting with someone outside the company, have **AI Rob** decide whether it's a sales call and, if so, which step of the current `gtm/sales-process.md` it is. Use the deal's history and the invite itself.
* Skip calls that already have a prep folder for this time, unless the deal changed since.
* Write non-sales meetings you skipped in today's run log, so the founder can correct you.

## 2. Get the deal ready

* **Existing deal:** read `deals/<deal>/deal.md`, its latest review and drafts, and the last prep.
* **New deal:** save anything public about the buyer's situation that the plan needs in `raw/evidence/`, as it came. Then have **AI Rob** write `deals/<person-company>/deal.md` (format in `deals/README.md`) from the invite, the email thread, the CRM and the evidence, in the same job as the plan (step 3). Never fill in a deal yourself.
* Read the seller's section of `gtm/coaching.md`.

## 3. The plan (AI Rob)

Have **AI Rob** write the call plan for this step, from the current `gtm/sales-process.md`, the deal and the case study. Save it as `deals/<deal>/prep/<YYYY-MM-DD-HHMM>/plan.md`. It covers:
* Which call this is and the one thing that has to be true by the end of it.
* What we already know about this buyer, and what we still have to find out.
* The script for this step, fitted to this buyer.
* The two or three coaching reminders that matter most for this seller on this call.
* What to do if it goes sideways (no PULL, wrong person, they ask for a pilot).

## 4. The materials (AI Rob)

Make the materials this step lists in `gtm/sales-process.md`, all in the same prep folder. Each one is its own **AI Rob** job, run in this session with AI Rob's own procedure and template for that kind of material (`${CLAUDE_PLUGIN_ROOT}/START.md` section 3). Give the job the deal, the plan, the case study and the step's current materials in `gtm/materials/<step>/` as the founder's version to fit. Never copy a file from `gtm/materials/` or an earlier prep and change words in it yourself.
* **Deck:** `deck.html`, from AI Rob's sales deck job for this call's moment, built in AI Rob's own deck template and checked the way that job says.
* **Buyer doc:** `buyer-doc.md`, for example the recap and agenda a champion forwards before call 2, from AI Rob's job for that call.
* **Agreement:** `agreement.md`, from AI Rob's order form job, at the step where the deal closes.

If AI Rob has no job or no template for one, it isn't made: no deck from an old template, no stand-in. Say so in the founder's message and follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`. If AI Rob made it but says it isn't good enough to put in front of a buyer, send it with AI Rob's note and follow `FEEDBACK.md`.

## 5. Record it

* Write the timeline line, `next_step` and any "Now" section exactly as **AI Rob** returned them with the plan.
* Add a "Call prep" section to `automations/runs/YYYY-MM-DD.md`: each call, which step (as AI Rob decided), the AI Rob jobs that ran with their version and files, and links to what they made.

## 6. Send it

Send as `${CLAUDE_PLUGIN_ROOT}/START.md` section 5 says: the files themselves, never just links.

* **Before sending:** run the check in `${CLAUDE_PLUGIN_ROOT}/START.md` section 3 on everything this run made. Anything without a true AI Rob stamp doesn't go.
* **Morning run:** send one email for the whole day. `deal-check`'s section from today's run log goes first, then one block per call: the time, who, which call, the one thing to get, the coaching reminders, and the full plan with its script pasted in, all as AI Rob wrote them. Attach each call's `deck.html`, and paste the buyer doc or agreement if the call has one.
* **Booked later today:** send that call's block, with its plan and attachments, on its own as soon as it's ready.
* **Reminder:** during the day, for each call starting within the hour, send the plan again in full (the script, the one thing to get, the coaching reminders) with the deck attached, so it's on the founder's phone when the call starts.
