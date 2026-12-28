Wave 3: the curveball, fun, pacing and bugs. Everything connected and tested by 3:55.

The curveball is: [CURVEBALL]
What I noticed while playing: [YOUR NOTES, OR "NOTHING"]

If the curveball line still has brackets, stop and ask me. Don't guess.

**Step 1: ideas.** Read AGENTS.md, docs/SPEC.md, prompts/briefs/curveball.md and prompts/briefs/juice.md.
Then, in one message under 300 words and without code:
- 3 ways to add the curveball, as its brief describes, and your pick
- Your 5 best ideas to make the game more fun, one line each, best first
- How you'd fix each of my notes, one line each

Stop and wait. I'll answer something like "curveball 2, fun 1 3 4". If I answer "you pick", use your pick and
your first three.

**Step 2: build.** Write the curveball into the Jam day section of AGENTS.md and do the start routine. Then
start 3 subagents at the same time, in one message. Each gets the text in prompts/briefs/message.md with the
blanks filled in, and knows what the curveball is:

| | Job | Owns |
|---|---|---|
| A | Fun: the picked ideas and my notes for its files, following prompts/briefs/juice.md | src/fx.ts, src/machine.ts, src/ui.ts |
| B | Pacing: play through the numbers and compare with SPEC sections 2 and 6. Change prices and values until the first ten minutes match the table and the goals for the whole game are met. Every upgrade must be noticeable, and none may be useless | src/content/upgrades.ts, src/content/perks.ts, src/content/foods.ts |
| C | Bug hunter: reads only, changes nothing. Follows every SPEC rule and every trap in section 12 through the code. Reports the 8 worst real bugs with file, line and how to trigger each | nothing |

Fun ideas about driving or the camera are yours.

At the same time, build the curveball yourself, following its brief. You own every other file. If it needs a
change in a file A or B owns, wait for their report.

**Step 3: connect**, from 3:42 at the latest.
- Fix C's bugs, worst first. Skip what you can't confirm
- Start a new game and play the first minute. The key element and the curveball must both be on screen in it,
  and they should do something together at least once
- Load an older save. The curveball shows up there too
- Do the finish routine. Pictures: the four funniest moments in the game, the curveball in at least two

Past 3:45? Drop unfinished fun ideas, never the curveball.

Finish with 5 lines: how the curveball shows up, what's more fun now, what to try, known bugs, and the
version.
