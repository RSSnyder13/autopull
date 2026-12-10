# How emails to the founder look

Every email Sales Process sends the founder (the morning email, each hourly email, the weekly review, setup's message) is built the same way, so it reads well on a phone and the founder can see in five seconds what needs them. The body is short; the full documents ride along as attachments, so everything is in one email without it being one massive email. `START.md` section 4 says what goes in it; this file says how it looks.

Formatting is never editing. Every file goes in with AI Rob's words as they are: no shortening, rewording or summarizing. Only the layout changes.

## The rules

- **Always HTML.** Send the body as HTML (`htmlBody` in Gmail, the HTML body in Outlook), built from the template below, with every style inline. Also send a plain-text version (`body`) as the alternative. Never send the plain-text version alone: an instruction to send a "plain email" means no Markdown, not no HTML. Never send Markdown symbols (`#`, `**`, `|`, `- [ ]`) in either.
- **Subject says what's inside, in facts.** `Sales Process · <run> · <day>: <what's in it>`. For example `Sales Process · Morning · Wed Dec 9: 2 deals need you, 3 calls today`, `Sales Process · Call review: Dana, Acme`, `Sales Process · Your 13:30 with Woody starts in 1 hour`.
- **What goes in, and in what order, is AI Rob's.** Before building the email, the run has AI Rob triage it ("Triage the email" in `TASKS.md`). Only the items AI Rob put in get a line and a card, in AI Rob's order. The items it left out go in one small gray line above the footer, each with AI Rob's reason, copied.
- **"In this email" first.** A short list at the top, one item per entry, in AI Rob's order. Each entry starts with what the founder has to do, in green (`Call at 16:00`, `Draft ready`, `Needs your yes`, `Needs your answer`), then who and the company in bold, then on its own line the one line from the item's own file, copied: "The one thing" from a call plan, the move from a deal review, the next step from a call review. Never a line written for the email. This list is the only thing a founder should have to read on a busy day.
- **One card per item, action first.** Each deal, call or review gets its own card: a small label (`DEAL`, `CALL · 13:30`, `CALL REVIEW`, `WAITING ON YOU`), a title (person, company), then what it needs. Cards come in AI Rob's triage order.
- **A card is fields, never one paragraph.** Each part of a card gets a small gray label and its own text under it: `PULL`, `What's happening`, `The one thing to get`, `Before the call`, `Coaching`, `Next step`, `Do today`. Use only the parts the card has, with the label AI Rob's file gives where it gives one. When AI Rob's file has questions for the founder, they are the card's first field, `Needs your answer`. A field with several points (coaching reminders, things to check) is a list, one point per item. The text under each label is copied as AI Rob wrote it.
- **Buyer quotes look like quotes.** A line in the buyer's own words goes in a quote block (the template's `blockquote`), in the cards and in the attached documents.
- **Drafts look like drafts.** A drafted email to a buyer goes in a gray box with a line above it saying where it is: `In your drafts, in your thread with Dana`, or `For Slack (#channel), not email`. Keep its own paragraphs; it should look like the email the buyer will get. Only the words the buyer will read go in the box. AI Rob's notes to the founder about the draft ("before sending", "why it changed", the reasoning) go under the box as their own field.
- **A call's card carries its crib sheet.** For a call, the card shows the plan's questions for the founder, then its crib sheet, copied line for line (the call on one screen). The rest of the plan is attached.
- **Full documents are attachments.** Each full file (the plan and script, the review, the buyer doc, the agreement, the weekly report) is attached as its own HTML file, built from "The attached document" template below and named for what it is (`Plan - Dana - Acme - Dec 10 16:00.html`, `Review - Dana - Acme - Dec 10.html`). The card says what's attached ("Full plan and deck attached"). A draft to a buyer stays in the body, in its card, and isn't attached.
- **Work with no AI Rob procedure is marked.** Anything from a job `AI-ROB.md` lists as "none yet" gets one small gray line under it: "No AI Rob procedure for this yet: this part was written by analogy, not by Rob's method."
- **Render each file's Markdown, don't flatten it.** Its headings become headings, its lists become lists, its tables become tables, its bold stays bold, and each of its paragraphs stays its own paragraph. Never run a file together into one block of text.
- **Short lines of air.** 16px text, line height 1.5, a blank space between paragraphs, max 600px wide. No color except the template's.
- **Attachments are named for what they are.** `Deck - Acme - call 2.html`, not `deck.html`. The name comes from the invite (the buyer, the company, the date and time), never from the step's name, so a 30-minute call isn't sent as "15-min call". Say in the card that it's attached.
- **Paths last.** The footer lists where each file is saved, in small gray text.

## The template

Fill in the parts in `{curly braces}`, repeat a card or a document as many times as needed, and drop any part that has nothing in it.

```html
<div style="background:#f4f4f2;padding:24px 12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#1a1a1a;font-size:16px;line-height:1.5;">
<div style="max-width:600px;margin:0 auto;">

  <!-- Header -->
  <p style="margin:0 0 4px;font-size:13px;color:#777;text-transform:uppercase;letter-spacing:.06em;">Sales Process · {run}</p>
  <h1 style="margin:0 0 20px;font-size:22px;line-height:1.3;">{day, or what this email is}</h1>

  <!-- In this email -->
  <div style="background:#fff;border-radius:8px;padding:16px 20px;margin:0 0 16px;">
    <p style="margin:0 0 8px;font-weight:600;">In this email</p>
    <ul style="margin:0;padding-left:20px;">
      <li style="margin:0 0 10px;"><span style="color:#1f6f43;font-weight:600;">{Call at 16:00 / Draft ready / Needs your yes}</span> · <b>{Who, company}</b><br>{the one line AI Rob gave}</li>
    </ul>
  </div>

  <!-- One card per item -->
  <div style="background:#fff;border-radius:8px;padding:20px;margin:0 0 16px;">
    <p style="margin:0 0 4px;font-size:12px;font-weight:600;color:#777;text-transform:uppercase;letter-spacing:.06em;">{DEAL / CALL · 13:30 / CALL REVIEW / WAITING ON YOU}</p>
    <h2 style="margin:0 0 12px;font-size:19px;line-height:1.3;">{Who, company}</h2>

    <!-- Questions for the founder, always first when there are any -->
    <p style="margin:0 0 2px;font-size:13px;font-weight:600;color:#b3261e;">Needs your answer</p>
    <ul style="margin:0 0 14px;padding-left:20px;"><li style="margin:0 0 6px;">{question}: {what it changes}</li></ul>

    <!-- A call's crib sheet, line for line -->
    <div style="background:#f4f4f2;border-radius:4px;padding:14px 16px;margin:0 0 14px;font-size:15px;">
      <p style="margin:0 0 2px;font-size:12px;font-weight:600;color:#777;text-transform:uppercase;letter-spacing:.06em;">{crib sheet label}</p>
      <p style="margin:0 0 10px;">{crib sheet line}</p>
    </div>

    <!-- One field per part of the card -->
    <p style="margin:0 0 2px;font-size:13px;font-weight:600;color:#777;">{PULL / What's happening / The one thing to get / Coaching / Next step}</p>
    <p style="margin:0 0 14px;">{that part, copied}</p>

    <!-- A field with several points -->
    <p style="margin:0 0 2px;font-size:13px;font-weight:600;color:#777;">{Coaching}</p>
    <ol style="margin:0 0 14px;padding-left:20px;"><li style="margin:0 0 6px;">{one reminder}</li></ol>

    <!-- A buyer quote -->
    <blockquote style="margin:0 0 14px;padding:2px 0 2px 14px;border-left:3px solid #1f6f43;color:#333;font-style:italic;">{the buyer's words}</blockquote>

    <!-- A drafted email -->
    <p style="margin:16px 0 6px;font-size:13px;color:#777;">In your drafts, in your thread with {name}</p>
    <div style="background:#f4f4f2;border-left:3px solid #c9c9c4;border-radius:4px;padding:14px 16px;">
      <p style="margin:0 0 12px;">{draft, one paragraph per p}</p>
    </div>
    <p style="margin:14px 0 2px;font-size:13px;font-weight:600;color:#777;">Before sending</p>
    <ul style="margin:0 0 12px;padding-left:20px;"><li style="margin:0 0 6px;">{AI Rob's notes on the draft, copied}</li></ul>

    <p style="margin:12px 0 0;font-size:14px;color:#555;">{Full plan and deck attached}</p>

    <!-- Only for work from a job with no AI Rob procedure -->
    <p style="margin:8px 0 0;font-size:12px;color:#999;">No AI Rob procedure for this yet: this part was written by analogy, not by Rob's method.</p>
  </div>

  <!-- Left out by AI Rob's triage -->
  <p style="margin:24px 0 0;font-size:13px;color:#777;">Not in today's email: {who, company}: {AI Rob's reason, copied}</p>

  <!-- Footer -->
  <p style="margin:24px 0 0;font-size:12px;color:#999;line-height:1.6;">Saved in your brain:<br>{path}<br>{path}</p>

</div>
</div>
```

## The attached document

Each full document is its own HTML file, so it opens with one tap on a phone and prints cleanly:

```html
<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{Document, who, company, date}</title></head>
<body style="margin:0;background:#f4f4f2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#1a1a1a;font-size:16px;line-height:1.5;">
<div style="max-width:680px;margin:0 auto;padding:24px 16px;">
  <p style="margin:0 0 4px;font-size:13px;color:#777;text-transform:uppercase;letter-spacing:.06em;">Sales Process · {Plan / Review / Buyer doc / Agreement / Weekly report}</p>
  <h1 style="margin:0 0 20px;font-size:22px;line-height:1.3;">{Who, company · date and time}</h1>
  <div style="background:#fff;border-radius:8px;padding:20px;">
    {the file, rendered: h3 for its headings, p for each paragraph, ul/ol for lists, table for tables}
  </div>
  <p style="margin:16px 0 0;font-size:12px;color:#999;">Saved in your brain: {path}</p>
</div>
</body></html>
```

Inside a rendered file, use `<h3 style="margin:20px 0 8px;font-size:16px;">`, `<p style="margin:0 0 12px;">`, `<ul style="margin:0 0 12px;padding-left:20px;">` with `<li style="margin:0 0 6px;">`, a quote in the buyer's words as the template's `blockquote`, and for a table `<table style="border-collapse:collapse;width:100%;font-size:14px;">` with `padding:6px 8px;border-bottom:1px solid #eee;text-align:left;` on each cell.

## Plain-text version

The same order: the "In this email" list, then each card, then what AI Rob left out, then the paths. The full documents are the same attachments. Section labels and field labels in capitals on their own line, a blank line between paragraphs and between fields, a line of dashes between cards, lists with `•`, buyer quotes in double quotes on their own line.

## If email isn't connected

Paste into the app's message in the same order, with the app's own formatting (headings, lists, quotes for drafts), and paste the full documents in after the cards, since there's nothing to attach them to.
