# How emails to the founder look

Every email Sales Process sends the founder (the morning email, each hourly email, the weekly review, setup's message) is built the same way, so it reads well on a phone and the founder can see in five seconds what needs them. `START.md` section 4 says what goes in it; this file says how it looks.

Formatting is never editing. Every file goes in with AI Rob's words as they are: no shortening, rewording or summarizing. Only the layout changes.

## The rules

- **Always HTML.** Send the body as HTML (`htmlBody` in Gmail, the HTML body in Outlook), built from the template below, with every style inline. Also send a plain-text version (`body`) as the alternative. Never send the plain-text version alone: an instruction to send a "plain email" means no Markdown, not no HTML. Never send Markdown symbols (`#`, `**`, `|`, `- [ ]`) in either.
- **Subject says what's inside, in facts.** `Sales Process · <run> · <day>: <what's in it>`. For example `Sales Process · Morning · Wed Dec 9: 2 deals need you, 3 calls today`, `Sales Process · Call review: Dana, Acme`, `Sales Process · Your 13:30 with Woody starts in 1 hour`.
- **What goes in, and in what order, is AI Rob's.** Before building the email, the run has AI Rob triage it ("Triage the email" in `TASKS.md`). Only the items AI Rob put in get a line and a card, in AI Rob's order. The items it left out go in one small gray line above the footer, each with AI Rob's reason, copied.
- **"In this email" first.** A short list at the top, one item per entry, in AI Rob's order. Each entry starts with what the founder has to do, in green (`Call at 16:00`, `Draft ready`, `Needs your yes`), then who and the company in bold, then on its own line the one line AI Rob gave for it ("what to do", "the one thing to get"), copied. This list is the only thing a founder should have to read on a busy day.
- **One card per item, action first.** Each deal, call or review gets its own card: a small label (`DEAL`, `CALL · 13:30`, `CALL REVIEW`, `WAITING ON YOU`), a title (person, company), then what it needs. Cards come in AI Rob's triage order.
- **A card is fields, never one paragraph.** Each part of a card gets a small gray label and its own text under it: `PULL`, `What's happening`, `The one thing to get`, `Before the call`, `Coaching`, `Next step`, `Do today`. Use only the parts the card has, with the label AI Rob's file gives where it gives one. A field with several points (coaching reminders, things to check) is a list, one point per item. The text under each label is copied as AI Rob wrote it.
- **Buyer quotes look like quotes.** A line in the buyer's own words goes in a quote block (the template's `blockquote`), in the cards and in the full documents.
- **Drafts look like drafts.** A drafted email to a buyer goes in a gray box with a line above it saying where it is: `In your drafts, in your thread with Dana`, or `For Slack (#channel), not email`. Keep its own paragraphs; it should look like the email the buyer will get. Only the words the buyer will read go in the box. AI Rob's notes to the founder about the draft ("before sending", "why it changed", the reasoning) go under the box as their own field.
- **Full documents go last.** After the cards, a divider and `The full documents`. Each file pasted in full there (the full plan and script, the full review, the buyer doc, the agreement, the weekly report), each under its own heading, in the same order as the cards. A card points down to its document ("Full plan below") instead of repeating it. A draft already shown in full in its card isn't pasted again.
- **Stay under Gmail's limit.** Gmail cuts off an email past about 100 KB of HTML. If the email would pass 90 KB, attach the full documents of the last cards as `.html` files, named for what they are (`Plan - Valeriya - NRGsurf.html`), starting from the bottom, until it fits, and say in each of those cards that its document is attached.
- **Render each file's Markdown, don't flatten it.** Its headings become headings, its lists become lists, its tables become tables, its bold stays bold, and each of its paragraphs stays its own paragraph. Never run a file together into one block of text.
- **Short lines of air.** 16px text, line height 1.5, a blank space between paragraphs, max 600px wide. No color except the template's.
- **Attachments are named for what they are.** `Deck - Acme - call 2.html`, not `deck.html`. Say in the card that it's attached.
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

    <p style="margin:12px 0 0;font-size:14px;color:#555;">{Deck attached · Full plan below}</p>
  </div>

  <!-- The full documents -->
  <p style="margin:32px 0 12px;font-size:13px;font-weight:600;color:#777;text-transform:uppercase;letter-spacing:.06em;border-top:1px solid #d8d8d3;padding-top:20px;">The full documents</p>
  <div style="background:#fff;border-radius:8px;padding:20px;margin:0 0 16px;">
    <h2 style="margin:0 0 12px;font-size:19px;line-height:1.3;">{Document, who, company}</h2>
    {the file, rendered: h3 for its headings, p for each paragraph, ul/ol for lists, table for tables}
  </div>

  <!-- Left out by AI Rob's triage -->
  <p style="margin:24px 0 0;font-size:13px;color:#777;">Not in today's email: {who, company}: {AI Rob's reason, copied}</p>

  <!-- Footer -->
  <p style="margin:24px 0 0;font-size:12px;color:#999;line-height:1.6;">Saved in your brain:<br>{path}<br>{path}</p>

</div>
</div>
```

Inside a rendered file, use `<h3 style="margin:20px 0 8px;font-size:16px;">`, `<p style="margin:0 0 12px;">`, `<ul style="margin:0 0 12px;padding-left:20px;">` with `<li style="margin:0 0 6px;">`, a quote in the buyer's words as the template's `blockquote`, and for a table `<table style="border-collapse:collapse;width:100%;font-size:14px;">` with `padding:6px 8px;border-bottom:1px solid #eee;text-align:left;` on each cell.

## Plain-text version

The same order: the "In this email" list, then each card, then `THE FULL DOCUMENTS`, then what AI Rob left out, then the paths. Section labels and field labels in capitals on their own line, a blank line between paragraphs and between fields, a line of dashes between cards, lists with `•`, buyer quotes in double quotes on their own line.

## If email isn't connected

Paste into the app's message in the same order, with the app's own formatting (headings, lists, quotes for drafts).
