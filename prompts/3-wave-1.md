Wave 1: shop and saving, growth and food, machine and sound. It should take 10 to 15 minutes, 30 at the very
most.

What I noticed while playing: [YOUR NOTES, OR "NOTHING"]

First do the start routine in AGENTS.md. If the tools subagent is still working, let it finish its current
step and report. What's missing isn't urgent. Then turn my notes into work: fix what takes under 3 minutes
now, and give the rest to whoever owns those files. Tell me in one line where each note went.

Then start 3 subagents at the same time, in one message. Each gets the text in prompts/briefs/message.md with
the blanks filled in, plus my notes for its files:

| | Brief | Owns |
|---|---|---|
| A | prompts/briefs/shop-and-saving.md | src/ui.ts, src/save.ts, src/content/upgrades.ts |
| B | prompts/briefs/growth-and-food.md | src/game.ts, src/player.ts, src/world.ts, src/models.ts, src/models/, src/content/foods.ts, src/content/areas.ts |
| C | prompts/briefs/machine-and-sound.md | src/machine.ts, src/fx.ts |

You own everything else. While they work, don't touch their files. Build the look of area 1 in src/ground.ts,
following sections 1 and 2 of prompts/briefs/graphics.md, in this order:
1. Light, sky, fog, clouds and the distance
2. The ground cover, and the trail the machine leaves in it
3. Automatic quality in src/quality.ts

Stop after a finished step when the others are back. The first screenshot should already look good.

If someone isn't back after 12 minutes, tell them to stop and report what they have.

When all 3 are back, connect everything. These moments cross several files, so nobody else will get them
right:
- **Growing:** the camera, machine, sound, dust and food all react together, not one after the other
- **The giant:** every piece has its creak, its tumble and its money, the camera holds still enough to watch,
  and the last piece gets a second of silence
- **Buying:** the key press, the sound, the change on the machine and the new price happen in the same instant
- **Selling:** things stream out while the money climbs and the sound rises, and all three end together
- **Loading a save:** no sounds, texts or animations fire for things that happened last time

Then do the finish routine. Pictures: the first purchase, the middle of a growth, size 3 among big food, the
shop open.

25 minutes and not finished? Drop what isn't working and list it. The next prompts can pick it up.

Finish with 5 lines: what's new, what to try, what felt weak, what's unfinished, and the version.
