The curveball. Everything connected, tested and polished by 3:57.

The curveball is: [CURVEBALL]
What I noticed while playing: [YOUR NOTES, OR "NOTHING"]

If the curveball line still has brackets, stop and ask me. Don't guess. If a polish round is still running,
finish its current step, make sure the game works, and save. Then start here.

**Step 1: ideas**, in under 3 minutes. Read AGENTS.md, docs/SPEC.md, docs/POLISH-LOG.md if present and
prompts/briefs/curveball.md. Then, in one message under 250 words and without code:
- 3 ways to add the curveball, as its brief describes, and your pick
- For your pick: the funniest thing that can happen between the curveball and the key element
- How you'd fix each of my notes, one line each

Stop and wait. I'll answer with a number. If I answer "you pick", use your pick.

**Step 2: build.** Give A prompts/briefs/narrative.md and reuse existing audio cues.
Give B prompts/briefs/engagement.md. Keep starter sales, giant payouts and gates fixed. Write the curveball into the Jam day section of AGENTS.md and do the start routine. Then
start 3 subagents at the same time, in one message. Each gets the text in prompts/briefs/message.md with the
blanks filled in, and knows what the curveball is:

| | Job | Owns |
|---|---|---|
| A | The curveball's looks, sounds, lines and reactions, following prompts/briefs/graphics.md and prompts/briefs/juice.md. The machine and the shop react to it too | src/fx.ts, src/machine.ts, src/ui.ts, src/content/jokes.ts |
| B | Pacing: play through the numbers and compare with SPEC sections 2 and 6. Change prices and values until the first ten minutes match the table and the goals for the whole game are met. Every upgrade must be noticeable, and none may be useless | src/content/upgrades.ts, src/content/perks.ts, src/content/foods.ts |
| C | Bug hunter: reads only, changes nothing. Follows every SPEC rule and every trap in section 12 through the code. Reports the 8 worst real bugs with file, line and how to trigger each | nothing |

At the same time, build the curveball's rules yourself, following its brief: where it appears, what it does,
and how the player deals with it. You own every other file. If you need a change in a file A or B owns, wait
for their report.

**Step 3: connect.**
- Fix C's bugs, worst first. Skip what you can't confirm
- Start a new game and play the first minute. The key element and the curveball must both be on screen in it,
  and they should do something together at least once
- Load an older save. The curveball shows up there too
- Do the finish routine. Pictures: the four funniest moments in the game, the curveball in at least two

**Step 4: polish until 3:57.** Keep going with rounds as in prompts/5-polish.md, without waiting for me. The
first round is only about the curveball: is it obvious, funny, and still good the fifth time? After that, the
lowest score.

Past 3:45 and the curveball isn't finished? Drop everything else, never the curveball.

Finish with 5 lines: how the curveball shows up, what else got better, what to try, known bugs, and the
version.
