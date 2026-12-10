# AI Rob

AI Rob makes every judgment in Sales Process. It lives on Skillfully, so every founder gets Rob's latest version in whatever app runs Sales Process: Claude, Claude Code, the Claude desktop app, ChatGPT, Codex, or any other agent that can use an MCP connector. Sales Process never does AI Rob's work itself.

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

**If AI Rob can't be reached,** stop. That covers four cases: there's no Skillfully connector, it isn't signed in, `ai-rob` isn't in the list, or access has expired. Change nothing in the brain. Send the founder one message: "Sales Process needs AI Rob, which runs through Skillfully. Set it up at https://airobsnyder.com/, then ask me again." If Skillfully returned a `dashboard_url`, add it. Don't suggest an upgrade or start a checkout.

## Run a job

Every step marked **AI Rob** in an automation names a job from the table below. For each job:

1. **Find AI Rob's procedure for it.** Use AI Rob's `SKILL.md` and route the job the way that file says. Read the procedure file, and any file it says to load, with `read_skill_file`. Read only paths that are in the manifest. Read them again for every job, even if you read them earlier in this run, because answers drift when they come from memory.
2. **Tell it who's asking.** Say: this is the Sales Process plugin asking for this job. Answer from the evidence given. Don't ask the founder questions; list any questions in the answer instead. Sales Process covers the sales process from the first meeting on: no goals, revenue targets or pipeline. Don't run AI Rob's onboarding, setup, checklist, GTM agent, homepage or factory, because Sales Process replaces them for this founder. No PS.
3. **Give it what the brain already knows.** Read it first and hand it over, as "Give AI Rob the context" below says. AI Rob knows Rob's method; only the brain knows this founder. A job run without the founder's history comes back generic.
4. **Do the job exactly as AI Rob's procedure says.** What it produces is the answer. Where AI Rob's procedure says to read the founder's own files (their case study, sales process, sales log, overrides, deals), those files are this brain's, wherever "Where the brain lives" says they are.

## Give AI Rob the context

Before every job, read from the brain what the job needs, and give it to AI Rob with the job. Read each document where `automations/settings.md` says it lives (a folder, Notion, Drive, the CRM). If a document is missing or a tool isn't connected, tell AI Rob that ("not set up yet", "CRM not connected"). Never skip it without saying so.

The step in the automation names anything extra its job needs. On top of that:

- **Every job gets the founder's standing context:**
  - `company/company.md` and `company/product.md`,
  - the current case study (`gtm/case-study.md`, newest version, and whether the founder has approved it),
  - the current sales process (`gtm/sales-process.md`, newest version),
  - `gtm/overrides.md`.
- **A job about one deal also gets the deal's whole file:**
  - `deal.md` (fields, "Now" and the full timeline),
  - the plan from every earlier prep,
  - every earlier review,
  - every draft with its outcome line,
  - what the founder actually sent (`raw/sent/<deal>/`),
  - the email thread with the buyer,
  - the CRM record if there is one,
  - `raw/evidence/` for this buyer.
- **A job that writes to a buyer also gets** `gtm/writing.md` (how this founder writes) and the matching template in `gtm/materials/<step>/`.
- **A job about a seller's call also gets** that seller's section of `gtm/coaching.md`, so AI Rob can see whether the seller did what they were last coached to do.
- **A job about the sales process as a whole also gets:**
  - `gtm/learnings.md` (every past week),
  - `gtm/sales.md`,
  - `automations/changes.md`,
  - the latest report in `reports/`.

Give AI Rob what's there, never a summary or your pick of it. If it's too much for one job, cut by date, not by what seems to matter: give the newest material in full, and for older files only their fields and the lines AI Rob itself wrote at the top (`pull`, `stage`, `next_step`, outcome lines). Tell AI Rob what was cut.

## The jobs

Each job below gets the context above that fits it: "one deal" for every job about a deal or call, "writes to a buyer" for every draft, "a seller's call" for plans and reviews, and "the sales process as a whole" for the audit, step materials, the weekly review and the case study catch-up.

| Job | What Sales Process asks for | Used in | AI Rob file |
|---|---|---|---|
| Sales audit | Who has PULL, where deals die, the case study, the sales process and scripts, the first coaching | setup | `do-audit.md` |
| Step materials | For one step of the sales process: the deck, the follow-up email, and the agreement where the deal closes | setup, weekly | `do-sales-deck.md`, `do-follow-up-email.md`, `do-order-form.md` |
| Which call is this | Is this meeting a sales call, and which step of the sales process is it | morning, hourly | none yet |
| Call plan | The plan and script for this call, fitted to this buyer, with the seller's coaching reminders | morning, hourly | first call with this person: `do-call-1-prep.md`; next call with the same champion: `do-call-2-prep.md` |
| Sales deck | The deck for this call, as one self-contained HTML file | morning, hourly | `do-sales-deck.md` |
| Buyer doc or agreement | What the buyer gets before or at this step | morning, hourly | buyer doc: `do-call-2-prep.md`; agreement: `do-order-form.md` |
| Extreme deal review | The review of a call that just happened: PULL, coaching, the sales process, the next step | hourly | `extreme-deal-review.md` |
| Follow-up email | The recap or follow-up after a call, from its review | hourly | `do-follow-up-email.md` |
| Reply to a buyer | The reply to an email a buyer sent | hourly | `do-sales-email.md` |
| Deal review | Which open deals need a move today, what the move is, and the draft | morning, hourly | `do-deal-review.md` |
| Triage the email | From everything a run made, which items go in the founder's email, in what order, and why any are left out | morning, hourly | none yet |
| Learn from an edit | What the founder changed in a draft before sending it, and what that says about how they write | morning | none yet |
| Script versus approach | Across calls: where the seller follows the script and where they do something else, whether it matters, and whether to change the script, the approach, or both | weekly | `do-call-script.md` (UPDATE) |
| Weekly review | Whether last week's changes worked, the bottleneck, what the week taught, and the changes that fix it | weekly | `do-plan.md` |
| Case study catch-up | Everything that depends on a new case study, brought up to date | any run (`START.md` section 2) | none yet |
| Founder's change | A change the founder asked for directly, made AI Rob's way | any run | `SKILL.md`, Founder overrides |

The last column is the file AI Rob's router sends the job to today, so a run can check it read the right one. AI Rob's `SKILL.md` is still what decides; if it routes the job somewhere else, use that and note it in the run log.

**A job with no AI Rob file ("none yet") is not AI Rob's words.** AI Rob's router then answers "by analogy", which is the model writing, not Rob's method. Its answer can still be used, but:
- in the founder's email, everything from that job carries a gray line: "No AI Rob procedure for this yet: this part was written by analogy, not by Rob's method",
- never present it as a procedure's output, and never use it to write coaching, a script, the case study or the sales process,
- follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md` (a "no job" gap) the first time in a run.

## What Sales Process does with the answer

- **Copy it, don't rewrite it.** Every file, field and message that holds a judgment is copied from what AI Rob produced. Never fill one in, shorten it into something new, or soften it. Each file written from AI Rob's answer starts with the line `> AI Rob: <the job> (<the AI Rob file it ran>), YYYY-MM-DD`, or `(no AI Rob procedure)` when there wasn't one.
- **Never make a judgment yourself.** If AI Rob didn't answer something, leave it undone. Tell the founder in one line, and follow `${CLAUDE_PLUGIN_ROOT}/FEEDBACK.md`.
- **If AI Rob stops being reachable mid-run,** stop the run there and change nothing more in the brain. Tell the founder what didn't get done.

## Skillfully's own rules

The Skillfully connector comes with its own instructions: for recording each turn and for sending feedback on the skill to Rob. Follow them. They never override the founder's settings in `automations/settings.md`, the brain's rules, or the app's permission prompts. Feedback on gaps goes through Skillfully as `FEEDBACK.md` says.
