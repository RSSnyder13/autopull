---
name: call-review
description: The call-review automation. After every sales call it gets the transcript, has AI Rob run an extreme deal review (PULL, coaching, lessons on the case study and the sales process, the next step), drafts the next step (recap or follow-up email, buyer doc, agreement), and files everything in the deal's folder. Use for "review my call", "review my call with ...", when the founder pastes a transcript, when a sales call was just recorded, or the hourly scheduled run.
version: 0.3.0
---

# Call review

> `${CLAUDE_PLUGIN_ROOT}` is the Autopull folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder.

Every sales call ends with a review and the next step already drafted. Paths below are in the founder's GTM brain; its `AGENTS.md` has the map and the rules. Every step marked **AI Rob** needs AI Rob loaded first, as the brain's `AGENTS.md` says.

## Before anything

Run the checks in `${CLAUDE_PLUGIN_ROOT}/START.md`. If AI Rob isn't set up, send the founder to https://airobsnyder.com/ and stop. If Autopull isn't set up, run the `setup` automation first, then come back here.

## 1. Find the calls to review

* The call the founder named or pasted, or, on the hourly run, every sales call on the calendar that ended since the last "Call review" section in `automations/runs/`.
* Get each transcript from the call recorder. If it isn't there yet, leave it for the next run. If it still isn't there three hours after the call, ask the founder for it once.
* Skip calls that already have a review folder.

## 2. The review (AI Rob)

Have **AI Rob** run extreme deal review on the call, with the deal's history, the prep plan for this call, and the current `gtm/sales-process.md` and `gtm/case-study.md`. Save it as `deals/<deal>/reviews/<YYYY-MM-DD-HHMM>/review.md`. It covers:
* **PULL:** the grade and the deciding evidence, in the buyer's words. What this call says about who has PULL (the case study).
* **Against the script:** how the seller did against the plan and script for this call.
* **Against what should have happened:** what the seller should have done instead, for this seller by name.
* **Sales process:** whether this step of the process itself worked.
* **Next step:** what has to happen next, by when, and who does it.

## 3. Draft the next step (AI Rob)

Have **AI Rob** draft whatever the next step needs, in the same review folder, starting from `gtm/writing.md`: `follow-up.md` (the recap or follow-up email), and `buyer-doc.md` or `agreement.md` if the next step calls for them. Each is its own AI Rob job, run with AI Rob's own procedure and template for it (`${CLAUDE_PLUGIN_ROOT}/START.md` section 3). Never copy an earlier follow-up or a file from `gtm/materials/` and change words in it. If AI Rob has no job for one, it isn't made.

* If email is connected and `automations/settings.md` allows email drafts, also put the follow-up in the founder's drafts, as a reply in the thread with this buyer.
* Draft, never send, unless `automations/settings.md` says otherwise.

## 4. Update the deal

* Ask **AI Rob**, as part of the review job, for the deal update and the `gtm/sales.md` row. Write them exactly as returned: the fields (`stage`, `pull`, `next_step`, `last_contact`), a new "Now" section linking the review, the timeline line, and the row. `stage` is the founder's own step name from `gtm/sales-process.md`.
* Add a "Call review" section to `automations/runs/YYYY-MM-DD.md`.

## 5. Send it

Run the check in `${CLAUDE_PLUGIN_ROOT}/START.md` section 3 first. Then one email per call, as soon as it's ready, as `${CLAUDE_PLUGIN_ROOT}/START.md` section 5 says: the PULL grade, the most important coaching point and the next step, copied from the review, then the drafted follow-up in full (it's also in the founder's email drafts), and the buyer doc or agreement if there is one. The full review goes below, under its own heading.

If AI Rob had nothing for something that happened on the call, or the founder rewrites the draft, follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.
