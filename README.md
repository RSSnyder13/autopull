# Autopull (by Rob Snyder)

This is how to implement PULL in your sales process, without having to think about it.

## What you're installing

- **Setup:** sets up your brain, or uses the one you have (a folder, Notion, or your CRM), connects your calls, email and calendar, and runs an audit of your sales: who has PULL, who your ICP is, and what your sales process should be.
- **Automations** that run every morning, every hour of the working day, and every week. Every judgment comes from AI Rob, through Skillfully, so you always get Rob's latest.
- **One page** that links to it all: your ICP, the steps of your sales process, your deals, and how it's improving.

## What it does for you

- **Your day:** every morning, what you need for every sales call and every deal.
- **Before your calls:** the script and plan for the call, and the deck.
- **After your calls:** a review of the call and the next step, drafted.
- **Your deals:** tells you who's gone quiet and what to do, and drafts replies to buyers.
- **Your week:** analyzes everything, suggests changes to your ICP, your sales process and your coaching, then checks whether you followed them and whether they worked. You can have the changes made for you and just be told what changed.

## Install

**First, AI Rob.** Autopull runs on AI Rob, through the Skillfully connector. Set it up at https://airobsnyder.com/ and connect Skillfully in the app you'll use. Autopull won't run without it.

Then install Autopull, and say **"set up Autopull"**.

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

**ChatGPT and Claude.ai:** download the `autopull-*.zip` files from the latest [release](https://github.com/RSSnyder13/autopull/releases) and upload them as skills (`autopull-setup.zip` first), and connect Skillfully there too. If the app can't run tasks on a schedule, ask for each run yourself ("run my morning", "review my call", "run my weekly").

Questions, or what you want next: rob@reframeb2b.com
