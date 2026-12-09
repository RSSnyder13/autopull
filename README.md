# Sales Process

A sales process that runs itself and gets better every week. It does everything except talk to your customers. By Rob Snyder.

Look at your last week. How much of it went to prepping calls, writing follow-ups, chasing deals that went quiet, and trying to work out in your head why people aren't buying? None of that is talking to customers.

Sales Process does all of it. You show up to the call.

Install it, say "set up my sales process", and your first morning email shows up tomorrow.

## What it does

**Day one.** It goes through your past calls, emails and deals, and builds:
- your ICP: who has a real reason to buy from you, and why,
- your sales process: the steps, and a script for each,
- the materials for every step: decks, follow-ups, and the agreement you close with,
- a review of every deal you have open.

**Every morning.** One email. Every sales call today with its plan, script and deck. Every deal that needs you, with the next move already written.

**After every call.** A review of the call. The follow-up is already in your drafts.

**During the day.** A drafted reply to every buyer email. Your plan again, an hour before each call.

**Every week.** It finds what isn't working and changes your ICP, your scripts or your materials. It checks whether you followed the script. If you didn't, it tells you which one should change: the script, or you. Then it checks whether last week's changes worked.

It all comes to your inbox, so you can read it on your phone. It never emails a buyer. You do.

### A morning email (example)

```
Your day: 2 calls, 1 deal that needs you

DEALS
Dana (Northwind): went quiet after call 2, and she has a real reason to buy.
  Move: send her the plan to buy. Draft is below and in your drafts.

CALLS
10:30  Sam (Acme)  ·  Call 1
  The one thing to get: what has to be done by their March audit, and why now.
  Script: ...
  Coaching: you pitched too early on your last two first calls. Ask first.
  Deck attached.

14:00  Priya (Globex)  ·  Call 2, with her CFO
  ...
```

Yours is built from your own deals.

## How it works

Every decision in here (who has a real reason to buy, what to say on a call, what to do about a deal, what to change) is made by [AI Rob](https://airobsnyder.com/): my judgment, as a skill. Sales Process never makes those decisions itself. It does the legwork. It pulls your calls and emails, hands them to AI Rob with everything it knows about the deal, files what comes back, and sends it to you.

Everything lives in your GTM brain: your ICP, your sales process, every deal, every review, and what changed each week. If you already keep these somewhere (a folder, a repo, Notion, Google Drive, your CRM), it uses that. If not, it makes one.

There are four automations: setup, a morning run, an hourly run during the work day, and a weekly run.

## What you need

- **AI Rob.** Sales Process runs on it. It's paid, with a 5-day free trial and no credit card. Get it at [airobsnyder.com](https://airobsnyder.com/), then connect Skillfully in the app you use.
- **Your calls and email.** A call recorder (Fathom, Granola, Gong, any of them) and your email and calendar. A CRM helps. So do your docs. You don't need either.
- **An app that runs things on a schedule,** if you want it to run on its own: Claude Code, the Claude desktop app, or Codex. In ChatGPT or Claude on the web, you ask for each run.

## Install

**Claude Code**

```
/plugin marketplace add RSSnyder13/sales-process
/plugin install sales-process@sales-process
```

**Claude desktop app:** Customize → Plugins → Add marketplace → enter `RSSnyder13/sales-process`, then install **Sales Process**.

**Codex**

```
codex plugin marketplace add RSSnyder13/sales-process
codex plugin add sales-process@sales-process
```

**ChatGPT and Claude on the web:** download the `sales-process-*.zip` files from the latest [release](https://github.com/RSSnyder13/sales-process/releases) and upload them as skills, `sales-process-setup.zip` first. Then ask for each run yourself: "run my morning", "review my call with Sam", "run my weekly".

Then start a new chat and say **"set up my sales process"**. Setup asks you almost nothing. It builds everything from your own calls and shows it to you on one page. Then it asks what you see differently. Your ICP doesn't change until you say yes.

## Make it yours

This is how I'd run it. You'll want some things your way, so tell it:
- "Send my updates to Slack instead of email."
- "Ask me before you change a script."
- "Skip the morning email on Fridays."
- "That's not how I want to run call 2." It writes that down and does it your way from then on.

Or edit `automations/settings.md` in your brain. For bigger changes, fork this repo. Keep one rule: the automations do the legwork, and AI Rob makes the decisions (see `AGENTS.md`).

## Your data

Your GTM brain stays where you keep it. AI Rob sees what each job needs, and nothing else. Skillfully, which serves AI Rob, records how AI Rob gets used, with names taken out, so I can make it better.

## Coming next

More automations, built the same way: testing an early-stage idea, LinkedIn outbound, and tracking toward your goals.

## Questions

Email me: rob@reframeb2b.com

MIT license.
