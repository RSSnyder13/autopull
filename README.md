# Sales Process

A self-improving sales process that automates everything other than talking with customers, made by Rob Snyder.

If you're selling, don't want to do all the admin work, just want to meet with customers, and want your sales process to keep improving without having to figure it all out in your head, this is for you.

This handles:

* ICP definition
* Sales material creation (e.g., decks, scripts, emails)
* Sales process creation

It reviews every call and deal and iterates on your ICP and sales process based on what happens in your calls and deals.

It writes your emails for you. After every call, the follow-up is waiting in your email drafts (Gmail, etc.), in the thread with the buyer. When a buyer emails you, a reply is waiting there too. When a deal goes quiet, the nudge is already drafted. You read it, edit it if you want, and hit send. It never sends anything to a buyer on its own, and it learns from every edit you make.

It sends you a daily brief and a weekly review, as clean, easy-to-scan emails. It also preps you before calls and reviews them after.

If you don't have a GTM brain, it will create one for you. If you do have one, it will use that.

You can customize it to your heart's desire. This is a starting point that works for me, but you'll have different preferences (e.g., send updates to Slack).

Note: This uses AI Rob for sales judgment (paid, with a 5-day free trial).

## Install

**Claude Code**

```
/plugin marketplace add RSSnyder13/robs-sales-process
/plugin install sales-process@sales-process
```

**Claude desktop app:** Customize → Plugins → Add marketplace → `RSSnyder13/robs-sales-process`, then install Sales Process.

**Codex**

```
codex plugin marketplace add RSSnyder13/robs-sales-process
codex plugin add sales-process@sales-process
```

**ChatGPT and Claude on the web:** download the zip files from the latest [release](https://github.com/RSSnyder13/robs-sales-process/releases) and upload them as skills, `sales-process-setup.zip` first.

Then say "set up my sales process."

## Using it

Once it's set up, it runs on its own every morning, every hour of the workday, and every Friday (in Claude Code, the Claude desktop app, or Codex). You can also ask for things directly:

* "Prep my calls for today"
* "Review my call with Sam"
* "Help me reply to Dana"
* "What should I do about the Acme deal?"
* "Run my weekly review"

## What you need

* AI Rob, connected through Skillfully: [airobsnyder.com](https://airobsnyder.com/)
* A call recorder (Fathom, Granola, Gong, etc.) and your email and calendar

## Coming soon

Stay tuned for more "self-improving automation packs":

* Early-stage idea development and testing
* LinkedIn outbound
* Tracking towards goals

Questions: rob@reframeb2b.com · MIT license
