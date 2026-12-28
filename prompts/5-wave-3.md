Wave 3: the curveball, fun, pacing and bugs. Everything connected and checked by 3:55.
The curveball is: [CURVEBALL]
What I noticed while playing: [WHAT WAS DULL OR BROKEN, OR "NOTHING"]

If the curveball line still has brackets, stop and ask me. Don't guess.

First, in one message under 250 words, without code. Read AGENTS.md, docs/SPEC.md, and the briefs curveball.md
and juice.md in prompts/briefs/. Then give me:
- 3 ways to add the curveball, as the brief describes, and your pick
- Your 5 best ideas to make it more fun, one line each, best first
- How you'd fix what I noticed
Stop and wait. I'll answer something like "curveball 2, fun 1 3 4".

After I pick:
1. Write the curveball into the Jam day section of AGENTS.md.
2. Run npm run check. Snapshot if this version isn't saved yet. Don't ask.
3. Give each picked idea to the owner of its files. Ideas for the camera or driving are yours.
4. Start 3 subagents at the same time, in one message, using prompts/briefs/message.md:

| | Job | Owns |
|---|---|---|
| A | Fun: the picked ideas, following prompts/briefs/juice.md | src/fx.ts, src/machine.ts, src/ui.ts |
| B | Pacing: compare the real game with SPEC sections 2 and 6. Tune until npm run pacing says OK and the first ten minutes match the table | src/content/upgrades.ts, src/content/perks.ts, src/content/foods.ts, tools/pacing-table.mjs |
| C | Bug hunter: only reads, changes nothing. Follow every SPEC rule and trap through the code. Report the 8 worst real bugs with file, line, and how to trigger each | nothing |

B may also run npm run pacing. Tell all three what the curveball is.

At the same time you build the curveball yourself, following prompts/briefs/curveball.md. You own every other file.
If it needs a change in a file A or B owns, wait for their report first.

When all 3 are back, by 3:42 at the latest:
1. Run npx tsc, connect everything, then fix C's bugs, worst first. Skip any you can't confirm.
2. Run npm run check until it says OK.
3. Start a new game and play the first minute through window.__debug and real keys. The key element and the
   curveball must both be on screen within that minute.
4. Load an older save. The curveball must show up there too.
5. Set the 4 SCENES in tools/shots.mjs to the funniest moments, with the curveball in at least two. Run npm run
   shots and look at all four pictures.
6. Update "Built so far" in AGENTS.md.
7. Snapshot once check says OK.

Past 3:45? Drop unfinished fun ideas, never the curveball.

Finish with 5 lines: how the curveball shows up, what's more fun now, what to try, known bugs, and the
snapshot's version.
