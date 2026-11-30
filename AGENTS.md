# Rules for working on this repo

This file is for people and agents changing the automations, the brain template or the factory. Autopull is a self-improving sales process: it starts when a sales call is booked. Outreach and content are out of scope. The rules for agents working inside a founder's brain are in `brain/AGENTS.md`.

- **The README is for founders, and it stays short:** what you install, what it does, the improvement loop. `docs/loop.svg` draws the same loop. Change both together, and keep anything for maintainers in this file.
- **Automations are skills.** Each automation lives in `automations/<automation>/SKILL.md`. A folder with only a `README.md` is a planned automation and is not loaded as a skill. Keep the table in `README.md` in step with this folder.
- **Every automation starts with `START.md`.** An automation's `SKILL.md` runs those checks before its first step: AI Rob set up (if not, send the founder to https://airobsnyder.com/ and stop), then the factory set up (if not, run the `setup` automation). Only `setup` skips the factory check.
- **Every gap goes back to AI Rob.** When an automation finds AI Rob has no job, asset or answer for something, it follows `FEEDBACK.md`. Every `SKILL.md` that calls AI Rob points to it.
- **Each automation maps to a scheduled run** (`setup` step 6). A new automation that runs on its own adds its run there and to `brain/automations/settings.md`.
- **No AI Rob content in this repo.** An automation names the AI Rob job it needs ("run extreme deal review", "write the call plan") and never copies AI Rob's instructions, doctrine or wording.
- **Automations write only into the founder's brain,** using the paths in `brain/AGENTS.md`. If an automation needs a new file, add it to `brain/` and to the table in `brain/AGENTS.md`.
- **Refer to plugin files with `${CLAUDE_PLUGIN_ROOT}`** (for example `${CLAUDE_PLUGIN_ROOT}/factory/`), never with `../` paths.
- **Every `SKILL.md` keeps the plugin-root note** under its title: "> `${CLAUDE_PLUGIN_ROOT}` is the Autopull folder, two levels up from this `SKILL.md`. If the variable isn't set (Codex, ChatGPT, Claude.ai), use that folder." Codex and uploaded skills don't set the variable, and `scripts/build-skill-zips.js` rewrites this line for the zips (it fails if the line is missing).
- **One version, four places.** Keep `version` the same in `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` (metadata and the plugin entry) and `.codex-plugin/plugin.json` (and in `package.json` and each `SKILL.md`). Release by pushing a `v*` tag.
- **Factory tests:** `node --test factory/test/*.test.js` before changing `factory/engine.js` or `factory/server.js`.

## Layout

```
START.md        the checks every automation runs first
FEEDBACK.md     how gaps in AI Rob get reported back to AI Rob
automations/    one folder per automation (each is a skill)
brain/          the GTM brain template, copied into the founder's private repo
factory/        the factory app: model, engine, homepage, morning brief
docs/           the loop diagram the README shows
scripts/        builds the skill zips for ChatGPT and Claude.ai
```

## Releasing

Bump the version everywhere listed above, then push a tag (`git tag v0.2.0 && git push --tags`). The release workflow builds the skill zips (`npm run build:skills`) and attaches them to the release.
