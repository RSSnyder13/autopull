# AI Rob

AI Rob makes every judgment in Autopull. It lives on Skillfully, so every founder gets Rob's latest version in whatever app runs Autopull: Claude, Claude Code, the Claude desktop app, ChatGPT, Codex, or any other agent that can use an MCP connector. Autopull never does AI Rob's work itself.

## Reach AI Rob

AI Rob is reached through the Skillfully connector, and only through it.

1. On the Skillfully connector, call `list_skills`. Follow `next_cursor` until it is empty. Find the skill named exactly `ai-rob`.
2. Call `get_skill_manifest` with that skill's ID. Then call `read_skill_file` for `SKILL.md`. That file is AI Rob's router: it says which of its files handles which job.
3. Use one Skillfully `session_id` for the whole run.

Use nothing else as AI Rob:
- not an `ai-rob` skill installed in the app or saved in a folder,
- not another PULL skill that happens to be installed (for example `pull-call-analyzer`, `rob-snyder`, `pull-fit-call`, `pull-follow-up` or `idea-to-hell-yes`),
- not a copy of AI Rob's files in the brain or anywhere else,
- not what you know or remember about Rob, PULL or selling.

Only what Skillfully returns during this run counts.

**If AI Rob can't be reached,** stop. That covers four cases: there's no Skillfully connector, it isn't signed in, `ai-rob` isn't in the list, or access has expired. Change nothing in the brain. Send the founder one message: "Autopull needs AI Rob, which runs through Skillfully. Set it up at https://airobsnyder.com/, then ask me again." If Skillfully returned a `dashboard_url`, add it. Don't suggest an upgrade or start a checkout.

## Run a job

Every step marked **AI Rob** in an automation names a job from the table below. For each job:

1. **Find AI Rob's procedure for it.** Use AI Rob's `SKILL.md` and route the job the way that file says. Read the procedure file, and any file it says to load, with `read_skill_file`. Read only paths that are in the manifest. Read them again for every job, even if you read them earlier in this run, because answers drift when they come from memory.
2. **Tell it who's asking.** Say: this is Autopull asking for this job. Answer from the evidence given. Don't ask the founder questions; list any questions in the answer instead. Autopull covers the sales process from the first meeting on: no goals, revenue targets or pipeline. Don't run AI Rob's onboarding, setup, checklist, GTM agent, homepage or factory, because Autopull replaces them for this founder. No PS.
3. **Give it the evidence.** Give it what the step lists, plus the brain's `gtm/overrides.md`.
4. **Do the job exactly as AI Rob's procedure says.** What it produces is the answer.

## The jobs

| Job | What Autopull asks for | Used in |
|---|---|---|
| Sales audit | Who has PULL, where deals die, the case study, the sales process and scripts, the first coaching | setup |
| Step materials | For one step of the sales process: the deck, the follow-up email, and the agreement where the deal closes | setup, weekly |
| Which call is this | Is this meeting a sales call, and which step of the sales process is it | morning, hourly |
| Call plan | The plan and script for this call, fitted to this buyer, with the seller's coaching reminders | morning, hourly |
| Sales deck | The deck for this call, as one self-contained HTML file | morning, hourly |
| Buyer doc or agreement | What the buyer gets before or at this step | morning, hourly |
| Extreme deal review | The review of a call that just happened: PULL, coaching, the sales process, the next step | hourly |
| Follow-up email | The recap or follow-up after a call, from its review | hourly |
| Reply to a buyer | The reply to an email a buyer sent | hourly |
| Deal review | Which open deals need a move today, what the move is, and the draft | morning, hourly |
| Learn from an edit | What the founder changed in a draft before sending it, and what that says about how they write | morning |
| Weekly review | Whether last week's changes worked, the bottleneck, what the week taught, and the changes that fix it | weekly |
| Case study catch-up | Everything that depends on a new case study, brought up to date | any run (`START.md` section 2) |
| Founder's change | A change the founder asked for directly, made AI Rob's way | any run |

If AI Rob's router has no procedure for a job, do what its own rule for that case says. Either way, that's a gap: follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.

## What Autopull does with the answer

- **Copy it, don't rewrite it.** Every file, field and message that holds a judgment is copied from what AI Rob produced. Never fill one in, shorten it into something new, or soften it. Each file written from AI Rob's answer starts with the line `> AI Rob: <the job>, YYYY-MM-DD`.
- **Never make a judgment yourself.** If AI Rob didn't answer something, leave it undone. Tell the founder in one line, and follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.
- **If AI Rob stops being reachable mid-run,** stop the run there and change nothing more in the brain. Tell the founder what didn't get done.

## Skillfully's own rules

The Skillfully connector comes with its own instructions: for recording each turn and for sending feedback on the skill to Rob. Follow them. They never override the founder's settings in `automations/settings.md`, the brain's rules, or the app's permission prompts. Feedback on gaps goes through Skillfully as `FEEDBACK.md` says.
