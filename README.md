# Sales Process

**A self-improving sales process that does everything except talk to your customers.** Made by Rob Snyder.

If you're selling, you want to spend your time with customers. Not prepping calls, writing follow-ups, chasing deals that went quiet, or trying to work out in your head what to change about your pitch. Sales Process does all of that for you, and gets better every week from what actually happens on your calls.

```
Install it  →  say "set up my sales process"  →  get your first morning email tomorrow
```

## What it does for you

**On day one,** it goes through your past calls, emails and deals and builds:
- your ICP: who has a real reason to buy from you, and why,
- your sales process: the steps, and a script for each one,
- the materials for every step: decks, follow-up emails, and an agreement for the close,
- an audit of every deal you have open.

**Every morning,** one email with everything for the day: each sales call with its plan, script and deck, and every deal that needs you, with the next move already drafted.

**After every call,** a review of how it went and what to do next, with the follow-up email waiting in your drafts.

**Through the day,** a drafted reply to every email a buyer sends, and a reminder with your plan before each call.

**Every week,** it looks at what happened and changes your ICP, your scripts or your materials to fix what isn't working. It also checks whether you followed your script, and whether the script should change to fit how you sell, or how you sell should change to fit the script. Then it checks whether last week's changes worked.

Everything lands in your inbox, ready to read on your phone. Nothing goes to a buyer without you: it drafts, you send.

### What a morning email looks like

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
*(An example. Yours is built from your own deals.)*

## How it works

Three parts:

1. **Your GTM brain.** Your ICP, your sales process, every deal, every review, and what changed each week. If you already keep these somewhere (a folder, a repo, Notion, Google Drive, your CRM), it uses that. If not, it creates one.
2. **AI Rob, for every judgment.** Who has a real reason to buy, what to say on a call, what to do about a deal, what to change: all of it comes from [AI Rob](https://airobsnyder.com/), Rob's method as a skill, loaded fresh every time and given everything your brain knows about the deal. The automations never make those calls themselves.
3. **Four automations** that do the rest: setup, a morning run, an hourly run during the working day, and a weekly run. They gather your calls and emails, ask AI Rob, file the answers in your brain, and send them to you.

## Before you start

- **AI Rob.** Sales Process runs on it. It's paid, with a 5-day free trial and no credit card needed. Get it at [airobsnyder.com](https://airobsnyder.com/), then connect Skillfully in the app you'll use.
- **Your calls and email.** A call recorder (Fathom, Granola, Gong, or any other) plus your email and calendar. A CRM and your docs help, but aren't needed.
- **An app that can run on a schedule** for the automatic part: Claude Code, the Claude desktop app, or Codex. In ChatGPT or Claude on the web, it runs when you ask.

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

Start a new chat, then say **"set up my sales process"**. Setup asks you almost nothing. It builds everything from your own calls, shows it to you on one page, and only then asks what's different from how you see it. Your ICP never changes without your yes.

## Make it yours

This is a starting point that works for me. You'll want things your way. Tell it, in plain words:
- "Send my updates to Slack instead of email."
- "Ask me before you change a script."
- "Skip the morning email on Fridays."
- "That's not how I want to run call 2." It writes that down and does it your way from then on.

Or edit `automations/settings.md` in your brain. For bigger changes, fork this repo. The one rule to keep: the automations do the legwork and AI Rob makes the calls (see `AGENTS.md`).

## Your data

Your brain is yours: it lives in your own folder, repo, Notion, Drive or CRM. To do a job, AI Rob sees what that job needs. Skillfully, which serves AI Rob, keeps a record of how AI Rob is used, with names taken out, so I can keep making it better.

## Coming next

More self-improving automation packs, built the same way:
- testing an early-stage idea,
- LinkedIn outbound,
- tracking toward your goals.

## Questions

Email me at rob@reframeb2b.com.

MIT license.
