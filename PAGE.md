# The sales process page

The sales process page shows the founder everything Autopull runs for them on one page: their ICP, the steps of their sales process, their deals, what Autopull does for them, and how it's improving. It links to the documents in the brain. It never summarizes them. The template is `${CLAUDE_PLUGIN_ROOT}/brain/sales-process.html`.

## When

- **Start of setup:** show it empty, before connecting anything, so the founder sees what they're going to get.
- **End of setup:** fill it in and show i## How to fill it in

Keep the template's layout, sections and styles. Each section is links to the real documents, wherever they live (a file in the brain, a Notion page, a Google Doc, a record in the CRM: see "Where the brain lives" in `automations/settings.md`). Never summarize or rewrite a document on the page. The only text on the page besides links is names, dates, and fields copied as they are.

| Section | Links to |
|---|---|
| 1. Your ICP | The case study (`gtm/case-study.md`), with its date, and "waiting for your yes" if it hasn't been approved. Also the setup audit in `reports/`. |
| 2. The steps of your sales process | The sales process (`gtm/sales-process.md`). Then one card per step, in order: the step's name, linked to its section of the sales process, and links to its deck, follow-up and agreement in `gtm/materials/<step>/`. |
| 3. Your deals | One row per deal that isn't won or lost: its name, linked to the deal (`deal.md` or its CRM record), then its step, PULL and next step copied from its fields. Deals with PULL first. |
| 4. What Autopull does for you | The settings (`automations/settings.md`), and when each run happens, copied from it. |
| 5. How it's improving | The latest weekly report in `reports/`, the changes (`automations/changes.md`) and the learnings (`gtm/learnings.md`). |

Take the "Not set up yet" status out once setup has filled it in, and put "Last updated: YYYY-MM-DD" in its place.

A section with nothing in it yet keeps the template's empty box and its text.

n it yet keeps the template's empty box and its text.

## How to show it

Save it as `sales-process.html` with the brain: in the brain's folder, or where the brain lives if it isn't a folder (for example as a page in Notion). Open it for the founder. If the app can publish artifacts, publish it as one too and give the founder the link; links to local files only work when the page is opened from the brain's folder, so use the documents' web links where they have them.
