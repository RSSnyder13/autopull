# How emails to the founder look

Every email Sales Process sends the founder (the morning email, each hourly email, the weekly review, setup's message) is built the same way, so it reads well on a phone and the founder can see in five seconds what needs them. `START.md` section 4 says what goes in it; this file says how it looks.

Formatting is never editing. Every file goes in with AI Rob's words as they are: no shortening, rewording or summarizing. Only the layout changes.

## The rules

- **Always HTML.** Send the body as HTML (`htmlBody` in Gmail, the HTML body in Outlook), built from the template below, with every style inline. Also send a plain-text version (`body`) for clients that want one. Never send Markdown symbols (`#`, `**`, `|`, `- [ ]`) in either.
- **Subject says what's inside, in facts.** `Sales Process · <run> · <day>: <what's in it>`. For example `Sales Process · Morning · Wed Dec 9: 2 deals need you, 3 calls today`, `Sales Process · Call review: Dana, Acme`, `Sales Process · Your 13:30 with Woody starts in 1 hour`.
- **"In this email" first.** A short list at the top, one line per item, each line facts only: who, company, the time, which call, and the one line AI Rob gave for it ("what to do", "the one thing to get"), copied. Mark each line with what the founder has to do: `Draft ready`, `Call at 13:30`, `Needs your yes`. This list is the only thing a founder should have to read on a busy day.
- **One card per item, action first.** Each deal, call or review gets its own card: a small label (`DEAL`, `CALL · 13:30`, `CALL REVIEW`, `WAITING ON YOU`), a title (person, company), then what it needs. Cards come in the order the run's `SKILL.md` gives.
- **Drafts look like drafts.** A drafted email to a buyer goes in a gray box with a line above it saying where it is: `In your drafts, in your thread with Dana`. Keep its own paragraphs; it should look like the email the buyer will get.
- **Full documents go last.** After the cards, a divider and `The full documents`. Each file pasted in full there (the full plan and script, the full review, the buyer doc, the agreement, the weekly report), each under its own heading. A card points down to its document ("Full plan below") instead of repeating it.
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
      <li style="margin:0 0 6px;"><b>{Who, company}</b> · {the one line AI Rob gave} · <span style="color:#1f6f43;font-weight:600;">{Draft ready / Call at 13:30 / Needs your yes}</span></li>
    </ul>
  </div>

  <!-- One card per item -->
  <div style="background:#fff;border-radius:8px;padding:20px;margin:0 0 16px;">
    <p style="margin:0 0 4px;font-size:12px;font-weight:600;color:#777;text-transform:uppercase;letter-spacing:.06em;">{DEAL / CALL · 13:30 / CALL REVIEW / WAITING ON YOU}</p>
    <h2 style="margin:0 0 12px;font-size:19px;line-height:1.3;">{Who, company}</h2>
    <p style="margin:0 0 12px;">{the card's lines, copied: what's happening, which call, the one thing to get, the coaching reminders, the PULL grade}</p>

    <!-- A drafted email -->
    <p style="margin:16px 0 6px;font-size:13px;color:#777;">In your drafts, in your thread with {name}</p>
    <div style="background:#f4f4f2;border-left:3px solid #c9c9c4;border-radius:4px;padding:14px 16px;">
      <p style="margin:0 0 12px;">{draft, one paragraph per p}</p>
    </div>

    <p style="margin:12px 0 0;font-size:14px;color:#555;">{Deck attached · Full plan below}</p>
  </div>

  <!-- The full documents -->
  <p style="margin:32px 0 12px;font-size:13px;font-weight:600;color:#777;text-transform:uppercase;letter-spacing:.06em;border-top:1px solid #d8d8d3;padding-top:20px;">The full documents</p>
  <div style="background:#fff;border-radius:8px;padding:20px;margin:0 0 16px;">
    <h2 style="margin:0 0 12px;font-size:19px;line-height:1.3;">{Document, who, company}</h2>
    {the file, rendered: h3 for its headings, p for each paragraph, ul/ol for lists, table for tables}
  </div>

  <!-- Footer -->
  <p style="margin:24px 0 0;font-size:12px;color:#999;line-height:1.6;">Saved in your brain:<br>{path}<br>{path}</p>

</div>
</div>
```

Inside a rendered file, use `<h3 style="margin:20px 0 8px;font-size:16px;">`, `<p style="margin:0 0 12px;">`, `<ul style="margin:0 0 12px;padding-left:20px;">` with `<li style="margin:0 0 6px;">`, and for a table `<table style="border-collapse:collapse;width:100%;font-size:14px;">` with `padding:6px 8px;border-bottom:1px solid #eee;text-align:left;` on each cell.

## Plain-text version

The same order: the "In this email" list, then each card, then `THE FULL DOCUMENTS`, then the paths. Section labels in capitals on their own line, a blank line between paragraphs, a line of dashes between cards, lists with `•`.

## If email isn't connected

Paste into the app's message in the same order, with the app's own formatting (headings, lists, quotes for drafts).
