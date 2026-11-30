# Autopull (by Rob Snyder)

Installs my sales process in your company, runs it for you every day, and makes it better every week.

You only do the part that needs you: being on the call with the customer.

![The Autopull loop](docs/loop.svg)

## What you're installing

- **A brain.** One private folder that holds every deal, call, review and draft, plus your case study (who has PULL and why) and your sales process. It's your CRM: your stages, in your words. If you already keep one, Autopull uses yours.
- **Four automations** that run on a schedule: prep before every call, review after every call, a daily check on every deal, and a weekly improvement.
- **The factory.** One page that shows where deals fall off and what to fix first.

The judgment (who has PULL, what to say, what to change) comes from AI Rob, which you install first.

## What it does for you

1. **Before every call:** your call plan and script, the deck, and the buyer doc or agreement, all built from your case study.
2. **On the call:** you run it, with the plan in front of you.
3. **After every call:** a review (did they have PULL, how you did against the script, how you did against what you should have done) and the follow-up and next step, drafted.
4. **Every week:** it checks whether you followed last week's changes and whether they worked, then fixes the highest thing that's wrong and tells you what changed.

Every day it also tells you which deals need you (a buyer with PULL who went quiet, an email that needs an answer) and drafts the reply. Nothing goes to a buyer without you.

## The improvement loop

- **Everything is measured, by default.** Each week you see two things: *did you do it* (did each call follow the plan) and *did it work* (did more buyers with PULL move to the next step).
- **It fixes the highest thing that's wrong.** In order: who has PULL (your case study), your sales process, your scripts and materials, how you sell. A change at the top changes everything under it, so learning who really has PULL beats polishing a script.
- **You choose how involved you are.** See every change before it goes in, or have changes go in and just get told what changed. Changes to who you sell to always wait for your yes.
- **Your process, Rob's physics.** Name your steps whatever you like and run them in any order that works for you. Some things never change: you find out whether they have PULL before you fit the product, and you fit it before you plan how they'll buy.

## What it doesn't do

Outreach and content. Autopull starts when a sales call is on your calendar.

## Install

Install AI Rob in the same app first: https://airobsnyder.com/. Then install Autopull and say **"set up Autopull"**. Setup connects your calendar, email and call recorder, audits your past calls, writes your case study and sales process, and schedules everything.

**Claude Code**

```
/plugin marketplace add RSSnyder13/autopull
/plugin install autopull@autopull
```

**Claude desktop app (Cowork):** Customize → Plugins → Add marketplace → enter `RSSnyder13/autopull`, then install **Autopull**.

**Codex**

```
codex plugin marketplace add RSSnyder13/autopull
codex plugin add autopull@autopull
```

Start a new thread after installing.

**ChatGPT and Claude.ai:** download the `autopull-*.zip` files from the latest [release](https://github.com/RSSnyder13/autopull/releases) and upload them as skills (`autopull-setup.zip` first). These apps can't run on a schedule, so each automation runs when you ask.

## What's open and what isn't

The automations, the brain and the factory are open, in this repo. AI Rob, the judgment they call, is paid and never copied here.

Questions, or what you want next: rob@reframeb2b.com
