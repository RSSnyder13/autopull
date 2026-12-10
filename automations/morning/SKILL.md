---
name: morning
description: The Sales Process morning run. Before the day starts, it has AI Rob (through Skillfully) check every open deal, learn from what the founder sent yesterday, and prep every sales call on today's calendar (plan, script, deck, buyer doc or agreement), then sends the founder one email with all of it. Use for "prep my calls for today", "check my deals", "who's ghosting me", "what needs me today", "review my pipeline", or the weekday morning scheduled run.
version: 0.3.1
---

# Morning

> `${CLAUDE_PLUGIN_ROOT}` is the Sales Process folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder.

The founder starts the day knowing which deals need them, with every call already prepped. AI Rob makes every judgment, through Skillfully, as `${CLAUDE_PLUGIN_ROOT}/AI-ROB.md` says. This run is a schedule; the work itself is in `${CLAUDE_PLUGIN_ROOT}/TASKS.md`.

## Before anything

Run the checks in `${CLAUDE_PLUGIN_ROOT}/START.md`.

## 1. The deals

1. Run "Learn from an edit" in `TASKS.md` for the drafts from the last few days.
2. Run "Check the deals" in `TASKS.md` for every open deal.

If the founder asked only about their deals, skip step 2 and send just this.

## 2. Today's calls

Read today's calendar (or only the call the founder named). Run "Prep a call" in `TASKS.md` for every meeting with someone outside the company.

## 3. Record it

Add a "Morning" section to `automations/runs/YYYY-MM-DD.md` with:
- the deals that need the founder today, PULL first, each with what's happening in one line, what to do, and a link to the draft,
- how many open deals were checked and found fine,
- each call with its step and links to its prep,
- the meetings that were skipped as not sales calls.

## 4. Send it

First run "Triage the email" in `TASKS.md` for everything steps 1 and 2 made, and anything waiting for the founder (a case study waiting for their yes, AI Rob feedback waiting to be approved). Then send one email for the whole day, as `${CLAUDE_PLUGIN_ROOT}/START.md` section 4 and `${CLAUDE_PLUGIN_ROOT}/EMAIL.md` say, with only the items AI Rob put in, in AI Rob's order:
- **A deal move:** what's happening and what to do, with its draft pasted in full.
- **A call:** the time, who, which call, the one thing to get, the coaching reminders, with the full plan and script under "The full documents" below. Attach each call's `deck.html`, and paste in the buyer doc or agreement if the call has one.
- **Something waiting:** what it is and what the founder has to say.

If there are no calls and no deal needs a move, or AI Rob left everything out, send one line saying so.
