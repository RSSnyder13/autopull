---
name: deal-check
description: The deal-check automation. Every morning it goes through every open deal and finds the ones that need the founder today (a buyer with PULL who went quiet, a next step that slipped, a call that ended with nothing booked, a deal that stalled), asks AI Rob what to do about each, and drafts the move. Through the day it drafts a reply to every email a buyer sends. It also checks what the founder did with yesterday's drafts. Use for "check my deals", "who's ghosting me", "what should I do about ...", "help me reply to ...", "review my pipeline", or the morning and hourly scheduled runs.
version: 0.3.0
---

# Deal check

> `${CLAUDE_PLUGIN_ROOT}` is the Autopull folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder.

No deal goes quiet, and no buyer email goes unanswered, without the founder knowing what to do about it. Paths below are in the founder's GTM brain; its `AGENTS.md` has the map and the rules. Every step marked **AI Rob** needs AI Rob loaded first, as the brain's `AGENTS.md` says.

## Before anything

Run the checks in `${CLAUDE_PLUGIN_ROOT}/START.md`. If AI Rob isn't set up, send the founder to https://airobsnyder.com/ and stop. If Autopull isn't set up, run the `setup` automation first, then come back here.

## 1. Look at every open deal

For every `deals/*/deal.md` that isn't closed or lost:
* Read the fields, the "Now" section and the latest review.
* Gather what happened since: emails in and out with this buyer (read each message in full, not only the newest or a preview), meetings booked or held, payments, CRM changes. These are inputs for AI Rob. Any change to the deal (`last_contact`, `stage`, "Now", timeline lines) is written from AI Rob's answer in steps 4 and 5, never by you.

## 2. Buyer emails (AI Rob)

For every email from a buyer in an open deal that came in since the last run and hasn't been answered: have **AI Rob** draft the reply, with the deal's history, its latest review and `gtm/writing.md`. Save it as `deals/<deal>/drafts/YYYY-MM-DD-reply.md`, and in the founder's email drafts if `automations/settings.md` allows. On the hourly run, send each one to the founder as soon as it's ready, with the full draft in the message (`${CLAUDE_PLUGIN_ROOT}/START.md` section 5). This is the only step the hourly run does.

## 3. What happened to the drafts

For every draft in `deals/*/drafts/` and `deals/*/reviews/*/` from the last few days that has no outcome yet, find what the founder actually sent (sent mail, and the draft in their email drafts if they edited it there). Save the sent version as it went in `raw/sent/<deal>/YYYY-MM-DD-<draft name>.md`.

Then give **AI Rob** the draft, the sent version and `gtm/writing.md`, and ask it (job: learn from the founder's edit):
* The outcome line to write under the draft: `Outcome (YYYY-MM-DD): sent as drafted / sent with changes / not sent`, and for changes, what the founder changed.
* What the change says about how the founder writes to buyers (tone, length, what they always cut or add, how they say the price, how they sign off). If it says something new, AI Rob writes a new dated entry at the top of `gtm/writing.md`. Every later draft starts from it, so the next one is closer to what the founder would send.
* Whether the change says something about the deal or the step itself (a different next step, a different offer) that the weekly review should look at.

If the founder rewrote most of it, also follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`. The weekly review reads these lines and `gtm/writing.md`.

## 4. Find the ones that need the founder (AI Rob)

Have **AI Rob** decide which deals need a move today. Look for:
* A buyer who went quiet, judged against what's normal at this step. Quiet with PULL comes first.
* A `next_step` whose date has passed.
* A call that ended with no next meeting booked.
* A deal with no movement for 45 days.
* A deal graded no PULL that is still taking the founder's time.

## 5. Decide and draft the move (AI Rob)

For each deal that needs a move, ask **AI Rob** what to do about it, with the deal's history and latest review. Then:
* Have **AI Rob** draft the move (a follow-up, a re-plan of the next step, going to another person on the buying team, or closing the deal out), starting from `gtm/writing.md`, as `deals/<deal>/drafts/YYYY-MM-DD-<move>.md`.
* If email is connected and `automations/settings.md` allows email drafts, also put it in the founder's drafts, in the thread with this buyer.
* Write the timeline line, `next_step` and the new "Now" section in `deal.md` exactly as AI Rob returned them.
* If AI Rob closes a deal out, set its `stage` to `lost` with the reason. Never delete it.

If AI Rob has no answer for the situation, follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.

## 6. Send it

Add a "Deal check" section to `automations/runs/YYYY-MM-DD.md`, copied from AI Rob's answers in steps 3 to 5: the deals that need the founder today, with PULL ones first. For each one: what's happening in one line, what to do, and the link to the draft. Also list how many open deals were checked and found fine, and the AI Rob jobs that ran with their version and files. Before it goes anywhere, run the check in `${CLAUDE_PLUGIN_ROOT}/START.md` section 3.

* **Morning run:** don't send anything. `call-prep` runs next and sends this section in the same message.
* **Run on its own:** send the section as `${CLAUDE_PLUGIN_ROOT}/START.md` section 5 says, with every draft pasted in full.
