---
name: hourly
description: The Sales Process hourly run. Through the working day it has AI Rob (through Skillfully) review every sales call that just ended and draft the next step, draft a reply to every buyer email, check any deal where something changed, prep calls booked since the morning, and remind the founder before each call. Each one goes to the founder by email as soon as it's ready. Use for "review my call", "review my call with ...", a pasted call transcript, "help me reply to ...", "what should I do about ...", "prep my call with ...", "make the deck for my call 2", "draft the agreement for ...", or the hourly scheduled run.
version: 0.4.0
---

# Hourly

> `${CLAUDE_PLUGIN_ROOT}` is the Sales Process folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder.

Nothing that happens during the day waits until tomorrow. AI Rob makes every judgment, through Skillfully, as `${CLAUDE_PLUGIN_ROOT}/AI-ROB.md` says. This run is a schedule; the work itself is in `${CLAUDE_PLUGIN_ROOT}/TASKS.md`.

When the founder asks for one thing ("review my call with Sarah", "help me reply to this", "make the deck for my call 2"), run only that task, for that call or deal, then send it.

## Before anything

Run the checks in `${CLAUDE_PLUGIN_ROOT}/START.md`.

## 1. What happened since the last run

Find the last "Hourly" or "Morning" section in `automations/runs/`. Everything below covers the time since then.

## 2. The work, in this order

1. **Calls that ended.** For every sales call on the calendar that ended since the last run, run "Review a call".
2. **Buyer emails.** For every unanswered email from a buyer in an open deal, run "Reply to a buyer".
3. **Deals that changed.** Run "Check the deals" for the open deals where something happened since the last run and that steps 1 and 2 didn't already cover: an email went out, a meeting was booked, cancelled or missed, the CRM changed, or a `next_step` date passed today.
4. **Calls booked since the morning.** For each call today with no prep yet, run "Prep a call".
5. **Calls in the next hour.** For each call starting within the hour, take its prep as it is. Don't make it again.

## 3. Record it

Add an "Hourly" section to `automations/runs/YYYY-MM-DD.md` with what ran, for which deals and calls, and what was sent.

## 4. Send it

First run "Triage the email" in `TASKS.md` for everything this run made. Send only what AI Rob put in, in its order, each one as soon as it's ready, as `${CLAUDE_PLUGIN_ROOT}/START.md` section 4 and `${CLAUDE_PLUGIN_ROOT}/EMAIL.md` say:
- **A call review:** one email per call. The PULL grade, the most important coaching point and the next step, copied from the review. Then the drafted follow-up in full (it's also in the founder's email drafts). The full review, and the buyer doc or agreement if there is one, are attached.
- **A reply or a deal move:** the draft in full, with one line on what's happening.
- **A call booked today:** the plan's questions for the founder and its crib sheet in the card; the full plan, the deck, and the buyer doc or agreement attached.
- **A call in the next hour:** the same again, even though the morning email had it, so everything for the call is in one place on the founder's phone: the crib sheet in the card, the full plan and the deck attached.

If nothing happened, or AI Rob left everything out, send nothing.
