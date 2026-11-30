# GTM brain

This folder is the founder's GTM brain, and their CRM: everything known about who buys, why, how deals move, and what the automations have learned. The founder can make it their own (their step names, their own fields on a deal, their own files). The automations only need what's in the table below. It is a private git repo, or a folder inside the founder's own repo. Every automation reads and writes here.

## Three rules

1. **Never overwrite. Write a new version.** Add a dated entry, a new row, or a new dated file. Old versions stay. Git keeps the rest.
2. **The newest version is the current one.**
3. **Case study changes wait for the founder's yes.**

Also:
- **Say what you couldn't check.** If a tool isn't connected, write "not connected", never a zero.
- **Draft, never send,** unless the founder has said otherwise in an automation's `settings.md`.
- **No secrets in this repo.** API keys and tokens stay in the tools or in `.env` (ignored by git).

## Where things are

| Path | What it holds | Written by |
|---|---|---|
| `company/company.md` | What we sell, to whom, and who sells | Setup, from the founder's own data |
| `company/product.md` | What the product does, pricing, the moment a customer "hits X" | Setup, from the founder's own data |
| `company/tools.md` | Which tools are connected and where each kind of data lives | Setup, updated when a tool is added |
| `gtm/case-study.md` | The repeatable case study. Current version on top, every past version below | Setup, then changes the founder approves |
| `gtm/sales-process.md` | The founder's steps, each with the PULL stage it gets a buyer to, its script, materials and follow-up. Dated versions | Setup, then the weekly review |
| `gtm/materials/<step>/` | The deck, follow-up email and agreement for each step of the sales process. Call prep fits them to each buyer | AI Rob, in setup, then the weekly review |
| `gtm/coaching.md` | What each seller should change on calls. Dated entries per seller | Setup, then the weekly review |
| `gtm/learnings.md` | What each week taught us. One dated entry per week | Weekly review |
| `gtm/sales.md` | One row per sales call | Call review |
| `gtm/post-sales.md` | Onboarding and getting customers to X | AI Rob |
| `gtm/overrides.md` | "That's not how I want to do it." Dated entries | Founder |
| `deals/<person-company>/deal.md` | One buyer or opportunity: current state on top, timeline below | Any automation that touches the deal |
| `deals/<person-company>/prep/<YYYY-MM-DD-HHMM>/` | The plan and materials for one call | Call prep |
| `deals/<person-company>/reviews/<YYYY-MM-DD-HHMM>/` | One AI Rob deal review and the drafted next step. Never edited | Call review |
| `deals/<person-company>/drafts/` | Replies to buyer emails and moves for deals that need one, each with what the founder did with it | Deal check |
| `automations/settings.md` | Where the brain is, the schedule, drafts, and whether the founder reviews changes first | Setup, then the founder |
| `automations/changes.md` | Every change suggested or made, its hypothesis, and whether it worked | Weekly review |
| `automations/runs/YYYY-MM-DD.md` | What each automation did that day and what it sent | Every automation |
| `reports/` | The setup audit and each weekly report. Never edited | Setup, weekly review |
| `feedback/ai-rob.md` | Every gap AI Rob had, in detail, and whether it was sent | Every automation |
| `sales-process.html` | The page that shows it all: ICP, steps, deals, what runs, how it's improving. Rebuilt, never edited by hand | Setup, weekly review |
| `raw/calls/` | Transcripts, only when no call recorder is connected | Imports |
| `raw/imports/` | The sales process the founder ran before Autopull, as it came | Setup |
| `raw/evidence/` | Public posts and reviews about the buyer's situation | Automations that research |

## AI Rob

AI Rob is the judgment layer. Nothing here runs without it. Before any automation does anything, it runs the checks in the plugin's `START.md`: AI Rob is set up, then Autopull is set up.

To load AI Rob:

1. If an `ai-rob` skill is installed, load it.
2. If not, and a Skillfully connector is available, load the skill named exactly `ai-rob` from it.
3. Ask for the job by name, as the plugin's `START.md` section 3 says.

If AI Rob can't be loaded, do nothing else. Tell the founder to set it up at https://airobsnyder.com/ and ask again. Every judgment in this brain comes from AI Rob (the plugin's `START.md` says what counts): never write one yourself, from memory or otherwise. Never copy AI Rob's instructions into this repo.

When AI Rob has no job, no asset or no answer for a situation, write it up in `feedback/ai-rob.md` as the plugin's `FEEDBACK.md` says.
