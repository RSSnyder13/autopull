# The sales process page

The sales process page shows the founder everything Sales Process runs for them on one page: their ICP, the steps of their sales process, their deals, what Sales Process does for them, and how it's improving. It links to the documents in the brain and opens each one inside the page. It never summarizes them. The template is `${CLAUDE_PLUGIN_ROOT}/brain/sales-process.html`.

## When

- **Start of setup:** show it empty, before connecting anything, so the founder sees what they're going to get.
- **End of setup:** fill it in and show it.
- **After every weekly review:** fill it in again.

## How to fill it in

Keep the template's layout, sections, styles and script. Each section is links to the real documents, wherever they live (a file in the brain, a Notion page, a Google Doc, a record in the CRM: see "Where the brain lives" in `automations/settings.md`). Never summarize or rewrite a document on the page. The only text on the page besides links is names, dates, and fields copied as they are.

| Section | Links to |
|---|---|
| 1. Your ICP | The case study (`gtm/case-study.md`), with its date, and "waiting for your yes" if it hasn't been approved. Also the setup audit in `reports/`. |
| 2. The steps of your sales process | The sales process (`gtm/sales-process.md`). Then one card per step, in order: the step's name, linked to its section of the sales process (`gtm/sales-process.md#<heading-slug>`), and links to its deck, follow-up and agreement in `gtm/materials/<step>/`. |
| 3. Your deals | One row per deal that isn't won or lost (or excluded in the settings): its name, linked to the deal (`deal.md` or its CRM record), then its step, PULL and next step copied from its fields. Deals with PULL first. |
| 4. What Sales Process does for you | The settings (`automations/settings.md`), and when each run happens, copied from it. |
| 5. How it's improving | The latest weekly report in `reports/`, the changes (`automations/changes.md`) and the learnings (`gtm/learnings.md`). |

**Links.** A document in the brain's folder is linked by its path relative to the brain (`gtm/case-study.md`, never a GitHub or file URL). The page's script opens a `.md` file formatted inside the page and an `.html` file (a deck) as a preview, so the founder never leaves the page. A document that lives elsewhere (Notion, Google Drive, the CRM) is linked by its web address and opens there.

Take the "Not set up yet" status out once setup has filled it in, and put "Last updated: YYYY-MM-DD" in its place.

A section with nothing in it yet keeps the template's empty box and its text.

## How to show it

Save it as `sales-process.html` with the brain: in the brain's folder, or where the brain lives if it isn't a folder (for example as a page in Notion). Opened from the brain's folder, its links open the files directly.

If the app can publish artifacts, publish it as one too and give the founder the link:

- **Carry the documents with it.** Publish every brain file the page links to alongside the page, at the same relative path (for example `gtm/case-study.md` published as `gtm/case-study.md`), so each link opens inside the page.
- **Publish the page's content, not its wrapper.** If the artifact tool adds its own document skeleton, publish a copy without the template's `<!doctype>`, `<html>`, `<head>` and `<body>` tags and the comment on the first line. The brain keeps the full file.
- **Keep the same link.** Republish to the artifact's existing URL (it's in "Where the brain lives" in `automations/settings.md`) so the founder's link keeps working, and record the URL there the first time.
- **It's a snapshot.** The published copies are the documents as of that publish. Every refresh of the page republishes them.
- **It's private.** The documents carry buyer names and deal notes. Never share the artifact or change who can open it; tell the founder that anyone they share it with can read the deals.
