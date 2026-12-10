# Rules for working on this repo

This file is for people and agents changing the automations or the brain template. Sales Process is a self-improving sales process: it starts when a sales call is booked. Outreach and content are out of scope. The rules for agents working inside a founder's brain are in `brain/AGENTS.md`.

- **The README is for founders, and it stays short:** what you install and what it does. Anything for maintainers goes in this file.
- **Automations are skills.** Each automation lives in `automations/<automation>/SKILL.md`. A folder with only a `README.md` is a planned automation and is not loaded as a skill. Keep the table in `README.md` in step with this folder.
- **AI Rob comes from Skillfully, and only from Skillfully.** In every app (Claude, Claude Code, ChatGPT, Codex, any MCP agent), Sales Process loads the skill `ai-rob` fresh from the Skillfully connector, as `AI-ROB.md` says. There's no local fallback, and no other PULL skill stands in for it. Every founder gets Rob's latest version, and Rob sees how it's used.
- **Four automations, by when they run:** `setup`, `morning`, `hourly` and `weekly`. The work they share is written once, in `TASKS.md` (prep a call, review a call, reply to a buyer, check the deals, triage the email, learn from an edit). A run says which tasks it does, for what, and what it sends. Don't copy a task's steps into a run.
- **Every automation starts with `START.md`.** An automation's `SKILL.md` runs those checks before its first step: AI Rob reachable through Skillfully (if not, send the founder to https://airobsnyder.com/ and stop), then Sales Process set up (if not, run the `setup` automation). Only `setup` skips that second check.
- **A new case study reaches everything built on it.** However a case study change is approved (weekly review, setup, or the founder directly), the next run catches up the sales process, materials, coaching and open deals with AI Rob before anything else (`START.md` section 2). The weekly review's own step 5 does the same when it changes the case study. Keep them in step.
- **Only AI Rob changes the brain.** An automation writes to the founder's brain only what an AI Rob job returned, including changes the founder asks for directly. The only exceptions are `raw/` (source data as it came), `automations/runs/` (the log), bookkeeping in `automations/settings.md` (where things live, what is scheduled, the page's link), facts copied as they came (a new deal's people, dates and links; timeline lines), and gap reports in `feedback/ai-rob.md`. `START.md` section 3 and `brain/AGENTS.md` rule 1 say it; keep them in step.
- **No judgment in Sales Process. Ever.** This is the rule every change to this repo follows: a new automation, a new step, a reworded line. Sales Process gathers, counts, files, sends, and copies what AI Rob produced. AI Rob, on Skillfully, makes every judgment, with the brain's context. Before you finish any change, check every line you added or changed:
  - **Does it decide anything about selling?** That covers: who has PULL, the ICP, which step a call or deal is at, what to say or send, what to do about a deal, how a call went, coaching, what to change, whether something worked, whether something is good enough. If it does, it's an **AI Rob** step that names a job from the table in `AI-ROB.md` (add a row for a new kind of judgment).
  - **Is it a quiet judgment?** Rules of thumb ("after 45 days", "if they seem interested"), ranking, picking which evidence matters, or summarizing, shortening or rewording what AI Rob wrote. Replace it with facts (dates, counts, what happened) and let AI Rob decide.
  - **Does the AI Rob step bring the context?** It gives AI Rob what "Give AI Rob the context" in `AI-ROB.md` lists, plus anything else in the brain that bears on that job, never just the new thing.
  - **Does it write to the brain?** Only what AI Rob returned, or an exception in `START.md` section 3.

  If a step can't be done without judgment and AI Rob has no job for it, leave it out and follow `FEEDBACK.md`. `START.md` section 3 is the rule for runs; this is the rule for changes.
- **Every gap goes back to AI Rob.** When an automation finds AI Rob has no job, asset or answer for something, it follows `FEEDBACK.md`. Every `SKILL.md` that calls AI Rob points to it.
- **Each automation except `setup` is a scheduled run** (`setup` step 6). A new automation that runs on its own adds its run there and to `brain/automations/settings.md`.
- **No AI Rob content in this repo.** An automation names the AI Rob job it needs ("run extreme deal review", "write the call plan") and never copies AI Rob's instructions, doctrine or wording.
- **Automations write only into the founder's brain,** using the paths in `brain/AGENTS.md`. If an automation needs a new file, add it to `brain/` and to the table in `brain/AGENTS.md`.
- **Refer to plugin files with `${CLAUDE_PLUGIN_ROOT}`** (for example `${CLAUDE_PLUGIN_ROOT}/brain/`), never with `../` paths.
- **Every `SKILL.md` keeps the plugin-root note** under its title: "> `${CLAUDE_PLUGIN_ROOT}` is the Sales Process folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder." Codex and uploaded skills don't set the variable, and `scripts/build-skill-zips.js` rewrites this line for the zips (it fails if the line is missing).
- **One version, four places.** Keep `version` the same in `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` (metadata and the plugin entry) and `.codex-plugin/plugin.json` (and in `package.json` and each `SKILL.md`). Release by pushing a `v*` tag.

## Layout

```
START.md        the checks every automation runs first, and the rules
AI-ROB.md       how to reach AI Rob through Skillfully, and the jobs Sales Process asks it for
TASKS.md        the work the morning and hourly runs share
FEEDBACK.md     how gaps in AI Rob get reported back to AI Rob, through Skillfully
PAGE.md         when and how to build the founder's sales process page
EMAIL.md        how every email to the founder looks (layout and HTML template)
automations/    one folder per automation (each is a skill)
brain/          the GTM brain template, copied into the founder's private repo
scripts/        builds the skill zips for ChatGPT and Claude.ai
```

## Releasing

Bump the version everywhere listed above, then push a tag (`git tag v0.3.0 && git push --tags`). The release workflow builds the skill zips (`npm run build:skills`) and attaches them to the release.
