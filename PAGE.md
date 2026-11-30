# The sales process page

`sales-process.html` in the brain shows the founder everything Autopull runs for them on one page: their ICP, the steps of their sales process, their deals, what Autopull does for them, and how it's improving. The template is `${CLAUDE_PLUGIN_ROOT}/brain/sales-process.html`.

## When

- **Start of setup:** show it empty, before connecting anything, so the founder sees what they're going to get.
- **End of setup:** fill it in and show it.
- **After every weekly review:** fill it in again.

## How to fill it in

Rebuild the page from the brain's files. Keep the template's layout, sections and styles. Write only what the files say; never invent.

| Section | Built from |
|---|---|
| 1. Your ICP | The newest version in `gtm/case-study.md`. Mark it "waiting for your yes" if it hasn't been approved. |
| 2. The steps of your sales process | The newest version of `gtm/sales-process.md`: one card per step, in order, with its name, goal, its script, and links to its deck, follow-up and agreement in `gtm/materials/<step>/`. |
| 3. Your deals | The fields at the top of every `deals/*/deal.md` that isn't won or lost: deal, step, PULL, next step. Deals with PULL first. Below the table, the counts per step: calls held, how many had PULL, how many moved to the next step. |
| 4. What Autopull does for you | `automations/settings.md`: when each run happens and where messages go. |
| 5. How it's improving | `automations/changes.md` and `gtm/learnings.md`, newest first: what changed, why, whether it was followed, and whether it worked. |

Take the "Not set up yet" status out once setup has filled it in, and put "Last updated: YYYY-MM-DD" in its place.

A section with nothing in it yet keeps the template's empty box and its text.

## How to show it

Open the file for the founder. If the app can publish artifacts, publish it as one too and give the founder the link.
