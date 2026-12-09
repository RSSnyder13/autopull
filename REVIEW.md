# Review: Autopull never judges

Every pull request to this repo is checked against this file (`.github/workflows/review.yml`). The point of Autopull is that AI Rob, on Skillfully, makes every judgment, with all the context the founder's brain holds. Autopull only gathers, counts, files, sends, and copies what AI Rob produced. A change that lets Autopull judge, or sends AI Rob a job without its context, fails the review.

Check every changed line. Also check unchanged lines that the change now relies on. Read `AI-ROB.md`, `START.md` and `TASKS.md` first, because they hold the rules and the job table.

## Fails the review

1. **Autopull judges.** Any step where the agent decides something about selling without asking AI Rob. That includes:
   - who has PULL,
   - the case study or ICP,
   - which step a call or deal is at,
   - what to say, show or send a buyer,
   - what to do about a deal,
   - how a call went, or coaching,
   - what to change in the sales process, or whether a change worked,
   - whether something AI Rob made is good enough.

   Watch for quiet versions of the same thing:
   - thresholds or rules of thumb written into Autopull ("after 45 days", "if the buyer seems interested", "a strong call"),
   - Autopull choosing, ranking, shortening, rewording or summarizing what AI Rob wrote,
   - "if it's not good enough",
   - picking which evidence matters before AI Rob sees it.

   Facts are fine (a date passed, an email arrived, a call ended, a count). So is copying fields AI Rob wrote.
2. **A judgment step without a job.** Every step that judges is marked **AI Rob** and names a job that is in the table in `AI-ROB.md`. A new kind of judgment adds a row to that table.
3. **A job without its context.** Every AI Rob step gives AI Rob what the brain already knows, as "Give AI Rob the context" in `AI-ROB.md` says, plus whatever that job needs on top. Fail a step that sends AI Rob only the new thing (a transcript, an email, a draft) when the deal's file, the case study, the sales process, the seller's coaching or `gtm/writing.md` would bear on the answer. Fail a step that tells AI Rob to answer from "what you know" instead of the evidence.
4. **AI Rob from anywhere but Skillfully.** Any local copy, installed `ai-rob` skill, other PULL skill, memory, or fallback that stands in for loading `ai-rob` from the Skillfully connector.
5. **Writing to the brain without AI Rob.** Anything written to the founder's brain that isn't one of these:
   - what an AI Rob job returned, copied as it came,
   - an exception listed in `START.md` section 3.
6. **AI Rob's content in this repo.** Copied doctrine, instructions, templates or wording from AI Rob. An automation names the job; AI Rob's own files say how to do it.

## Worth a comment, doesn't fail

- Wording that makes it unclear whether the agent or AI Rob decides something.
- Context that is probably missing but might not matter.
- Two files that state a rule differently (`START.md`, `AI-ROB.md`, `TASKS.md`, `AGENTS.md`, `brain/AGENTS.md`).

## How to report

Post one top-level comment on the pull request. Then one inline comment per problem, on the line, quoting it. Each problem says:
- which rule above it breaks,
- why,
- the fix in one sentence (usually "make this an AI Rob job" or "give AI Rob X too").

If nothing fails, say so in one line and list anything worth a comment.
