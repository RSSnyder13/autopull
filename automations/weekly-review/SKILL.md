---
name: weekly-review
description: The weekly-review automation, which is what makes the sales process improve itself. Once a week it measures two things (did the founder follow the plan, and did it work), writes down what the week taught, and has AI Rob fix the highest thing that's wrong: who has PULL (the case study), then the sales process, then scripts and materials, then coaching. It applies the changes or asks first, as the founder chose, and sends AI Rob feedback on its gaps. Use for "weekly sales review", "what did we learn this week", "improve my sales process", or the weekly scheduled run.
version: 0.2.0
---

# Weekly review

> `${CLAUDE_PLUGIN_ROOT}` is the Autopull folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder.

Every week the sales process gets a little better, and the founder is told what changed and why. Paths below are in the founder's GTM brain; its `AGENTS.md` has the map and the rules. Every step marked **AI Rob** needs AI Rob loaded first, as the brain's `AGENTS.md` says.

## Before anything

Run the checks in `${CLAUDE_PLUGIN_ROOT}/START.md`. If AI Rob isn't set up, send the founder to https://airobsnyder.com/ and stop. If the factory isn't set up, run the `setup` automation first, then come back here.

## 1. Refresh the factory

Follow `factory/prompts/refresh.md`, then run `node cli.js analyze` in `factory/` and keep the result. Quote numbers only from the engine. If the factory can't run here, use whatever data is connected and say what you couldn't check.

## 2. Gather the week

Read, for the week since the last report in `reports/`:
* Every review, prep and draft in `deals/`, and the rows added to `gtm/sales.md`.
* The runs in `automations/runs/`.
* Open entries in `automations/changes.md`.
* `gtm/learnings.md` (every past week), `gtm/coaching.md`, `gtm/overrides.md` and `feedback/ai-rob.md`.

## 3. Measure: did you do it, and did it work

Always measure, from the files, never from memory. Two numbers for each step of `gtm/sales-process.md`, this week and the four weeks before:
* **Did you do it:** the share of must-dos done, from the score at the top of each review. Split by seller.
* **Did it work:** of the buyers with PULL who reached this step, how many moved on to the next one. Take the step conversions from `node cli.js analyze`, so the numbers match the factory.

Also count the drafts: sent as drafted, sent with changes, not sent (the outcome lines `deal-check` writes).

Then, for each change in `automations/changes.md` that has no result yet, have **AI Rob** judge it with these numbers: was it followed, did the number it was meant to move move, and what next (keep it, change it, or drop it). A change upstream moves everything under it, so judge it on its own number and say what else it touched. Write the result under the entry. Small numbers are fine: say how many calls it's based on, and judge anyway. If AI Rob predicted something that didn't happen, follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.

## 4. What the week taught (AI Rob)

Have **AI Rob** write this week's entry at the top of `gtm/learnings.md`: what we learned about who has PULL, about each step of the sales process, and about each seller. Have it read the past entries first and call out patterns that keep coming back.

## 5. Fix the highest thing that's wrong (AI Rob)

Have **AI Rob** go down this list and stop at the first level that's wrong, based on the measures and the learnings:
1. **Who has PULL** (`gtm/case-study.md`): we're selling to people who don't have it, or we learned who really does. For example, the buyers with PULL all have an audit inside six weeks, so target only them.
2. **The sales process** (`gtm/sales-process.md`, the steps): a step loses buyers who have PULL. For example, cutting the demo to the "your unblocked life" flow leaves room for the detailed-fit question in call 1.
3. **Scripts and materials** (the scripts, must-dos, decks and follow-ups inside each step): the step is right but what we say or show isn't working.
4. **How each seller sells** (`gtm/coaching.md`): the plan works when it's followed, and it isn't being followed.

A change at one level carries down: if the case study changes, have AI Rob update the steps, scripts, materials and coaching that depend on it in the same change. Most weeks there is one main change. Add it to `automations/changes.md` with its level, what changes, and which number we expect to move.

Changing the process never breaks the deals: the founder can rename, add or reorder steps, as long as each step still says which factory stage it gets a buyer to (see `gtm/sales-process.md`). Then, per `automations/settings.md`:
* **Sales process, scripts, materials and coaching, "apply and notify":** write a new dated version of `gtm/sales-process.md` and a new dated entry in `gtm/coaching.md`, and mark the changes applied. Tomorrow's prep uses them.
* **"Review first":** mark them suggested and ask the founder. Apply the ones they say yes to.
* **Case study:** always wait for the founder's yes, then write a new version of `gtm/case-study.md`.
* If the setting isn't filled in, ask the founder which they want and save the answer.

## 6. The report

Write `reports/weekly-YYYY-MM-DD.md` and send it where `automations/settings.md` says. Keep the message short; the report has the detail.
* **The scorecard:** one table, one row per step: did you do it, did it work, this week against the last four. Then the drafts count.
* What the week taught, in three lines.
* Last week's changes: followed or not, worked or not, and what's next for each.
* This week's change: the level it's at, what changed (and that the founder can roll it back by asking), the number it should move, and anything that needs their yes.
* The factory's bottleneck, from the engine.
* AI Rob feedback: what was sent this week, and anything waiting for the founder (see `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`).

If the factory's brief is set up, also run `node cli.js brief --notify` in `factory/`.
