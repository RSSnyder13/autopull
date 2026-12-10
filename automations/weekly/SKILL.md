---
name: weekly
description: The Sales Process weekly run, which is what makes the sales process improve itself. Once a week it gathers the week, has AI Rob (through Skillfully) judge whether last week's changes were followed and worked, find the bottleneck in the sales process (no PULL, PULL but not buying, and so on), and change the case study, the sales process (steps, scripts, materials, follow-ups) or the coaching to fix it. It applies the changes or asks first, as the founder chose, and sends AI Rob feedback on its gaps. Use for "did I follow my script", "should I change my script or how I run calls", "weekly sales review", "what did we learn this week", "improve my sales process", or the weekly scheduled run.
version: 0.3.1
---

# Weekly

> `${CLAUDE_PLUGIN_ROOT}` is the Sales Process folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder.

Every week the sales process gets a little better, and the founder is told what changed and why. Paths below are in the founder's GTM brain; its `AGENTS.md` has the map and the rules. Every step marked **AI Rob** is a job run through Skillfully, as `${CLAUDE_PLUGIN_ROOT}/AI-ROB.md` says, with the brain's context for the sales process as a whole ("Give AI Rob the context" in that file) and what step 1 gathers. This run makes AI Rob's "weekly review" job (steps 2 to 5) and, when the materials change, its "step materials" job.

## Before anything

Run the checks in `${CLAUDE_PLUGIN_ROOT}/START.md`.

## 1. Gather the week

You only read and count here. No judgment. Read, for the week since the last report in `reports/`:
* Every review, prep and draft in `deals/`, the rows added to `gtm/sales.md`, and the outcome line under each draft.
* The runs in `automations/runs/`.
* Open entries in `automations/changes.md`.
* `gtm/case-study.md`, `gtm/sales-process.md`, `gtm/learnings.md` (every past week), `gtm/writing.md`, `gtm/coaching.md`, `gtm/overrides.md` and `feedback/ai-rob.md`.

Count, for each step of `gtm/sales-process.md`, this week and the four weeks before: calls held, how many had PULL, and how many moved to the next step. Take these from `gtm/sales.md` and the deal fields.

## 2. Last week's changes (AI Rob)

For each change in `automations/changes.md` that has no result yet, give **AI Rob** the change, the counts and the week's reviews and drafts, and ask it whether the change was followed, whether it worked, and whether to keep it, roll it back or tweak it. Write AI Rob's answer under the entry.

## 3. The script versus how the founder sells (AI Rob)

Whether the founder followed the script, and if not, whether that matters. Skip this step if no sales call was reviewed since the last report.

1. **Gather.** For every step of `gtm/sales-process.md`, collect every call reviewed since that step's script last changed, not only this week's. For each call: the script it was prepped with (its `plan.md`), the review's "against the script" section, the call's outcome (PULL, and whether it moved to the next step), and the transcript.
2. **Ask AI Rob** for the "script versus approach" job, step by step, with all of that and each seller's section of `gtm/coaching.md`. Ask it:
   - where the seller follows the script, and where they keep doing something else instead, across calls (not one-offs), in their own words from the transcripts,
   - whether each difference matters: what happened on calls where they followed the script compared with calls where they didn't,
   - for each difference that matters, whether to change the script to fit how the founder sells, change how the founder sells to fit the script, or change both, and why,
   - the new script text, the new coaching entry, or both.
3. **Apply it** as step 6 says for script and coaching changes: add each change to `automations/changes.md`, then apply it or ask first, per `automations/settings.md`. Next week's step 2 checks whether it worked.

## 4. The bottleneck (AI Rob)

Ask **AI Rob** to run its weekly plan: find the bottleneck. Give it everything from steps 1 to 3, and no pipeline numbers (outreach, replies, meetings booked). Tell it that Sales Process covers the sales process from the first meeting on, so the bottleneck has to be inside that, in the sales process or the deals already in it. Pipeline and the number of first meetings are never the bottleneck here.

If there were no sales calls and no deal moved this week, there's nothing new to judge. Skip steps 3 to 6, change nothing, and say so in one line in the report: "No sales calls this week, so the sales process stays as it is." If there were few, AI Rob works from what there is: the calls, the deals still open, and the past weeks.

Take AI Rob's answer as the bottleneck, as it gave it, for example "most buyers we talk to don't have PULL" or "buyers with PULL aren't buying after call 2". Don't choose or reword it.

## 5. What the week taught (AI Rob)

Have **AI Rob** write this week's entry at the top of `gtm/learnings.md`, with the bottleneck. Give it the past entries so it can call out what keeps coming back.

## 6. Fix the bottleneck (AI Rob)

Ask **AI Rob** for the changes that fix the bottleneck it found, and only that, building on any script or coaching change from step 3 rather than repeating it, each with what changes and what we expect to see. Depending on the bottleneck, that's the case study (who has PULL and where it repeats), the steps, scripts and follow-ups in `gtm/sales-process.md` and the materials in `gtm/materials/`, or a seller's coaching. When the case study changes, AI Rob also updates the parts of the sales process and coaching that depend on it.

Add each change to `automations/changes.md` as AI Rob wrote it. Then, per `automations/settings.md`:
* **Sales process, scripts, materials and coaching, "apply and notify":** write AI Rob's new version of `gtm/sales-process.md` and its new entry in `gtm/coaching.md`, and mark the changes applied. Tomorrow's prep uses them.
* **"Review first":** mark them suggested and ask the founder. Apply the ones they say yes to.
* **Case study:** always wait for the founder's yes, then write AI Rob's new version of `gtm/case-study.md`.
* If the setting isn't filled in, ask the founder which they want and save the answer.

## 7. The report

Write `reports/weekly-YYYY-MM-DD.md` and email it as `${CLAUDE_PLUGIN_ROOT}/START.md` section 4 says: AI Rob's summary of the week on top (ask for it with the weekly review job; don't write your own), then the full report pasted below it. When AI Rob changed the sales process, a script, a material or the coaching, paste the new version of what changed too.
* The bottleneck, as AI Rob gave it, and the counts per step, this week and last.
* What the week taught, in three lines.
* The script versus how the founder sells: for each step, where the founder departs from the script, whether AI Rob thinks it matters, and what it changed (the script, the approach, or both), with the new script text or coaching pasted in.
* Last week's changes: followed or not, worked or not, and kept, rolled back or tweaked.
* This week's changes: what was applied (and that the founder can roll any back by asking), and what needs their yes.
* How the founder writes: what `gtm/writing.md` learned from this week's edits to drafts, and whether the materials' follow-up templates should change to match (AI Rob decides; apply per the settings above).
* AI Rob feedback: what was sent this week, and anything waiting for the founder (see `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`).

Then update the sales process page, as `${CLAUDE_PLUGIN_ROOT}/PAGE.md` says, and link it in the message.
